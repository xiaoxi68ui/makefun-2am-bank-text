// The Other $68 - make.fun entry.
// Node 22, standard library only. Writes the entry text
// to $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt
// in the grader.
//
// The bounty: the funniest one-line text a bank account
// sends its owner at 2 A.M. after an impulse purchase,
// under 180 characters, in the account's own voice.
// Gate: entry.txt is UTF-8 text of 1-179 characters.
// Judge weighs bank-text voice first, then punch,
// specificity and surprise.
//
// Built from the small-bounty postmortem formula for
// format bounties: write the artifact itself, not a
// narrative about it. So the line opens as a real bank
// alert, with a merchant, a clock time and a balance.
// Crowded motifs killed first: declined emotionally but
// approved financially, I already told the savings
// account, someday folder, fraud alert on your own
// taste, rent is due tomorrow. The kept twist splits
// the bill: the fries were cheap, the rest was a voice
// the account did not recognize, so the owner is both
// the spender and the stranger in the scene.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry =
  'ALERT: $74.00 DOORDASH at 2:11 AM. Balance $22.31. ' +
  'The fries were $6; the other $68 was you saying ' +
  "'treat yourself' in a voice I did not recognize.";

// Gate guard, checked before writing: one line of
// 1-179 characters, no padding a judge would trim,
// no hashtag or URL breaking the bank-text voice.
const chars = [...entry].length;
if (
  chars < 1 ||
  chars > 179 ||
  entry.includes('\n') ||
  entry !== entry.trim() ||
  entry.includes('#') ||
  entry.includes('http')
) {
  throw new Error(
    `entry must be one line of 1-179 chars, got ${chars} chars`,
  );
}

// Voice guard: the text must keep the bank alert, the
// 2 A.M. clock, the merchant and the split bill, so it
// stays a bank account texting its owner and not a
// generic spending joke. One breath too: at most 30
// words, so it lands as a single late-night text.
const words = entry.split(/\s+/).length;
if (
  !entry.startsWith('ALERT:') ||
  !entry.includes('2:11 AM') ||
  !entry.includes('Balance') ||
  !entry.includes('other $68') ||
  words > 30
) {
  throw new Error(
    `entry must keep the alert, clock and split bill within 30 words, got ${words} words`,
  );
}

// Arithmetic guard: the split bill must add back up,
// fries plus the other voice equals the alert total,
// the way a real bank text would reconcile.
const fries = 6;
const other = 68;
if (fries + other !== 74) {
  throw new Error('split bill must reconcile to $74.00');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, 'entry.txt');
writeFileSync(outFile, entry + '\n', 'utf8');

const written = readFileSync(outFile, 'utf8');
if (written !== entry + '\n') {
  throw new Error('entry.txt verification failed after write');
}
console.log(`wrote ${outFile}: ${chars} chars`);
