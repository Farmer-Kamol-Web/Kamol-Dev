"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { checkPassword, createSession, destroySession, getUser, hashPassword } from "@/lib/auth";
import { bilingual, single } from "./fields";
import { lists } from "./lists";
import { getSite } from "@/lib/getSite";
import { uploadImage } from "@/lib/storage";
import { chamberFields } from "./chamberFields";
import { features } from "@/lib/features";

// একই নম্বরে ১৫ মিনিটে ৫ বার ভুল হলে সাময়িক বন্ধ
const fails = new Map<string, { count: number; until: number }>();

export async function login(formData: FormData) {
  const panel = `/${process.env.ADMIN_PATH}`;
  const phone = String(formData.get("phone") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const entry = fails.get(phone);
  const active = entry && entry.until > Date.now() ? entry : undefined;
  if (active && active.count >= 5) redirect(`${panel}?error=locked`);

  const user = await db.user.findUnique({ where: { phone } });
  if (!user || !checkPassword(password, user.passwordHash)) {
    fails.set(phone, {
      count: (active?.count ?? 0) + 1,
      until: Date.now() + 15 * 60 * 1000,
    });
    redirect(`${panel}?error=wrong`);
  }

  fails.delete(phone);
  await createSession(user.id);
  redirect(panel);
}

export async function logout() {
  await destroySession();
  redirect(`/${process.env.ADMIN_PATH}`);
}
export async function saveProfile(formData: FormData) {
  const panel = `/${process.env.ADMIN_PATH}`;
  if ((await getUser())?.role !== "SUPER_ADMIN") redirect(panel);

  const get = (name: string) => String(formData.get(name) ?? "").trim();
  const v = Object.fromEntries(single.map(([key]) => [key, get(key)]));
  const phone = (n: string) => ({ number: n, display: n.length === 11 ? `${n.slice(0, 5)}-${n.slice(5)}` : n });
  if (![v.phone1, v.phone2, v.whatsapp].every((n) => /^\d{8,15}$/.test(n))) redirect(`${panel}?error=phone`);

  const data = {
    ...Object.fromEntries(bilingual.map(([key]) => [key, { bn: get(`${key}.bn`), en: get(`${key}.en`) }])),
    logoText: v.logoText,
    bmdc: v.bmdc,
    whatsapp: v.whatsapp,
    phones: [phone(v.phone1), phone(v.phone2)],
  };
  await mergeProfile(data);
  updateTag("site");
  redirect(`${panel}?saved=1`);
}

export async function saveDoctor(formData: FormData) {
  const panel = `/${process.env.ADMIN_PATH}`;
  if ((await getUser())?.role !== "SUPER_ADMIN") redirect(panel);

  const phone = String(formData.get("phone") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const back = `${panel}?tab=doctor`;
  if (!/^\d{11}$/.test(phone) || password.length < 8) redirect(`${back}&error=input`);

  const old = await db.user.findUnique({ where: { phone } });
  if (old?.role === "SUPER_ADMIN") redirect(`${back}&error=super`);

  const passwordHash = hashPassword(password);
  await db.user.upsert({ where: { phone }, create: { phone, passwordHash, role: "DOCTOR" }, update: { passwordHash } });
  redirect(`${back}&saved=1`);
}

export async function saveFeatures(formData: FormData) {
  const panel = `/${process.env.ADMIN_PATH}`;
  if ((await getUser())?.role !== "SUPER_ADMIN") redirect(panel);

  for (const { key } of features) {
    const enabled = formData.get(key) === "on";
    await db.feature.upsert({ where: { key }, create: { key, enabled }, update: { enabled } });
  }
  updateTag("site");
  redirect(`${panel}?tab=features&saved=1`);
}

export async function saveList(formData: FormData) {
  const panel = `/${process.env.ADMIN_PATH}`;
  if ((await getUser())?.role !== "SUPER_ADMIN") redirect(panel);

  const kind = formData.get("kind") === "services" ? "services" : "degrees";
  const back = `${panel}?tab=${kind}`;
  const rows: { order: number; values: Record<string, string> }[] = [];
  for (let i = 0; formData.has(`${i}.order`); i++) {
    const values: Record<string, string> = Object.fromEntries(lists[kind].map(([key]) => [key, String(formData.get(`${i}.${key}`) ?? "").trim()]));
    const filled = Object.values(values).filter(Boolean).length;
    if (!filled) continue;
    if (filled < lists[kind].length) redirect(`${back}&error=row`);
    rows.push({ order: Number(formData.get(`${i}.order`)) || 0, values });
  }
  if (!rows.length) redirect(`${back}&error=row`);

  const data = rows.sort((x, y) => x.order - y.order).map((r, order) => ({ ...r.values, order }));
  if (kind === "degrees") {
    await db.$transaction([db.degree.deleteMany(), db.degree.createMany({ data: data as unknown as { bn: string; en: string }[] })]);
  } else {
    await db.$transaction([db.service.deleteMany(), db.service.createMany({ data: data as unknown as { icon: string; titleBn: string; titleEn: string; descBn: string; descEn: string }[] })]);
  }
  updateTag("site");
  redirect(`${back}&saved=1`);
}

// আগের অন্য তথ্য রেখে প্রোফাইল আপডেট
async function mergeProfile(patch: object) {
  const old = (await db.profile.findUnique({ where: { id: 1 } }))?.data as object | undefined;
  const data = { ...old, ...patch };
  await db.profile.upsert({ where: { id: 1 }, create: { id: 1, data }, update: { data } });
}

export async function saveChambers(formData: FormData) {
  const panel = `/${process.env.ADMIN_PATH}`;
  if ((await getUser())?.role !== "SUPER_ADMIN") redirect(panel);

  const back = `${panel}?tab=chambers`;
  const get = (name: string) => String(formData.get(name) ?? "").trim();
  const rows = [];
  for (let i = 0; formData.has(`${i}.id`); i++) {
    const v = Object.fromEntries(chamberFields.map(([key]) => [key, get(`${i}.${key}`)])) as Record<(typeof chamberFields)[number][0], string>;
    const mapUrl = get(`${i}.mapUrl`);
    const closed = get(`${i}.closedOn`);
    const filled = Object.values(v).filter(Boolean).length;
    if (!filled && !mapUrl && !closed) continue;
    if (filled < chamberFields.length || (mapUrl && !mapUrl.startsWith("https://"))) redirect(`${back}&error=row`);
    rows.push({ id: Number(get(`${i}.id`)), data: { ...v, mapUrl, closedOn: closed ? new Date(closed) : null, order: rows.length } });
  }
  if (!rows.length) redirect(`${back}&error=row`);

  await db.$transaction([
    db.appointment.deleteMany({ where: { chamberId: { notIn: rows.map((r) => r.id).filter(Boolean) } } }),
    db.chamber.deleteMany({ where: { id: { notIn: rows.map((r) => r.id).filter(Boolean) } } }),
    ...rows.map((r) => (r.id ? db.chamber.update({ where: { id: r.id }, data: r.data }) : db.chamber.create({ data: r.data }))),
  ]);
  await mergeProfile({
    manualNotice: { enabled: formData.get("noticeOn") === "on", bn: get("noticeBn"), en: get("noticeEn") || get("noticeBn") },
    chamberNote: { bn: get("noteBn"), en: get("noteEn") },
  });
  updateTag("site");
  redirect(`${back}&saved=1`);
}

// শুধু রং আর দুই ছবি ডিফল্টে ফেরে, লেখা তথ্য থাকে
export async function resetDesign(formData: FormData) {
  const panel = `/${process.env.ADMIN_PATH}`;
  if ((await getUser())?.role !== "SUPER_ADMIN") redirect(panel);
  if (formData.get("sure") !== "on") redirect(`${panel}?tab=look`);

  const row = await db.profile.findUnique({ where: { id: 1 } });
  if (row) {
    const data = { ...(row.data as Record<string, string>) };
    delete data.themeColor;
    delete data.photo;
    delete data.heroImage;
    await db.profile.update({ where: { id: 1 }, data: { data } });
    updateTag("site");
  }
  redirect(`${panel}?tab=look&saved=1`);
}

export async function saveLook(formData: FormData) {
  const panel = `/${process.env.ADMIN_PATH}`;
  if ((await getUser())?.role !== "SUPER_ADMIN") redirect(panel);

  const back = `${panel}?tab=look`;
  const get = (name: string) => String(formData.get(name) ?? "").trim();
  const theme = get("theme") === "custom" ? get("customColor") : get("theme");
  if (theme && !/^#[0-9a-f]{6}$/i.test(theme)) redirect(`${back}&error=image`);

  const images = (["photo", "heroImage"] as const).flatMap((key) => {
    const file = formData.get(key);
    return file instanceof File && file.size > 0 ? [{ key, file }] : [];
  });
  if (images.some(({ file }) => !["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 1.5 * 1024 * 1024)) redirect(`${back}&error=image`);

  const uploaded: Record<string, string> = {};
  try {
    for (const { key, file } of images) uploaded[key] = await uploadImage(file, key);
  } catch (e) {
    console.error(e);
    redirect(`${back}&error=upload`);
  }

  const seo = { ...(await getSite()).seo, specialty: get("specialty"), streetAddress: get("streetAddress"), addressLocality: get("addressLocality"), addressRegion: get("addressRegion") };
  await mergeProfile({ themeColor: theme, seo, ...uploaded });
  updateTag("site");
  redirect(`${back}&saved=1`);
}
