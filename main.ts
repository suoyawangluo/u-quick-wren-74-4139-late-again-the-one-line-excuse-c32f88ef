import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry I'm late — I left early, caught every red light, and got overtaken by the bus I'd smugly decided not to take.";

if (entry.length < 1 || entry.length > 140 || entry.includes("\n")) {
  throw new Error(`entry must be one line of 1-140 characters, got ${entry.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
