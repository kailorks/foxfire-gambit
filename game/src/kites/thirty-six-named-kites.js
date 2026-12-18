// The deck: thirty-six kites, 1 to 9 in each shape, every one with a name of its own. A kite's
// number is both its pull in the sky and the string it takes to fly it.
import { SHAPE_BY_ID, SHAPES } from './four-shapes-of-kite.js';

export function kiteName(card) {
  return card.name ?? SHAPE_BY_ID[card.shape].kites[card.value - 1];
}

export function buildDeck(owner) {
  return SHAPES.flatMap((shape) => shape.kites.map((_, i) => ({ id: `${owner}-${shape.id}-${i + 1}`, owner, shape: shape.id, value: i + 1 })));
}

const ORDER = Object.fromEntries(SHAPES.map((shape, i) => [shape.id, i]));

/** Held low to high, so climbs and twins sit side by side. */
export function sortHand(hand) {
  return [...hand].sort((a, b) => a.value - b.value || ORDER[a.shape] - ORDER[b.shape]);
}
