// The title screen: the name in lantern letters, a fan of one card per suit with what each suit
// gives, the eight rivals waiting along the road, the menu, and a line of honest counts.
import { SUITS } from '../cards/four-suits-each-with-a-colour-shape-and-gift.js';
import { RIVALS } from '../rivals/eight-rivals-of-the-night-market.js';
import { CHARMS } from '../charms/twenty-four-charms-found-on-the-road.js';
import { PATTERNS } from '../rules/thirteen-patterns-from-loose-card-to-royal-run.js';
import { foxPortrait, portrait } from '../art/portraits-of-the-fox-and-its-rivals.js';
import { stillCard } from '../ui/a-card-shows-its-value-suit-and-gift.js';
import { wakeAudio } from '../audio/card-sounds-made-on-the-fly.js';

export function mountTitle(stage, { best = 0, onPick }) {
  const el = document.createElement('div');
  el.className = 'screen title-screen';
  const fan = SUITS.map((s, i) => `<div class="fan-card" style="--i:${i}">${stillCard({ id: `t-${s.id}`, suit: s.id, value: [7, 8, 9, 10][i] })}<span class="fan-label" style="color:${s.light}">${s.name}<small>${s.gift} ${s.giftShort.toLowerCase()}</small></span></div>`).join('');
  el.innerHTML = `
    <div class="felt dim"></div>
    <div class="garland">${Array.from({ length: 9 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>
    <div class="title-left">
      <div class="logo"><span class="logo-fox">${foxPortrait(120)}</span><h1>Foxfire<br>Gambit</h1></div>
      <p class="hook">The rival shows its strike first. <b>Answer with a better pattern to snuff it.</b></p>
      <nav class="menu">
        <button class="btn gold big" data-go="road"><kbd>1</kbd> Night Market Road <small>8 duels, carry your lantern</small></button>
        <button class="btn ghost big" data-go="quick"><kbd>2</kbd> Quick Duel <small>any rival you have reached</small></button>
        <button class="btn ghost big" data-go="daily"><kbd>3</kbd> Daily Duel <small>one seeded deal for everyone</small></button>
        <button class="btn ghost big" data-go="rules"><kbd>4</kbd> How to Play</button>
      </nav>
      ${best ? `<div class="best">Best reach: duel ${best} of 8</div>` : ''}
    </div>
    <div class="title-fan">${fan}</div>
    <div class="title-rivals">${RIVALS.map((r, i) => `<div class="mini-rival ${i < best ? 'met' : ''}">${portrait(r.kind, r.fur, r.coat, 62)}<span>${r.name.replace('The ', '')}</span></div>`).join('')}</div>
    <div class="counts">40-card deck \u00b7 4 suits \u00b7 ${PATTERNS.length} patterns \u00b7 ${RIVALS.length} rivals \u00b7 ${CHARMS.length} charms \u00b7 3 modes</div>`;
  stage.appendChild(el);
  const go = (what) => { wakeAudio(); onPick(what); };
  el.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-go]');
    if (b) go(b.dataset.go);
  });
  const onKey = (ev) => {
    if (!el.isConnected) return document.removeEventListener('keydown', onKey);
    const pick = { 1: 'road', 2: 'quick', 3: 'daily', 4: 'rules', Enter: 'road' }[ev.key];
    if (pick) go(pick);
  };
  document.addEventListener('keydown', onKey);
  return el;
}
