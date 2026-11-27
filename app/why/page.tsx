import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import WhySection from "../components/WhySection";
import WhyVisionSection from "../components/WhyVisionSection";
import BuyerPersonasSection from "../components/BuyerPersonasSection";
import AboutAldarSection from "../components/AboutAldarSection";
import WhyInvestSection from "../components/WhyInvestSection";
import { RegisterCta } from "../components/ui";

export const metadata: Metadata = {
  title: "Why The Grounds",
  description:
    "Why buyers are registering for The Grounds by Aldar — private gardens, walkable streets, parks and trails, and the planned Dubai Metro Blue Line.",
  alternates: { canonical: "/why" },
};

export default function Page() {
  return (
    <>
      <PageHero
        img="why-hero"
        eyebrow="Why The Grounds"
        title={<>A greener way to <span className="text-gold-soft">live in Dubai</span></>}
        subtitle="Private gardens, walkable streets and parks on your doorstep — a calmer home in a master-planned Aldar community."
      />
      <WhySection />
      <WhyVisionSection />
      <BuyerPersonasSection />
      <AboutAldarSection />
      <WhyInvestSection />
      <RegisterCta />
    </>
  );
}
