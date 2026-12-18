// Stages the moments the screenshots show, each with the game's own code and a fixed deal: the
// title, a tense round against the Night Heron, a win with charms on offer, and a loss.
import { RIVAL_BY_ID } from '../rivals/eight-rivals-of-the-night-market.js';
import { CHARM_BY_ID, offerCharms } from '../charms/twenty-four-charms-found-on-the-road.js';
import { startDuel } from '../duel/a-round-opens-with-bleeding-and-an-omen.js';
import { weighStrike } from '../rules/weigh-what-a-strike-deals.js';
import { seededRandom } from '../cards/seeded-random-so-every-deal-replays.js';
import { wait } from '../ui/cards-slide-flip-and-snap-into-place.js';

const card = (owner, suit, value) => ({ id: `${owner}-${suit}-${value}`, suit, value });
const cards = (owner, list) => list.map(([s, v]) => card(owner, s, v));

function stagedDuel({ rival, seed, charms = [], youLife, foeLife, round, you, foe, omen, history = [] }) {
  const duel = startDuel({ seed, rival: RIVAL_BY_ID[rival], youLife, charms: charms.map((id) => CHARM_BY_ID[id]) });
  duel.round = round;
  duel.foe.life = foeLife;
  duel.you.hand = cards('you', you);
  duel.foe.hand = cards('foe', [...foe, ...omen]);
  duel.omen = weighStrike(cards('foe', omen), duel.foe.mods);
  for (const side of [duel.you, duel.foe]) {
    const held = new Set(side.hand.map((c) => c.id));
    side.deck = side.deck.filter((c) => !held.has(c.id));
    side.discard = side.deck.splice(0, Math.min(side.deck.length - 6, (round - 1) * 4));
  }
  duel.history = history;
  duel.you.ward = charms.includes('silver-hood') ? 2 : 0;
  return duel;
}

export async function stageScene(stage, name, { mountDuelTable, mountTitle, showVictory, showDefeat }) {
  if (name === 'title') {
    mountTitle(stage, { best: 5, onPick: () => {} });
    await wait(1200);
    return;
  }
  if (name === 'cover') {
    const duel = stagedDuel({
      rival: 'heron', seed: 8, round: 4, youLife: 9, foeLife: 26,
      charms: ['running-shoes', 'coal-heart', 'silver-hood', 'quick-paws', 'brass-snuffer'].slice(0, 4),
      you: [['brook', 2], ['moon', 3], ['ember', 6], ['brook', 7], ['ember', 8], ['moon', 9], ['thorn', 10]],
      foe: [['ember', 1], ['thorn', 3], ['moon', 8], ['brook', 10]],
      omen: [['brook', 4], ['ember', 5], ['moon', 6], ['thorn', 7]],
      history: [{ snuff: true }, { snuff: false }, { snuff: true }],
    });
    duel.foe.bleed = 2;
    const t = mountDuelTable(stage, { duel, heading: 'The Road \u00b7 Duel 8 of 8' });
    await wait(1900);
    for (const id of ['you-ember-6', 'you-brook-7', 'you-ember-8', 'you-moon-9', 'you-thorn-10']) t.chosen.add(id);
    t.render();
    await wait(900);
    return;
  }
  if (name === 'win' || name === 'lose') {
    const win = name === 'win';
    const duel = win
      ? stagedDuel({
        rival: 'sable', seed: 4, round: 5, youLife: 17, foeLife: 0, charms: ['pair-locket', 'moon-glass', 'hot-coals'],
        you: [['ember', 3], ['thorn', 4], ['moon', 5], ['brook', 9], ['thorn', 9]],
        foe: [['ember', 2], ['moon', 7], ['brook', 8]], omen: [['thorn', 6], ['thorn', 6 + 0]].slice(0, 1),
        history: [{ snuff: true }, { snuff: true }, { snuff: false }, { snuff: true }, { snuff: true }],
      })
      : stagedDuel({
        rival: 'gloam', seed: 6, round: 6, youLife: 0, foeLife: 7,
        you: [['ember', 2], ['brook', 5], ['moon', 7], ['thorn', 8]],
        foe: [['ember', 9], ['moon', 4]], omen: [['brook', 10], ['moon', 10], ['ember', 10]],
        history: [{ snuff: true }, { snuff: false }, { snuff: true }, { snuff: false }, { snuff: false }, { snuff: false }],
      });
    duel.over = { winner: win ? 'you' : 'foe', round: duel.round };
    const t = mountDuelTable(stage, { duel, heading: win ? 'The Road \u00b7 Duel 4 of 8' : 'The Road \u00b7 Duel 7 of 8' });
    await wait(1600);
    if (win) showVictory(t.ref.overlay, { duel, offers: offerCharms([], seededRandom(11)), step: 4 });
    else showDefeat(t.ref.overlay, { duel, reach: 7 });
    await wait(2200);
  }
}
