// The strings themselves: each line runs from its cat's paws through every kite on it, sagging between
// them, with a paper bow at each knot.
import { MY_Y, SLOT_X, THEIR_Y } from './table-places.js';

function stringPath(start, line, y) {
  let [px, py] = start, d = `M${px} ${py}`, bows = '';
  line.forEach((kite, i) => {
    if (!kite) return;
    const x = SLOT_X[i];
    d += `Q${(px + x) / 2} ${Math.max(py, y) + 16} ${x} ${y}`;
    bows += `<path d="M${x} ${y}l-13 -7v14zM${x} ${y}l13 -7v14z" fill="#fff6dc" stroke="#7a2a1c" stroke-width="2"/>`;
    [px, py] = [x, y];
  });
  return { d, bows };
}

export function stringsHtml(mine, theirs) {
  const a = stringPath([210, 640], mine, MY_Y - 79), b = stringPath([210, 100], theirs, THEIR_Y - 79);
  return `<svg viewBox="0 0 1280 800"><g fill="none" stroke-linecap="round"><path d="${b.d}" stroke="#fff" stroke-width="6" opacity=".5"/><path d="${b.d}" stroke="#23243f" stroke-width="3"/><path d="${a.d}" stroke="#fff" stroke-width="6" opacity=".6"/><path d="${a.d}" stroke="#d3281d" stroke-width="3.5"/></g>${b.bows}${a.bows}</svg>`;
}
