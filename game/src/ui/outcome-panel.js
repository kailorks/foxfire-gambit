// "If you fly now": the whole clash worked out before you commit, as two big numbers. A clouded kite
// is counted as a 5, and the panel says so.
export function outcomeHtml(duel, seen) {
  const kills = seen.dealt >= duel.foe.life, falls = seen.taken >= duel.you.life && !kills;
  const word = kills ? '<em class="win">This cuts them loose!</em>' : falls ? '<em class="fall">You would fall!</em>'
    : seen.sweep ? '<em class="win">Clean sweep +5</em>' : `<em>${seen.cuts} of 5 slots cut</em>`;
  return `<h3>If you fly now${duel.clouded.length ? ' <small>(cloud = 5)</small>' : ''}</h3>
    <div class="trade"><div class="deal"><b>\u2212${seen.dealt}</b><span>rival</span></div><div class="take"><b>\u2212${seen.taken}</b><span>you</span></div>${seen.youMend ? `<div class="mend"><b>+${seen.youMend}</b><span>mend</span></div>` : ''}</div>${word}`;
}
