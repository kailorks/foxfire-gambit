// Before striking you may swap: let up to three chosen cards go and draw as many fresh ones. Once a
// round, unless a charm says more.
import { drawOne, letGo } from './a-duelist-brings-a-deck-a-hand-and-a-lantern.js';

export function canSwap(duel, ids) {
  const you = duel.you;
  return !duel.over && you.swapsLeft > 0 && ids.length > 0 && ids.length <= you.swapSize;
}

export function swapCards(duel, ids) {
  if (!canSwap(duel, ids)) return null;
  const you = duel.you;
  const gone = letGo(you, ids);
  const drawn = gone.map(() => drawOne(you, duel.random)).filter(Boolean);
  you.swapsLeft--;
  return { gone, drawn };
}
