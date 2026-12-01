import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import MasterPlanSection from "../components/MasterPlanSection";
import AmenitiesSection from "../components/AmenitiesSection";
import AmenitiesDetailSection from "../components/AmenitiesDetailSection";
import { RegisterCta } from "../components/ui";

export const metadata: Metadata = {
  title: "Master Plan: A 4 Million sqm Green Community",
  description:
    "The Grounds master plan: a 4 million sqm community in Dubai Silicon Oasis, with 1,081 homes in the first phase, parks, trails, schools and wellness spaces. Handover Q2 2030.",
  alternates: { canonical: "/master-plan" },
};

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
      <AmenitiesSection />
      <AmenitiesDetailSection />
      <RegisterCta />
    </>
  );
}
