// What the rival intends, in a few large words: the combo it flies, what its prize kite will do and where,
// the slot it guards because you cut it there last round, and the weak spot to go for.
import { intentOf } from '../rivals/what-the-rival-intends.js';
import { theirWeighed } from '../duel/the-duel-round-by-round.js';

export function intentHtml(duel) {
  const intent = intentOf(duel, theirWeighed(duel));
  const reads = intent.guards >= 0 ? `Reads you, guards slot <b class="bad">${intent.guards + 1}</b>` : intent.worried ? 'Worried: braces and mends' : 'Watching where you cut';
  return `<h3>Rival intends</h3><p class="plan">${intent.plan}</p>${intent.prize ? `<p class="prized">\u2605 Slot ${intent.prize.slot + 1} ${intent.prize.warn}</p>` : ''}<p>${reads}</p><p>Weak spot: slot <b class="good">${intent.weak + 1}</b> (${intent.weakPower})</p>`;
}
