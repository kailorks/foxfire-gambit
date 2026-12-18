// The painted scene behind each kite: peaks for Razors, open sea for Boxes, green hills for Swallows,
// evening fields for Suns, and a starlit burst of gold for the prize kites. A kite's number moves the
// hills and the clouds, so no two cards are quite the same.
const cloud = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 14Q-2 5 8 5Q12 -5 24 0Q36 -6 41 5Q52 4 52 14Z" fill="#fff" opacity=".85"/>`;

const SCENES = {
  razor: { sky: ['#ffb38f', '#ffe9cf'], land: (n) => `<path d="M0 98L${18 + n} 70L38 92L${60 - n} 62L84 94L${104 + n} 74L124 92V124H0Z" fill="#d9745c"/><path d="M0 110L30 ${94 - n / 2}L62 112L96 ${92 + n / 2}L124 108V124H0Z" fill="#a83e34"/>` },
  box: { sky: ['#7cc4f2', '#e6f6ff'], land: (n) => `<path d="M0 94H124V124H0Z" fill="#3b8fce"/><path d="M0 101H124M0 110H124" stroke="#cdeeff" stroke-width="2.5" stroke-dasharray="${12 + n} 9"/><path d="M${6 + n * 2} 96h24l-5 7h-14zM${17 + n * 2} 94v-19l11 17z" fill="#fff" stroke="#0c3a7c" stroke-width="1.5"/>` },
  swallow: { sky: ['#8fdcc8', '#f3fbdc'], land: (n) => `<path d="M0 100Q${24 + n} 80 60 98T124 92V124H0Z" fill="#8fcb7c"/><path d="M0 112Q40 ${96 + n / 2} 80 110T124 106V124H0Z" fill="#4da35c"/><g fill="#2c7a45"><circle cx="${12 + n * 2}" cy="97" r="7"/><circle cx="${22 + n * 2}" cy="100" r="5"/></g>` },
  sun: { sky: ['#a9a3ea', '#ffe1c4'], land: (n) => `<path d="M0 100Q40 ${84 + n / 2} 124 98V124H0Z" fill="#e7b04a"/><path d="M0 112Q60 98 124 110V124H0Z" fill="#c9862c"/><path d="M${10 + n} 116v-13M${18 + n} 118v-14M${26 + n} 117v-12M${92 - n} 117v-13M${100 - n} 118v-12" stroke="#fff0b8" stroke-width="3" stroke-linecap="round"/>` },
  prize: { sky: ['#3a2470', '#8f3f96'], land: () => `<g fill="#ffd34d" opacity=".5">${Array.from({ length: 12 }, (_, i) => `<path d="M62 60L${(62 + 110 * Math.cos(i * 0.5236)).toFixed(0)} ${(60 + 110 * Math.sin(i * 0.5236)).toFixed(0)}L${(62 + 110 * Math.cos(i * 0.5236 + 0.24)).toFixed(0)} ${(60 + 110 * Math.sin(i * 0.5236 + 0.24)).toFixed(0)}Z"/>`).join('')}</g><circle cx="66" cy="60" r="46" fill="#fff3bf" opacity=".5"/>` },
};

/** Paper bows down a swaying tail. */
const tail = (colour, n) => `<path d="M70 90Q${50 - n} 98 ${40 - n} 92T${14 + n} 104" fill="none" stroke="#5a4636" stroke-width="2"/>${[[56, 95], [40 - n, 92], [24, 97]].map(([x, y]) => `<path d="M${x} ${y}l-6 -4v8zM${x} ${y}l6 -4v8z" fill="${colour}" stroke="#fff" stroke-width="1"/>`).join('')}`;

export function cardScene(kind, value, colour, picture) {
  const { sky, land } = SCENES[kind], paint = `scene-${kind}`;
  return `<svg class="art" viewBox="0 0 124 124"><defs><linearGradient id="${paint}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset=".85" stop-color="${sky[1]}"/></linearGradient></defs>
    <rect width="124" height="124" fill="url(#${paint})"/>${kind === 'prize' ? '' : cloud(58 - value * 3, 12 + (value % 3) * 5, 0.9) + cloud(84, 46 + value, 0.7)}${land(value)}${kind === 'razor' || kind === 'sun' ? tail(colour, value) : ''}<g transform="translate(34 ${kind === 'prize' ? 20 : 12})">${picture}</g></svg>`;
}
