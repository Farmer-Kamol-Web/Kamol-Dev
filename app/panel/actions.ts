"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { checkPassword, createSession, destroySession, getUser, hashPassword } from "@/lib/auth";
import { bilingual, single } from "./fields";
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
  await db.profile.upsert({ where: { id: 1 }, create: { id: 1, data }, update: { data } });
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
  redirect(`${panel}?tab=features&saved=1`);
}
