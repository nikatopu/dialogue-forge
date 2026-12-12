import type { Metadata } from "next";
import { SupportPage } from "@/components/organisms/SupportPage";
import { SiteFooter } from "@/components/organisms/SiteFooter";
import { FAQ_GROUPS } from "@/lib/support/faq";
import { faqJsonLd, jsonLdScript, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Support and FAQ",
  description:
    "Dialogue Forge support: answers about accounts, where projects are stored, node types, variables, triggers and exporting JSON to your engine, plus a direct contact form.",
  path: "/support",
});

const STRUCTURED_DATA = jsonLdScript(
  faqJsonLd(FAQ_GROUPS.flatMap((group) => group.entries)),
);

export default function Support() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: STRUCTURED_DATA }}
      />
      <SupportPage />
      <SiteFooter />
    </>
  );
}
