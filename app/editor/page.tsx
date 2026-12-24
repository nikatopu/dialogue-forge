import type { Metadata } from "next";
import { EditorLayout } from "@/components/organisms/EditorLayout";
import { pageMetadata } from "@/lib/seo";

// The editor is an application surface, not a page worth indexing: the landing
// page at / is the entry point for search. It is still the link people share
// most, so it gets the full Open Graph and Twitter preview.
export const metadata: Metadata = pageMetadata({
  title: "Editor",
  description:
    "Build branching dialogue trees on an infinite canvas. Add character lines, branches, conditions and variables, preview the conversation, and export structured JSON.",
  path: "/editor",
  index: false,
});

export default function EditorPage() {
  return <EditorLayout />;
}
