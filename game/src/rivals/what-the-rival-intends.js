// Puts the rival's plan into words: the combo it is flying and where, what its prize kite will do, the slot it is guarding because
// you cut it there, its mood, and the weak spot it leaves open.
import { PRIZE_BY_ID } from '../kites/eight-prize-kites.js';
import { isWorried } from './the-rival-ties-its-line.js';

const VERB = { climb: 'Climb', flock: 'Flock', twins: 'Twins' };

export function intentOf({ foe, guard, clouded }, weighed) {
  const combo = weighed.combos.reduce((a, b) => (!a || b.slots.length > a.slots.length ? b : a), null);
  const open = weighed.pulls.map((p, i) => ({ power: p?.power ?? 0, i })).filter(({ i }) => !clouded.includes(i));
  const weak = open.reduce((a, b) => (b.power < a.power ? b : a));
  const prize = weighed.pulls.findIndex((p) => p?.kite.prize);
  return {
    prize: prize < 0 ? null : { slot: prize, warn: PRIZE_BY_ID[weighed.pulls[prize].kite.prize].warn },
    plan: combo ? `${VERB[combo.id]} in ${combo.slots[0] + 1}\u2013${combo.slots.at(-1) + 1}` : 'Five loose kites',
    guards: guard, worried: isWorried(foe), weak: weak.i, weakPower: weak.power,
  };
}
