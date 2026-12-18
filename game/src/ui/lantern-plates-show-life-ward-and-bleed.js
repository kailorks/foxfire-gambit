// A duelist's plate: portrait, name, a lantern-glass life bar with the number large beside it (red
// and pulsing when low), and chips for ward and bleed. Charms or the rival's quirk sit underneath.
import { markGlyph, suitGlyph } from '../art/suit-glyphs-drawn-in-svg.js';

export function plateHtml(side, { portrait, title = '', note = '', charms = [] }) {
  const ratio = Math.max(0, side.life) / side.maxLife;
  const low = ratio <= 0.34 ? 'low' : '';
  return `<div class="plate-head">${portrait}<div class="who"><div class="name">${side.name}</div><div class="title">${title}</div></div></div>
    <div class="life ${low}"><div class="glass"><div class="fill" style="width:${(ratio * 100).toFixed(1)}%"></div></div>
      <div class="num"><b>${Math.max(0, side.life)}</b><small>/${side.maxLife}</small></div></div>
    <div class="chips">
      <span class="chip ward ${side.ward ? '' : 'off'}">${suitGlyph('moon', 20)} Ward ${side.ward}</span>
      <span class="chip bleed ${side.bleed ? '' : 'off'}">${suitGlyph('thorn', 20)} Bleed ${side.bleed}</span>
    </div>
    ${note ? `<div class="note">${note}</div>` : ''}
    ${charms.length ? `<div class="charms">${charms.map((c) => `<span class="charm-chip" title="${c.name}: ${c.text}">${markGlyph(c.icon, 22)}</span>`).join('')}</div>` : ''}`;
}
