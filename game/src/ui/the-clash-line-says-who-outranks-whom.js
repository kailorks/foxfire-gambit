// The clash line in the middle of the felt: your chosen pattern against the omen's, in letters big
// enough to read across the room, and the outcome (SNUFF, or the omen lands).
import { outranks } from '../rules/a-strike-that-outranks-the-omen-snuffs-it.js';

export function clashHtml(tally, omen, { tiesSnuff = false } = {}) {
  if (!omen) return { cls: 'clash', html: '' };
  if (!tally) return { cls: 'clash idle', html: `Answer the omen<small>a pattern above ${omen.pattern.name} snuffs it</small>` };
  const snuff = outranks(tally, omen, { tiesSnuff });
  return {
    cls: `clash ${snuff ? 'snuff' : 'miss'}`,
    html: `<div class="vs"><span class="mine">Your ${tally.pattern.name}</span><em>${snuff ? 'beats' : 'loses to'}</em><span class="theirs">${omen.pattern.name}</span></div>
      <div class="result">${snuff ? `SNUFF \u00b7 ${tally.damage} dmg` : `${tally.damage} dmg \u00b7 omen lands`}</div>`,
  };
}
