import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import HomesSection from "../components/HomesSection";
import BuyingStepsSection from "../components/BuyingStepsSection";
import { RegisterCta } from "../components/ui";

export const metadata: Metadata = {
  title: "Prices: Townhouses & Villas in Dubai Silicon Oasis",
  description:
    "Starting prices for off-plan townhouses and villas at The Grounds, Dubai Silicon Oasis, by bedroom count and home type. Handover Q2 2030.",
  alternates: { canonical: "/prices" },
};

export default function Page() {
  return (
    <>
      <PageHero
        img="prices-hero"
        eyebrow="Prices"
        title={<>Home types &amp; <span className="text-gold-soft">starting prices</span></>}
        subtitle="Townhouses, twin villas and standalone villas, with starting prices for each."
      />
      <HomesSection />
      <BuyingStepsSection />
      <RegisterCta />
    </>
  );
}
