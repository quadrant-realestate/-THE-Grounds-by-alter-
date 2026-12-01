import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import BriefSection from "../components/BriefSection";
import WhyVisionSection from "../components/WhyVisionSection";
import { RegisterCta } from "../components/ui";

export const metadata: Metadata = {
  title: "Aldar: The Developer Behind The Grounds",
  description:
    "The Grounds is developed by Aldar in partnership with Dubai Holding: project brief, vision and what the community is designed around.",
  alternates: { canonical: "/aldar" },
};

export default function Page() {
  return (
    <>
      <PageHero
        img="aldar-hero"
        eyebrow="The developer"
        title={<>Developed by Aldar, <span className="text-gold-soft">with Dubai Holding</span></>}
        subtitle="Dubai's first vitality community, planned as a single green master plan."
      />
      <BriefSection />
      <WhyVisionSection />
      <RegisterCta />
    </>
  );
}
