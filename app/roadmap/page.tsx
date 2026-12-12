import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { RoadmapContent } from "./content";
import { SiteFooter } from "@/components/organisms/SiteFooter";

export const metadata: Metadata = pageMetadata({
  title: "Roadmap and Changelog",
  description:
    "What's shipped in Dialogue Forge, what's in progress and what's next: the full changelog and product roadmap for the free visual dialogue editor.",
  path: "/roadmap",
});

export default function RoadmapPage() {
  return (
    <>
      <RoadmapContent />
      <SiteFooter />
    </>
  );
}
