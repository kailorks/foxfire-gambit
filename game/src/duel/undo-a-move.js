// Undo: every tie, untie and paw first files away how the sky looked, so any of them can be taken
// back, one by one, until the line is flown.
const KEEP = ['mine', 'theirs', 'clouded', 'updraft', 'tailwind', 'knot', 'tugged', 'paws'];

const copy = (value) => (Array.isArray(value) ? [...value] : value && typeof value === 'object' ? { ...value } : value);

export function rememberMove(duel) {
  duel.past.push(Object.fromEntries(KEEP.map((key) => [key, copy(duel[key])])));
}

export function undoMove(duel) {
  const before = duel.past.pop();
  if (before) Object.assign(duel, before);
  return !!before;
}
