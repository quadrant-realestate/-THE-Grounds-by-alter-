import type { Metadata } from "next";
import RegisterSection from "../components/RegisterSection";

export const metadata: Metadata = {
  title: "Register your interest",
  description:
    "Register your interest in The Grounds by Aldar and get the brochure, price list, floor plans and payment plan ahead of the public launch in the first week of December.",
  alternates: { canonical: "/register" },
};

export default function Page() {
  return <RegisterSection />;
}
