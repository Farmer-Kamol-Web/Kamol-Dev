"use client";

import { useSite } from "@/context/SiteContext";
import { useLanguage } from "@/context/LanguageContext";

export default function ServicesPage() {
  const { site } = useSite();
  const { t } = useLanguage();

  const services = site.services;

  return (
    <main className="min-h-screen py-12">
      <div className="container-custom">
        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            {t("আমার সার্ভিসসমূহ", "My Services")}
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t(site.servicesIntro.bn, site.servicesIntro.en)}
          </p>
          <div className="w-20 h-1 bg-teal-600 mx-auto rounded mt-4"></div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg hover:border-teal-200 transition"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {t(service.titleBn, service.titleEn)}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {t(service.descBn, service.descEn)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
