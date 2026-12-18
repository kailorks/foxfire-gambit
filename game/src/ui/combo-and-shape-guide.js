// The two lists a flier keeps glancing at: the line combos and the clean sweep (lit while
// your line holds one) and what each shape of kite gives.
import { COMBOS } from '../rules/line-combos.js';
import { SWEEP } from '../rules/clash-slot-by-slot.js';
import { SHAPES } from '../kites/four-shapes-of-kite.js';
import { shapeMark } from '../art/kite-pictures.js';

export function guideHtml(liveCombos, sweeping) {
  const live = new Set(liveCombos.map((c) => c.id));
  return `<h3>Line combos</h3>${COMBOS.map((c) => `<div class="combo ${live.has(c.id) ? 'live' : ''}"><b>${c.name}</b><span>${c.how}</span><em>+${c.lift}</em></div>`).join('')}<div class="combo ${sweeping ? 'live' : ''}"><b>Clean sweep</b><span>cut all five slots</span><em>\u2212${SWEEP}</em></div>
    <div class="shapes">${SHAPES.map((s) => `<div>${shapeMark(s.id, 24)}<b style="color:${s.deep}">${s.gift}</b></div>`).join('')}</div>`;
}
