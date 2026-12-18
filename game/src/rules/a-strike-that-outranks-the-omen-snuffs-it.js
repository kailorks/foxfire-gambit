// The heart of Foxfire Gambit: the rival shows its next strike (its omen) before you play. Answer
// with a strike of a higher pattern, or the same pattern topped by a higher card, and you snuff the
// omen: it lands at half damage and its suit gifts are lost.
export function outranks(strike, omen, { tiesSnuff = false } = {}) {
  if (!strike || !omen) return false;
  if (strike.pattern.rank !== omen.pattern.rank) return strike.pattern.rank > omen.pattern.rank;
  if (tiesSnuff) return true;
  return strike.top > omen.top;
}

/** What a snuffed omen still does: half its damage (or none, against a Brass Snuffer), no gifts. */
export function snuffed(omen, { toNothing = false } = {}) {
  return { ...omen, damage: toNothing ? 0 : Math.floor(omen.damage / 2), heal: 0, sting: 0, ward: 0, snuffed: true };
}

/** The words the table shows for a would-be answer to the omen. */
export function snuffVerdict(strike, omen, options) {
  if (!strike) return '';
  if (outranks(strike, omen, options)) return 'Outranks the omen: SNUFF';
  if (strike.pattern.rank === omen.pattern.rank) return `Same pattern: needs a card above ${omen.top}`;
  return `Below the omen (${omen.pattern.name})`;
}
