import { PLANS } from "@/lib/billing/plans";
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
  { need: "A visual graph and plain JSON", ids: ["dialogue-forge"], why: "Free for commercial use. No account, no runtime." },
  { need: "Writing a script, not boxes", ids: ["ink", "yarn-spinner"], why: "Free, with a ready-made runtime." },
  { need: "Real-time co-writing", ids: ["arcweave"], why: "Paid once your game is commercial." },
  { need: "A standalone web story", ids: ["twine"], why: "Free; publishes a playable web page." },
  { need: "Dialogue inside Godot", ids: ["dialogue-manager", "dialogic"], why: "A text script, or a visual timeline." },
  { need: "A complete Unity system", ids: ["dialogue-system-for-unity"], why: "Paid; UI, quests and saving built in." },
  { need: "A big world on Unity or Unreal", ids: ["articy-draft"], why: "A narrative database. Free up to 700 objects." },
  { need: "A visual novel", ids: ["renpy"], why: "Write and ship it in one free engine." },
];

export interface Point {
  title: string;
  body: string;
}

export const WEAKER: Point[] = [
  { title: "No engine plugin yet.", body: "You write a small loader; Godot and Unity plugins come in v1.7." },
  { title: "No real-time collaboration.", body: "Planned for v1.8; Arcweave has it today." },
  { title: "Browser only.", body: "No desktop app." },
  { title: "Newer and smaller.", body: "Fewer tutorials and shipped games than Twine, Ink or Yarn Spinner." },
];

export const STRONGER: Point[] = [
  { title: "Free, commercial use included.", body: `No account, no node cap, no export paywall; ${FREE.cloudProjects} free cloud projects.` },
  { title: "No runtime to adopt.", body: "One plain JSON file for any engine." },
  { title: "Test before you export.", body: "Play it in the editor; the validator catches dead ends." },
  { title: "Built for game dialogue.", body: "Portraits, voice-over line IDs, quests and several entry points." },
];

export const COMPARE_FAQ: FaqLike[] = [
  {
    question: "Is there a free Arcweave alternative for commercial games?",
    answer: [
      "Yes. Arcweave’s free plan can’t be used for commercial projects; Dialogue Forge’s can, with no node cap. Arcweave still leads on real-time co-editing and engine plugins.",
    ],
  },
  {
    question: "What’s the best dialogue tool for Godot?",
    answer: [
      "Inside Godot: Dialogue Manager (text) or Dialogic 2 (visual, still in alpha). Dialogue Forge exports JSON that a short GDScript loader reads; a Godot plugin comes in v1.7.",
    ],
  },
  {
    question: "What’s the best dialogue tool for Unity?",
    answer: [
      "Ink and Yarn Spinner are free with Unity runtimes; Dialogue System for Unity ($95) is a full paid system. Dialogue Forge’s JSON loads with a short C# loader; a Unity plugin comes in v1.7.",
    ],
  },
  {
    question: "Is there a visual dialogue editor that runs in the browser without an account?",
    answer: ["Dialogue Forge, Twine and Arrow. Arcweave runs in the browser but needs an account."],
  },
  {
    question: "Should I use Ink or Yarn Spinner?",
    answer: [
      "Both are free and text-based. Ink reads like prose; Yarn Spinner reads like a screenplay and is most mature on Unity. If you’d rather draw the flow, pick a visual editor.",
    ],
  },
];
