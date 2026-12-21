// Funniest excuse for sleeping through your alarm: one line, 140 max.
// Revised: believable dream detail, mutterable half asleep.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Sorry — my alarm went off inside my dream, so I snoozed it there and proudly got up on time in the wrong reality.";
if (line.length > 140) throw new Error(`Line is ${line.length} chars, limit is 140.`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
