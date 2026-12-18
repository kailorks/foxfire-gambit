// Harbour Loft: open sea behind the town, masts, and the lighthouse.
const boat = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-50 0H50L34 24H-36Z" fill="#8c3a2b"/><path d="M0 -100V0" stroke="#5a3a26" stroke-width="5"/><path d="M6 -96L50 -12H6ZM-6 -80L-40 -12H-6Z" fill="#fff6e4"/></g>`;
export const harbour = {
  id: 'harbour', sky: ['#2b8fcb', '#6cc3e6', '#bfe9ee', '#eefbe8'], cloud: '#ffffff', far: '#3f97b8', mid: ['#e9e0cc', '#f5eedd', '#c9d6d4', '#f2d9b0'], roof: ['#3d6f96', '#2f5d82', '#4f83a9'], near: '#356689', edge: '#17374f', lit: 0.3,
  landmark: () => `<path d="M0 520H1280V700H0Z" fill="#3f9fc0"/><path d="M0 548H1280M0 590H1280" stroke="#bfe9f2" stroke-width="4" stroke-dasharray="60 46"/>${boat(380, 560, 0.9)}${boat(700, 548, 0.65)}<g transform="translate(930 400)"><path d="M-34 190L-20 0H20L34 190Z" fill="#fff" stroke="#24506b" stroke-width="4"/><path d="M-30 130H30L26 92H-26ZM-23 56H23L20 20H-20Z" fill="#d3402f"/><path d="M-24 0H24V-30H-24Z" fill="#ffe27a" stroke="#24506b" stroke-width="4"/><path d="M-30 -30L0 -60L30 -30Z" fill="#d3402f"/></g>`,
};
