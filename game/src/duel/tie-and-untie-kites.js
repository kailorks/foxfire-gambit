// Your moves before the clash: tie a kite from the hand into a slot (swapping out whatever is there),
// take one back, or undo the last one tied.
import { myWeighed, stringLeft } from './the-duel-round-by-round.js';

export function tieKite(duel, kite, slot) {
  const from = duel.mine.indexOf(kite);
  const there = duel.mine[slot];
  const spare = stringLeft(duel) + (there && from < 0 ? there.value : 0) + (from < 0 ? 0 : kite.value);
  if (kite.value > spare) return { ok: false, why: `needs ${kite.value} string, ${Math.max(0, spare)} left` };
  const before = new Set(myWeighed(duel).combos.map(comboKey));
  if (from >= 0) duel.mine[from] = there;
  duel.mine[slot] = kite;
  duel.order = duel.order.filter((k) => duel.mine.includes(k) && k !== kite).concat(kite);
  const fresh = myWeighed(duel).combos.filter((c) => !before.has(comboKey(c)) && c.slots.includes(slot));
  return { ok: true, fresh };
}

export function untieSlot(duel, slot) {
  const kite = duel.mine[slot];
  duel.mine[slot] = null;
  duel.order = duel.order.filter((k) => k !== kite);
  return kite;
}

export function undoTie(duel) {
  const last = duel.order.at(-1);
  return last ? untieSlot(duel, duel.mine.indexOf(last)) : null;
}

const comboKey = (c) => `${c.id}:${c.slots.join('')}`;
