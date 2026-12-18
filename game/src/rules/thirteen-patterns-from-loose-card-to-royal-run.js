// The thirteen patterns a strike can make, weakest first. A pattern's rank decides snuffing (a strike
// that outranks the rival's omen snuffs it); its base is the damage it deals before card values,
// suit gifts and charms are added.
export const PATTERNS = [
  { id: 'loose', name: 'Loose Card', short: 'Loose', base: 1, size: 1, how: 'any one card' },
  { id: 'pair', name: 'Pair', short: 'Pair', base: 2, size: 2, how: 'two of a value' },
  { id: 'flush3', name: 'Flush of 3', short: 'Flush 3', base: 3, size: 3, how: 'three of a suit' },
  { id: 'run3', name: 'Run of 3', short: 'Run 3', base: 4, size: 3, how: 'three values in a row' },
  { id: 'twopair', name: 'Two Pair', short: '2 Pair', base: 5, size: 4, how: 'two pairs' },
  { id: 'triple', name: 'Triple', short: 'Triple', base: 6, size: 3, how: 'three of a value' },
  { id: 'flush4', name: 'Flush of 4', short: 'Flush 4', base: 6, size: 4, how: 'four of a suit' },
  { id: 'run4', name: 'Run of 4', short: 'Run 4', base: 7, size: 4, how: 'four values in a row' },
  { id: 'fullhouse', name: 'Full Lantern', short: 'Full Lantern', base: 8, size: 5, how: 'a triple and a pair' },
  { id: 'flush5', name: 'Flush of 5', short: 'Flush 5', base: 9, size: 5, how: 'five of a suit' },
  { id: 'run5', name: 'Run of 5', short: 'Run 5', base: 10, size: 5, how: 'five values in a row' },
  { id: 'four', name: 'Four of a Kind', short: 'Four', base: 11, size: 4, how: 'four of a value' },
  { id: 'royal', name: 'Royal Run', short: 'Royal Run', base: 14, size: 4, how: 'a run of 4 or 5 in one suit' },
].map((pattern, rank) => ({ ...pattern, rank }));

export const PATTERN_BY_ID = Object.fromEntries(PATTERNS.map((pattern) => [pattern.id, pattern]));
