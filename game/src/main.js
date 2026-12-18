// Cut Loose starts here: fits the 1280 x 800 stage to the window and moves between the title, the
// Wind Festival, Quick Flight, the Daily Wind, the album and the rules.
import { startDuel } from './duel/the-duel-round-by-round.js';
import { festivalDuel, newFestival, rememberRoof, roofsReached, takeTrinketAndRest, winRoof } from './festival/the-climb-over-eight-roofs.js';
import { RIVAL_BY_ID, RIVALS } from './rivals/eight-rooftop-cats.js';
import { PRIZES } from './kites/eight-prize-kites.js';
import { hash } from './kites/seeded-shuffle.js';
import { openDuelTable } from './screens/duel-table.js';
import { openTitle } from './screens/title.js';
import { showVictory } from './screens/victory.js';
import { showDefeat } from './screens/defeat.js';
import { openRivals } from './screens/choose-a-rival.js';
import { openAlbum } from './screens/kite-album.js';
import { openRules } from './screens/how-to-fly.js';
import { toggleSound } from './audio/rooftop-sounds.js';
import { stagePhoto } from './shots/stage-a-photo.js';

const stage = document.getElementById('stage');

function fitStage() {
  stage.style.transform = `translate(-50%, -50%) scale(${Math.min(innerWidth / 1280, innerHeight / 800)})`;
}

const newSeed = () => Math.floor(Math.random() * 1e9);

function title() {
  openTitle(stage, {
    reached: roofsReached(),
    choose: (what) => ({ festival: () => festival(newFestival(newSeed())), quick, daily, album: () => openAlbum(stage, { choose: title }), rules: () => openRules(stage, { choose: title }) })[what](),
  });
}

function festival(climb) {
  openDuelTable(stage, {
    duel: festivalDuel(climb),
    heading: `Roof ${climb.roof + 1} of 8`,
    onOver(duel, { over, result }) {
      if (duel.over === 'foe') return showDefeat(over, { duel, result, roof: climb.roof + 1, choose: (what) => (what === 'again' ? festival(newFestival(newSeed())) : title()) });
      const offers = winRoof(climb, duel);
      rememberRoof(climb.roof + 1);
      showVictory(over, { duel, result, offers, prize: climb.prizes[0], crowned: !offers.length, choose: (what) => {
        if (what === 'back') return title();
        if (what === 'again') return festival(newFestival(newSeed()));
        takeTrinketAndRest(climb, what);
        festival(climb);
      } });
    },
  });
}

/** Outside the festival you fly with the prizes of the roofs below. */
const prizesBefore = (rival) => PRIZES.slice(0, RIVALS.indexOf(rival)).map((prize) => prize.id).reverse();

function single(rival, seed, heading, again) {
  openDuelTable(stage, {
    duel: startDuel({ seed, rival, prizes: prizesBefore(rival) }), heading,
    onOver(duel, { over, result }) {
      const choose = (what) => (what === 'again' ? again() : title());
      if (duel.over === 'you') showVictory(over, { duel, result, choose });
      else showDefeat(over, { duel, result, choose });
    },
  });
}

function quick() {
  openRivals(stage, { reached: roofsReached(), choose: (id) => {
    if (id === 'back') return title();
    const fly = () => single(RIVAL_BY_ID[id], newSeed(), 'Quick Flight', fly);
    fly();
  } });
}

function daily() {
  const day = new Date().toISOString().slice(0, 10);
  single(RIVALS[hash(day) % RIVALS.length], day, 'Daily Wind', daily);
}

addEventListener('resize', fitStage);
fitStage();
document.addEventListener('keydown', (ev) => { if (ev.key.toLowerCase() === 'm') toggleSound(); });

const photo = new URLSearchParams(location.search).get('photo');
if (photo) stagePhoto(stage, photo).then(() => { document.body.dataset.ready = 'yes'; });
else {
  title();
  document.body.dataset.ready = 'yes';
}
