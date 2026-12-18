// When a prize kite wins its slot it gets its moment: a gold flare behind it and its name shouted over
// the slot. The Crown's second cut lands as a second slash.
import { shout } from './burst-banner.js';
import { pause } from './slide-and-snap.js';
import { slash } from './cut-a-kite-loose.js';

export async function prizeMoment(layer, kite, x, el) {
  el.classList.add('flaring');
  setTimeout(() => el.classList.remove('flaring'), 900);
  shout(layer, { text: kite.shout, x, y: 256, hold: 420 });
  await pause(380);
}

export function cutsTwice(layer, x, y) {
  setTimeout(() => slash(layer, x + 14, y + 26), 130);
}
