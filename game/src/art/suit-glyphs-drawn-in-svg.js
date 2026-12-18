// The four suit marks, drawn in SVG so they stay sharp at any size: a pointed flame (Ember), a round
// ripple pool (Brook), a spiked leaf (Thorn) and a crescent (Moon). Four outlines nobody can confuse,
// even in grey.
import { SUIT_BY_ID } from '../cards/four-suits-each-with-a-colour-shape-and-gift.js';

const SHAPES = {
  ember: (c, d, l) => `
    <path d="M50 3C60 22 86 36 82 64C79 86 64 97 50 97C36 97 21 86 18 64C16 46 30 37 34 20C41 33 44 38 49 42C52 28 51 16 50 3Z" fill="${c}" stroke="${d}" stroke-width="4"/>
    <path d="M50 46C56 58 68 64 66 77C64 88 57 92 50 92C43 92 35 87 35 77C35 68 42 63 44 55C47 60 49 61 50 46Z" fill="${l}"/>`,
  brook: (c, d, l) => `
    <circle cx="50" cy="52" r="43" fill="${c}" stroke="${d}" stroke-width="4"/>
    <path d="M18 46C27 38 36 38 45 46S63 54 72 46S84 40 86 42" fill="none" stroke="${l}" stroke-width="7" stroke-linecap="round"/>
    <path d="M17 64C26 56 35 56 44 64S62 72 71 64S81 58 84 60" fill="none" stroke="${l}" stroke-width="7" stroke-linecap="round"/>`,
  thorn: (c, d, l) => `
    <path d="M50 3C78 22 88 52 50 97C12 52 22 22 50 3Z" fill="${c}" stroke="${d}" stroke-width="4"/>
    <path d="M23 34L8 30L21 44M77 34L92 30L79 44M20 58L5 60L22 68M80 58L95 60L78 68" fill="${c}" stroke="${d}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M50 14V88M50 40L36 30M50 40L64 30M50 60L36 50M50 60L64 50" fill="none" stroke="${l}" stroke-width="5" stroke-linecap="round"/>`,
  moon: (c, d, l) => `
    <path d="M62 5A46 46 0 1 0 95 70A36 36 0 1 1 62 5Z" fill="${c}" stroke="${d}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="30" cy="60" r="5" fill="${l}"/><circle cx="42" cy="78" r="3.5" fill="${l}"/><circle cx="25" cy="38" r="3" fill="${l}"/>`,
};

export function suitGlyph(suitId, size = 40, extraClass = '') {
  const s = SUIT_BY_ID[suitId];
  return `<svg class="glyph ${extraClass}" width="${size}" height="${size}" viewBox="0 0 100 100" aria-label="${s.name}">${SHAPES[suitId](s.colour, s.deep, s.light)}</svg>`;
}

/** A small icon for a charm or a pattern family that is not a suit. */
export function markGlyph(kind, size = 26) {
  if (SHAPES[kind]) return suitGlyph(kind, size);
  const marks = {
    set: '<rect x="14" y="20" width="34" height="60" rx="6" fill="#f3e6c8" stroke="#6b4b2a" stroke-width="5"/><rect x="52" y="20" width="34" height="60" rx="6" fill="#f3e6c8" stroke="#6b4b2a" stroke-width="5"/>',
    run: '<path d="M10 80L36 52L58 66L90 22" fill="none" stroke="#f0c75e" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M70 20H92V42" fill="none" stroke="#f0c75e" stroke-width="10" stroke-linecap="round"/>',
    flush: '<circle cx="50" cy="50" r="40" fill="none" stroke="#9fd4ff" stroke-width="10"/><circle cx="50" cy="50" r="14" fill="#9fd4ff"/>',
    high: '<text x="50" y="68" font-size="54" text-anchor="middle" fill="#f0c75e" font-weight="800">10</text>',
    low: '<text x="50" y="70" font-size="62" text-anchor="middle" fill="#f0c75e" font-weight="800">A</text>',
    any: '<path d="M50 8L61 38L94 38L67 57L77 90L50 70L23 90L33 57L6 38L39 38Z" fill="#f0c75e"/>',
    snuff: '<path d="M20 70L80 70L70 40L30 40Z" fill="#c9a36a" stroke="#5b3c19" stroke-width="5"/><path d="M50 40V12" stroke="#5b3c19" stroke-width="7" stroke-linecap="round"/>',
    hand: '<rect x="12" y="26" width="30" height="50" rx="5" fill="#f3e6c8" transform="rotate(-15 27 51)" stroke="#6b4b2a" stroke-width="4"/><rect x="35" y="20" width="30" height="50" rx="5" fill="#f3e6c8" stroke="#6b4b2a" stroke-width="4"/><rect x="58" y="26" width="30" height="50" rx="5" fill="#f3e6c8" transform="rotate(15 73 51)" stroke="#6b4b2a" stroke-width="4"/>',
  };
  return `<svg class="glyph" width="${size}" height="${size}" viewBox="0 0 100 100">${marks[kind] || marks.any}</svg>`;
}
