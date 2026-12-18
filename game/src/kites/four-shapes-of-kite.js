// The four suits are four shapes of kite. Colour, outline and gift all differ, so a card is told
// apart at a glance, even in grey or at thumbnail size.
import { razor } from './shapes/razor.js';
import { box } from './shapes/box.js';
import { swallow } from './shapes/swallow.js';
import { sun } from './shapes/sun.js';

export const SHAPES = [razor, box, swallow, sun];

export const SHAPE_BY_ID = Object.fromEntries(SHAPES.map((shape) => [shape.id, shape]));
