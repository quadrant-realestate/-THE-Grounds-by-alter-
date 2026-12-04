import type { Metadata } from "next";
import { pageMeta, residenceLd } from "../lib/seo";
import PageHero from "../components/PageHero";
import HomesSection from "../components/HomesSection";
import PriceBreakdownSection from "../components/PriceBreakdownSection";
import BudgetGuideSection from "../components/BudgetGuideSection";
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
  {
    q: "How much is the down payment at The Grounds?",
    a: "Booking takes 5% of the price: from AED 132,500 on a 3-bedroom townhouse and AED 170,000 on a 4-bedroom townhouse, based on starting prices.",
  },
  {
    q: "How much is due at handover?",
    a: "Under the 60/40 plan, 40% is due on handover, expected in Q2 2030. On a 3-bedroom townhouse at the AED 2.65M starting price, that is about AED 1.06M.",
  },
  {
    q: "Which home type is the best value per sq. ft.?",
    a: "Townhouses are the lowest per sq. ft. at roughly AED 1,250 to 1,290. Villas run higher, at roughly AED 1,380 to 1,410 per sq. ft., and add larger plots and more privacy.",
  },
  {
    q: "Are these final prices?",
    a: "No. They are starting or average prices and are indicative until the official price list is released at launch. Registration and other fees are additional.",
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
      <BudgetGuideSection />
      <BuyingStepsSection />
      <PageFaq path="/prices" name="Prices" faqs={FAQS} />
      <RelatedPages current="/prices" />
      <RegisterCta />
    </>
  );
}
