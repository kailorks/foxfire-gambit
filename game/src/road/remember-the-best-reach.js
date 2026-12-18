// Remembers how far along the road you have ever got, so Quick Duel can open the rivals you met.
const KEY = 'foxfire-gambit-best';

export function bestReach() {
  try { return Number(localStorage.getItem(KEY)) || 0; } catch { return 0; }
}

export function noteReach(step) {
  try { if (step > bestReach()) localStorage.setItem(KEY, String(step)); } catch { /* private window */ }
}
