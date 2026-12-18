// The clash. The two lines meet slot by slot: the stronger kite cuts the weaker one loose and the gap
// between them is the damage. Level kites tangle and nobody is hurt; an empty slot pulls 0. Cut all
// five and the clean sweep hits for 5 more.
import { sumFlag } from './trinket-flags.js';

export const SWEEP = 5;

/** One slot's outcome: { winner: 'you' | 'foe' | 'none', gap, damage, mend }. */
export function clashSlot(yours, theirs, yourTricks = [], theirTricks = []) {
  const a = yours?.power ?? 0, b = theirs?.power ?? 0;
  if (a === b) {
    if (yours && theirs && sumFlag(yourTricks, 'tangleHit')) return { winner: 'you', gap: 0, damage: sumFlag(yourTricks, 'tangleHit'), mend: 0 };
    return { winner: 'none', gap: 0, damage: 0, mend: 0 };
  }
  const youWin = a > b;
  const top = youWin ? yours : theirs, under = youWin ? theirs : yours;
  const topTricks = youWin ? yourTricks : theirTricks, underTricks = youWin ? theirTricks : yourTricks;
  const gap = Math.abs(a - b);
  let damage = gap + sumFlag(topTricks, 'cutBonus'), mend = 0;
  if (top.kite.shape === 'razor') damage += 2 + sumFlag(topTricks, 'razorBonus');
  if (top.kite.double) damage *= 2;
  damage -= sumFlag(underTricks, 'patch');
  if (top.kite.shape === 'swallow') mend = 2 + sumFlag(topTricks, 'mendBonus') + (top.kite.mendBonus ?? 0);
  if (under?.kite.shape === 'box') damage -= 3 + sumFlag(underTricks, 'braceBonus');
  if (under?.kite.hold) damage = 0;
  return { winner: youWin ? 'you' : 'foe', gap, damage: Math.max(0, damage), mend };
}

/** The whole clash: every slot, and what each side loses and mends. */
export function clash(yourLine, theirLine, yourTricks = [], theirTricks = []) {
  const slots = yourLine.pulls.map((mine, i) => clashSlot(mine, theirLine.pulls[i], yourTricks, theirTricks));
  const total = (winner, key) => slots.reduce((sum, s) => sum + (s.winner === winner ? s[key] : 0), 0);
  const cuts = slots.filter((s) => s.winner === 'you').length;
  const sweep = cuts === slots.length ? SWEEP : 0;
  return { slots, cuts, sweep, dealt: total('you', 'damage') + sweep, taken: total('foe', 'damage'), youMend: total('you', 'mend'), foeMend: total('foe', 'mend') };
}
