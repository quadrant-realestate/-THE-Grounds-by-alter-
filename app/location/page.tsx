import type { Metadata } from "next";
import LocationSection from "../components/LocationSection";
import ConnectivitySection from "../components/ConnectivitySection";
import NeighbourhoodSection from "../components/NeighbourhoodSection";
import { RegisterCta } from "../components/ui";

export const metadata: Metadata = {
  title: "Location",
  description:
    "The Grounds by Aldar in Dubai Silicon Oasis — minutes from Academic City, GEMS Wellington Academy and the Dubai Outlet Mall, around 20 minutes from DXB.",
  alternates: { canonical: "/location" },
};

export default function Page() {
  return (
    <>
      <LocationSection />
      <ConnectivitySection />
      <NeighbourhoodSection />
      <RegisterCta />
    </>
  );
}
