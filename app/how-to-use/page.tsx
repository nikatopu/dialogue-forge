import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { HowToUseContent } from "./content";
import { SiteFooter } from "@/components/organisms/SiteFooter";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "How to Use: Branching Dialogue Guide and JSON Format",
    description:
      "Complete guide to Dialogue Forge: build branching dialogue trees visually, use variables, conditions and quests, learn every node type and shortcut, and read the exported JSON in Unity, Godot, Unreal or any custom runtime.",
    path: "/how-to-use",
    ogType: "article",
  }),
  keywords: [
    "dialogue editor",
    "branching dialogue",
    "visual novel editor",
    "game dialogue tree",
    "RPG dialogue",
    "dialogue graph",
    "interactive fiction",
    "JSON export",
    "Unity dialogue",
    "Godot dialogue",
    "Unreal dialogue",
  ],
};

export default function HowToUsePage() {
  return (
    <>
      <HowToUseContent />
      <SiteFooter />
    </>
  );
}
