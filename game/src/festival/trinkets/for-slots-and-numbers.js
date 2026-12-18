// Trinkets that make certain slots or certain numbers pull harder.
const inSlot = (slot, n) => ({ i }) => (i === slot ? n : 0);

export const SLOT_TRINKETS = [
  { id: 'lead-kite', name: 'Lead Kite', art: 'one', text: 'Your first slot pulls 2 harder.', pull: inSlot(0, 2) },
  { id: 'middle-knot', name: 'Middle Knot', art: 'three', text: 'Your middle slot pulls 2 harder.', pull: inSlot(2, 2) },
  { id: 'long-tail', name: 'Long Tail', art: 'five', text: 'Your last slot pulls 2 harder.', pull: inSlot(4, 2) },
  { id: 'weather-vane', name: 'Weather Vane', art: 'wind', text: 'The updraft lifts you 2 more.', updraft: 2 },
  { id: 'lone-flier', name: 'Lone Flier', art: 'one', text: 'A kite with nothing beside it pulls 4 harder.', pull: ({ i, line }) => (!line[i - 1] && !line[i + 1] ? 4 : 0) },
  { id: 'full-sky', name: 'Full Sky', art: 'five', text: 'Fill all five slots: each pulls 1 harder.', pull: ({ line }) => (line.every(Boolean) ? 1 : 0) },
];

export const NUMBER_TRINKETS = [
  { id: 'feather-light', name: 'Feather Light', art: 'small', text: 'Your 1s, 2s and 3s pull 2 harder.', pull: ({ kite }) => (kite.value <= 3 ? 2 : 0) },
  { id: 'grand-canvas', name: 'Grand Canvas', art: 'big', text: 'Your 8s and 9s pull 2 harder.', pull: ({ kite }) => (kite.value >= 8 ? 2 : 0) },
];
