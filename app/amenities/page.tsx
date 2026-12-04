import type { Metadata } from "next";
import { pageMeta } from "../lib/seo";
import PageHero from "../components/PageHero";
import AmenitiesSection from "../components/AmenitiesSection";
import AmenitiesDetailSection from "../components/AmenitiesDetailSection";
import LifestyleSection from "../components/LifestyleSection";
import CommunityFactsSection from "../components/CommunityFactsSection";
import { RegisterCta } from "../components/ui";
import RelatedPages from "../components/RelatedPages";

export const metadata: Metadata = pageMeta(
  "Amenities: Pools, Parks, Trails & Wellness",
  "Community amenities at The Grounds, Dubai Silicon Oasis: swimming pools, parks and walking trails, wellness spaces, play areas, retail and private gardens.",
  "/amenities",
);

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
      <CommunityFactsSection />
      <AmenitiesDetailSection />
      <LifestyleSection />
      <RelatedPages current="/amenities" />
      <RegisterCta />
    </>
  );
}
