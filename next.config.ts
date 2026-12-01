import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [{ source: "/aldar", destination: "/developer", permanent: true }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // AVIF is ~20% smaller than WebP at the same quality — big win for the
    // image-heavy mobile payload. Falls back to WebP, then the source format.
    formats: ["image/avif", "image/webp"],
    // Trim quality a touch (75 -> 72); visually indistinguishable on photos,
    // meaningfully fewer bytes on phones.
    qualities: [72],
    // Keep optimized images cached longer so repeat/returning mobile visits
    // are served straight from the CDN.
    minimumCacheTTL: 2678400, // 31 days
  },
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
