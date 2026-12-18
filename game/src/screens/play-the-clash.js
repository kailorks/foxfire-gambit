// Plays the clash out left to right: the cloud lifts, the winner of each slot lunges and cuts, the
// loser flutters off in halves, and the damage flies to the cat it belongs to.
import { SLOT_X } from '../ui/table-places.js';
import { cloudOver } from '../fx/flip-a-card.js';
import { cutLoose, lunge, slash } from '../fx/cut-a-kite-loose.js';
import { throwNumber } from '../fx/flying-damage.js';
import { shout } from '../fx/burst-banner.js';
import { confetti } from '../fx/paper-confetti.js';
import { cutsTwice, prizeMoment } from '../fx/prize-flare.js';
import { pause } from '../fx/slide-and-snap.js';
import { sound } from '../audio/rooftop-sounds.js';

const CAT = { foe: [170, 150], you: [170, 620] };

export async function playClash({ at, duel, result, elementOf, showLife }) {
  for (const i of duel.clouded) if (result.theirs.pulls[i]) cloudOver(elementOf(result.theirs.pulls[i].kite), false);
  if (duel.clouded.length) await pause(450);
  let cuts = 0;
  for (const [i, slot] of result.slots.entries()) {
    const mine = result.mine.pulls[i], theirs = result.theirs.pulls[i];
    if (!mine && !theirs) continue;
    if (slot.winner === 'none') {
      sound.tangle();
      shout(at.fx, { text: 'Tangle', x: SLOT_X[i], y: 256, tone: 'plain small', hold: 350 });
      await pause(380);
      continue;
    }
    const won = slot.winner === 'you', [top, under] = won ? [mine, theirs] : [theirs, mine];
    if (top.kite.prize) await prizeMoment(at.fx, top.kite, SLOT_X[i], elementOf(top.kite));
    lunge(elementOf(top.kite), won);
    await pause(150);
    slash(at.fx, SLOT_X[i], won ? 130 : 382);
    if (under) cutLoose(elementOf(under.kite), at.cards);
    if (top.kite.double) cutsTwice(at.fx, SLOT_X[i], won ? 130 : 382);
    if (won) sound.cut(cuts++);
    else sound.hurt();
    const hit = won ? 'foe' : 'you';
    if (slot.damage) {
      throwNumber(at.fx, { text: `\u2212${slot.damage}`, from: [SLOT_X[i], 256], to: CAT[hit], tone: won ? 'good' : 'bad' });
      setTimeout(() => { showLife(hit, -slot.damage); at[won ? 'rival' : 'you'].animate([{ translate: '0 0' }, { translate: '-9px 0' }, { translate: '7px 0' }, { translate: '0 0' }], 220); }, 780);
    }
    if (slot.mend) setTimeout(() => showLife(won ? 'you' : 'foe', slot.mend), 900);
    await pause(430);
  }
  if (result.cuts >= 3) {
    if (result.sweep) showLife('foe', -result.sweep);
    confetti(at.fx, { x: 630, y: 280, count: result.sweep ? 130 : 60, spread: 1.3 });
    shout(at.fx, { text: result.sweep ? 'CLEAN SWEEP!' : `${result.cuts} CUTS!`, sub: result.sweep ? `+${result.sweep} damage` : 'right out of the sky' });
    sound.combo(result.cuts);
    await pause(700);
  }
  if (result.ninthLife) shout(at.fx, { text: 'Ninth life!', sub: `back on your paws with ${result.ninthLife}` });
  await pause(750);
}
