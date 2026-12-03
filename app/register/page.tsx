import type { Metadata } from "next";
import { pageMeta } from "../lib/seo";
import RegisterSection from "../components/RegisterSection";
import RegisterNextSteps from "../components/RegisterNextSteps";

export const metadata: Metadata = pageMeta(
  "Register Your Interest: Priority Access",
  "Register your interest in The Grounds and get the brochure, price list, floor plans and payment plan ahead of the public launch in the first week of December.",
  "/register",
);

export default function Page() {
  return (
    <>
      <RegisterSection />
      <RegisterNextSteps />
    </>
  );
}
