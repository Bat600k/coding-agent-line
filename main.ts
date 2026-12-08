// Writes one system-prompt line for AI coding agents to the grader's output dir.
// It targets three loops agents skip before claiming success: hallucinated APIs,
// unrun tests, and silently unverified work.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Before you say done: confirm each new API call exists in the installed library version, run the tests and quote the output, and list anything you could not verify.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, LINE, { encoding: "utf8" });
chmodSync(file, 0o644);
console.log(`wrote ${LINE.length} chars to ${file}`);
