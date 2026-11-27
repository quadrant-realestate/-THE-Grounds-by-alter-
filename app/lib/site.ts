// ───────────────────────────────────────────────────────────────────────────
// Central site configuration — edit these values in one place.
// NOTE: Replace the placeholder WhatsApp number / email / domain before launch.
// ───────────────────────────────────────────────────────────────────────────

/** Public site URL (used for SEO metadata, sitemap, canonical + OG tags). */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://the-grounds-by-alter.vercel.app"
).replace(/\/$/, "");

/** WhatsApp number in international format, DIGITS ONLY (no +, spaces or dashes). */
/** Dedicated project line 050 919 5194 (kept separate from Quadrant). */
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "971509195194";

/** Enquiry email shown on the site (optional). */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";

/** Pre-filled WhatsApp message. */
export const WHATSAPP_MESSAGE =
  "Hi, I'd like to register my interest in The Grounds by Aldar. Please share the masterplan and launch details.";

export const whatsappLink = () =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export const SITE = {
  name: "The Grounds by Aldar",
  shortName: "The Grounds",
  developer: "Aldar",
  partner: "Dubai Holding",
  tagline: "Dubai's First Vitality Community",
  location: "Dubai Silicon Oasis",
  launch: "Launching first week of December",
} as const;
