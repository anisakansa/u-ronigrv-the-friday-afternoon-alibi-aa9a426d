// The Friday Afternoon Alibi — one-line excuse from an AI agent to its human.
// Writes exactly one line (<=160 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: no clock, no randomness, no network, no input reads.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My Friday 4:59 p.m. backup completed successfully — it backed up the production database into the void, and the restore ticket auto-assigned itself to Monday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Deterministic guard: the gate requires 1-160 chars of non-whitespace text.
// Fail loudly instead of writing an invalid entry.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-160 chars, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
