import type { Metadata } from "next";
import { SITE, SITE_DESCRIPTION, SITE_URL } from "./site";

// Per-page metadata: title, description, canonical, plus Open Graph and Twitter tags
// that point at the page itself (not the homepage).
export function pageMeta(title: string, description: string, path: string): Metadata {
  const ogTitle = `${title} | ${SITE.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE.name,
      title: ogTitle,
      description,
      locale: "en_AE",
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Aerial view of The Grounds — a green community of townhouses and villas" }],
    },
    twitter: { card: "summary_large_image", title: ogTitle, description, images: ["/og-image.jpg"] },
  };
}

// Project-level structured data. Rendered on the home and prices pages only
// (not repeated site-wide).
export const residenceLd = {
  "@context": "https://schema.org",
  "@type": "Residence",
  name: SITE.name,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  slogan: SITE.tagline,
  containedInPlace: {
    "@type": "Place",
    name: "Dubai Silicon Oasis",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dubai Silicon Oasis",
      addressRegion: "Dubai",
      addressCountry: "AE",
    },
  },
  additionalProperty: [
    { "@type": "PropertyValue", name: "Total homes", value: "1,081 (first phase)" },
    {
      "@type": "PropertyValue",
      name: "Home types",
      value: "3 & 4 bedroom townhouses, 4 bedroom twin villas, 3 & 4 bedroom standalone villas",
    },
  ],
};
