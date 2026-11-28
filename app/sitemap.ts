import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/site";
import { POSTS } from "./lib/blog";

const routes = ["", "/why", "/homes", "/amenities", "/location", "/faq", "/register", "/blog",
  ...POSTS.map((p) => `/blog/${p.slug}`),
  "/villas-dubai-silicon-oasis",
  "/townhouses-dubai-silicon-oasis",
  "/off-plan-near-dubai-academic-city",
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
