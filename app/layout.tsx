import type { Metadata } from "next";
import Script from "next/script";
import { Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { PHONE, SITE, SITE_DESCRIPTION, SITE_URL } from "./lib/site";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import Analytics from "./components/Analytics";
import ScrollReveal from "./components/ScrollReveal";
import MobileBar from "./components/MobileBar";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  // Headings only use 500 (default) and 600 (font-semibold); 700 is unused.
  weight: ["500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const description = SITE_DESCRIPTION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "The Grounds Dubai | Townhouses & Villas from AED 2.65M",
    template: "%s | The Grounds",
  },
  description,
  keywords: [
    "The Grounds",
    "The Grounds Dubai Silicon Oasis",
    "Dubai Silicon Oasis",
    "townhouse",
    "villa",
    "townhouses and villas",
    "Blue Line Metro",
    "gated community",
    "vitality community",
    "off plan Dubai",
    "new launch Dubai",
  ],
  applicationName: SITE.name,
  authors: [{ name: "The Grounds" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE.name,
    title: "The Grounds Dubai | Townhouses & Villas from AED 2.65M",
    description,
    locale: "en_AE",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Aerial view of The Grounds — a green community of townhouses and villas" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Grounds Dubai | Townhouses & Villas from AED 2.65M",
    description,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "real estate",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // Structured data helps Google understand the project (rich results / SEO).
  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE_URL,
    telephone: PHONE.tel,
    areaServed: "AE",
  };

  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE_URL,
    inLanguage: "en",
  };

  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`${display.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <Script id="reveal-init" strategy="beforeInteractive">
          {`try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('reveal-on')}}catch(e){}`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <ScrollReveal />
        <MobileBar />
        <Analytics />
      </body>
    </html>
  );
}
