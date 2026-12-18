// The duel table. Lays out both lines and your hand, keeps every number on it live while you tie, and
// plays the clash slot by slot when you let fly.
import { sortHand } from '../kites/thirty-six-named-kites.js';
import { clash } from '../rules/clash-slot-by-slot.js';
import { COMBO_BY_ID } from '../rules/line-combos.js';
import { fly, myWeighed, nextRound, stringLeft } from '../duel/the-duel-round-by-round.js';
import { tieKite, undoTie, untieSlot } from '../duel/tie-and-untie-kites.js';
import { bestLine, theirsAsSeen } from '../duel/a-friendly-hint.js';
import { rooftopSky } from '../art/rooftop-sky.js';
import { kiteCard } from '../ui/kite-card.js';
import { handPlace, myPlace, SLOT_X, slotAt, theirPlace, THEIR_BASKET, YOUR_BASKET } from '../ui/table-places.js';
import { pilesHtml } from '../ui/your-piles.js';
import { rivalHandHtml } from '../ui/rival-hand.js';
import { rivalPlate, yourPlate } from '../ui/cat-plates.js';
import { spoolHtml } from '../ui/spool-of-string.js';
import { forecastHtml } from '../ui/forecast-panel.js';
import { outcomeHtml } from '../ui/outcome-panel.js';
import { guideHtml } from '../ui/combo-and-shape-guide.js';
import { slotsHtml, verdictsHtml } from '../ui/slot-verdicts.js';
import { ribbonsHtml } from '../ui/combo-ribbons.js';
import { stringsHtml } from '../ui/strings-between-kites.js';
import { logHtml, trinketsHtml } from '../ui/flight-log.js';
import { pause, place, snap } from '../fx/slide-and-snap.js';
import { cloudOver, flip } from '../fx/flip-a-card.js';
import { deal } from '../fx/deal-the-hand.js';
import { confetti } from '../fx/paper-confetti.js';
import { shout } from '../fx/burst-banner.js';
import { playClash } from './play-the-clash.js';
import { sound, wakeSound } from '../audio/rooftop-sounds.js';

const LAYOUT = `
  <div class="strings" data-at="strings"></div><div class="slots" data-at="slots"></div>
  <section class="plate rival" data-at="rival"></section><section class="paper log" data-at="log"></section>
  <div class="piles" data-at="piles"></div><section class="plate you" data-at="you"></section>
  <div class="rival-hand" data-at="rivalHand"></div>
  <aside class="right"><div class="roof" data-at="roof"></div><section class="paper forecast" data-at="forecast"></section><section class="paper outcome" data-at="outcome"></section>
    <section class="paper guide" data-at="guide"></section>
    <div class="buttons"><button data-do="hint">Hint <kbd>H</kbd></button><button data-do="undo">Undo <kbd>Z</kbd></button><button class="fly" data-do="fly">LET FLY! <kbd>Enter</kbd></button></div></aside>
  <div class="cards" data-at="cards"></div><div class="verdicts" data-at="verdicts"></div><div class="ribbons" data-at="ribbons"></div><div class="fx" data-at="fx"></div><div class="over" data-at="over"></div>`;

export function openDuelTable(stage, { duel, heading, onOver, quiet = false }) {
  stage.innerHTML = `<div class="screen table">${rooftopSky('day')}${LAYOUT}</div>`;
  const root = stage.firstElementChild;
  const at = Object.fromEntries([...root.querySelectorAll('[data-at]')].map((el) => [el.dataset.at, el]));
  const cards = new Map();
  let busy = false, hinted = null, drag = null, life = null, cursor = 0;

  const elementOf = (kite) => {
    if (!cards.has(kite.id)) {
      const el = kiteCard(kite);
      el.classList.add('down');
      cards.set(kite.id, el);
      at.cards.appendChild(el);
      place(el, kite.owner === 'you' ? YOUR_BASKET : THEIR_BASKET, { quick: true });
      void el.offsetWidth;
    }
    return cards.get(kite.id);
  };
  const inHand = () => sortHand(duel.you.hand.filter((kite) => !duel.mine.includes(kite)));
  const firstEmpty = () => (duel.mine[cursor] ? duel.mine.findIndex((kite) => !kite) : cursor);

  function arrange({ dealing = false } = {}) {
    const fresh = [], hand = inHand();
    const put = (kite, to, up = true) => {
      const isNew = !cards.has(kite.id), el = elementOf(kite);
      if (isNew && dealing) fresh.push({ el, to, up });
      else { place(el, to); flip(el, up); }
      return el;
    };
    duel.theirs.forEach((kite, i) => { if (kite) cloudOver(put(kite, theirPlace(i)), duel.clouded.includes(i)); });
    duel.mine.forEach((kite, i) => { if (kite) put(kite, myPlace(i)); });
    hand.forEach((kite, i) => put(kite, handPlace(i, hand.length)));
    if (fresh.length) { sound.deal(fresh.length); return deal(fresh, YOUR_BASKET); }
    return 300;
  }

  function refresh() {
    const mine = myWeighed(duel), seen = theirsAsSeen(duel), result = clash(mine, seen, duel.you.tricks, duel.foe.tricks);
    cursor = Math.max(0, firstEmpty());
    at.rival.innerHTML = rivalPlate(duel, life?.foe);
    at.you.innerHTML = `${yourPlate(duel, life?.you)}<div class="spool">${spoolHtml(stringLeft(duel), duel.you.string, duel.you.carry)}</div><div class="trinkets">${trinketsHtml(duel.you.tricks)}</div>`;
    at.log.innerHTML = logHtml(duel.log);
    at.roof.innerHTML = `<b>${heading}</b><span>Round ${duel.round}</span>`;
    at.piles.innerHTML = pilesHtml(duel.you);
    at.rivalHand.innerHTML = rivalHandHtml(duel);
    at.forecast.innerHTML = forecastHtml(duel);
    at.outcome.innerHTML = outcomeHtml(duel, result);
    at.guide.innerHTML = guideHtml(mine.combos, result.sweep);
    at.slots.innerHTML = slotsHtml({ mine, updraft: duel.updraft, cursor });
    at.verdicts.innerHTML = verdictsHtml({ mine, seen, clash: result, clouded: duel.clouded });
    at.ribbons.innerHTML = ribbonsHtml(mine);
    at.strings.innerHTML = stringsHtml(duel.mine, duel.theirs);
    for (const el of cards.values()) el.querySelector('.tags')?.remove();
    const left = stringLeft(duel);
    for (const kite of inHand()) {
      const el = elementOf(kite), slot = hinted?.line.indexOf(kite) ?? -1;
      el.classList.toggle('dear', kite.value > left);
      el.classList.toggle('hinted', slot >= 0);
      if (slot >= 0) el.insertAdjacentHTML('beforeend', `<div class="tags hint"><i>HINT: slot ${'QWERT'[slot]}</i></div>`);
    }
    for (const kite of duel.mine) if (kite) elementOf(kite).classList.remove('dear', 'hinted');
    root.querySelector('[data-do=fly]').disabled = busy;
  }

  function tie(kite, slot = firstEmpty()) {
    if (busy || slot < 0) return;
    wakeSound();
    const done = tieKite(duel, kite, slot);
    if (!done.ok) {
      sound.refuse();
      shout(at.fx, { text: 'Not enough string', sub: done.why, y: 553, tone: 'plain', hold: 800 });
      return arrange();
    }
    sound.tie();
    cursor = slot;
    arrange();
    refresh();
    setTimeout(() => snap(elementOf(kite)), 260);
    if (done.fresh.length) cheer(done.fresh.at(-1));
  }

  function cheer(combo) {
    const { name, lift } = COMBO_BY_ID[combo.id], n = combo.slots.length;
    sound.combo(n);
    at.fx.querySelectorAll('.shout').forEach((el) => el.remove());
    confetti(at.fx, { x: combo.slots.reduce((sum, i) => sum + SLOT_X[i], 0) / n, y: 556, count: 36, spread: 1.1 });
    return shout(at.fx, { text: `${name} \u00d7${n}!`, sub: `+${lift} pull to each`, y: 562, hold: quiet ? Infinity : 1100 });
  }

  function takeBack(slot) {
    if (busy || !duel.mine[slot]) return;
    untieSlot(duel, slot);
    sound.untie();
    cursor = slot;
    arrange();
    refresh();
  }

  function hint() {
    if (busy) return;
    hinted = bestLine(duel);
    refresh();
  }

  async function letFly() {
    if (busy) return;
    busy = true;
    wakeSound();
    hinted = null;
    life = { you: duel.you.life, foe: duel.foe.life };
    refresh();
    root.classList.add('clashing');
    const result = fly(duel);
    await playClash({ at, duel, result, elementOf, showLife: (who, change) => { life[who] = Math.max(0, Math.min(duel[who].max, life[who] + change)); at.rival.innerHTML = rivalPlate(duel, life.foe); at.you.querySelector('.life').outerHTML = yourPlate(duel, life.you).match(/<div class="life[\s\S]*$/)[0]; } });
    for (const pull of [...result.mine.pulls, ...result.theirs.pulls]) if (pull) { cards.get(pull.kite.id)?.remove(); cards.delete(pull.kite.id); }
    life = null;
    root.classList.remove('clashing');
    if (duel.over) return onOver(duel, { over: at.over, result });
    nextRound(duel, result);
    cursor = 0;
    const took = arrange({ dealing: true });
    refresh();
    await pause(took * 0.7);
    busy = false;
    refresh();
  }

  const stagePoint = (ev) => {
    const box = root.getBoundingClientRect();
    return [((ev.clientX - box.left) / box.width) * 1280, ((ev.clientY - box.top) / box.height) * 800];
  };
  const kiteAt = (target) => duel.you.hand.find((kite) => kite.id === target.closest?.('.card')?.dataset.id);

  root.addEventListener('pointerdown', (ev) => {
    const kite = kiteAt(ev.target);
    if (busy || !kite || ev.button) return;
    drag = { kite, start: stagePoint(ev), moved: false };
  });
  root.addEventListener('pointermove', (ev) => {
    if (!drag) return;
    const [x, y] = stagePoint(ev);
    if (!drag.moved && Math.hypot(x - drag.start[0], y - drag.start[1]) < 8) return;
    drag.moved = true;
    place(elementOf(drag.kite), { x, y, turn: (x - drag.start[0]) * 0.02, scale: 1, z: 120 }, { quick: true });
    root.querySelectorAll('.slot').forEach((el, i) => el.classList.toggle('target', i === slotAt(x, y)));
  });
  root.addEventListener('pointerup', (ev) => {
    if (!drag) return;
    const { kite, moved } = drag, slot = slotAt(...stagePoint(ev)), from = duel.mine.indexOf(kite);
    drag = null;
    if (moved) {
      if (slot >= 0) tie(kite, slot);
      else if (from >= 0) takeBack(from);
      else arrange();
      refresh();
    } else if (from >= 0) takeBack(from);
    else tie(kite);
  });
  root.addEventListener('click', (ev) => act(ev.target.closest('[data-do]')?.dataset.do));

  function act(what) {
    if (what === 'fly') letFly();
    if (what === 'hint') hint();
    if (what === 'undo' && !busy && undoTie(duel)) { sound.untie(); arrange(); refresh(); }
  }

  function onKey(ev) {
    if (!root.isConnected) return document.removeEventListener('keydown', onKey);
    if (at.over.childElementCount || ev.ctrlKey || ev.metaKey) return;
    const key = ev.key.toLowerCase(), slot = 'qwert'.indexOf(key);
    if (key >= '1' && key <= '9') { const kite = inHand()[key - 1]; if (kite) tie(kite); }
    else if (key.length === 1 && slot >= 0) { if (duel.mine[slot]) takeBack(slot); else { cursor = slot; refresh(); } }
    else act({ enter: 'fly', h: 'hint', z: 'undo' }[key]);
  }
  document.addEventListener('keydown', onKey);

  busy = true;
  const took = arrange({ dealing: true });
  refresh();
  const ready = pause(took).then(() => { busy = false; refresh(); });
  return { at, root, tie, hint, refresh, arrange, cheer, letFly, ready };
}
