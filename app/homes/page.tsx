import type { Metadata } from "next";
import { pageMeta } from "../lib/seo";
import PageHero from "../components/PageHero";
import HomeFeaturesSection from "../components/HomeFeaturesSection";
import BriefSection from "../components/BriefSection";
import HomeTypesGuideSection from "../components/HomeTypesGuideSection";
import { RegisterCta } from "../components/ui";
import RelatedPages from "../components/RelatedPages";

export const metadata: Metadata = pageMeta(
  "Townhouses & Villas in Dubai Silicon Oasis",
  "Off-plan townhouses and villas in Dubai Silicon Oasis: 3 & 4-bed townhouses, 4-bed twin villas and standalone villas with private gardens. Handover Q2 2030.",
  "/homes",
);

export default function Page() {
  return (
    <>
      <PageHero
        img="homes-hero"
        eyebrow="The Homes"
        title={<>Townhouses &amp; villas, <span className="text-gold-soft">wrapped in green</span></>}
        subtitle="3 & 4-bedroom townhouses, twin villas and standalone villas — each with a private garden."
      />
      <BriefSection />
      <HomeTypesGuideSection />
      <HomeFeaturesSection />
      <RelatedPages current="/homes" />
      <RegisterCta />
    </>
  );
}
