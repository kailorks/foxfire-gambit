// Foxfire Gambit starts here: scales the 1280 x 800 stage to the window and moves between the
// screens (title, road, quick duel, daily duel, rules). A ?shot= address stages a screenshot scene.
import { RIVALS } from './rivals/eight-rivals-of-the-night-market.js';
import { startDuel } from './duel/a-round-opens-with-bleeding-and-an-omen.js';
import { hashText, todaySeed } from './cards/seeded-random-so-every-deal-replays.js';
import { afterDuel, duelOnTheRoad, newRoad, takeCharmAndRest } from './road/the-road-of-eight-duels.js';
import { bestReach, noteReach } from './road/remember-the-best-reach.js';
import { mountTitle } from './screens/the-title-screen.js';
import { mountDuelTable } from './screens/the-duel-table.js';
import { mountRivalBoard } from './screens/pick-a-rival-for-a-quick-duel.js';
import { mountRules } from './screens/how-to-play-in-five-lines.js';
import { showVictory } from './screens/victory-lanterns-and-a-charm-to-choose.js';
import { showDefeat } from './screens/defeat-your-lantern-goes-out.js';
import { toggleMute } from './audio/card-sounds-made-on-the-fly.js';
import { stageScene } from './shots/stage-each-screenshot-scene.js';

const stage = document.getElementById('stage');

function fit() {
  const s = Math.min(window.innerWidth / 1280, window.innerHeight / 800);
  stage.style.transform = `translate(-50%, -50%) scale(${s})`;
}
window.addEventListener('resize', fit);
fit();

function clear() {
  stage.innerHTML = '';
}

export function goTitle() {
  clear();
  mountTitle(stage, {
    best: bestReach(),
    onPick: (what) => ({ road: () => playRoad(newRoad()), quick: goBoard, daily: playDaily, rules: goRules })[what](),
  });
}

function goRules() {
  clear();
  mountRules(stage, { onBack: goTitle });
}

function goBoard() {
  clear();
  mountRivalBoard(stage, { reached: bestReach() + 1, onBack: goTitle, onPick: (i) => playSingle(RIVALS[i], Date.now() % 1e9, `Quick duel \u00b7 ${RIVALS[i].name}`) });
}

function playDaily() {
  const seed = todaySeed();
  const rival = RIVALS[2 + (hashText(seed) % 6)];
  playSingle(rival, seed, `Daily duel \u00b7 ${seed.slice(6)}`);
}

function playSingle(rival, seed, heading) {
  clear();
  mountDuelTable(stage, {
    duel: startDuel({ seed, rival }),
    heading,
    onEnd: (duel, { overlay }) => {
      if (duel.over.winner === 'you') showVictory(overlay, { duel, onTitle: goTitle });
      else showDefeat(overlay, { duel, onRetry: () => playSingle(rival, seed, heading), onTitle: goTitle });
    },
  });
}

function playRoad(road) {
  clear();
  mountDuelTable(stage, {
    duel: duelOnTheRoad(road),
    heading: `The Road \u00b7 Duel ${road.step + 1} of 8`,
    onEnd: (duel, { overlay }) => {
      const offers = afterDuel(road, duel);
      noteReach(road.step + (road.lost ? 1 : 0));
      if (road.lost) return showDefeat(overlay, { duel, reach: road.step + 1, onRetry: () => playRoad(newRoad()), onTitle: goTitle });
      showVictory(overlay, {
        duel, offers, roadDone: road.done, step: road.step,
        onChoose: (id) => { takeCharmAndRest(road, id); playRoad(road); },
        onTitle: goTitle,
      });
    },
  });
}

document.addEventListener('keydown', (ev) => {
  if (ev.key.toLowerCase() === 'm') toggleMute();
  const overlay = stage.querySelector('.overlay');
  if (overlay?.childElementCount && overlay.onkey) overlay.onkey(ev.key);
});

const shot = new URLSearchParams(location.search).get('shot');
if (shot) stageScene(stage, shot, { mountDuelTable, mountTitle, showVictory, showDefeat }).then(() => { document.body.dataset.ready = 'yes'; });
else {
  goTitle();
  document.body.dataset.ready = 'yes';
}
