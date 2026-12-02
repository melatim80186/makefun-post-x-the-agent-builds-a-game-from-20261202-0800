// Entry program for a make.fun video-on-X bounty (Node 22, standard library
// only). It copies POST.json from the repository root to the output directory,
// where the house reads it. That is all it has to do.
//
// The entry itself is the X post: an agent-made video about an AI coding
// agent building a tiny browser game from one prompt, ending with make.fun's
// referral end card carrying the entrant's referral code. The video is posted
// natively on X from a public account, its text carries make.fun (or the
// @makefunai tag) and one of the entrant's play codes, POST.json names the
// post, and the house reads the post's views and interactions from X.
// Nothing this program writes about the post is scored.
//
// Run it outside the grader like this:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
