"use client";

import { useActionState, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { book } from "./actions";

type Chamber = { id: number; nameBn: string; nameEn: string; dayBn: string; dayEn: string; timeBn: string; timeEn: string };

export default function BookingForm({ chambers, min, max }: { chambers: Chamber[]; min: string; max: string }) {
  const { t } = useLanguage();
  const [result, action, pending] = useActionState(book, {});
  const [v, setV] = useState({ chamberId: String(chambers[0]?.id ?? ""), date: "", name: "", phone: "" });
  const field = (key: keyof typeof v) => ({
    name: key,
    required: true,
    value: v[key],
    onChange: (e: { target: { value: string } }) => setV({ ...v, [key]: e.target.value }),
    className: "w-full rounded-lg border border-gray-300 bg-white px-4 py-3",
  });
  const errors = {
    input: t("সব ঘর ঠিকভাবে পূরণ করুন (ফোন ১১ সংখ্যার)।", "Please fill all fields correctly (11-digit phone)."),
    closed: t("ওই দিন চেম্বার বন্ধ।", "The chamber is closed on that day."),
    full: t("ওই দিনের সিরিয়াল শেষ।", "No serials left for that day."),
    off: t("অনলাইন সিরিয়াল এখন বন্ধ।", "Online booking is off."),
    busy: t("আবার চেষ্টা করুন।", "Please try again."),
  };

  return (
    <main className="min-h-screen py-12">
      <div className="container-custom max-w-md">
        <h1 className="mb-6 text-center text-3xl font-bold">{t("অনলাইন সিরিয়াল", "Book an Appointment")}</h1>
        {result.serial && (
          <p className="mb-4 rounded-xl bg-teal-50 p-4 text-center font-bold text-teal-800">
            {t("আপনার সিরিয়াল", "Your serial")}: {result.serial} ({result.date})<br />
            <span className="text-sm font-normal">{t("স্ক্রিনশট রেখে দিন।", "Please take a screenshot.")}</span>
          </p>
        )}
        {result.error && <p className="mb-4 text-red-600">{errors[result.error]}</p>}
        <form action={action} className="space-y-3">
          <select {...field("chamberId")}>
            {chambers.map((c) => (
              <option key={c.id} value={c.id}>{t(c.nameBn, c.nameEn)} — {t(c.dayBn, c.dayEn)}, {t(c.timeBn, c.timeEn)}</option>
            ))}
          </select>
          <input type="date" min={min} max={max} {...field("date")} />
          <input placeholder={t("রোগীর নাম", "Patient name")} maxLength={80} {...field("name")} />
          <input inputMode="tel" placeholder="01XXXXXXXXX" {...field("phone")} />
          <button disabled={pending || !chambers.length} className="w-full rounded-lg bg-teal-700 py-3 font-semibold text-white disabled:opacity-50">
            {t("সিরিয়াল নিন", "Get serial")}
          </button>
        </form>
      </div>
    </main>
  );
}
