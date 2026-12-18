// The deal: new cards leave the basket one after another, arc up to the hand and turn over on the way.
import { place } from './slide-and-snap.js';
import { flip } from './flip-a-card.js';

export function deal(elements, from, gap = 85) {
  elements.forEach(({ el, to, up }, i) => {
    place(el, from, { quick: true });
    flip(el, false);
    void el.offsetWidth;
    place(el, to, { delay: i * gap });
    if (up) setTimeout(() => flip(el, true), i * gap + 190);
  });
  return elements.length * gap + 560;
}
