// The eight cats of the Wind Festival, in the order their roofs are climbed. Each has a life total, a
// trick that bends one rule (announced before you play), a temper its lines follow, and a look.
const inCombo = (id, n) => ({ i, combos }) => (combos.some((c) => c.id === id && c.slots.includes(i)) ? n : 0);

export const RIVALS = [
  { id: 'biscuit', name: 'Biscuit', roof: 'Bakery Roof', life: 30, trick: 'Still learning: no tricks.', boast: 'I tied it myself! Mostly.',
    tricks: [], string: -5, temper: { bold: 1, flock: 0, sloppy: 7 }, look: { fur: '#e9b872', mark: '#c98a3c', eyes: '#4f8a3a', wear: 'cap', cloth: '#e2382c' } },
  { id: 'clove', name: 'Auntie Clove', roof: 'Seamstress Row', life: 36, trick: 'Her Razors cut for 2 more.', boast: 'One snip, dear. That is all it takes.',
    tricks: [{ name: 'Clove', razorBonus: 2 }], string: -4, temper: { bold: 1, razor: 2.5, sloppy: 4 }, look: { fur: '#8c8794', mark: '#5d5866', eyes: '#d98a1c', wear: 'specs', cloth: '#b7467e' } },
  { id: 'barnacle', name: 'Old Barnacle', roof: 'Harbour Loft', life: 38, trick: 'His Boxes brace 3 more.', boast: 'I have sat out worse winds than you.',
    tricks: [{ name: 'Barnacle', braceBonus: 3 }], string: -4, temper: { bold: 0.9, box: 2.5, sloppy: 3 }, look: { fur: '#d8d2c4', mark: '#8d8a80', eyes: '#2d7fb8', wear: 'sailor', cloth: '#1c4f8f' } },
  { id: 'soot', name: 'Soot', roof: 'Chimney Field', life: 40, trick: 'Hides one kite in the cloud.', boast: 'You cannot cut what you cannot see.',
    tricks: [], clouds: 1, string: -3, temper: { bold: 1.1, sloppy: 2.5 }, look: { fur: '#2d2c38', mark: '#17161f', eyes: '#f4c430', wear: 'scarf', cloth: '#e07b1f' } },
  { id: 'plume', name: 'Madame Plume', roof: 'Opera House', life: 44, trick: 'Her Flocks lift 1 more.', boast: 'Darling, we only fly in company.',
    tricks: [{ name: 'Plume', pull: inCombo('flock', 1) }], string: -3, temper: { bold: 1, flock: 2, sloppy: 2 }, look: { fur: '#f4efe6', mark: '#e3c9b4', eyes: '#3c8fd0', wear: 'feather', cloth: '#7a3fa0' } },
  { id: 'niptuck', name: 'Nip and Tuck', roof: 'Twin Gables', life: 44, trick: 'Their Twins lift 2 more.', boast: 'We cut. We cut!',
    tricks: [{ name: 'Nip and Tuck', pull: inCombo('twins', 2) }], string: -3, temper: { bold: 1.1, sloppy: 1.5 }, look: { fur: '#b9743f', mark: '#3a2a22', eyes: '#58a046', wear: 'bow', cloth: '#17964f' } },
  { id: 'gale', name: 'Professor Gale', roof: 'Weather Tower', life: 46, trick: 'The updraft lifts his kites 3 more.', boast: 'I have calculated your defeat twice.',
    tricks: [{ name: 'Gale', pull: ({ i, updraft }) => (i === updraft ? 3 : 0) }], clouds: 1, string: -2, temper: { bold: 1.2, sloppy: 1 }, look: { fur: '#7b8fa6', mark: '#4d6178', eyes: '#e0a020', wear: 'monocle', cloth: '#2f5d62' } },
  { id: 'marmalade', name: 'Queen Marmalade', roof: 'Palace Dome', life: 54, trick: 'Two kites in cloud, 2 more string.', boast: 'Every roof you see is mine.',
    tricks: [], clouds: 2, string: -1, temper: { bold: 1.2, sloppy: 0.5 }, look: { fur: '#ef8f2f', mark: '#b9540f', eyes: '#2f8f6a', wear: 'crown', cloth: '#a3162b' } },
];

export const RIVAL_BY_ID = Object.fromEntries(RIVALS.map((rival) => [rival.id, rival]));
