// Fortune in a Pot — a single kind, funny fortune for a houseplant.
// Writes exactly one line (116 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const FORTUNE =
  "This week, someone will finally water you on time — and you will grow so smug, the succulents will file a complaint.";

// Gate self-check: the sealed scorer requires 1–120 UTF-8 characters,
// not only white space, and a single line.
const chars = [...FORTUNE];
if (chars.length < 1 || chars.length > 120) {
  throw new Error(`fortune is ${chars.length} characters, must be 1-120`);
}
if (FORTUNE.trim().length === 0 || FORTUNE.includes("\n")) {
  throw new Error("fortune must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORTUNE, "utf8");
