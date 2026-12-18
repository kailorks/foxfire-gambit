// One small drawing per kind of trinket.
import { shapeMark } from './kite-pictures.js';

const INK = 'stroke="#2a1a2e" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
const digit = (n) => `<circle cx="50" cy="50" r="42" fill="#fff6dc" ${INK}/><text x="50" y="70" text-anchor="middle" font-family="Caprasimo" font-size="58" fill="#d3281d">${n}</text>`;

const ICONS = {
  climb: `<path d="M8 88V66H34V44H60V22H92V88Z" fill="#f2a100" ${INK}/>`,
  flock: `<g fill="#17964f" ${INK}><path d="M4 38Q24 12 34 26Q44 12 64 38Q44 30 34 42Q24 30 4 38Z"/><path d="M36 84Q56 58 66 72Q76 58 96 84Q76 76 66 88Q56 76 36 84Z"/></g>`,
  twins: `<g fill="#e2382c" ${INK}><path d="M50 34L18 14V54ZM50 34L82 14V54Z"/><path d="M50 72L24 56V90ZM50 72L76 56V90Z"/></g>`,
  wind: `<g fill="none" stroke="#1c6fd8" stroke-width="10" stroke-linecap="round"><path d="M8 36H62Q80 36 78 22T58 18M8 56H80Q96 58 92 74T72 78M8 76H46"/></g>`,
  spool: `<path d="M14 8H86V24H14ZM14 76H86V92H14Z" fill="#8a5a2c" ${INK}/><path d="M26 24H74V76H26Z" fill="#ef5a49" ${INK}/><path d="M26 42H74M26 58H74" stroke="#8f1510" stroke-width="5"/>`,
  hand: `<path d="M10 44H90L80 90H20Z" fill="#d9a05b" ${INK}/><path d="M24 44Q50 -10 76 44" fill="none" ${INK}/><path d="M15 64H85" ${INK}/>`,
  one: digit(1), three: digit(3), five: digit(5), small: digit('3'), big: digit('9'),
  eye: `<path d="M8 68L70 20L90 44L30 92Z" fill="#c99458" ${INK}/><circle cx="80" cy="32" r="15" fill="#9fe0f2" ${INK}/>`,
  patch: `<rect x="16" y="16" width="68" height="68" rx="8" fill="#1c6fd8" ${INK}/><path d="M28 28H72V72H28Z" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="9 7"/>`,
  ribbon: `<path d="M36 54L24 94L50 78L76 94L64 54Z" fill="#1c6fd8" ${INK}/><circle cx="50" cy="38" r="30" fill="#f2a100" ${INK}/><circle cx="50" cy="38" r="13" fill="#fff"/>`,
  hook: `<path d="M62 10V58Q62 84 40 84T20 60L32 66" fill="none" stroke="#5b6f86" stroke-width="13" stroke-linecap="round"/><circle cx="62" cy="14" r="9" fill="#fff" ${INK}/>`,
  milk: `<path d="M10 40H90Q88 88 50 88T10 40Z" fill="#fff" ${INK}/><ellipse cx="50" cy="40" rx="40" ry="11" fill="#fff6dc" ${INK}/>`,
  heart: `<path d="M50 90Q4 54 12 30T50 28Q80 2 88 30T50 90Z" fill="#e2382c" ${INK}/>`,
};

export function trinketIcon(art, size = 40) {
  return ICONS[art] ? `<svg width="${size}" height="${size}" viewBox="0 0 100 100">${ICONS[art]}</svg>` : shapeMark(art, size);
}
