// Your deck, face down with its count, and your spent pile with the last kite to land on it.
import { cardBack, stillCard } from './kite-card.js';

export function pilesHtml({ deck, spent }) {
  const last = spent.at(-1);
  return `<div>${cardBack()}<span><b>${deck.length}</b>deck</span></div><div>${last ? stillCard(last) : ''}<span><b>${spent.length}</b>spent</span></div>`;
}
