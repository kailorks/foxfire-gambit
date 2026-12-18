// Draws the duel: the table's layout, where every card goes, and all the live numbers around them. It
// only looks at the duel; the moves are in duel-table.js.
import { sortHand } from '../kites/thirty-six-named-kites.js';
import { clash } from '../rules/clash-slot-by-slot.js';
import { myWeighed, stringLeft, theirWeighed } from '../duel/the-duel-round-by-round.js';
import { theirsAsSeen } from '../duel/a-friendly-hint.js';
import { faceOff } from '../rules/when-prize-kites-meet.js';
import { rooftopSky } from '../art/rooftop-sky.js';
import { kiteCard } from '../ui/kite-card.js';
import { handPlace, MY_Y, myPlace, theirPlace, THEIR_BASKET, YOUR_BASKET } from '../ui/table-places.js';
import { pilesHtml } from '../ui/your-piles.js';
import { rivalHandHtml } from '../ui/rival-hand.js';
import { rivalPlate, yourPlate } from '../ui/cat-plates.js';
import { spoolHtml } from '../ui/spool-of-string.js';
import { intentHtml } from '../ui/intent-panel.js';
import { outcomeHtml } from '../ui/outcome-panel.js';
import { comboGuideHtml } from '../ui/combo-guide.js';
import { pawsHtml } from '../ui/paws-panel.js';
import { aimHtml, badgesHtml } from '../ui/aim-markers.js';
import { slotsHtml, verdictsHtml } from '../ui/slot-verdicts.js';
import { ribbonsHtml } from '../ui/combo-ribbons.js';
import { stringsHtml } from '../ui/strings-between-kites.js';
import { logHtml, trinketsHtml } from '../ui/flight-log.js';
import { place } from '../fx/slide-and-snap.js';
import { cloudOver, flip } from '../fx/flip-a-card.js';
import { deal } from '../fx/deal-the-hand.js';
import { sound } from '../audio/rooftop-sounds.js';

const LAYOUT = `
  <div class="strings" data-at="strings"></div><div class="slots" data-at="slots"></div>
  <section class="plate rival" data-at="rival"></section><section class="paper log" data-at="log"></section>
  <div class="piles" data-at="piles"></div><section class="plate you" data-at="you"></section><div class="rival-hand" data-at="rivalHand"></div>
  <aside class="right"><div class="roof" data-at="roof"></div><section class="paper intent" data-at="intent"></section><section class="paper outcome" data-at="outcome"></section>
    <section class="paper guide" data-at="guide"></section><section class="paper paw-box" data-at="paws"></section>
    <div class="buttons"><button data-do="hint">Hint <kbd>H</kbd></button><button data-do="undo">Undo <kbd>Z</kbd></button><button class="fly" data-do="fly">LET FLY! <kbd>Enter</kbd></button></div></aside>
  <div class="cards" data-at="cards"></div><div class="ribbons" data-at="ribbons"></div><div class="verdicts" data-at="verdicts"></div><div class="aims" data-at="aims"></div><div class="fx" data-at="fx"></div><div class="over" data-at="over"></div>`;

export function drawDuel(stage, duel, heading) {
  stage.innerHTML = `<div class="screen table">${rooftopSky(duel.rival.sky)}${LAYOUT}</div>`;
  const root = stage.firstElementChild, cards = new Map();
  const at = Object.fromEntries([...root.querySelectorAll('[data-at]')].map((el) => [el.dataset.at, el]));
  const inHand = () => sortHand(duel.you.hand.filter((kite) => !duel.mine.includes(kite)));

  function elementOf(kite) {
    if (!cards.has(kite.id)) {
      const el = kiteCard(kite);
      el.classList.add('down');
      cards.set(kite.id, el);
      at.cards.appendChild(el);
      place(el, kite.owner === 'you' ? YOUR_BASKET : THEIR_BASKET, { quick: true });
      void el.offsetWidth;
    }
    return cards.get(kite.id);
  }

  /** Sends every card to its place; new ones are dealt in. Returns how long that takes. */
  function arrange({ dealing = false } = {}) {
    const fresh = [], hand = inHand();
    const put = (kite, to) => {
      const isNew = !cards.has(kite.id), el = elementOf(kite);
      if (isNew && dealing) fresh.push({ el, to, up: true });
      else { place(el, to); flip(el, true); }
      return el;
    };
    duel.theirs.forEach((kite, i) => { if (kite) cloudOver(put(kite, theirPlace(i)), duel.clouded.includes(i)); });
    duel.mine.forEach((kite, i) => { if (kite) put(kite, myPlace(i)); });
    hand.forEach((kite, i) => put(kite, handPlace(i, hand.length)));
    if (!fresh.length) return 300;
    sound.deal(fresh.length);
    return deal(fresh, YOUR_BASKET);
  }

  /** Redraws every number and label. */
  function refresh({ hinted = null, aiming = null, cursor = 0, busy = false, life = null } = {}) {
    const [mine, seen] = faceOff(myWeighed(duel), theirsAsSeen(duel)), result = clash(mine, seen, duel.you.tricks, duel.foe.tricks);
    const draw = (spot, html) => { at[spot].innerHTML = html; };
    draw('rival', rivalPlate(duel, life?.foe));
    draw('you', `${yourPlate(duel, life?.you)}<div class="spool">${spoolHtml(stringLeft(duel), duel.you.string, duel.you.carry)}</div><div class="trinkets">${trinketsHtml(duel.you.tricks)}</div>`);
    draw('log', logHtml(duel.log));
    draw('roof', `<b>${heading}</b><span>Round ${duel.round}</span>`);
    draw('piles', pilesHtml(duel.you));
    draw('rivalHand', rivalHandHtml(duel));
    draw('intent', intentHtml(duel));
    draw('outcome', outcomeHtml(duel, result));
    draw('guide', comboGuideHtml(mine.combos, result.sweep));
    draw('paws', pawsHtml(duel, aiming, hinted?.paw));
    draw('aims', aimHtml(duel, aiming) || badgesHtml(duel));
    draw('slots', slotsHtml({ mine, updraft: duel.updraft, tailwind: duel.tailwind, cursor }));
    draw('verdicts', verdictsHtml({ mine, seen, clash: result, clouded: duel.clouded }));
    draw('ribbons', ribbonsHtml(theirWeighed(duel), { top: 183, step: -20, owner: 'theirs' }) + ribbonsHtml(mine, { top: MY_Y + 86, step: 26, owner: 'mine' }));
    draw('strings', stringsHtml(duel.mine, duel.theirs));
    markHand(hinted);
    for (const button of root.querySelectorAll('.buttons button')) button.disabled = busy;
    root.querySelector('.buttons .fly').classList.toggle('ready', !busy && result.dealt >= duel.foe.life);
  }

  function markHand(hinted) {
    const left = stringLeft(duel);
    for (const el of cards.values()) { el.classList.remove('dear', 'hinted'); el.querySelector('.hint-tag')?.remove(); }
    for (const kite of inHand()) {
      const el = elementOf(kite), slot = hinted?.line.indexOf(kite) ?? -1;
      el.classList.toggle('dear', kite.value > left);
      el.classList.toggle('hinted', slot >= 0);
      if (slot >= 0) el.insertAdjacentHTML('beforeend', `<div class="hint-tag">Hint \u25b8 ${slot + 1}</div>`);
    }
  }

  function clearFlown() {
    for (const [id, el] of cards) if (!duel.you.hand.some((k) => k.id === id) && !duel.theirs.some((k) => k?.id === id)) { el.remove(); cards.delete(id); }
  }

  return { root, at, inHand, elementOf, arrange, refresh, clearFlown };
}
