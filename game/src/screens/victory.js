// The win: the sky turns gold, Button cheers, the loser's prize kite is yours to keep, the duel is added
// up in large figures, and on the festival three trinkets wait to be picked.
import { rooftopSky } from '../art/rooftop-sky.js';
import { trinketIcon } from '../art/trinket-icons.js';
import { BUTTON, catOnRoof } from '../art/cat-portraits.js';
import { confetti } from '../fx/paper-confetti.js';
import { sound } from '../audio/rooftop-sounds.js';
import { shortName } from '../rivals/eight-rooftop-cats.js';
import { lastLineHtml } from '../ui/the-last-line.js';
import { PRIZE_BY_ID } from '../kites/eight-prize-kites.js';
import { stillCard } from '../ui/kite-card.js';
import { menu } from './title.js';

export function showVictory(over, { duel, result, offers = [], prize = null, crowned = false, choose }) {
  const { tally, rival } = duel;
  over.innerHTML = `<div class="screen end win">${rooftopSky('gold', { ridge: 705, townBase: 715 })}
    <div class="cat-left">${catOnRoof(BUTTON, { size: 240, mood: 'glad' })}</div><div class="cat-right beaten">${catOnRoof(rival.look, { size: 220, mood: 'sad', flip: true })}</div>
    <h1>VICTORY!</h1><p class="sub">${crowned ? 'Every roof in town is yours!' : `${rival.name} is cut loose!`}</p>${prize ? wonHtml(duel, prize) : lastLineHtml(result)}
    <div class="score ${prize ? 'hidden' : ''}"><span>You</span><b class="up">${duel.you.life}</b><i>to</i><b class="down">0</b><span>${shortName(rival)}</span><em>${tally.cuts} cuts \u00b7 ${tally.combos} combos \u00b7 best hit ${tally.best}</em></div>
    ${offers.length ? `<div class="offers">${offers.map((t, i) => `<button data-go="${t.id}"><kbd>${i + 1}</kbd>${trinketIcon(t.art, 62)}<div><b>${t.name}</b><span>${t.text}</span></div></button>`).join('')}</div><h2>Pick a trinket too</h2>`
    : '<nav><button class="fly" data-go="again">Fly again <kbd>Enter</kbd></button><button data-go="back">Title <kbd>Esc</kbd></button></nav>'}</div>`;
  sound.win();
  confetti(over.firstElementChild, { count: 90, fall: true });
  return menu(over.firstElementChild, choose, offers.length ? offers.map((t) => t.id) : ['again']);
}

/** The prize kite, large in its gold frame, beside how the duel went. */
function wonHtml({ tally, you, round }, id) {
  const prize = PRIZE_BY_ID[id];
  const figures = [[you.life, 'life left'], [tally.dealt, 'damage'], [tally.cuts, 'cuts'], [tally.combos, 'combos'], [tally.best, 'best hit'], [round, 'rounds']];
  return `<div class="won"><div class="won-kite">${stillCard({ ...prize, prize: id })}</div>
    <div class="won-says"><small>YOU WON A PRIZE KITE</small><b>${prize.name}</b><span>${prize.text}</span><div class="figures">${figures.map(([n, what]) => `<div><b>${n}</b>${what}</div>`).join('')}</div></div></div>`;
}
