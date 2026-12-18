// Your three paws: moves that answer the rival's line, each once a duel. They can be undone like any
// other move until you let fly.
import { knot } from './tie-a-double-knot.js';
import { tug } from './tug-their-line.js';
import { gust } from './turn-the-wind.js';
import { rememberMove } from '../duel/undo-a-move.js';

export const PAWS = [tug, gust, knot];
export const PAW_BY_ID = Object.fromEntries(PAWS.map((paw) => [paw.id, paw]));

export const freshPaws = () => ({ tug: 1, gust: 1, knot: 1 });

export const canUse = (duel, id) => duel.paws[id] > 0 && PAW_BY_ID[id].aims(duel).length > 0;

export function usePaw(duel, id, slot) {
  const paw = PAW_BY_ID[id];
  if (!canUse(duel, id) || !paw.aims(duel).includes(slot)) return false;
  rememberMove(duel);
  paw.use(duel, slot);
  duel.paws[id]--;
  return true;
}
