// Trinkets that favour a shape of kite or one of the line combos.
export const SHAPE_TRINKETS = [
  { id: 'glass-dust', name: 'Glass Dust', art: 'razor', text: 'Your Razors cut for 2 more.', razorBonus: 2 },
  { id: 'brass-corners', name: 'Brass Corners', art: 'box', text: 'Your Boxes brace 2 more.', braceBonus: 2 },
  { id: 'honey-thread', name: 'Honey Thread', art: 'swallow', text: 'Your Swallows mend 2 more.', mendBonus: 2 },
  { id: 'sun-catcher', name: 'Sun Catcher', art: 'sun', text: 'Your Suns pull 2 harder.', pull: ({ kite }) => (kite.shape === 'sun' ? 2 : 0) },
];

export const COMBO_TRINKETS = [
  { id: 'step-ladder', name: 'Step Ladder', art: 'climb', text: 'Climbs lift 1 more.', combo: 'climb', lift: 1 },
  { id: 'flock-whistle', name: 'Flock Whistle', art: 'flock', text: 'Flocks lift 1 more.', combo: 'flock', lift: 1 },
  { id: 'twin-bows', name: 'Twin Bows', art: 'twins', text: 'Twins lift 2 more.', combo: 'twins', lift: 2 },
];
