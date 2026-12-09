import type { Metadata } from "next";
import { PricingPage } from "@/components/organisms/PricingPage";
import { SiteFooter } from "@/components/organisms/SiteFooter";

export const metadata: Metadata = {
  title: "Pricing | Dialogue Forge",
  description:
    "Dialogue Forge is free to write, test and export dialogue. Pro and Premium, coming soon, add cloud space first, then tools for shipping games and working as a team.",
  robots: { index: true, follow: true },
};

export default function Pricing() {
  return (
    <>
      <PricingPage />
      <SiteFooter />
    </>
  );
}
