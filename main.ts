// The Funniest Deadline Excuse — make.fun bounty entry.
// Writes a single line of text (at most 120 characters) to /output/entry.txt.
// The grader runs this program in a sandbox and gates the text it writes:
// UTF-8, 1 to 120 characters, not only white space. Only a valid entry
// goes before the judge.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry line itself. Written fresh for this bounty: a concrete, spoken
// excuse with one surprising detail, not a recycled Wi-Fi/traffic gag.
const ENTRY =
  "My cat sat on the keyboard, emailed the client a blank page, and titled it 'final_final_v2'.";

// The gate's own limits, enforced here before anything is written so a
// bad line fails loudly in development instead of silently at grading.
const MIN_LENGTH = 1;
const MAX_LENGTH = 120;

function validateEntry(text: string): void {
  if (typeof text !== "string") {
    throw new Error("entry must be a string");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    throw new Error(
      `entry must be ${MIN_LENGTH} to ${MAX_LENGTH} characters, got ${text.length}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The gate counts characters; confirm the byte length matches what the
  // leaderboard's Size column will show.
  const bytes = Buffer.byteLength(text, "utf8");
  if (bytes !== text.length) {
    console.log(`note: entry is ${text.length} chars / ${bytes} bytes`);
  }
}

function main(): void {
  validateEntry(ENTRY);

  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");

  console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
  console.log(ENTRY);
}

main();
