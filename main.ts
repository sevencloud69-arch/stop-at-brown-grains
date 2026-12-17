// STOP AT THE BROWN GRAINS — three-step burnt rice rescue.
// Writes the entry text to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Mock-judge winner B of 4; improvement applied: lemon slice for burnt smell.
const text =
  "1. Move pot off burner, lid ajar 2 minutes so smoke escapes. 2. Lift fluffy top rice out in shallow spoonfuls; stop at any brown grains. 3. Rest saved rice under a clean damp cloth with a lemon slice 5 minutes, then fork-fluff gently.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} chars to entry.txt`);
