// The sky over the town, painted in layers: the light of the hour, clouds, far hills, the roof's own
// landmark, the jumbled town and the tiles your cat sits on. Every rival's roof has a sky of its own in
// skies/; here are the three the menus and the endings use.
const HOURS = {
  day: { sky: ['#2f9fd0', '#79cfe4', '#d8f1e4', '#ffe9c2'], cloud: '#ffffff', far: '#8fc3c9', mid: ['#e9a77b', '#f2c48d', '#d98766', '#f5d7a4'], roof: ['#c9503a', '#a83a2c', '#d8694a'], near: '#b8432f', edge: '#7c2519' },
  gold: { sky: ['#f2762e', '#ffab3d', '#ffd873', '#fff3c4'], cloud: '#fff1cf', far: '#e79a5c', mid: ['#d9784f', '#e99a5a', '#c76648', '#f0b56d'], roof: ['#a63a30', '#8d2d2a', '#bd5138'], near: '#9c3329', edge: '#5f1a18' },
  storm: { sky: ['#2b3a6b', '#4a5f97', '#7f93bd', '#b5c0d6'], cloud: '#5d6c98', far: '#566792', mid: ['#5b6690', '#6d79a3', '#4d5884', '#7c87ad'], roof: ['#3b3f6b', '#32355c', '#4a4e7c'], near: '#34375f', edge: '#1c1d3a' },
};

const cloud = (x, y, s, fill, o) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}" opacity="${o}"><path d="M0 40Q-6 18 22 18Q30 -8 62 2Q84 -14 104 10Q136 4 138 40Z"/></g>`;

function town(h, seed, base, height) {
  let x = -20, out = '', s = seed;
  const next = () => (s = (s * 73 + 41) % 997) / 997;
  while (x < 1300) {
    const w = 54 + next() * 62, tall = height * (0.55 + next() * 0.75), top = base - tall;
    const wall = h.mid[Math.floor(next() * 4)], tile = h.roof[Math.floor(next() * 3)];
    out += `<rect x="${x}" y="${top}" width="${w}" height="${tall + 40}" fill="${wall}"/><path d="M${x - 7} ${top}L${x + w / 2} ${top - 26 - next() * 22}L${x + w + 7} ${top}Z" fill="${tile}"/>`;
    for (let wy = top + 14; wy < base - 8; wy += 30) for (let wx = x + 12; wx < x + w - 14; wx += 24) out += `<rect x="${wx}" y="${wy}" width="10" height="15" rx="4" fill="${next() < (h.lit ?? 0.4) ? '#ffe9a0' : '#00000030'}"/>`;
    if (next() > 0.55) out += `<rect x="${x + w * 0.66}" y="${top - 34}" width="11" height="30" fill="${tile}"/>`;
    x += w + 2;
  }
  return out;
}

function tiles(h, top) {
  let out = `<path d="M0 ${top}H1280V800H0Z" fill="${h.near}"/>`;
  for (let row = 0; top + row * 26 < 800; row++) for (let x = row % 2 ? -22 : 0; x < 1290; x += 44) out += `<path d="M${x} ${top + row * 26}V${top + 12 + row * 26}Q${x + 22} ${top + 32 + row * 26} ${x + 44} ${top + 12 + row * 26}V${top + row * 26}" fill="${h.roof[(x * 7 + row * 5) % 3 < 1 ? 0 : 2]}" stroke="${h.edge}" stroke-width="2" opacity=".8"/>`;
  return `${out}<rect y="${top - 12}" width="1280" height="16" rx="8" fill="${h.roof[2]}" stroke="${h.edge}" stroke-width="3"/>`;
}

export function rooftopSky(hour = 'day', { ridge = 690, townBase = 700 } = {}) {
  const h = HOURS[hour] ?? hour, id = `sky-${h.id ?? hour}`;
  const rays = hour === 'gold' ? `<g opacity=".35" fill="#fff6c8">${Array.from({ length: 14 }, (_, i) => `<path d="M640 330L${640 + 1100 * Math.cos(i * 0.449)} ${330 + 1100 * Math.sin(i * 0.449)}L${640 + 1100 * Math.cos(i * 0.449 + 0.2)} ${330 + 1100 * Math.sin(i * 0.449 + 0.2)}Z"/>`).join('')}</g>` : '';
  const rain = hour === 'storm' ? `<g stroke="#dfe8ff" stroke-width="2" opacity=".35">${Array.from({ length: 70 }, (_, i) => `<path d="M${(i * 137) % 1300} ${(i * 89) % 700}l-10 34"/>`).join('')}</g>` : '';
  return `<svg class="scene" viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${h.sky.map((c, i) => `<stop offset="${i / 3}" stop-color="${c}"/>`).join('')}</linearGradient></defs>
    <rect width="1280" height="800" fill="url(#${id})"/>${rays}${cloud(250, 60, 1.5, h.cloud, 0.75)}${cloud(820, 20, 1.2, h.cloud, 0.6)}${cloud(560, 230, 1.9, h.cloud, 0.45)}${cloud(20, 300, 1.4, h.cloud, 0.7)}${cloud(1010, 280, 1.7, h.cloud, 0.65)}
    <path d="M0 560Q200 470 420 540T860 520T1280 550V800H0Z" fill="${h.far}"/>${h.landmark?.() ?? ''}<g opacity=".85">${town(h, 17, townBase - 60, 90)}</g>${town(h, 71, townBase, 80)}${rain}${tiles(h, ridge)}</svg>`;
}
