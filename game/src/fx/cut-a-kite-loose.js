// A cut: the winner lunges, a white slash crosses the loser, and the loser comes apart into two
// halves that flutter off on the wind.
export function lunge(el, up) {
  el.firstElementChild.animate([{ translate: '0 0' }, { translate: `0 ${up ? -54 : 54}px`, scale: 1.1, offset: 0.4 }, { translate: '0 0' }], { duration: 420, easing: 'cubic-bezier(.3,1.4,.5,1)' });
}

export function cutLoose(el, layer) {
  const halves = ['polygon(0 0, 100% 0, 100% 34%, 0 66%)', 'polygon(0 66%, 100% 34%, 100% 100%, 0 100%)'].map((clip, i) => {
    const half = el.cloneNode(true);
    half.classList.add('half');
    half.style.clipPath = clip;
    half.style.transition = 'none';
    layer.appendChild(half);
    const way = i ? 1 : -1;
    half.animate([{ translate: '0 0', rotate: '0deg', opacity: 1 }, { translate: `${way * 22}px ${way * 14}px`, rotate: `${way * 9}deg`, opacity: 1, offset: 0.35 }, { translate: `${way * 120 + 160}px ${way * 60 - 60}px`, rotate: `${way * 70}deg`, opacity: 0 }], { duration: 1250, easing: 'ease-in', fill: 'forwards' });
    setTimeout(() => half.remove(), 1260);
    return half;
  });
  el.style.opacity = 0;
  return halves;
}

export function slash(layer, x, y) {
  const el = document.createElement('div');
  el.className = 'slash';
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  layer.appendChild(el);
  setTimeout(() => el.remove(), 420);
}
