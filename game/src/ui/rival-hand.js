// The rival's hand: the kites it kept back, face down along the top of the sky, and its counts.
import { cardBack } from './kite-card.js';

export function rivalHandHtml({ foe, theirs }) {
  const kept = foe.hand.length - theirs.filter(Boolean).length;
  const backs = Array.from({ length: kept }, (_, i) => cardBack().replace('class="card', `style="--k:${i - (kept - 1) / 2}" class="card`)).join('');
  return `${backs}<p>Rival hand ${kept} \u00b7 deck ${foe.deck.length}</p>`;
}
