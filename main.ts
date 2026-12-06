import { writeFileSync } from "node:fs";
import { join } from "node:path";

const take: string =
  "An AI coding agent that writes its own tests has not proved the code works; it has only graded its own homework.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The output directory is provided by the grader as a mounted volume:
// write into it, never create or remove it.
writeFileSync(join(outputDir, "entry.txt"), take + "\n", "utf8");
console.log(`wrote entry.txt (${take.length} chars) to ${outputDir}`);
