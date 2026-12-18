// Two prize kites act on the kite they face, so they can only be settled once both lines are weighed:
// Shears take the combos off it, then a Shadow pulls one harder than whatever is left.
const acts = ({ pulls }) => pulls.some((pull) => pull?.kite.snip || pull?.kite.shadow);

/** Both weighed lines, as they pull against each other: [yours, theirs]. */
export function faceOff(a, b) {
  if (!acts(a) && !acts(b)) return [a, b];
  const pulls = [[...a.pulls], [...b.pulls]];
  for (const [own, other] of [[0, 1], [1, 0]]) pulls[own].forEach((pull, i) => { if (pull?.kite.snip && pulls[other][i]) pulls[other][i] = snipped(pulls[other][i]); });
  const before = pulls.map((line) => [...line]);
  for (const [own, other] of [[0, 1], [1, 0]]) before[own].forEach((pull, i) => {
    const faced = before[other][i];
    if (pull?.kite.shadow && faced && !faced.kite.shadow) pulls[own][i] = { ...pull, power: faced.power + pull.kite.shadow, why: [{ n: 0, reason: 'Shadow' }] };
  });
  return [{ ...a, pulls: pulls[0] }, { ...b, pulls: pulls[1] }];
}

function snipped(pull) {
  const why = pull.why.filter((w) => !w.combo);
  return { ...pull, why, snipped: why.length < pull.why.length, power: Math.max(0, pull.kite.value + why.reduce((sum, w) => sum + w.n, 0)) };
}
