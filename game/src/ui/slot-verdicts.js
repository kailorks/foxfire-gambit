// Between the two lines, slot by slot: both pulls in large figures and what they come to (CUT, LOSE
// or TANGLE) with the damage, kept live as you tie. Empty slots show their key; the updraft's slot
// shows its wind.
import { LINE_SCALE, MY_Y, SLOT_X, THEIR_Y, CARD } from './table-places.js';

const KEYS = ['Q', 'W', 'E', 'R', 'T'];

export function slotsHtml({ mine, updraft, tailwind, cursor }) {
  return SLOT_X.map((x, i) => `<div class="slot ${i === updraft ? 'updraft' : ''} ${i === cursor && !mine.pulls[i] ? 'cursor' : ''}" style="left:${x}px;top:${MY_Y}px;width:${CARD.w * LINE_SCALE + 8}px;height:${CARD.h * LINE_SCALE + 8}px">${mine.pulls[i] ? '' : `<kbd>${KEYS[i]}</kbd>`}${i === updraft ? `<span class="wind">\u2191 updraft +${tailwind ? 4 : 2}</span>` : ''}</div>`).join('');
}

export function verdictsHtml({ mine, seen, clash, clouded }) {
  return SLOT_X.map((x, i) => {
    const a = mine.pulls[i], b = seen.pulls[i], s = clash.slots[i], fog = clouded.includes(i);
    const result = !a && !b ? '' : s.winner === 'none' ? '<div class="verdict tangle">TANGLE</div>'
      : !s.damage ? '<div class="verdict tangle">BRACED</div>' : s.winner === 'you' ? `<div class="verdict cut">CUT <b>${s.damage}</b></div>` : `<div class="verdict lose">LOSE <b>${s.damage}</b></div>`;
    return `<div class="between" style="left:${x}px;top:${(MY_Y + THEIR_Y) / 2}px"><span class="pull theirs">${b ? (fog ? '?' : b.power) : 0}</span>${result}<span class="pull mine ${a ? '' : 'none'}">${a ? a.power : 0}</span></div>`;
  }).join('');
}
