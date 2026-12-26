"use server";

import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { checkPassword, createSession, destroySession } from "@/lib/auth";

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