// The two cats' plates: face, name, life in the biggest figures on the table, and string. A cat's
// face follows the duel: smug when winning, worried when it is nearly cut loose.
import { BUTTON, catPortrait } from '../art/cat-portraits.js';

const lifeBar = (life, max) => `<div class="life ${life <= max * 0.3 ? 'low' : ''}"><small>LIFE</small><b>${life}</b><i>of ${max}</i><div class="bar"><span style="width:${(life / max) * 100}%"></span></div></div>`;

export function rivalPlate(duel, life = duel.foe.life) {
  const { rival, foe, you } = duel;
  const mood = life <= foe.max * 0.3 ? 'sad' : you.life < life ? 'smug' : 'calm';
  return `<div class="who">${catPortrait(rival.look, 92, mood)}<div><b>${rival.name}</b><span>${rival.roof}</span></div></div>${lifeBar(life, foe.max)}<div class="trick"><b>Trick</b> ${rival.trick}</div>`;
}

export function yourPlate(duel, life = duel.you.life) {
  const { you, foe } = duel;
  const mood = life <= you.max * 0.3 ? 'sad' : life > foe.life ? 'glad' : 'calm';
  return `<div class="who">${catPortrait(BUTTON, 84, mood)}<div><b>You</b><span>${you.prizes.length ? `${you.prizes.length} prize kite${you.prizes.length > 1 ? 's' : ''} won` : 'Button, rooftop cat'}</span></div></div>${lifeBar(life, you.max)}`;
}
