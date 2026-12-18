// Twin Gables: a green-gold afternoon and two houses that match to the last brick.
const gable = (x) => `<g transform="translate(${x} 440)" stroke="#4d3b1c" stroke-width="4"><path d="M0 220V80L80 0L160 80V220Z" fill="#f0d79a"/><path d="M-14 92L80 -8L174 92" fill="none" stroke="#3d7a4c" stroke-width="18" stroke-linejoin="round"/><circle cx="80" cy="92" r="24" fill="#8fd0d8"/><path d="M36 150h34v50h-34zM90 150h34v50h-34z" fill="#ffe99a"/></g>`;
export const gables = {
  id: 'gables', sky: ['#3aa0a8', '#93d3b4', '#e6e8a0', '#ffeeb8'], cloud: '#fdfbe4', far: '#8fb98a', mid: ['#d9b870', '#ecd294', '#bf9a58', '#f3e0ae'], roof: ['#4f8a55', '#3f7548', '#62a066'], near: '#477f4e', edge: '#1f4426', lit: 0.4,
  landmark: () => gable(430) + gable(680),
};
