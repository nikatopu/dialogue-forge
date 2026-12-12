import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PricingPage } from "@/components/organisms/PricingPage";
import { SiteFooter } from "@/components/organisms/SiteFooter";

export const metadata: Metadata = pageMetadata({
  title: "Pricing",
  description:
    "Dialogue Forge is free to write, test and export dialogue. Pro and Premium, coming soon, add cloud space first, then tools for shipping games and working as a team.",
  path: "/pricing",
});

export default function Pricing() {
  return (
    <>
      <PricingPage />
      <SiteFooter />
    </>
  );
}
