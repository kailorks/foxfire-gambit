// Draws all thirty-six kites in SVG: the shape gives the outline and spars, and the number gives the
// pattern on the cloth, from plain paper at 1 to a crowned cat's face at 9.
import { SHAPE_BY_ID } from '../kites/four-shapes-of-kite.js';
import { PRIZE_PICTURES } from './prizes/eight-prize-pictures.js';

const CELL = (c) => `<path d="M14 36H86V64H14Z" fill="${c.deep}" opacity=".38"/>`;

const CLOTH = {
  1: () => '',
  2: (c) => `<path d="M0 44H100V58H0Z" fill="${c.pale}"/>`,
  3: (c) => `<g fill="${c.pale}"><circle cx="50" cy="28" r="8"/><circle cx="36" cy="52" r="8"/><circle cx="64" cy="52" r="8"/></g>`,
  4: (c) => `<g fill="none" stroke="${c.pale}" stroke-width="8"><path d="M0 50L50 20L100 50M0 74L50 44L100 74"/></g>`,
  5: (c) => `<path d="M50 20L57 40L78 40L61 53L67 73L50 61L33 73L39 53L22 40L43 40Z" fill="${c.pale}"/>`,
  6: (c) => `<g fill="${c.pale}"><path d="M30 14H50V32H30ZM50 32H70V50H50ZM30 50H50V68H30ZM50 68H70V86H50ZM10 32H30V50H10ZM70 14H90V32H70ZM70 50H90V68H70Z"/></g>`,
  7: (c) => `<path d="M16 46Q50 14 84 46Q50 78 16 46Z" fill="#fff"/><circle cx="50" cy="46" r="13" fill="${c.deep}"/><circle cx="54" cy="41" r="4" fill="#fff"/>`,
  8: (c) => `<path d="M24 32L44 42L26 48ZM76 32L56 42L74 48Z" fill="#fff"/><circle cx="36" cy="43" r="3.5" fill="${c.deep}"/><circle cx="64" cy="43" r="3.5" fill="${c.deep}"/><path d="M30 58H70L64 68L58 59L50 70L42 59L36 68Z" fill="#fff"/>`,
  9: (c) => `<path d="M32 28L38 14L45 24L50 10L55 24L62 14L68 28Z" fill="#ffd94a" stroke="${c.deep}" stroke-width="2"/><path d="M28 34L34 44H66L72 34V56Q70 72 50 74Q30 72 28 56Z" fill="${c.pale}"/><circle cx="41" cy="53" r="4" fill="${c.deep}"/><circle cx="59" cy="53" r="4" fill="${c.deep}"/><path d="M46 61L50 65L54 61M22 56L36 59M78 56L64 59" stroke="${c.deep}" stroke-width="2.5" fill="none"/>`,
};

let serial = 0;

export function kitePicture({ shape, value, prize }, size = 80) {
  if (prize) return `<svg class="kite" width="${size}" height="${size}" viewBox="-6 -6 112 112">${PRIZE_PICTURES[prize]}</svg>`;
  const c = SHAPE_BY_ID[shape], id = `cloth${serial++}`;
  return `<svg class="kite" width="${size}" height="${size}" viewBox="-4 -4 108 108"><clipPath id="${id}"><path d="${c.outline}"/></clipPath>
    <path d="${c.outline}" fill="${c.colour}"/><g clip-path="url(#${id})">${shape === 'box' ? CELL(c) : ''}${CLOTH[value](c)}${value < 7 ? `<path d="${c.spars}" fill="none" stroke="${c.deep}" stroke-width="2.5" opacity=".55"/>` : ''}<path d="M50 -5L110 -5V110H50Z" fill="#000" opacity=".1"/></g>
    <path d="${c.outline}" fill="none" stroke="${c.deep}" stroke-width="5" stroke-linejoin="round"/></svg>`;
}

/** The plain shape mark used beside numbers and in lists. */
export function shapeMark(shape, size = 22) {
  const c = SHAPE_BY_ID[shape];
  const bands = shape === 'box' ? `<path d="M14 36H86V64H14Z" fill="${c.pale}"/>` : '';
  return `<svg class="mark" width="${size}" height="${size}" viewBox="-5 -5 110 110"><path d="${c.outline}" fill="${c.colour}" stroke="${c.deep}" stroke-width="8" stroke-linejoin="round"/>${bands}</svg>`;
}
