// The omen banner under the rival's face-up cards: the rival's announced strike in plain words (its
// pattern, its damage, its gifts) and the tell, one word for the mood it is in. Sable the Magpie keeps
// one card hidden, so her damage shows as a range.
import { suitGlyph } from '../art/suit-glyphs-drawn-in-svg.js';
import { readTheTell } from '../rivals/the-rival-chooses-its-omen.js';

export function omenBannerHtml(omen, rival, { hidden = false } = {}) {
  if (!omen) return '';
  const dmg = hidden ? `${Math.max(0, omen.damage - 3)}\u2013${omen.damage + 3}` : String(omen.damage);
  const gifts = [
    omen.ward ? `<span>${suitGlyph('moon', 18)} ward ${omen.ward}</span>` : '',
    omen.heal ? `<span>${suitGlyph('brook', 18)} heal ${omen.heal}</span>` : '',
    omen.sting ? `<span>${suitGlyph('thorn', 18)} bleed ${omen.sting}</span>` : '',
  ].join('');
  return `<div class="omen-tag">OMEN</div>
    <div class="omen-what"><b>${omen.pattern.name}${hidden ? ' <i>(one card hidden)</i>' : ''}</b><span class="omen-dmg">${dmg} dmg</span>${gifts}</div>
    <div class="omen-tell">${rival.name} looks <b>${readTheTell(omen)}</b></div>`;
}
