// The four suits of the Foxfire deck. Each one is told apart three ways at once (colour, shape and
// the gift it adds to any strike it is part of), so a card reads at a glance even when it is tiny.
export const SUITS = [
  { id: 'ember', name: 'Ember', colour: '#e8542a', deep: '#a3260f', light: '#ffd2b8', gift: 'Burn', giftShort: '+1 DMG', giftText: 'each Ember card deals +1 damage' },
  { id: 'brook', name: 'Brook', colour: '#2d7fd0', deep: '#14467e', light: '#cfe5fb', gift: 'Mend', giftShort: '+1 HEAL', giftText: 'each Brook card heals you 1' },
  { id: 'thorn', name: 'Thorn', colour: '#33a04a', deep: '#185f28', light: '#cdeed2', gift: 'Sting', giftShort: '+1 BLEED', giftText: 'each Thorn card makes the rival bleed 1 at the next round' },
  { id: 'moon', name: 'Moon', colour: '#d9a315', deep: '#80600a', light: '#fbecc0', gift: 'Ward', giftShort: '+1 WARD', giftText: 'each Moon card blocks 1 damage this round' },
];

export const SUIT_BY_ID = Object.fromEntries(SUITS.map((suit) => [suit.id, suit]));

export function suitOf(card) {
  return SUIT_BY_ID[card.suit];
}
