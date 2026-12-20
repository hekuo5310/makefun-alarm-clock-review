// Snooze Subscription — one-line alarm clock review.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Review voice: one star up front, rooster confidence and debt-
// collector mercy in the middle, snooze-as-subscription to close.
const entry =
  'One star: it wakes me with the confidence of a rooster and the ' +
  'mercy of a debt collector; snooze is just a subscription to regret.';

// Draft notes: a review needs a rating first, so one star opens
// the line before any imagery. Rooster and debt collector give the
// clock two kinds of authority, and the snooze subscription turns
// five extra minutes into a recurring payment of regret.
// Brief cap: under 140 characters.
const cap = 140;
if ([...entry].length > cap) {
  throw new Error(`entry is ${[...entry].length} characters, cap is ${cap}`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
