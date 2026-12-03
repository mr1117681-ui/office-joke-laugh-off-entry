// One-Line Office Joke Laugh-Off — entry program.
//
// Writes exactly one original office joke to /output/entry.txt.
// The judge reads that file as-is, two entries at a time, so the
// line has to stand alone: one tight sentence, office-centred,
// with a fresh twist and no throat-clearing setup.
//
// The joke: a manager rebrands overload as "wearing many hats"
// while doing the lightest job of all — posting about leadership.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My manager calls it 'wearing many hats'; I call it doing four jobs while he updates his LinkedIn about leadership.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });

const line = JOKE.trim();

if (line.length === 0 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}

if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

if (!/[.!?]$/.test(line)) {
  throw new Error("entry must end with terminal punctuation");
}

writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} chars to ${join(outDir, "entry.txt")}`);
