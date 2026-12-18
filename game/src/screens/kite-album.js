// The Kite Album: all thirty-six kites, a row to each shape, with what the shape gives.
import { rooftopSky } from '../art/rooftop-sky.js';
import { SHAPES } from '../kites/four-shapes-of-kite.js';
import { stillCard } from '../ui/kite-card.js';
import { menu } from './title.js';

export function openAlbum(stage, { choose }) {
  stage.innerHTML = `<div class="screen plain album">${rooftopSky('day')}<h1>Kite Album</h1>${SHAPES.map((s) => `<div class="album-row"><div class="album-shape" style="background:${s.colour}"><b>${s.name}</b><span>${s.rule}</span></div>${Array.from({ length: 9 }, (_, i) => stillCard({ shape: s.id, value: i + 1 })).join('')}</div>`).join('')}<button class="back" data-go="back">Back <kbd>Esc</kbd></button></div>`;
  return menu(stage.firstElementChild, choose, ['back']);
}
