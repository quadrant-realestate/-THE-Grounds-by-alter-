import type { Metadata } from "next";
import { SITE } from "./site";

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
