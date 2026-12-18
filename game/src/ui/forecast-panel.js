// The forecast: what the rival means to do this round and where its line is weakest, so you can plan
// your answer.
import { forecast } from '../rivals/the-rival-ties-its-line.js';
import { theirWeighed } from '../duel/the-duel-round-by-round.js';

const PLACE = ['1st', '2nd', '3rd', '4th', '5th'];

export function forecastHtml(duel) {
  const f = forecast(theirWeighed(duel), duel.clouded);
  return `<h3>Rival forecast</h3><p class="plan">${f.plan}</p>
    <p>Strong <b class="bad">${PLACE[f.strong]} (${f.strongPower})</b> \u00b7 weak <b class="good">${PLACE[f.weak]} (${f.weakPower})</b></p>
    <p>Updraft <b>+2</b> in the <b>${PLACE[duel.updraft]}</b> slot</p>`;
}
