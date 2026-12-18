// Lists every strike a hand can make: each set of one to five of its cards, weighed. Seven cards give
// 119 strikes, eight give 218: few enough for the rival (and the hint) to look at all of them.
import { weighStrike } from './weigh-what-a-strike-deals.js';

export const MOST_CARDS_PER_STRIKE = 5;

export function everyStrike(hand, mods = [], context = {}) {
  const out = [];
  const n = hand.length;
  for (let mask = 1; mask < 1 << n; mask++) {
    let size = 0;
    for (let m = mask; m; m &= m - 1) size++;
    if (size > MOST_CARDS_PER_STRIKE) continue;
    const cards = hand.filter((_, i) => mask & (1 << i));
    out.push(weighStrike(cards, mods, context));
  }
  return out;
}
