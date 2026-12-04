import type { Metadata } from "next";
import { pageMeta } from "../lib/seo";
import LegalPage from "../components/LegalPage";

export const metadata: Metadata = pageMeta(
  "Privacy Policy",
  "How this website collects, uses and protects the details you share when you register your interest in The Grounds, Dubai Silicon Oasis.",
  "/privacy",
);

export default function Page() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="4 December 2026"
      intro="This website provides information about The Grounds in Dubai Silicon Oasis and lets you register your interest. This policy explains what personal data we collect, why, and the choices you have."
      sections={[
        {
          h: "What we collect",
          p: [
            "When you submit the registration form we collect your name, phone number and, if you provide it, your email address. We also record the time of your enquiry and which form you used.",
            "Like most websites, we collect basic usage data through analytics, such as pages viewed, device type and approximate location. This does not identify you by name.",
          ],
        },
        {
          h: "How we use it",
          p: [
            "We use your details to contact you by phone or email about the project, send the brochure, price list and payment plan you asked for, and respond to your questions. We use analytics to understand how the site is used and to improve it.",
            "We only contact you about this project because you agreed to this when you submitted the form.",
          ],
        },
        {
          h: "Who we share it with",
          p: [
            "Your enquiry is passed to the sales team handling this project and to the service providers we use to store and deliver it, such as email and customer-management tools. We do not sell your personal data.",
            "We may share it where the law requires.",
          ],
        },
        {
          h: "Cookies and analytics",
          p: [
            "We use Google Analytics to measure site traffic, and may use advertising pixels to measure how our campaigns perform. These tools may set cookies or similar identifiers. You can block or delete cookies in your browser settings.",
          ],
        },
        {
          h: "How long we keep it",
          p: [
            "We keep enquiry details for as long as needed to follow up on your interest and for a reasonable period afterwards, then delete or anonymise them.",
          ],
        },
        {
          h: "Your rights",
          p: [
            "You can ask us to see, correct or delete your personal data, and to stop contacting you, at any time. Contact us using the details below and we will respond within a reasonable time. We handle personal data in line with UAE data protection law.",
          ],
        },
        {
          h: "Security and changes",
          p: [
            "We use reasonable technical measures to protect your data, but no online service is completely secure. We may update this policy; the date at the top shows the latest version.",
          ],
        },
      ]}
    />
  );
}
