// Moves cards. Each card keeps one element for life; giving it a new place makes it slide there with a
// little overshoot, and a card landing in a slot snaps with a squash.
import { CARD } from '../ui/table-places.js';

export function place(el, { x, y, turn = 0, scale = 1, z = 1 }, { delay = 0, quick = false } = {}) {
  el.style.transition = quick ? 'none' : '';
  el.style.transitionDelay = `${delay}ms`;
  el.style.zIndex = z;
  el.style.transform = `translate(${x - CARD.w / 2}px, ${y - CARD.h / 2}px) rotate(${turn}deg) scale(${scale})`;
}

export function snap(el) {
  el.firstElementChild.animate([{ scale: '1.14 0.9' }, { scale: '0.95 1.06' }, { scale: '1 1' }], { duration: 260, easing: 'ease-out' });
}

export const pause = (ms) => new Promise((done) => setTimeout(done, ms));
