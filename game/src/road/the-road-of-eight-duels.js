// The Night Market road: eight rivals in a row. Your lantern carries its life from duel to duel,
// a rest between duels mends 10 (more with Lantern Oil), and each win lets you pick one of three
// charms. Lose a duel and the road starts again; your best reach is remembered.
import { seededRandom } from '../cards/seeded-random-so-every-deal-replays.js';
import { CHARM_BY_ID, flag, offerCharms } from '../charms/twenty-four-charms-found-on-the-road.js';
import { startDuel } from '../duel/a-round-opens-with-bleeding-and-an-omen.js';
import { RIVALS } from '../rivals/eight-rivals-of-the-night-market.js';

export const YOUR_LANTERN = 40;
export const REST_HEAL = 14;

export function newRoad(seed = Date.now() % 1e9) {
  return { seed, step: 0, life: YOUR_LANTERN, maxLife: YOUR_LANTERN, charms: [], wins: 0, rounds: 0, snuffs: 0 };
}

export function charmsOf(road) {
  return road.charms.map((id) => CHARM_BY_ID[id]);
}

export function duelOnTheRoad(road) {
  return startDuel({ seed: road.seed * 13 + road.step * 101 + 1, rival: RIVALS[road.step], youLife: road.life, youMax: road.maxLife, charms: charmsOf(road) });
}

/** Writes a finished duel back into the road and returns the charms on offer after a win. */
export function afterDuel(road, duel) {
  road.rounds += duel.round;
  road.snuffs += duel.history.filter((h) => h.snuff).length;
  if (duel.over.winner !== 'you') {
    road.lost = true;
    return [];
  }
  road.wins++;
  road.step++;
  road.life = duel.you.life;
  if (road.step >= RIVALS.length) {
    road.done = true;
    return [];
  }
  return offerCharms(road.charms, seededRandom(road.seed + road.step * 7), 3);
}

export function takeCharmAndRest(road, charmId) {
  if (charmId) road.charms.push(charmId);
  const heal = REST_HEAL + flag(charmsOf(road), 'restHeal');
  road.life = Math.min(road.maxLife, road.life + heal);
  return heal;
}
