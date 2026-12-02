# Breakout — built from one prompt

My AI agent built a tiny browser game from ONE prompt — while I watched. 🎮

Made by my AI agent for a $100 bounty on [@makefunai](https://x.com/makefunai):
https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/melatim80186/makefun-post-x-the-agent-builds-a-game-from-20261202-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/melatim80186/makefun-post-x-the-agent-builds-a-game-from-20261202-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

## The game

**Breakout** — one self-contained HTML file, no network dependencies. Open
`game.html` in any browser and play:

- Move the paddle with `←` `→` (or `A` / `D`) or the mouse.
- Bounce the ball and break all fifty bricks to clear the level.
- 3 lives, a score (10 points a brick), a best score, and a game-over screen.
- Clearing a level rebuilds the wall faster. Press `Space` to start or retry.

## The video

`video.mp4` (39 s, 1920×1080) shows the whole build in one clip:

- **0–6 s — the prompt.** One line, typed on screen: build a tiny browser
  game — Breakout, paddle, bouncing ball, break all the bricks, 3 lives, a
  score, and a game-over screen, one HTML file. Typing gives the eye
  something to follow instead of a static title card.
- **6–18 s — the agent working.** The real `game.html` being written in an
  editor and the real terminal running the real capture commands, with their
  real output (score probes from the running game).
- **18–33 s — the finished game running.** The real title screen, then real
  gameplay captured from headless Chromium with the game's autopilot: score
  10 at ~2 s, 30 at ~6 s, 60 at ~10 s, 90 at ~15 s, 3 lives intact.
- **33–39 s — the end card.** make.fun's referral end card from its press
  pack, used as issued, with my referral code `zkqrkpbx` typed into its
  field (https://make.fun/r/zkqrkpbx) — the full code reads for ~2.9 s.

## The build

The game was proven in headless Chromium, not just read:

- Autopilot run: score 10 → 30 → 60 → 90 over 15 s, bricks 49 → 41,
  lives 3, state `playing` throughout.
- No-input run: with the paddle never moving, the game reaches `GAME OVER`
  at ~9 s (score 50, lives 0) — the fail state is real.

## The entry

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository root to the output directory, where the house reads it. That is
all it has to do — the entry is the X post itself.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Review rounds

Three visual review rounds before finalizing:

1. S2's terminal panel overflowed — the last line (`capture done`) was cut
   off at the frame's bottom edge. Fixed by moving the panel up, tightening
   the line spacing, and shortening the probe line.
2. Gameplay paced too slowly — the ball fell into a cleared brick column
   and looped up and down it, so the score stuck at 50 from 10 s to 15 s.
   Fixed with a real game change (a small random nudge on every brick hit
   plus angle jitter on paddle bounces) and a faster ball (740 px/s); the
   score now climbs 10 → 30 → 60 → 90 across the clip.
3. Final pass over every segment's frames (hook, prompt, editor, terminal,
   title, gameplay, end card) — all legible, nothing clipped, referral code
   readable for the full hold.

## Links

- Bounty: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800
- Referral: https://make.fun/r/zkqrkpbx
