// How a rival picks its line: it weighs every line its hand and string allow by its temper (strong
// pulls, a favourite shape, flocks) plus a little seeded sloppiness, and flies the best. It remembers
// the slot you cut hardest last round and guards it, and a cat close to losing leans on Boxes and
// Swallows. All of that is announced, so a sharp flier can use it.
import { eachLine } from '../rules/every-line-a-hand-can-fly.js';
import { weighLine } from '../rules/weigh-a-line.js';

const GUARD = 0.7;
const PRIDE = 5; // how much a cat likes to fly its own prize kite

export function rivalLine(foe, temper, { updraft, guard = -1 }, chance) {
  const worried = isWorried(foe) ? 2 : 0;
  const like = { razor: temper.razor ?? 0, box: (temper.box ?? 0) + worried, swallow: worried, sun: 0 };
  const mood = new Map(foe.hand.map((kite) => [kite, (chance() - 0.5) * temper.sloppy]));
  let best = null, bestScore = -Infinity;
  eachLine(foe.hand, foe.string, (line) => {
    if (line.filter(Boolean).length < 3) return;
    const { pulls, combos } = weighLine(line, { updraft, tricks: foe.tricks });
    let score = (temper.flock ?? 0) * combos.filter((c) => c.id === 'flock').length;
    pulls.forEach((pull, i) => { if (pull) score += pull.power * (temper.bold + (i === guard ? GUARD : 0)) + like[pull.kite.shape] + mood.get(pull.kite) + (pull.kite.prize ? PRIDE : 0); });
    if (score > bestScore) [best, bestScore] = [line.slice(), score];
  });
  return best ?? Array(5).fill(null);
}

export const isWorried = (foe) => foe.life <= foe.max * 0.4;

/** Which slots the cloud covers: the rival hides its strongest kites, but never its prize. */
export function cloudSlots(weighed, count) {
  return weighed.pulls.map((p, i) => [!p || p.kite.prize ? -1 : p.power, i]).sort((a, b) => b[0] - a[0]).slice(0, count).map(([, i]) => i);
}
