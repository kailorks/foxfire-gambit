// Where things sit on the 1280 x 800 table: five slots across the sky, the rival's line above yours,
// and your hand fanned over the roof. x and y are a card's centre.
export const CARD = { w: 136, h: 190 };
export const SLOT_X = [342, 486, 630, 774, 918];
export const THEIR_Y = 130;
export const MY_Y = 382;
export const LINE_SCALE = 0.81;
export const HAND_Y = 704;

export function handPlace(i, n, lifted) {
  const off = i - (n - 1) / 2, gap = Math.min(118, 688 / Math.max(1, n));
  return { x: 630 + off * gap, y: HAND_Y + off * off * 2.4 - (lifted ? 34 : 0), turn: off * 2.4, scale: 1, z: 60 + i };
}

export const myPlace = (slot) => ({ x: SLOT_X[slot], y: MY_Y, turn: [-2, 1, -1, 1.5, -1.5][slot], scale: LINE_SCALE, z: 30 + slot });
export const theirPlace = (slot) => ({ x: SLOT_X[slot], y: THEIR_Y, turn: [1.5, -1, 1, -1.5, 2][slot], scale: LINE_SCALE, z: 20 + slot });

export const YOUR_BASKET = { x: 630, y: 960, turn: 0, scale: 0.8, z: 70 };
export const THEIR_BASKET = { x: 630, y: -160, turn: 0, scale: 0.8, z: 10 };

/** The slot under a point on the stage, or -1. */
export function slotAt(x, y) {
  if (y < 250 || y > 500) return -1;
  return SLOT_X.findIndex((cx) => Math.abs(cx - x) < 72);
}
