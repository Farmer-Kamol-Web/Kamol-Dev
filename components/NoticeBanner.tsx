"use client";

import { useSite } from "@/context/SiteContext";
import { useLanguage } from "@/context/LanguageContext";

// সাইটের ওপরের নোটিশ ব্যানার।
// চালু/বন্ধ করা এবং লেখা বদলানো সবই site.ts-এর notice ঘর থেকে হয়।
export default function NoticeBanner() {
  const { site } = useSite();
  const { t } = useLanguage();
  const text = t(site.notice.bn, site.notice.en).trim();

  if (!site.notice.enabled || !text) return null;

  return (
    <div
      role="status"
      className="border-b border-amber-300 bg-amber-100 px-4 py-2 text-center text-sm font-medium text-amber-900"
    >
      {text}
    </div>
  );
}
