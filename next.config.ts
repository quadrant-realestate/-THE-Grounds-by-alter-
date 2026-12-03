import type { NextConfig } from "next";

// Every non-canonical hostname (bare domain and the *.vercel.app aliases) is redirected to the www site,
// keeping the full path, so pages, images and assets all resolve to one canonical address.
const CANONICAL = "https://www.thegroundsaldar.com";
const ALIAS_HOSTS = [
  "thegroundsaldar.com",
  "the-grounds-by-alter.vercel.app",
  "the-grounds-dubai.vercel.app",
];

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      ...ALIAS_HOSTS.map((host) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value: host }],
        destination: `${CANONICAL}/:path*`,
        permanent: true,
      })),
      { source: "/aldar", destination: "/developer", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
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
