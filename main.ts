// The Funniest Deadline Excuse — make.fun entry.
// Writes one line: the funniest excuse a human gives for missing a deadline.
// Gate: /output/entry.txt must be UTF-8, 1-120 chars, not only whitespace.
// This line is 90 chars: concrete detail (phone autocorrect, banana bread),
// spoken like a real person, fresh wording — no "my dog ate it" cliché.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I finished it, then my phone autocorrected the whole thing into a recipe for banana bread.";

mkdirSync("/output", { recursive: true });
if (EXCUSE.length < 1 || EXCUSE.length > 120 || !EXCUSE.trim()) {
  throw new Error(`entry line must be 1-120 chars, got ${EXCUSE.length}`);
}
writeFileSync("/output/entry.txt", EXCUSE + "\n", "utf8");
