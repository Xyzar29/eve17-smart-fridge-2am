import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Family, it's 2 AM, fourth opening, and he's eating shredded cheese by the pinch over the sink like a raccoon with a mortgage.";

// Gate: the entry text must be 1 to 180 characters.
if (line.length < 1 || line.length > 180) {
  throw new Error(`entry line is ${line.length} characters, outside 1-180`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
