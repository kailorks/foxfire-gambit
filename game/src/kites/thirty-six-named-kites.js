// The deck: thirty-six kites, 1 to 9 in each shape, every one with a name of its own. A kite's
// number is both its power in the sky and the string it takes to fly it.
import { SHAPES } from './four-shapes-of-kite.js';

const NAMES = {
  razor: ['Paper Scrap', 'Darning Needle', 'Papercut', 'Fishhook', 'Red Herring', 'Thornback', 'The Barber', 'Garden Shears', 'The Crimson Duchess'],
  box: ['Matchbox', 'Tea Chest', 'Birdcage', 'Letterbox', 'Toolbox', 'Wardrobe', 'Piano Crate', 'Strongroom', 'The Blue Elephant'],
  swallow: ['Fledgling', 'Jenny Wren', 'Greenfinch', 'Swift', 'Starling', 'Parakeet', 'Kestrel', 'Night Heron', 'The Jade Albatross'],
  sun: ['Coat Button', 'Lemon Slice', 'Ginger Biscuit', 'Daisy Chain', 'Pocket Watch', 'Tambourine', 'Sunflower', 'Brass Lion', 'The Golden Drum'],
};

export function kiteName(card) {
  return NAMES[card.shape][card.value - 1];
}

export function buildDeck(owner) {
  return SHAPES.flatMap((shape) => NAMES[shape.id].map((_, i) => ({ id: `${owner}-${shape.id}-${i + 1}`, owner, shape: shape.id, value: i + 1 })));
}

const ORDER = Object.fromEntries(SHAPES.map((shape, i) => [shape.id, i]));

/** Held low to high, so climbs and twins sit side by side. */
export function sortHand(hand) {
  return [...hand].sort((a, b) => a.value - b.value || ORDER[a.shape] - ORDER[b.shape]);
}
