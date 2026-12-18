// Scraps of kite paper on a canvas: a burst from a point, or a steady fall for a win.
const COLOURS = ['#e2382c', '#1c6fd8', '#17964f', '#f2a100', '#ffffff'];

export function confetti(layer, { x = 640, y = 300, count = 60, fall = false, spread = 1 } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 800;
  canvas.className = 'confetti';
  layer.insertBefore(canvas, fall ? layer.children[1] : null);
  const pen = canvas.getContext('2d');
  const scraps = Array.from({ length: count }, (_, i) => ({
    x: fall ? Math.random() * 1280 : x, y: fall ? Math.random() * 800 : y,
    vx: (Math.random() - 0.5) * (fall ? 2 : 15 * spread), vy: fall ? 1 + Math.random() * 2 : -Math.random() * 11 * spread - 1,
    turn: Math.random() * 6, spin: (Math.random() - 0.5) * 0.3, size: 7 + Math.random() * 10, colour: COLOURS[i % COLOURS.length],
  }));
  const start = performance.now();
  let last = start;
  const step = (now = performance.now()) => {
    if (!canvas.isConnected) return;
    const beat = Math.min(4, Math.max(0, (now - last) / 16.7));
    last = now;
    pen.clearRect(0, 0, 1280, 800);
    for (const s of scraps) {
      s.x += s.vx * beat; s.y += s.vy * beat; s.turn += s.spin * beat;
      if (!fall) { s.vy += 0.38 * beat; s.vx *= 0.985 ** beat; }
      if (fall && s.y > 820) s.y = -20;
      pen.save();
      pen.translate(s.x, s.y);
      pen.rotate(s.turn);
      pen.fillStyle = s.colour;
      pen.beginPath();
      pen.moveTo(0, -s.size); pen.lineTo(s.size * 0.7, 0); pen.lineTo(0, s.size); pen.lineTo(-s.size * 0.7, 0);
      pen.fill();
      pen.restore();
    }
    if (fall || now - start < 1500) requestAnimationFrame(step);
    else canvas.remove();
  };
  step();
  return canvas;
}
