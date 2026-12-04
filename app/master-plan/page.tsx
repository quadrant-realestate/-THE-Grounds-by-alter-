import type { Metadata } from "next";
import { pageMeta } from "../lib/seo";
import PageHero from "../components/PageHero";
import MasterPlanSection from "../components/MasterPlanSection";
import UnitMixSection from "../components/UnitMixSection";
import AmenitiesSection from "../components/AmenitiesSection";
import AmenitiesDetailSection from "../components/AmenitiesDetailSection";
import { RegisterCta } from "../components/ui";
import RelatedPages from "../components/RelatedPages";
import PageFaq from "../components/PageFaq";

export const metadata: Metadata = pageMeta(
  "Master Plan: A 4 Million sqm Green Community",
  "The Grounds master plan: a 4 million sqm community in Dubai Silicon Oasis with 1,081 first-phase homes, parks, trails and schools. Handover Q2 2030.",
  "/master-plan",
);

const FAQS = [
  {
    q: "How big is The Grounds master plan?",
    a: "The Grounds is a 4 million sqm master-planned community in Dubai Silicon Oasis. The first phase has 1,081 homes arranged along landscaped streets around a central green park.",
  },
  {
    q: "What is planned inside the community?",
    a: "The plan includes a hospital, two schools, over 60 retail and F&B outlets, two signature clubhouses, a central green park, neighbourhood parks, 18 km of dedicated walking trails and 12 km of cycling tracks.",
  },
  {
    q: "When will The Grounds be handed over?",
    a: "Handover is expected in Q2 2030. The full master plan and site map are released at launch, expected in the first week of December.",
  },
];

export default function Page() {
  return (
    <>
      <PageHero
        img="master-plan-hero"
        eyebrow="The master plan"
        title={<>One connected, <span className="text-gold-soft">green community</span></>}
        subtitle="A walkable 4 million sqm master plan with parks, trails, schools and wellness spaces woven between the homes."
      />
      <MasterPlanSection />
      <UnitMixSection />
      <AmenitiesSection />
      <AmenitiesDetailSection />
      <PageFaq path="/master-plan" name="Master plan" faqs={FAQS} />
      <RelatedPages current="/master-plan" />
      <RegisterCta />
    </>
  );
}
