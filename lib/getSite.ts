import { cacheLife, cacheTag } from "next/cache";
import { site as defaults } from "@/config/site";
import { db } from "./db";

export type Site = typeof defaults;

// ডাটাবেসের তথ্য থাকলে সেটা, না থাকলে config/site.ts
export async function getSite(): Promise<Site> {
  "use cache";
  cacheTag("site");
  cacheLife("minutes");
  const row = await db.profile.findUnique({ where: { id: 1 } });
  const degrees = await db.degree.findMany({ orderBy: { order: "asc" }, select: { bn: true, en: true } });
  const services = await db.service.findMany({ orderBy: { order: "asc" }, select: { icon: true, titleBn: true, titleEn: true, descBn: true, descEn: true } });
  const site = { ...defaults, ...((row?.data ?? {}) as Partial<Site>) };
  return {
    ...site,
    // হোমপেজের ব্যাজ আসে প্রোফাইলের "ডিগ্রি (সংক্ষেপে)" থেকে
    badges: row ? site.degreesSummary.en.split(",").map((s) => s.trim()).filter(Boolean) : site.badges,
    degrees: degrees.length ? degrees : site.degrees,
    services: services.length ? services : site.services,
  };
}
