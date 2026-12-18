// One side of the table: a shuffled deck of their own, a hand, a discard pile and a lantern (life).
// Ward lasts one round; bleed waits for the start of the next round.
import { buildDeck } from '../cards/a-deck-holds-forty-cards-one-to-ten-per-suit.js';
import { shuffle } from '../cards/seeded-random-so-every-deal-replays.js';
import { flag } from '../charms/twenty-four-charms-found-on-the-road.js';

export const HAND_SIZE = 7;
export const SWAP_SIZE = 3;

export function makeDuelist({ owner, name, life, maxLife, mods = [], random }) {
  return {
    owner, name, life, maxLife: maxLife ?? life, mods,
    deck: shuffle(buildDeck(owner), random), hand: [], discard: [],
    ward: 0, bleed: 0, swapsLeft: 0, secondWindUsed: false, struck: 0,
    handSize: HAND_SIZE + flag(mods, 'handSize'),
    swapSize: SWAP_SIZE + flag(mods, 'swapSize'),
    swapsPerRound: 1 + flag(mods, 'swaps'),
  };
}

/** Draws one card, shuffling the discard pile back in when the deck runs dry. */
export function drawOne(side, random) {
  if (side.deck.length === 0) {
    side.deck = shuffle(side.discard, random);
    side.discard = [];
  }
  const card = side.deck.pop();
  if (card) side.hand.push(card);
  return card;
}

export function drawUpToFull(side, random) {
  const drawn = [];
  while (side.hand.length < side.handSize) {
    const card = drawOne(side, random);
    if (!card) break;
    drawn.push(card);
  }
  return drawn;
}

/** Moves the named cards from the hand to the discard pile and returns them. */
export function letGo(side, ids) {
  const gone = side.hand.filter((c) => ids.includes(c.id));
  side.hand = side.hand.filter((c) => !ids.includes(c.id));
  side.discard.push(...gone);
  return gone;
}
