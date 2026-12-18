// The hint: tries every line your hand and string allow against the rival's (a clouded kite counts as a
// middling 5 of its shape, so the hint knows no more than you do) and keeps the best trade.
import { clash } from '../rules/clash-slot-by-slot.js';
import { eachLine } from '../rules/every-line-a-hand-can-fly.js';
import { stringNeeded } from '../rules/weigh-a-line.js';
import { myWeighed, theirWeighed } from './the-duel-round-by-round.js';

/** The rival's line as you can see it. */
export function theirsAsSeen(duel) {
  return theirWeighed(duel, duel.theirs.map((kite, i) => (duel.clouded.includes(i) ? { ...kite, value: 5 } : kite)));
}

export function bestLine(duel) {
  const theirs = theirsAsSeen(duel), { you, foe } = duel;
  let best = null, bestScore = -Infinity;
  eachLine(you.hand, you.string, (line) => {
    const mine = myWeighed(duel, line);
    const r = clash(mine, theirs, you.tricks, foe.tricks);
    const wins = r.dealt >= foe.life;
    const score = r.dealt + (wins ? 100 : 0) - r.taken * 1.05 - (!wins && r.taken >= you.life ? 80 : 0)
      + Math.min(r.youMend, you.max - you.life + r.taken) * 0.9 - r.foeMend * 0.6 + Math.min(you.string - stringNeeded(line), you.carry) * 0.25;
    if (score > bestScore) [best, bestScore] = [{ line: line.slice(), dealt: r.dealt, taken: r.taken, combos: mine.combos, wins }, score];
  });
  return best;
}
