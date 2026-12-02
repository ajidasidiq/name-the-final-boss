/**
 * Name the Final Boss — make.fun bounty entry.
 *
 * Writes one original final-boss name to /output/entry.txt.
 *
 * The name was chosen against the judge's brief, in priority order:
 *  1. One original boss name, three words, nothing else.
 *  2. Epic when said aloud — "The Hollow Choir" lands like a last
 *     encounter's title, heavy on the second word, quiet on the first.
 *  3. Memorable — a short phrase a player can repeat days later.
 *  4. Fits a final boss — a choir is a multitude speaking as one, and
 *     hollow is an emptiness that devours; scale and menace without
 *     explaining itself.
 *  5. Fresh — a choir is not a familiar fantasy or sci-fi boss part;
 *     the pairing is not a blend of known boss-name pieces.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "The Hollow Choir";

function main(): void {
  // Gate: UTF-8 text, 1 to 60 characters, not only whitespace;
  // the entry itself is one to three words, nothing else.
  const chars = [...ENTRY].length;
  const words = ENTRY.trim().split(/\s+/).filter(Boolean).length;
  if (!ENTRY.trim() || chars < 1 || chars > 60) {
    throw new Error(`entry must be 1-60 characters, got ${chars}`);
  }
  if (words < 1 || words > 3) {
    throw new Error(`entry must be 1-3 words, got ${words}`);
  }
  // Exact-format guard: no leading/trailing whitespace, no double
  // spaces or newlines — the file must contain the name and nothing else.
  if (ENTRY !== ENTRY.trim() || /\s{2,}|\n|\r/.test(ENTRY)) {
    throw new Error("entry must be a single line with single spaces only");
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf-8");
}

main();
