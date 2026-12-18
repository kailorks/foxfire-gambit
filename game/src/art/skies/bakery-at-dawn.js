// Bakery Roof: a peach dawn, and a windmill grinding the day's flour.
const sails = [0, 90, 180, 270].map((a) => `<path d="M0 0L14 -92H-10Z" transform="rotate(${a + 20})" fill="#fff3d8" stroke="#a5624a" stroke-width="4"/>`).join('');
export const bakery = {
  id: 'bakery', sky: ['#7fb6dd', '#f7c9b0', '#ffe0b0', '#fff1cf'], cloud: '#fff6e8', far: '#dba98e', mid: ['#f0bd8c', '#f7d3a2', '#e0a077', '#fae0b8'], roof: ['#c9603f', '#b34c34', '#d97850'], near: '#bd4f33', edge: '#7c2c19', lit: 0.5,
  landmark: () => `<g transform="translate(900 470)"><path d="M-50 190L-30 0H30L50 190Z" fill="#f5d6ae" stroke="#a5624a" stroke-width="4"/><path d="M-38 2Q0 -54 38 2Z" fill="#c9603f"/>${sails}<circle r="9" fill="#a5624a"/></g>`,
};
