// The big shout when something good happens (CLIMB x4!, CUT!, CLEAN SWEEP!): a ribbon that slams in
// over a starburst, holds, and blows away.
export function shout(layer, { text, sub = '', x = 630, y = 275, tone = 'gold', hold = 1100 }) {
  const el = document.createElement('div');
  el.className = `shout ${tone}`;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.innerHTML = `<svg viewBox="-100 -100 200 200" class="burst"><path d="${starburst(18, 96, 74)}"/></svg><b>${text}</b>${sub ? `<span>${sub}</span>` : ''}`;
  layer.appendChild(el);
  if (hold < Infinity) setTimeout(() => { el.classList.add('gone'); setTimeout(() => el.remove(), 300); }, hold);
  return el;
}

function starburst(points, outer, inner) {
  return `M${Array.from({ length: points * 2 }, (_, i) => {
    const r = i % 2 ? inner : outer, a = (i * Math.PI) / points;
    return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
  }).join('L')}Z`;
}
