// Snooze Subscription — entry for u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised: review voice kept, snooze-as-subscription is the closer.
// One line, written once. The length guard keeps the entry inside the
// gate cap; the output directory honours MAKEFUN_OUTPUT_DIR for local runs.
const entry = 'One star: it wakes me with the confidence of a rooster and the mercy of a debt collector; snooze is just a subscription to regret.';
// Brief caps the review at 140 characters.
const cap = 140;
if ([...entry].length > cap) throw new Error(`entry over ${cap} characters`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
