import type { Metadata } from "next";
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
      <MasterPlanSection />
      <HomesSection />
      <BriefSection />
      <HomeFeaturesSection />
      <BuyingStepsSection />
      <RegisterCta />
    </>
  );
}
