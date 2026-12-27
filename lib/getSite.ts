import { cacheLife, cacheTag } from "next/cache";
import { site as defaults } from "@/config/site";
import { db } from "./db";

type Text = { bn: string; en: string };
export type Site = typeof defaults & {
  themeColor?: string;
  blog?: boolean;
  testimonials?: boolean;
  gallery?: boolean;
  faq?: boolean;
  appointment?: boolean;
  extraChambers?: { id: number; name: Text; address: Text; day: Text; time: Text; mapUrl: string }[];
};

// ডাটাবেসের তথ্য থাকলে সেটা, না থাকলে config/site.ts
export async function getSite(): Promise<Site> {
  "use cache";
  cacheTag("site");
  cacheLife("minutes");
  const row = await db.profile.findUnique({ where: { id: 1 } });
  const degrees = await db.degree.findMany({ orderBy: { order: "asc" }, select: { bn: true, en: true } });
  const services = await db.service.findMany({ orderBy: { order: "asc" }, select: { icon: true, titleBn: true, titleEn: true, descBn: true, descEn: true } });
  const site = { ...defaults, ...((row?.data ?? {}) as Partial<Site>) };
  const chambers = await db.chamber.findMany({ orderBy: { order: "asc" } });
  const views = chambers.map((c) => ({
    id: c.id,
    name: { bn: c.nameBn, en: c.nameEn },
    address: { bn: c.addressBn, en: c.addressEn },
    day: { bn: c.dayBn, en: c.dayEn },
    time: { bn: c.timeBn, en: c.timeEn },
    mapUrl: c.mapUrl,
  }));
  const first = views[0];
  const fromChamber = first && {
    hospital: first.name,
    chamberFullAddress: first.address,
    day: first.day,
    timeRange: first.time,
    hoursShort: { bn: `${first.day.bn} ${first.time.bn}`, en: `${first.day.en}, ${first.time.en}` },
    hoursLong: { bn: `${first.day.bn} • ${first.time.bn}`, en: `${first.day.en} • ${first.time.en}` },
    mapUrl: first.mapUrl,
    extraChambers: views.slice(1),
    // সময় এখন লেখা আকারে, তাই ডেমোর সময় Google-কে পাঠানো হয় না
    seo: { ...site.seo, openingHours: [] },
  };

  // বাংলাদেশ সময়ের আজকের তারিখ
  const today = new Date(Date.now() + 6 * 3600_000).toISOString().slice(0, 10);
  const closed = chambers.flatMap((c) => {
    const date = c.closedOn?.toISOString().slice(0, 10);
    return date && date >= today ? [{ bn: `${c.nameBn}: ${date} তারিখে বন্ধ`, en: `${c.nameEn}: closed on ${date}` }] : [];
  });
  const manual = (site as { manualNotice?: { enabled: boolean; bn: string; en: string } }).manualNotice;
  const notices = [...(manual?.enabled ? [manual] : []), ...closed];
  const notice = manual || closed.length
    ? { enabled: notices.length > 0, bn: notices.map((n) => n.bn).join(" • "), en: notices.map((n) => n.en).join(" • ") }
    : site.notice;

  const blog = !!(await db.feature.findUnique({ where: { key: "blog" } }))?.enabled;

  const appointment = !!(await db.feature.findUnique({ where: { key: "appointment" } }))?.enabled;

  const faq = !!(await db.feature.findUnique({ where: { key: "faq" } }))?.enabled;

  const gallery = !!(await db.feature.findUnique({ where: { key: "gallery" } }))?.enabled;

  const testimonials = !!(await db.feature.findUnique({ where: { key: "testimonials" } }))?.enabled;

  return {
    ...site,
    testimonials,
    gallery,
    faq,
    appointment,
    blog,
    // হোমপেজের ব্যাজ আসে প্রোফাইলের "ডিগ্রি (সংক্ষেপে)" থেকে
    badges: row ? site.degreesSummary.en.split(",").map((s) => s.trim()).filter(Boolean) : site.badges,
    degrees: degrees.length ? degrees : site.degrees,
    services: services.length ? services : site.services,
    notice,
    ...fromChamber,
  };
}
