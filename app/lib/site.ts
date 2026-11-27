// ───────────────────────────────────────────────────────────────────────────
// Central site configuration — edit these values in one place.
// NOTE: Replace the placeholder number / email / domain before launch.
// ───────────────────────────────────────────────────────────────────────────

/** Public site URL (used for SEO metadata, sitemap, canonical + OG tags). */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://the-grounds-by-alter.vercel.app"
).replace(/\/$/, "");

/** Enquiry email shown on the site (optional). */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";

export const SITE = {
  name: "The Grounds",
  shortName: "The Grounds",
  developer: "Dubai Holding",
  partner: "Dubai Holding",
  tagline: "Dubai's First Vitality Community",
  location: "Dubai Silicon Oasis",
  launch: "Launching first week of December",
} as const;
