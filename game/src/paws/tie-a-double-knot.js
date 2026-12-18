// Knot: double-knot one of your slots; whatever flies there pulls 3 harder this round.
export const knot = {
  id: 'knot', name: 'Knot', key: 'd', says: 'pull +3',
  aims: () => [0, 1, 2, 3, 4],
  use(duel, i) { duel.knot = i; },
};
