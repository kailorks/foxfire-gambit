// The flight log: the last rounds in a line each, newest first, and the trinkets tied to your spool.
import { trinketIcon } from '../art/trinket-icons.js';

export function logHtml(log) {
  const rows = log.slice(0, 3).map((r) => `<li><b>R${r.round}</b> ${r.cuts} cut, ${r.lost} lost <em>\u2212${r.dealt} / \u2212${r.taken}</em></li>`).join('');
  return `<h3>Flight log</h3><ol>${rows || '<li>The wind is up. Tie your line.</li>'}</ol>`;
}

export function trinketsHtml(trinkets) {
  return trinkets.length ? trinkets.slice(-4).map((t) => `<span title="${t.text}">${trinketIcon(t.art, 24)}${t.name}</span>`).join('') : '<span class="none">Win a roof to earn a trinket</span>';
}
