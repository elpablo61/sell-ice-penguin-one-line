import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Tuesday, 4:15, Lars sold a penguin named Bo a cube of ice as a dance floor. Bo slid once, bowed, and asked for the receipt.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${join(outDir, "entry.txt")}`);
