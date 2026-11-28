import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import MasterPlanSection from "../components/MasterPlanSection";
import HomesSection from "../components/HomesSection";
import HomeFeaturesSection from "../components/HomeFeaturesSection";
import BriefSection from "../components/BriefSection";
import BuyingStepsSection from "../components/BuyingStepsSection";
import { RegisterCta } from "../components/ui";

export const metadata: Metadata = {
  title: "Townhouses & Villas in Dubai Silicon Oasis",
  description:
    "Off-plan townhouses and villas in Dubai Silicon Oasis: 3 & 4-bedroom townhouses, 4-bedroom twin villas and 3 & 4-bedroom standalone villas with private gardens. Handover Q2 2030.",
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
