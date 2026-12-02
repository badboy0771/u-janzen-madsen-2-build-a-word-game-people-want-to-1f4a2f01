// Every tuning number and colour in one place. The playfield is a fixed 1280x720 logical area;
// the renderer scales it to the window, so no rule below depends on the screen size.
export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

/** The garden: a square of letter tiles the player spells words from. */
export const GRID = { cols: 6, rows: 6, x: 330, y: 96, cell: 92, gap: 8 };

/** A word must be at least this long to harvest. */
export const MIN_WORD = 3;

/** Petals are the player's lives: a wilted (invalid) word costs one. */
export const PETALS = 3;

/** Seconds on the clock at the start of a game. */
export const START_TIME = 150;

/** Seconds added to the clock on every level-up. */
export const LEVEL_TIME_BONUS = 15;

/** Score needed for each level-up (level 2 at 350, level 3 at 700, ...). */
export const LEVEL_SCORE = 350;

/** How long a bloom / wilt animation lasts, in seconds. */
export const BLOOM_TIME = 0.45;
export const WILT_TIME = 0.5;

/** Floating "+points" popups drift up and fade over this long. */
export const POPUP_TIME = 1.1;

/** Letter values, Scrabble-style: rare letters are worth more. */
export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1, M: 3,
  N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10,
};

/**
 * The sprout bag: drawing a random letter from this string gives common letters more often.
 * Later levels draw from RARE_BAG instead, so the garden grows trickier letters.
 */
export const LETTER_BAG =
  'EEEEEEEEEEAAAAAAAIIIIIIOOOOOOONNNNNNRRRRRRTTTTTTLLLLSSSSUUUUDDDDGGGBBBCCCMMMPPPFFFHHHVVVWWWYYYKJXQZ';
export const RARE_BAG =
  'EEEEEEAAAAAIIIIIOOOOONNNNRRRRTTTTLLLSSSUUDDGGGBBCCMMPPFFHHVVWWYYKJXQZJQZXX';

/** The on-canvas buttons (field coordinates): Harvest submits the word, Clear undoes it. */
export const HARVEST_BTN = { x: 24, y: 436, w: 276, h: 62 };
export const CLEAR_BTN = { x: 24, y: 508, w: 276, h: 52 };

export const PALETTE = {
  backdrop: '#14201a',
  sky: '#1d2f26',
  soil: '#2e2118',
  soilEdge: '#4a3524',
  tile: '#f6ead2',
  tileEdge: '#c9a86a',
  tileSelected: '#ffd94d',
  tileSelectedEdge: '#e8a91c',
  tileBloom: '#7ed957',
  tileWilt: '#e5534b',
  leaf: '#3f9e4d',
  flower: '#ff7ab8',
  text: '#f2f7f0',
  darkText: '#2b2118',
  muted: '#a8b8a4',
  gold: '#ffd94d',
  red: '#ff6b5e',
  panel: '#22382c',
  panelEdge: '#3f9e4d',
  bar: '#3f9e4d',
  barLow: '#e5534b',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'word-bloom.best';
