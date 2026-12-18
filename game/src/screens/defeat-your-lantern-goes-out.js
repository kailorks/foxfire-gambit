// The loss: the table darkens, the rival's portrait looms with its parting words, YOUR LANTERN WENT
// OUT in cold letters, how far you got, and the way back in.
import { portrait } from '../art/portraits-of-the-fox-and-its-rivals.js';
import { sounds } from '../audio/card-sounds-made-on-the-fly.js';

export function showDefeat(overlay, { duel, reach = 0, onRetry, onTitle }) {
  const r = duel.rival, snuffs = duel.history.filter((h) => h.snuff).length;
  overlay.innerHTML = `<div class="end-card lose">
    <div class="smoke"></div>
    <div class="end-face looming">${portrait(r.kind, r.fur, r.coat, 130)}</div>
    <h2 class="end-title">Your lantern<br>went out</h2>
    <p class="end-sub">\u201c${r.line}\u201d <span>\u2014 ${r.name}</span></p>
    <div class="end-stats"><span><b>${duel.round}</b> rounds</span><span><b>${snuffs}</b> omens snuffed</span><span><b>${Math.max(0, duel.foe.life)}</b> life it kept</span>${reach ? `<span>reached duel <b>${reach}</b> of 8</span>` : ''}</div>
    <div class="end-buttons"><button class="btn gold big" data-end="retry"><kbd>\u21b5</kbd> Try again</button><button class="btn ghost big" data-end="title">Title</button></div>
  </div>`;
  sounds.lose();
  overlay.onclick = (ev) => {
    if (ev.target.closest('[data-end=retry]')) onRetry?.();
    if (ev.target.closest('[data-end=title]')) onTitle?.();
  };
  overlay.onkey = (key) => {
    if (key === 'Enter') onRetry?.();
    if (key === 'Escape') onTitle?.();
  };
}
