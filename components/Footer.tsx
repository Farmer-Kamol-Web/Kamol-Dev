"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSite } from "@/context/SiteContext";
import { useLanguage } from "@/context/LanguageContext";
import HospitalScene from "@/components/HospitalScene";
import { site as config } from "@/config/site";

const heading = "mb-4 border-b-2 border-teal-400/60 pb-2 text-lg font-extrabold md:text-xl";
const link = "inline-block py-1 transition duration-200 hover:translate-x-1 hover:text-white";

export default function Footer() {
  const { site, whatsappLink } = useSite();
  const { t } = useLanguage();
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => setYear(new Date().getFullYear()), []);

  const quick = [
    [true, "/", "হোম", "Home"],
    [true, "/about", "আমার সম্পর্কে", "About"],
    [true, "/services", "সার্ভিস", "Services"],
    [true, "/chamber", "চেম্বার", "Chamber"],
    [true, "/contact", "যোগাযোগ", "Contact"],
  ] as const;
  const patient = [
    [site.appointment, "/appointment", "সিরিয়াল নিন", "Book Serial"],
    [site.blog, "/blog", "ব্লগ", "Blog"],
    [site.gallery, "/gallery", "গ্যালারি", "Gallery"],
    [site.faq, "/faq", "প্রশ্নোত্তর", "FAQ"],
    [site.testimonials, "/testimonials", "রোগীর মতামত", "Reviews"],
  ] as const;

  const columns = [
    { title: t("দ্রুত লিংক", "Quick Links"), items: quick },
    { title: t("রোগীদের জন্য", "For Patients"), items: patient.filter(([on]) => on) },
  ].filter((c) => c.items.length > 0);

  return (
    <>
      <HospitalScene />
      <footer className="bg-gradient-to-b from-teal-900 to-teal-950 text-white">
        <div className="container-custom py-10 md:py-14">
          <div className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-4 md:gap-x-8">
            <div className="min-w-0">
              <h3 className={heading}>{t(site.name.bn, site.name.en)}</h3>
              <p className="text-sm leading-relaxed text-teal-200">
                {t(site.footerAbout.bn, site.footerAbout.en)}
              </p>
            </div>

            {columns.map((column) => (
              <div key={column.title} className="min-w-0">
                <h3 className={heading}>{column.title}</h3>
                <ul className="space-y-1 text-sm text-teal-200">
                  {column.items.map(([, href, bn, en]) => (
                    <li key={href}>
                      <Link href={href} className={link}>{t(bn, en)}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="min-w-0">
              <h3 className={heading}>{t("যোগাযোগ", "Contact")}</h3>
              <ul className="space-y-1 text-sm text-teal-200">
                {site.phones.slice(0, 2).map((phone) => (
                  <li key={phone.number}>
                    <a href={`tel:${phone.number}`} className={link}>{phone.display}</a>
                  </li>
                ))}
                <li className="py-1">{t(site.location.bn, site.location.en)}</li>
                <li className="py-1">{t(site.hoursShort.bn, site.hoursShort.en)}</li>
                <li>
                  <a
                    href={whatsappLink(t(site.whatsappMessage.bn, site.whatsappMessage.en))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={link}
                  >
                    {t("WhatsApp-এ যোগাযোগ", "Contact on WhatsApp")}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div id="footer-line" className="mt-10 space-y-2 border-t border-teal-700 pt-6 text-center text-sm text-teal-300">
            <p>
              © {year ?? ""} {t(site.name.bn, site.name.en)}. {t("সর্বস্বত্ব সংরক্ষিত।", "All rights reserved.")}
            </p>
            <p>
              <a
                href={config.developer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-block py-1"
              >
                <span className="text-teal-300">{config.developer.label} </span>
                <span className="font-bold text-amber-300 underline-offset-4 group-hover:underline">
                  {config.developer.name}
                </span>
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
