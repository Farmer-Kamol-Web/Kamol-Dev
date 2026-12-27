import { getSite } from "@/lib/getSite";
import { themeCss } from "@/lib/theme";
import { SiteProvider } from "@/context/SiteContext";
import type { Metadata } from "next";
import { Inter, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";
import MobileBottomBar from "@/components/MobileBottomBar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoBengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bengali",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return {
    title: {
      default: `${site.name.bn} | ${site.shortTitle.bn}`,
      template: `%s | ${site.name.bn}`,
    },
    description: `${site.name.bn} — ${site.title.bn}। যোগ্যতা, চেম্বারের ঠিকানা, রোগী দেখার সময় এবং সিরিয়ালের জন্য যোগাযোগের তথ্য জানুন।`,
    keywords: [
      site.name.bn,
      site.name.en,
      site.shortTitle.bn,
      site.title.en,
      site.location.bn,
    ],
    metadataBase: new URL(site.siteUrl),
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "website",
      locale: "bn_BD",
      title: `${site.name.bn} | ${site.title.bn}`,
      description: "ডাক্তারের যোগ্যতা, চেম্বারের সময়, ঠিকানা এবং সিরিয়ালের তথ্য জানুন।",
      siteName: site.name.en,
      images: [{ url: site.photo, alt: site.name.en }],
    },
    twitter: {
      card: "summary",
      title: `${site.name.bn} | ${site.title.bn}`,
      images: [site.photo],
    },
  };
}

import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/Navbar";
import NoticeBanner from "@/components/NoticeBanner";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import JsonLd from "@/components/JsonLd";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const site = await getSite();
  return (
    <html lang="bn">
      <body className={`${inter.variable} ${notoBengali.variable} antialiased pb-16 md:pb-0`}>
        <style>{themeCss(site.themeColor)}</style>
        <SiteProvider site={site}>
        <LanguageProvider>
          <NoticeBanner />
          <Navbar />
          <main className="min-h-[70vh]">{children}</main>
          <Footer />
          <WhatsAppButton />
          <MobileBottomBar />
          <JsonLd />
        </LanguageProvider>
        </SiteProvider>
      </body>
    </html>
  );
}
