import { RUNTIMES, type RuntimeInfo } from "@/lib/runtimes";

/**
 * The engine guides under /guides (roadmap 1.8-07). The titles are written
 * the way people search; the h1 is what the page says to someone who is
 * already there.
 */
export interface GuideInfo {
  runtime: RuntimeInfo;
  path: string;
  /** <title> and the search result. */
  title: string;
  h1: string;
  description: string;
  /** The guide index and the breadcrumbs. */
  shortName: string;
  language: string;
  publishedIso: string;
  modifiedIso: string;
}

const runtime = (id: RuntimeInfo["id"]) => RUNTIMES.find((r) => r.id === id)!;

export const GUIDES: GuideInfo[] = [
  {
    runtime: runtime("godot"),
    path: "/guides/godot",
    title: "How to Make Branching Dialogue in Godot 4 (Free GDScript Addon)",
    h1: "Branching dialogue in Godot 4",
    description:
      "Write branching dialogue in a free visual editor, export it as JSON and play it in Godot 4 with a GDScript addon: choices with conditions, variables, quests and triggers, wired to your own UI with signals.",
    shortName: "Godot 4",
    language: "GDScript",
    publishedIso: "2026-12-25",
    modifiedIso: "2026-12-25",
  },
  {
    runtime: runtime("unity"),
    path: "/guides/unity",
    title: "How to Make Branching Dialogue in Unity (Free C# Package)",
    h1: "Branching dialogue in Unity",
    description:
      "Write branching dialogue in a free visual editor, export it as JSON and play it in Unity with a C# package: choices with conditions, variables, quests and triggers, wired to your own UI with C# events.",
    shortName: "Unity",
    language: "C#",
    publishedIso: "2026-12-25",
    modifiedIso: "2026-12-25",
  },
  {
    runtime: runtime("react"),
    path: "/guides/react",
    title: "Branching Dialogue for Web Games: React and JavaScript Player (npm)",
    h1: "Branching dialogue on the web, with React or plain JavaScript",
    description:
      "Play dialogue written in Dialogue Forge in a web game or a React app with the dialogue-forge npm package: a headless runner with no dependencies, a useDialogue hook and a ready-made player. Try it live on the page.",
    shortName: "Web and React",
    language: "TypeScript",
    publishedIso: "2026-12-25",
    modifiedIso: "2026-12-25",
  },
];

export const guideFor = (id: RuntimeInfo["id"]) => GUIDES.find((g) => g.runtime.id === id)!;

/** TechArticle plus the runtime's source code, for a guide's JSON-LD. */
export function guideJsonLd(guide: GuideInfo, absoluteUrl: (path: string) => string, siteUrl: string, siteName: string) {
  return {
    "@type": "TechArticle",
    "@id": `${absoluteUrl(guide.path)}#article`,
    headline: guide.h1,
    name: guide.title,
    description: guide.description,
    url: absoluteUrl(guide.path),
    datePublished: guide.publishedIso,
    dateModified: guide.modifiedIso,
    inLanguage: "en",
    proficiencyLevel: "Beginner",
    dependencies: guide.runtime.requires,
    author: { "@type": "Organization", name: siteName, url: siteUrl },
    publisher: { "@id": `${siteUrl}/#organization` },
    about: {
      "@type": "SoftwareSourceCode",
      name: guide.runtime.product,
      codeRepository: guide.runtime.repoUrl,
      programmingLanguage: guide.language,
      license: "https://opensource.org/license/mit",
      isAccessibleForFree: true,
    },
  };
}
