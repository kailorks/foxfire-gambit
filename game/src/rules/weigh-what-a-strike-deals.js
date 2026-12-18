// Weighs a strike: its pattern's base damage, a bonus from the values of the cards that make the
// pattern, then one gift per card by suit (Ember burns, Brook mends, Thorn stings, Moon wards), then
// whatever the striker's charms or quirk add. Every step leaves a line, so the strike preview and
// the omen banner can say exactly where each point came from.
import { readStrike, sumValues } from './read-the-best-pattern-in-a-strike.js';

export const VALUE_BONUS_STEP = 8;

export function weighStrike(cards, mods = [], context = {}) {
  const read = readStrike(cards);
  if (!read) return null;
  const { pattern, used, kickers, top } = read;
  const gifts = { ember: 0, brook: 0, thorn: 0, moon: 0 };
  for (const card of cards) gifts[card.suit]++;
  const valueBonus = Math.floor(sumValues(used) / VALUE_BONUS_STEP);
  const tally = {
    pattern, used, kickers, cards, top, gifts, context,
    damage: pattern.base + valueBonus + gifts.ember,
    heal: gifts.brook,
    sting: gifts.thorn,
    ward: gifts.moon,
    lines: [`${pattern.name} ${pattern.base}`],
  };
  if (valueBonus) tally.lines.push(`values +${valueBonus}`);
  if (gifts.ember) tally.lines.push(`Ember +${gifts.ember}`);
  for (const mod of mods) {
    if (!mod.weigh) continue;
    const before = tally.damage;
    mod.weigh(tally);
    if (tally.damage !== before) tally.lines.push(`${mod.name} ${tally.damage > before ? '+' : ''}${tally.damage - before}`);
  }
  tally.damage = Math.max(0, tally.damage);
  return tally;
}

export function isRun(pattern) {
  return ['run3', 'run4', 'run5', 'royal'].includes(pattern.id);
}

export function isFlush(pattern) {
  return ['flush3', 'flush4', 'flush5', 'royal'].includes(pattern.id);
}

export function isSet(pattern) {
  return ['pair', 'twopair', 'triple', 'fullhouse', 'four'].includes(pattern.id);
}
