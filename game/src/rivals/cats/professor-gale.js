// Professor Gale of the weather tower: knows where the updraft will be, and rides it.
import { weather } from '../../art/skies/weather-tower-in-a-gale.js';

export const gale = {
  id: 'gale', name: 'Professor Gale', roof: 'Weather Tower', life: 46, string: -2, clouds: 1, trick: 'The updraft lifts his kites 3 more.', boast: 'I have calculated your defeat twice.',
  bends: [{ name: 'Gale', updraft: 3 }], sky: weather, temper: { bold: 1.2, sloppy: 1 }, look: { fur: '#7b8fa6', mark: '#4d6178', eyes: '#e0a020', wear: 'monocle', cloth: '#2f5d62' },
};
