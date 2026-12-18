// The win: the sky turns gold, the line that did it hangs over the roofs, Button cheers, the score is
// laid out, and on the festival three trinkets wait to be picked.
import { rooftopSky } from '../art/rooftop-sky.js';
import { trinketIcon } from '../art/trinket-icons.js';
import { BUTTON, catOnRoof } from '../art/cat-portraits.js';
import { confetti } from '../fx/paper-confetti.js';
import { sound } from '../audio/rooftop-sounds.js';
import { shortName } from '../rivals/eight-rooftop-cats.js';
import { lastLineHtml } from '../ui/the-last-line.js';
import { menu } from './title.js';

export function showVictory(over, { duel, result, offers = [], crowned = false, choose }) {
  const { tally, rival } = duel;
  over.innerHTML = `<div class="screen end win">${rooftopSky('gold', { ridge: 705, townBase: 715 })}
    <div class="cat-left">${catOnRoof(BUTTON, { size: 240, mood: 'glad' })}</div><div class="cat-right beaten">${catOnRoof(rival.look, { size: 220, mood: 'sad', flip: true })}</div>
    <h1>VICTORY!</h1><p class="sub">${crowned ? 'Every roof in town is yours!' : `${rival.name} is cut loose!`}</p>${lastLineHtml(result)}
    <div class="score"><span>You</span><b class="up">${duel.you.life}</b><i>to</i><b class="down">0</b><span>${shortName(rival)}</span><em>${tally.cuts} cuts \u00b7 ${tally.combos} combos \u00b7 best hit ${tally.best}</em></div>
    ${offers.length ? `<div class="offers">${offers.map((t, i) => `<button data-go="${t.id}"><kbd>${i + 1}</kbd>${trinketIcon(t.art, 62)}<div><b>${t.name}</b><span>${t.text}</span></div></button>`).join('')}</div><h2>Pick a trinket for the next roof</h2>`
    : '<nav><button class="fly" data-go="again">Fly again <kbd>Enter</kbd></button><button data-go="back">Title <kbd>Esc</kbd></button></nav>'}</div>`;
  sound.win();
  confetti(over.firstElementChild, { count: 90, fall: true });
  return menu(over.firstElementChild, choose, offers.length ? offers.map((t) => t.id) : ['again']);
}
