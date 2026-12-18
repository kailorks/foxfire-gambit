// Seeded chance: one seed always deals the same duel, which keeps the Daily Wind the same for all.
export function seededChance(seed) {
  let state = typeof seed === 'string' ? hash(seed) : seed >>> 0;
  return () => {
    state = (state + 0x9e3779b9) >>> 0;
    let z = state;
    z = Math.imul(z ^ (z >>> 16), 0x21f0aaad);
    z = Math.imul(z ^ (z >>> 15), 0x735a2d97);
    return ((z ^ (z >>> 15)) >>> 0) / 4294967296;
  };
}

export function hash(text) {
  let h = 5381;
  for (const letter of text) h = (Math.imul(h, 33) ^ letter.codePointAt(0)) >>> 0;
  return h;
}

export function shuffle(cards, chance) {
  const pile = cards.slice();
  for (let i = pile.length; i > 1; i--) {
    const j = Math.floor(chance() * i);
    [pile[i - 1], pile[j]] = [pile[j], pile[i - 1]];
  }
  return pile;
}
