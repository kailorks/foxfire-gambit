// Portraits drawn from shapes: a round head in the rival's fur, the ears, beak or wings of its kind,
// a collar in its coat colour, and eyes that catch the lantern light. One function per kind keeps
// each face to a few lines; the player is the lantern fox.
const eyes = (y = 52, gap = 15, r = 6, iris = '#1b1424') => `
  <circle cx="${50 - gap}" cy="${y}" r="${r + 2.5}" fill="#fff8e6"/><circle cx="${50 + gap}" cy="${y}" r="${r + 2.5}" fill="#fff8e6"/>
  <circle cx="${50 - gap}" cy="${y + 1}" r="${r}" fill="${iris}"/><circle cx="${50 + gap}" cy="${y + 1}" r="${r}" fill="${iris}"/>
  <circle cx="${52 - gap}" cy="${y - 2}" r="2" fill="#fff"/><circle cx="${52 + gap}" cy="${y - 2}" r="2" fill="#fff"/>`;

const KINDS = {
  fox: (f, c) => `<path d="M18 40L22 6L44 30Z M82 40L78 6L56 30Z" fill="${f}" stroke="#5a2a0c" stroke-width="3"/><path d="M24 34L26 16L38 30ZM76 34L74 16L62 30Z" fill="#2a1408"/>
    <path d="M14 46C14 28 30 22 50 22S86 28 86 46C86 62 70 84 50 90C30 84 14 62 14 46Z" fill="${f}" stroke="#5a2a0c" stroke-width="3"/>
    <path d="M24 56C34 60 42 64 50 90C58 64 66 60 76 56C70 76 60 86 50 90C40 86 30 76 24 56Z" fill="#fff4e0"/>${eyes(50, 15, 5, '#2b6b3a')}<ellipse cx="50" cy="76" rx="6" ry="4.5" fill="#2a1408"/>`,
  hare: (f) => `<ellipse cx="34" cy="20" rx="9" ry="24" fill="${f}" stroke="#5b4129" stroke-width="3"/><ellipse cx="66" cy="20" rx="9" ry="24" fill="${f}" stroke="#5b4129" stroke-width="3"/>
    <ellipse cx="34" cy="22" rx="4" ry="16" fill="#f2b8b0"/><ellipse cx="66" cy="22" rx="4" ry="16" fill="#f2b8b0"/>
    <ellipse cx="50" cy="58" rx="33" ry="30" fill="${f}" stroke="#5b4129" stroke-width="3"/>${eyes(54, 14, 5)}<path d="M45 70Q50 75 55 70" stroke="#5b4129" stroke-width="3" fill="none"/><ellipse cx="50" cy="66" rx="4" ry="3" fill="#d77a8a"/>`,
  badger: (f) => `<circle cx="24" cy="30" r="9" fill="#2a2726"/><circle cx="76" cy="30" r="9" fill="#2a2726"/>
    <path d="M16 50C16 30 32 22 50 22S84 30 84 50C84 70 68 88 50 90C32 88 16 70 16 50Z" fill="#f2efe6" stroke="#2a2726" stroke-width="3"/>
    <path d="M30 26C34 46 34 66 44 86L36 84C24 70 20 54 22 34Z M70 26C66 46 66 66 56 86L64 84C76 70 80 54 78 34Z" fill="${f}"/>${eyes(52, 15, 4.5)}<ellipse cx="50" cy="78" rx="7" ry="5" fill="#2a2726"/>`,
  otter: (f) => `<circle cx="22" cy="38" r="7" fill="${f}" stroke="#3b2414" stroke-width="3"/><circle cx="78" cy="38" r="7" fill="${f}" stroke="#3b2414" stroke-width="3"/>
    <ellipse cx="50" cy="56" rx="34" ry="32" fill="${f}" stroke="#3b2414" stroke-width="3"/><ellipse cx="50" cy="70" rx="20" ry="14" fill="#e9d2b0"/>${eyes(50, 15, 5)}
    <ellipse cx="50" cy="64" rx="6" ry="4" fill="#3b2414"/><path d="M30 70H14M30 74L16 80M70 70H86M70 74L84 80" stroke="#3b2414" stroke-width="2"/>`,
  magpie: (f) => `<path d="M16 54C16 30 32 16 50 16S84 30 84 54C84 74 68 90 50 90C32 90 16 74 16 54Z" fill="${f}" stroke="#000" stroke-width="3"/>
    <path d="M26 64C36 58 64 58 74 64C70 82 60 90 50 90C40 90 30 82 26 64Z" fill="#f4f4f8"/><path d="M40 58L50 84L60 58Z" fill="#e7b33a" stroke="#6b4a0c" stroke-width="2.5"/>
    ${eyes(46, 16, 5, '#1c1c1c')}<path d="M22 34Q40 22 46 36M78 34Q60 22 54 36" stroke="#4b6fd8" stroke-width="5" fill="none"/>`,
  cat: (f) => `<path d="M16 42L20 8L46 28Z M84 42L80 8L54 28Z" fill="${f}" stroke="#5c2a0c" stroke-width="3"/>
    <ellipse cx="50" cy="56" rx="35" ry="32" fill="${f}" stroke="#5c2a0c" stroke-width="3"/><path d="M30 34L36 44M50 28V40M70 34L64 44" stroke="#8a3a12" stroke-width="5" stroke-linecap="round"/>
    ${eyes(54, 15, 5, '#c79b16')}<path d="M44 66L50 72L56 66Z" fill="#c45a6a"/><path d="M28 70H8M28 74L10 80M72 70H92M72 74L90 80" stroke="#5c2a0c" stroke-width="2"/>`,
  moth: (f, c) => `<path d="M50 50C30 18 6 20 6 44C6 64 30 64 50 58Z M50 50C70 18 94 20 94 44C94 64 70 64 50 58Z" fill="${c}" stroke="#2c2340" stroke-width="3"/>
    <circle cx="24" cy="42" r="7" fill="${f}"/><circle cx="76" cy="42" r="7" fill="${f}"/><path d="M42 26Q34 8 24 6M58 26Q66 8 76 6" stroke="#2c2340" stroke-width="3" fill="none"/>
    <ellipse cx="50" cy="60" rx="20" ry="28" fill="${f}" stroke="#2c2340" stroke-width="3"/>${eyes(52, 9, 4.5)}`,
  owl: (f) => `<path d="M20 30L28 10L40 26Z M80 30L72 10L60 26Z" fill="${f}" stroke="#3b2c1a" stroke-width="3"/>
    <ellipse cx="50" cy="56" rx="36" ry="34" fill="${f}" stroke="#3b2c1a" stroke-width="3"/><circle cx="34" cy="50" r="15" fill="#efe3c6"/><circle cx="66" cy="50" r="15" fill="#efe3c6"/>
    ${eyes(50, 16, 7, '#d98a12')}<path d="M45 62L50 74L55 62Z" fill="#c78a1c" stroke="#5b3c0c" stroke-width="2"/><path d="M30 80Q50 90 70 80" stroke="#3b2c1a" stroke-width="3" fill="none"/>`,
  heron: (f) => `<path d="M58 22Q76 4 92 8Q78 12 66 26Z" fill="#c9d4ec"/><ellipse cx="50" cy="48" rx="26" ry="28" fill="${f}" stroke="#0e1426" stroke-width="3"/>
    <path d="M50 44L98 58L50 62Z" fill="#e2b33c" stroke="#6b4a0c" stroke-width="2.5"/><path d="M36 74Q50 98 64 74" fill="${f}" stroke="#0e1426" stroke-width="3"/>
    <circle cx="40" cy="42" r="7" fill="#fff4cf"/><circle cx="40" cy="43" r="4.5" fill="#d23a2a"/><circle cx="41.5" cy="41" r="1.5" fill="#fff"/><path d="M30 30Q44 26 52 34" stroke="#c9d4ec" stroke-width="4" fill="none"/>`,
};

export function portrait(kind, fur, coat, size = 96) {
  const draw = KINDS[kind] || KINDS.fox;
  return `<svg class="portrait" width="${size}" height="${size}" viewBox="0 0 100 100">
    <defs><radialGradient id="halo-${kind}" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#ffd98a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs>
    <circle cx="50" cy="50" r="50" fill="url(#halo-${kind})"/>
    <path d="M12 100C14 84 30 78 50 78S86 84 88 100Z" fill="${coat}" stroke="#0d0a14" stroke-width="3"/>
    ${draw(fur, coat)}</svg>`;
}

export function foxPortrait(size = 96) {
  return portrait('fox', '#e8742a', '#2e6f6a', size);
}
