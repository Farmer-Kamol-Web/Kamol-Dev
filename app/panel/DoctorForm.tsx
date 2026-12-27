import { db } from "@/lib/db";
import { saveDoctor } from "./actions";

const input = "w-full rounded-lg border border-gray-300 px-3 py-2";

export default async function DoctorForm() {
  const doctors = await db.user.findMany({ where: { role: "DOCTOR" }, select: { id: true, phone: true } });
  return (
    <form action={saveDoctor} className="space-y-3">
      <p className="text-sm text-gray-600">নতুন নম্বর দিলে অ্যাকাউন্ট তৈরি হবে, আগের নম্বর দিলে পাসওয়ার্ড বদলাবে।</p>
      {doctors.map((d) => (
        <p key={d.id} className="text-sm">✓ {d.phone}</p>
      ))}
      <input name="phone" inputMode="tel" required placeholder="ডাক্তারের ফোন (১১ সংখ্যা)" className={input} />
      <input name="password" type="password" required minLength={8} autoComplete="new-password" placeholder="পাসওয়ার্ড (অন্তত ৮ অক্ষর)" className={input} />
      <button className="w-full rounded-lg bg-teal-700 py-3 font-semibold text-white">সেভ করুন</button>
    </form>
  );
}
