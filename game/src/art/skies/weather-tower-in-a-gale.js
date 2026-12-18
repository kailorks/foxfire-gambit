// Weather Tower: a teal gale, forks of lightning and the spinning vane.
export const weather = {
  id: 'weather', sky: ['#143c52', '#2d6f7e', '#7fb0a6', '#e3dca0'], cloud: '#9cc0bd', far: '#3c6f73', mid: ['#55828a', '#6b979a', '#43707a', '#86aca6'], roof: ['#2f5560', '#26464f', '#3d6873'], near: '#2c515c', edge: '#0f2830', lit: 0.8,
  landmark: () => `<path d="M330 70L296 220H330L290 380M960 40L990 180H956L1000 330" stroke="#fff7b0" stroke-width="7" fill="none" stroke-linejoin="round"/><g transform="translate(630 360)" stroke="#12303a" stroke-width="4"><path d="M-54 300L-36 60H36L54 300Z" fill="#a9c4b8"/><path d="M-52 60H52V34H-52Z" fill="#5f8c8c"/><path d="M-40 34Q0 -24 40 34Z" fill="#d9a520"/><path d="M0 4V-50M-40 -40H40M40 -40l-16 -10v20z" fill="#ffd94a"/></g>`,
};
