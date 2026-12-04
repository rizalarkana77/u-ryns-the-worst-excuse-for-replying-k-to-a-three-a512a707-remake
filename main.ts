// The Worst Excuse for Replying "k" to a Three-Paragraph Message
// ==============================================================
//
// A one-line entry generator for the make.fun competition
// "u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707".
//
// The joke, dissected:
//
//   1. SETUP — The narrator actually read all three paragraphs.
//      It was 3 a.m. and they were down to one functioning eye,
//      but they did the reading. Effort was made. Credit is due.
//
//   2. TWIST — The infamous one-letter reply "k" was never a
//      deliberate act of dismissal. It was the OTHER eye —
//      the exhausted one — blinking on its own schedule.
//
//   3. PUNCHLINE — That involuntary blink, interpreted as
//      Morse code, happens to spell "k" (dash-dot-dash). The
//      sender is not rude; their face is simply broadcasting.
//
// So the excuse reframes rudeness as a hardware malfunction:
// the message was received, the reply was anatomical.
//
// This program writes that single line to entry.txt inside the
// directory named by MAKEFUN_OUTPUT_DIR (falling back to
// /output), then verifies the written bytes match the expected
// bytes exactly, and prints the sha256 of the result so the
// output is fully reproducible run after run.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself. One line, plain ASCII, ends with a period.
// Length check: it must stay inside the 40-120 character window
// so it reads as a complete excuse, not a fragment.
const ENTRY =
  "I read your three paragraphs at 3 a.m. with one eye open, and k was just my other eye blinking in Morse code.";

// Where the grader (and any local run) expects the output.
// MAKEFUN_OUTPUT_DIR wins; otherwise fall back to /output,
// which is the mount point used by the competition sandbox.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

// Validation rules, checked one by one so a failure message
// names exactly which rule broke instead of a bare "invalid".
function validateEntry(text: string): void {
  // Rule 1: exactly one line — no newline or carriage return
  // anywhere inside the text.
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line without newlines");
  }

  // Rule 2: length window. Too short reads as a shrug, too
  // long stops being a one-liner excuse.
  if (text.length < 40 || text.length > 120) {
    throw new Error(`entry length ${text.length} outside 40-120 window`);
  }

  // Rule 3: printable ASCII only (codes 32 through 126), so
  // the byte length always equals the character length.
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    if (code < 32 || code > 126) {
      throw new Error(`non-ASCII character found: ${JSON.stringify(ch)}`);
    }
  }

  // Rule 4: the excuse must land as a finished sentence.
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a period");
  }

  // Rule 5: no leading or trailing whitespace — the file must
  // contain the sentence and nothing else.
  if (text !== text.trim()) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

// Byte-level verification: re-read the file from disk and
// compare it against the expected buffer byte by byte, so a
// stray trailing newline or encoding surprise cannot slip by.
function verifyBytes(path: string, expected: Buffer): void {
  const actual = readFileSync(path);

  if (actual.length !== expected.length) {
    throw new Error(
      `byte length mismatch: wrote ${expected.length}, read ${actual.length}`,
    );
  }

  for (let i = 0; i < expected.length; i++) {
    if (actual[i] !== expected[i]) {
      throw new Error(
        `byte mismatch at offset ${i}: expected ${expected[i]}, got ${actual[i]}`,
      );
    }
  }

  // The last byte must be the period (0x2e), never a newline.
  const last = actual[actual.length - 1];
  if (last !== 0x2e) {
    throw new Error(`last byte is 0x${last.toString(16)}, expected 0x2e (.)`);
  }
}

function main(): void {
  validateEntry(ENTRY);

  // Encode once; ASCII validation above guarantees this is
  // a clean one-byte-per-character encoding.
  const expected = Buffer.from(ENTRY, "utf8");

  // Make sure the output directory exists before writing.
  mkdirSync(OUTPUT_DIR, { recursive: true });

  // Write the raw bytes — deliberately no trailing newline.
  writeFileSync(OUTPUT_PATH, expected);

  // Prove what landed on disk is exactly what we intended.
  verifyBytes(OUTPUT_PATH, expected);

  const sha256 = createHash("sha256").update(expected).digest("hex");

  console.log(`entry written: ${OUTPUT_PATH}`);
  console.log(`characters: ${ENTRY.length}, bytes: ${expected.length}`);
  console.log(`sha256: ${sha256}`);
  console.log("byte-level verification: OK");
}

main();
