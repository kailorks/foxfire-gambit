// Opera House: a violet dusk, the great lit front and two beams sweeping the sky.
export const opera = {
  id: 'opera', sky: ['#33266e', '#7a4aa6', '#d977b0', '#ffc9a8'], cloud: '#d7a3d8', far: '#6a4390', mid: ['#7b4b92', '#935ca0', '#643b82', '#a86ba6'], roof: ['#4a2a70', '#3c2160', '#5c3784'], near: '#472a6c', edge: '#1e0f38', lit: 0.9,
  landmark: () => `<g fill="#fff3c4" opacity=".28"><path d="M470 560L180 60L330 40Z"/><path d="M800 560L960 30L1100 70Z"/></g><g stroke="#3a1c5c" stroke-width="4"><path d="M400 660V500H870V660Z" fill="#f4d9b4"/><path d="M380 500L635 410L890 500Z" fill="#e9b98e"/><path d="M545 440Q635 320 725 440Z" fill="#4fa39a"/></g>${[430, 500, 570, 640, 710, 780].map((x) => `<path d="M${x} 650V540Q${x + 24} 510 ${x + 48} 540V650Z" fill="#ffdf7e" stroke="#a8703c" stroke-width="3"/>`).join('')}`,
};
