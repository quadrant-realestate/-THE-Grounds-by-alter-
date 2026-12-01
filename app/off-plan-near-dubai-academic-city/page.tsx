import type { Metadata } from "next";
import { pageMeta } from "../lib/seo";
import LandingPage from "../components/LandingPage";
import { getLanding } from "../lib/landing";

const page = getLanding("/off-plan-near-dubai-academic-city");

export const metadata: Metadata = pageMeta(
  page.metaTitle,
  page.metaDescription,
  page.path,
);

export default function Page() {
  return <LandingPage page={page} />;
}
