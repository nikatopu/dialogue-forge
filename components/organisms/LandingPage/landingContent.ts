import {
  GitBranch, Variable, PlayCircle, FileJson, Cloud, Palette,
  type LucideIcon,
} from "lucide-react";
import { PLANS, formatBytes } from "@/lib/billing/plans";

export interface LandingFeature {
  icon: LucideIcon;
  title: string;
  description: string;
}

/** Mirrors the feature set documented in the README, kept to one line each. */
export const FEATURES: LandingFeature[] = [
  {
    icon: GitBranch,
    title: "Node-based branching",
    description:
      "Drag Start, Character and Action nodes onto an infinite canvas and wire them into a conversation you can actually see.",
  },
  {
    icon: Variable,
    title: "Variables & conditions",
    description:
      "Gate choices behind project state. Numbers, booleans, strings, lists and objects, with a visual condition builder.",
  },
  {
    icon: PlayCircle,
    title: "Play it in the editor",
    description:
      "Step through the dialogue exactly as a player would, watch variables change, and catch dead ends before export.",
  },
  {
    icon: FileJson,
    title: "Runs in your engine",
    description:
      "Free runtimes play the export in Godot, Unity and the web, with choices, conditions and triggers. Or read the plain JSON yourself.",
  },
  {
    icon: Cloud,
    title: "Local first, cloud optional",
    description:
      "Everything works signed out and stays in your browser. Sign in only when you want projects on more than one device.",
  },
  {
    icon: Palette,
    title: "Six themes, light and dark",
    description:
      "The canvas is where you will spend hours. Pick a palette that does not fight you, on desktop, tablet or phone.",
  },
];

/**
 * The trailer (roadmap MK-16), played on the landing page and published as
 * VideoObject JSON-LD from app/page.tsx. Title, description, upload date and
 * length are as YouTube has them; the poster is YouTube's own thumbnail,
 * served from this site so nothing loads from YouTube before play.
 */
export const TRAILER = {
  youtubeId: "VaOwvNIz1xo",
  title: "Dialogue Forge Trailer (Free Visual Editor)",
  description:
    "Dialogue Forge is a free, zero-setup visual dialogue editor that runs in your browser. Drag in character and event nodes, branch player choices into different conversations, lock choices behind variables and conditions, and preview the conversation step by step.",
  uploadDate: "2026-12-12T12:46:26-08:00",
  durationSeconds: 127,
  poster: "/trailer-poster.jpg",
};

export interface LandingStep {
  number: string;
  title: string;
  description: string;
}

export const STEPS: LandingStep[] = [
  {
    number: "01",
    title: "Sketch the conversation",
    description: "Drop a Start node, add character lines, and connect them in the order they should play.",
  },
  {
    number: "02",
    title: "Branch on player choice",
    description: "Add a Branch action, give each outgoing edge its option text, and attach conditions where you need them.",
  },
  {
    number: "03",
    title: "Preview and export",
    description: "Run the conversation in the editor, fix what the validator flags, then export JSON for your engine.",
  },
];

export interface LandingFaqEntry {
  question: string;
  /** Plain-text paragraphs; also published as FAQPage JSON-LD from app/page.tsx. */
  answer: string[];
  link?: { href: string; label: string };
}

const FREE_LIMITS = PLANS.free.limits;

/**
 * The questions people (and AI assistants) ask before trying the editor
 * (roadmap MK-13). Every answer restates something the Pricing page, Terms,
 * Privacy Policy or plan limits already commit to: change those first.
 */
export const LANDING_FAQ: LandingFaqEntry[] = [
  {
    question: "Is Dialogue Forge free?",
    answer: [
      "Yes. Writing, testing and exporting dialogue is free, with no cap on nodes and no export paywall, and everything that is free today stays free. Pro and Premium, coming soon, add more cloud space and tools for teams.",
    ],
    link: { href: "/pricing", label: "See pricing" },
  },
  {
    question: "Can I use it for a commercial game?",
    answer: [
      "Yes, commercial use is included on the free plan. You keep full ownership of your dialogue, and the exported .forge.json format is open for use in your own projects and runtimes without restriction.",
    ],
  },
  {
    question: "Do I need an account?",
    answer: [
      `No. Open the editor and start writing; projects are saved in your browser. Sign in with Google or GitHub only if you want cloud projects on more than one device. The free plan includes ${FREE_LIMITS.cloudProjects} cloud projects of up to ${formatBytes(FREE_LIMITS.projectBytes)} each.`,
    ],
  },
  {
    question: "Which game engines does it work with?",
    answer: [
      "Godot 4, Unity and anything that runs JavaScript have free, MIT-licensed runtimes that play the export directly: lines, choices, conditions, variables, quests and triggers. Any other engine can read the .forge.json file itself: it is plain JSON, documented with a JSON Schema.",
    ],
    link: { href: "/guides", label: "See the engine guides" },
  },
  {
    question: "Where are my projects stored?",
    answer: [
      "Local projects stay in your browser on that device and never leave it. Cloud projects are stored with your account and sync as you edit. You can move a local project to the cloud at any time.",
    ],
  },
  {
    question: "How is it different from Twine, Ink, Yarn Spinner or Arcweave?",
    answer: [
      "Ink and Yarn Spinner are writing languages: you write dialogue as a script and run it with their runtime in your engine. Twine publishes interactive stories as web pages. Arcweave is a collaborative browser tool whose free plan does not allow commercial projects. Dialogue Forge is a visual node editor that exports plain JSON, with free runtimes for Godot, Unity and the web, and its free plan includes commercial use.",
    ],
    link: { href: "/compare", label: "Compare them side by side" },
  },
  {
    question: "Can my team work on the same project?",
    answer: [
      "Not yet. Real-time collaboration and shared workspaces are planned; the roadmap shows where they stand. Until then, .forge.json files are plain text and diff well in version control.",
    ],
    link: { href: "/roadmap", label: "See the roadmap" },
  },
];
