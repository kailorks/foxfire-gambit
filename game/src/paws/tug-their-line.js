// Tug: hook two neighbouring kites on the rival's line and swap them. It breaks a Climb, splits a Flock
// or pulls a strong kite away from your weak one. A cloud moves with its kite.
export const tug = {
  id: 'tug', name: 'Tug', key: 'a', says: 'swap two',
  aims: ({ theirs }) => [0, 1, 2, 3].filter((i) => theirs[i] || theirs[i + 1]),
  use(duel, i) {
    [duel.theirs[i], duel.theirs[i + 1]] = [duel.theirs[i + 1], duel.theirs[i]];
    duel.clouded = duel.clouded.map((slot) => (slot === i ? i + 1 : slot === i + 1 ? i : slot));
    duel.tugged = i;
  },
};
