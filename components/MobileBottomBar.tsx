"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSite } from "@/context/SiteContext";
import { useLanguage } from "@/context/LanguageContext";

export default function MobileBottomBar() {
  const { site } = useSite();
  const { t } = useLanguage();
  const pathname = usePathname();

  const items = [
    { href: "/", label: t("হোম", "Home"), d: "M3 11 12 3l9 8M5 10v10h14V10" },
    { href: "/chamber", label: t("চেম্বার", "Chamber"), d: "M5 21V3h14v18M3 21h18M12 7v6M9 10h6" },
    {
      href: site.appointment ? "/appointment" : `tel:${site.phones[0].number}`,
      label: t("সিরিয়াল", "Serial"),
      d: "M7 3v4M17 3v4M4 9h16M4 5h16v16H4ZM9 15l2 2 4-4",
      main: true,
    },
    { href: "/contact", label: t("যোগাযোগ", "Contact"), d: "M3 5h18v14H3ZM3 7l9 6 9-6" },
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 gap-1 border-t border-gray-100 bg-white/95 px-2 pt-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(15,118,110,0.12)] backdrop-blur md:hidden">
      {items.map((item) => {
        const active = pathname === item.href;
        const color = item.main
          ? "bg-teal-700 text-white shadow-md"
          : active
            ? "bg-teal-50 text-teal-700"
            : "text-gray-500";
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`flex flex-col items-center gap-0.5 rounded-2xl py-1.5 text-xs font-bold transition active:scale-95 ${color}`}
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
              <path d={item.d} />
            </svg>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
