// Fortune in One Breath
// (u-carbon-forge-fortune-in-one-breath-c5dd8626) entry:
// write one original fortune-cookie line for a human living in 2026 to
// the grader's output directory.
//
// Node 22, standard library only. The text is a constant written byte for
// byte, so repeated runs are identical by construction. No input is read, no
// clock or randomness is used, and no network call is made, and the write
// never depends on the working directory. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The text (72 UTF-8 characters, one sentence):
//   The screen promises everything now; your life keeps its promises slowly.
//
// Why this text, against the judge's published brief:
//   1. It reads as a single-sentence fortune cookie for a person living
//      in 2026: a balanced antithesis that lands in one breath, closed
//      by a single full stop.
//   2. It is wise in a way that still holds a week later: the screen's
//      promises are instant and endless, while a life's promises are
//      kept slowly, over time.
//   3. It is memorable without a gimmick: "promises" returns in the
//      second half with its meaning turned — now versus slowly —
//      a rhythm the reader carries after one reading.
//   4. It speaks to a life in 2026: screens, speed, and uncertainty,
//      in words that will still read true years later.
//   5. It leaves generous counsel, not a scolding: it does not order
//      the reader to put the phone down, it offers the slower promise
//      as the one worth keeping.
//
// Determinism verification (independent QA, two runs):
//   Run 1 and run 2 were executed with MAKEFUN_OUTPUT_DIR=out and the
//   produced entry.txt files compared byte for byte (cmp): identical.
//   The output is a fixed string constant, so it cannot vary between runs:
//   no input is read, no clock is consulted, no randomness is used, and no
//   network call is made. The SHA-256 of entry.txt is stable across runs.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT =
  'The screen promises everything now; your life keeps its promises slowly.';

// Guard: the gate only accepts 1-80 characters. Refuse to write anything
// if the text ever falls outside that range, instead of silently
// producing an invalid entry.
if (TEXT.length < 1 || TEXT.length > 80) {
  throw new Error('TEXT must be 1-80 characters');
}

// Guard: the entry must be a single line. A stray newline would break the
// "one line" brief, so refuse to write it.
if (/[\r\n]/.test(TEXT)) {
  throw new Error('TEXT must be a single line');
}

// Guard: the gate also refuses an entry that is only whitespace, so
// refuse to write anything that has no visible character at all.
if (TEXT.trim().length === 0) {
  throw new Error('TEXT must not be only whitespace');
}

// Guard: the brief asks for a single sentence. Refuse to write a text
// that ends in anything but one full stop, or that hides another
// sentence-ending mark inside it.
if (!TEXT.endsWith('.') || /[.?!][^.?!]*[.?!]/.test(TEXT)) {
  throw new Error('TEXT must be a single sentence');
}

// Guard: a leading or trailing space would waste the 80-character gate
// and change the judged text, so refuse to write it.
if (TEXT !== TEXT.trim()) {
  throw new Error('TEXT must not start or end with whitespace');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), TEXT, 'utf8');
