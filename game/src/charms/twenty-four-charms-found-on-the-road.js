// The twenty-four charms a winner may pick from after each duel. A charm either reweighs strikes
// (weigh), or bends a rule of the duel (the flags the duel reads: handSize, swaps, swapSize, roundWard,
// firstWard, restHeal, secondWind, firstStrike, snuffToNothing, tiesSnuff, wardBurns).
import { isFlush, isRun } from '../rules/weigh-what-a-strike-deals.js';

export const CHARMS = [
  { id: 'coal-heart', name: 'Coal Heart', icon: 'ember', text: 'Ember cards burn for +1 more.', weigh: (t) => { t.damage += t.gifts.ember; } },
  { id: 'copper-kettle', name: 'Copper Kettle', icon: 'brook', text: 'Brook cards heal 2 each.', weigh: (t) => { t.heal += t.gifts.brook; } },
  { id: 'briar-crown', name: 'Briar Crown', icon: 'thorn', text: 'Thorn cards bleed 2 each.', weigh: (t) => { t.sting += t.gifts.thorn; } },
  { id: 'moon-glass', name: 'Moon Glass', icon: 'moon', text: 'Moon cards ward 2 each.', weigh: (t) => { t.ward += t.gifts.moon; } },
  { id: 'pair-locket', name: 'Pair Locket', icon: 'set', text: 'Pairs and Two Pairs deal +3.', weigh: (t) => { if (['pair', 'twopair'].includes(t.pattern.id)) t.damage += 3; } },
  { id: 'running-shoes', name: 'Running Shoes', icon: 'run', text: 'Every Run deals +3.', weigh: (t) => { if (isRun(t.pattern)) t.damage += 3; } },
  { id: 'river-stone', name: 'River Stone', icon: 'flush', text: 'Every Flush deals +3.', weigh: (t) => { if (isFlush(t.pattern)) t.damage += 3; } },
  { id: 'triple-bell', name: 'Triple Bell', icon: 'set', text: 'Triples and Fours deal +4.', weigh: (t) => { if (['triple', 'four', 'fullhouse'].includes(t.pattern.id)) t.damage += 4; } },
  { id: 'long-wick', name: 'Long Wick', icon: 'set', text: 'A Full Lantern deals +6.', weigh: (t) => { if (t.pattern.id === 'fullhouse') t.damage += 6; } },
  { id: 'nine-tails', name: 'Nine Tails', icon: 'high', text: 'Each 9 or 10 in a strike deals +1.', weigh: (t) => { t.damage += t.cards.filter((c) => c.value >= 9).length; } },
  { id: 'small-wonders', name: 'Small Wonders', icon: 'low', text: 'Each A, 2 or 3 in a strike deals +1.', weigh: (t) => { t.damage += t.cards.filter((c) => c.value <= 3).length; } },
  { id: 'merchant-ledger', name: "Merchant's Ledger", icon: 'any', text: 'Each card past the third deals +2.', weigh: (t) => { t.damage += 2 * Math.max(0, t.cards.length - 3); } },
  { id: 'lone-echo', name: 'Lone Echo', icon: 'any', text: 'A Loose Card deals double.', weigh: (t) => { if (t.pattern.id === 'loose') t.damage *= 2; } },
  { id: 'brass-snuffer', name: 'Brass Snuffer', icon: 'snuff', text: 'A snuffed omen deals nothing at all.', snuffToNothing: true },
  { id: 'sly-grin', name: 'Sly Grin', icon: 'snuff', text: 'Matching the omen\u2019s pattern is enough to snuff it.', tiesSnuff: true },
  { id: 'deep-pocket', name: 'Deep Pocket', icon: 'hand', text: 'Hold 8 cards instead of 7.', handSize: 1 },
  { id: 'quick-paws', name: 'Quick Paws', icon: 'hand', text: 'Swap twice each round.', swaps: 1 },
  { id: 'wide-net', name: 'Wide Net', icon: 'hand', text: 'Swap up to 5 cards at once.', swapSize: 2 },
  { id: 'silver-hood', name: 'Silver Hood', icon: 'moon', text: 'Start every round with 2 ward.', roundWard: 2 },
  { id: 'ash-coat', name: 'Ash Coat', icon: 'moon', text: '8 ward on the first round of a duel.', firstWard: 8 },
  { id: 'lantern-oil', name: 'Lantern Oil', icon: 'brook', text: 'Rest heals 8 more between duels.', restHeal: 8 },
  { id: 'second-wind', name: 'Second Wind', icon: 'brook', text: 'Once a duel, a killing blow leaves you on 6.', secondWind: 6 },
  { id: 'hot-coals', name: 'Hot Coals', icon: 'ember', text: 'Your first strike of a duel deals +7.', firstStrike: 7 },
  { id: 'moonrise', name: 'Moonrise', icon: 'moon', text: 'Ward left at the end of a round hits the rival.', wardBurns: true },
];

export const CHARM_BY_ID = Object.fromEntries(CHARMS.map((charm) => [charm.id, charm]));

/** Sums a numeric flag over a duelist's charms (or reads a yes/no flag as any). */
export function flag(mods, key) {
  let total = 0;
  for (const mod of mods) {
    const v = mod[key];
    if (typeof v === 'number') total += v;
    else if (v === true) return true;
  }
  return total;
}

/** Three charms the winner has not got yet, drawn with the duel's own random source. */
export function offerCharms(owned, random, count = 3) {
  const left = CHARMS.filter((c) => !owned.includes(c.id));
  const out = [];
  while (out.length < count && left.length) out.push(left.splice(Math.floor(random() * left.length), 1)[0]);
  return out;
}
