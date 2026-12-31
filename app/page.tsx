"use client";

import { useEffect, useRef } from "react";
import { useSite } from "@/context/SiteContext";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";

export default function Home() {
  const { site } = useSite();
  const { t } = useLanguage();
  const slider = useRef<HTMLDivElement>(null);
  const touchedAt = useRef(0);

  // মোবাইলে সার্ভিস কার্ড ৩ সেকেন্ড পরপর নিজে সরে, ছোঁয়ার পর ৫ সেকেন্ড থামে
  useEffect(() => {
    const timer = setInterval(() => {
      const el = slider.current;
      if (!el || el.scrollWidth <= el.clientWidth + 1 || Date.now() - touchedAt.current < 5000) return;
      const card = el.firstElementChild as HTMLElement;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
      el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + card.offsetWidth + 16, behavior: "smooth" });
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-teal-900 pt-6 pb-24 text-white md:pt-20 md:pb-32">
        <Image src={site.heroImage} alt="" fill priority quality={60} sizes="100vw" className="object-cover object-center" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-teal-950/95 via-teal-900/85 to-teal-700/60" />

        <div className="container-custom relative z-10 flex flex-col-reverse items-center gap-6 md:flex-row md:gap-12">
          <div className="flex-1 text-center md:text-left">
            <p className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm font-medium text-teal-100 backdrop-blur">
              {t(site.title.bn, site.title.en)}
            </p>
            <h1 className="mb-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-6xl">
              {t(site.name.bn, site.name.en)}
            </h1>
            <p className="mx-auto mb-7 max-w-xl text-base text-teal-100 md:mx-0 md:text-xl">
              {t(site.degreesSummary.bn, site.degreesSummary.en)}
            </p>
            <div className="grid grid-cols-2 gap-3 sm:flex sm:justify-center md:justify-start">
              <a
                href={site.appointment ? "/appointment" : `tel:${site.phones[0].number}`}
                className="rounded-full bg-white px-4 py-3 text-center font-bold text-teal-800 shadow-lg transition hover:bg-teal-50 sm:px-8"
              >
                {t("সিরিয়াল নিন", "Book Serial")}
              </a>
              <Link href="/chamber" className="rounded-full border border-white/50 px-4 py-3 text-center font-bold backdrop-blur transition hover:bg-white/10 sm:px-8">
                {t("চেম্বার দেখুন", "View Chamber")}
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/5] w-52 shrink-0 md:w-80">
            <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border-2 border-teal-300/50" />
            <div className="relative h-full overflow-hidden rounded-[2rem] border border-white/30 bg-white/10 shadow-2xl">
              <Image src={site.photo} alt={`${site.name.bn} — ${site.title.bn}`} fill priority sizes="(max-width: 768px) 208px, 320px" className="object-cover object-top" />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info Cards */}
      <section className="relative z-10 -mt-14 animate-none! md:-mt-16">
        <div className="container-custom grid gap-3 md:grid-cols-3 md:gap-6">
          <InfoCard title={t("চেম্বারের সময়", "Chamber Time")} d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 7v5l3 2">
            <p>{t(site.day.bn, site.day.en)}</p>
            <p className="font-bold text-teal-800">{t(site.timeRange.bn, site.timeRange.en)}</p>
          </InfoCard>
          <InfoCard title={t("চেম্বারের ঠিকানা", "Chamber Address")} d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM12 8v4M10 10h4">
            <p>{t(site.chamberFullAddress.bn, site.chamberFullAddress.en)}</p>
          </InfoCard>
          <InfoCard title={t("সিরিয়ালের জন্য", "For Appointment")} d="M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z">
            {site.phones.slice(0, 2).map((phone) => (
              <a key={phone.number} href={`tel:${phone.number}`} className="block font-bold text-teal-800 hover:underline">
                {phone.display}
              </a>
            ))}
          </InfoCard>
        </div>
      </section>

      {/* Services preview */}
      <section className="py-14 md:py-20">
        <div className="container-custom text-center">
          <h2 className="text-2xl font-extrabold text-gray-900 md:text-4xl">{t("যেসব সেবা পাবেন", "How I Can Help")}</h2>
          <div aria-hidden="true" className="mx-auto mt-3 h-1 w-16 rounded-full bg-teal-600" />
          <div
            ref={slider}
            onTouchStart={() => (touchedAt.current = Infinity)}
            onTouchEnd={() => (touchedAt.current = Date.now())}
            onTouchCancel={() => (touchedAt.current = Date.now())}
            className="-mx-4 mt-6 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 py-3 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
            {site.services.slice(0, 3).map((service) => (
              <div key={service.titleEn} className="relative w-[78%] shrink-0 snap-start overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-md before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-teal-600 before:opacity-0 before:transition hover:before:opacity-100 sm:w-[45%] md:w-auto">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-3xl ring-8 ring-teal-50/50">{service.icon}</div>
                <h3 className="mb-2 text-lg font-bold text-gray-900">{t(service.titleBn, service.titleEn)}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{t(service.descBn, service.descEn)}</p>
              </div>
            ))}
          </div>
          <Link href="/services" className="mt-6 inline-block rounded-full border-2 border-teal-700 px-6 py-2.5 font-bold text-teal-700 transition hover:bg-teal-700 hover:text-white">
            {t("সব সার্ভিস দেখুন →", "View all services →")}
          </Link>
        </div>
      </section>

      {/* Qualifications */}
      <section className="bg-gradient-to-br from-teal-900 to-teal-950 py-14 text-white md:py-20">
        <div className="container-custom text-center">
          <h2 className="text-2xl font-extrabold md:text-4xl">{t("যোগ্যতা ও অভিজ্ঞতা", "Qualifications & Experience")}</h2>
          <div aria-hidden="true" className="mx-auto mt-3 h-1 w-16 rounded-full bg-amber-300" />
          <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {site.badges.map((item) => (
              <li key={item} className="flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 p-3 text-left text-sm font-semibold md:p-4">
                <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-300 font-extrabold text-teal-950">✓</span>
                <span className="min-w-0 break-words">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

function InfoCard({ title, d, children }: { title: string; d: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4 rounded-3xl border border-teal-100 bg-white p-4 shadow-xl md:flex-col md:p-6">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-600 to-teal-800 text-white shadow-md md:h-14 md:w-14">
        <svg className="h-6 w-6 md:h-7 md:w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={d} />
        </svg>
      </div>
      <div className="min-w-0 text-gray-600">
        <h3 className="mb-1 text-lg font-extrabold text-teal-950">{title}</h3>
        {children}
      </div>
    </div>
  );
}
