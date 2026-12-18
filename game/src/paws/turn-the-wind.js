// Gust: turn the wind. The updraft moves to any slot you like and lifts you alone this
// round, twice as hard.
export const gust = {
  id: 'gust', name: 'Gust', key: 's', says: 'take wind',
  aims: () => [0, 1, 2, 3, 4],
  use(duel, i) {
    duel.updraft = i;
    duel.tailwind = true;
  },
};
