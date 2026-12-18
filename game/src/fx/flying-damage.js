// Damage and mending as big outlined numbers that leap from the slot where they happened to the cat
// they happened to.
export function throwNumber(layer, { text, from, to, tone }) {
  const el = document.createElement('div');
  el.className = `flyer ${tone}`;
  el.textContent = text;
  layer.appendChild(el);
  const at = ([x, y], scale, opacity) => ({ transform: `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${scale})`, opacity });
  const mid = [(from[0] + to[0]) / 2, Math.min(from[1], to[1]) - 50];
  el.animate([at(from, 0.4, 0), { ...at(from, 1.35, 1), offset: 0.2 }, { ...at(mid, 1.1, 1), offset: 0.6 }, { ...at(to, 1, 1), offset: 0.9 }, at(to, 1.6, 0)], { duration: 950, easing: 'ease-in-out', fill: 'forwards' });
  setTimeout(() => el.remove(), 960);
  return 860;
}
