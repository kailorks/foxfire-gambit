// Every cat in town from one drawing: fur, markings, eyes, what it wears and its mood. Used small on
// the plates and large on the roofs (catOnRoof adds a body, a tail and paws on the spool).
export const BUTTON = { fur: '#c9b49a', mark: '#7d5f45', eyes: '#3f9a5a', wear: 'goggles', cloth: '#e2382c' };

const INK = '#2a1a2e';

const WEAR = {
  cap: (c) => `<path d="M26 30Q50 2 74 30Q62 24 50 25Q38 24 26 30Z" fill="${c}" stroke="${INK}" stroke-width="3"/><path d="M68 27Q84 26 88 34Q76 34 66 31Z" fill="${c}" stroke="${INK}" stroke-width="3"/>`,
  specs: (c) => `<g fill="#fff" fill-opacity=".25" stroke="${INK}" stroke-width="3"><circle cx="35" cy="52" r="13"/><circle cx="65" cy="52" r="13"/><path d="M48 52H52" /></g><path d="M44 18Q50 10 56 18L53 26H47Z" fill="${c}" stroke="${INK}" stroke-width="2.5"/>`,
  sailor: (c) => `<path d="M28 27Q26 10 50 10Q74 10 72 27Z" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M27 27H73V33Q50 27 27 33Z" fill="${c}" stroke="${INK}" stroke-width="3"/>`,
  scarf: () => '',
  feather: (c) => `<path d="M60 28Q66 -2 92 4Q86 22 64 30Z" fill="${c}" stroke="${INK}" stroke-width="3"/><circle cx="60" cy="29" r="5" fill="#ffd94a" stroke="${INK}" stroke-width="2.5"/>`,
  bow: (c) => `<path d="M50 25L32 14V36ZM50 25L68 14V36Z" fill="${c}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="25" r="5" fill="${c}" stroke="${INK}" stroke-width="3"/>`,
  monocle: (c) => `<circle cx="65" cy="52" r="14" fill="#fff" fill-opacity=".3" stroke="#d9a520" stroke-width="4"/><path d="M77 60Q84 74 80 90" stroke="#d9a520" stroke-width="2.5" fill="none"/><path d="M32 24H68L64 8H36Z" fill="${c}" stroke="${INK}" stroke-width="3"/><path d="M24 25H76" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
  crown: () => `<path d="M30 28L26 6L39 17L50 2L61 17L74 6L70 28Z" fill="#ffd02e" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="20" r="4" fill="#e2382c"/>`,
  goggles: (c) => `<path d="M20 30Q50 18 80 30" stroke="${INK}" stroke-width="8" fill="none"/><g stroke="${INK}" stroke-width="3"><circle cx="39" cy="25" r="10" fill="#9fe0f2"/><circle cx="61" cy="25" r="10" fill="#9fe0f2"/></g><path d="M34 22L40 19M56 22L62 19" stroke="#fff" stroke-width="3"/><path d="M0 0" fill="${c}"/>`,
};

const MOUTH = {
  calm: '<path d="M42 70Q46 75 50 70Q54 75 58 70" fill="none"/>',
  smug: '<path d="M38 69Q50 82 64 66" fill="none"/>',
  glad: '<path d="M39 68Q50 86 61 68Z" fill="#b8344a"/>',
  sad: '<path d="M41 76Q50 67 59 76" fill="none"/>',
};

function head({ fur, mark, eyes, wear, cloth }, mood) {
  const lid = mood === 'smug' ? `<path d="M23 44H47V51Q35 47 23 51ZM53 44H77V51Q65 47 53 51Z" fill="${fur}"/>` : '';
  const eye = mood === 'glad'
    ? `<path d="M26 54Q35 43 44 54M56 54Q65 43 74 54" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`
    : `<g stroke="${INK}" stroke-width="2.5"><ellipse cx="35" cy="53" rx="10" ry="9" fill="${eyes}"/><ellipse cx="65" cy="53" rx="10" ry="9" fill="${eyes}"/></g><ellipse cx="35" cy="53" rx="3" ry="7.5" fill="${INK}"/><ellipse cx="65" cy="53" rx="3" ry="7.5" fill="${INK}"/><circle cx="38" cy="49" r="2.4" fill="#fff"/><circle cx="68" cy="49" r="2.4" fill="#fff"/>${lid}`;
  return `<g stroke-linejoin="round"><path d="M13 46L14 6L42 26ZM87 46L86 6L58 26Z" fill="${fur}" stroke="${INK}" stroke-width="3.5"/><path d="M20 32L20 16L32 25ZM80 32L80 16L68 25Z" fill="#f29aa0"/>
    <path d="M10 56Q10 22 50 22Q90 22 90 56Q88 88 50 90Q12 88 10 56Z" fill="${fur}" stroke="${INK}" stroke-width="3.5"/>
    <path d="M50 24V38M38 26L41 37M62 26L59 37M11 58L24 60M12 68L25 67M89 58L76 60M88 68L75 67" stroke="${mark}" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M32 72Q36 60 50 62Q64 60 68 72Q64 87 50 87Q36 87 32 72Z" fill="#fff" opacity=".75"/>${eye}
    <path d="M45 62H55L50 68Z" fill="#e8717f" stroke="${INK}" stroke-width="2"/><g stroke="${INK}" stroke-width="3" stroke-linecap="round">${MOUTH[mood] ?? MOUTH.calm}</g>
    <path d="M27 68L6 64M27 73L7 76M73 68L94 64M73 73L93 76" stroke="${INK}" stroke-width="1.8"/>${WEAR[wear](cloth)}</g>`;
}

export function catPortrait(look, size = 96, mood = 'calm') {
  return `<svg class="cat" width="${size}" height="${size}" viewBox="-4 -6 108 112"><path d="M16 108Q18 86 50 84Q82 86 84 108Z" fill="${look.cloth}" stroke="${INK}" stroke-width="3.5"/>${head(look, mood)}</svg>`;
}

/** The whole cat, sitting on a roof with a spool in its paws. */
export function catOnRoof(look, { size = 260, mood = 'calm', flip = false } = {}) {
  return `<svg class="cat-full" width="${size}" height="${size * 1.25}" viewBox="-50 -10 200 250" ${flip ? 'style="transform:scaleX(-1)"' : ''}><g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
    <path d="M86 214Q150 214 138 160Q132 138 118 146" fill="none" stroke-width="22"/><path d="M86 214Q150 214 138 160Q132 138 118 146" fill="none" stroke="${look.fur}" stroke-width="14"/>
    <path d="M10 226Q-6 150 22 96H78Q106 150 90 226Z" fill="${look.fur}"/><path d="M24 98Q50 116 76 98L82 116Q50 134 18 116Z" fill="${look.cloth}"/>
    <path d="M34 140Q50 150 66 140V214H34Z" fill="#fff" opacity=".7" stroke="none"/>
    <path d="M14 140Q8 170 34 172M86 140Q92 170 66 172" fill="none" stroke-width="22"/><path d="M14 140Q8 170 34 172M86 140Q92 170 66 172" fill="none" stroke="${look.fur}" stroke-width="14"/>
    <path d="M30 156H70M30 190H70" stroke-width="9" stroke="#8a5a2c"/><rect x="36" y="158" width="28" height="30" fill="#fff3d6"/><path d="M36 166H64M36 173H64M36 180H64" stroke="#d8483a" stroke-width="3"/>
    <ellipse cx="22" cy="226" rx="20" ry="9" fill="${look.fur}"/><ellipse cx="78" cy="226" rx="20" ry="9" fill="${look.fur}"/></g><g transform="translate(-10 -4) scale(1.2)">${head(look, mood)}</g></svg>`;
}
