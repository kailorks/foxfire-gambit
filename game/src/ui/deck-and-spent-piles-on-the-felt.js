// The piles at the edges of the felt: each duelist's draw deck (a stack of backs with the count) on
// the left, and their spent pile (the last card played, face up) on the right.
import { stillCard } from './a-card-shows-its-value-suit-and-gift.js';

function stack(count, label, cls) {
  const layers = Math.min(4, Math.ceil(count / 8));
  return `<div class="pile ${cls}">${Array.from({ length: layers }, (_, i) => `<div class="pile-layer" style="--k:${i}">${stillCard({ id: 'x', suit: 'moon', value: 1 }, { down: true, small: true })}</div>`).join('')}
    <span class="pile-count"><b>${count}</b> ${label}</span></div>`;
}

function spent(side, label, cls) {
  const top = side.discard[side.discard.length - 1];
  return `<div class="pile ${cls}">${top ? `<div class="pile-layer" style="--k:0">${stillCard(top, { small: true })}</div>` : '<div class="pile-empty"></div>'}
    <span class="pile-count"><b>${side.discard.length}</b> ${label}</span></div>`;
}

export function pilesHtml(duel) {
  return stack(duel.foe.deck.length, 'in deck', 'foe-deck') + spent(duel.foe, 'spent', 'foe-spent')
    + stack(duel.you.deck.length, 'in deck', 'you-deck') + spent(duel.you, 'spent', 'you-spent');
}
