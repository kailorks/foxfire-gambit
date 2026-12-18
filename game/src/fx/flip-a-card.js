// Turns a card over in 3D, or lifts the cloud off one to show what was hiding in it.
export function flip(el, faceUp) {
  el.classList.toggle('down', !faceUp);
}

export function cloudOver(el, hidden) {
  el.classList.toggle('clouded', hidden);
}
