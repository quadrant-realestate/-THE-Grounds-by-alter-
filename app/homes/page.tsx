import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import MasterPlanSection from "../components/MasterPlanSection";
import HomesSection from "../components/HomesSection";
import HomeFeaturesSection from "../components/HomeFeaturesSection";
import BriefSection from "../components/BriefSection";
import BuyingStepsSection from "../components/BuyingStepsSection";
import { RegisterCta } from "../components/ui";

export const metadata: Metadata = {
  title: "The Homes & Prices",
  description:
    "Choose your home at The Grounds by Aldar — 3 & 4-bedroom townhouses, 4-bedroom twin villas and 3 & 4-bedroom standalone villas. Payment plan announced at launch.",
  alternates: { canonical: "/homes" },
};

export default function Page() {
  return (
    <>
      <PageHero
        img="homes-hero"
        eyebrow="The Homes"
        title={<>Townhouses &amp; villas, <span className="text-gold-soft">wrapped in green</span></>}
        subtitle="3 & 4-bedroom townhouses, twin villas and standalone villas — each with a private garden."
      />
      <MasterPlanSection />
      <HomesSection />
      <BriefSection />
      <HomeFeaturesSection />
      <BuyingStepsSection />
      <RegisterCta />
    </>
  );
}
