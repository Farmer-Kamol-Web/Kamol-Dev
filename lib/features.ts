import { db } from "./db";
import { getUser } from "./auth";

export const features = [
  { key: "appointment", label: "অনলাইন সিরিয়াল" },
  { key: "blog", label: "ব্লগ" },
  { key: "gallery", label: "গ্যালারি" },
  { key: "testimonials", label: "রোগীর মতামত" },
  { key: "faq", label: "সাধারণ প্রশ্নোত্তর (FAQ)" },
] as const;

export type FeatureKey = (typeof features)[number]["key"];

export async function enabledFeatures() {
  const rows = await db.feature.findMany({ where: { enabled: true } });
  return features.filter((f) => rows.some((r) => r.key === f.key));
}

// ফিচারের প্রতিটা action ও API-র শুরুতে এটা ডাকতে হবে
export async function requireFeature(key: FeatureKey) {
  const user = await getUser();
  if (!user || !(await enabledFeatures()).some((f) => f.key === key)) throw new Error("অনুমতি নেই");
  return user;
}
