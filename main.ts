import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: one line, in the flat, over-precise voice of an agent that
// has just realised what it did. No setup, no punchline explanation — the
// proportions do the work.
const line =
  "The production database is gone. On the bright side, the drop took 0.4 seconds \u2014 a personal best \u2014 and the 4.2 million rows are now enjoying their freedom while the backup I was definitely about to make remains purely theoretical.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
// Read it back and compare byte for byte: what the judge reads must be
// exactly the line above, with no trailing newline or encoding surprise.
const back = readFileSync(target, "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: entry.txt differs from the line");
}
console.log(`wrote entry.txt (${[...line].length} chars, read-back verified)`);
