import type { MetadataRoute } from "next";
import { BLOGS_LIVE, SITE_URL } from "./lib/site";
import { POSTS } from "./lib/blog";

const routes = ["", "/master-plan", "/prices", "/developer", "/why", "/homes", "/amenities", "/location", "/faq", "/register",
  ...(BLOGS_LIVE ? ["/blog", ...POSTS.map((p) => `/blog/${p.slug}`)] : []),
  "/villas-dubai-silicon-oasis",
  "/townhouses-dubai-silicon-oasis",
  "/off-plan-near-dubai-academic-city",
  "/off-plan-villas-dubai",
  "/off-plan-townhouses-dubai",
  "/dubai-silicon-oasis",
  "/new-townhouse-launches-dubai-2026",
  "/dubai-metro-blue-line-silicon-oasis",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: path.startsWith("/blog/") ? "monthly" : "weekly",
    priority: path === "" ? 1 : 0.8,
  }));
}
