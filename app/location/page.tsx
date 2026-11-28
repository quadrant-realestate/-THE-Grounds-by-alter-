import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import LocationSection from "../components/LocationSection";
import ConnectivitySection from "../components/ConnectivitySection";
import NeighbourhoodSection from "../components/NeighbourhoodSection";
import { RegisterCta } from "../components/ui";

export const metadata: Metadata = {
  title: "Location: Dubai Silicon Oasis near Academic City",
  description:
    "Where is The Grounds? In Dubai Silicon Oasis, minutes from Dubai International Academic City, GEMS Wellington Academy and Dubai Outlet Mall, and around 20 minutes from DXB.",
  alternates: { canonical: "/location" },
};

export default function Page() {
  return (
    <>
      <PageHero
        img="location-hero"
        eyebrow="The address"
        title={<>Connected to <span className="text-gold-soft">all of Dubai</span></>}
        subtitle="Dubai Silicon Oasis — minutes from Academic City and schools, around 20 minutes from DXB."
      />
      <LocationSection />
      <ConnectivitySection />
      <NeighbourhoodSection />
      <RegisterCta />
    </>
  );
}
