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

/** Default site description (home page meta and Residence schema). */
export const SITE_DESCRIPTION =
  "Townhouses and villas at The Grounds, Dubai Silicon Oasis, from AED 2.65M. " +
  "60/40 payment plan, 5% down, handover Q2 2030. Register for the price list.";

/** Public contact number, shown as a Call button. */
export const PHONE = { display: "+971 50 919 5194", tel: "+971509195194" } as const;
