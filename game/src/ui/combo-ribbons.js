// Ribbons under your line: each combo is drawn as a band spanning exactly the kites it links, with
// what it lifts each of them by, so you can see why a kite pulls harder than its number.
import { COMBO_BY_ID } from '../rules/line-combos.js';
import { SLOT_X } from './table-places.js';

const HALF = 56, TOP = 468, ROW = 27;

export function ribbonsHtml(weighed) {
  const rows = [];
  const free = (slots) => {
    let row = rows.findIndex((taken) => !slots.some((i) => taken.has(i)));
    if (row < 0) row = rows.push(new Set()) - 1;
    slots.forEach((i) => rows[row].add(i));
    return row;
  };
  return [...weighed.combos].sort((a, b) => b.slots.length - a.slots.length).map((combo) => {
    const { name, lift } = COMBO_BY_ID[combo.id], first = SLOT_X[combo.slots[0]] - HALF, last = SLOT_X[combo.slots.at(-1)] + HALF;
    return `<div class="ribbon ${combo.id}" style="left:${first}px;width:${last - first}px;top:${TOP + free(combo.slots) * ROW}px">${name} \u00b7 +${lift} each</div>`;
  }).join('');
}
