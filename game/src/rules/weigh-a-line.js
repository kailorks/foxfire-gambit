// How hard each kite on a line pulls: its number, plus the updraft in its slot, plus a lift from
// every Sun beside it, plus its combos, plus a double knot, plus whatever trinkets or tricks add.
import { COMBO_BY_ID, findCombos } from './line-combos.js';

export const SLOTS = 5;
export const UPDRAFT = 2;
export const KNOT = 3;

export function weighLine(line, { updraft = -1, knot = -1, tailwind = false, tricks = [] } = {}) {
  const combos = findCombos(line);
  const pulls = line.map((kite, i) => {
    if (!kite) return null;
    const why = [];
    const add = (n, reason, combo = false) => { if (n) why.push({ n, reason, combo }); };
    if (i === updraft) add(tailwind ? UPDRAFT * 2 : UPDRAFT, 'Updraft');
    if (i === knot) add(KNOT, 'Knot');
    for (const j of [i - 1, i + 1]) {
      if (line[j]?.shape === 'sun') add(1, 'Sun');
      add(line[j]?.whirl, 'Whirligig');
    }
    const mine = combos.filter((combo) => combo.slots.includes(i));
    for (const combo of mine) add(COMBO_BY_ID[combo.id].lift, COMBO_BY_ID[combo.id].name, true);
    for (const trick of tricks) {
      if (trick.pull) add(trick.pull({ kite, i, line }), trick.name);
      if (trick.updraft && i === updraft) add(trick.updraft, trick.name);
      if (trick.combo && mine.some((combo) => combo.id === trick.combo)) add(trick.lift, trick.name, true);
    }
    return { kite, why, power: Math.max(0, kite.value + why.reduce((sum, w) => sum + w.n, 0)) };
  });
  return { line, combos, pulls, cost: stringNeeded(line) };
}

export function stringNeeded(line) {
  return line.reduce((sum, kite) => sum + (kite ? kite.value : 0), 0);
}
