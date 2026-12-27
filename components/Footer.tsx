"use client";

import { useSite } from "@/context/SiteContext";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";
import HospitalScene from "@/components/HospitalScene";

export default function Footer() {
  const { site, whatsappLink } = useSite();
  const { t } = useLanguage();
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <>
    <HospitalScene />
    <footer className="bg-teal-900 text-white">
      <div className="container-custom py-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-3">
              {t(site.name.bn, site.name.en)}
            </h3>
            <p className="text-teal-200 text-sm leading-relaxed">
              {t(site.footerAbout.bn, site.footerAbout.en)}
            </p>
          </div>

          {/* Quick Links */}
            <div className="min-w-0">
            <h3 className="text-lg font-bold mb-3">
              {t("দ্রুত লিংক", "Quick Links")}
            </h3>
            <ul className="space-y-2 text-sm text-teal-200">
              <li>
                <Link href="/" className="hover:text-white transition">
                  {t("হোম", "Home")}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition">
                  {t("আমার সম্পর্কে", "About")}
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition">
                  {t("সার্ভিস", "Services")}
                </Link>
              </li>
              <li>
                <Link href="/chamber" className="hover:text-white transition">
                  {t("চেম্বার", "Chamber")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition">
                  {t("যোগাযোগ", "Contact")}
                </Link>
              </li>
              {([
                [site.appointment, "/appointment", "সিরিয়াল নিন", "Book Serial"],
                [site.blog, "/blog", "ব্লগ", "Blog"],
                [site.gallery, "/gallery", "গ্যালারি", "Gallery"],
                [site.faq, "/faq", "প্রশ্নোত্তর", "FAQ"],
                [site.testimonials, "/testimonials", "রোগীর মতামত", "Reviews"],
              ] as const).filter(([on]) => on).map(([, href, bn, en]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white transition">{t(bn, en)}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
            <div className="min-w-0">
            <h3 className="text-lg font-bold mb-3">
              {t("যোগাযোগ", "Contact")}
            </h3>
            <ul className="space-y-3 text-sm text-teal-200">
              <li>
                <a
                  href={`tel:${site.phones[0].number}`}
                  className="transition hover:text-white hover:underline"
                >
                  {site.phones[0].display}
                </a>
              </li>
              {site.phones[1] && (
<li>
                <a
                  href={`tel:${site.phones[1].number}`}
                  className="transition hover:text-white hover:underline"
                >
                  {site.phones[1].display}
                </a>
              </li>
)}
              <li>{t(site.location.bn, site.location.en)}</li>
              <li>{t(site.hoursShort.bn, site.hoursShort.en)}</li>
              <li>
                <a
                  href={whatsappLink(t(site.whatsappMessage.bn, site.whatsappMessage.en))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium transition hover:text-white hover:underline"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M20 11.5a8.4 8.4 0 0 1-12.7 7.2L3 20l1.3-4.1A8.5 8.5 0 1 1 20 11.5Z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.5 8.5c.5 2 2 3.5 4 4"
                    />
                  </svg>
                  {t("WhatsApp-এ যোগাযোগ", "Contact on WhatsApp")}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-teal-700 mt-8 pt-6 text-center text-sm text-teal-300">
          <p>
            © {currentYear ?? ""} {t(site.name.bn, site.name.en)}.{" "}
            {t("সর্বস্বত্ব সংরক্ষিত।", "All rights reserved.")}
          </p>
        </div>
      </div>
    </footer>
    </>
  );
}
