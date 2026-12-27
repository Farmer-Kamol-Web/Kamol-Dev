"use server";

import { db } from "@/lib/db";
import { getSerialLimit } from "@/lib/serialLimit";

export type Result = { serial?: number; date?: string; error?: "input" | "closed" | "full" | "off" | "busy" };

export async function book(_: Result, formData: FormData): Promise<Result> {
  const get = (name: string) => String(formData.get(name) ?? "").trim();
  if (!(await db.feature.findUnique({ where: { key: "appointment" } }))?.enabled) return { error: "off" };

  const chamberId = Number(get("chamberId"));
  const day = get("date");
  const name = get("name").slice(0, 80);
  const phone = get("phone");
  const now = Date.now() + 6 * 3600_000; // বাংলাদেশ সময়
  const today = new Date(now).toISOString().slice(0, 10);
  const last = new Date(now + 30 * 86400_000).toISOString().slice(0, 10);
  if (!name || !/^01\d{9}$/.test(phone) || !/^\d{4}-\d{2}-\d{2}$/.test(day) || day < today || day > last) return { error: "input" };

  const date = new Date(day);
  const chamber = await db.chamber.findUnique({ where: { id: chamberId } });
  if (!chamber || Number.isNaN(date.getTime())) return { error: "input" };
  if (chamber.closedOn?.toISOString().slice(0, 10) === day) return { error: "closed" };

  // একই রোগী আবার চাইলে আগের সিরিয়ালই দেখাবে
  const old = await db.appointment.findFirst({ where: { chamberId, date, phone, name } });
  if (old) return { serial: old.serial, date: day };

  const limit = await getSerialLimit(); // এক চেম্বারে দিনে সর্বোচ্চ

  // দুজন একসাথে চাইলে unique নিয়মে একটা ব্যর্থ হয়, তখন আবার চেষ্টা
  for (let i = 0; i < 3; i++) {
    const { _max } = await db.appointment.aggregate({ where: { chamberId, date }, _max: { serial: true } });
    const serial = (_max.serial ?? 0) + 1;
    if (serial > limit) return { error: "full" };
    try {
      await db.appointment.create({ data: { chamberId, date, serial, name, phone } });
      return { serial, date: day };
    } catch (e) {
      console.error(e);
    }
  }
  return { error: "busy" };
}
