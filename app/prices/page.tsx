import type { Metadata } from "next";
import { pageMeta, residenceLd } from "../lib/seo";
import PageHero from "../components/PageHero";
import HomesSection from "../components/HomesSection";
import PriceBreakdownSection from "../components/PriceBreakdownSection";
import BuyingStepsSection from "../components/BuyingStepsSection";
import { RegisterCta } from "../components/ui";
import RelatedPages from "../components/RelatedPages";
import PageFaq from "../components/PageFaq";

export const metadata: Metadata = pageMeta(
  "Townhouse & Villa Prices, Dubai Silicon Oasis",
  "Starting prices for off-plan townhouses and villas at The Grounds, Dubai Silicon Oasis, by bedroom count and home type. Handover Q2 2030.",
  "/prices",
);

const FAQS = [
  {
    q: "What are the starting prices at The Grounds?",
    a: "A 3-bedroom townhouse starts from AED 2.65M and a 4-bedroom townhouse from AED 3.40M. A 4-bedroom twin villa starts from AED 4.50M. Standalone villas average AED 4.20M (3-bedroom) and AED 5.00M (4-bedroom).",
  },
  {
    q: "What is the payment plan?",
    a: "The payment plan is 60/40 with a 5% initial down payment to book the home. Register your interest to receive the full payment schedule and price list.",
  },
  {
    q: "How big are the homes?",
    a: "Average built-up areas are 2,121 sq. ft. for the 3-bedroom townhouse, 2,642 sq. ft. for the 4-bedroom townhouse, 3,232 sq. ft. for the twin villa, and 3,039 and 3,553 sq. ft. for the 3 and 4-bedroom standalone villas.",
  },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(residenceLd) }} />
      <PageHero
        img="prices-hero"
        eyebrow="Prices"
        title={<>Home types &amp; <span className="text-gold-soft">starting prices</span></>}
        subtitle="Townhouses, twin villas and standalone villas, with starting prices for each."
      />
      <HomesSection />
      <PriceBreakdownSection />
      <BuyingStepsSection />
      <PageFaq path="/prices" name="Prices" faqs={FAQS} />
      <RelatedPages current="/prices" />
      <RegisterCta />
    </>
  );
}
