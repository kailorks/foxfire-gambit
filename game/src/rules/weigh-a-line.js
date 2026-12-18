// How hard each kite on a line pulls: its number, plus the updraft in its slot, plus a lift from
// every Sun beside it, plus its combos, plus whatever the flier's trinkets or tricks add.
import { COMBO_BY_ID, findCombos } from './line-combos.js';

export const SLOTS = 5;
export const UPDRAFT = 2;

export function weighLine(line, { updraft = -1, tricks = [] } = {}) {
  const combos = findCombos(line);
  const pulls = line.map((kite, i) => {
    if (!kite) return null;
    const why = [];
    const add = (n, reason) => { if (n) why.push({ n, reason }); };
    if (i === updraft) add(UPDRAFT, 'Updraft');
    for (const j of [i - 1, i + 1]) if (line[j]?.shape === 'sun') add(1, 'Sun');
    for (const combo of combos) if (combo.slots.includes(i)) add(COMBO_BY_ID[combo.id].lift, COMBO_BY_ID[combo.id].name);
    for (const trick of tricks) if (trick.pull) add(trick.pull({ kite, i, line, combos, updraft }), trick.name);
    return { kite, why, power: Math.max(0, kite.value + why.reduce((sum, w) => sum + w.n, 0)) };
  });
  return { line, combos, pulls, cost: stringNeeded(line) };
}

export function stringNeeded(line) {
  return line.reduce((sum, kite) => sum + (kite ? kite.value : 0), 0);
}
