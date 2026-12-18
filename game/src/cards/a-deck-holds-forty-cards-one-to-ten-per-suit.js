// A Foxfire deck: the values 1 to 10 in each of the four suits, forty cards. Every duelist brings
// their own deck to the table, so card ids carry the owner's prefix.
import { SUITS } from './four-suits-each-with-a-colour-shape-and-gift.js';

export const LOWEST = 1;
export const HIGHEST = 10;

export function buildDeck(owner = 'you') {
  const cards = [];
  for (const suit of SUITS) {
    for (let value = LOWEST; value <= HIGHEST; value++) cards.push({ id: `${owner}-${suit.id}-${value}`, suit: suit.id, value });
  }
  return cards;
}

export function valueLabel(value) {
  return value === 1 ? 'A' : String(value);
}

/** Sorts a hand the way a player holds it: by value, then by suit, so runs and pairs sit side by side. */
export function sortHand(cards) {
  const order = { ember: 0, brook: 1, thorn: 2, moon: 3 };
  return [...cards].sort((a, b) => a.value - b.value || order[a.suit] - order[b.suit]);
}
