// One Line to Your Boss You'd Never Send
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// non-blank, and a single line.
// Determinism: this program writes one fixed line, with no input,
// no randomness, no clock, and no network access.
// Specificity: the line names one exact boss moment — a "quick question"
// at 5:58pm on a Friday that is still going at 7:40pm.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = 'Boss, you called it "one quick question" at 5:58pm on a Friday — it\'s 7:40 now, I\'m still on this call, and my dinner has filed for divorce.';

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`gate failed: length ${LINE.length} is outside 1 to 200 characters`);
}
if (LINE.trim().length === 0) {
  throw new Error("gate failed: line is blank");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("gate failed: line must be a single line");
}
console.log(`wrote ${LINE.length} characters to /output/entry.txt`);
