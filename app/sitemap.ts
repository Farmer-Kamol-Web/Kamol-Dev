import { site } from "@/config/site";
import type { MetadataRoute } from "next";

const siteUrl = site.siteUrl;

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/services", "/chamber", "/contact"];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
