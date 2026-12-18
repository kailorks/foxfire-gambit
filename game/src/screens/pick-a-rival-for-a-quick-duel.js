// The rival board for a quick duel: all eight rivals with their life and quirk; the ones the road
// has not reached yet stay locked behind a padlock.
import { RIVALS } from '../rivals/eight-rivals-of-the-night-market.js';
import { portrait } from '../art/portraits-of-the-fox-and-its-rivals.js';

export function mountRivalBoard(stage, { reached = 1, onPick, onBack }) {
  const el = document.createElement('div');
  el.className = 'screen board-screen';
  el.innerHTML = `<div class="felt dim"></div><h2 class="board-title">Choose a rival</h2>
    <div class="board">${RIVALS.map((r, i) => {
      const open = i < Math.max(1, reached);
      return `<button class="rival-card ${open ? '' : 'locked'}" data-rival="${i}" ${open ? '' : 'disabled'}>
        <kbd>${i + 1}</kbd>${portrait(r.kind, r.fur, r.coat, 92)}<b>${r.name}</b><small>${r.title}</small>
        <span class="r-life">${r.life} life</span><span class="r-quirk">${open ? r.quirk : 'Reach it on the road'}</span></button>`;
    }).join('')}</div><button class="btn ghost big back" data-back>Back</button>`;
  stage.appendChild(el);
  el.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-rival]');
    if (b && !b.disabled) onPick(Number(b.dataset.rival));
    if (ev.target.closest('[data-back]')) onBack();
  });
  const onKey = (ev) => {
    if (!el.isConnected) return document.removeEventListener('keydown', onKey);
    const n = Number(ev.key);
    if (n >= 1 && n <= Math.max(1, reached)) onPick(n - 1);
    if (ev.key === 'Escape') onBack();
  };
  document.addEventListener('keydown', onKey);
  return el;
}
