import type { Metadata } from "next";
import { COMPARE_H1, ComparePage } from "@/components/organisms/ComparePage";
import { COMPARE_FAQ } from "@/components/organisms/ComparePage/content";
import { CHECKED_ON_ISO, TOOLS } from "@/lib/compare/tools";
import {
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  breadcrumbJsonLd,
  faqJsonLd,
  jsonLdScript,
  pageMetadata,
} from "@/lib/seo";

/**
 * Honest comparison page (roadmap MK-20). The facts live in
 * lib/compare/tools.ts and the editorial text in
 * components/organisms/ComparePage/content.ts.
 */
const PATH = "/compare";
const PUBLISHED_ISO = "2026-12-12";
const ORG = { "@id": `${SITE_URL}/#organization` };

const DESCRIPTION =
  `An honest comparison of ${TOOLS.length} branching dialogue tools for game developers: Dialogue Forge, Twine, Ink, Yarn Spinner, Arcweave, articy:draft X, Dialogic, Dialogue Manager and more. How you write in each, price, commercial use on the free plan, engines and output, and when to pick which.`;

export const metadata: Metadata = pageMetadata({
  title: "Dialogue Forge vs Twine, Ink, Yarn Spinner, Arcweave: Dialogue Tools Compared",
  description: DESCRIPTION,
  path: PATH,
  ogType: "article",
});

const software = (t: (typeof TOOLS)[number]) => ({
  "@type": "SoftwareApplication",
  name: t.name,
  url: t.url,
  applicationCategory: "DeveloperApplication",
});

const STRUCTURED_DATA = jsonLdScript(
  {
    "@type": "Article",
    "@id": `${absoluteUrl(PATH)}#article`,
    headline: COMPARE_H1,
    description: DESCRIPTION,
    url: absoluteUrl(PATH),
    datePublished: PUBLISHED_ISO,
    dateModified: CHECKED_ON_ISO,
    inLanguage: "en",
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: ORG,
    about: software(TOOLS[0]),
    mentions: TOOLS.slice(1).map(software),
  },
  {
    "@type": "Dataset",
    name: "Branching dialogue tools for game developers, compared",
    description: `How ${TOOLS.length} branching dialogue tools differ: how you write, where they run, price, the free plan, commercial use, engines, output, licence, collaboration and status, each checked on the tool's own site, with sources.`,
    url: absoluteUrl(PATH),
    dateModified: CHECKED_ON_ISO,
    creator: ORG,
    isAccessibleForFree: true,
    inLanguage: "en",
    distribution: {
      "@type": "DataDownload",
      encodingFormat: "application/json",
      contentUrl: absoluteUrl("/compare/data.json"),
    },
  },
  faqJsonLd(COMPARE_FAQ),
  breadcrumbJsonLd([
    { name: SITE_NAME, path: "/" },
    { name: "Compare", path: PATH },
  ]),
);

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: STRUCTURED_DATA }}
      />
      <ComparePage />
    </>
  );
}
