// A sticky note left on the bathroom mirror for whoever shuffles in first.
// Written the night before, by someone who knows exactly how rough
// the morning version of this person looks — and likes them anyway.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const note =
  "You look like the 'before' photo, but coffee's made and your good shirt's on the chair — go be the after, gorgeous.";

// The competition gate is 1-140 characters of real text, so fail loudly
// here rather than quietly shipping a note that gets binned. One line,
// no trailing newline: exactly what would fit on the sticky note.
const maxChars = 140;
if (note.trim().length === 0 || note.length > maxChars || note.includes("\n")) {
  throw new Error(`mirror note is ${note.length} chars, outside 1-${maxChars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? import.meta.dirname;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), note, "utf8");
