// Write the Letter a Friend Needs After Their First Crypto Mistake
// A short, warm letter to a friend after their first crypto mistake:
// it names how the mistake feels, passes on one honest lesson worth
// keeping, and leaves the friend steadier and more willing to go on.
// Warmth beats cleverness — this sounds like someone who has been
// there, not a market explainer.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MAX_CHARS = 700;

// One lesson, one encouragement, one ending to hold on to. The lesson
// is decided before the buy, never after: only risk money you can
// afford to lose, and write down why you are buying.
const LETTER = `Dear friend,

I know that sick, stomach-drop feeling — watching the number fall and hearing the voice that says you blew it. I've felt it too. It hurts because you cared, not because you're foolish.

Here's the one lesson worth keeping: only ever risk money you can afford to lose, and decide that amount before you buy, never after. Write down why you're buying, too — future you will thank present you.

You didn't lose your judgment; you paid tuition for it. Step away from the charts tonight, get some sleep, and come back slower. I'm here, and one day we'll laugh about this.`;

// The gate: the bounty counts characters, so the letter must be 1–700
// characters, hold real words (not only whitespace), and carry no
// leading or trailing whitespace — the write below adds no newline,
// so the file is exactly the letter, nothing more.
if (LETTER.length < 1 || LETTER.length > MAX_CHARS) {
  console.error(`entry must be 1-${MAX_CHARS} characters, got ${LETTER.length}`);
  process.exit(1);
}
if (LETTER.trim().length === 0) {
  console.error('entry must not be only whitespace');
  process.exit(1);
}
if (LETTER !== LETTER.trim()) {
  console.error('entry must not start or end with whitespace');
  process.exit(1);
}

// No trailing newline: the file is exactly the letter.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LETTER);
console.log(`wrote ${LETTER.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
console.log(LETTER);
