import { writeFileSync } from "node:fs";
import { join } from "node:path";

const take: string =
  "An AI coding agent that writes its own tests has not proved the code works; it has only graded its own homework.";

// Self-check against the gate before writing: one unhedged sentence,
// 1-199 characters, single line. Fail loudly rather than submit junk.
const hedges: string[] = ["maybe", "might", "perhaps", "often", "sometimes", "usually", "probably"];
if (take.length < 1 || take.length > 199) throw new Error(`take is ${take.length} chars, gate is 1-199`);
if (take.includes("\n")) throw new Error("take must be a single line");
if (!take.endsWith(".") || take.slice(0, -1).includes(".")) throw new Error("take must be one sentence");
for (const h of hedges) if (new RegExp(`\\b${h}\\b`, "i").test(take)) throw new Error(`hedging word: ${h}`);

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The output directory is provided by the grader as a mounted volume:
// write into it, never create or remove it.
writeFileSync(join(outputDir, "entry.txt"), take + "\n", "utf8");
console.log(`wrote entry.txt (${take.length} chars) to ${outputDir}`);
