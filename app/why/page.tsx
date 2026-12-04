import type { Metadata } from "next";
import { pageMeta } from "../lib/seo";
import PageHero from "../components/PageHero";
import WhySection from "../components/WhySection";
import WhyVisionSection from "../components/WhyVisionSection";
import BuyerPersonasSection from "../components/BuyerPersonasSection";
import WhyInvestSection from "../components/WhyInvestSection";
import { RegisterCta } from "../components/ui";
import RelatedPages from "../components/RelatedPages";

export const metadata: Metadata = pageMeta(
  "Why Buy: Green Living in Dubai Silicon Oasis",
  "Why buy at The Grounds: private gardens, walkable streets, parks and trails in an established master-planned district, near the planned Dubai Metro Blue Line.",
  "/why",
);

export default function Page() {
  return (
    <>
      <PageHero
        img="why-hero"
        eyebrow="The vision"
        title={<>Room to breathe <span className="text-gold-soft">in Dubai</span></>}
        subtitle="Private gardens, walkable streets and parks on your doorstep — space to slow down in a master-planned community."
      />
      <WhySection />
      <WhyVisionSection />
      <BuyerPersonasSection />
      <WhyInvestSection />
      <RelatedPages current="/why" />
      <RegisterCta />
    </>
  );
}
