import type { Metadata } from "next";
import { pageMeta } from "../lib/seo";
import PageHero from "../components/PageHero";
import BriefSection from "../components/BriefSection";
import WhyVisionSection from "../components/WhyVisionSection";
import { RegisterCta } from "../components/ui";
import RelatedPages from "../components/RelatedPages";
import PageFaq from "../components/PageFaq";

export const metadata: Metadata = pageMeta(
  "Developer: Aldar with Dubai Holding | The Grounds",
  "The Grounds is developed by Aldar with Dubai Holding. Read the project brief, the vision and what the community in Dubai Silicon Oasis is designed around.",
  "/developer",
);

const FAQS = [
  {
    q: "Who is the developer of The Grounds?",
    a: "The Grounds is developed by Aldar with Dubai Holding.",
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
        img="developer-hero"
        eyebrow="The developer"
        title={<>Developed by <span className="text-gold-soft">Aldar with Dubai Holding</span></>}
        subtitle="Dubai's first vitality community, planned as a single green master plan."
      />
      <BriefSection />
      <WhyVisionSection />
      <PageFaq path="/developer" name="Developer" faqs={FAQS} />
      <RelatedPages />
      <RegisterCta />
    </>
  );
}
