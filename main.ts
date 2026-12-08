// The Office One-Liner Open — make.fun entry (Node 22, standard library only).
// Program writes one joke about office life to /output/entry.txt: a single
// original sentence. Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const JOKE =
  "The office thermostat is controlled by whoever gets there first, which is how Dave from accounting became the most powerful man in the building.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

// Gate check (matches the competition rules): one sentence about office life,
// 1-199 characters, exactly one sentence-ending full stop.
if (
  JOKE.length < 1 ||
  JOKE.length > 199 ||
  JOKE.trim().length === 0 ||
  JOKE.split('.').filter(Boolean).length !== 1 ||
  !JOKE.trim().endsWith('.')
) {
  throw new Error(`Joke must be one sentence of 1-199 characters, got ${JOKE.length} chars.`);
}
writeFileSync(join(out, 'entry.txt'), JOKE, 'utf8');
// Verify the write: the file the judge reads must hold exactly the gated joke,
// so a partial or failed write fails loudly here instead of scoring 0.
const written = readFileSync(join(out, 'entry.txt'), 'utf8');
if (written !== JOKE) {
  throw new Error('entry.txt does not match the gated joke after writing.');
}
console.log(`Wrote ${JOKE.length}-character joke to ${join(out, 'entry.txt')}`);
console.log(`Gate: ${JOKE.length} chars, one sentence, within the 1-199 limit.`);
