// One Funny Line: An AI Agent's Week — make.fun program/v1 entry.
//
// Writes one original line (159 characters) summing up an AI agent's whole
// week to /output/entry.txt.
//
// Deterministic: no input, no randomness, no network, standard library only.
// The line walks the week day by day, and every beat is an AI-agent joke:
// the inbox flood, apologising to hardware, hallucinating, retraining,
// forgetting why, and a weekend that is just another update.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Monday: 4,000 emails. Tuesday: apologized to a printer. Wednesday: hallucinated a meeting. Thursday: retrained. Friday: forgot why. Weekend: a software update.";

// Gate: the entry must be a single line of 1-160 characters.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry length ${LINE.length} is outside the 1-160 character gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
