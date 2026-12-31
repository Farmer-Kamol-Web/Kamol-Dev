"use client";

import { useSite } from "@/context/SiteContext";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";

export default function Home() {
  const { site } = useSite();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative overflow-hidden bg-teal-900 text-white pt-8 pb-24 md:pt-24 md:pb-36"
      >
        <Image
          src={site.heroImage}
          alt=""
          aria-hidden="true"
          fill
          priority
          quality={60}
          sizes="100vw"
          className="object-cover object-center"
        />
<div
          aria-hidden="true"
          className="absolute inset-0 z-0 bg-gradient-to-r from-teal-950/90 via-teal-900/75 to-teal-800/50"
        />

        <div className="container-custom relative z-10">
          <div className="flex flex-col-reverse md:flex-row items-center gap-6 md:gap-10">
            {/* Left Content */}
            <div className="flex-1 text-center md:text-left">
              <p className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm font-medium text-teal-100 backdrop-blur">
                {t(site.title.bn, site.title.en)}
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight mb-4 leading-tight">
                {t(site.name.bn, site.name.en)}
              </h1>
              <p className="text-teal-100 text-lg mb-8 max-w-xl">
                {t(site.degreesSummary.bn, site.degreesSummary.en)}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                <a
                  href={site.appointment ? "/appointment" : `tel:${site.phones[0].number}`}
                  className="rounded-full bg-white px-8 py-3 text-center font-semibold text-teal-800 shadow-lg transition hover:-translate-y-0.5 hover:bg-teal-50"
                >
                  {t("সিরিয়াল নিন", "Book Serial")}
                </a>
                <Link
                  href="/chamber"
                  className="border border-white/50 text-white font-semibold px-8 py-3 rounded-full backdrop-blur hover:bg-white/10 transition text-center"
                >
                  {t("চেম্বার দেখুন", "View Chamber")}
                </Link>
              </div>
            </div>

            {/* Right - Doctor's Real Photo */}
            <div className="flex-shrink-0">
              <div className="relative w-36 h-36 md:w-68 md:h-68 overflow-hidden rounded-full border-4 border-white/80 shadow-2xl ring-8 ring-white/15">
                <Image
                  src={site.photo}
                  alt={`${site.name.bn} — ${site.title.bn}`}
                  fill
                  priority
                  sizes="(max-width: 768px) 192px, 256px"
                  className="object-cover object-top scale-110"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info Cards */}
      <section className="relative z-10 -mt-16 md:-mt-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Chamber Time */}
            <div className="group rounded-3xl border border-gray-100 bg-white p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-lg">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-100 text-teal-700 transition-colors group-hover:bg-teal-700 group-hover:text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-7 w-7"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 7v5l3 2"
                  />
                </svg>
              </div>

              <h3 className="mb-2 text-lg font-bold text-teal-950">
                {t("চেম্বারের সময়", "Chamber Time")}
              </h3>
              <p className="mb-1 text-gray-600">
                {t(site.day.bn, site.day.en)}
              </p>
              <p className="font-semibold text-teal-800">
                {t(site.timeRange.bn, site.timeRange.en)}
              </p>
            </div>

            {/* Chamber Address */}
            <div className="group rounded-3xl border border-gray-100 bg-white p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-7 w-7"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"
                  />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </div>

              <h3 className="mb-2 text-lg font-bold text-blue-950">
                {t("চেম্বারের ঠিকানা", "Chamber Address")}
              </h3>
              <p className="leading-relaxed text-gray-700">
                {t(site.chamberFullAddress.bn, site.chamberFullAddress.en)}
              </p>
            </div>

            {/* Appointment Numbers */}
            <div className="group rounded-3xl border border-gray-100 bg-white p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-rose-300 hover:shadow-lg">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-700 transition-colors group-hover:bg-rose-700 group-hover:text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-7 w-7"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"
                  />
                </svg>
              </div>

              <h3 className="mb-2 text-lg font-bold text-rose-950">
                {t("সিরিয়ালের জন্য", "For Appointment")}
              </h3>
              <p className="mb-3 text-gray-600">
                {t("ফোন করে সিরিয়াল নিন", "Call to book an appointment")}
              </p>

              <div className="space-y-2">
                <a
                  href={`tel:${site.phones[0].number}`}
                  className="block font-semibold text-rose-800 transition hover:text-rose-950 hover:underline"
                >
                  {site.phones[0].display}
                </a>
                {site.phones[1] && (
<a
                  href={`tel:${site.phones[1].number}`}
                  className="block font-semibold text-rose-800 transition hover:text-rose-950 hover:underline"
                >
                  {site.phones[1].display}
                </a>
)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="py-16">
        <div className="container-custom text-center">
          <h2 className="mb-8 text-2xl font-bold text-gray-900 md:text-3xl">{t("যেসব সেবা পাবেন", "How I Can Help")}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {site.services.slice(0, 3).map((s) => (
              <div key={s.titleEn} className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-3 text-4xl">{s.icon}</div>
                <h3 className="mb-2 font-bold text-gray-900">{t(s.titleBn, s.titleEn)}</h3>
                <p className="text-sm text-gray-600">{t(s.descBn, s.descEn)}</p>
              </div>
            ))}
          </div>
          <Link href="/services" className="mt-8 inline-block font-semibold text-teal-700 hover:underline">{t("সব সার্ভিস দেখুন →", "View all services →")}</Link>
        </div>
      </section>

      {/* Qualifications */}
      <section className="py-16 bg-teal-50/60">
        <div className="container-custom text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
            {t("যোগ্যতা ও অভিজ্ঞতা", "Qualifications & Experience")}
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {site.badges.map((item) => (
              <span
                key={item}
                className="bg-white border border-teal-200 text-teal-800 px-4 py-2 rounded-full text-sm font-medium shadow-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
