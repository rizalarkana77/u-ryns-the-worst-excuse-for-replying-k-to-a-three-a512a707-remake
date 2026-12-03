// Entry generator for "The Worst Excuse for Replying k to a Three-Paragraph Message" (REMAKE)
// make.fun competition: u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707
// Gate: /output/entry.txt UTF-8 1-280 characters, not only whitespace, single line.
// The excuse: read at 3 a.m. with one eye open; k as the other eye blinking in Morse code.
// Joke mechanism: the setup is a painfully specific half-asleep scene (3 a.m., one eye open),
// and the punchline reframes the dismissive "k" as involuntary Morse-code blinking — the
// replier was not cold, just barely conscious. Specific + vivid + twist, per the judge brief.
// Deterministic: same output bytes on every run (verified by repeated sha256).

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "I read your three paragraphs at 3 a.m. with one eye open, and k was just my other eye blinking in Morse code.";

function gateChecks(text: string): void {
  const chars = [...text];
  // Check 1: length 1-280 characters
  if (chars.length < 1 || chars.length > 280) {
    throw new Error(`Gate FAIL: length ${chars.length} outside 1-280`);
  }
  // Check 2: ASCII bytes equal chars (all chars single-byte)
  const bytes = Buffer.from(text, "utf8");
  if (bytes.length !== chars.length) {
    throw new Error("Gate FAIL: non-ASCII content (bytes != chars)");
  }
  // Check 3: single line (no newline or carriage return)
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Gate FAIL: must be single line");
  }
  // Check 4: not only whitespace
  if (text.trim().length === 0) {
    throw new Error("Gate FAIL: only whitespace");
  }
  // Check 5: no leading/trailing whitespace
  if (text !== text.trim()) {
    throw new Error("Gate FAIL: leading/trailing whitespace");
  }
  // Check 6: on-subject (mentions the k reply and the three paragraphs)
  if (!/\bk\b/.test(text) || !/three paragraphs/.test(text)) {
    throw new Error("Gate FAIL: off-subject (needs k + three paragraphs)");
  }
  // Check 7: ends with a period (punchline lands, then stops)
  if (!text.endsWith(".")) {
    throw new Error("Gate FAIL: must end with a period");
  }
  // Check 8: no cliche filler (generic excuse-making loses to specific excuses)
  if (/sorry|busy|forgot|didn'?t see|phone died/i.test(text)) {
    throw new Error("Gate FAIL: cliche excuse");
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  gateChecks(ENTRY);
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Check 9: byte read-back, last byte is not newline
  const readBack = readFileSync(outPath);
  if (readBack.length === 0) throw new Error("Gate FAIL: empty file");
  const lastByte = readBack[readBack.length - 1];
  if (lastByte === 0x0a || lastByte === 0x0d) {
    throw new Error("Gate FAIL: trailing newline in file");
  }
  const decoded = readBack.toString("utf8");
  if (decoded !== ENTRY) throw new Error("Gate FAIL: read-back mismatch");
  console.log(`OK: wrote ${[...ENTRY].length} chars to ${outPath}`);
}

main();
