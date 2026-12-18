// How a rival picks its line: it weighs every line its hand and string allow by its temper (strong
// pulls, a favourite shape, flocks) plus a little seeded sloppiness, and flies the best. A cat close
// to losing leans on Boxes and Swallows, which a sharp flier learns to expect.
import { eachLine } from '../rules/every-line-a-hand-can-fly.js';
import { weighLine } from '../rules/weigh-a-line.js';

export function rivalLine(foe, temper, updraft, chance) {
  const worried = foe.life <= foe.max * 0.4 ? 2 : 0;
  const like = { razor: temper.razor ?? 0, box: (temper.box ?? 0) + worried, swallow: worried, sun: 0 };
  const mood = new Map(foe.hand.map((kite) => [kite, (chance() - 0.5) * temper.sloppy]));
  let best = null, bestScore = -Infinity;
  eachLine(foe.hand, foe.string, (line) => {
    const flown = line.filter(Boolean);
    if (flown.length < 3) return;
    const { pulls, combos } = weighLine(line, { updraft, tricks: foe.tricks });
    let score = (temper.flock ?? 0) * combos.filter((c) => c.id === 'flock').length;
    for (const pull of pulls) if (pull) score += pull.power * temper.bold + like[pull.kite.shape] + mood.get(pull.kite);
    if (score > bestScore) [best, bestScore] = [line.slice(), score];
  });
  return best ?? Array(5).fill(null);
}

/** Which slots the cloud covers: the rival hides its strongest kites. */
export function cloudSlots(weighed, count) {
  return weighed.pulls.map((p, i) => [p?.power ?? -1, i]).sort((a, b) => b[0] - a[0]).slice(0, count).map(([, i]) => i);
}

/** The forecast in words: what the line leans on and where its weak spot is. */
export function forecast(weighed, clouded) {
  const open = weighed.pulls.map((p, i) => ({ power: p?.power ?? 0, i })).filter(({ i }) => !clouded.includes(i));
  const strong = open.reduce((a, b) => (b.power > a.power ? b : a)), weak = open.reduce((a, b) => (b.power < a.power ? b : a));
  const combo = weighed.combos.reduce((a, b) => (!a || b.slots.length > a.slots.length ? b : a), null);
  const plan = { climb: 'Flies a Climb', flock: 'Flies a Flock', twins: 'Flies Twins' }[combo?.id] ?? 'Flies loose kites';
  return { plan, strong: strong.i, weak: weak.i, strongPower: strong.power, weakPower: weak.power };
}
