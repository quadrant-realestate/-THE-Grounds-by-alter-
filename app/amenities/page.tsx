import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import AmenitiesSection from "../components/AmenitiesSection";
import AmenitiesDetailSection from "../components/AmenitiesDetailSection";
import LifestyleSection from "../components/LifestyleSection";
import { RegisterCta } from "../components/ui";

export const metadata: Metadata = {
  title: "Amenities: Pools, Parks, Trails & Wellness",
  description:
    "Community amenities at The Grounds, Dubai Silicon Oasis: swimming pools, parks and walking trails, wellness spaces, play areas, retail and private gardens.",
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
