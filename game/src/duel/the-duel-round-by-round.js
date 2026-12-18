// One duel. A round: the updraft moves, both draw, the rival flies its line face up, you tie yours (and
// may use a paw), the lines clash, and both lose what the gaps say. The first cat out of life falls.
import { seededChance } from '../kites/seeded-shuffle.js';
import { clash } from '../rules/clash-slot-by-slot.js';
import { SLOTS, stringNeeded, weighLine } from '../rules/weigh-a-line.js';
import { faceOff } from '../rules/when-prize-kites-meet.js';
import { prizeOf } from '../kites/eight-prize-kites.js';
import { sumFlag } from '../rules/trinket-flags.js';
import { cloudSlots, rivalLine } from '../rivals/the-rival-ties-its-line.js';
import { freshPaws } from '../paws/three-paws-once-a-duel.js';
import { drawHand, makeFlier, spendHand, windSpool } from './fliers-and-their-spools.js';

export function startDuel({ seed, rival, life = 40, max = 40, trinkets = [], prizes = [] }) {
  const chance = seededChance(seed);
  const duel = {
    seed, chance, rival, round: 0, over: null, log: [], paws: freshPaws(), guard: -1,
    you: makeFlier({ owner: 'you', name: 'You', life, max, tricks: trinkets, prizes, chance }),
    foe: makeFlier({ owner: 'foe', name: rival.name, life: rival.life, tricks: rival.bends ?? [], prizes: [prizeOf(rival).id], extraString: rival.string, chance }),
    tally: { cuts: 0, dealt: 0, taken: 0, mended: 0, best: 0, sweeps: 0, combos: 0 },
  };
  openRound(duel, 0, 0);
  return duel;
}

const emptyLine = () => Array(SLOTS).fill(null);

function openRound(duel, yourLeft, theirLeft) {
  duel.round++;
  Object.assign(duel, { updraft: Math.floor(duel.chance() * SLOTS), mine: emptyLine(), tailwind: false, knot: -1, tugged: -1, past: [] });
  for (const [flier, left] of [[duel.you, yourLeft], [duel.foe, theirLeft]]) {
    drawHand(flier, duel.round);
    windSpool(flier, left);
  }
  duel.theirs = rivalLine(duel.foe, duel.rival.temper, duel, duel.chance);
  duel.clouded = cloudSlots(theirWeighed(duel), Math.max(0, (duel.rival.clouds ?? 0) - sumFlag(duel.you.tricks, 'spy')));
}

export const myWeighed = (duel, line = duel.mine) => weighLine(line, { updraft: duel.updraft, knot: duel.knot, tailwind: duel.tailwind, tricks: duel.you.tricks });
export const theirWeighed = (duel, line = duel.theirs) => weighLine(line, { updraft: duel.tailwind ? -1 : duel.updraft, tricks: duel.foe.tricks });
export const stringLeft = (duel) => duel.you.string - stringNeeded(duel.mine);

/** Flies your line. Returns everything the table needs to play the clash out. */
export function fly(duel) {
  const [mine, theirs] = faceOff(myWeighed(duel), theirWeighed(duel));
  const result = { mine, theirs, ...clash(mine, theirs, duel.you.tricks, duel.foe.tricks), round: duel.round };
  result.left = [stringLeft(duel), duel.foe.string - theirs.cost];
  settle(duel, result);
  keepScore(duel, result);
  spendHand(duel.you);
  spendHand(duel.foe);
  return result;
}

function settle(duel, result) {
  const { you, foe } = duel, ninth = sumFlag(you.tricks, 'ninthLife');
  foe.life = Math.max(0, foe.life - result.dealt);
  you.life = Math.max(0, you.life - result.taken);
  if (foe.life === 0 && you.life === 0) you.life = 1; // both lines cut: yours held by a whisker
  if (you.life === 0 && ninth && !you.ninthLifeUsed) {
    you.ninthLifeUsed = true;
    you.life = result.ninthLife = ninth;
  }
  if (foe.life > 0 && you.life > 0) {
    you.life = Math.min(you.max, you.life + result.youMend);
    foe.life = Math.min(foe.max, foe.life + result.foeMend);
  }
  duel.over = foe.life === 0 ? 'you' : you.life === 0 ? 'foe' : null;
}

function keepScore(duel, result) {
  const { tally } = duel, hits = result.slots.map((s) => (s.winner === 'you' ? s.damage : 0)), best = Math.max(...hits);
  tally.cuts += result.cuts;
  tally.dealt += result.dealt;
  tally.taken += result.taken;
  tally.mended += result.youMend;
  tally.combos += result.mine.combos.length;
  tally.sweeps += result.sweep ? 1 : 0;
  tally.best = Math.max(tally.best, best);
  duel.guard = best > 0 ? hits.indexOf(best) : -1;
  duel.log.unshift({ round: duel.round, cuts: result.cuts, lost: result.slots.filter((s) => s.winner === 'foe').length, dealt: result.dealt, taken: result.taken });
}

export function nextRound(duel, result) {
  openRound(duel, ...result.left);
}
