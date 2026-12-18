// Chimney Field: an amber evening with smoke going up from a hundred pots.
const stack = (x, h) => `<rect x="${x}" y="${640 - h}" width="34" height="${h}" fill="#5b4250"/><rect x="${x - 5}" y="${632 - h}" width="44" height="14" fill="#3d2b3a"/><path d="M${x + 17} ${624 - h}q-26 -34 4 -62t-2 -70" stroke="#fff0dc" stroke-width="22" stroke-linecap="round" fill="none" opacity=".28"/>`;
export const chimneys = {
  id: 'chimneys', sky: ['#54517c', '#a7698a', '#ee9a68', '#ffd48a'], cloud: '#e9c3b4', far: '#8f6076', mid: ['#8a5a68', '#a26c6c', '#744a60', '#b67f70'], roof: ['#4d3848', '#3f2c3f', '#5f4655'], near: '#4a3446', edge: '#22141f', lit: 0.85,
  landmark: () => [290, 372, 468, 560, 668, 752, 850, 946].map((x, i) => stack(x, 120 + ((i * 67) % 90))).join(''),
};
