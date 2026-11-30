import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// Join sentences with exactly one space to preserve the contest text.
const text = [
  "That green fuzz on the cheese is just my new insulation experiment, so slice around it and serve the middle to guests you like slightly less.",
  "If anyone asks, say 'aged.'",
  "Aged things are expensive.",
].join(" ");

const characterCount = Array.from(text).length;
if (characterCount < 1 || characterCount > 280) {
  throw new Error("Entry must contain 1–280 Unicode code points.");
}
if (/[\r\n\u2028\u2029]/u.test(text)) {
  throw new Error("Entry must contain no line breaks.");
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be whitespace-only.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), text + "\n", "utf8");
