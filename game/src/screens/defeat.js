// The loss: rain over the roofs, the rival grinning large, your last kite torn, how far you got, and
// the slot that cost you the most, so the next try starts with a lesson.
import { rooftopSky } from '../art/rooftop-sky.js';
import { kitePicture } from '../art/kite-pictures.js';
import { BUTTON, catOnRoof } from '../art/cat-portraits.js';
import { sound } from '../audio/rooftop-sounds.js';
import { menu } from './title.js';

export function showDefeat(over, { duel, result, roof = 0, choose }) {
  const { tally, rival } = duel;
  const worst = result?.slots.map((s, i) => ({ ...s, i })).filter((s) => s.winner === 'foe').sort((a, b) => b.damage - a.damage)[0];
  const torn = worst && result.mine.pulls[worst.i]?.kite;
  over.innerHTML = `<div class="screen end loss">${rooftopSky('storm', { ridge: 705, townBase: 715 })}
    <div class="torn one">${kitePicture(torn ?? { shape: 'razor', value: 5 }, 150)}</div><div class="torn two">${kitePicture(torn ?? { shape: 'razor', value: 5 }, 150)}</div>
    <div class="cat-left beaten">${catOnRoof(BUTTON, { size: 210, mood: 'sad' })}</div><div class="cat-right">${catOnRoof(rival.look, { size: 250, mood: 'smug', flip: true })}</div>
    <h1>DEFEAT</h1><p class="sub">${rival.name} cut your line.</p><p class="boast">\u201c${rival.boast}\u201d</p>
    <div class="score"><div><b>0</b>you</div><i>to</i><div><b>${duel.foe.life}</b>${rival.name.split(' ').at(-1)}</div></div>
    <div class="facts"><span><b>${tally.cuts}</b> kites cut</span><span><b>${tally.dealt}</b> damage dealt</span><span><b>${duel.round}</b> rounds</span>${roof ? `<span>roof <b>${roof}</b> of 8</span>` : ''}</div>
    ${worst ? `<p class="lesson">Hardest hit: slot ${worst.i + 1} took <b>${worst.damage}</b> in the last round.</p>` : ''}
    <nav><button class="fly" data-go="again">Try again <kbd>Enter</kbd></button><button data-go="back">Title <kbd>Esc</kbd></button></nav></div>`;
  sound.lose();
  return menu(over.firstElementChild, choose, ['again']);
}
