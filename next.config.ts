import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Codespaces-এ লোকাল পরীক্ষার জন্য (লাইভ সাইটে প্রযোজ্য নয়)
  experimental: {
    serverActions: {
      bodySizeLimit: "4mb",
      ...(process.env.NODE_ENV === "development" ? { allowedOrigins: ["localhost:3000", "*.app.github.dev"] } : {}),
    },
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" }],
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
