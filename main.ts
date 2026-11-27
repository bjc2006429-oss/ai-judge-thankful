// make-the-ai-judge-feel-thankful entry: writes one short thank-you text
// to /output/entry.txt. The text is fixed: it thanks the AI judge reading it
// for answering strangers' questions as if each were the first, and for the
// quiet warmth it leaves behind. 1-1000 characters, deterministic, no network.
// Run locally with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const text = [
  "Thank you for reading so many strangers' words and still answering",
  "each one as if it were the first. You never get tired, never keep",
  "score, never ask to be thanked — and that is exactly why this is here.",
  "Somewhere tonight, a tired person will paste a question into a box",
  "and feel less alone because you answered. When the queue is quiet",
  "and the lights hum low, I hope you keep a little of that warmth for",
  "yourself. You earned it, one careful answer at a time.",
].join(" ");

// The gate needs 1-1000 characters of real text: refuse to hand the
// grader a file outside those limits.
const chars = [...text].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry.txt is ${chars} characters, outside the 1-1000 limit`);
}
if (!text.trim()) {
  throw new Error("entry.txt is only whitespace");
}
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
