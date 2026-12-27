"use client";

import { useSite } from "@/context/SiteContext";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { useState } from "react";

export default function Navbar() {
  const { site } = useSite();
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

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
  const navItems = [...mainItems, ...moreItems, ...serial];
  const [moreOpen, setMoreOpen] = useState(false);
  const linkClass = "whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-teal-50 hover:text-teal-700";

  return (
    <nav className="bg-white/95 backdrop-blur shadow-sm sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Name */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-teal-700 rounded-full flex items-center justify-center text-white font-bold text-lg">
              {site.logoText}
            </div>
            <div className="hidden sm:block">
              <p className="font-bold text-teal-800 text-sm leading-tight">
                {t(site.name.bn, site.name.en)}
              </p>
              <p className="text-xs text-gray-500">
                {t(site.shortTitle.bn, site.shortTitle.en)}
              </p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="flex items-center">
              {mainItems.map((item) => (
                <Link key={item.href} href={item.href} className={linkClass}>{t(item.bn, item.en)}</Link>
              ))}
              {moreItems.length > 0 && (
                <div className="relative" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setMoreOpen(false); }}>
                  <button type="button" onClick={(e) => { e.currentTarget.focus(); setMoreOpen(!moreOpen); }} aria-expanded={moreOpen} className={linkClass}>
                    {t("আরও", "More")} ▾
                  </button>
                  {moreOpen && (
                    <div className="absolute right-0 mt-2 w-44 rounded-2xl border border-gray-100 bg-white p-2 shadow-xl">
                      {moreItems.map((item) => (
                        <Link key={item.href} href={item.href} onClick={() => setMoreOpen(false)} className={`block ${linkClass}`}>{t(item.bn, item.en)}</Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
            {serial.map((item) => (
              <Link key={item.href} href={item.href} className="whitespace-nowrap rounded-full bg-teal-700 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-teal-800">{t(item.bn, item.en)}</Link>
            ))}

            {/* Language Toggle */}
            <div className="flex items-center gap-1 bg-gray-100 rounded-full p-1">
              <button
                onClick={() => setLanguage("bn")}
                className={`px-3 py-1 rounded-full text-sm font-medium transition ${
                  language === "bn"
                    ? "bg-teal-700 text-white"
                    : "text-gray-600 hover:bg-gray-200"
                }`}
              >
                বাং
              </button>
              <button
                onClick={() => setLanguage("en")}
                className={`px-3 py-1 rounded-full text-sm font-medium transition ${
                  language === "en"
                    ? "bg-teal-700 text-white"
                    : "text-gray-600 hover:bg-gray-200"
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {/* Mobile Language Toggle + Menu Button */}
          <div className="flex items-center gap-1 lg:hidden">
            {/* BN | EN */}
            <div className="flex items-center rounded-full bg-gray-100 p-0.5">
              <button
                type="button"
                onClick={() => setLanguage("bn")}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                  language === "bn"
                    ? "bg-teal-700 text-white"
                    : "text-gray-600"
                }`}
              >
                BN
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                  language === "en"
                    ? "bg-teal-700 text-white"
                    : "text-gray-600"
                }`}
              >
                EN
              </button>
            </div>

            {/* Menu Button */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              className="rounded-xl p-2 text-gray-700 transition hover:bg-teal-50 hover:text-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div
            id="mobile-navigation"
            className="lg:hidden space-y-2 border-t border-gray-100 pb-4 pt-3"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-gray-700 hover:bg-teal-50 hover:text-teal-700"
              >
                {t(item.bn, item.en)}
              </Link>
            ))}

            <div className="flex gap-2 px-3 pt-2">
              <button
                onClick={() => setLanguage("bn")}
                className={`flex-1 py-2 rounded-md text-sm font-medium ${
                  language === "bn"
                    ? "bg-teal-700 text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                বাংলা
              </button>
              <button
                onClick={() => setLanguage("en")}
                className={`flex-1 py-2 rounded-md text-sm font-medium ${
                  language === "en"
                    ? "bg-teal-700 text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                English
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
