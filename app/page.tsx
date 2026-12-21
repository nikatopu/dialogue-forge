import type { Metadata } from "next";
import { LandingPage } from "@/components/organisms/LandingPage";
import { LANDING_FAQ, TRAILER } from "@/components/organisms/LandingPage/landingContent";
import {
  faqJsonLd,
  jsonLdScript,
  organizationJsonLd,
  softwareJsonLd,
  videoJsonLd,
  websiteJsonLd,
} from "@/lib/seo";

// Title, description and Open Graph come from the root layout; only the
// canonical is page-specific, and the layout deliberately doesn't set one.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const STRUCTURED_DATA = jsonLdScript(
  organizationJsonLd(),
  websiteJsonLd(),
  softwareJsonLd(),
  faqJsonLd(LANDING_FAQ),
  videoJsonLd(TRAILER),
);

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: STRUCTURED_DATA }}
      />
      <LandingPage />
    </>
  );
}
