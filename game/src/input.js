// Keyboard and pointer input. One-shot presses (start, harvest, undo, clear, pause) are queued
// as bit flags and taken once by the loop, so a press between two frames is never lost and never
// counted twice. Pointer taps carry their target with them: the loop reads takeTile() for the
// last garden tile tapped, or takeButton() for the last on-canvas button tapped.
import { FIELD } from './config.js';

export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;
export const ACTION_HARVEST = 4;
export const ACTION_UNDO = 8;
export const ACTION_CLEAR = 16;
export const ACTION_HINT = 32;

const HARVEST = new Set(['Enter', 'Space']);
const PAUSE = new Set(['KeyP']);
const UNDO = new Set(['Backspace']);
const CLEAR = new Set(['Escape', 'KeyC']);
const HINT = new Set(['KeyH']);

export function createInput(target, toField, tileAt, buttonAt) {
  let actions = 0;
  let tile = null;
  let button = null;

  window.addEventListener('keydown', (event) => {
    if (HARVEST.has(event.code)) {
      if (!event.repeat) actions |= ACTION_HARVEST | ACTION_CONFIRM;
    } else if (PAUSE.has(event.code)) {
      if (!event.repeat) actions |= ACTION_PAUSE;
    } else if (UNDO.has(event.code)) {
      if (!event.repeat) actions |= ACTION_UNDO;
    } else if (CLEAR.has(event.code)) {
      if (!event.repeat) actions |= ACTION_CLEAR;
    } else if (HINT.has(event.code)) {
      if (!event.repeat) actions |= ACTION_HINT;
    } else return;
    event.preventDefault();
  });
  // A key released while the tab is hidden never sends keyup: nothing held is tracked here.
  target.addEventListener('pointerdown', (event) => {
    const point = toField(event.clientX, event.clientY);
    const hitButton = buttonAt(point.x, point.y);
    if (hitButton === 'harvest') {
      actions |= ACTION_HARVEST;
      button = 'harvest';
      return;
    }
    if (hitButton === 'clear') {
      actions |= ACTION_CLEAR;
      button = 'clear';
      return;
    }
    const hitTile = tileAt(point.x, point.y);
    if (hitTile !== null) tile = hitTile;
    else actions |= ACTION_CONFIRM;
  });

  return {
    /** The one-shot presses since the last call, as ACTION_* flags. */
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
    /** The last garden tile tapped since the last call, or null. */
    takeTile() {
      const taken = tile;
      tile = null;
      return taken;
    },
    /** The last on-canvas button tapped since the last call, or null. */
    takeButton() {
      const taken = button;
      button = null;
      return taken;
    },
  };
}

/** The playfield's logical size, re-exported for callers that map clicks without the renderer. */
export { FIELD };
