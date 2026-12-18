// How to Fly: the round in four steps, the combos and shapes, and the keys, on one sheet of paper.
import { rooftopSky } from '../art/rooftop-sky.js';
import { COMBOS } from '../rules/line-combos.js';
import { SHAPES } from '../kites/four-shapes-of-kite.js';
import { shapeMark } from '../art/kite-pictures.js';
import { menu } from './title.js';

export function openRules(stage, { choose }) {
  stage.innerHTML = `<div class="screen plain">${rooftopSky('day')}<div class="paper sheet"><h1>How to Fly</h1>
    <ol><li><b>Your rival ties its line first</b>, five slots, face up. Some hide a kite in the cloud.</li>
    <li><b>Tie your kites</b> into the slots below. A kite\u2019s number is its pull <i>and</i> the string it costs. You get 18 string a round and can save 6; hands are dealt fresh.</li>
    <li><b>Let fly!</b> Slot by slot, the stronger kite cuts the weaker. The gap between them is the damage. Level kites tangle.</li>
    <li><b>An empty slot pulls 0</b>, so even a little kite is better than none. Cut all five for a sweep: 5 more.</li>
    <li><b>Three paws, once a duel each</b>: Tug swaps two rival kites, Gust steals the updraft, Knot adds 3 to one slot.</li>
    <li><b>Every cat flies a prize kite</b> with a rule of its own. Beat the cat and its kite is yours: one of your prizes joins your hand each round.</li></ol>
    <div class="two"><div><h3>Neighbours help each other</h3>${COMBOS.map((c) => `<p><b>${c.name}</b>, ${c.how}: <b>+${c.lift}</b> each</p>`).join('')}<p><b>Updraft</b>: +2 to both kites in its slot</p></div>
    <div><h3>Four shapes</h3>${SHAPES.map((s) => `<p>${shapeMark(s.id, 24)} <b>${s.name}</b> ${s.rule}</p>`).join('')}</div></div>
    <p class="keys">Click or drag, or use <kbd>1</kbd>\u2013<kbd>9</kbd> tie \u00b7 <kbd>Q W E R T</kbd> slot \u00b7 <kbd>Z</kbd> undo \u00b7 <kbd>A S D</kbd> paws \u00b7 <kbd>H</kbd> hint \u00b7 <kbd>Enter</kbd> fly \u00b7 <kbd>M</kbd> sound</p></div><button class="back" data-go="back">Back <kbd>Esc</kbd></button></div>`;
  return menu(stage.firstElementChild, choose, ['back']);
}
