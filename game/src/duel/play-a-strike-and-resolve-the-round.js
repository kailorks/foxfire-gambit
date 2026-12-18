// Resolving a round once you strike. In order: your strike is read against the omen (snuff or not),
// both wards go up, your strike lands (damage past the rival's ward, then your healing and the
// bleed you lay on it), then the rival's omen lands on you the same way, a Moonrise ward burns,
// the played cards are discarded, and the next round opens.
import { flag } from '../charms/twenty-four-charms-found-on-the-road.js';
import { outranks, snuffed } from '../rules/a-strike-that-outranks-the-omen-snuffs-it.js';
import { weighStrike } from '../rules/weigh-what-a-strike-deals.js';
import { letGo } from './a-duelist-brings-a-deck-a-hand-and-a-lantern.js';
import { openRound, settle } from './a-round-opens-with-bleeding-and-an-omen.js';

export function weighYourStrike(duel, cards) {
  const tally = weighStrike(cards, duel.you.mods);
  if (tally && duel.you.struck === 0) {
    const coals = flag(duel.you.mods, 'firstStrike');
    if (coals) {
      tally.damage += coals;
      tally.lines.push(`Hot Coals +${coals}`);
    }
  }
  return tally;
}

export function strike(duel, ids) {
  if (duel.over) return null;
  const you = duel.you, foe = duel.foe;
  const cards = you.hand.filter((c) => ids.includes(c.id));
  const yours = weighYourStrike(duel, cards);
  if (!yours) return null;
  const events = [];
  const snuff = outranks(yours, duel.omen, { tiesSnuff: flag(you.mods, 'tiesSnuff') === true });
  const omen = snuff ? snuffed(duel.omen, { toNothing: flag(you.mods, 'snuffToNothing') === true || flag(foe.mods, 'snuffToNothing') === true }) : duel.omen;
  events.push({ kind: 'reveal', yours, omen, snuff });
  you.ward += yours.ward;
  foe.ward += omen.ward;

  land(yours, you, foe, events);
  you.struck++;
  settle(duel, events);
  if (!duel.over) {
    land(omen, foe, you, events);
    foe.struck++;
    if (flag(you.mods, 'wardBurns') === true && you.ward > 0) {
      foe.life -= you.ward;
      events.push({ kind: 'burn', who: 'foe', amount: you.ward });
    }
    settle(duel, events);
  }
  duel.history.push({ round: duel.round, yours: yours.pattern.id, omen: duel.omen.pattern.id, snuff });
  letGo(you, ids);
  letGo(foe, duel.omen.cards.map((c) => c.id));
  if (!duel.over) events.push(...openRound(duel));
  return events;
}

/** One strike landing: damage soaks into the target's ward first, then healing and bleed. */
function land(tally, striker, target, events) {
  const blocked = Math.min(target.ward, tally.damage);
  const dealt = tally.damage - blocked;
  target.ward -= blocked;
  target.life -= dealt;
  events.push({ kind: 'hit', who: target.owner, from: striker.owner, amount: dealt, blocked, pattern: tally.pattern.name, snuffed: !!tally.snuffed });
  if (tally.heal > 0) {
    const healed = Math.min(tally.heal, striker.maxLife - striker.life);
    striker.life += healed;
    if (healed > 0) events.push({ kind: 'heal', who: striker.owner, amount: healed });
  }
  if (tally.sting > 0) {
    target.bleed += tally.sting;
    events.push({ kind: 'sting', who: target.owner, amount: tally.sting });
  }
}
