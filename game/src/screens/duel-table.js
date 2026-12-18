// The duel table: every move you can make (tie, take back, use a paw, undo, ask for a hint, let fly) with
// what it looks and sounds like. duel-view.js draws; duel-input.js listens.
import { PRIZE_BY_ID } from '../kites/eight-prize-kites.js';
import { kiteName } from '../kites/thirty-six-named-kites.js';
import { COMBO_BY_ID } from '../rules/line-combos.js';
import { fly, nextRound, theirWeighed } from '../duel/the-duel-round-by-round.js';
import { tieKite, untieSlot } from '../duel/tie-and-untie-kites.js';
import { undoMove } from '../duel/undo-a-move.js';
import { bestPlay } from '../duel/a-friendly-hint.js';
import { canUse, PAW_BY_ID, usePaw } from '../paws/three-paws-once-a-duel.js';
import { SLOT_X } from '../ui/table-places.js';
import { rivalPlate, yourPlate } from '../ui/cat-plates.js';
import { pause, snap } from '../fx/slide-and-snap.js';
import { confetti } from '../fx/paper-confetti.js';
import { shout } from '../fx/burst-banner.js';
import { sound, wakeSound } from '../audio/rooftop-sounds.js';
import { drawDuel } from './duel-view.js';
import { listenToTable } from './duel-input.js';
import { playClash } from './play-the-clash.js';

const SHOUT_Y = 566;

export function openDuelTable(stage, { duel, heading, onOver, quiet = false }) {
  const view = drawDuel(stage, duel, heading), { at, root, inHand, elementOf, arrange } = view;
  let busy = true, hinted = null, aiming = null, cursor = 0, life = null;

  const nextSlot = () => (duel.mine[cursor] ? duel.mine.indexOf(null) : cursor);
  const refresh = () => {
    cursor = Math.max(0, nextSlot());
    view.refresh({ hinted, aiming, cursor, busy, life });
  };
  const settle = () => { arrange(); refresh(); };

  function cheer({ text, sub, x = 630 }) {
    at.fx.querySelectorAll('.shout').forEach((el) => el.remove());
    confetti(at.fx, { x, y: SHOUT_Y, count: 36, spread: 1.1 });
    shout(at.fx, { text, sub, y: SHOUT_Y, hold: quiet ? Infinity : 1200 });
  }

  function tie(kite, slot = nextSlot()) {
    if (busy || !kite || slot < 0) return;
    wakeSound();
    const done = tieKite(duel, kite, slot);
    if (!done.ok) {
      sound.refuse();
      shout(at.fx, { text: 'Not enough string', sub: done.why, y: SHOUT_Y, tone: 'plain', hold: 800 });
      return settle();
    }
    sound.tie();
    cursor = slot;
    settle();
    setTimeout(() => snap(elementOf(kite)), 260);
    const combo = done.fresh.at(-1);
    if (kite.prize) {
      sound.combo(3);
      return cheer({ text: kite.shout, sub: prizeWords(kite, duel.clouded.includes(slot) ? null : duel.theirs[slot]) });
    }
    if (!combo) return;
    const { name, lift } = COMBO_BY_ID[combo.id], n = combo.slots.length;
    sound.combo(n);
    cheer({ text: `${name} \u00d7${n}!`, sub: `+${lift} pull to each`, x: combo.slots.reduce((sum, i) => sum + SLOT_X[i], 0) / n });
  }

  function takeBack(slot) {
    if (busy || !untieSlot(duel, slot)) return;
    sound.untie();
    cursor = slot;
    settle();
  }

  function aim(id) {
    if (busy || (id && !canUse(duel, id))) return;
    wakeSound();
    aiming = id === aiming ? null : id;
    refresh();
  }

  function pawAt(slot) {
    const id = aiming, before = theirWeighed(duel);
    if (busy || !id || !usePaw(duel, id, slot)) return;
    if (hinted?.paw?.id !== id || hinted.paw.slot !== slot) hinted = null;
    aiming = null;
    settle();
    sound.combo(3);
    cheer({ text: `${PAW_BY_ID[id].name.toUpperCase()}!`, sub: whatItDid(id, before, theirWeighed(duel)) });
  }

  function undo() {
    if (busy || !undoMove(duel)) return;
    sound.untie();
    aiming = null;
    settle();
  }

  function hint() {
    if (busy) return;
    hinted = bestPlay(duel);
    refresh();
  }

  async function letFly() {
    if (busy) return;
    wakeSound();
    [busy, hinted, aiming, life] = [true, null, null, { you: duel.you.life, foe: duel.foe.life }];
    refresh();
    root.classList.add('clashing');
    const result = fly(duel);
    await playClash({ at, duel, result, elementOf, showLife });
    life = null;
    root.classList.remove('clashing');
    if (duel.over) return onOver(duel, { over: at.over, result });
    nextRound(duel, result);
    view.clearFlown();
    cursor = 0;
    const took = arrange({ dealing: true });
    refresh();
    await pause(took * 0.7);
    busy = false;
    refresh();
  }

  function showLife(who, change) {
    life[who] = Math.max(0, Math.min(duel[who].max, life[who] + change));
    if (who === 'foe') at.rival.innerHTML = rivalPlate(duel, life.foe);
    else at.you.querySelector('.life').outerHTML = yourPlate(duel, life.you).match(/<div class="life[\s\S]*$/)[0];
  }

  const pickSlot = (slot) => {
    if (aiming) return pawAt(slot);
    if (duel.mine[slot]) return takeBack(slot);
    cursor = slot;
    refresh();
  };
  listenToTable(view, duel, { isBusy: () => busy, tie, tieNth: (n) => tie(inHand()[n]), takeBack, pickSlot, aim, pawAt, undo, hint, settle, fly: letFly });

  const took = arrange({ dealing: true });
  refresh();
  const ready = pause(took).then(() => { busy = false; refresh(); });
  return { at, tie, aim, pawAt, hint, ready };
}

/** The words under a prize kite's shout, naming the kite it answers when it acts on one. */
function prizeWords(kite, faced) {
  if (faced && kite.shadow) return `pulls 1 harder than ${kiteName(faced)}`;
  if (faced && kite.snip) return `${kiteName(faced)} loses its combos`;
  return PRIZE_BY_ID[kite.prize].text;
}

/** The words under a paw's shout: what it broke or gained. */
function whatItDid(id, before, after) {
  if (id === 'gust') return '+4 updraft, yours alone';
  if (id === 'knot') return '+3 pull in that slot';
  const strength = (line) => line.pulls.reduce((sum, pull) => sum + (pull?.power ?? 0), 0);
  const kept = new Set(after.combos.map((c) => c.id)), broken = before.combos.filter((c) => !kept.has(c.id)).map((c) => COMBO_BY_ID[c.id].name);
  const lost = strength(before) - strength(after);
  return `${broken.length ? `${[...new Set(broken)].join(' and ')} broken` : 'their line is crossed'}${lost > 0 ? `: \u2212${lost} pull` : ''}`;
}
