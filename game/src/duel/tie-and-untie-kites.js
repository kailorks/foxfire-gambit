// Tying a kite from the hand into a slot (swapping with whatever is there) and taking one back.
import { myWeighed, stringLeft } from './the-duel-round-by-round.js';
import { rememberMove } from './undo-a-move.js';

export function tieKite(duel, kite, slot) {
  const from = duel.mine.indexOf(kite), there = duel.mine[slot];
  if (from === slot) return { ok: true, fresh: [] };
  const spare = stringLeft(duel) + (from < 0 ? there?.value ?? 0 : kite.value);
  if (kite.value > spare) return { ok: false, why: `needs ${kite.value} string, ${Math.max(0, spare)} left` };
  const before = new Set(myWeighed(duel).combos.map(comboKey));
  rememberMove(duel);
  if (from >= 0) duel.mine[from] = there;
  duel.mine[slot] = kite;
  return { ok: true, fresh: myWeighed(duel).combos.filter((c) => !before.has(comboKey(c)) && c.slots.includes(slot)) };
}

export function untieSlot(duel, slot) {
  if (!duel.mine[slot]) return false;
  rememberMove(duel);
  duel.mine[slot] = null;
  return true;
}

const comboKey = (c) => `${c.id}:${c.slots.join('')}`;
