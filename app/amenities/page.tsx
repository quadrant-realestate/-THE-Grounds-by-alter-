import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import AmenitiesSection from "../components/AmenitiesSection";
import AmenitiesDetailSection from "../components/AmenitiesDetailSection";
import LifestyleSection from "../components/LifestyleSection";
import { RegisterCta } from "../components/ui";

export const metadata: Metadata = {
  title: "Amenities",
  description:
    "Everything your family needs at The Grounds by Aldar — swimming pools, parks and trails, open green spaces, community and retail, private gardens, play and wellness.",
  alternates: { canonical: "/amenities" },
};

export default function Page() {
  return (
    <>
      <PageHero
        img="amenities-hero"
        eyebrow="The lifestyle"
        title={<>Resort living, <span className="text-gold-soft">every day</span></>}
        subtitle="Swimming pools, parks and trails, wellness, play and retail — all woven through the community."
      />
      <AmenitiesSection />
      <AmenitiesDetailSection />
      <LifestyleSection />
      <RegisterCta />
    </>
  );
}
