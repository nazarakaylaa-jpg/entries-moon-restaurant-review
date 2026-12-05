// One-Sentence Moon Restaurant Review — entry writer.
// Writes exactly one sentence (a restaurant review of the Moon, written
// as if the diner has just eaten there) to /output/entry.txt, with no
// trailing newline and no extra text.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Three stars: the dining room hangs over the Sea of Tranquility, Earth rising past the window, but the soup arrived cold, the waiter drifted off mid-order, and the bill charged me for the air I breathed — come for the view, skip the food.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters, ${ENTRY.split(/\s+/).length} words.`);
