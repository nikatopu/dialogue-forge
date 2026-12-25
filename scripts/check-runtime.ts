/**
 * Checks the runtime spec's shared test cases (runtime-spec/cases).
 *
 *   npm run check:runtime
 *
 * 1. The generated tables (conditions, interpolation, operations) and the demo
 *    fixture match what scripts/build-runtime-cases.ts makes from the editor's
 *    code today, so the cases can't drift from what Preview does.
 * 2. Every case passes on the reference runtime (packages/dialogue-forge).
 *
 * Exits with 1 if anything fails. To refresh the generated files after a
 * deliberate change in the editor: npx tsx scripts/build-runtime-cases.ts
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { buildTables, CASES_DIR, demoFixture, FIXTURES_DIR, serialize } from "./build-runtime-cases";
import { runCases } from "../packages/dialogue-forge/test/run-cases";
import { RUNTIME_CASE_COUNT } from "@/lib/runtimes";

let failures = 0;

function stale(rel: string, file: string, expected: string) {
  const current = existsSync(file) ? readFileSync(file, "utf8") : "";
  if (current !== expected) {
    failures++;
    console.log(`✗ ${rel} is out of date with the editor's code: run npx tsx scripts/build-runtime-cases.ts and review the diff`);
  } else {
    console.log(`✓ ${rel} is up to date`);
  }
}

for (const [file, data] of Object.entries(buildTables())) {
  stale(`runtime-spec/cases/${file}`, path.join(CASES_DIR, file), serialize(data));
}
stale("runtime-spec/fixtures/demo.forge.json", path.join(FIXTURES_DIR, "demo.forge.json"), serialize(demoFixture()));

const results = runCases(CASES_DIR);
const failed = results.filter((r) => !r.ok);
for (const r of failed) console.log(`✗ ${r.file}: ${r.name}\n    ${r.detail}`);
failures += failed.length;
const files = new Set(results.map((r) => r.file)).size;
console.log(`${failed.length ? "✗" : "✓"} ${results.length - failed.length} of ${results.length} cases in ${files} files pass on packages/dialogue-forge`);

if (results.length !== RUNTIME_CASE_COUNT) {
  failures++;
  console.log(`✗ lib/runtimes.ts says ${RUNTIME_CASE_COUNT} cases, but there are ${results.length}: update RUNTIME_CASE_COUNT (the guides and READMEs quote it)`);
}

if (failures) {
  console.log(`\n${failures} problem(s).`);
  process.exit(1);
}
console.log("\nAll runtime checks pass.");
