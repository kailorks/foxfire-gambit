// Seamstress Row: a pink noon with the washing out on every line.
const wash = (x, y, n) => Array.from({ length: n }, (_, i) => `<path d="M${x + i * 44} ${y + Math.abs(i - n / 2) * -3}h30v${34 + (i % 3) * 9}q-15 6 -30 0z" fill="${['#fff', '#b7467e', '#ffd56b', '#6fb7e8'][i % 4]}" stroke="#7d4a68" stroke-width="2"/>`).join('');
export const seamstress = {
  id: 'seamstress', sky: ['#4f9fd6', '#b6c9ec', '#f6cfdd', '#ffeadb'], cloud: '#ffffff', far: '#c9a5c0', mid: ['#e6a3b4', '#f2c6c0', '#cf86a0', '#f6dcca'], roof: ['#9c4a6c', '#85395c', '#b25c7e'], near: '#964463', edge: '#571f3a', lit: 0.5,
  landmark: () => `<path d="M260 486Q640 520 1020 480" stroke="#7d4a68" stroke-width="3" fill="none"/>${wash(330, 500, 14)}`,
};
