// The combo list, one line each, lit while your line holds it.
import { COMBOS } from '../rules/line-combos.js';
import { SWEEP } from '../rules/clash-slot-by-slot.js';

const row = (name, how, gain, live) => `<div class="combo ${live ? 'live' : ''}"><b>${name}</b><span>${how}</span><em>${gain}</em></div>`;

export function comboGuideHtml(liveCombos, sweeping) {
  const live = new Set(liveCombos.map((c) => c.id));
  return `<h3>Combos</h3>${COMBOS.map((c) => row(c.name, c.how, `+${c.lift}`, live.has(c.id))).join('')}${row('Sweep', 'cut all five', `\u2212${SWEEP}`, sweeping)}`;
}
