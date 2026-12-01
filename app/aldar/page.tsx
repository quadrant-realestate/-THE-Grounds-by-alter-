import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import BriefSection from "../components/BriefSection";
import WhyVisionSection from "../components/WhyVisionSection";
import { RegisterCta } from "../components/ui";
import PageFaq from "../components/PageFaq";

export const metadata: Metadata = {
  title: "Aldar: The Developer Behind The Grounds",
  description:
    "The Grounds is developed by Aldar in partnership with Dubai Holding: project brief, vision and what the community is designed around.",
  alternates: { canonical: "/aldar" },
};

const FAQS = [
  {
    q: "Who is the developer of The Grounds?",
    a: "The Grounds is developed by Aldar in partnership with Dubai Holding.",
  },
  {
    q: "What is a vitality community?",
    a: "The Grounds is described as Dubai's first Vitality Community: a 4 million sqm master plan designed around wellness, active living, nature and connectivity.",
  },
  {
    q: "Is this the official developer website?",
    a: "No. This is an independent project information and interest-registration website for The Grounds. Details are indicative and subject to change by the developer.",
  },
];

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
      <PageFaq path="/aldar" name="Aldar" faqs={FAQS} />
      <RegisterCta />
    </>
  );
}
