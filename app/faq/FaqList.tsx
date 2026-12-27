"use client";

import { useLanguage } from "@/context/LanguageContext";

type Faq = { id: number; questionBn: string; questionEn: string; answerBn: string; answerEn: string };

export default function FaqList({ rows }: { rows: Faq[] }) {
  const { t } = useLanguage();
  return (
    <main className="min-h-screen py-12">
      <div className="container-custom max-w-2xl space-y-3">
        <h1 className="mb-6 text-center text-3xl font-bold">{t("সাধারণ প্রশ্নোত্তর", "Frequently Asked Questions")}</h1>
        {!rows.length && <p className="text-center text-gray-600">{t("এখনো কোনো প্রশ্ন নেই।", "No questions yet.")}</p>}
        {rows.map((r) => (
          <details key={r.id} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <summary className="cursor-pointer font-semibold">{t(r.questionBn, r.questionEn)}</summary>
            <p className="mt-3 whitespace-pre-line text-gray-700">{t(r.answerBn, r.answerEn)}</p>
          </details>
        ))}
      </div>
    </main>
  );
}
