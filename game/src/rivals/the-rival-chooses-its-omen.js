// How a rival picks its omen: it weighs every strike its hand can make by its temper (how much it
// loves damage, ward, healing, bleeding, a proud high pattern, keeping its cards) and takes the best,
// with a little seeded noise so it is readable but not a machine. A rival close to losing guards
// and mends harder, which a sharp player learns to see coming.
import { everyStrike } from '../rules/find-every-strike-a-hand-can-make.js';

export function chooseOmen(side, temper, random) {
  const strikes = everyStrike(side.hand, side.mods);
  const desperate = side.life <= side.maxLife * 0.35;
  const guard = temper.guard * (desperate ? 2 : 1), mend = temper.mend * (desperate ? 2 : 1);
  let best = null, bestScore = -Infinity;
  for (const s of strikes) {
    const kept = s.cards.reduce((sum, c) => sum + c.value, 0) / 10;
    const score = s.damage * temper.greed + s.ward * guard + s.heal * mend + s.sting * temper.spite
      + s.pattern.rank * temper.pride - kept * temper.thrift - s.cards.length * 0.4 * temper.thrift
      + (random() - 0.5) * temper.sloppy;
    if (score > bestScore) { bestScore = score; best = s; }
  }
  return best;
}

/** One word for the rival's mood, read off what its omen leans on: the table shows it as a tell. */
export function readTheTell(omen) {
  if (!omen) return '';
  if (omen.ward >= 2 && omen.ward >= omen.heal) return 'Guarded';
  if (omen.heal >= 2) return 'Mending';
  if (omen.sting >= 2) return 'Spiteful';
  if (omen.pattern.rank >= 7) return 'Proud';
  if (omen.damage >= 14) return 'Ferocious';
  return 'Steady';
}
