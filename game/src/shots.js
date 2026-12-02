// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules forward from
// a fresh world, steered by an autopilot that finds a real dictionary word on the board and
// harvests it, so the frame is what a short game really looks like and the same seed always
// gives the same frame.
import { GRID, STEP } from './config.js';
import { EVENT_OVER, findWordPath, tileIndex } from './world.js';
import { isWord } from './words.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

const START_SECONDS = 5;
const PLAY_SECONDS = 24;
const END_PLAY_SECONDS = 20;

/** Harvest one word the autopilot found, then let the garden settle for a moment. */
function harvestFound(world) {
  const found = findWordPath(world.state.tiles);
  if (found === null) return false;
  for (const index of found.path) {
    world.select(index % GRID.cols, Math.floor(index / GRID.cols));
  }
  world.submit();
  for (let index = 0; index < 0.6 / STEP; index += 1) world.step(STEP, false);
  return true;
}

/** Spell a word that is NOT in the dictionary, to wilt a petal on purpose (the end scene). */
function wiltOnce(world) {
  const tiles = world.state.tiles;
  // Try triples of touching tiles until one spells a non-word.
  for (let start = 0; start < tiles.length; start += 1) {
    const col = start % GRID.cols;
    const row = Math.floor(start / GRID.cols);
    const neighbours = [];
    for (let dc = -1; dc <= 1; dc += 1) {
      for (let dr = -1; dr <= 1; dr += 1) {
        if (dc === 0 && dr === 0) continue;
        const c = col + dc;
        const r = row + dr;
        if (c >= 0 && c < GRID.cols && r >= 0 && r < GRID.rows) neighbours.push(tileIndex(c, r));
      }
    }
    for (const second of neighbours) {
      const col2 = second % GRID.cols;
      const row2 = Math.floor(second / GRID.cols);
      for (let dc = -1; dc <= 1; dc += 1) {
        for (let dr = -1; dr <= 1; dr += 1) {
          if (dc === 0 && dr === 0) continue;
          const c = col2 + dc;
          const r = row2 + dr;
          if (c < 0 || c >= GRID.cols || r < 0 || r >= GRID.rows) continue;
          const third = tileIndex(c, r);
          if (third === start || third === second) continue;
          const word = tiles[start].letter + tiles[second].letter + tiles[third].letter;
          if (isWord(word.toLowerCase())) continue;
          world.select(col, row);
          world.select(col2, row2);
          world.select(c, r);
          world.submit();
          for (let index = 0; index < 0.6 / STEP; index += 1) world.step(STEP, false);
          return true;
        }
      }
    }
  }
  return false;
}

/**
 * Set `world` to the named scene (start, play or end; any other name is start) and return the
 * screen to draw over it and the best score to show.
 */
export function stageShot(name, world) {
  world.reset();
  if (name !== 'play' && name !== 'end') {
    for (let index = 0; index < START_SECONDS / STEP; index += 1) world.step(STEP, true);
    return { screen: SCREEN_TITLE, best: 0 };
  }
  // Play a real game for a while: harvest word after word, the way a player would.
  const playSeconds = name === 'end' ? END_PLAY_SECONDS : PLAY_SECONDS;
  const playSteps = playSeconds / STEP;
  let over = false;
  for (let index = 0; index < playSteps; index += 1) {
    if (world.state.timeLeft <= 0) {
      over = true;
      break;
    }
    if (index % Math.round(1.2 / STEP) === 0) harvestFound(world);
    if (world.step(STEP, false) & EVENT_OVER) {
      over = true;
      break;
    }
  }
  if (name === 'play') {
    // Leave a word half-spelled on the board, so the frame shows the selection in progress.
    const found = findWordPath(world.state.tiles);
    if (found !== null && found.path.length >= 3) {
      for (let order = 0; order < 3; order += 1) {
        const index = found.path[order];
        world.select(index % GRID.cols, Math.floor(index / GRID.cols));
      }
    }
    return { screen: SCREEN_PLAY, best: world.state.score };
  }
  // End scene: keep playing well, then wilt all three petals to reach game over.
  for (let wilt = 0; wilt < 3; wilt += 1) {
    if (world.state.petals <= 0) break;
    if (!wiltOnce(world)) break;
  }
  over = world.state.petals === 0 || world.state.timeLeft <= 0;
  return { screen: over ? SCREEN_OVER : SCREEN_PLAY, best: world.state.score };
}
