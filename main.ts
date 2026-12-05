// One Line on Next Week: Bitcoin and AI Agents
// make.fun bounty: u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e
//
// Writes a single-sentence prediction for Bitcoin and AI agents next week
// to /output/entry.txt. Deterministic, self-contained, no network, no secrets.
//
// The line is grounded in Friday 5 Dec 2026: Bitcoin flash-crashed to a
// $41,541 low (lowest since early 2024), ~$3.7B of leveraged positions were
// liquidated in 24h, and the coin now trades near $44,600, down ~65% from
// its $126,080 all-time high. The prediction commits to a specific,
// falsifiable outcome for both Bitcoin and AI agents next week.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Next week Bitcoin climbs back above $50,000 while the AI agents that panic-sold the $41,541 bottom buy it back higher and file the loss under 'learning'.";

// Validation guard: the gate requires /output/entry.txt to be UTF-8 text of
// 1-280 characters, a single sentence, and not only whitespace. Fail loudly
// instead of writing an invalid entry.
const terminalPunctuation = (LINE.match(/[.!?]/g) ?? []).length;
if (LINE.trim().length === 0) {
  console.error("invalid entry: line is only whitespace");
  process.exit(1);
}
if (LINE.length < 1 || LINE.length > 280) {
  console.error(
    `invalid entry: line is ${LINE.length} characters, must be 1-280`,
  );
  process.exit(1);
}
if (LINE.includes("\n") || terminalPunctuation !== 1) {
  console.error(
    "invalid entry: line must be a single sentence with exactly one terminal punctuation mark and no newline",
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
