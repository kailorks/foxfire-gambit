// Starting a duel and opening each round: both draw up to a full hand, last round's bleeding is
// paid, round wards are set, and the rival lays down its omen face up for you to answer.
import { seededRandom } from '../cards/seeded-random-so-every-deal-replays.js';
import { flag } from '../charms/twenty-four-charms-found-on-the-road.js';
import { chooseOmen } from '../rivals/the-rival-chooses-its-omen.js';
import { drawUpToFull, makeDuelist } from './a-duelist-brings-a-deck-a-hand-and-a-lantern.js';

export function startDuel({ seed = 1, rival, youLife = 40, youMax = 40, charms = [] }) {
  const random = seededRandom(seed);
  const duel = {
    seed, random, rival, round: 0, omen: null, over: null, history: [],
    you: makeDuelist({ owner: 'you', name: 'You', life: youLife, maxLife: youMax, mods: charms, random }),
    foe: makeDuelist({ owner: 'foe', name: rival.name, life: rival.life, mods: [rival], random }),
  };
  openRound(duel);
  return duel;
}

/** Opens the next round. Returns the events it caused (bleeding) for the table to show. */
export function openRound(duel) {
  const events = [];
  duel.round++;
  for (const side of [duel.you, duel.foe]) {
    drawUpToFull(side, duel.random);
    if (side.bleed > 0) {
      side.life -= side.bleed;
      events.push({ kind: 'bleed', who: side.owner, amount: side.bleed });
      side.bleed = 0;
    }
    side.ward = flag(side.mods, 'roundWard') + (duel.round === 1 ? flag(side.mods, 'firstWard') : 0);
    side.swapsLeft = side.swapsPerRound;
  }
  settle(duel, events);
  duel.omen = duel.over ? null : chooseOmen(duel.foe, duel.rival.temper, duel.random);
  return events;
}

/** Ends the duel when a lantern goes out; a Second Wind charm saves the player once. */
export function settle(duel, events) {
  const you = duel.you, foe = duel.foe;
  if (you.life <= 0 && !you.secondWindUsed && flag(you.mods, 'secondWind')) {
    you.secondWindUsed = true;
    you.life = flag(you.mods, 'secondWind');
    events.push({ kind: 'secondWind', who: 'you', amount: you.life });
  }
  if (foe.life <= 0) duel.over = { winner: 'you', round: duel.round };
  else if (you.life <= 0) duel.over = { winner: 'foe', round: duel.round };
  if (duel.over) events.push({ kind: 'end', winner: duel.over.winner });
}
