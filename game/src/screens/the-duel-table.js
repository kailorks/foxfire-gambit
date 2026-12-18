// The duel table: lays out both hands, the omen, the plates, the pattern ladder and the strike
// preview; takes clicks and keys; and plays a round out step by step (cards fly to the felt, the omen
// flips, SNUFFED! thumps down, numbers rise off the plates) before dealing the next hands.
import { sortHand } from '../cards/a-deck-holds-forty-cards-one-to-ten-per-suit.js';
import { flag } from '../charms/twenty-four-charms-found-on-the-road.js';
import { canSwap, swapCards } from '../duel/swap-a-few-cards-once-a-round.js';
import { strike, weighYourStrike } from '../duel/play-a-strike-and-resolve-the-round.js';
import { bestAnswer } from '../duel/the-best-answer-to-an-omen.js';
import { foxPortrait, portrait } from '../art/portraits-of-the-fox-and-its-rivals.js';
import { sounds, wakeAudio } from '../audio/card-sounds-made-on-the-fly.js';
import { CardTable, wait } from '../ui/cards-slide-flip-and-snap-into-place.js';
import { DECKS, omenPlaces, rivalHandPlaces, strikePlaces, yourHandPlaces } from '../ui/table-places-for-every-card.js';
import { plateHtml } from '../ui/lantern-plates-show-life-ward-and-bleed.js';
import { ladderHtml } from '../ui/the-pattern-ladder-lights-omen-and-strike.js';
import { previewHtml } from '../ui/the-strike-preview-adds-it-all-up.js';
import { omenBannerHtml } from '../ui/the-omen-banner-reads-the-rival.js';
import { floatNumber, stamp } from '../ui/numbers-rise-off-every-hit.js';
import { clashHtml } from '../ui/the-clash-line-says-who-outranks-whom.js';
import { pilesHtml } from '../ui/deck-and-spent-piles-on-the-felt.js';

const PLATE_SPOT = { foe: { x: 120, y: 92 }, you: { x: 120, y: 664 } };

export function mountDuelTable(stage, { duel, heading = '', onEnd }) {
  const el = document.createElement('div');
  el.className = 'screen table-screen';
  el.innerHTML = `
    <div class="felt"><div class="felt-rim"></div></div>
    <div class="garland">${Array.from({ length: 9 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>
    <div class="plate foe" data-ref="foePlate"></div>
    <div class="plate you" data-ref="youPlate"></div>
    <div class="omen-banner" data-ref="banner"></div>
    <div class="clash" data-ref="clash"></div>
    <div class="piles" data-ref="piles"></div>
    <aside class="side">
      <div class="heading" data-ref="heading"></div>
      <div class="ladder-box" data-ref="ladder"></div>
      <div class="preview" data-ref="preview"></div>
      <div class="buttons">
        <button data-act="swap" class="btn ghost"><kbd>S</kbd> Swap <span data-ref="swapInfo"></span></button>
        <button data-act="hint" class="btn ghost"><kbd>H</kbd> Fox sense</button>
        <button data-act="strike" class="btn gold"><kbd>\u21b5</kbd> Strike</button>
      </div>
    </aside>
    <div class="card-layer" data-ref="cards"></div>
    <div class="fx-layer" data-ref="fx"></div>
    <div class="overlay" data-ref="overlay"></div>`;
  stage.appendChild(el);
  const ref = Object.fromEntries([...el.querySelectorAll('[data-ref]')].map((n) => [n.dataset.ref, n]));
  const table = new CardTable(ref.cards, DECKS);
  const chosen = new Set();
  let busy = false;
  let shown = null; // plate values while a round plays out

  const hiddenOmenId = () => (duel.rival.hideOne && duel.omen ? duel.omen.cards[duel.omen.cards.length - 1].id : null);
  const hand = () => sortHand(duel.you.hand);
  const chosenCards = () => duel.you.hand.filter((c) => chosen.has(c.id));

  function renderPlates() {
    const you = shown?.you ?? duel.you, foe = shown?.foe ?? duel.foe;
    ref.foePlate.innerHTML = plateHtml(foe, { portrait: portrait(duel.rival.kind, duel.rival.fur, duel.rival.coat, 84), title: duel.rival.title, note: duel.rival.quirk });
    ref.youPlate.innerHTML = plateHtml({ ...you, name: 'You' }, { portrait: foxPortrait(84), title: 'the Lantern Fox', charms: duel.you.mods });
  }

  function render({ stagger = 0 } = {}) {
    const places = new Map();
    const omenIds = new Set(duel.omen ? duel.omen.cards.map((c) => c.id) : []);
    rivalHandPlaces(duel.foe.hand, omenIds, places);
    if (duel.omen) omenPlaces(duel.omen.cards, places, { hiddenId: hiddenOmenId() });
    yourHandPlaces(hand(), chosen, places);
    table.arrange(places, { stagger });
    renderPlates();
    ref.piles.innerHTML = pilesHtml(duel);
    const tally = chosen.size ? weighYourStrike(duel, chosenCards()) : null;
    ref.ladder.innerHTML = ladderHtml(duel.omen?.pattern, tally?.pattern);
    ref.preview.innerHTML = previewHtml(tally, duel.omen, { tiesSnuff: flag(duel.you.mods, 'tiesSnuff') === true, foeWard: duel.foe.ward + (duel.omen?.ward || 0) });
    ref.banner.innerHTML = omenBannerHtml(duel.omen, duel.rival, { hidden: !!hiddenOmenId() });
    const clash = clashHtml(tally, duel.omen, { tiesSnuff: flag(duel.you.mods, 'tiesSnuff') === true });
    ref.clash.className = busy || duel.over ? 'clash' : clash.cls;
    ref.clash.innerHTML = busy || duel.over ? '' : clash.html;
    ref.heading.innerHTML = `${heading}<span>Round ${duel.round}</span>`;
    ref.swapInfo.textContent = `(${duel.you.swapsLeft} left, up to ${duel.you.swapSize})`;
    el.querySelector('[data-act=strike]').disabled = busy || chosen.size === 0 || chosen.size > 5;
    el.querySelector('[data-act=swap]').disabled = busy || !canSwap(duel, [...chosen]);
  }

  function toggle(card) {
    if (busy || !card) return;
    wakeAudio();
    if (chosen.has(card.id)) chosen.delete(card.id);
    else if (chosen.size < 5) chosen.add(card.id);
    sounds.pick();
    render();
  }

  async function doSwap() {
    if (busy || !canSwap(duel, [...chosen])) return;
    swapCards(duel, [...chosen]);
    chosen.clear();
    sounds.flick();
    sounds.flick(0.12);
    render({ stagger: 70 });
  }

  function hint() {
    if (busy || duel.over) return;
    const best = bestAnswer(duel);
    chosen.clear();
    for (const c of best.strike.cards) chosen.add(c.id);
    sounds.pick();
    render();
  }

  async function doStrike() {
    if (busy || chosen.size === 0) return;
    wakeAudio();
    busy = true;
    const played = chosenCards(), omen = duel.omen, rest = duel.you.hand.filter((c) => !chosen.has(c.id));
    const foeRest = duel.foe.hand;
    shown = { you: { ...duel.you }, foe: { ...duel.foe } };
    const events = strike(duel, [...chosen]);
    chosen.clear();
    await playOut(events, { played, omen, rest, foeRest });
    shown = null;
    busy = false;
    if (duel.over) return finish();
    render({ stagger: 80 });
    sounds.flick();
  }

  async function playOut(events, { played, omen, rest, foeRest }) {
    const reveal = events.find((e) => e.kind === 'reveal');
    ref.clash.innerHTML = '';
    ref.clash.className = 'clash';
    shown.you.ward += reveal.yours.ward;
    shown.foe.ward += reveal.omen.ward;
    const places = new Map();
    rivalHandPlaces(foeRest, new Set(omen.cards.map((c) => c.id)), places);
    omenPlaces(omen.cards, places, {});
    yourHandPlaces(sortHand(rest), new Set(), places);
    strikePlaces(played, places, { used: new Set(reveal.yours.used.map((c) => c.id)) });
    table.arrange(places);
    sounds.flick();
    await wait(480);
    sounds.snap();
    stamp(ref.fx, { text: reveal.yours.pattern.name, sub: `${reveal.yours.damage} damage`, y: 470, kind: 'pattern' });
    if (reveal.snuff) {
      await wait(300);
      for (const c of omen.cards) table.els.get(c.id)?.classList.add('mark-snuffed');
      stamp(ref.fx, { text: 'SNUFFED!', sub: 'the omen lands at half', y: 232, kind: 'snuff' });
      sounds.snuff();
    }
    await wait(650);
    for (const e of events) {
      if (e.kind === 'reveal') continue;
      if (e.kind === 'end') break;
      const side = shown[e.who === 'you' ? 'you' : 'foe'], spot = PLATE_SPOT[e.who === 'you' ? 'you' : 'foe'];
      if (e.kind === 'hit') {
        if (e.blocked) {
          side.ward -= e.blocked;
          floatNumber(ref.fx, { ...spot, x: spot.x + 70, text: `${e.blocked} warded`, kind: 'ward' });
        }
        side.life -= e.amount;
        floatNumber(ref.fx, { ...spot, text: `-${e.amount}`, kind: 'hit' });
        ref[e.who === 'you' ? 'youPlate' : 'foePlate'].classList.add('shake');
        setTimeout(() => ref[e.who === 'you' ? 'youPlate' : 'foePlate'].classList.remove('shake'), 400);
        sounds.hit();
      } else if (e.kind === 'heal') {
        side.life += e.amount;
        floatNumber(ref.fx, { ...spot, text: `+${e.amount}`, kind: 'heal' });
        sounds.heal();
      } else if (e.kind === 'sting') {
        side.bleed += e.amount;
        floatNumber(ref.fx, { ...spot, y: spot.y + 30, text: `bleed ${e.amount}`, kind: 'sting' });
      } else if (e.kind === 'bleed' || e.kind === 'burn') {
        side.life -= e.amount;
        if (e.kind === 'bleed') side.bleed = 0;
        floatNumber(ref.fx, { ...spot, text: `-${e.amount}`, kind: 'sting' });
      } else if (e.kind === 'secondWind') {
        side.life = e.amount;
        floatNumber(ref.fx, { ...spot, text: 'Second Wind!', kind: 'heal' });
      }
      renderPlates();
      await wait(420);
    }
    await wait(350);
  }

  function finish() {
    shown = null;
    renderPlates();
    onEnd?.(duel, { overlay: ref.overlay, fx: ref.fx, screen: el });
  }

  el.addEventListener('click', (ev) => {
    const cardEl = ev.target.closest('.card');
    if (cardEl && cardEl.dataset.id?.startsWith('you')) return toggle(duel.you.hand.find((c) => c.id === cardEl.dataset.id));
    const act = ev.target.closest('[data-act]')?.dataset.act;
    if (act === 'strike') doStrike();
    if (act === 'swap') doSwap();
    if (act === 'hint') hint();
  });
  const onKey = (ev) => {
    if (!el.isConnected) return document.removeEventListener('keydown', onKey);
    if (ref.overlay.childElementCount) return;
    const n = Number(ev.key);
    if (n >= 1 && n <= 8) toggle(hand()[n - 1]);
    else if (ev.key === 'Enter') doStrike();
    else if (ev.key.toLowerCase() === 's') doSwap();
    else if (ev.key.toLowerCase() === 'h') hint();
    else if (ev.key === 'Escape') { chosen.clear(); render(); }
  };
  document.addEventListener('keydown', onKey);

  render({ stagger: 90 });
  for (let i = 0; i < 7; i++) sounds.flick(i * 0.09);
  return { el, ref, table, chosen, render, duel, renderPlates, setShown: (s) => { shown = s; } };
}
