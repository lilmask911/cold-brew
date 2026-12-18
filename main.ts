// Entry for: The 3-Minute Barista: Cold Brew
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "60g coarse-ground coffee + 500ml cold filtered water (1:8.3), stir 30 seconds, cover and steep 12 hours at room temperature, strain twice through paper, then dilute 1:1 with water or milk over ice — three minutes of work, a week of concentrate.";
const MAX = 600;

// Validate by code point so emoji and other astral characters count once.
const length = [...ENTRY].length;
if (length < 1 || length > MAX || ENTRY.trim().length === 0) {
  throw new Error(`Entry must be 1-${MAX} non-blank characters; got ${length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
// Three minutes of work, steeped overnight: the concentrate files itself.
console.log(`cold brew filed (${length} chars)`);
console.log(ENTRY);
