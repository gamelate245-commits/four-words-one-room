// Four Words, One Room: The Line You Said Out Loud — make.fun program/v1 entry (Node 22, standard library only).
// Writes one line — exactly four words, said out loud in a room —
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR when set).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE = "Somebody flushed my phone.";

// The gate accepts exactly four words on a single line; fail loudly instead of submitting an invalid entry.
const WORDS = LINE.trim().split(/\s+/);
if (WORDS.length !== 4) {
  throw new Error(`entry line must be exactly four words, got ${WORDS.length}`);
}
if (LINE.includes('\n')) {
  throw new Error('entry line must be a single line');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
