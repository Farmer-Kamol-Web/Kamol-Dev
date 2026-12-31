"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useSite } from "@/context/SiteContext";
import { useLanguage } from "@/context/LanguageContext";

const icons: Record<string, string> = {
  "/": "M3 11 12 3l9 8M5 10v10h14V10",
  "/about": "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4 21a8 8 0 0 1 16 0",
  "/services": "M12 5v14M5 12h14",
  "/chamber": "M5 21V3h14v18M3 21h18M12 7v6M9 10h6",
  "/contact": "M3 5h18v14H3ZM3 7l9 6 9-6",
  "/blog": "M5 3h14v18H5ZM9 8h6M9 12h6M9 16h4",
  "/gallery": "M3 4h18v16H3ZM3 16l5-5 5 5 3-3 5 5",
  "/faq": "M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2M12 18h.01",
  "/testimonials": "m12 3 3 6 6 1-4.500 4.500 1 6.500-5.500-3-5.500 3 1-6.500L3 10l6-1Z",
  "/appointment": "M7 3v4M17 3v4M4 9h16M4 5h16v16H4ZM9 15l2 2 4-4",
};

export default function Navbar() {
  const { site } = useSite();
  const { language, setLanguage, t } = useLanguage();
  const pathname = usePathname();
  const [openAt, setOpenAt] = useState<string | null>(null);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isOpen = openAt === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled((was) => window.scrollY > (was ? 10 : 40));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // মেনু খোলা থাকলে পেছনের পেজ স্ক্রল হবে না
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenAt(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const mainItems = [
    { href: "/", bn: "হোম", en: "Home" },
    { href: "/about", bn: "আমার সম্পর্কে", en: "About" },
    { href: "/services", bn: "সার্ভিস", en: "Services" },
    { href: "/chamber", bn: "চেম্বার", en: "Chamber" },
    { href: "/contact", bn: "যোগাযোগ", en: "Contact" },
  ];
  const moreItems = [
    ...(site.blog ? [{ href: "/blog", bn: "ব্লগ", en: "Blog" }] : []),
    ...(site.gallery ? [{ href: "/gallery", bn: "গ্যালারি", en: "Gallery" }] : []),
    ...(site.faq ? [{ href: "/faq", bn: "প্রশ্নোত্তর", en: "FAQ" }] : []),
    ...(site.testimonials ? [{ href: "/testimonials", bn: "মতামত", en: "Reviews" }] : []),
  ];
  const serial = site.appointment ? [{ href: "/appointment", bn: "সিরিয়াল নিন", en: "Book Serial" }] : [];

  const linkClass = (href: string) =>
    `whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition ${
      pathname === href ? "bg-teal-100 text-teal-800" : "text-gray-700 hover:bg-teal-50 hover:text-teal-700"
    }`;

  const languageToggle = (
    <div className="flex shrink-0 items-center rounded-full bg-gray-100 p-0.5">
      {(["bn", "en"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLanguage(code)}
          className={`rounded-full px-2.5 py-1 text-xs font-bold transition ${language === code ? "bg-teal-700 text-white" : "text-gray-600"}`}
        >
          {code === "bn" ? "বাং" : "EN"}
        </button>
      ))}
    </div>
  );

  return (
    <>
      <nav className={`sticky top-0 z-50 border-b border-teal-100 bg-white/95 backdrop-blur transition-shadow ${scrolled ? "shadow-lg" : ""}`}>
        <div className={`container-custom flex items-center justify-between gap-2 transition-all duration-300 ${scrolled ? "h-14" : "h-18"}`}>
          <Link href="/" className="flex min-w-0 items-center gap-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-teal-800 text-lg font-bold text-white shadow-md">
              {site.logoText}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-extrabold leading-tight text-teal-900 sm:text-base">{t(site.name.bn, site.name.en)}</p>
              <p className="truncate text-xs text-gray-500">{t(site.shortTitle.bn, site.shortTitle.en)}</p>
            </div>
          </Link>

          <div className="hidden items-center gap-3 lg:flex">
            <div className="flex items-center">
              {mainItems.map((item) => (
                <Link key={item.href} href={item.href} className={linkClass(item.href)}>{t(item.bn, item.en)}</Link>
              ))}
              {moreItems.length > 0 && (
                <div className="relative" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setMoreOpen(false); }}>
                  <button type="button" onClick={(e) => { e.currentTarget.focus(); setMoreOpen(!moreOpen); }} aria-expanded={moreOpen} className={linkClass(moreItems.some((i) => i.href === pathname) ? pathname : "")}>
                    {t("আরও", "More")} ▾
                  </button>
                  {moreOpen && (
                    <div className="absolute right-0 mt-2 w-44 rounded-2xl border border-gray-100 bg-white p-2 shadow-xl">
                      {moreItems.map((item) => (
                        <Link key={item.href} href={item.href} onClick={() => setMoreOpen(false)} className={`block ${linkClass(item.href)}`}>{t(item.bn, item.en)}</Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
            {serial.map((item) => (
              <Link key={item.href} href={item.href} className="whitespace-nowrap rounded-full bg-teal-700 px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-teal-800">{t(item.bn, item.en)}</Link>
            ))}
            {languageToggle}
          </div>

          <div className="flex shrink-0 items-center gap-1 lg:hidden">
            {languageToggle}
            <button type="button" onClick={() => setOpenAt(pathname)} aria-label={t("মেনু খুলুন", "Open menu")} aria-expanded={isOpen} className="rounded-xl p-2 text-gray-700">
              <Icon d="M4 6h16M4 12h16M4 18h16" />
            </button>
          </div>
        </div>
      </nav>

      {/* মোবাইল মেনু: ডান পাশ থেকে */}
      <div className={`fixed inset-0 z-[60] transition-all duration-300 lg:hidden ${isOpen ? "visible" : "invisible"}`}>
        <div onClick={() => setOpenAt(null)} className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`} />
        <aside className={`absolute inset-y-0 right-0 flex w-72 max-w-[85%] flex-col overflow-y-auto bg-white p-4 shadow-2xl transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
          <div className="mb-3 flex items-center justify-between border-b border-teal-100 pb-3">
            <p className="font-extrabold text-teal-900">{t("মেনু", "Menu")}</p>
            <button type="button" onClick={() => setOpenAt(null)} aria-label={t("মেনু বন্ধ করুন", "Close menu")} className="rounded-full bg-gray-100 p-2">
              <Icon d="M6 6l12 12M18 6 6 18" />
            </button>
          </div>
          {[...mainItems, ...moreItems, ...serial].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpenAt(null)}
              className={`flex items-center gap-3 rounded-xl px-3 py-3 font-semibold ${pathname === item.href ? "bg-teal-700 text-white" : "text-gray-700 hover:bg-teal-50"}`}
            >
              <Icon d={icons[item.href]} />
              {t(item.bn, item.en)}
            </Link>
          ))}
        </aside>
      </div>
    </>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <svg className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
