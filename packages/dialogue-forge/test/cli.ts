import path from "node:path";
import { fileURLToPath } from "node:url";
import { runCases } from "./run-cases.ts";

const here = path.dirname(fileURLToPath(import.meta.url));
const dir = path.resolve(process.argv[2] ?? path.join(here, "..", "..", "..", "runtime-spec", "cases"));
const results = runCases(dir);
const failed = results.filter((r) => !r.ok);
for (const r of failed) console.log(`✗ ${r.file}: ${r.name}\n    ${r.detail}`);
console.log(`${results.length - failed.length} of ${results.length} runtime cases pass`);
process.exit(failed.length ? 1 : 0);
