// Texts From Your Future Self — entry program.
// Writes one funny text from the writer's future self to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Draft choice (161 chars, 3 beats, specificity kit: names Gerald + Dave,
// number 16, props sourdough starter / garage door / Ring camera):
// Beat 1 — Gerald the sourdough starter turns 16 (absurd, specific life).
// Beat 2 — Dave finally fixed the garage door (years of waiting, paid off).
// Beat 3 — you still wave at the Ring camera like it waves back. Stop that.
// (closer recontextualises: future you is still the same weirdo.)
// Alternative considered and rejected (170 chars): "...the Ring camera has
// filed a restraining order against your waving. Stop." — the restraining-
// order twist is good, but "Stop." alone is a weaker closer than "Stop that.",
// and the extra "after 9 years" crowds the middle beat. Primary ships.
const ENTRY =
  "Future you: Gerald the sourdough starter turns 16 today, Dave finally fixed the garage door, and you still wave at the Ring camera like it waves back. Stop that.";

// The sealed scorer requires 1–200 UTF-8 characters, not only whitespace.
// Guard here so a bad edit fails loudly instead of shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 200 || !ENTRY.trim()) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
