import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import WhySection from "../components/WhySection";
import WhyVisionSection from "../components/WhyVisionSection";
import BuyerPersonasSection from "../components/BuyerPersonasSection";
import AboutDeveloperSection from "../components/AboutDeveloperSection";
import WhyInvestSection from "../components/WhyInvestSection";
import { RegisterCta } from "../components/ui";

export const metadata: Metadata = {
  title: "Why The Grounds",
  description:
    "Why buyers are registering for The Grounds — private gardens, walkable streets, parks and trails, and the planned Dubai Metro Blue Line.",
  alternates: { canonical: "/why" },
};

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
      <AboutDeveloperSection />
      <WhyInvestSection />
      <RegisterCta />
    </>
  );
}
