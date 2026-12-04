import type { Metadata } from "next";
import { pageMeta } from "../lib/seo";
import LegalPage from "../components/LegalPage";

export const metadata: Metadata = pageMeta(
  "Terms of Use",
  "Terms for using this independent information website about The Grounds, Dubai Silicon Oasis. Prices and details are indicative.",
  "/terms",
);

export default function Page() {
  return (
    <LegalPage
      title="Terms of use"
      updated="4 December 2026"
      intro="By using this website you agree to these terms. If you do not agree, please do not use the site."
      sections={[
        {
          h: "About this website",
          p: [
            "This is an independent project information and interest-registration website for The Grounds. It is not the official developer website, and nothing on it is an offer or contract of sale.",
          ],
        },
        {
          h: "Information is indicative",
          p: [
            "Prices, payment plans, unit numbers, sizes, handover dates and launch dates are indicative and subject to change by the developer without notice. Imagery is for illustration only and may not depict the actual project. Please confirm all details with the developer before making any decision.",
            "Nothing here is financial, legal or investment advice.",
          ],
        },
        {
          h: "Registering your interest",
          p: [
            "Registering your interest does not reserve a home or commit you or us to any purchase. How we handle your details is set out in the privacy policy.",
          ],
        },
        {
          h: "Ownership and use",
          p: [
            "Trademarks, project names and imagery belong to their respective owners. You may view and print pages for personal use, but may not copy or republish the content for commercial purposes without permission.",
          ],
        },
        {
          h: "Liability",
          p: [
            "We take care to keep the site accurate, but we give no warranty that it is complete or error-free. To the extent the law allows, we are not liable for loss arising from reliance on the site or from links to third-party websites.",
          ],
        },
        {
          h: "Governing law",
          p: [
            "These terms are governed by the laws of the United Arab Emirates as applied in the Emirate of Dubai, and the courts of Dubai have jurisdiction.",
          ],
        },
      ]}
    />
  );
}
