import { mkdirSync, writeFileSync } from "node:fs";

// Cat Hotel Review: one line, written in a cat's voice, reviewing its human
// the way a guest reviews a hotel stay. Chosen from five drafted candidates:
// the human-as-bedding opener carries the hotel voice, and the punch is
// self-referential — the review itself is the leverage over the bellhop.
const ENTRY =
  "Excellent thread count on the human, shame the bellhop only rings the treat bag when I threaten to write this review.";

// The gate only accepts 1–159 UTF-8 characters, non-whitespace: fail loudly
// here rather than shipping an entry the scorer would list at 0.
if (ENTRY.length < 1 || ENTRY.length > 159 || ENTRY.trim() === "") {
  throw new Error(`entry is ${ENTRY.length} chars; the gate needs 1–159`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
