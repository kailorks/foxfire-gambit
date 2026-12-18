// One duel. A round: the updraft moves, both draw, the rival flies its line face up, you tie yours,
// the lines clash, and both lose what the gaps say. The first cat out of life falls.
import { seededChance } from '../kites/seeded-shuffle.js';
import { clash } from '../rules/clash-slot-by-slot.js';
import { SLOTS, stringNeeded, weighLine } from '../rules/weigh-a-line.js';
import { sumFlag } from '../rules/trinket-flags.js';
import { cloudSlots, rivalLine } from '../rivals/the-rival-ties-its-line.js';
import { drawToFull, makeFlier, spendHand, windSpool } from './fliers-and-their-spools.js';

export function startDuel({ seed, rival, life = 40, max = 40, trinkets = [] }) {
  const chance = seededChance(seed);
  const duel = {
    seed, chance, rival, round: 0, updraft: -1, mine: emptyLine(), theirs: emptyLine(), clouded: [], order: [], over: null, log: [],
    you: makeFlier({ owner: 'you', name: 'You', life, max, tricks: trinkets, chance }),
    foe: makeFlier({ owner: 'foe', name: rival.name, life: rival.life, tricks: rival.tricks, extraString: rival.string ?? 0, chance }),
    tally: { cuts: 0, dealt: 0, taken: 0, mended: 0, best: 0, sweeps: 0, combos: 0 },
  };
  openRound(duel, 0, 0);
  return duel;
}

export const emptyLine = () => Array(SLOTS).fill(null);

export function openRound(duel, yourLeft, theirLeft) {
  duel.round++;
  duel.updraft = Math.floor(duel.chance() * SLOTS);
  for (const [flier, left] of [[duel.you, yourLeft], [duel.foe, theirLeft]]) {
    drawToFull(flier);
    windSpool(flier, left);
  }
  duel.mine = emptyLine();
  duel.order = [];
  duel.theirs = rivalLine(duel.foe, duel.rival.temper, duel.updraft, duel.chance);
  const hidden = Math.max(0, (duel.rival.clouds ?? 0) - sumFlag(duel.you.tricks, 'spy'));
  duel.clouded = cloudSlots(theirWeighed(duel), hidden);
}

export const myWeighed = (duel, line = duel.mine) => weighLine(line, { updraft: duel.updraft, tricks: duel.you.tricks });
export const theirWeighed = (duel, line = duel.theirs) => weighLine(line, { updraft: duel.updraft, tricks: duel.foe.tricks });
export const stringLeft = (duel) => duel.you.string - stringNeeded(duel.mine);

/** Flies your line. Returns everything the table needs to play the clash out. */
export function fly(duel) {
  const mine = myWeighed(duel), theirs = theirWeighed(duel);
  const result = { mine, theirs, ...clash(mine, theirs, duel.you.tricks, duel.foe.tricks), round: duel.round };
  const { you, foe, tally } = duel;
  foe.life = Math.max(0, foe.life - result.dealt);
  you.life = Math.max(0, you.life - result.taken);
  const ninth = sumFlag(you.tricks, 'ninthLife');
  if (you.life === 0 && foe.life > 0 && ninth && !you.ninthLifeUsed) {
    you.ninthLifeUsed = true;
    you.life = ninth;
    result.ninthLife = ninth;
  }
  if (foe.life === 0 && you.life === 0) you.life = 1; // both lines cut: yours held by a whisker
  if (foe.life > 0 && you.life > 0) {
    you.life = Math.min(you.max, you.life + result.youMend);
    foe.life = Math.min(foe.max, foe.life + result.foeMend);
  }
  tally.cuts += result.cuts;
  tally.dealt += result.dealt;
  tally.taken += result.taken;
  tally.mended += result.youMend;
  tally.combos += mine.combos.length;
  tally.sweeps += result.sweep ? 1 : 0;
  tally.best = Math.max(tally.best, ...result.slots.map((s) => (s.winner === 'you' ? s.damage : 0)));
  duel.log.unshift({ round: duel.round, cuts: result.cuts, lost: result.slots.filter((s) => s.winner === 'foe').length, dealt: result.dealt, taken: result.taken });
  result.left = [stringLeft(duel), foe.string - theirs.cost];
  spendHand(you);
  spendHand(foe);
  if (foe.life === 0) duel.over = 'you';
  else if (you.life === 0) duel.over = 'foe';
  return result;
}

export function nextRound(duel, result) {
  openRound(duel, ...result.left);
}
