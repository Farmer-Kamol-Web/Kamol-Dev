"use client";

import { useLanguage } from "@/context/LanguageContext";

type Photo = { id: number; image: string; captionBn: string; captionEn: string };

export default function PhotoGrid({ photos }: { photos: Photo[] }) {
  const { t } = useLanguage();
  return (
    <main className="min-h-screen py-12">
      <div className="container-custom">
        <h1 className="mb-8 text-center text-3xl font-bold">{t("গ্যালারি", "Gallery")}</h1>
        {!photos.length && <p className="text-center text-gray-600">{t("এখনো কোনো ছবি নেই।", "No photos yet.")}</p>}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          {photos.map((p) => {
            const caption = t(p.captionBn || p.captionEn, p.captionEn || p.captionBn);
            return (
              <figure key={p.id}>
                <a href={p.image} target="_blank" rel="noreferrer">
                  <img src={p.image} alt={caption} loading="lazy" className="aspect-square w-full rounded-xl object-cover" />
                </a>
                {caption && <figcaption className="mt-2 text-center text-sm text-gray-600">{caption}</figcaption>}
              </figure>
            );
          })}
        </div>
      </div>
    </main>
  );
}
