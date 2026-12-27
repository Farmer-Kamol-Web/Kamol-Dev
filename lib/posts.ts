import { cacheLife, cacheTag } from "next/cache";
import { db } from "./db";

// ব্লগ বন্ধ থাকলে কিছুই ফেরত যায় না; শুধু প্রকাশিত লেখা
export async function getPosts() {
  "use cache";
  cacheTag("site");
  cacheLife("minutes");
  const feature = await db.feature.findUnique({ where: { key: "blog" } });
  if (!feature?.enabled) return [];
  return db.post.findMany({ where: { published: true }, orderBy: { createdAt: "desc" } });
}
