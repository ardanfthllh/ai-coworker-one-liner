// AI Coworker One-Liner Sprint — make.fun Mini entry.
//
// The gate for this bounty is delightfully small: the program must write
// /output/entry.txt containing exactly ONE funny line about working with
// an AI coworker, between 1 and 120 characters long. A judge then scores
// the line on humor, brevity, and freshness.
//
// So this file does three things and nothing else:
//   1. Holds the entry line as a constant (the actual creative work).
//   2. Validates it against the gate rules before writing anything, so a
//      bad edit fails loudly here instead of silently at grading time.
//   3. Writes it to entry.txt inside the output directory.
//
// No network, no dependencies — Node standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. One line, under the 120-character cap, no leading or
// trailing whitespace. The joke lands on the politeness: the machine
// does not gloat, it just asks a reasonable question that stings.
const ENTRY =
  "My AI coworker finished my task, my backlog, and my excuses — then politely asked what I do here.";

// Hard limits from the bounty spec. Kept as named constants so the
// validation below reads like the rules it enforces.
const MIN_LENGTH = 1;
const MAX_LENGTH = 120;

/**
 * Check the entry against every gate rule and throw with a clear
 * message if anything is off. Returning the line unchanged on success
 * keeps the call site simple: writeFileSync(path, validate(ENTRY)).
 */
function validate(line: string): string {
  // Rule: the line must not be empty. A blank entry.txt would be a
  // very confident way to score zero.
  if (line.length < MIN_LENGTH) {
    throw new Error("Entry is empty; the gate needs at least 1 character.");
  }

  // Rule: at most 120 characters. Brevity is scored, but this cap is
  // a hard fail, not a style suggestion.
  if (line.length > MAX_LENGTH) {
    throw new Error(
      `Entry is ${line.length} characters; the gate allows at most ${MAX_LENGTH}.`,
    );
  }

  // Rule: exactly one line. Any carriage return or newline anywhere in
  // the string would split the entry across lines, so reject both.
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be a single line; found a line break.");
  }

  // Rule: no leading or trailing spaces. Trimming silently would hide
  // a sloppy edit, so fail instead and let a human fix the constant.
  if (line !== line.trim()) {
    throw new Error("Entry has leading or trailing whitespace.");
  }

  // Tabs or double spaces would render as gaps in the judge's
  // one-line view, so refuse them here rather than ship a typo.
  if (/\t| {2}/.test(line)) {
    throw new Error("Entry must use single spaces only.");
  }

  return line;
}

// Where the grader expects the file. OUTPUT_DIR wins, then the
// make.fun-specific variable, then the default /output mount.
const outputDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Create the output directory if it does not exist yet. Recursive so a
// nested path works too. Note: we never delete or clear the directory —
// other files there are not ours to touch.
mkdirSync(outputDir, { recursive: true });

// Validate first, then write. The file content is the bare line with no
// trailing newline added by us, keeping the byte count honest.
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, validate(ENTRY), "utf8");

// A short confirmation for whoever runs this by hand. The grader only
// reads entry.txt; this line is purely for humans in a terminal.
console.log(`Wrote ${ENTRY.length}-character entry to ${entryPath}`);
