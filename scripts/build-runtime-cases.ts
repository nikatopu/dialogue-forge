/**
 * Writes the table cases in runtime-spec/cases (conditions, interpolation,
 * operations) and the demo project fixture (runtime-spec/fixtures). The inputs are listed here; the expected results come from the
 * editor's own code (lib/evaluateCondition, lib/interpolation,
 * lib/simulateVariables), so every runtime is held to what Preview does.
 *
 *   npx tsx scripts/build-runtime-cases.ts          write the files
 *   npm run check:runtime                           fails if they are out of date
 */
import { writeFileSync } from "node:fs";
import path from "node:path";
import { evaluateCondition } from "@/lib/evaluateCondition";
import { interpolateText } from "@/lib/interpolation";
import { applyVariableAction } from "@/lib/simulateVariables";
import { DEMO_PROJECT_CONTENT, DEMO_PROJECT_NAME } from "@/lib/demoProject";
import { serializeProject } from "@/lib/exportGraph";
import type { Condition, ConditionOperator, ProjectQuest, RuntimeState, VariableOperation } from "@/types";

type Scalar = string | number | boolean;
type Val = Scalar | string[] | Record<string, unknown>;

export const CASES_DIR = path.join(process.cwd(), "runtime-spec", "cases");
export const FIXTURES_DIR = path.join(process.cwd(), "runtime-spec", "fixtures");

/** The demo project, exported the way Export JSON writes it, with a fixed date so the file is stable. */
export function demoFixture(): unknown {
  const exported = JSON.parse(JSON.stringify(serializeProject(DEMO_PROJECT_CONTENT, DEMO_PROJECT_NAME)));
  return { ...exported, exportedAt: "2026-12-25T00:00:00.000Z" };
}

/* ─── Conditions ─────────────────────────────────────── */

const MISSING = Symbol("missing");

/** [variable value (or MISSING), condition value, value2?] per operator. */
const CONDITION_INPUTS: Partial<Record<ConditionOperator, [Val | typeof MISSING, Scalar, (number | string)?][]>> = {
  "==": [
    [5, 5], [5, 4], [5, "5"], [5, " 5 "], [5, "5.0"], [5, "abc"], [0, ""], [5.5, 5.5], [5.5, "5.5"],
    ["Knight", "Knight"], ["Knight", "knight"], ["", ""], ["", 0], ["5", 5],
    [true, true], [true, false], [true, 1], [true, "1"], [true, "true"], [false, 0], [false, ""], [false, "false"],
    [MISSING, ""], [MISSING, 0],
  ],
  "!=": [[5, 5], [5, "6"], ["a", "b"], [true, "true"], [false, false], [MISSING, 1]],
  ">": [[5, 4], [5, 5], [5, "4"], ["7", 4], [" 7 ", 4], ["", -1], ["abc", -1], [true, 0], [5, ""], [5.5, 5], [-3, -4], [MISSING, 0]],
  ">=": [[5, 5], [5, 6], ["5", 5], [5, true], [5, "5.0"], [0, ""], [false, 0]],
  "<": [[3, 4], [4, 4], ["3", 4], [3, "x"], [-1, 0], ["1e2", 101]],
  "<=": [[4, 4], [5, 4], ["", 0], [2.25, 2.25]],
  between: [[5, 1, 10], [1, 1, 10], [10, 1, 10], [11, 1, 10], [5, 5], [6, 5], ["5", 1, 10], ["", 0, 10], ["abc", 0, 10], [5, 1, "10"]],
  notBetween: [[5, 1, 10], [11, 1, 10], [0, 1, 10], ["abc", 1, 10], ["", 1, 10], [true, 0, 10]],
  contains: [["Knight of Dawn", "Dawn"], ["Knight", "dawn"], ["", ""], [12345, 23], [true, "ru"], [5, ""]],
  notContains: [["Knight", "x"], ["Knight", "K"]],
  startsWith: [["Knight", "Kn"], ["Knight", "kn"], [123, 1]],
  endsWith: [["Knight", "ght"], ["Knight", "Kni"], [1.5, ".5"]],
  isEmpty: [["", ""], [" ", ""], ["a", ""], [0, ""]],
  isNotEmpty: [["a", ""], ["", ""], [false, ""]],
  isTrue: [[true, ""], [false, ""], ["true", ""], ["True", ""], [1, ""]],
  isFalse: [[false, ""], [true, ""], ["false", ""], [0, ""]],
  listContains: [[["rope", "lamp"], "lamp"], [["rope", "lamp"], "Lamp"], [[], "x"], ["rope, lamp", "lamp"], [["1", "2"], 2]],
  listNotContains: [[["rope", "lamp"], "bread"], [["rope", "lamp"], "rope"], ["not a list", "x"]],
  listIsEmpty: [[[], ""], [["a"], ""], ["", ""]],
  listIsNotEmpty: [[["a"], ""], [[], ""], ["a", ""]],
  lengthEquals: [[["a", "b"], 2], [["a", "b"], "2"], [["a"], 2], ["ab", 2]],
  lengthGreater: [[["a", "b"], 1], [["a"], 1], [[], -1]],
  lengthLess: [[["a"], 2], [["a", "b"], 2]],
  hasProperty: [[{ hp: 3 }, "hp"], [{ hp: 3 }, "mp"], [{}, ""], ["hp", "hp"]],
  notHasProperty: [[{ hp: 3 }, "mp"], [{ hp: 3 }, "hp"], [5, "hp"]],
  propertyEquals: [
    [{ hp: 3 }, "hp", 3], [{ hp: 3 }, "hp", "3"], [{ hp: 3 }, "hp", 4], [{ name: "Rex" }, "name", "Rex"],
    [{ ok: true }, "ok", "true"], [{ hp: 3 }, "mp", 3], [{ name: "" }, "name"], ["x", "x", "x"],
  ],
};

const QUEST: ProjectQuest = {
  id: "q", name: "Quest", description: "",
  stages: [
    { id: "st-1", name: "One", description: "" },
    { id: "st-2", name: "Two", description: "" },
    { id: "st-win", name: "Won", description: "", outcome: "success" },
    { id: "st-lose", name: "Lost", description: "", outcome: "failure" },
  ],
};

const QUEST_INPUTS: [string, ConditionOperator, string][] = [];
for (const value of ["", "st-1", "st-2", "st-win", "st-lose", "st-deleted"]) {
  for (const op of ["questNotStarted", "questActive", "questSucceeded", "questFailed"] as ConditionOperator[]) QUEST_INPUTS.push([value, op, ""]);
  for (const op of ["questAtStage", "questReachedStage", "questNotReachedStage"] as ConditionOperator[]) {
    for (const target of ["st-1", "st-2", "st-win", "", "st-deleted"]) QUEST_INPUTS.push([value, op, target]);
  }
}

function buildConditions() {
  const cases: unknown[] = [];
  for (const [op, rows] of Object.entries(CONDITION_INPUTS)) {
    for (const [stateValue, value, value2] of rows!) {
      const condition: Condition = { variableId: "v", operator: op as ConditionOperator, value };
      if (value2 !== undefined) condition.value2 = value2 as number;
      const state: RuntimeState = stateValue === MISSING ? {} : { v: stateValue };
      cases.push({ state, condition, expect: evaluateCondition(condition, state, []) });
    }
  }
  for (const [value, op, target] of QUEST_INPUTS) {
    const condition: Condition = { variableId: "q", operator: op, value: target };
    const state: RuntimeState = { q: value };
    cases.push({ state, quests: [QUEST], condition, expect: evaluateCondition(condition, state, [QUEST]) });
  }
  // A quest condition naming something that isn't a quest, and an unknown operator.
  cases.push({ state: { v: 5 }, condition: { variableId: "v", operator: "questActive", value: "" }, expect: false });
  cases.push({ state: { v: 5 }, condition: { variableId: "v", operator: "approximately", value: 5 }, expect: false });
  return cases;
}

/** Groups: built from conditions that are known to pass (T) or fail (F). */
function buildGroups() {
  const T = { variableId: "v", operator: "==", value: 1 };
  const F = { variableId: "v", operator: "==", value: 2 };
  const groups: [unknown, boolean][] = [
    [{ logic: "AND", conditions: [T, T] }, true],
    [{ logic: "AND", conditions: [T, F] }, false],
    [{ logic: "OR", conditions: [F, T] }, true],
    [{ logic: "OR", conditions: [F, F] }, false],
    [{ logic: "AND", conditions: [] }, true],
    [{ logic: "OR", conditions: [] }, false],
    [{ logic: "AND", conditions: [T, { logic: "OR", conditions: [F, T] }] }, true],
    [{ logic: "OR", conditions: [F, { logic: "AND", conditions: [T, F] }] }, false],
    [{ logic: "AND", conditions: [{ logic: "AND", conditions: [{ logic: "OR", conditions: [T] }] }] }, true],
  ];
  return groups.map(([group, expect]) => ({ state: { v: 1 }, group, expect }));
}

/* ─── Interpolation ──────────────────────────────────── */

const INTERPOLATION_VALUES: RuntimeState = {
  name: "Mira", gold: 30, speed: 1.5, debt: -2, brave: true, afraid: false, empty: "",
  bag: ["rope", "lamp"], none: [], pet: { name: "Rex", age: 3, toy: { colour: "red" }, tags: ["good"] },
  under_score: "ok", Caps: "yes",
};

const INTERPOLATION_TEXTS = [
  "Hello, {name}!",
  "{name} has {gold} gold.",
  "{speed} {debt} {brave} {afraid} [{empty}]",
  "{bag} and {none}",
  "{pet.name} is {pet.age}; toy {pet.toy.colour}; {pet.toy} {pet.tags}",
  "{bag.0} {bag.length}",
  "{missing} {pet.missing} {name.length} {gold.x}",
  "{under_score} {Caps} {caps}",
  "{ name } {1name} {name-x} {} {{name}}",
  "No tokens here.",
  "",
  "{name}{gold}{name}",
];

function buildInterpolation() {
  return INTERPOLATION_TEXTS.map((text) => ({ text, values: INTERPOLATION_VALUES, expect: interpolateText(text, INTERPOLATION_VALUES) }));
}

/* ─── Set Variable operations ────────────────────────── */

const OPERATION_INPUTS: [VariableOperation, Val, Scalar | undefined][] = [
  ["set", 5, 9], ["set", 5, "9"], ["set", "a", "b"], ["set", true, false], ["set", 5, undefined], ["set", ["a"], "x"],
  ["add", 5, 3], ["add", 5, "3"], ["add", 5, undefined], ["add", 1.5, 1.25], ["add", "4", 1], ["add", true, 1], ["add", 5, ""],
  ["subtract", 5, 3], ["subtract", 5, undefined], ["subtract", 0, 2.5],
  ["multiply", 5, 3], ["multiply", 5, undefined], ["multiply", 2.5, "2"],
  ["divide", 9, 3], ["divide", 9, 0], ["divide", 9, "0"], ["divide", 9, undefined], ["divide", 5, 2], ["divide", 1, 4],
  ["toggle", true, undefined], ["toggle", false, undefined], ["toggle", 0, undefined], ["toggle", 1, undefined], ["toggle", "", undefined], ["toggle", "x", undefined],
  ["advance", 5, undefined],
];

function buildOperations() {
  return OPERATION_INPUTS.map(([operation, current, value]) => {
    const action = { variableId: "v", operation, ...(value !== undefined ? { value } : {}) };
    const next = applyVariableAction(action, { v: current }, [])["v"];
    return { current, action: { operation, ...(value !== undefined ? { value } : {}) }, expect: next };
  });
}

/* ─── Files ──────────────────────────────────────────── */

export function buildTables(): Record<string, unknown> {
  return {
    "conditions.json": {
      title: "Conditions",
      about: "One condition against one variable or quest, and groups of conditions (spec §5). Generated by scripts/build-runtime-cases.ts from the editor's own evaluator: don't edit by hand.",
      conditions: buildConditions(),
      groups: buildGroups(),
    },
    "interpolation.json": {
      title: "Interpolation",
      about: "{name} and {name.key} in text (spec §6). Generated by scripts/build-runtime-cases.ts from the editor's own code: don't edit by hand.",
      cases: buildInterpolation(),
    },
    "operations.json": {
      title: "Set Variable operations",
      about: "What each operation does to a variable's value (spec §5.4). Generated by scripts/build-runtime-cases.ts from the editor's own code: don't edit by hand.",
      cases: buildOperations(),
    },
  };
}

export function serialize(data: unknown): string {
  return JSON.stringify(data, null, 2) + "\n";
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)) {
  for (const [file, data] of Object.entries(buildTables())) {
    writeFileSync(path.join(CASES_DIR, file), serialize(data));
    console.log(`wrote runtime-spec/cases/${file}`);
  }
  writeFileSync(path.join(FIXTURES_DIR, "demo.forge.json"), serialize(demoFixture()));
  console.log("wrote runtime-spec/fixtures/demo.forge.json");
}
