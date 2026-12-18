// The twenty-four trinkets a winner can tie to the spool, one after each roof. Each adds a pull to
// certain kites (pull) or bends one number the rules read (a flag).
const combo = (id, n) => ({ i, combos }) => (combos.some((c) => c.id === id && c.slots.includes(i)) ? n : 0);
const inSlot = (slot, n) => ({ i }) => (i === slot ? n : 0);

export const TRINKETS = [
  { id: 'glass-dust', name: 'Glass Dust', art: 'razor', text: 'Your Razors cut for 2 more.', razorBonus: 2 },
  { id: 'brass-corners', name: 'Brass Corners', art: 'box', text: 'Your Boxes brace 2 more.', braceBonus: 2 },
  { id: 'honey-thread', name: 'Honey Thread', art: 'swallow', text: 'Your Swallows mend 2 more.', mendBonus: 2 },
  { id: 'sun-catcher', name: 'Sun Catcher', art: 'sun', text: 'Your Suns pull 2 harder.', pull: ({ kite }) => (kite.shape === 'sun' ? 2 : 0) },
  { id: 'step-ladder', name: 'Step Ladder', art: 'climb', text: 'Climbs lift 1 more.', pull: combo('climb', 1) },
  { id: 'flock-whistle', name: 'Flock Whistle', art: 'flock', text: 'Flocks lift 1 more.', pull: combo('flock', 1) },
  { id: 'twin-bows', name: 'Twin Bows', art: 'twins', text: 'Twins lift 2 more.', pull: combo('twins', 2) },
  { id: 'weather-vane', name: 'Weather Vane', art: 'wind', text: 'The updraft lifts you 2 more.', pull: ({ i, updraft }) => (i === updraft ? 2 : 0) },
  { id: 'big-spool', name: 'Big Spool', art: 'spool', text: '3 more string every round.', string: 3 },
  { id: 'spare-reel', name: 'Spare Reel', art: 'spool', text: 'Save 4 more unused string.', carry: 4 },
  { id: 'deep-basket', name: 'Deep Basket', art: 'hand', text: 'Hold 8 kites, not 7.', hand: 1 },
  { id: 'lead-kite', name: 'Lead Kite', art: 'one', text: 'Your first slot pulls 2 harder.', pull: inSlot(0, 2) },
  { id: 'middle-knot', name: 'Middle Knot', art: 'three', text: 'Your middle slot pulls 2 harder.', pull: inSlot(2, 2) },
  { id: 'long-tail', name: 'Long Tail', art: 'five', text: 'Your last slot pulls 2 harder.', pull: inSlot(4, 2) },
  { id: 'feather-light', name: 'Feather Light', art: 'small', text: 'Your 1s, 2s and 3s pull 2 harder.', pull: ({ kite }) => (kite.value <= 3 ? 2 : 0) },
  { id: 'grand-canvas', name: 'Grand Canvas', art: 'big', text: 'Your 8s and 9s pull 2 harder.', pull: ({ kite }) => (kite.value >= 8 ? 2 : 0) },
  { id: 'lone-flier', name: 'Lone Flier', art: 'one', text: 'A kite with nothing beside it pulls 4 harder.', pull: ({ i, line }) => (!line[i - 1] && !line[i + 1] ? 4 : 0) },
  { id: 'full-sky', name: 'Full Sky', art: 'five', text: 'Fill all five slots: each pulls 1 harder.', pull: ({ line }) => (line.every(Boolean) ? 1 : 0) },
  { id: 'spyglass', name: 'Spyglass', art: 'eye', text: 'See one more kite through the cloud.', spy: 1 },
  { id: 'patched-elbows', name: 'Patched Elbows', art: 'patch', text: 'Lose 1 less in every slot.', patch: 1 },
  { id: 'prize-ribbon', name: 'Prize Ribbon', art: 'ribbon', text: 'Every cut hits for 1 more.', cutBonus: 1 },
  { id: 'tangle-hook', name: 'Tangle Hook', art: 'hook', text: 'Tangles hit the rival for 2.', tangleHit: 2 },
  { id: 'warm-milk', name: 'Warm Milk', art: 'milk', text: 'Rest mends 8 more between roofs.', rest: 8 },
  { id: 'ninth-life', name: 'Ninth Life', art: 'heart', text: 'Once a duel, live on with 6 life.', ninthLife: 6 },
];

export const TRINKET_BY_ID = Object.fromEntries(TRINKETS.map((trinket) => [trinket.id, trinket]));

export function offerTrinkets(owned, chance, count = 3) {
  const left = TRINKETS.filter((t) => !owned.includes(t.id));
  return Array.from({ length: Math.min(count, left.length) }, () => left.splice(Math.floor(chance() * left.length), 1)[0]);
}
