import { PLANS, formatBytes } from "@/lib/billing/plans";
import type { FaqLike } from "@/lib/seo";

/**
 * The editorial text of /compare: who should pick what, and the questions
 * people search for. The facts behind it live in lib/compare/tools.ts; keep
 * the two in step when either changes.
 */

const FREE = PLANS.free.limits;

export interface Pick {
  need: string;
  /** Tool ids, in order; the first is the main suggestion. */
  ids: string[];
  why: string;
}

export const PICKS: Pick[] = [
  {
    need: "You want to see the branching as a graph and load plain JSON into your own code",
    ids: ["dialogue-forge"],
    why: "Free, commercial use included, no account and no runtime to adopt. Test it with variables and conditions before you export.",
  },
  {
    need: "Your writers would rather write a script than draw boxes",
    ids: ["ink", "yarn-spinner"],
    why: "Both are free, have MIT cores and ship with a ready-made runtime. Ink reads like prose; Yarn Spinner reads like a screenplay.",
  },
  {
    need: "Your team needs to co-write in real time today",
    ids: ["arcweave"],
    why: "Real-time editing and engine plugins. The free plan can’t be used for commercial projects, so budget for Pro or Team.",
  },
  {
    need: "You’re making a standalone story for the web",
    ids: ["twine"],
    why: "The classic for interactive fiction: free, open source, and it publishes a playable HTML page.",
  },
  {
    need: "You’re on Godot and want it inside the engine",
    ids: ["dialogue-manager", "dialogic"],
    why: "Dialogue Manager if you like writing text; Dialogic 2 for a visual timeline with text boxes and portraits built in.",
  },
  {
    need: "You’re on Unity and want a complete system",
    ids: ["dialogue-system-for-unity"],
    why: "A paid, mature package with UI, quests and saving, which also imports Ink, Yarn Spinner, Twine and articy.",
  },
  {
    need: "You’re building a big world on Unity or Unreal",
    ids: ["articy-draft"],
    why: "A desktop narrative database as well as dialogue. Free up to 700 objects per project, then a subscription.",
  },
  {
    need: "You’re making a visual novel",
    ids: ["renpy"],
    why: "Write it and ship it in the same free engine.",
  },
];

export interface Point {
  title: string;
  body: string;
}

export const WEAKER: Point[] = [
  {
    title: "No engine plugin yet.",
    body: "You read the JSON with a small loader of your own; the guide documents the format and shows how to walk it. Ink and Yarn Spinner hand you a finished runtime, and Arcweave has plugins. Godot and Unity plugins are in progress for v1.7.",
  },
  {
    title: "No real-time collaboration yet.",
    body: "Shared workspaces are planned for v1.8. Arcweave has real-time co-editing today.",
  },
  {
    title: "Browser only.",
    body: "There’s no desktop app; Twine, Ink, articy:draft X and StoryFlow have one.",
  },
  {
    title: "Newer and smaller.",
    body: "Twine, Ink and Yarn Spinner have years of shipped games, tutorials and community answers behind them.",
  },
];

export const STRONGER: Point[] = [
  {
    title: "Free, commercial use included.",
    body: `No account, no cap on nodes and no export paywall. Signing in adds ${FREE.cloudProjects} free cloud projects of up to ${formatBytes(FREE.projectBytes)} each. Arcweave’s free plan rules out commercial projects; articy:draft X’s stops at 700 objects.`,
  },
  {
    title: "No runtime to adopt.",
    body: "One plain JSON file with every node, edge, variable and character, so it fits Unity, Godot, Unreal or an engine of your own.",
  },
  {
    title: "Test before you export.",
    body: "Play the conversation in the editor, watch variables change, and let the validator catch dead ends and broken conditions.",
  },
  {
    title: "Built for game dialogue.",
    body: "A character library with portraits per emotion, voice-over line IDs, quests with stages, and several entry points per file.",
  },
];

export const COMPARE_FAQ: FaqLike[] = [
  {
    question: "Is there a free Arcweave alternative for commercial games?",
    answer: [
      "Yes. Arcweave’s free Basic plan (3 projects of 200 items) can’t be used for commercial projects. Dialogue Forge is also a visual editor in the browser, and its free plan includes commercial use with no cap on nodes. It doesn’t have Arcweave’s real-time co-editing or engine plugins yet.",
      "Twine (GPL-3.0) and Arrow (MIT) are free and visual too, and the free version of articy:draft X allows commercial use up to 700 objects per project.",
    ],
  },
  {
    question: "What’s the best dialogue tool for Godot?",
    answer: [
      "Inside the Godot editor: Dialogue Manager (a text script, MIT, stable) or Dialogic 2 (a visual timeline with text boxes and portraits, MIT, still in alpha). Yarn Spinner runs on Godot with C# for free, or with GDScript as a paid alpha. Arcweave and StoryFlow Editor have Godot plugins.",
      "Dialogue Forge exports plain JSON that a short GDScript loader can read; the guide shows how. An official Godot plugin is in progress for v1.7.",
    ],
  },
  {
    question: "What’s the best dialogue tool for Unity?",
    answer: [
      "Ink (official plugin) and Yarn Spinner (most mature on Unity) are free and used in shipped games. Dialogue System for Unity ($95) is a complete paid system with UI, quests and saving. articy:draft X and Arcweave have Unity importers or plugins.",
      "Dialogue Forge’s JSON loads with a short C# loader today, and a Unity plugin is in progress for v1.7.",
    ],
  },
  {
    question: "Is there a visual dialogue editor that runs in the browser without an account?",
    answer: [
      "Dialogue Forge and Twine both run in a browser tab with no account, and Arrow has a browser version too. Arcweave also runs in the browser but needs an account; NarrativeFlow runs in the browser on a paid subscription.",
    ],
  },
  {
    question: "Should I use Ink or Yarn Spinner?",
    answer: [
      "Both are free, text-based, have MIT cores and are used in commercial games. Ink reads like prose with markup, has an official Unity plugin, and reaches Unreal through Inkpot and the web through inkjs. Yarn Spinner reads like a screenplay, is edited in VS Code with a graph view, and is most mature on Unity, with Godot and Unreal versions (the GDScript and Unreal versions use a licence that requires a visible credit).",
      "If you’d rather draw the flow than write it, a visual editor such as Dialogue Forge fits better.",
    ],
  },
];
