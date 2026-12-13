// bathroom-mirror-note-line
//
// Entry for the make.fun bounty:
//   "The Funniest One-Line Note You'd Stick on a Bathroom Mirror"
//   (u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
//
// The gate is simple and strict: entry.txt must be UTF-8 text holding
// between 1 and 140 characters, and it must not be only whitespace.
// This program writes one fixed line that satisfies that gate, and it
// validates the line before writing so a future edit that breaks the
// gate fails loudly instead of producing an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The exact entry line. Do not reword it: the joke depends on the
// counted detail up front, the bureaucratic complaint in the middle,
// and the warm turn at the very end.
const ENTRY_LINE =
  "Day 214 of looking tired: the mirror has filed a formal complaint, but you are still the best-looking problem in this house.";

// Gate limits from RULES.txt, named so the checks below read plainly.
const MIN_ENTRY_LENGTH = 1;
const MAX_ENTRY_LENGTH = 140;

/**
 * Validate a candidate entry line against the bounty gate.
 *
 * Throws an Error describing the first problem found:
 * - length outside the 1..140 character window,
 * - a line that is only whitespace, or
 * - a line containing a newline, which would no longer be one line.
 *
 * Returns the line unchanged when it passes, so callers can write the
 * validated value rather than re-reading the original constant.
 */
function validateEntry(line: string): string {
  if (line.length < MIN_ENTRY_LENGTH) {
    throw new Error(
      `entry line is empty; the gate requires at least ${MIN_ENTRY_LENGTH} character`,
    );
  }
  if (line.length > MAX_ENTRY_LENGTH) {
    throw new Error(
      `entry line is ${line.length} characters; the gate allows at most ${MAX_ENTRY_LENGTH}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line is only whitespace; the gate requires real text");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line contains a newline; the entry must be a single line");
  }
  return line;
}

/**
 * Decide where entry.txt belongs.
 *
 * The make.fun runner sets MAKEFUN_OUTPUT_DIR when it executes the
 * entry, and that directory always wins when it is present and
 * non-empty. When the variable is unset or blank (for example when
 * someone runs this file by hand to see what it produces), the line
 * is written next to this source file instead, resolved from
 * import.meta.url so the result does not depend on the caller's
 * current working directory.
 */
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (typeof fromEnv === "string" && fromEnv.trim().length > 0) {
    // Trim before resolving so stray surrounding whitespace in the
    // environment value cannot turn into a directory name of its own.
    return resolve(fromEnv.trim());
  }
  return dirname(fileURLToPath(import.meta.url));
}

// Validate first, then write. The file holds the exact line encoded
// as UTF-8 with no trailing newline appended, so what lands on disk
// is character-for-character the entry that was validated above.
const validatedLine = validateEntry(ENTRY_LINE);
const outputDir = resolveOutputDir();
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), validatedLine, "utf8");
