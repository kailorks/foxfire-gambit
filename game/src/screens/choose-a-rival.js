// Quick Flight: the eight roofs with their cats, life and tricks; the ones the festival has not shown
// you yet stay shuttered.
import { rooftopSky } from '../art/rooftop-sky.js';
import { catPortrait } from '../art/cat-portraits.js';
import { prizeOf } from '../kites/eight-prize-kites.js';
import { RIVALS } from '../rivals/eight-rooftop-cats.js';
import { menu } from './title.js';

export function openRivals(stage, { reached, choose }) {
  stage.innerHTML = `<div class="screen plain">${rooftopSky('day')}<h1>Choose a rival</h1><div class="roofs">${RIVALS.map((r, i) => `<button data-go="${r.id}" ${i < reached ? '' : 'disabled'}><kbd>${i + 1}</kbd>${catPortrait(r.look, 104, 'smug')}<b>${r.name}</b><i>${r.roof} \u00b7 ${r.life} life</i><span>${i < reached ? `${r.trick} Flies ${prizeOf(r).name.replace('The ', 'the ')}.` : 'Reach this roof in the festival'}</span></button>`).join('')}</div><button class="back" data-go="back">Back <kbd>Esc</kbd></button></div>`;
  return menu(stage.firstElementChild, choose, RIVALS.map((r) => r.id));
}
