// The Wind Festival: eight roofs in a row. Your life carries over, a rest mends 14 between roofs, and
// each win lets you tie one of three trinkets to your spool. Fall, and the festival starts again.
import { seededChance } from '../kites/seeded-shuffle.js';
import { sumFlag } from '../rules/trinket-flags.js';
import { startDuel } from '../duel/the-duel-round-by-round.js';
import { RIVALS } from '../rivals/eight-rooftop-cats.js';
import { offerTrinkets, TRINKET_BY_ID } from './twenty-four-trinkets.js';

export const LIFE = 40;
export const REST = 14;

export const newFestival = (seed) => ({ seed, roof: 0, life: LIFE, trinkets: [] });

export const ownedTrinkets = (festival) => festival.trinkets.map((id) => TRINKET_BY_ID[id]);

export function festivalDuel(festival) {
  return startDuel({ seed: festival.seed * 31 + festival.roof * 977, rival: RIVALS[festival.roof], life: festival.life, max: LIFE, trinkets: ownedTrinkets(festival) });
}

/** After a win: step to the next roof and lay out three trinkets (none after the last). */
export function winRoof(festival, duel) {
  festival.life = duel.you.life;
  festival.roof++;
  if (festival.roof >= RIVALS.length) return [];
  return offerTrinkets(festival.trinkets, seededChance(festival.seed + festival.roof * 53));
}

export function takeTrinketAndRest(festival, id) {
  festival.trinkets.push(id);
  festival.life = Math.min(LIFE, festival.life + REST + sumFlag(ownedTrinkets(festival), 'rest'));
}

const KEY = 'cut-loose-roofs';

export function roofsReached() {
  try { return Number(localStorage.getItem(KEY)) || 1; } catch { return 1; }
}

export function rememberRoof(roof) {
  try { localStorage.setItem(KEY, String(Math.max(roofsReached(), Math.min(roof, RIVALS.length)))); } catch { /* private window */ }
}
