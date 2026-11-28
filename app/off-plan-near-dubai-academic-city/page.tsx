import type { Metadata } from "next";
import LandingPage from "../components/LandingPage";
import { getLanding } from "../lib/landing";

const page = getLanding("/off-plan-near-dubai-academic-city");

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
  alternates: { canonical: page.path },
};

export default function Page() {
  return <LandingPage page={page} />;
}
