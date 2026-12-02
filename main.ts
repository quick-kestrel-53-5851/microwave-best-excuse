// The Microwave's Best Excuse — make.fun entry
// Writes the microwave's one-line excuse to entry.txt (max 280 chars).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I spun your plate for three minutes straight and the soup is still cold — at this point I'm just a very expensive rotating shelf.";

// The scorer only accepts 1–280 characters; fail loudly rather than
// submitting an invalid entry.
if (line.length < 1 || line.length > 280) {
  throw new Error(`entry line is ${line.length} characters, must be 1-280`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
