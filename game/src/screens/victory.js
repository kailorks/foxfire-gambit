// The win: the sky turns gold, the rival's kites drift off, Button cheers, the score is laid out, and
// on the festival three trinkets wait to be picked.
import { rooftopSky } from '../art/rooftop-sky.js';
import { kitePicture } from '../art/kite-pictures.js';
import { trinketIcon } from '../art/trinket-icons.js';
import { BUTTON, catOnRoof } from '../art/cat-portraits.js';
import { confetti } from '../fx/paper-confetti.js';
import { sound } from '../audio/rooftop-sounds.js';
import { menu } from './title.js';

const ADRIFT = [['razor', 8, 70, 60, -24], ['box', 5, 1120, 50, 18], ['sun', 7, 1010, 190, -12], ['swallow', 6, 200, 210, 30]];

export function showVictory(over, { duel, offers = [], crowned = false, choose }) {
  const { tally } = duel;
  over.innerHTML = `<div class="screen end win">${rooftopSky('gold', { ridge: 705, townBase: 715 })}
    ${ADRIFT.map(([shape, value, x, y, turn]) => `<div class="adrift" style="left:${x}px;top:${y}px;rotate:${turn}deg">${kitePicture({ shape, value }, 110)}</div>`).join('')}
    <div class="cat-left">${catOnRoof(BUTTON, { size: 230, mood: 'glad' })}</div><div class="cat-right beaten">${catOnRoof(duel.rival.look, { size: 210, mood: 'sad', flip: true })}</div>
    <h1>VICTORY!</h1><p class="sub">${crowned ? 'Every roof in town is yours!' : `${duel.rival.name} is cut loose!`}</p>
    <div class="score"><div><b>${duel.you.life}</b>you</div><i>to</i><div><b>0</b>${duel.rival.name.split(' ').at(-1)}</div></div>
    <div class="facts"><span><b>${tally.cuts}</b> kites cut</span><span><b>${tally.best}</b> best cut</span><span><b>${tally.combos}</b> combos</span><span><b>${duel.round}</b> rounds</span></div>
    ${offers.length ? `<h2>Pick a trinket for your spool</h2><div class="offers">${offers.map((t, i) => `<button data-go="${t.id}"><kbd>${i + 1}</kbd>${trinketIcon(t.art, 66)}<b>${t.name}</b><span>${t.text}</span></button>`).join('')}</div>`
    : '<nav><button class="fly" data-go="again">Fly again <kbd>Enter</kbd></button><button data-go="back">Title <kbd>Esc</kbd></button></nav>'}</div>`;
  sound.win();
  confetti(over.firstElementChild, { count: 90, fall: true });
  return menu(over.firstElementChild, choose, offers.length ? offers.map((t) => t.id) : ['again']);
}
