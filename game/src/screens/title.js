// The title: the two cats on their roofs, a line of kites flying between them, the name across the
// sky, the one-line rule, the menu, the eight rivals and true counts of what is in the game.
import { rooftopSky } from '../art/rooftop-sky.js';
import { BUTTON, catOnRoof, catPortrait } from '../art/cat-portraits.js';
import { SHAPES } from '../kites/four-shapes-of-kite.js';
import { RIVALS, shortName } from '../rivals/eight-rooftop-cats.js';
import { TRINKETS } from '../festival/twenty-four-trinkets.js';
import { PRIZES } from '../kites/eight-prize-kites.js';
import { PAWS } from '../paws/three-paws-once-a-duel.js';
import { stillCard } from '../ui/kite-card.js';
import { wakeSound } from '../audio/rooftop-sounds.js';

const FAN = [{ shape: 'razor', value: 9 }, { shape: 'box', value: 7 }, { ...PRIZES[7], prize: 'crown' }, { shape: 'swallow', value: 8 }, { shape: 'sun', value: 9 }];

export function openTitle(stage, { reached, choose }) {
  stage.innerHTML = `<div class="screen title">${rooftopSky('day', { ridge: 640, townBase: 650 })}
    <svg class="title-string" viewBox="0 0 1280 800"><path d="M190 560Q330 420 470 330T820 300Q960 330 1095 540" fill="none" stroke="#d3281d" stroke-width="4"/></svg>
    <div class="cat-left">${catOnRoof(BUTTON, { size: 250, mood: 'glad' })}</div><div class="cat-right">${catOnRoof(RIVALS[7].look, { size: 250, mood: 'smug', flip: true })}</div>
    <h1>CUT LOOSE</h1><p class="tag">A kite-fighting card duel on the rooftops</p>
    <div class="fan">${FAN.map((kite, i) => `<div style="--i:${i}">${stillCard(kite)}</div>`).join('')}</div>
    <p class="hook">Your rival ties its line first. <b>Cut it loose and keep its prize kite!</b></p>
    <nav><button class="fly" data-go="festival">Wind Festival <kbd>1</kbd></button><button data-go="quick">Quick Flight <kbd>2</kbd></button><button data-go="daily">Daily Wind <kbd>3</kbd></button><button data-go="album">Kite Album <kbd>4</kbd></button><button data-go="rules">How to Fly <kbd>5</kbd></button></nav>
    <div class="rivals">${RIVALS.map((r, i) => `<div class="${i < reached ? 'met' : ''}">${catPortrait(r.look, 70, 'smug')}<span>${shortName(r)}</span></div>`).join('')}</div>
    <p class="counts">${SHAPES.length * 9} kites \u00b7 ${RIVALS.length} rivals \u00b7 ${PRIZES.length} prize kites \u00b7 ${TRINKETS.length} trinkets \u00b7 ${PAWS.length} paws</p></div>`;
  return menu(stage.firstElementChild, choose, ['festival', 'quick', 'daily', 'album', 'rules']);
}

/** Wires a screen's data-go buttons, with 1 to 9 as their keys and Enter for the first. */
export function menu(root, choose, keys = []) {
  const go = (what) => { wakeSound(); choose(what); };
  root.addEventListener('click', (ev) => { const b = ev.target.closest('[data-go]'); if (b && !b.disabled) go(b.dataset.go); });
  const onKey = (ev) => {
    if (!root.isConnected) return document.removeEventListener('keydown', onKey);
    const what = ev.key === 'Enter' ? keys[0] : ev.key === 'Escape' ? 'back' : keys[ev.key - 1];
    if (what && root.querySelector(`[data-go="${what}"]:not(:disabled)`)) go(what);
  };
  document.addEventListener('keydown', onKey);
  return root;
}
