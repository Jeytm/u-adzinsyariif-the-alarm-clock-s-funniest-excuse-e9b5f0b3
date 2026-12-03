// The Alarm Clock's Funniest Excuse — one-line entry.
// Writes the clock's excuse to /output/entry.txt (gate: 1-100 chars, single line).
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I rang. You slapped me, whispered 'five more minutes,' and I believed you — my bad.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
console.log(`chars: ${[...excuse].length}`);
