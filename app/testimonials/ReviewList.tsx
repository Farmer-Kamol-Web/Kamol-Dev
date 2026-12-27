"use client";

import { useLanguage } from "@/context/LanguageContext";

type Review = { id: number; name: string; textBn: string; textEn: string };

export default function ReviewList({ rows }: { rows: Review[] }) {
  const { t } = useLanguage();
  return (
    <main className="min-h-screen py-12">
      <div className="container-custom">
        <h1 className="mb-8 text-center text-3xl font-bold">{t("রোগীর মতামত", "Patient Reviews")}</h1>
        {!rows.length && <p className="text-center text-gray-600">{t("এখনো কোনো মতামত নেই।", "No reviews yet.")}</p>}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rows.map((r) => (
            <figure key={r.id} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-md">
              <blockquote className="whitespace-pre-line text-gray-700">{t(r.textBn, r.textEn)}</blockquote>
              <figcaption className="mt-4 font-semibold text-teal-800">— {r.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </main>
  );
}
