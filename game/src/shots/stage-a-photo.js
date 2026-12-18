// Stages the moments the screenshots show. The duel ones are dealt by seed and played by the game's
// own rules up to the moment, then photographed as the table draws them.
import { openTitle } from '../screens/title.js';
import { openDuelTable } from '../screens/duel-table.js';
import { showVictory } from '../screens/victory.js';
import { showDefeat } from '../screens/defeat.js';
import { fly, nextRound, startDuel } from '../duel/the-duel-round-by-round.js';
import { bestLine } from '../duel/a-friendly-hint.js';
import { RIVAL_BY_ID } from '../rivals/eight-rooftop-cats.js';
import { offerTrinkets, TRINKET_BY_ID } from '../festival/twenty-four-trinkets.js';
import { seededChance } from '../kites/seeded-shuffle.js';
import { pause } from '../fx/slide-and-snap.js';

const trinkets = (...ids) => ids.map((id) => TRINKET_BY_ID[id]);
const biggestFirst = (duel) => {
  let left = duel.you.string;
  const line = [...duel.you.hand].sort((a, b) => b.value - a.value).filter((kite) => kite.value <= left && (left -= kite.value) >= 0).slice(0, 5);
  return [...line, ...Array(5 - line.length).fill(null)];
};

/** Plays a duel on, each round by the given thinker, until stop(duel) says so or it is over. */
function playOn(duel, think, stop = () => false) {
  let result = null;
  while (!duel.over && !stop(duel)) {
    duel.mine = think(duel);
    result = fly(duel);
    if (!duel.over) nextRound(duel, result);
  }
  return result;
}

export const SCENES = {
  table: { rival: 'marmalade', seed: 3266, life: 34, round: 3, tied: [1, 2, 3], owned: ['step-ladder', 'spyglass', 'big-spool', 'prize-ribbon'] },
  win: { rival: 'gale', seed: 18, life: 40, owned: ['step-ladder', 'spyglass'] },
  loss: { rival: 'soot', seed: 2, life: 40, owned: [] },
};

export async function stagePhoto(stage, name) {
  if (name === 'title') {
    openTitle(stage, { reached: 8, choose() {} });
    return pause(500);
  }
  const query = new URLSearchParams(location.search), scene = { ...SCENES[name] };
  if (query.has('seed')) scene.seed = Number(query.get('seed'));
  const duel = startDuel({ seed: scene.seed, rival: RIVAL_BY_ID[scene.rival], life: scene.life, trinkets: trinkets(...scene.owned) });
  if (name === 'table') {
    playOn(duel, (d) => bestLine(d).line, (d) => d.round >= scene.round);
    const table = openDuelTable(stage, { duel, heading: 'Roof 8 of 8', quiet: true, onOver() {} });
    await table.ready;
    const plan = bestLine(duel);
    for (const slot of scene.tied) { table.tie(plan.line[slot], slot); await pause(350); }
    table.hint();
    return pause(950);
  }
  const result = playOn(duel, name === 'win' ? (d) => bestLine(d).line : biggestFirst);
  const table = openDuelTable(stage, { duel, heading: '', onOver() {} });
  if (name === 'win') showVictory(table.at.over, { duel, offers: offerTrinkets(scene.owned, seededChance(12)), choose() {} });
  else showDefeat(table.at.over, { duel, result, roof: 4, choose() {} });
  return pause(900);
}
