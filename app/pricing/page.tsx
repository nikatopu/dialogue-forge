import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PricingPage } from "@/components/organisms/PricingPage";
import { SiteFooter } from "@/components/organisms/SiteFooter";
import { BILLING_ENABLED } from "@/lib/billing/config";

export const metadata: Metadata = {
  title: "Pricing | Dialogue Forge",
  description:
    "Dialogue Forge is free to write, test and export dialogue. Pro and Premium add cloud space now, and tools for shipping games and working as a team as they arrive.",
  robots: { index: true, follow: true },
};

export default function Pricing() {
  if (!BILLING_ENABLED) notFound();
  return (
    <>
      <PricingPage />
      <SiteFooter />
    </>
  );
}
