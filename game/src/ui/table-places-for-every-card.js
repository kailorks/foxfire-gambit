// Where every card sits on the 1280 x 800 table: your hand fanned along the bottom, the rival's hand
// face down along the top, its omen face up on the felt below it, and your strike on the felt when
// it is played. Only positions here; the table moves the cards.
export const CARD_W = 116;
export const CARD_H = 164;
export const CENTRE_X = 610;

export function yourHandPlaces(hand, chosen, places, { centre = CENTRE_X, y = 598 } = {}) {
  const n = hand.length, gap = n > 7 ? 92 : 102;
  hand.forEach((card, i) => {
    const off = i - (n - 1) / 2;
    places.set(card.id, {
      card, up: true, lift: chosen.has(card.id), z: 20 + i,
      x: centre - CARD_W / 2 + off * gap, y: y + Math.abs(off) * Math.abs(off) * 1.5, rot: off * 2.2,
      cls: chosen.has(card.id) ? 'mark-chosen' : '',
    });
  });
}

export function rivalHandPlaces(hand, omenIds, places, { centre = CENTRE_X, y = -6, hidden = null } = {}) {
  const rest = hand.filter((c) => !omenIds.has(c.id));
  const n = rest.length;
  rest.forEach((card, i) => {
    const off = i - (n - 1) / 2;
    places.set(card.id, { card, up: false, z: 5 + i, x: centre - CARD_W / 2 + off * 62, y: y - Math.abs(off) * Math.abs(off) * 1.5, rot: -off * 2.4, scale: 0.66 });
  });
}

export function omenPlaces(cards, places, { centre = CENTRE_X, y = 138, hiddenId = null, scale = 0.8 } = {}) {
  const n = cards.length;
  cards.forEach((card, i) => {
    const off = i - (n - 1) / 2;
    const hidden = card.id === hiddenId;
    places.set(card.id, { card, up: !hidden, z: 30 + i, x: centre - CARD_W / 2 + off * 98, y, rot: off * 1.5, scale, cls: hidden ? 'mark-omen mark-hidden' : 'mark-omen' });
  });
}

export function strikePlaces(cards, places, { centre = CENTRE_X, y = 368, used = new Set() } = {}) {
  const n = cards.length;
  cards.forEach((card, i) => {
    const off = i - (n - 1) / 2;
    places.set(card.id, { card, up: true, z: 40 + i, x: centre - CARD_W / 2 + off * 104, y, rot: off * -1.2, scale: 0.86, cls: used.has(card.id) ? 'mark-strike' : 'mark-strike mark-kicker' });
  });
}

export const DECKS = {
  you: { x: CENTRE_X - CARD_W / 2, y: 900 },
  foe: { x: CENTRE_X - CARD_W / 2, y: -260 },
  discard: { x: -240, y: 330 },
};
