// Drawing only: the world's state and the current screen in, pixels out. The 1280x720 playfield
// is scaled to fit the window and centred, the margin filled with the backdrop colour. Flat
// colours, canvas text for the HUD and the panels, and small animations (bloom pulse, wilt shake,
// falling tiles, floating score popups). Text that holds a number is rebuilt only when the number
// changes, so a frame allocates nothing.
import {
  CLEAR_BTN, FIELD, FONT, GRID, HARVEST_BTN, LETTER_VALUES, LEVEL_SCORE, PALETTE, PETALS, START_TIME,
} from './config.js';
import { tileCentre } from './world.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

const PANEL = { width: 780, top: 150, line: 30, bottom: 64 };
const PETAL_R = 13;
const PETAL_GAP = 10;

function cachedLabel(prefix) {
  let value = -1;
  let text = '';
  return function label(next) {
    if (next !== value) {
      value = next;
      text = prefix + next;
    }
    return text;
  };
}

function roundRect(context, x, y, w, h, r) {
  context.beginPath();
  context.moveTo(x + r, y);
  context.arcTo(x + w, y, x + w, y + h, r);
  context.arcTo(x + w, y + h, x, y + h, r);
  context.arcTo(x, y + h, x, y, r);
  context.arcTo(x, y, x + w, y, r);
  context.closePath();
}

export function createRenderer(canvas) {
  const context = canvas.getContext('2d');
  const view = { scale: 1, x: 0, y: 0 };
  const scoreLabel = cachedLabel('Score ');
  const levelLabel = cachedLabel('Level ');
  const bestLabel = cachedLabel('Best ');
  const finalLabel = cachedLabel('Score ');
  const timeLabel = cachedLabel('');

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    const width = Math.round(window.innerWidth * ratio);
    const height = Math.round(window.innerHeight * ratio);
    canvas.width = width;
    canvas.height = height;
    view.scale = Math.min(width / FIELD.width, height / FIELD.height);
    view.x = (width - FIELD.width * view.scale) / 2;
    view.y = (height - FIELD.height * view.scale) / 2;
  }

  const fonts = new Map();
  function text(value, x, y, size, color, align, bold) {
    const key = `${size}${bold ? 'b' : ''}`;
    if (!fonts.has(key)) fonts.set(key, `${bold ? '700 ' : ''}${size}px ${FONT}`);
    context.font = fonts.get(key);
    context.fillStyle = color;
    context.textAlign = align;
    context.fillText(value, x, y);
  }

  /** Field coordinates of a client (mouse) point, for click hit-testing. */
  function toField(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(rect.width / FIELD.width, rect.height / FIELD.height);
    const ox = (rect.width - FIELD.width * scale) / 2;
    const oy = (rect.height - FIELD.height * scale) / 2;
    return { x: (clientX - rect.left - ox) / scale, y: (clientY - rect.top - oy) / scale };
  }

  function drawBackdrop() {
    context.fillStyle = PALETTE.sky;
    context.fillRect(0, 0, FIELD.width, FIELD.height);
    // A soil bed under the garden, with a few decorative flowers at the edges.
    context.fillStyle = PALETTE.soil;
    roundRect(context, GRID.x - 16, GRID.y - 16, GRID.cols * (GRID.cell + GRID.gap) - GRID.gap + 32, GRID.rows * (GRID.cell + GRID.gap) - GRID.gap + 32, 18);
    context.fill();
    context.fillStyle = PALETTE.soilEdge;
    context.fillRect(GRID.x - 16, GRID.y + GRID.rows * (GRID.cell + GRID.gap) - GRID.gap + 6, GRID.cols * (GRID.cell + GRID.gap) - GRID.gap + 32, 10);
    const flowers = [[60, 660], [120, 690], [1220, 660], [1160, 690], [620, 28], [1190, 60]];
    for (const [fx, fy] of flowers) {
      context.fillStyle = PALETTE.flower;
      for (let petal = 0; petal < 5; petal += 1) {
        const a = (petal / 5) * Math.PI * 2;
        context.beginPath();
        context.arc(fx + Math.cos(a) * 8, fy + Math.sin(a) * 8, 6, 0, Math.PI * 2);
        context.fill();
      }
      context.fillStyle = PALETTE.gold;
      context.beginPath();
      context.arc(fx, fy, 5, 0, Math.PI * 2);
      context.fill();
    }
  }

  function drawTiles(state) {
    const tiles = state.tiles;
    // The selection path first, under the tiles: a gold ribbon through the chosen letters.
    if (state.selection.length > 1) {
      context.strokeStyle = PALETTE.gold;
      context.lineWidth = 10;
      context.lineCap = 'round';
      context.lineJoin = 'round';
      context.beginPath();
      state.selection.forEach((index, order) => {
        const centre = tileCentre(index % GRID.cols, Math.floor(index / GRID.cols));
        if (order === 0) context.moveTo(centre.x, centre.y);
        else context.lineTo(centre.x, centre.y);
      });
      context.stroke();
    }
    for (let index = 0; index < tiles.length; index += 1) {
      const tile = tiles[index];
      const col = index % GRID.cols;
      const row = Math.floor(index / GRID.cols);
      let x = GRID.x + col * (GRID.cell + GRID.gap);
      let y = GRID.y + row * (GRID.cell + GRID.gap) - tile.fall;
      let size = GRID.cell;
      let fill = PALETTE.tile;
      let edge = PALETTE.tileEdge;
      if (state.selection.includes(index)) {
        fill = PALETTE.tileSelected;
        edge = PALETTE.tileSelectedEdge;
      }
      if (tile.bloom > 0) {
        fill = PALETTE.tileBloom;
        const pulse = 1 + 0.12 * Math.sin((tile.bloom / 0.45) * Math.PI);
        size = GRID.cell * pulse;
        x -= (size - GRID.cell) / 2;
        y -= (size - GRID.cell) / 2;
      }
      if (tile.wilt > 0) {
        fill = PALETTE.tileWilt;
        x += Math.sin(tile.wilt * 60) * 5;
      }
      context.fillStyle = edge;
      roundRect(context, x + 2, y + 4, size, size, 14);
      context.fill();
      context.fillStyle = fill;
      roundRect(context, x, y, size, size, 14);
      context.fill();
      // A hinted tile glows: a thick gold outline that pulses while the hint lasts.
      if (state.hintPath.includes(index)) {
        context.globalAlpha = 0.55 + 0.45 * Math.sin(state.hintTimer * 10);
        context.strokeStyle = PALETTE.gold;
        context.lineWidth = 5;
        roundRect(context, x - 3, y - 3, size + 6, size + 6, 16);
        context.stroke();
        context.globalAlpha = 1;
      }
      context.textBaseline = 'middle';
      text(tile.letter, x + size / 2, y + size / 2 + 2, 46, PALETTE.darkText, 'center', true);
      context.textBaseline = 'alphabetic';
      text(String(LETTER_VALUES[tile.letter] ?? 1), x + size - 12, y + size - 10, 15, '#8a6d3b', 'right', true);
    }
    // Floating "+points" popups.
    for (const popup of state.popups) {
      context.globalAlpha = Math.max(0, Math.min(1, popup.t / 0.5));
      text(popup.text, popup.x, popup.y, 34, popup.color, 'center', true);
      context.globalAlpha = 1;
    }
  }

  function drawPetals(x, y, petals) {
    for (let petal = 0; petal < PETALS; petal += 1) {
      const cx = x + petal * (PETAL_R * 2 + PETAL_GAP);
      context.fillStyle = petal < petals ? PALETTE.flower : '#3a4a3f';
      context.beginPath();
      context.arc(cx, y, PETAL_R, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = petal < petals ? '#ffd7ea' : '#2a362e';
      context.beginPath();
      context.arc(cx, y, PETAL_R / 2.5, 0, Math.PI * 2);
      context.fill();
    }
  }

  function drawSidePanels(state, best) {
    // Left panel: the word being spelled, its preview points, feedback, chain and buttons.
    context.textBaseline = 'top';
    text('WORD BLOOM', 24, 18, 30, PALETTE.text, 'left', true);
    text('Grow words, harvest points', 24, 52, 17, PALETTE.muted, 'left');
    const word = state.selection.map((index) => state.tiles[index].letter).join('');
    context.fillStyle = PALETTE.panel;
    roundRect(context, 24, 96, 276, 96, 12);
    context.fill();
    text(word === '' ? 'Your word…' : word, 162, 108, word.length > 8 ? 30 : 40, word === '' ? PALETTE.muted : PALETTE.text, 'center', true);
    const preview = word.length >= 3 ? state.previewPoints : 0;
    text(
      word === '' ? 'Tap touching letters' : preview > 0 ? `Worth ${preview} points` : 'Not a word yet…',
      162, 158, 18, preview > 0 ? PALETTE.gold : PALETTE.muted, 'center',
    );
    if (state.feedbackTimer > 0 || state.feedback !== '') {
      const color = state.feedbackKind === 'bad' ? PALETTE.red : state.feedbackKind === 'good' ? PALETTE.gold : PALETTE.muted;
      // Wrap the feedback into short lines so it never runs over the garden.
      const words = state.feedback.split(' ');
      const lines = [''];
      for (const word of words) {
        if ((lines[lines.length - 1] + ' ' + word).trim().length > 32) lines.push(word);
        else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + word).trim();
      }
      lines.slice(0, 2).forEach((line, index) => text(line, 24, 206 + index * 22, 16, color, 'left'));
    }
    context.textBaseline = 'top';
    text(state.combo > 1 ? `CHAIN x${state.combo}: share a letter, grow it!` : 'CHAIN x1: share a letter to start it', 24, 256, 15, state.combo > 1 ? PALETTE.gold : PALETTE.muted, 'left');
    if (state.lastWord !== '') text(`Last harvest: ${state.lastWord}`, 24, 280, 17, PALETTE.muted, 'left');
    text(`Best word: ${state.bestWord === '' ? '—' : `${state.bestWord} (+${state.bestWordPoints})`}`, 24, 304, 17, PALETTE.muted, 'left');

    // Buttons.
    context.fillStyle = PALETTE.leaf;
    roundRect(context, HARVEST_BTN.x, HARVEST_BTN.y, HARVEST_BTN.w, HARVEST_BTN.h, 12);
    context.fill();
    text('HARVEST  ⏎', HARVEST_BTN.x + HARVEST_BTN.w / 2, HARVEST_BTN.y + 20, 26, '#ffffff', 'center', true);
    context.fillStyle = PALETTE.panel;
    roundRect(context, CLEAR_BTN.x, CLEAR_BTN.y, CLEAR_BTN.w, CLEAR_BTN.h, 12);
    context.fill();
    context.strokeStyle = PALETTE.panelEdge;
    context.lineWidth = 2;
    roundRect(context, CLEAR_BTN.x, CLEAR_BTN.y, CLEAR_BTN.w, CLEAR_BTN.h, 12);
    context.stroke();
    text('Clear  (Esc)', CLEAR_BTN.x + CLEAR_BTN.w / 2, CLEAR_BTN.y + 16, 20, PALETTE.text, 'center', true);
    text('Mouse: tap tiles   •   Enter: harvest', 24, 580, 16, PALETTE.muted, 'left');
    text('Backspace: undo   •   H: hint   •   P: pause', 24, 604, 16, PALETTE.muted, 'left');
    text('A word must touch: each next', 24, 636, 16, PALETTE.muted, 'left');
    text('letter sits beside the last.', 24, 660, 16, PALETTE.muted, 'left');

    // Right panel: score, level, clock, petals.
    const rx = 950;
    context.textBaseline = 'top';
    text(scoreLabel(state.score), rx, 18, 30, PALETTE.text, 'left', true);
    text(bestLabel(best), rx, 56, 20, PALETTE.muted, 'left');
    text(levelLabel(state.level), rx, 96, 26, PALETTE.text, 'left');
    // Progress to the next level: +15s on the clock when the bar fills.
    const levelBase = (state.level - 1) * LEVEL_SCORE;
    const levelFrac = Math.min(1, Math.max(0, (state.score - levelBase) / LEVEL_SCORE));
    context.fillStyle = '#0f1a13';
    roundRect(context, rx, 128, 200, 10, 5);
    context.fill();
    context.fillStyle = PALETTE.gold;
    if (levelFrac > 0) {
      roundRect(context, rx, 128, Math.max(10, 200 * levelFrac), 10, 5);
      context.fill();
    }
    text(`Next level in ${LEVEL_SCORE - (state.score - levelBase)} pts (+15s)`, rx + 306, 126, 15, PALETTE.muted, 'right');
    text('Time', rx, 140, 20, PALETTE.muted, 'left');
    const timeWidth = 306;
    const frac = Math.max(0, state.timeLeft / START_TIME);
    context.fillStyle = '#0f1a13';
    roundRect(context, rx, 166, timeWidth, 22, 11);
    context.fill();
    context.fillStyle = frac < 0.2 ? PALETTE.barLow : PALETTE.bar;
    if (frac > 0) {
      roundRect(context, rx, 166, Math.max(22, timeWidth * frac), 22, 11);
      context.fill();
    }
    text(timeLabel(Math.ceil(state.timeLeft)), rx + timeWidth / 2, 169, 16, PALETTE.text, 'center', true);
    text('Petals', rx, 206, 20, PALETTE.muted, 'left');
    drawPetals(rx + 8, 244, state.petals);
    text(`Words harvested: ${state.wordsHarvested}`, rx, 280, 22, PALETTE.text, 'left');
    context.textBaseline = 'top';
    text('THE TWIST', rx, 340, 18, PALETTE.gold, 'left', true);
    const twist = ['Every word you harvest', 'is replanted: its tiles', 'fall away and fresh', 'letters sprout in.', 'Chain words that share', 'a letter and the points', 'multiply — x2, x3, x4…'];
    twist.forEach((line, index) => text(line, rx, 366 + index * 24, 17, PALETTE.muted, 'left'));
  }

  function drawPanel(title, lines, prompt, titleColor) {
    const height = PANEL.top + lines.length * PANEL.line + PANEL.bottom;
    const x = (FIELD.width - PANEL.width) / 2;
    const y = (FIELD.height - height) / 2;
    context.fillStyle = PALETTE.panel;
    roundRect(context, x, y, PANEL.width, height, 16);
    context.fill();
    context.strokeStyle = PALETTE.panelEdge;
    context.lineWidth = 3;
    roundRect(context, x, y, PANEL.width, height, 16);
    context.stroke();
    context.textBaseline = 'alphabetic';
    text(title, FIELD.width / 2, y + 74, 46, titleColor ?? PALETTE.text, 'center', true);
    for (let index = 0; index < lines.length; index += 1) {
      text(lines[index], FIELD.width / 2, y + PANEL.top + index * PANEL.line, 21, PALETTE.muted, 'center');
    }
    text(prompt, FIELD.width / 2, y + height - 34, 23, PALETTE.gold, 'center', true);
  }

  const TITLE_LINES = [
    '🌱  A garden of letters. Spell words, harvest them, watch them regrow.',
    '',
    'HOW TO PLAY — tap touching letters to spell a word (3+ letters),',
    'then HARVEST or press Enter. Each next letter must sit beside the last.',
    'Harvested tiles bloom, fall away, and fresh letters sprout in their place.',
    '',
    'THE TWIST — share a letter with your last harvested word and your',
    'CHAIN grows: points multiply x2, x3, x4… A word that is not a word wilts:',
    'you lose a petal. Lose all 3 petals, or run out of time, and the garden rests.',
    '',
    'Rare letters (J, Q, X, Z…) are worth more. Level up every 350 points: +15s.',
    'Stuck? Press H: a word on the board glows for a moment.',
    'Mouse to tap tiles  •  Enter to harvest  •  Backspace to undo  •  P to pause',
  ];
  const PAUSED_LINES = ['The garden waits for you.', 'Your letters are not going anywhere.'];
  const OVER_LINES = ['', '', ''];

  /** Paint one frame: the garden, then the side panels, or a panel for the screen. */
  function draw(state, screen, best) {
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.fillStyle = PALETTE.backdrop;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.setTransform(view.scale, 0, 0, view.scale, view.x, view.y);
    drawBackdrop();
    drawTiles(state);
    if (screen === SCREEN_TITLE) {
      const lines = TITLE_LINES.slice();
      lines.push(best > 0 ? `Best score so far: ${best}` : 'No harvest yet — the garden is waiting.');
      drawPanel('🌸  WORD BLOOM  🌸', lines, 'Press Space or click to start', PALETTE.gold);
      return;
    }
    drawSidePanels(state, best);
    if (screen === SCREEN_PAUSED) drawPanel('Paused', PAUSED_LINES, 'Press P to resume');
    else if (screen === SCREEN_OVER) {
      OVER_LINES[0] = finalLabel(state.score);
      OVER_LINES[1] = `Words harvested: ${state.wordsHarvested}   •   Best word: ${state.bestWord === '' ? '—' : `${state.bestWord} (+${state.bestWordPoints})`}`;
      OVER_LINES[2] = bestLabel(best);
      drawPanel('The garden rests', OVER_LINES, 'Press Space or click to plant again');
    }
  }

  resize();
  window.addEventListener('resize', resize);
  return { draw, toField };
}
