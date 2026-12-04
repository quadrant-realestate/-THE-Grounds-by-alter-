import type { Metadata } from "next";
import { pageMeta } from "../lib/seo";
import PageHero from "../components/PageHero";
import FaqSection from "../components/FaqSection";
import ContactSection from "../components/ContactSection";
import { RegisterCta } from "../components/ui";
import RelatedPages from "../components/RelatedPages";
import { FAQS } from "../lib/faqs";

export const metadata: Metadata = pageMeta(
  "FAQ: Payment Plan, Homes, Location & Visa",
  "Answers about The Grounds, Dubai Silicon Oasis: location, home types, pricing, payment plan, handover (Q2 2030), mortgages and the Golden Visa.",
  "/faq",
);

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PageHero
        img="faq-hero"
        eyebrow="Questions &amp; answers"
        title={<>Everything you <span className="text-gold-soft">want to know</span></>}
        subtitle="The homes, pricing, launch, payment plan, handover and Golden Visa — answered."
      />
      <FaqSection />
      <ContactSection />
      <RelatedPages current="/faq" />
      <RegisterCta />
    </>
  );
}
