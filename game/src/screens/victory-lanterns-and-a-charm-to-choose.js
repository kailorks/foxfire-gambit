// The win: lanterns float up off the felt, VICTORY lands in big gold letters, the duel's numbers
// are counted out, and on the road three charms are laid face up to choose from.
import { markGlyph } from '../art/suit-glyphs-drawn-in-svg.js';
import { portrait } from '../art/portraits-of-the-fox-and-its-rivals.js';
import { sounds } from '../audio/card-sounds-made-on-the-fly.js';

export function showVictory(overlay, { duel, offers = [], roadDone = false, step = 0, onChoose, onTitle }) {
  const r = duel.rival, snuffs = duel.history.filter((h) => h.snuff).length;
  overlay.innerHTML = `<div class="end-card win">
    <div class="sky">${Array.from({ length: 22 }, (_, i) => `<i style="--i:${i};--x:${(i * 37) % 100}%;--d:${(i * 13) % 9 * 0.35}s"></i>`).join('')}</div>
    <div class="end-face fallen">${portrait(r.kind, r.fur, r.coat, 110)}</div>
    <h2 class="end-title">Victory!</h2>
    <p class="end-sub">${r.name} is snuffed out${roadDone ? ': the Night Market is yours.' : '.'}</p>
    <div class="end-stats"><span><b>${duel.round}</b> rounds</span><span><b>${snuffs}</b> omens snuffed</span><span><b>${duel.you.life}</b> life left</span></div>
    ${offers.length ? `<div class="offer-head">Take a charm for the road <small>(duel ${step + 1} of 8 next)</small></div>
      <div class="offers">${offers.map((c, i) => `<button class="charm-card" data-charm="${c.id}"><kbd>${i + 1}</kbd>${markGlyph(c.icon, 46)}<b>${c.name}</b><span>${c.text}</span></button>`).join('')}</div>`
      : `<div class="end-buttons"><button class="btn gold big" data-end="title">Back to the market</button></div>`}
  </div>`;
  sounds.win();
  overlay.onclick = (ev) => {
    const c = ev.target.closest('[data-charm]');
    if (c) onChoose?.(c.dataset.charm);
    if (ev.target.closest('[data-end=title]')) onTitle?.();
  };
  overlay.onkey = (key) => {
    if (offers[Number(key) - 1]) onChoose?.(offers[Number(key) - 1].id);
    if (!offers.length && key === 'Enter') onTitle?.();
  };
}
