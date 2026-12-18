// Walks through every way to tie a hand onto five slots within the string on the spool (a hand of
// seven gives up to 9,276 lines), calling back with each. The rivals and the hint both think this way.
import { SLOTS } from './weigh-a-line.js';

export function eachLine(hand, string, visit) {
  const line = Array(SLOTS).fill(null), used = new Set();
  const tie = (slot, left) => {
    if (slot === SLOTS) return visit(line);
    line[slot] = null;
    tie(slot + 1, left);
    for (const kite of hand) {
      if (used.has(kite) || kite.value > left) continue;
      used.add(kite);
      line[slot] = kite;
      tie(slot + 1, left - kite.value);
      used.delete(kite);
      line[slot] = null;
    }
  };
  tie(0, string);
}
