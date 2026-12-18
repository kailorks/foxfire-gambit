// The twenty-four trinkets a winner can tie to the spool, one after each roof, and the draw of three.
import { COMBO_TRINKETS, SHAPE_TRINKETS } from './trinkets/for-shapes-and-combos.js';
import { NUMBER_TRINKETS, SLOT_TRINKETS } from './trinkets/for-slots-and-numbers.js';
import { CLASH_TRINKETS, SPOOL_TRINKETS } from './trinkets/for-string-and-staying-up.js';

export const TRINKETS = [...SHAPE_TRINKETS, ...COMBO_TRINKETS, ...SLOT_TRINKETS, ...NUMBER_TRINKETS, ...SPOOL_TRINKETS, ...CLASH_TRINKETS];

export const TRINKET_BY_ID = Object.fromEntries(TRINKETS.map((trinket) => [trinket.id, trinket]));

export function offerTrinkets(owned, chance, count = 3) {
  const left = TRINKETS.filter((t) => !owned.includes(t.id));
  return Array.from({ length: Math.min(count, left.length) }, () => left.splice(Math.floor(chance() * left.length), 1)[0]);
}
