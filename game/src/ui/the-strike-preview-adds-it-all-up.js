// The strike preview: what the chosen cards make, the damage in big figures with each source listed,
// the gifts they bring, and the verdict against the omen (snuff or not). With nothing chosen it says
// what to do instead.
import { suitGlyph } from '../art/suit-glyphs-drawn-in-svg.js';
import { outranks } from '../rules/a-strike-that-outranks-the-omen-snuffs-it.js';

export function previewHtml(tally, omen, { tiesSnuff = false, foeWard = 0 } = {}) {
  if (!tally) {
    return `<div class="pv-empty"><b>Choose 1 to 5 cards</b><span>Click cards or press 1 to 8. Make a pattern that outranks the omen to snuff it.</span></div>`;
  }
  const snuff = outranks(tally, omen, { tiesSnuff });
  const gifts = [
    tally.heal ? `<span>${suitGlyph('brook', 18)} heal ${tally.heal}</span>` : '',
    tally.sting ? `<span>${suitGlyph('thorn', 18)} bleed ${tally.sting}</span>` : '',
    tally.ward ? `<span>${suitGlyph('moon', 18)} ward ${tally.ward}</span>` : '',
  ].join('');
  const verdict = snuff
    ? `<div class="verdict snuff">Outranks ${omen.pattern.name}: <b>SNUFF IT</b><small>its hit halves, its gifts are lost</small></div>`
    : `<div class="verdict miss">${tally.pattern.rank === omen.pattern.rank ? `Ties ${omen.pattern.name}: needs a card above ${omen.top}` : `Below ${omen.pattern.name}: the omen lands in full`}</div>`;
  return `<div class="pv-pattern">${tally.pattern.name}</div>
    <div class="pv-damage"><b>${tally.damage}</b><span>damage${foeWard ? ` <i>(${foeWard} warded)</i>` : ''}</span></div>
    <div class="pv-lines">${tally.lines.join(' · ')}</div>
    <div class="pv-gifts">${gifts}</div>${verdict}`;
}
