import { db } from "./db";

// ডাক্তার প্যানেল থেকে না বদলালে ৫০
export async function getSerialLimit() {
  const data = (await db.profile.findUnique({ where: { id: 1 } }))?.data as { serialLimit?: number } | undefined;
  return data?.serialLimit ?? 50;
}
