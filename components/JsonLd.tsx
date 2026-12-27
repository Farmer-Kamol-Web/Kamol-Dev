import { getSite } from "@/lib/getSite";

// Google-এর মতো সার্চ ইঞ্জিনকে ডাক্তারের তথ্য বোঝানোর জন্য (Physician structured data)।
// সব মান site.ts থেকে আসে, এখানে কিছু বদলাতে হয় না।
export default async function JsonLd() {
  const site = await getSite();
  const data = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: site.name.en,
    alternateName: site.name.bn,
    description: site.title.en,
    url: site.siteUrl,
    image: site.photo.startsWith("http") ? site.photo : `${site.siteUrl}${site.photo}`,
    telephone: `+${site.whatsapp}`,
    medicalSpecialty: site.seo.specialty,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.seo.streetAddress,
      addressLocality: site.seo.addressLocality,
      addressRegion: site.seo.addressRegion,
      addressCountry: site.seo.addressCountry,
    },
    openingHoursSpecification: site.seo.openingHours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.day,
      opens: h.opens,
      closes: h.closes,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
