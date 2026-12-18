// Kites on one line help each other, and only neighbours count, so the order you tie them in matters.
//   Climb  three or more rising numbers, left to right: +2 to each
//   Flock  two or more of one shape side by side:       +1 to each
//   Twins  two of one number side by side:              +3 to each
export const COMBOS = [
  { id: 'climb', name: 'Climb', how: '3+ rising', lift: 2 },
  { id: 'flock', name: 'Flock', how: 'same shape', lift: 1 },
  { id: 'twins', name: 'Twins', how: 'same number', lift: 3 },
];

export const COMBO_BY_ID = Object.fromEntries(COMBOS.map((combo) => [combo.id, combo]));

// Two prize kites bend these: a wild one goes with every shape, a twin one with every number.
const sameShape = (a, b) => a.shape === b.shape || a.wild || b.wild;
const sameNumber = (a, b) => a.value === b.value || a.twin || b.twin;

/** Every combo on a line of five slots (null where empty): [{ id, slots }]. */
export function findCombos(line) {
  return [
    ...stretches(line, (a, b) => b.value > a.value, 3).map((slots) => ({ id: 'climb', slots })),
    ...stretches(line, sameShape, 2).map((slots) => ({ id: 'flock', slots })),
    ...stretches(line, sameNumber, 2).map((slots) => ({ id: 'twins', slots })),
  ];
}

function stretches(line, joins, least) {
  const found = [];
  let run = [];
  const close = () => {
    if (run.length >= least) found.push(run);
    run = [];
  };
  line.forEach((kite, i) => {
    if (!kite) return close();
    if (run.length && !joins(line[i - 1], kite)) close();
    run.push(i);
  });
  close();
  return found;
}
