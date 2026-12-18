// The loss: rain over the roofs, the rival grinning large, your last line with its torn kites, how far
// you got, and the slot that cost you the most, so the next try starts with a lesson.
import { rooftopSky } from '../art/rooftop-sky.js';
import { BUTTON, catOnRoof } from '../art/cat-portraits.js';
import { sound } from '../audio/rooftop-sounds.js';
import { shortName } from '../rivals/eight-rooftop-cats.js';
import { lastLineHtml } from '../ui/the-last-line.js';
import { menu } from './title.js';

export function showDefeat(over, { duel, result, roof = 0, choose }) {
  const { tally, rival } = duel;
  const worst = result.slots.map((s, i) => ({ ...s, i })).filter((s) => s.winner === 'foe').sort((a, b) => b.damage - a.damage)[0];
  over.innerHTML = `<div class="screen end loss">${rooftopSky('storm', { ridge: 705, townBase: 715 })}
    <div class="cat-left beaten">${catOnRoof(BUTTON, { size: 220, mood: 'sad' })}</div><div class="cat-right">${catOnRoof(rival.look, { size: 260, mood: 'smug', flip: true })}</div>
    <h1>DEFEAT</h1><p class="sub">${rival.name} cut your line.</p>${lastLineHtml(result)}
    <div class="score"><span>You</span><b class="down">0</b><i>to</i><b class="up">${duel.foe.life}</b><span>${shortName(rival)}</span><em>${tally.cuts} cuts \u00b7 ${tally.dealt} damage \u00b7 ${roof ? `roof ${roof} of 8` : `${duel.round} rounds`}</em></div>
    ${worst ? `<p class="lesson">Slot ${worst.i + 1} cost you <b>${worst.damage}</b>. Try a Box there, or Tug it aside.</p>` : ''}
    <nav><button class="fly" data-go="again">Try again <kbd>Enter</kbd></button><button data-go="back">Title <kbd>Esc</kbd></button></nav></div>`;
  sound.lose();
  return menu(over.firstElementChild, choose, ['again']);
}
