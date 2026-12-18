// Reads which pattern a strike makes. A strike is one to five cards; the pattern is the best one any
// part of it forms, and the cards outside that part ride along as kickers (they still give their
// suit gifts, but add no value bonus).
import { PATTERN_BY_ID } from './thirteen-patterns-from-loose-card-to-royal-run.js';

/** The pattern formed by exactly these cards, all of them, or null when they form none. */
export function exactPattern(cards) {
  const n = cards.length;
  if (n < 1 || n > 5) return null;
  if (n === 1) return PATTERN_BY_ID.loose;
  const values = cards.map((c) => c.value).sort((a, b) => a - b);
  const counts = [...countBy(values).values()].sort((a, b) => b - a);
  const oneSuit = cards.every((c) => c.suit === cards[0].suit);
  const inARow = counts[0] === 1 && values[n - 1] - values[0] === n - 1;
  if (n === 2) return counts[0] === 2 ? PATTERN_BY_ID.pair : null;
  if (n === 3) {
    if (counts[0] === 3) return PATTERN_BY_ID.triple;
    if (inARow) return PATTERN_BY_ID.run3;
    if (oneSuit) return PATTERN_BY_ID.flush3;
    return null;
  }
  if (n === 4) {
    if (counts[0] === 4) return PATTERN_BY_ID.four;
    if (inARow && oneSuit) return PATTERN_BY_ID.royal;
    if (inARow) return PATTERN_BY_ID.run4;
    if (oneSuit) return PATTERN_BY_ID.flush4;
    if (counts[0] === 2 && counts[1] === 2) return PATTERN_BY_ID.twopair;
    return null;
  }
  if (inARow && oneSuit) return PATTERN_BY_ID.royal;
  if (inARow) return PATTERN_BY_ID.run5;
  if (oneSuit) return PATTERN_BY_ID.flush5;
  if (counts[0] === 3 && counts[1] === 2) return PATTERN_BY_ID.fullhouse;
  return null;
}

/** The best pattern inside a strike: { pattern, used, kickers }, highest rank first, then highest values. */
export function readStrike(cards) {
  if (!cards || cards.length === 0) return null;
  let best = null;
  const n = cards.length;
  for (let mask = 1; mask < 1 << n; mask++) {
    const used = cards.filter((_, i) => mask & (1 << i));
    const pattern = exactPattern(used);
    if (!pattern) continue;
    const top = topValue(used), total = sumValues(used);
    if (!best || pattern.rank > best.pattern.rank || (pattern.rank === best.pattern.rank && (top > best.top || (top === best.top && total > best.total)))) {
      best = { pattern, used, top, total };
    }
  }
  return { pattern: best.pattern, used: best.used, kickers: cards.filter((c) => !best.used.includes(c)), top: best.top };
}

export function topValue(cards) {
  return Math.max(...cards.map((c) => c.value));
}

export function sumValues(cards) {
  return cards.reduce((sum, c) => sum + c.value, 0);
}

function countBy(values) {
  const map = new Map();
  for (const v of values) map.set(v, (map.get(v) || 0) + 1);
  return map;
}
