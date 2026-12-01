// ───────────────────────────────────────────────────────────────────────────
// Central site configuration — edit these values in one place.
// NOTE: Replace the placeholder number / email / domain before launch.
// ───────────────────────────────────────────────────────────────────────────

/** Public site URL (used for SEO metadata, sitemap, canonical + OG tags). */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.thegroundsaldar.com"
).replace(/\/$/, "");

/** Blogs are hidden everywhere (pages, nav, sitemap, llms) until this is true. Staging review: true. */
export const BLOGS_LIVE = true;

/** Enquiry email shown on the site (optional). */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";

export const SITE = {
  name: "The Grounds",
  shortName: "The Grounds",
  tagline: "Dubai's First Vitality Community",
  location: "Dubai Silicon Oasis",
  launch: "Launching first week of December",
} as const;

/** Public contact number, shown as a Call button. */
export const PHONE = { display: "+971 50 919 5194", tel: "+971509195194" } as const;
