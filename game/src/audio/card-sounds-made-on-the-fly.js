// Every sound is made on the spot with Web Audio, no files: a papery flick for a card, a soft thud
// for a snap, a bell for a snuff, a rising run of notes for a win and a falling one for a loss.
let ctx = null;
let muted = false;

export function wakeAudio() {
  if (!ctx) {
    try { ctx = new AudioContext(); } catch { ctx = null; }
  }
  if (ctx?.state === 'suspended') ctx.resume();
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

function noise(duration, { freq = 3000, q = 0.8, gain = 0.25, delay = 0 } = {}) {
  if (!ctx || muted) return;
  const t = ctx.currentTime + delay, len = Math.floor(ctx.sampleRate * duration);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate), data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2;
  const src = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), g = ctx.createGain();
  src.buffer = buf;
  filter.type = 'bandpass';
  filter.frequency.value = freq;
  filter.Q.value = q;
  g.gain.value = gain;
  src.connect(filter).connect(g).connect(ctx.destination);
  src.start(t);
}

function tone(freq, duration, { type = 'sine', gain = 0.18, delay = 0, slide = 0 } = {}) {
  if (!ctx || muted) return;
  const t = ctx.currentTime + delay, osc = ctx.createOscillator(), g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slide) osc.frequency.exponentialRampToValueAtTime(freq * slide, t + duration);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  osc.connect(g).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + duration + 0.05);
}

export const sounds = {
  flick: (delay = 0) => noise(0.07, { freq: 4200, gain: 0.22, delay }),
  snap: () => { noise(0.05, { freq: 900, gain: 0.3 }); tone(140, 0.09, { gain: 0.12 }); },
  pick: () => tone(660, 0.06, { type: 'triangle', gain: 0.08 }),
  hit: () => { noise(0.18, { freq: 500, q: 0.5, gain: 0.35 }); tone(110, 0.25, { type: 'square', gain: 0.07, slide: 0.5 }); },
  heal: () => [523, 659, 784].forEach((f, i) => tone(f, 0.25, { gain: 0.08, delay: i * 0.06 })),
  snuff: () => { tone(1046, 0.9, { gain: 0.14 }); tone(1568, 0.7, { gain: 0.06, delay: 0.02 }); noise(0.3, { freq: 7000, gain: 0.08 }); },
  win: () => [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.5, { type: 'triangle', gain: 0.12, delay: i * 0.11 })),
  lose: () => [392, 330, 262, 196].forEach((f, i) => tone(f, 0.6, { type: 'sine', gain: 0.12, delay: i * 0.18 })),
};
