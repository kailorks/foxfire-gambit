// While a paw is aimed, round markers show every place it can go: between two rival kites for a Tug,
// on your slots for a Gust or a Knot. Afterwards a badge stays where it landed.
import { PAW_BY_ID } from '../paws/three-paws-once-a-duel.js';
import { pawIcon } from '../art/paw-icons.js';
import { MY_Y, SLOT_X, THEIR_Y } from './table-places.js';

const between = (i) => [(SLOT_X[i] + SLOT_X[i + 1]) / 2, THEIR_Y];

export function aimHtml(duel, aiming) {
  if (!aiming) return '';
  return PAW_BY_ID[aiming].aims(duel).map((i) => {
    const [x, y] = aiming === 'tug' ? between(i) : [SLOT_X[i], MY_Y];
    return `<button class="aim" data-aim="${i}" style="left:${x}px;top:${y}px">${pawIcon(aiming, 38)}<kbd>${'QWERT'[i]}</kbd></button>`;
  }).join('');
}

export function badgesHtml({ tugged, knot }) {
  const badge = ([x, y], id) => `<div class="badge" style="left:${x}px;top:${y}px">${pawIcon(id, 40)}</div>`;
  return (tugged >= 0 ? badge(between(tugged), 'tug') : '') + (knot >= 0 ? badge([SLOT_X[knot] + 46, MY_Y + 34], 'knot') : '');
}
