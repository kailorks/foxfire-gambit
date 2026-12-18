// The last clash laid out on the end screens: your five kites on their string, the ones that cut whole
// and the ones that were cut torn in two, each with what it dealt or cost.
import { stillCard } from './kite-card.js';

export function lastLineHtml(result) {
  if (!result) return '';
  return `<div class="last-line"><svg viewBox="0 0 700 40" preserveAspectRatio="none"><path d="M-40 4Q70 34 210 20T490 20T740 4" fill="none" stroke="#fff" stroke-width="7"/><path d="M-40 4Q70 34 210 20T490 20T740 4" fill="none" stroke="#d3281d" stroke-width="4"/></svg>${result.slots.map((slot, i) => {
    const kite = result.mine.pulls[i]?.kite, lost = slot.winner === 'foe';
    const tag = slot.winner === 'none' ? 'TANGLE' : !slot.damage ? 'BRACED' : `${lost ? 'LOST' : 'CUT'} ${slot.damage}`;
    const card = !kite ? '<div class="gap"></div>' : lost ? `<div class="torn top">${stillCard(kite)}</div><div class="torn foot">${stillCard(kite)}</div>` : stillCard(kite);
    return `<div class="flown ${lost ? 'lost' : 'held'}">${card}<b>${tag}</b></div>`;
  }).join('')}</div>`;
}
