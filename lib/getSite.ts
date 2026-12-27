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
  return { ...defaults, ...((row?.data ?? {}) as Partial<Site>) };
}
