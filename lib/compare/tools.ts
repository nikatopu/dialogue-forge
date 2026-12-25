import { PLANS, formatBytes } from "@/lib/billing/plans";

/**
 * The comparison data behind /compare and /compare/data.json (roadmap MK-20).
 *
 * Every fact about another tool comes from the marketing research of
 * 24 Dec 2026 (docs/marketing/research-notes-2026-12/), which read each tool's
 * own site, store page or repository that day; the sources are listed per
 * tool. Where the research didn't find something, the value says so ("Not
 * stated") instead of guessing. When a fact changes, fix it here and move
 * CHECKED_ON / CHECKED_ON_ISO.
 */
export const CHECKED_ON = "24 December 2026";
export const CHECKED_ON_ISO = "2026-12-24";

export type ToolCategory = "visual" | "script" | "addon" | "engine";

export const CATEGORY_LABELS: Record<ToolCategory, string> = {
  visual: "Visual editor",
  script: "Scripting language",
  addon: "Engine add-on",
  engine: "Game engine",
};

/** Can a game you sell be made on the free plan? */
export type CommercialUse = "yes" | "limited" | "no" | "paid" | "unknown";

export const COMMERCIAL_LABELS: Record<CommercialUse, string> = {
  yes: "Yes",
  limited: "Yes, with limits",
  no: "No",
  paid: "Paid tool",
  unknown: "Not stated",
};

export interface CompareSource {
  label: string;
  href: string;
}

export interface CompareTool {
  /** URL-safe id: anchors (#twine) and custom comparisons (?vs=twine,ink). */
  id: string;
  name: string;
  url: string;
  category: ToolCategory;
  /** How you write dialogue in it. */
  writing: string;
  /** Where it runs, and whether it needs an install or an account. */
  runsIn: string;
  price: string;
  freePlan: string;
  commercial: CommercialUse;
  /** The detail behind `commercial`. */
  commercialNote: string;
  engines: string;
  /** What your game receives. */
  output: string;
  licence: string;
  collaboration: string;
  /** Latest release or state of development, as checked. */
  status: string;
  /** One line: who should pick it. */
  bestFor: string;
  /** Filters: a visual graph or map, and usable in a browser tab. */
  visual: boolean;
  browser: boolean;
  sources: CompareSource[];
}

const FREE = PLANS.free.limits;

export const TOOLS: CompareTool[] = [
  {
    id: "dialogue-forge",
    name: "Dialogue Forge",
    url: "https://dialogueforge.org",
    category: "visual",
    writing: "Visual node graph: lines, choices, conditions and variables as boxes and arrows, plus a Timeline that reads a flow top to bottom like a script",
    runsIn: "Browser (desktop, tablet, phone); no install, no account",
    price: "Free. Pro and Premium (more cloud space, team tools) are coming soon",
    freePlan: `The whole editor, no cap on nodes, unlimited local projects; signing in adds ${FREE.cloudProjects} cloud projects of up to ${formatBytes(FREE.projectBytes)}`,
    commercial: "yes",
    commercialNote: "Commercial use is included on the free plan, and your dialogue is yours",
    engines: "Free MIT runtimes for Godot 4 (GDScript addon), Unity (C# package) and JavaScript and React (npm); any other engine reads the JSON",
    output: "One plain JSON file (.forge.json) with a JSON Schema; play it with a runtime or read it yourself",
    licence: "Source-available (FSL-1.1-MIT): each version becomes MIT after two years",
    collaboration: "Not yet (shared workspaces are planned for v1.8); files diff cleanly in Git",
    status: "Active: v1.7.0, 25 Dec 2026",
    bestFor: "Seeing branching dialogue as a graph, testing it with variables in the editor, then playing it in Godot, Unity or the web with a free runtime, or loading the JSON yourself",
    visual: true,
    browser: true,
    sources: [
      { label: "dialogueforge.org/pricing", href: "https://dialogueforge.org/pricing" },
      { label: "Roadmap and changelog", href: "https://dialogueforge.org/roadmap" },
      { label: "Source on GitHub", href: "https://github.com/nikatopu/dialogue-forge" },
      { label: "Engine guides", href: "https://dialogueforge.org/guides" },
    ],
  },
  {
    id: "twine",
    name: "Twine",
    url: "https://twinery.org/",
    category: "visual",
    writing: "Visual map of passage cards, written in a story format's markup (Harlowe, SugarCube, Chapbook or Snowman)",
    runsIn: "Browser or desktop app; no account",
    price: "Free",
    freePlan: "Everything, no limits",
    commercial: "yes",
    commercialNote: "Free and open source; stories you publish are yours",
    engines: "No official engine integration. Third-party JSON exporters exist but are no longer maintained",
    output: "A playable HTML story (and Twee source text)",
    licence: "Open source (GPL-3.0)",
    collaboration: "No co-editing",
    status: "Active: 2.12.1, 7 Oct 2026",
    bestFor: "Standalone interactive fiction published on the web, rather than dialogue inside an engine game",
    visual: true,
    browser: true,
    sources: [
      { label: "twinery.org", href: "https://twinery.org/" },
      { label: "Twine 2.12 release notes", href: "https://twinery.org/reference/en/release-notes/2-12.html" },
      { label: "github.com/klembot/twinejs", href: "https://github.com/klembot/twinejs" },
    ],
  },
  {
    id: "ink",
    name: "Ink (Inky)",
    url: "https://www.inklestudios.com/ink/",
    category: "script",
    writing: "Text scripting language (“markup, not programming”) in the Inky editor, with a live play pane; no visual graph",
    runsIn: "Inky desktop app (Windows, macOS, Linux)",
    price: "Free",
    freePlan: "Everything, no limits",
    commercial: "yes",
    commercialNote: "MIT licence",
    engines: "Official Unity plugin; Unreal through Inkpot; the web through inkjs; Godot through the community GodotInk (last release Feb 2024)",
    output: "Compiled JSON, run by the ink runtime in your game",
    licence: "Open source (MIT)",
    collaboration: "Plain-text files in version control",
    status: "ink 1.2.1 and Inky 0.15.2, 5 May 2026; Unity plugin 2.0.0, Jul 2026",
    bestFor: "Writers who would rather write prose-like script than draw boxes, especially on Unity",
    visual: false,
    browser: false,
    sources: [
      { label: "inklestudios.com/ink", href: "https://www.inklestudios.com/ink/" },
      { label: "github.com/inkle/ink", href: "https://github.com/inkle/ink" },
    ],
  },
  {
    id: "yarn-spinner",
    name: "Yarn Spinner",
    url: "https://www.yarnspinner.dev/",
    category: "script",
    writing: "Screenplay-like script, edited in VS Code with a graph view of the nodes",
    runsIn: "VS Code extension; a browser playground to try it",
    price: "Core free. Yarn Spinner+ for Unity $60 on itch.io ($75 on the Unity Asset Store); the GDScript version for Godot from $30",
    freePlan: "The core runtime and editor tools, no caps",
    commercial: "yes",
    commercialNote: "The core is MIT and used in commercial games such as Night in the Woods, DREDGE and A Short Hike. The GDScript and Unreal versions use the YSPL licence, which requires a visible credit",
    engines: "Unity (mature); Godot with C#; Godot with GDScript (alpha, paid); Unreal (pre-release, UE 5.7+)",
    output: ".yarn scripts, run by Yarn Spinner's runtime in your engine",
    licence: "MIT core; YSPL for the GDScript and Unreal versions",
    collaboration: "Plain-text files in version control",
    status: "Active: Unity v3.3.2",
    bestFor: "A screenplay-style script with a ready-made runtime, above all on Unity",
    visual: false,
    browser: false,
    sources: [
      { label: "yarnspinner.dev", href: "https://www.yarnspinner.dev/" },
      { label: "Yarn Spinner on itch.io", href: "https://yarnspinner.itch.io/" },
      { label: "Yarn Spinner Public License (YSPL)", href: "https://yarnspinner.dev/yspl" },
    ],
  },
  {
    id: "arcweave",
    name: "Arcweave",
    url: "https://arcweave.com/",
    category: "visual",
    writing: "Visual boards of elements and connections, edited together in real time",
    runsIn: "Browser; account required",
    price: "Free Basic plan. Pro $15 a member a month billed yearly ($18 monthly); Team $25 ($30 monthly)",
    freePlan: "3 projects of 200 items each, 50 MB; engine exports included",
    commercial: "no",
    commercialNote: "The free plan can't be used for commercial projects",
    engines: "Official plugins for Unity, Godot and Unreal (MIT); REST API on Team",
    output: "JSON and engine-plugin exports",
    licence: "Proprietary service; plugins MIT",
    collaboration: "Yes, real-time",
    status: "Active: engine plugins updated Nov 2026",
    bestFor: "Teams that need real-time co-writing today and will pay once the project is commercial",
    visual: true,
    browser: true,
    sources: [
      { label: "arcweave.com/pricing", href: "https://arcweave.com/pricing" },
      { label: "arcweave.com", href: "https://arcweave.com/" },
    ],
  },
  {
    id: "articy-draft",
    name: "articy:draft X",
    url: "https://www.articy.com/en/",
    category: "visual",
    writing: "Visual flow plus a project database, used as the “single source of truth” for the story",
    runsIn: "Desktop app for Windows and macOS; registration required",
    price: "Free version. Single user €6.99 a month or €69.99 a year; teams from €56 a month (2 users)",
    freePlan: "700 objects per project, unlimited projects",
    commercial: "limited",
    commercialNote: "Commercial use is allowed on the free version, within its 700-object limit",
    engines: "Importers for Unity and Unreal; no Godot",
    output: "Engine imports and file exports",
    licence: "Proprietary",
    collaboration: "Team licences for several users",
    status: "Active",
    bestFor: "Large narrative projects on Unity or Unreal that want a database of their world, not just dialogue",
    visual: true,
    browser: false,
    sources: [
      { label: "articy:draft X free version", href: "https://www.articy.com/en/articydraft/free/" },
      { label: "Single-user pricing", href: "https://www.articy.com/shop/pricing/single-user/" },
      { label: "Team pricing", href: "https://www.articy.com/shop/pricing/team-bundles/" },
    ],
  },
  {
    id: "chatmapper",
    name: "ChatMapper Cloud",
    url: "https://www.chatmapper.com/",
    category: "visual",
    writing: "Visual conversation editor; an AI copilot on paid plans",
    runsIn: "Browser, plus ChatMapper Desktop",
    price: "Free. Creator $19 a month; Team $79 a month (3 editors, $20 per extra editor)",
    freePlan: "1 editor, 3 projects, 300 nodes per project",
    commercial: "unknown",
    commercialNote: "The pricing page checked didn't say",
    engines: "Unity through Pixel Crushers' Dialogue System; Yarn Spinner for Unity and Godot; Unreal through JSON (a plugin is announced)",
    output: "JSON with a public spec and an MIT reference parser",
    licence: "Proprietary",
    collaboration: "Team plan, 3 editors",
    status: "Relaunched in the browser in 2026",
    bestFor: "Browser-based conversation design with an AI copilot, aimed at Unity",
    visual: true,
    browser: true,
    sources: [
      { label: "chatmapper.com", href: "https://www.chatmapper.com/" },
      { label: "ChatMapper relaunch 2026", href: "https://www.chatmapper.com/relaunch-2026/" },
    ],
  },
  {
    id: "storyflow",
    name: "StoryFlow Editor",
    url: "https://storyflow-editor.com",
    category: "visual",
    writing: "Node graph (“visual scripting”), plus a Text tab since v2.0",
    runsIn: "Desktop app (Steam, itch.io)",
    price: "$29.99 one-time; the engine plugins are free",
    freePlan: "No free version of the editor",
    commercial: "paid",
    commercialNote: "A one-time purchase",
    engines: "Free MIT plugins for Unreal 5, Unity and Godot 4",
    output: "Projects run by the engine plugins; v2.0 adds Yarn Spinner and ink support",
    licence: "Proprietary editor; plugins MIT",
    collaboration: "Not stated",
    status: "v2.0.0, 11 Dec 2026",
    bestFor: "A one-time-purchase desktop editor with plugins for all three big engines",
    visual: true,
    browser: false,
    sources: [
      { label: "StoryFlow Editor on Steam", href: "https://store.steampowered.com/app/4088380/StoryFlow_Editor/" },
      { label: "storyflow-editor.com", href: "https://storyflow-editor.com" },
    ],
  },
  {
    id: "dialogic",
    name: "Dialogic 2",
    url: "https://github.com/dialogic-godot/dialogic",
    category: "addon",
    writing: "Visual timeline of event blocks, with character and text-box style editors, inside Godot",
    runsIn: "Godot 4.5+ editor",
    price: "Free (supported on Patreon)",
    freePlan: "Everything",
    commercial: "yes",
    commercialNote: "MIT licence",
    engines: "Godot only",
    output: "Runs inside Godot, with text boxes and portraits built in",
    licence: "Open source (MIT)",
    collaboration: "Godot project files in version control",
    status: "2.0 alpha since Aug 2022 (alpha-20); not in the Godot Asset Store",
    bestFor: "Godot visual novels and in-game dialogue that want ready-made text boxes and portraits",
    visual: true,
    browser: false,
    sources: [
      { label: "github.com/dialogic-godot/dialogic", href: "https://github.com/dialogic-godot/dialogic" },
      { label: "Dialogic releases", href: "https://github.com/dialogic-godot/dialogic/releases" },
    ],
  },
  {
    id: "dialogue-manager",
    name: "Dialogue Manager",
    url: "https://github.com/nathanhoad/godot_dialogue_manager",
    category: "addon",
    writing: "Text script in a Godot editor tab, with a stateless runtime",
    runsIn: "Godot 4.6+ editor (older versions for Godot 4.1–4.4 and Godot 3)",
    price: "Free on GitHub and the Godot Asset Store; $10 on itch.io; example projects $5 each",
    freePlan: "Everything",
    commercial: "yes",
    commercialNote: "MIT licence",
    engines: "Godot only",
    output: "Runs inside Godot",
    licence: "Open source (MIT)",
    collaboration: "Plain-text files in version control",
    status: "Stable v4.3.0, 19 Dec 2026; 63 of 63 reviews recommend it on the Godot Asset Store",
    bestFor: "Godot developers who are happy writing dialogue as text",
    visual: false,
    browser: false,
    sources: [
      { label: "github.com/nathanhoad/godot_dialogue_manager", href: "https://github.com/nathanhoad/godot_dialogue_manager" },
      { label: "Godot Asset Store page", href: "https://store.godotengine.org/asset/nathanhoad/dialogue-manager/" },
    ],
  },
  {
    id: "dialogue-system-for-unity",
    name: "Dialogue System for Unity",
    url: "https://www.pixelcrushers.com/dialogue-system/",
    category: "addon",
    writing: "Visual node and outline editor inside Unity; imports Ink, Yarn Spinner, Twine, articy and CSV",
    runsIn: "Unity 2022.3 or Unity 6 editor",
    price: "$95 on the Unity Asset Store (often 50% off in sales); an evaluation version",
    freePlan: "Evaluation version only",
    commercial: "paid",
    commercialNote: "A paid Asset Store package",
    engines: "Unity only",
    output: "Runs inside Unity, with UI, quests and saving",
    licence: "Unity Asset Store EULA",
    collaboration: "The Unity project in version control",
    status: "Mature: v2.4.1, 14 Dec 2026",
    bestFor: "Unity teams that want a complete, supported dialogue and quest system",
    visual: true,
    browser: false,
    sources: [
      { label: "pixelcrushers.com/dialogue-system", href: "https://www.pixelcrushers.com/dialogue-system/" },
      { label: "Unity Asset Store page", href: "https://assetstore.unity.com/packages/tools/behavior-ai/dialogue-system-for-unity-11672" },
    ],
  },
  {
    id: "renpy",
    name: "Ren'Py",
    url: "https://www.renpy.org/",
    category: "engine",
    writing: "Python-like script files",
    runsIn: "Its own launcher (desktop)",
    price: "Free",
    freePlan: "Everything",
    commercial: "yes",
    commercialNote: "Free for commercial use",
    engines: "It is the engine; no export to other engines",
    output: "A finished visual novel",
    licence: "Open source",
    collaboration: "Script files in version control",
    status: "Active: 8.6.2, 27 Nov 2026",
    bestFor: "Visual novels that are built and shipped in Ren'Py itself",
    visual: false,
    browser: false,
    sources: [{ label: "renpy.org", href: "https://www.renpy.org/" }],
  },
  {
    id: "loreline",
    name: "Loreline",
    url: "https://www.loreline.app/en/",
    category: "script",
    writing: "Script language, with the Loreline Writer desktop app, a browser playground and a VS Code extension",
    runsIn: "Desktop app, browser playground, VS Code",
    price: "Free",
    freePlan: "Everything",
    commercial: "yes",
    commercialNote: "MIT licence",
    engines: "Runtimes for Unity (C#), Godot and JavaScript/TypeScript, and also Java, C++, Python, PHP, Lua and Haxe",
    output: "Scripts run by the Loreline runtime",
    licence: "Open source (MIT)",
    collaboration: "Plain-text files in version control",
    status: "Pre-1.0: v0.12.0, 8 Dec 2026",
    bestFor: "Writers who want a modern script language that runs almost anywhere",
    visual: false,
    browser: false,
    sources: [
      { label: "loreline.app", href: "https://www.loreline.app/en/" },
      { label: "github.com/jeremyfa/loreline", href: "https://github.com/jeremyfa/loreline" },
    ],
  },
  {
    id: "narrativeflow",
    name: "NarrativeFlow",
    url: "https://narrativeflow.dev/",
    category: "visual",
    writing: "Visual narrative editor",
    runsIn: "Browser (runs locally)",
    price: "Core $9 a month; Studio Solo $49; Small Team $129; Large Team $399; 14-day trial",
    freePlan: "No free plan",
    commercial: "paid",
    commercialNote: "Subscription only",
    engines: "Unity, Unreal, Godot, GameMaker or custom, through JSON and a small interpreter",
    output: "JSON plus a small interpreter",
    licence: "Interpreter under a “custom MIT-like” licence",
    collaboration: "Team plans",
    status: "Active (© 2026, roadmap listed)",
    bestFor: "Studios happy to pay a subscription for a browser editor with an interpreter",
    visual: true,
    browser: true,
    sources: [{ label: "narrativeflow.dev", href: "https://narrativeflow.dev/" }],
  },
  {
    id: "arrow",
    name: "Arrow",
    url: "https://mhgolkar.github.io/Arrow/",
    category: "visual",
    writing: "Visual node editor for narrative design",
    runsIn: "Browser or desktop app",
    price: "Free",
    freePlan: "Everything",
    commercial: "yes",
    commercialNote: "MIT licence",
    engines: "No engine runtimes named; JSON project files and a bundled HTML player",
    output: "JSON project files, an HTML and JavaScript player, CSV for translation",
    licence: "Open source (MIT)",
    collaboration: "Not stated",
    status: "Slowing: last release v3.1.0, 30 Jul 2025",
    bestFor: "A free, open-source visual editor when you'll write your own loader",
    visual: true,
    browser: true,
    sources: [
      { label: "mhgolkar.github.io/Arrow", href: "https://mhgolkar.github.io/Arrow/" },
      { label: "github.com/mhgolkar/Arrow", href: "https://github.com/mhgolkar/Arrow" },
    ],
  },
  {
    id: "dialogue-designer",
    name: "Dialogue Designer",
    url: "https://radmatt.itch.io/dialogue-designer",
    category: "visual",
    writing: "Visual node editor for branching dialogue",
    runsIn: "Desktop app (Windows, macOS, Linux)",
    price: "$9.99 on itch.io; $6.29 on Steam",
    freePlan: "No free version",
    commercial: "paid",
    commercialNote: "A one-time purchase",
    engines: "Unity, Unreal 4, Godot, Construct 3 and GameMaker Studio 2, through JSON",
    output: "JSON",
    licence: "Not stated",
    collaboration: "Not stated",
    status: "Dormant: last update v3.2.4, 22 Jan 2022",
    bestFor: "Existing users; new projects may prefer a maintained tool",
    visual: true,
    browser: false,
    sources: [
      { label: "Dialogue Designer on itch.io", href: "https://radmatt.itch.io/dialogue-designer" },
      { label: "Dialogue Designer on Steam", href: "https://store.steampowered.com/app/1273620/Dialogue_Designer/" },
    ],
  },
];

/** The tools in the short table at the top of the page, in order. */
export const SUMMARY_IDS = ["dialogue-forge", "twine", "ink", "yarn-spinner", "arcweave", "articy-draft"];

/** The few differences that decide most choices, shortest wording. */
export const SUMMARY_ROWS: { label: string; values: Record<string, string> }[] = [
  {
    label: "How you write",
    values: {
      "dialogue-forge": "Visual graph",
      twine: "Visual story map",
      ink: "Script",
      "yarn-spinner": "Script",
      arcweave: "Visual boards",
      "articy-draft": "Visual flow + database",
    },
  },
  {
    label: "Free for a commercial game",
    values: {
      "dialogue-forge": "Yes",
      twine: "Yes",
      ink: "Yes",
      "yarn-spinner": "Yes (core)",
      arcweave: "No",
      "articy-draft": "Up to 700 objects",
    },
  },
  {
    label: "Setup",
    values: {
      "dialogue-forge": "None: a browser tab, no account",
      twine: "None: browser or desktop",
      ink: "Desktop app",
      "yarn-spinner": "VS Code extension",
      arcweave: "Account, in the browser",
      "articy-draft": "Account, desktop app",
    },
  },
  {
    label: "Into your engine",
    values: {
      "dialogue-forge": "Runtimes: Godot, Unity, web; JSON for any engine",
      twine: "Web page; no engine path",
      ink: "Runtime: Unity, Unreal, web",
      "yarn-spinner": "Runtime: Unity, Godot, Unreal",
      arcweave: "Plugins: Unity, Godot, Unreal",
      "articy-draft": "Importers: Unity, Unreal",
    },
  },
];

/** Columns of the in-depth table and the custom comparison, in order. */
export const DETAIL_FIELDS: { key: keyof CompareTool; label: string }[] = [
  { key: "writing", label: "How you write" },
  { key: "runsIn", label: "Runs in" },
  { key: "price", label: "Price" },
  { key: "freePlan", label: "Free plan" },
  { key: "commercial", label: "Commercial use on the free plan" },
  { key: "engines", label: "Engines" },
  { key: "output", label: "What your game gets" },
  { key: "licence", label: "Licence" },
  { key: "collaboration", label: "Collaboration" },
  { key: "status", label: "Status" },
  { key: "bestFor", label: "Best for" },
];

/** Ready-made comparisons offered next to the search. */
export const POPULAR_COMPARISONS: { label: string; ids: string[] }[] = [
  { label: "Dialogue Forge vs Twine", ids: ["dialogue-forge", "twine"] },
  { label: "Dialogue Forge vs Arcweave", ids: ["dialogue-forge", "arcweave"] },
  { label: "Dialogue Forge vs Yarn Spinner", ids: ["dialogue-forge", "yarn-spinner"] },
  { label: "Ink vs Yarn Spinner", ids: ["ink", "yarn-spinner"] },
  { label: "Dialogic vs Dialogue Manager", ids: ["dialogic", "dialogue-manager"] },
  { label: "Visual editors in the browser", ids: ["dialogue-forge", "arcweave", "chatmapper", "arrow"] },
];

export const MAX_COMPARE = 4;

export function toolById(id: string): CompareTool | undefined {
  return TOOLS.find((t) => t.id === id);
}

/** The text a cell shows, including the note behind "Commercial use". */
export function fieldText(tool: CompareTool, key: keyof CompareTool): string {
  if (key === "commercial") {
    return `${COMMERCIAL_LABELS[tool.commercial]}: ${tool.commercialNote}`;
  }
  if (key === "category") return CATEGORY_LABELS[tool.category];
  const value = tool[key];
  return typeof value === "string" ? value : "";
}
