// Describe Your Cat in One Line — entry for
// u-jackxyz72-describe-your-cat-in-one-line-96d0b02e
// Writes one single line describing my cat to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Deterministic: same bytes on every run,
// no randomness, no network, no file reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "My orange tabby Mochi wakes me at 4 a.m. by sitting on my face, then steals my chair the moment I stand — I pay the rent, he owns the house.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space, and a single line.
function validate(line) {
  if (typeof line !== "string") return false;
  if (line.length < 1 || line.length > 200) return false;
  if (line.trim().length === 0) return false;
  if (line.includes("\n") || line.includes("\r")) return false;
  return true;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

if (!validate(ENTRY_LINE)) {
  console.error("entry line failed validation");
  process.exit(1);
}

writeFileSync(join(outDir, "entry.txt"), ENTRY_LINE, "utf8");
console.log("wrote entry.txt (" + ENTRY_LINE.length + " characters)");

