// How to play, on one screen: the round in five steps, the four suit gifts with their marks, and the
// keys.
import { SUITS } from '../cards/four-suits-each-with-a-colour-shape-and-gift.js';
import { suitGlyph } from '../art/suit-glyphs-drawn-in-svg.js';

export function mountRules(stage, { onBack }) {
  const el = document.createElement('div');
  el.className = 'screen rules-screen';
  el.innerHTML = `<div class="felt dim"></div><div class="rules-card">
    <h2>How a round goes</h2>
    <ol class="steps">
      <li><b>The rival shows its omen</b>: the cards it will strike with, face up, with the damage they will do.</li>
      <li><b>You may swap</b> up to 3 cards once (<kbd>S</kbd>).</li>
      <li><b>Strike with 1 to 5 cards</b> (<kbd>1</kbd>\u2013<kbd>8</kbd> to choose, <kbd>\u21b5</kbd> to strike). The best pattern in them counts; the rest ride along for their gifts.</li>
      <li><b>Outrank the omen and you snuff it</b>: a higher pattern, or the same one with a higher top card. A snuffed omen hits at half and loses its gifts.</li>
      <li><b>Then the omen lands.</b> Both draw back to 7. First lantern to go out loses.</li>
    </ol>
    <div class="gifts">${SUITS.map((s) => `<div class="gift-row">${suitGlyph(s.id, 44)}<div><b style="color:${s.light}">${s.name} \u00b7 ${s.gift}</b><span>${s.giftText}</span></div></div>`).join('')}</div>
    <p class="rules-foot">Damage = the pattern's base + 1 for every 8 points of value in its cards + Ember burns. <kbd>H</kbd> asks your fox sense for an answer. <kbd>M</kbd> mutes.</p>
    <button class="btn gold big" data-back>Back</button></div>`;
  stage.appendChild(el);
  el.addEventListener('click', (ev) => { if (ev.target.closest('[data-back]')) onBack(); });
  const onKey = (ev) => {
    if (!el.isConnected) return document.removeEventListener('keydown', onKey);
    if (ev.key === 'Escape' || ev.key === 'Enter') onBack();
  };
  document.addEventListener('keydown', onKey);
  return el;
}
