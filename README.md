[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/badboy0771/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/badboy0771/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# 🌸 Word Bloom — Grow Words, Harvest Points

A complete original word game for the [make.fun "Build a Word Game People Want to Play" bounty](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01): a 6×6 garden of letter tiles. Tap touching letters to spell a word, harvest it, and watch it regrow.

## How to play

- **Mouse: tap tiles** — each next letter must sit beside (including diagonally) the last one
- **Enter / HARVEST button** — harvest the word you spelled (3+ letters)
- **Backspace** — undo the last letter, **Esc** — clear the word, **H** — hint (a word glows), **P** — pause

## The twist: the chain

Every harvested word is replanted — its tiles bloom, fall away, and fresh letters sprout in their place. And if your new word shares a letter with the last word you harvested, your **CHAIN** grows and the points multiply: ×2, ×3, ×4… So the skill is not just finding words, it is finding words that keep the chain alive.

## Rules

- Words must be 3+ letters and in the garden's dictionary (2,000+ common English words).
- Points: letter values (rare letters like J, Q, X, Z are worth more) × a length bonus × the chain multiplier.
- A word that is not a word **wilts**: you lose one of your 3 petals. Lose all 3, or run out of time, and the garden rests.
- **150 seconds** on the clock; every **350 points** you level up and gain **+15s**. Higher levels sprout rarer letters.
- Game over shows your score, words harvested and best word; press Space or click to plant again.

## Why it is fun to keep playing

- **Every board is a fresh puzzle.** A harvested word never just leaves a hole: gravity drops the tiles above it down and new letters sprout from the top, so the garden you are looking at is never the garden you started with. A good harvest opens new words; a careless one buries the letters you needed.
- **The chain makes you think one word ahead.** A 4-letter word that shares a letter with your last harvest is worth twice a 6-letter word that does not. The best players do not hunt the longest word — they hunt the word that keeps the chain alive, then cash in with a long word at ×4.
- **Short, complete rounds.** 150 seconds, three petals, one score to beat. A round fits in a coffee break, and the level-up time bonus means a hot streak can stretch a round far past the clock you started with.
- **No dead boards, ever.** The garden guarantees at least one word is always spelled on it (it replants a word if a harvest ever leaves none), and the H hint lights one up when you are truly stuck — so you are never staring at a board with nothing to do.

## Screenshots

- `screenshots/1-start.jpg` — title screen with the full how-to-play and the twist
- `screenshots/2-play.jpg` — a round in progress: a word half-spelled, CHAIN ×2, Level 2
- `screenshots/3-end.jpg` — game over after the third wilted petal

## Tech

- Plain static files under `game/` — no build step, no network request, no library: a 2D canvas game in ES modules (`config.js`, `random.js`, `words.js`, `world.js`, `input.js`, `render.js`, `shots.js`, `main.js`).
- Seeded garden (`?seed=N`) and deterministic screenshot scenes (`?shot=start|play|end&seed=1`).
- Serve locally with `node serve.ts`, then open http://localhost:8080.
- `main.ts` copies `game/` + `screenshots/` to the output and writes `dossier.json` (run locally with `MAKEFUN_OUTPUT_DIR=out node main.ts`).
