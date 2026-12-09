// Your Cat's One-Line Review of Your Life Choices
// Writes one line — the review a cat would write about its human's
// life choices — to /output/entry.txt. Deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Fourteen hours at the laptop, zero minutes opening my tuna. One star. The sunbeam keeps better hours.";

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
