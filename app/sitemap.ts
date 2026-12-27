import { site } from "@/config/site";
import { getPosts } from "@/lib/posts";
import type { MetadataRoute } from "next";

const siteUrl = site.siteUrl;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  const routes = ["", "/about", "/services", "/chamber", "/contact", ...(posts.length ? ["/blog", ...posts.map((p) => `/blog/${p.slug}`)] : [])];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
