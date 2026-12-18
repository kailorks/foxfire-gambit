// The three paw moves as pictures: a hook between two arrows, a curl of wind, a tied knot.
const INK = 'stroke="#2a1a2e" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';

const PICTURES = {
  tug: `<path d="M34 22L8 40L34 58V48H66V58L92 40L66 22V32H34Z" fill="#ffc62e" ${INK}/><path d="M50 62V78Q50 92 36 90" fill="none" ${INK}/>`,
  gust: `<g fill="none" stroke="#2a1a2e" stroke-width="17" stroke-linecap="round"><path d="M10 38H62Q82 38 78 22T56 20M10 62H74Q94 64 88 80T66 82"/></g><g fill="none" stroke="#6fd3f5" stroke-width="8" stroke-linecap="round"><path d="M10 38H62Q82 38 78 22T56 20M10 62H74Q94 64 88 80T66 82"/></g>`,
  knot: `<g fill="none" stroke="#2a1a2e" stroke-width="19" stroke-linecap="round"><path d="M8 70Q40 20 62 34T54 70Q30 74 38 44T92 30"/></g><g fill="none" stroke="#ef5a49" stroke-width="9" stroke-linecap="round"><path d="M8 70Q40 20 62 34T54 70Q30 74 38 44T92 30"/></g>`,
};

export function pawIcon(id, size = 44) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 100 100">${PICTURES[id]}</svg>`;
}
