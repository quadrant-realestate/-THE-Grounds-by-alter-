import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import FaqSection from "../components/FaqSection";
import ContactSection from "../components/ContactSection";
import { RegisterCta } from "../components/ui";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Questions buyers ask about The Grounds by Aldar — location, developer, pricing, home types, launch date, payment plan, handover and Golden Visa eligibility.",
  alternates: { canonical: "/faq" },
};

export default function Page() {
  return (
    <>
      <PageHero
        img="faq-hero"
        eyebrow="Questions &amp; answers"
        title={<>Everything you <span className="text-gold-soft">want to know</span></>}
        subtitle="The developer, the homes, pricing, launch, payment plan, handover and Golden Visa — answered."
      />
      <FaqSection />
      <ContactSection />
      <RegisterCta />
    </>
  );
}
