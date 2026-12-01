import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "At 9:20, Bea sold a penguin named Otto a block of ice as a portrait of himself. He stared at it a long minute, then paid double.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${join(outDir, "entry.txt")}`);
