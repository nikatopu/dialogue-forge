/**
 * The runtimes that play a .forge.json (v1.7), for the guides, the landing
 * page and /how-to-use. npm run check:runtime fails if RUNTIME_CASE_COUNT no
 * longer matches the number of cases in runtime-spec/cases.
 */
export const RUNTIME_CASE_COUNT = 367;

export const MAIN_REPO_URL = "https://github.com/nikatopu/dialogue-forge";
export const SPEC_URL = `${MAIN_REPO_URL}/blob/main/runtime-spec/README.md`;
export const CASES_URL = `${MAIN_REPO_URL}/tree/main/runtime-spec/cases`;
export const DISCUSSIONS_URL = `${MAIN_REPO_URL}/discussions`;

export interface RuntimeInfo {
  id: "godot" | "unity" | "react";
  name: string;
  /** The name it's listed under. */
  product: string;
  guidePath: string;
  repoUrl: string;
  requires: string;
  summary: string;
}

export const RUNTIMES: RuntimeInfo[] = [
  {
    id: "godot",
    name: "Godot 4",
    product: "Dialogue Forge for Godot",
    guidePath: "/guides/godot",
    repoUrl: "https://github.com/nikatopu/dialogue-forge-godot",
    requires: "Godot 4.3 or later",
    summary: "A GDScript addon: a DialogueForgeRunner node with signals for lines, choices, triggers, variables and quests.",
  },
  {
    id: "unity",
    name: "Unity",
    product: "Dialogue Forge for Unity",
    guidePath: "/guides/unity",
    repoUrl: "https://github.com/nikatopu/dialogue-forge-unity",
    requires: "Unity 2022.3 LTS or later",
    summary: "A Package Manager package: a DialogueForgePlayer component and a plain C# DialogueRunner, with C# events.",
  },
  {
    id: "react",
    name: "Web and React",
    product: "dialogue-forge on npm",
    guidePath: "/guides/react",
    repoUrl: `${MAIN_REPO_URL}/tree/main/packages/dialogue-forge`,
    requires: "Any JavaScript runtime; React 18 or later for the player",
    summary: "A headless runner with no dependencies, plus a React hook and a drop-in player.",
  },
];
