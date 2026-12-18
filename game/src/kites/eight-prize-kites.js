// The eight prize kites. Every cat flies one of its own, each bending a different rule, and in a kite
// fight you keep what you cut loose: beat the cat and its prize kite flies for you.
import { bun } from './prizes/hot-cross-bun.js';
import { shears } from './prizes/pinking-shears.js';
import { anchor } from './prizes/old-anchor.js';
import { shadow } from './prizes/smoke-shadow.js';
import { swan } from './prizes/paper-swan.js';
import { doubleAct } from './prizes/double-act.js';
import { whirligig } from './prizes/whirligig.js';
import { crown } from './prizes/marmalade-crown.js';

export const PRIZES = [bun, shears, anchor, shadow, swan, doubleAct, whirligig, crown];
export const PRIZE_BY_ID = Object.fromEntries(PRIZES.map((prize) => [prize.id, prize]));
export const prizeOf = (cat) => PRIZES.find((prize) => prize.cat === cat.id);

/** The prize kite a flier holds this round: one a round, in turn, on top of the dealt hand. */
export function prizeThisRound(owner, ids, round) {
  if (!ids.length) return null;
  const { id, cat, text, warn, ...kite } = PRIZE_BY_ID[ids[(round - 1) % ids.length]];
  return { ...kite, id: `${owner}-${id}-${round}`, owner, prize: id };
}
