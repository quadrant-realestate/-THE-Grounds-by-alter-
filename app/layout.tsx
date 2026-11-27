import type { Metadata } from "next";
import Script from "next/script";
import { Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { SITE, SITE_URL } from "./lib/site";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import WhatsAppButton from "./components/WhatsAppButton";
import Analytics from "./components/Analytics";
import ScrollReveal from "./components/ScrollReveal";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  // Headings only use 500 (default) and 600 (font-semibold); 700 is unused.
  weight: ["500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const description =
  "The Grounds by Aldar — Dubai's first vitality community in Dubai Silicon Oasis. " +
  "A gated community of 1,800 townhouses and villas by Aldar in partnership with Dubai Holding, " +
  "designed around wellness and outdoor living, moments from the upcoming Blue Line Metro. " +
  "Register your interest ahead of the launch.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "The Grounds by Aldar | Dubai's First Vitality Community, Silicon Oasis",
    template: "%s | The Grounds by Aldar",
  },
  description,
  keywords: [
    "The Grounds by Aldar",
    "The Grounds Aldar",
    "Aldar",
    "Aldar Dubai Silicon Oasis",
    "Dubai Silicon Oasis",
    "townhouse",
    "villa",
    "townhouses and villas",
    "Blue Line Metro",
    "Dubai Holding",
    "Aldar Dubai Holding partnership",
    "government developer",
    "gated community",
    "vitality community",
    "off plan Dubai",
    "new launch Dubai",
  ],
  applicationName: SITE.name,
  authors: [{ name: "The Grounds by Aldar" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE.name,
    title: "The Grounds by Aldar | Dubai's First Vitality Community",
    description,
    locale: "en_AE",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "The Grounds by Aldar — aerial of the green community of townhouses and villas in Dubai Silicon Oasis",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Grounds by Aldar | Dubai's First Vitality Community",
    description,
    images: ["/og.jpg"],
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: SITE.name,
    description,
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
      { "@type": "PropertyValue", name: "Developer", value: "Aldar" },
      { "@type": "PropertyValue", name: "In partnership with", value: "Dubai Holding" },
      { "@type": "PropertyValue", name: "Total homes", value: "1,800" },
      {
        "@type": "PropertyValue",
        name: "Home types",
        value: "3 & 4 bedroom townhouses, 4 bedroom twin villas, 3 & 4 bedroom standalone villas",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${display.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <Script id="reveal-init" strategy="beforeInteractive">
          {`try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('reveal-on')}}catch(e){}`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <WhatsAppButton />
        <ScrollReveal />
        <Analytics />
      </body>
    </html>
  );
}
