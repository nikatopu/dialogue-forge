/**
 * Runs the shared runtime test cases (runtime-spec/cases) against this package.
 * The Godot and Unity runtimes have their own copies of this harness: the
 * case format is described in runtime-spec/README.md §11.
 *
 *   npm test                     (from packages/dialogue-forge)
 *   npm run check:runtime        (from the repo root, with the other checks)
 */
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import {
  DialogueRunner,
  applyOperation,
  evaluateCondition,
  evaluateGroup,
  interpolate,
  type Condition,
  type ConditionGroup,
  type DialogueEvent,
  type ForgeProject,
  type ForgeQuest,
  type Value,
} from "../src/index.ts";

type Json = null | boolean | number | string | Json[] | { [k: string]: Json };
type Input = "continue" | number | { choose?: number; continue?: boolean; rejected?: boolean };

interface GraphCase {
  name: string;
  project?: ForgeProject;
  projectFile?: string;
  start?: string;
  startRejected?: boolean;
  variables?: Record<string, Value>;
  runs?: number;
  input: Input[];
  expect: Json[] | null;
  expectVariables?: Record<string, Value>;
  expectQuests?: Record<string, string>;
}

export interface Result {
  file: string;
  name: string;
  ok: boolean;
  detail?: string;
}

/** The event as the case files write it (spec §11.2). */
export function canonical(e: DialogueEvent): Json {
  const choices = (list: { text: string; available: boolean; edgeId: string; targetId: string }[]) =>
    list.map((c) => ({ text: c.text, available: c.available, edge: c.edgeId, target: c.targetId }));
  switch (e.type) {
    case "line": {
      const l = e.line;
      return {
        event: "line", node: l.nodeId, speaker: l.speaker, text: l.text, emotion: l.emotion, portrait: l.portrait,
        color: l.color, characterId: l.characterId, voLineId: l.voLineId, audioFile: l.audioFile,
        attributes: l.attributes as Json, choices: choices(e.choices),
      };
    }
    case "choices": return { event: "choices", node: e.nodeId, choices: choices(e.choices) };
    case "trigger": return { event: "trigger", node: e.nodeId, name: e.event, params: e.params, mode: e.mode };
    case "variable": return { event: "variable", name: e.name, value: e.value as Json, previous: e.previous as Json };
    case "quest": return {
      event: "quest", name: e.quest.name, stage: e.quest.stage, stageName: e.quest.stageName,
      status: e.quest.status, previous: e.previousStage,
    };
    case "action": return { event: "action", node: e.nodeId, label: e.label, attributes: e.attributes as Json };
    case "end": return { event: "end", node: e.nodeId };
  }
}

/** Every key the expected value names must match; lists match item by item; numbers by value. */
export function matches(expected: Json | undefined, actual: unknown): boolean {
  if (expected === null) return actual === null;
  if (typeof expected === "number") return typeof actual === "number" && Math.abs(expected - actual) < 1e-9;
  if (Array.isArray(expected)) {
    return Array.isArray(actual) && actual.length === expected.length && expected.every((x, i) => matches(x, actual[i]));
  }
  if (typeof expected === "object") {
    if (typeof actual !== "object" || actual === null || Array.isArray(actual)) return false;
    return Object.entries(expected).every(([k, v]) => k in actual && matches(v, (actual as Record<string, unknown>)[k]));
  }
  return expected === actual;
}

/** Deep equality for table results (no subset rule). */
function equal(a: unknown, b: unknown): boolean {
  if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) < 1e-9 || (Number.isNaN(a) && Number.isNaN(b));
  if (Array.isArray(a) || Array.isArray(b)) {
    return Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((x, i) => equal(x, b[i]));
  }
  if (a && b && typeof a === "object" && typeof b === "object") {
    const ka = Object.keys(a), kb = Object.keys(b);
    return ka.length === kb.length && ka.every((k) => equal((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]));
  }
  return a === b;
}

function runGraphCase(c: GraphCase, dir: string): string | null {
  const project = c.project ?? (JSON.parse(readFileSync(path.join(dir, c.projectFile!), "utf8")) as ForgeProject);
  const log: Json[] = [];
  const runner = new DialogueRunner(project, { onEvent: (e) => log.push(canonical(e)) });
  for (const [key, value] of Object.entries(c.variables ?? {})) {
    if (!runner.setVariable(key, value)) return `setVariable("${key}") was refused`;
  }

  for (let run = 0; run < (c.runs ?? 1); run++) {
    try {
      runner.start(c.start);
      if (c.startRejected) return "start() should have been refused";
    } catch (err) {
      if (c.startRejected) return null;
      return `start() failed: ${(err as Error).message}`;
    }
    for (const [i, input] of c.input.entries()) {
      const isContinue = input === "continue" || (typeof input === "object" && input.continue === true);
      const index = typeof input === "number" ? input : typeof input === "object" ? input.choose : undefined;
      const rejected = typeof input === "object" && input.rejected === true;
      const before = log.length;
      try {
        if (isContinue) runner.continue();
        else runner.choose(index!);
        if (rejected) return `input ${i} (${JSON.stringify(input)}) should have been refused`;
      } catch (err) {
        if (!rejected) return `input ${i} (${JSON.stringify(input)}) failed: ${(err as Error).message}`;
        if (log.length !== before) return `input ${i} was refused but still emitted events`;
      }
    }
  }

  if (c.expect) {
    if (log.length !== c.expect.length) {
      return `expected ${c.expect.length} events, got ${log.length}:\n      ${log.map((e) => JSON.stringify(e)).join("\n      ")}`;
    }
    for (let i = 0; i < log.length; i++) {
      if (!matches(c.expect[i], log[i])) {
        return `event ${i} differs\n      expected ${JSON.stringify(c.expect[i])}\n      got      ${JSON.stringify(log[i])}`;
      }
    }
  }
  for (const [name, value] of Object.entries(c.expectVariables ?? {})) {
    if (!equal(runner.getVariable(name), value)) return `variable ${name} is ${JSON.stringify(runner.getVariable(name))}, expected ${JSON.stringify(value)}`;
  }
  for (const [name, stage] of Object.entries(c.expectQuests ?? {})) {
    if (runner.getQuest(name)?.stage !== stage) return `quest ${name} is at ${JSON.stringify(runner.getQuest(name)?.stage)}, expected ${JSON.stringify(stage)}`;
  }
  return null;
}

export function runCases(dir: string): Result[] {
  const results: Result[] = [];
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".json")).sort()) {
    const data = JSON.parse(readFileSync(path.join(dir, file), "utf8"));
    const push = (name: string, detail: string | null) => results.push({ file, name, ok: detail === null, ...(detail ? { detail } : {}) });

    if (file === "conditions.json") {
      for (const [i, t] of (data.conditions as { state: Record<string, Value>; quests?: ForgeQuest[]; condition: Condition; expect: boolean }[]).entries()) {
        const got = evaluateCondition(t.condition, t.state, t.quests ?? []);
        push(`condition ${i}: ${JSON.stringify(t.state)} ${t.condition.operator} ${JSON.stringify(t.condition.value)}`, got === t.expect ? null : `expected ${t.expect}, got ${got}`);
      }
      for (const [i, t] of (data.groups as { state: Record<string, Value>; group: ConditionGroup; expect: boolean }[]).entries()) {
        const got = evaluateGroup(t.group, t.state, []);
        push(`group ${i}`, got === t.expect ? null : `expected ${t.expect}, got ${got}`);
      }
    } else if (file === "interpolation.json") {
      for (const t of data.cases as { text: string; values: Record<string, unknown>; expect: string }[]) {
        const got = interpolate(t.text, t.values);
        push(`interpolate ${JSON.stringify(t.text)}`, got === t.expect ? null : `expected ${JSON.stringify(t.expect)}, got ${JSON.stringify(got)}`);
      }
    } else if (file === "operations.json") {
      for (const t of data.cases as { current: Value; action: { operation: string; value?: string | number | boolean }; expect: Value }[]) {
        const got = applyOperation(t.action.operation, t.current, t.action.value);
        push(`${t.action.operation} ${JSON.stringify(t.current)} ${JSON.stringify(t.action.value)}`, equal(got, t.expect) ? null : `expected ${JSON.stringify(t.expect)}, got ${JSON.stringify(got)}`);
      }
    } else {
      for (const c of data.cases as GraphCase[]) push(c.name, runGraphCase(c, dir));
    }
  }
  return results;
}
