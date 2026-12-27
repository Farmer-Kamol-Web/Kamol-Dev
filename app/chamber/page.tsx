"use client";

import { useSite } from "@/context/SiteContext";
import { useLanguage } from "@/context/LanguageContext";

export default function ChamberPage() {
  const { site, whatsappLink } = useSite();
  const { t } = useLanguage();

  return (
    <main className="min-h-screen py-12">
      <div className="container-custom">
        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            {t("চেম্বার ও অ্যাপয়েন্টমেন্ট", "Chamber & Appointment")}
          </h1>
          <div className="w-20 h-1 bg-teal-600 mx-auto rounded"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Chamber Info Card */}
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
            <div className="bg-teal-700 text-white px-6 py-4">
              <h2 className="text-xl font-bold">
                {t("চেম্বারের তথ্য", "Chamber Information")}
              </h2>
            </div>
            <div className="p-6 space-y-5">
              {/* Hospital Name */}
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-6 w-6"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 21h18M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16M9 7h2m2 0h2M9 11h2m2 0h2M10 21v-5h4v5"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">
                    {t("হাসপাতাল", "Hospital")}
                  </p>
                  <p className="font-semibold text-gray-900">
                    {t(site.hospital.bn, site.hospital.en)}
                  </p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-6 w-6"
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
                <div>
                  <p className="text-sm text-gray-500 mb-1">
                    {t("ঠিকানা", "Address")}
                  </p>
                  <p className="font-semibold text-gray-900">
                    {t(site.address.bn, site.address.en)}
                  </p>
{site.mapUrl && (
  <a
    href={site.mapUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-teal-700 hover:underline"
  >
    {t("📍 ম্যাপে দেখুন", "📍 View on Google Maps")}
  </a>
)}
                </div>
              </div>

              {/* Time */}
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-6 w-6"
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
                <div>
                  <p className="text-sm text-gray-500 mb-1">
                    {t("সময়সূচি", "Schedule")}
                  </p>
                  <p className="font-semibold text-gray-900">
                    {t(site.day.bn, site.day.en)}
                  </p>
                  <p className="text-teal-700 font-bold text-lg">
                    {t(site.timeRange.bn, site.timeRange.en)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Serial / Contact Card */}
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
            <div className="bg-red-600 text-white px-6 py-4">
              <h2 className="text-xl font-bold">
                {t("সিরিয়াল নিন", "Take Serial")}
              </h2>
            </div>
            <div className="p-6 space-y-6">
              <p className="text-gray-600">
                {t(
                  "সিরিয়ালের জন্য নিচের নাম্বারে কল করুন অথবা WhatsApp করুন।",
                  "Call or WhatsApp the numbers below to take a serial.",
                )}
              </p>

              {/* Phone Numbers */}
              <div className="space-y-3">
                <a
                  href={`tel:${site.phones[0].number}`}
                  className="flex items-center gap-3 bg-gray-50 hover:bg-teal-50 border border-gray-200 hover:border-teal-300 rounded-xl px-5 py-4 transition"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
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
                        d="M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"
                      />
                    </svg>
                  </span>
                  <div>
                    <p className="text-sm text-gray-500">
                      {t("সিরিয়াল নাম্বার ১", "Serial Number 1")}
                    </p>
                    <p className="font-bold text-lg text-gray-900">
                      {site.phones[0].display}
                    </p>
                  </div>
                </a>

                {site.phones[1] && (
<a
                  href={`tel:${site.phones[1].number}`}
                  className="flex items-center gap-3 bg-gray-50 hover:bg-teal-50 border border-gray-200 hover:border-teal-300 rounded-xl px-5 py-4 transition"
                >
                  <span className="text-2xl">📞</span>
                  <div>
                    <p className="text-sm text-gray-500">
                      {t("সিরিয়াল নাম্বার ২", "Serial Number 2")}
                    </p>
                    <p className="font-bold text-lg text-gray-900">
                      {site.phones[1].display}
                    </p>
                  </div>
                </a>
)}
              </div>

              {/* WhatsApp Button */}
              <a
                href={whatsappLink(t(site.whatsappMessage.bn, site.whatsappMessage.en))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3.5 rounded-xl transition"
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
                {t("WhatsApp-এ সিরিয়াল নিন", "Take Serial on WhatsApp")}
              </a>
            </div>
          </div>
        </div>

        {site.extraChambers?.length ? (
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {site.extraChambers.map((c) => (
              <div key={c.id} className="rounded-xl border border-gray-200 bg-white p-5">
                <h2 className="text-lg font-bold text-gray-900">{t(c.name.bn, c.name.en)}</h2>
                <p className="text-gray-600">{t(c.address.bn, c.address.en)}</p>
                <p className="mt-2 font-semibold text-teal-700">{t(c.day.bn, c.day.en)} • {t(c.time.bn, c.time.en)}</p>
                {c.mapUrl && (
                  <a href={c.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block underline">
                    {t("ম্যাপে দেখুন", "View on map")}
                  </a>
                )}
              </div>
            ))}
          </div>
        ) : null}

        {/* Note */}
        <div className="mt-10 bg-amber-50 border border-amber-200 rounded-xl p-5 text-center">
          <p className="text-amber-800 text-sm">
            {t(site.chamberNote.bn, site.chamberNote.en)}
          </p>
        </div>
      </div>
    </main>
  );
}
