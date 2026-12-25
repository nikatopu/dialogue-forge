/**
 * Checks the .forge.json JSON Schema (public/schema) against real exports.
 *
 *   npm run check:schema
 *
 * 1. Every schema in public/schema is a valid draft 2020-12 schema (strict mode,
 *    so a misspelt keyword fails instead of being silently ignored).
 * 2. There is a schema for the current graph format (CURRENT_VERSION), and its
 *    file name, $id and `version` const all name that version.
 * 3. The export of every template and of the demo, built with the editor's own
 *    serializeProject and written to JSON the way Export JSON writes it,
 *    validates.
 * 4. Every sample file already published (the itch.io zip) validates against
 *    the schema of its own version, so a change to the schema can't reject
 *    files people already have.
 * 5. Broken exports are rejected, so the schema can't quietly become too loose.
 *
 * Exits with 1 if anything fails.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import Ajv2020, { type ErrorObject, type ValidateFunction } from "ajv/dist/2020";
import addFormats from "ajv-formats";
import { PROJECT_TEMPLATES } from "@/lib/templates";
import { DEMO_PROJECT_CONTENT, DEMO_PROJECT_NAME } from "@/lib/demoProject";
import { serializeProject } from "@/lib/exportGraph";
import { CURRENT_VERSION } from "@/lib/migrations";

const ROOT = path.resolve(__dirname, "..");
const SCHEMA_DIR = path.join(ROOT, "public/schema");
const SCHEMA_URL = "https://dialogueforge.org/schema/";
const SAMPLES_ZIP = path.join(ROOT, "docs/marketing/itch/dialogue-forge-sample-projects.zip");

type Json = Record<string, unknown>;

let failures = 0;
function pass(label: string) {
  console.log(`  ✓ ${label}`);
}
function fail(label: string, details: string[] = []) {
  failures++;
  console.log(`  ✗ ${label}`);
  for (const d of details) console.log(`      ${d}`);
}
function describeErrors(errors: ErrorObject[] | null | undefined): string[] {
  const lines = (errors ?? []).map((e) => `${e.instancePath || "(root)"} ${e.message ?? ""}`.trim());
  // allErrors can report the same spot through several branches (anyOf, if/then).
  const unique = [...new Set(lines)];
  return unique.length > 8 ? [...unique.slice(0, 8), `… and ${unique.length - 8} more`] : unique;
}

/* ── 1. Every schema compiles ─────────────────────────────── */

console.log("Schemas");
// Strict, except that "type": ["string", "number"] is allowed: it's plain JSON Schema.
const ajv = new Ajv2020({ strict: true, allowUnionTypes: true, allErrors: true });
addFormats(ajv);

const validators = new Map<string, ValidateFunction>();
const schemaFiles = new Set<string>();
/** Why there's no validator for a format version. */
const noSchema = (version: string) =>
  schemaFiles.has(version)
    ? `forge-${version}.schema.json doesn't compile (see Schemas above)`
    : `format ${version} has no schema in public/schema`;
for (const file of readdirSync(SCHEMA_DIR).filter((f) => f.endsWith(".schema.json")).sort()) {
  const match = /^forge-(\d+\.\d+\.\d+)\.schema\.json$/.exec(file);
  if (!match) {
    fail(file, ["expected a name like forge-1.6.0.schema.json"]);
    continue;
  }
  const version = match[1];
  schemaFiles.add(version);
  try {
    const schema = JSON.parse(readFileSync(path.join(SCHEMA_DIR, file), "utf8")) as Json;
    const problems: string[] = [];
    if (schema.$id !== `${SCHEMA_URL}${file}`) problems.push(`$id is ${JSON.stringify(schema.$id)}, expected "${SCHEMA_URL}${file}"`);
    const versionConst = ((schema.properties as Json | undefined)?.version as Json | undefined)?.const;
    if (versionConst !== version) problems.push(`properties.version.const is ${JSON.stringify(versionConst)}, expected "${version}"`);
    validators.set(version, ajv.compile(schema));
    if (problems.length) fail(file, problems);
    else pass(file);
  } catch (err) {
    fail(file, [(err as Error).message]);
  }
}

/* ── 2. The current format has a schema ───────────────────── */

const current = validators.get(CURRENT_VERSION);
if (current) {
  pass(`the current graph format (${CURRENT_VERSION}) has a schema`);
} else if (schemaFiles.has(CURRENT_VERSION)) {
  fail(noSchema(CURRENT_VERSION));
} else {
  fail(`no schema for the current graph format (${CURRENT_VERSION})`, [
    `CURRENT_VERSION in types/migrations.ts is ${CURRENT_VERSION}: add public/schema/forge-${CURRENT_VERSION}.schema.json`,
    "and keep the older schemas, so files exported with them still validate.",
  ]);
}

/* ── 3. Exports built from the code ───────────────────────── */

/** What Export JSON downloads: serializeProject, then JSON text. */
function exportOf(content: Parameters<typeof serializeProject>[0], name: string): Json {
  return JSON.parse(JSON.stringify(serializeProject(content, name), null, 2)) as Json;
}

// Opened as the Sidebar's openTemplate opens them.
const generated: { label: string; data: Json }[] = [
  ...PROJECT_TEMPLATES.map((t) => ({
    label: `template "${t.name}"`,
    data: exportOf(
      {
        nodes: t.nodes,
        edges: t.edges,
        variables: t.variables ?? [],
        characters: t.characters,
        quests: t.quests ?? [],
        chapters: t.chapters ?? [],
        settings: {},
      },
      t.name,
    ),
  })),
  { label: `demo "${DEMO_PROJECT_NAME}"`, data: exportOf(DEMO_PROJECT_CONTENT, DEMO_PROJECT_NAME) },
];

console.log(`\nExports from the code (${generated.length}), against forge-${CURRENT_VERSION}`);
if (current) {
  for (const { label, data } of generated) {
    if (current(data)) pass(label);
    else fail(label, describeErrors(current.errors));
  }
} else {
  fail(`skipped: ${noSchema(CURRENT_VERSION)}`);
}

/* ── 4. Files already published ───────────────────────────── */

function readSamples(): { name: string; text: string }[] {
  const list = execFileSync("unzip", ["-Z1", SAMPLES_ZIP], { encoding: "utf8" });
  return list
    .split("\n")
    .filter((entry) => entry.endsWith(".forge.json"))
    .sort()
    .map((entry) => ({
      name: path.basename(entry),
      text: execFileSync("unzip", ["-p", SAMPLES_ZIP, entry], { encoding: "utf8", maxBuffer: 32 * 1024 * 1024 }),
    }));
}

console.log(`\nPublished samples (${path.relative(ROOT, SAMPLES_ZIP)})`);
if (!existsSync(SAMPLES_ZIP)) {
  fail("the samples zip is missing");
} else {
  let samples: { name: string; text: string }[] | null = null;
  try {
    samples = readSamples();
  } catch (err) {
    fail("couldn't read the zip with unzip", [(err as Error).message.split("\n")[0]]);
  }
  if (samples?.length === 0) fail("the zip has no .forge.json files");
  for (const { name, text } of samples ?? []) {
    let data: Json;
    try {
      data = JSON.parse(text) as Json;
    } catch (err) {
      fail(name, [`not valid JSON: ${(err as Error).message}`]);
      continue;
    }
    const version = String(data.version);
    const validate = validators.get(version);
    if (!validate) fail(name, [noSchema(version)]);
    else if (validate(data)) pass(`${name} (${version})`);
    else fail(`${name} (${version})`, describeErrors(validate.errors));
  }
}

/* ── 5. Broken exports are rejected ───────────────────────── */

type Node = { id: string; type: string; data: Json };
type Edge = { data: { conditionGroup?: { logic: string; conditions: Json[] } | null } };

/** A copy of the first generated export that has what a case breaks. */
function baseWith(what: string, has: (e: Json) => boolean): Json {
  const found = generated.find((g) => has(g.data));
  if (!found) throw new Error(`no template or demo export has ${what} to break`);
  return structuredClone(found.data);
}
const nodesOf = (e: Json) => e.nodes as Node[];
const edgesOf = (e: Json) => e.edges as Edge[];
const actionOf = (e: Json, actionType?: string) =>
  nodesOf(e).find((n) => n.type === "action" && (!actionType || n.data.actionType === actionType));

const brokenCases: { label: string; make: () => Json }[] = [
  {
    label: "a version this schema isn't for",
    make: () => ({ ...baseWith("anything", () => true), version: "2.0.0" }),
  },
  {
    label: "no nodes",
    make: () => {
      const e = baseWith("anything", () => true);
      delete e.nodes;
      return e;
    },
  },
  {
    label: "an exportedAt that isn't a date-time",
    make: () => ({ ...baseWith("anything", () => true), exportedAt: "yesterday" }),
  },
  {
    label: "an unknown node type",
    make: () => {
      const e = baseWith("a node", (x) => nodesOf(x).length > 0);
      nodesOf(e)[0].type = "choice";
      return e;
    },
  },
  {
    label: "a character line with no dialogue",
    make: () => {
      const e = baseWith("a character line", (x) => nodesOf(x).some((n) => n.type === "character"));
      delete nodesOf(e).find((n) => n.type === "character")!.data.dialogue;
      return e;
    },
  },
  {
    label: "an unknown action type",
    make: () => {
      const e = baseWith("an action node", (x) => !!actionOf(x));
      actionOf(e)!.data.actionType = "teleport";
      return e;
    },
  },
  {
    label: "a Set Variable with an unknown operation",
    make: () => {
      const e = baseWith("a Set Variable node", (x) => !!actionOf(x, "setVariable"));
      (actionOf(e, "setVariable")!.data.variableAction as Json).operation = "append";
      return e;
    },
  },
  {
    label: "an unknown condition operator, inside a nested group",
    make: () => {
      const e = baseWith("a condition", (x) => edgesOf(x).some((ed) => ed.data.conditionGroup?.conditions.length));
      const edge = edgesOf(e).find((ed) => ed.data.conditionGroup?.conditions.length)!;
      const group = edge.data.conditionGroup!;
      const inner = structuredClone(group.conditions.find((c) => !("logic" in c))!);
      inner.operator = "isMaybe";
      group.conditions.push({ logic: "AND", conditions: [inner] });
      return e;
    },
  },
  {
    label: "a character colour that isn't #rrggbb",
    make: () => {
      const e = baseWith("a character", (x) => (x.characters as Json[]).length > 0);
      (e.characters as Json[])[0].color = "red";
      return e;
    },
  },
  {
    label: "an edge with no target",
    make: () => {
      const e = baseWith("an edge", (x) => edgesOf(x).length > 0);
      delete (edgesOf(e)[0] as unknown as Json).target;
      return e;
    },
  },
];

console.log(`\nBroken exports (${brokenCases.length}), must be rejected`);
if (current) {
  for (const { label, make } of brokenCases) {
    let data: Json;
    try {
      data = make();
    } catch (err) {
      fail(label, [(err as Error).message]);
      continue;
    }
    if (current(data)) fail(label, ["the schema accepted it"]);
    else pass(label);
  }
} else {
  fail(`skipped: ${noSchema(CURRENT_VERSION)}`);
}

/* ── Result ───────────────────────────────────────────────── */

if (failures > 0) {
  console.log(`\n${failures} check${failures === 1 ? "" : "s"} failed.`);
  process.exit(1);
}
console.log("\nAll schema checks passed.");
