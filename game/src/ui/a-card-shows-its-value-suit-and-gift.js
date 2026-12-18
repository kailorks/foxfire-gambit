// Builds a card's element: a parchment face with the value large in both corners, the suit mark
// large in the middle, and the suit's gift on a coloured ribbon; behind it, the night-blue back with
// the fox-and-lantern crest. The two faces turn in 3D, so a card flips instead of blinking.
import { SUIT_BY_ID } from '../cards/four-suits-each-with-a-colour-shape-and-gift.js';
import { valueLabel } from '../cards/a-deck-holds-forty-cards-one-to-ten-per-suit.js';
import { suitGlyph } from '../art/suit-glyphs-drawn-in-svg.js';

const BACK = `<svg viewBox="0 0 100 140" class="crest" preserveAspectRatio="none">
  <rect x="6" y="6" width="88" height="128" rx="8" fill="none" stroke="#e7b75a" stroke-width="2.5"/>
  <rect x="11" y="11" width="78" height="118" rx="6" fill="none" stroke="#e7b75a" stroke-width="1" stroke-dasharray="3 3"/>
  <path d="M50 44L58 58L50 96L42 58Z" fill="#e7b75a"/><circle cx="50" cy="70" r="15" fill="none" stroke="#e7b75a" stroke-width="3"/>
  <path d="M34 50L30 32L44 44M66 50L70 32L56 44" fill="#e7b75a"/><circle cx="50" cy="70" r="6" fill="#ffdf8a"/>
  </svg>`;

export function cardFaceHtml(card) {
  const s = SUIT_BY_ID[card.suit], v = valueLabel(card.value);
  return `<div class="face front" style="--suit:${s.colour};--deep:${s.deep};--light:${s.light}">
      <div class="corner tl"><b>${v}</b>${suitGlyph(card.suit, 26)}</div>
      <div class="pip">${suitGlyph(card.suit, 66)}</div>
      <div class="corner br"><b>${v}</b>${suitGlyph(card.suit, 26)}</div>
      <div class="gift">${s.giftShort}</div>
    </div>`;
}

export function makeCardElement(card) {
  const el = document.createElement('div');
  el.className = `card suit-${card.suit}`;
  el.dataset.id = card.id;
  el.innerHTML = `<div class="turn">${cardFaceHtml(card)}<div class="face back">${BACK}</div></div>`;
  return el;
}

/** A still card for menus and screens (no flight): face up or down. */
export function stillCard(card, { down = false, small = false } = {}) {
  return `<div class="card still ${small ? 'small' : ''} suit-${card.suit} ${down ? 'down' : ''}"><div class="turn">${cardFaceHtml(card)}<div class="face back">${BACK}</div></div></div>`;
}
