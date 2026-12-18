// Your string, drawn as the spool it is: the winding shrinks as you tie kites, and whatever is left
// (up to the carry) is saved for the next round.
export function spoolHtml(left, total, carry) {
  const wound = Math.max(4, (left / Math.max(total, 1)) * 92);
  const turns = Array.from({ length: Math.floor(wound / 8) }, (_, i) => `<path d="M${54 - wound / 2 + i * 8} 14l5 34" stroke="#b9281d" stroke-width="2"/>`).join('');
  return `<svg width="108" height="62" viewBox="0 0 108 62"><rect x="0" y="4" width="9" height="54" rx="4" fill="#8a5a2c" stroke="#4a2c12" stroke-width="2"/><rect x="99" y="4" width="9" height="54" rx="4" fill="#8a5a2c" stroke="#4a2c12" stroke-width="2"/><rect x="8" y="26" width="92" height="10" fill="#c99458"/>
    <rect x="${54 - wound / 2}" y="13" width="${wound}" height="36" rx="4" fill="#ef5a49" stroke="#8f1510" stroke-width="2"/>${turns}</svg>
    <div><small>STRING</small><b>${left}<i>/${total}</i></b><span>save up to ${carry}</span></div>`;
}
