// Every sound is made on the spot with Web Audio: paper flicks, a wooden spool tick, a snip for a
// cut, and little kalimba tunes for combos, wins and losses.
let ctx = null, muted = false;

export function wakeSound() {
  try { ctx ??= new AudioContext(); if (ctx.state === 'suspended') ctx.resume(); } catch { ctx = null; }
}

export const toggleSound = () => (muted = !muted);

function rustle(length, pitch, loud, at = 0) {
  if (!ctx || muted) return;
  const start = ctx.currentTime + at, frames = Math.floor(ctx.sampleRate * length), buffer = ctx.createBuffer(1, frames, ctx.sampleRate), data = buffer.getChannelData(0);
  for (let i = 0; i < frames; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / frames) ** 3;
  const source = ctx.createBufferSource(), band = ctx.createBiquadFilter(), gain = ctx.createGain();
  source.buffer = buffer;
  band.type = 'bandpass';
  band.frequency.value = pitch;
  gain.gain.value = loud;
  source.connect(band).connect(gain).connect(ctx.destination);
  source.start(start);
}

function pluck(pitch, at = 0, loud = 0.16, length = 0.5) {
  if (!ctx || muted) return;
  const start = ctx.currentTime + at;
  for (const [ratio, share] of [[1, 1], [2.98, 0.22]]) {
    const osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = pitch * ratio;
    gain.gain.setValueAtTime(loud * share, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length / ratio);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + length);
  }
}

const tune = (notes, gap, loud) => notes.forEach((note, i) => pluck(note, i * gap, loud));

export const sound = {
  deal: (n) => { for (let i = 0; i < n; i++) rustle(0.06, 3800, 0.3, i * 0.085); },
  tie: () => { rustle(0.05, 1200, 0.4); pluck(392, 0, 0.1, 0.2); },
  untie: () => rustle(0.08, 2200, 0.25),
  refuse: () => { pluck(147, 0, 0.14, 0.2); pluck(139, 0.07, 0.14, 0.25); },
  combo: (n) => tune([523, 587, 659, 784, 880].slice(0, n + 1), 0.07, 0.14),
  cut: (n) => { rustle(0.09, 6000, 0.5); pluck(440 * 1.122 ** n, 0.02, 0.18); },
  hurt: () => { rustle(0.2, 400, 0.5); pluck(165, 0, 0.16, 0.35); },
  tangle: () => rustle(0.18, 900, 0.3),
  win: () => tune([523, 659, 784, 1047, 784, 1047, 1319], 0.12, 0.17),
  lose: () => tune([440, 415, 349, 262], 0.24, 0.16),
};
