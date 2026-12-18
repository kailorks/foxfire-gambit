// The hands on the table: clicking and dragging kites, aiming a paw, and the keys, all turned into
// calls on one set of moves.
import { slotAt } from '../ui/table-places.js';
import { place } from '../fx/slide-and-snap.js';
import { PAWS } from '../paws/three-paws-once-a-duel.js';

export function listenToTable({ root, at, elementOf }, duel, moves) {
  let drag = null;
  const stagePoint = (ev) => {
    const box = root.getBoundingClientRect();
    return [((ev.clientX - box.left) / box.width) * 1280, ((ev.clientY - box.top) / box.height) * 800];
  };
  const kiteAt = (target) => duel.you.hand.find((kite) => kite.id === target.closest?.('.card')?.dataset.id);

  root.addEventListener('pointerdown', (ev) => {
    const kite = kiteAt(ev.target);
    if (moves.isBusy() || !kite || ev.button) return;
    drag = { kite, start: stagePoint(ev), moved: false };
  });
  root.addEventListener('pointermove', (ev) => {
    if (!drag) return;
    const [x, y] = stagePoint(ev);
    if (!drag.moved && Math.hypot(x - drag.start[0], y - drag.start[1]) < 8) return;
    drag.moved = true;
    place(elementOf(drag.kite), { x, y, turn: (x - drag.start[0]) * 0.02, scale: 1, z: 120 }, { quick: true });
    root.querySelectorAll('.slot').forEach((el, i) => el.classList.toggle('target', i === slotAt(x, y)));
  });
  root.addEventListener('pointerup', (ev) => {
    if (!drag) return;
    const { kite, moved } = drag, slot = slotAt(...stagePoint(ev)), from = duel.mine.indexOf(kite);
    drag = null;
    if (moved && slot >= 0) moves.tie(kite, slot);
    else if (from >= 0) moves.takeBack(from);
    else if (moved) moves.settle();
    else moves.tie(kite);
  });
  root.addEventListener('click', (ev) => {
    const hit = (name) => ev.target.closest(`[data-${name}]`)?.dataset[name];
    if (hit('aim')) moves.pawAt(Number(hit('aim')));
    else if (hit('paw')) moves.aim(hit('paw'));
    else if (hit('do')) moves[hit('do')]();
  });

  function onKey(ev) {
    if (!root.isConnected) return document.removeEventListener('keydown', onKey);
    if (at.over.childElementCount || ev.ctrlKey || ev.metaKey || ev.repeat) return;
    const key = ev.key.toLowerCase(), slot = key.length === 1 ? 'qwert'.indexOf(key) : -1, paw = PAWS.find((p) => p.key === key);
    if (key >= '1' && key <= '9') moves.tieNth(Number(key) - 1);
    else if (slot >= 0) moves.pickSlot(slot);
    else if (paw) moves.aim(paw.id);
    else if (key === 'escape') moves.aim(null);
    else moves[{ enter: 'fly', h: 'hint', z: 'undo' }[key]]?.();
  }
  document.addEventListener('keydown', onKey);
}
