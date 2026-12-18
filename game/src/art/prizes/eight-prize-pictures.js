// The prize kites, drawn one by one: a bun, shears, an anchor, a cat made of smoke, a swan, two suns
// in one frame, a whirligig and a crown.
const INK = 'stroke="#2a1a2e" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
const petal = (a, c) => `<path d="M50 50Q50 4 88 14Q84 46 50 50Z" transform="rotate(${a} 50 50)" fill="${c}" ${INK}/>`;
const rays = Array.from({ length: 10 }, (_, i) => `<path d="M0 -27L6 -18H-6Z" transform="rotate(${i * 36})"/>`).join('');
const smallSun = (x, y, face) => `<g transform="translate(${x} ${y})" fill="#f2a100" ${INK}>${rays}<circle r="19"/></g><path d="M${x - 8} ${y - 3}v3M${x + 8} ${y - 3}v3M${x - 7} ${y + (face > 0 ? 6 : 10)}q7 ${face * 7} 14 0" fill="none" ${INK}/>`;

export const PRIZE_PICTURES = {
  bun: `<path d="M6 56Q6 16 50 14Q94 16 94 56Q94 88 50 88Q6 88 6 56Z" fill="#e0913a" ${INK}/><path d="M50 15V87M8 54H92" stroke="#fff6dc" stroke-width="13"/><path d="M6 56Q6 16 50 14Q94 16 94 56Q94 88 50 88Q6 88 6 56Z" fill="none" ${INK}/><path d="M22 34q6 -8 14 -10" stroke="#ffe2b0" stroke-width="6" fill="none" stroke-linecap="round"/>`,
  shears: `<path d="M56 52L92 4Q98 24 64 64Z" fill="#dfe8f2" ${INK}/><path d="M44 52L8 4Q2 24 36 64Z" fill="#f6fafe" ${INK}/><g fill="none" stroke="#2a1a2e" stroke-width="19"><circle cx="28" cy="78" r="13"/><circle cx="72" cy="78" r="13"/></g><g fill="none" stroke="#e2382c" stroke-width="10"><circle cx="28" cy="78" r="13"/><circle cx="72" cy="78" r="13"/></g><circle cx="50" cy="56" r="6" fill="#ffd02e" ${INK}/>`,
  anchor: `<path d="M50 30V88M30 38H70" stroke="#2a1a2e" stroke-width="20" stroke-linecap="round"/><path d="M8 56Q12 92 50 94Q88 92 92 56L74 66L84 70Q74 80 58 81H42Q26 80 16 70L26 66Z" fill="#1c6fd8" ${INK}/><path d="M50 30V84M30 38H70" stroke="#5aa2f5" stroke-width="10" stroke-linecap="round"/><circle cx="50" cy="17" r="12" fill="#fff" ${INK}/>`,
  shadow: `<path d="M14 94Q-4 70 16 52Q10 24 18 6L38 22H62L82 6Q90 24 84 52Q104 70 86 94Q70 82 60 96Q50 84 40 96Q30 82 14 94Z" fill="#2d2c48" ${INK}/><g fill="#9df0b8"><path d="M26 46Q36 34 46 46Q36 54 26 46ZM54 46Q64 34 74 46Q64 54 54 46Z"/></g><path d="M40 62Q45 68 50 62Q55 68 60 62" fill="none" stroke="#9df0b8" stroke-width="4" stroke-linecap="round"/>`,
  swan: `<path d="M10 60Q2 92 46 92Q92 92 96 44Q78 62 60 50Q44 62 34 58Q24 48 36 34Q46 18 32 10Q16 4 10 18L0 28L16 28Q26 26 20 38Q10 48 10 60Z" fill="#fff" ${INK}/><path d="M40 72Q62 78 84 58" fill="none" stroke="#17964f" stroke-width="7" stroke-linecap="round"/><path d="M12 18L0 28L16 28Z" fill="#f2a100" ${INK}/><circle cx="20" cy="17" r="3" fill="#2a1a2e"/>`,
  'double-act': `<path d="M4 8H96V92H4Z" fill="#fff0c2" ${INK}/><path d="M50 8V92" stroke="#e2382c" stroke-width="7"/>${smallSun(27, 48, 1)}${smallSun(73, 52, -1)}`,
  whirligig: `${petal(0, '#1c6fd8')}${petal(90, '#ffd02e')}${petal(180, '#1c6fd8')}${petal(270, '#ffffff')}<circle cx="50" cy="50" r="9" fill="#e2382c" ${INK}/>`,
  crown: `<path d="M8 84L2 24L28 46L50 6L72 46L98 24L92 84Z" fill="#ffc62e" ${INK}/><path d="M9 70H91V88H9Z" fill="#d3281d" ${INK}/><g fill="#fff" stroke="#2a1a2e" stroke-width="3"><circle cx="30" cy="79" r="5"/><circle cx="50" cy="79" r="5"/><circle cx="70" cy="79" r="5"/></g><circle cx="50" cy="50" r="9" fill="#e2382c" ${INK}/><g fill="#ef8f2f" ${INK}><circle cx="3" cy="22" r="6"/><circle cx="50" cy="7" r="6"/><circle cx="97" cy="22" r="6"/></g>`,
};
