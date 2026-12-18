// Finds a good answer to the omen: every strike in your hand is played out on paper (how much the
// rival loses, how much you lose, healing, bleeding), cards kept for later count a little, and the
// best balance wins. The Fox Sense hint shows it; the balance tests use it as a careful player.
import { flag } from '../charms/twenty-four-charms-found-on-the-road.js';
import { outranks, snuffed } from '../rules/a-strike-that-outranks-the-omen-snuffs-it.js';
import { everyStrike } from '../rules/find-every-strike-a-hand-can-make.js';

export function bestAnswer(duel, { keepWeight = 0.15 } = {}) {
  const you = duel.you, foe = duel.foe;
  const coals = you.struck === 0 ? flag(you.mods, 'firstStrike') : 0;
  let best = null, bestScore = -Infinity;
  for (const s of everyStrike(you.hand, you.mods)) {
    const snuff = outranks(s, duel.omen, { tiesSnuff: flag(you.mods, 'tiesSnuff') === true });
    const omen = snuff ? snuffed(duel.omen, { toNothing: flag(you.mods, 'snuffToNothing') === true || flag(foe.mods, 'snuffToNothing') === true }) : duel.omen;
    const damage = s.damage + coals;
    const dealt = Math.max(0, damage - (foe.ward + omen.ward));
    const kills = dealt >= foe.life;
    const taken = kills ? 0 : Math.max(0, omen.damage - (you.ward + s.ward));
    const score = (kills ? 1000 : 0) + dealt + s.sting * 0.8 + Math.min(s.heal, you.maxLife - you.life) - taken * 1.1
      + omen.heal * -0.8 + omen.sting * -0.8 - s.cards.length * keepWeight * 2 - (you.life - taken <= 0 ? 500 : 0);
    if (score > bestScore) { bestScore = score; best = { strike: s, snuff, dealt, taken, kills }; }
  }
  return best;
}
