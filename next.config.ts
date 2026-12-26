import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Codespaces-এ লোকাল পরীক্ষার জন্য (লাইভ সাইটে প্রযোজ্য নয়)
  experimental:
    process.env.NODE_ENV === "development"
      ? { serverActions: { allowedOrigins: ["localhost:3000", "*.app.github.dev"] } }
      : {},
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
