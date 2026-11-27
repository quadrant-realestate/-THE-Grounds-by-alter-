import type { Metadata } from "next";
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
      <WhySection />
      <WhyVisionSection />
      <BuyerPersonasSection />
      <AboutAldarSection />
      <WhyInvestSection />
      <RegisterCta />
    </>
  );
}
