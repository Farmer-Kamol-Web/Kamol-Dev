"use client";

import { createContext, useContext } from "react";
import type { Site } from "@/lib/getSite";

const SiteContext = createContext<Site | null>(null);

export function SiteProvider({ site, children }: { site: Site; children: React.ReactNode }) {
  return <SiteContext value={site}>{children}</SiteContext>;
}

export function useSite() {
  const site = useContext(SiteContext);
  if (!site) throw new Error("SiteProvider নেই");
  const whatsappLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  return { site, whatsappLink };
}
