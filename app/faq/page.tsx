import type { Metadata } from "next";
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
      <FaqSection />
      <ContactSection />
      <RegisterCta />
    </>
  );
}
