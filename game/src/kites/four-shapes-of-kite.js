// The four suits are four shapes of kite. Colour, outline and gift all differ, so a card is told
// apart at a glance, even in grey or at thumbnail size.
export const SHAPES = [
  { id: 'razor', name: 'Razor', colour: '#e2382c', deep: '#8f1510', pale: '#ffdcd3', gift: 'CUT +2', rule: 'cuts for 2 more' },
  { id: 'box', name: 'Box', colour: '#1c6fd8', deep: '#0c3a7c', pale: '#d5e7ff', gift: 'BRACE 3', rule: 'loses 3 less when beaten' },
  { id: 'swallow', name: 'Swallow', colour: '#17964f', deep: '#07502a', pale: '#d2f3dd', gift: 'MEND 2', rule: 'mends you 2 when it cuts' },
  { id: 'sun', name: 'Sun', colour: '#f2a100', deep: '#8a5200', pale: '#fff0c2', gift: 'LIFT +1', rule: 'lifts the kites beside it by 1' },
];

export const SHAPE_BY_ID = Object.fromEntries(SHAPES.map((shape) => [shape.id, shape]));
