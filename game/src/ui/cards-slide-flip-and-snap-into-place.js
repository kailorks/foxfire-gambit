// Keeps one element per card on the table and moves it, never rebuilds it: every layout gives each
// card a place (x, y, turn, face up or down, lift), and CSS transitions slide, tilt and flip it there.
// A card new to the table starts on its owner's deck; a card that leaves sails to the discard pile.
import { makeCardElement } from './a-card-shows-its-value-suit-and-gift.js';

export class CardTable {
  constructor(layer, decks) {
    this.layer = layer;
    this.decks = decks; // { you: {x, y}, foe: {x, y}, discard: {x, y} }
    this.els = new Map();
  }

  /** places: Map id -> { card, x, y, rot, up, z, lift, scale, cls } */
  arrange(places, { stagger = 0 } = {}) {
    let i = 0;
    for (const [id, p] of places) {
      let el = this.els.get(id);
      if (!el) {
        el = makeCardElement(p.card);
        const from = this.decks[p.card.id.startsWith('you') ? 'you' : 'foe'];
        el.style.transition = 'none';
        el.style.transform = transformOf({ x: from.x, y: from.y, rot: -8, scale: p.scale ?? 1 });
        el.classList.add('down');
        this.layer.appendChild(el);
        this.els.set(id, el);
        void el.offsetWidth;
        el.style.transition = '';
      }
      el.style.transitionDelay = stagger ? `${i * stagger}ms` : '0ms';
      el.style.transform = transformOf(p);
      el.style.zIndex = String(p.z ?? 10);
      el.classList.toggle('down', !p.up);
      el.classList.toggle('lifted', !!p.lift);
      el.className = el.className.replace(/\bmark-\S+/g, '').trim();
      if (p.cls) el.classList.add(...p.cls.split(' '));
      i++;
    }
    for (const [id, el] of this.els) {
      if (places.has(id)) continue;
      el.style.transitionDelay = '0ms';
      el.style.transform = transformOf({ ...this.decks.discard, rot: 20, scale: 0.6 });
      el.style.opacity = '0';
      this.els.delete(id);
      setTimeout(() => el.remove(), 700);
    }
  }

  clear() {
    this.layer.innerHTML = '';
    this.els.clear();
  }
}

function transformOf({ x, y, rot = 0, scale = 1, lift = 0 }) {
  return `translate(${x}px, ${y - (lift ? 30 : 0)}px) rotate(${rot}deg) scale(${scale})`;
}

export function wait(ms) {
  return new Promise((r) => setTimeout(r, ms));
}
