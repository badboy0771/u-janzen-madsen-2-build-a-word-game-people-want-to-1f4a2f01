// The game's rules and state, with no drawing and no browser in it: the garden of letter tiles,
// spelling a word by tapping touching tiles, harvesting it (tiles bloom, fall away and regrow),
// the chain combo, petals, the clock, levels and score. step() advances one fixed step and
// returns what happened as bit flags, so the caller can react without the world knowing about
// screens or sound. Nothing here allocates after createWorld returns, except the small popup list.
import {
  BLOOM_TIME, CLEAR_BTN, GRID, HARVEST_BTN, LETTER_BAG, LETTER_VALUES,
  LEVEL_SCORE, LEVEL_TIME_BONUS, MIN_WORD, PETALS, POPUP_TIME, RARE_BAG, START_TIME, WILT_TIME,
} from './config.js';
import { WORD_PREFIXES, WORD_SET, isWord } from './words.js';

/** Short dictionary words, cached once: the fallback a wordless garden is replanted with. */
const SHORT_WORDS = [...WORD_SET].filter((word) => word.length <= GRID.cols);

export const EVENT_BLOOM = 1;
export const EVENT_WILT = 2;
export const EVENT_OVER = 4;
export const EVENT_LEVEL = 8;

const DIRS = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];

/** Tile index from column and row. */
export function tileIndex(col, row) {
  return row * GRID.cols + col;
}

/** Column and row of the field point (x, y), or null when outside the garden. */
export function tileAt(x, y) {
  const relX = x - GRID.x;
  const relY = y - GRID.y;
  if (relX < 0 || relY < 0) return null;
  const col = Math.floor(relX / (GRID.cell + GRID.gap));
  const row = Math.floor(relY / (GRID.cell + GRID.gap));
  if (col >= GRID.cols || row >= GRID.rows) return null;
  const inX = relX - col * (GRID.cell + GRID.gap);
  const inY = relY - row * (GRID.cell + GRID.gap);
  if (inX > GRID.cell || inY > GRID.cell) return null;
  return { col, row };
}

/** Which on-canvas button, if any, the field point (x, y) is on. */
export function buttonAt(x, y) {
  if (x >= HARVEST_BTN.x && x < HARVEST_BTN.x + HARVEST_BTN.w && y >= HARVEST_BTN.y && y < HARVEST_BTN.y + HARVEST_BTN.h) return 'harvest';
  if (x >= CLEAR_BTN.x && x < CLEAR_BTN.x + CLEAR_BTN.w && y >= CLEAR_BTN.y && y < CLEAR_BTN.y + CLEAR_BTN.h) return 'clear';
  return null;
}

/** Centre of a tile in field coordinates, for drawing the selection path and popups. */
export function tileCentre(col, row) {
  return {
    x: GRID.x + col * (GRID.cell + GRID.gap) + GRID.cell / 2,
    y: GRID.y + row * (GRID.cell + GRID.gap) + GRID.cell / 2,
  };
}

/**
 * Depth-first search for a dictionary word spelled by touching tiles (each tile once). Returns
 * the longest word's path (array of tile indices), or null when the garden holds no word at all.
 * The caller uses it to guarantee a playable garden and to steer the screenshot autopilot.
 */
export function findWordPath(tiles) {
  let best = null;
  const used = new Array(tiles.length).fill(false);
  const path = [];
  function neighbours(index) {
    const col = index % GRID.cols;
    const row = Math.floor(index / GRID.cols);
    const out = [];
    for (const [dc, dr] of DIRS) {
      const c = col + dc;
      const r = row + dr;
      if (c >= 0 && c < GRID.cols && r >= 0 && r < GRID.rows) out.push(tileIndex(c, r));
    }
    return out;
  }
  function search(word) {
    if (word.length >= MIN_WORD && WORD_SET.has(word)) {
      if (best === null || word.length > best.word.length) best = { word, path: path.slice() };
    }
    if (word.length >= 8) return;
    const last = path[path.length - 1];
    for (const next of neighbours(last)) {
      if (used[next]) continue;
      // Dictionary words are lowercase; tile letters are uppercase.
      const nextWord = word + tiles[next].letter.toLowerCase();
      if (nextWord.length >= MIN_WORD && !WORD_SET.has(nextWord) && !WORD_PREFIXES.has(nextWord)) continue;
      used[next] = true;
      path.push(next);
      search(nextWord);
      path.pop();
      used[next] = false;
    }
  }
  for (let start = 0; start < tiles.length; start += 1) {
    used[start] = true;
    path.push(start);
    search(tiles[start].letter.toLowerCase());
    path.pop();
    used[start] = false;
  }
  return best;
}

export function createWorld(random) {
  // One tile per garden cell: letter, fall offset (pixels above its slot, easing to 0 after a
  // harvest drops the tiles above it), and bloom / wilt animation timers.
  const tiles = [];
  for (let index = 0; index < GRID.cols * GRID.rows; index += 1) {
    tiles.push({ letter: 'A', fall: 0, bloom: 0, wilt: 0 });
  }
  const popups = [];
  const state = {
    tiles,
    selection: [],
    score: 0,
    level: 1,
    petals: PETALS,
    timeLeft: START_TIME,
    elapsed: 0,
    combo: 0,
    lastWord: '',
    wordsHarvested: 0,
    bestWord: '',
    bestWordPoints: 0,
    feedback: '',
    feedbackKind: '',
    feedbackTimer: 0,
    previewPoints: 0,
    hintPath: [],
    hintTimer: 0,
    bloomTimer: 0,
    wiltTimer: 0,
    popups,
  };

  function drawLetter() {
    const bag = state.level >= 3 ? RARE_BAG : LETTER_BAG;
    return bag[Math.floor(random() * bag.length)];
  }

  function fillGarden() {
    for (const tile of tiles) {
      tile.letter = drawLetter();
      tile.fall = 0;
      tile.bloom = 0;
      tile.wilt = 0;
    }
  }

  /** After a harvest or a fresh deal, make sure the garden holds at least one word. */
  function ensureWord() {
    for (let attempt = 0; attempt < 24; attempt += 1) {
      if (findWordPath(tiles) !== null) return;
      // No word anywhere: plant a random dictionary word across the top row.
      const word = SHORT_WORDS[Math.floor(random() * SHORT_WORDS.length)];
      for (let index = 0; index < word.length; index += 1) tiles[index].letter = word[index].toUpperCase();
    }
  }

  function reset() {
    fillGarden();
    ensureWord();
    state.selection = [];
    refreshPreview();
    state.score = 0;
    state.level = 1;
    state.petals = PETALS;
    state.timeLeft = START_TIME;
    state.elapsed = 0;
    state.combo = 0;
    state.lastWord = '';
    state.wordsHarvested = 0;
    state.bestWord = '';
    state.bestWordPoints = 0;
    state.feedback = 'Tap touching letters to spell a word!';
    state.feedbackKind = 'info';
    state.feedbackTimer = 0;
    state.hintPath = [];
    state.hintTimer = 0;
    state.bloomTimer = 0;
    state.wiltTimer = 0;
    state.popups.length = 0;
  }

  /** The word the current selection spells, or '' when nothing is selected. */
  function selectedWord() {
    let word = '';
    for (const index of state.selection) word += tiles[index].letter;
    return word;
  }

  /** Points the current selection would earn if harvested now (0 when it is not a word). */
  function previewPoints() {
    const word = selectedWord();
    if (word.length < MIN_WORD || !isWord(word.toLowerCase())) return 0;
    return scoreWord(word);
  }

  /** Keep the renderer's preview number in step with the selection. */
  function refreshPreview() {
    state.previewPoints = previewPoints();
  }

  /** Points for a word: letter values, a length bonus, then the chain multiplier. */
  function scoreWord(word) {
    let base = 0;
    for (const letter of word) base += LETTER_VALUES[letter] ?? 1;
    const lengthBonus = 1 + 0.25 * (word.length - MIN_WORD);
    const chain = chainFor(word);
    return Math.round(base * lengthBonus) * chain;
  }

  /** The chain multiplier a word would earn: +1 when it shares a letter with the last harvest. */
  function chainFor(word) {
    if (state.lastWord === '') return 1;
    for (const letter of word) {
      if (state.lastWord.includes(letter)) return state.combo + 1;
    }
    return 1;
  }

  function setFeedback(text, kind) {
    state.feedback = text;
    state.feedbackKind = kind;
    state.feedbackTimer = 2.5;
  }

  /**
   * Hint: light up one real word on the board for a couple of seconds. Free, but it clears
   * the moment the player starts spelling, so it never plays the game for them.
   */
  function hint() {
    if (state.hintTimer > 0 || state.bloomTimer > 0 || state.wiltTimer > 0) return false;
    const found = findWordPath(tiles);
    if (found === null) return false;
    state.hintPath = found.path;
    state.hintTimer = 2.5;
    setFeedback('Hint: follow the glowing tiles!', 'info');
    return true;
  }

  /**
   * Tap a tile: append it when it touches the last selected tile, pop it when it is the last
   * selected tile (undo), ignore it otherwise. Returns true when the selection changed.
   */
  function select(col, row) {
    if (state.bloomTimer > 0 || state.wiltTimer > 0) return false;
    if (state.hintPath.length > 0) {
      state.hintPath = [];
      state.hintTimer = 0;
    }
    const index = tileIndex(col, row);
    const last = state.selection[state.selection.length - 1];
    if (last === index) {
      state.selection.pop();
      refreshPreview();
      return true;
    }
    if (state.selection.includes(index)) return false;
    if (state.selection.length > 0) {
      const lastCol = last % GRID.cols;
      const lastRow = Math.floor(last / GRID.cols);
      if (Math.abs(col - lastCol) > 1 || Math.abs(row - lastRow) > 1) return false;
    }
    state.selection.push(index);
    refreshPreview();
    return true;
  }

  function undo() {
    state.selection.pop();
    refreshPreview();
  }

  function clearSelection() {
    state.selection = [];
    refreshPreview();
  }

  /** Drop the tiles above each harvested cell down and sprout fresh letters at the top. */
  function regrow(harvested) {
    const taken = new Set(harvested);
    for (let col = 0; col < GRID.cols; col += 1) {
      // Survivors in this column, bottom to top, with the row each one falls from.
      const survivors = [];
      for (let row = GRID.rows - 1; row >= 0; row -= 1) {
        if (!taken.has(tileIndex(col, row))) survivors.push({ letter: tiles[tileIndex(col, row)].letter, row });
      }
      let write = GRID.rows - 1;
      for (const survivor of survivors) {
        const target = tiles[tileIndex(col, write)];
        target.letter = survivor.letter;
        // A tile that moved down starts that many pixels above its slot and slides into place.
        target.fall = (write - survivor.row) * (GRID.cell + GRID.gap);
        target.bloom = 0;
        target.wilt = 0;
        write -= 1;
      }
      // Fresh letters sprout in from above the garden.
      for (let row = write; row >= 0; row -= 1) {
        const target = tiles[tileIndex(col, row)];
        target.letter = drawLetter();
        target.fall = (row + 1) * (GRID.cell + GRID.gap);
        target.bloom = BLOOM_TIME;
        target.wilt = 0;
      }
    }
    ensureWord();
  }

  /**
   * Harvest the selected word. A real word blooms: points, chain, regrowth. A non-word wilts:
   * one petal lost. Too short to harvest: a nudge, no petal lost.
   */
  function submit() {
    if (state.bloomTimer > 0 || state.wiltTimer > 0) return 0;
    const word = selectedWord();
    if (word.length < MIN_WORD) {
      setFeedback(word.length === 0 ? 'Tap letters to spell a word first!' : `"${word}" is too short — 3 letters or more.`, 'info');
      return 0;
    }
    if (!isWord(word.toLowerCase())) {
      state.petals -= 1;
      state.combo = 0;
      state.wiltTimer = WILT_TIME;
      for (const index of state.selection) tiles[index].wilt = WILT_TIME;
      setFeedback(`WILT! "${word}" is not a word — a petal falls.`, 'bad');
      state.selection = [];
      refreshPreview();
      if (state.petals <= 0) return EVENT_WILT | EVENT_OVER;
      return EVENT_WILT;
    }
    const points = scoreWord(word);
    const chain = chainFor(word);
    state.combo = chain;
    state.score += points;
    state.wordsHarvested += 1;
    if (points > state.bestWordPoints) {
      state.bestWord = word;
      state.bestWordPoints = points;
    }
    state.lastWord = word;
    state.bloomTimer = BLOOM_TIME;
    for (const index of state.selection) tiles[index].bloom = BLOOM_TIME;
    const centre = tileCentre(
      state.selection[Math.floor(state.selection.length / 2)] % GRID.cols,
      Math.floor(state.selection[Math.floor(state.selection.length / 2)] / GRID.cols),
    );
    state.popups.push({ x: centre.x, y: centre.y - 20, text: `+${points}`, color: '#ffd94d', t: POPUP_TIME });
    const harvested = state.selection.slice();
    state.selection = [];
    refreshPreview();
    setFeedback(
      chain > 1 ? `BLOOM! "${word}" +${points} — CHAIN x${chain}!` : `BLOOM! "${word}" +${points}.`,
      'good',
    );
    regrow(harvested);
    const newLevel = 1 + Math.floor(state.score / LEVEL_SCORE);
    if (newLevel > state.level) {
      state.level = newLevel;
      state.timeLeft += LEVEL_TIME_BONUS;
      setFeedback(`LEVEL ${newLevel}! +${LEVEL_TIME_BONUS}s on the clock.`, 'good');
      return EVENT_BLOOM | EVENT_LEVEL;
    }
    return EVENT_BLOOM;
  }

  /**
   * One fixed step. With `harmless` set (the title screen's backdrop) the clock does not run
   * and nothing can end the game; animations still settle.
   */
  function step(dt, harmless) {
    let events = 0;
    if (!harmless) {
      state.elapsed += dt;
      state.timeLeft -= dt;
      if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        return EVENT_OVER;
      }
    }
    if (state.feedbackTimer > 0) state.feedbackTimer -= dt;
    if (state.hintTimer > 0) {
      state.hintTimer -= dt;
      if (state.hintTimer <= 0) state.hintPath = [];
    }
    if (state.bloomTimer > 0) state.bloomTimer -= dt;
    if (state.wiltTimer > 0) state.wiltTimer -= dt;
    for (const tile of tiles) {
      if (tile.fall > 0) tile.fall = Math.max(0, tile.fall - dt * 900);
      if (tile.bloom > 0) tile.bloom -= dt;
      if (tile.wilt > 0) tile.wilt -= dt;
    }
    for (let index = state.popups.length - 1; index >= 0; index -= 1) {
      state.popups[index].t -= dt;
      state.popups[index].y -= dt * 46;
      if (state.popups[index].t <= 0) state.popups.splice(index, 1);
    }
    return events;
  }

  reset();
  return { state, reset, step, select, undo, clearSelection, submit, hint, selectedWord, previewPoints, chainFor };
}
