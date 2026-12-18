// A flier: a deck, a hand, a spent pile, a life total and a spool of string. Every kite flown costs its
// number in string; what is left on the spool, up to a limit, winds on to the next round. Hands do not
// carry over, so the string you save is the only thing you can plan ahead with.
import { buildDeck } from '../kites/thirty-six-named-kites.js';
import { prizeThisRound } from '../kites/eight-prize-kites.js';
import { shuffle } from '../kites/seeded-shuffle.js';
import { sumFlag } from '../rules/trinket-flags.js';

export const HAND = 7;
export const STRING = 18;
export const CARRY = 6;

export function makeFlier({ owner, name, life, max = life, tricks = [], prizes = [], extraString = 0, chance }) {
  return {
    owner, name, life, max, tricks, prizes, chance, hand: [], spent: [], string: 0, ninthLifeUsed: false,
    deck: shuffle(buildDeck(owner), chance),
    handSize: HAND + sumFlag(tricks, 'hand'),
    spool: STRING + extraString + sumFlag(tricks, 'string'),
    carry: CARRY + sumFlag(tricks, 'carry'),
  };
}

/** Fills the hand from the deck, then adds this round's prize kite on top. */
export function drawHand(flier, round) {
  drawToFull(flier);
  const prize = prizeThisRound(flier.owner, flier.prizes, round);
  if (prize) flier.hand.push(prize);
}

function drawToFull(flier) {
  while (flier.hand.length < flier.handSize) {
    if (!flier.deck.length) {
      if (!flier.spent.length) return;
      flier.deck = shuffle(flier.spent, flier.chance);
      flier.spent = [];
    }
    flier.hand.push(flier.deck.pop());
  }
}

export function windSpool(flier, leftOver) {
  flier.string = flier.spool + Math.min(leftOver, flier.carry);
}

/** The round is over: flown or not, the dealt hand goes to the spent pile. Prize kites go back in their box. */
export function spendHand(flier) {
  flier.spent.push(...flier.hand.filter((kite) => !kite.prize));
  flier.hand = [];
}
