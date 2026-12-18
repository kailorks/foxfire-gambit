// Floating numbers: a hit, a heal, a ward soaking damage or a bleed rises off the plate it touched
// and fades, and a big stamp (SNUFFED!, the pattern's name) thumps onto the felt.
export function floatNumber(layer, { x, y, text, kind }) {
  const el = document.createElement('div');
  el.className = `float ${kind}`;
  el.textContent = text;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  layer.appendChild(el);
  setTimeout(() => el.remove(), 1600);
  return el;
}

export function stamp(layer, { text, kind = '', sub = '', x = 610, y = 300, stay = false }) {
  const el = document.createElement('div');
  el.className = `stamp ${kind} ${stay ? 'stay' : ''}`;
  el.innerHTML = `<b>${text}</b>${sub ? `<small>${sub}</small>` : ''}`;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  layer.appendChild(el);
  if (!stay) setTimeout(() => el.remove(), 1500);
  return el;
}
