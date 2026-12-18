// Ribbons on both lines: each combo is a band across exactly the kites it links, with what it lifts each
// of them by. Yours hang under your line; the rival's lie across its cards, so you see what a Tug
// would break.
import { COMBO_BY_ID } from '../rules/line-combos.js';
import { SLOT_X } from './table-places.js';

const HALF = 56;

export function ribbonsHtml(weighed, { top, step, owner }) {
  const rows = [];
  const freeRow = (slots) => {
    let row = rows.findIndex((taken) => !slots.some((i) => taken.has(i)));
    if (row < 0) row = rows.push(new Set()) - 1;
    slots.forEach((i) => rows[row].add(i));
    return row;
  };
  return [...weighed.combos].sort((a, b) => b.slots.length - a.slots.length).map((combo) => {
    const { name, lift } = COMBO_BY_ID[combo.id], from = SLOT_X[combo.slots[0]] - HALF, to = SLOT_X[combo.slots.at(-1)] + HALF;
    return `<div class="ribbon ${combo.id} ${owner}" style="left:${from}px;width:${to - from}px;top:${top + freeRow(combo.slots) * step}px">${name} +${lift} each</div>`;
  }).join('');
}
