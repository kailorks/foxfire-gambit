// The pattern ladder down the right of the table: all thirteen patterns, strongest on top, each with
// its base damage. The omen's rung burns red, your chosen strike's rung glows gold, so whether you
// outrank the omen is plain before you play.
import { PATTERNS } from '../rules/thirteen-patterns-from-loose-card-to-royal-run.js';

export function ladderHtml(omenPattern, strikePattern) {
  const rows = [...PATTERNS].reverse().map((p) => {
    const isOmen = omenPattern && p.id === omenPattern.id, isYou = strikePattern && p.id === strikePattern.id;
    const above = omenPattern && p.rank > omenPattern.rank;
    return `<li class="${isOmen ? 'omen' : ''} ${isYou ? 'you' : ''} ${above ? 'above' : ''}">
      <span class="rname">${p.name}</span><span class="rhow">${p.how}</span><span class="rbase">${p.base}</span>
      ${isOmen && isYou ? '<em class="tag">TIE: TOP CARD DECIDES</em>' : isOmen ? '<em class="tag t-omen">OMEN</em>' : isYou ? '<em class="tag t-you">YOU</em>' : ''}</li>`;
  }).join('');
  return `<h3>Patterns <small>beat the omen's rung to snuff it</small></h3><ol class="ladder">${rows}</ol>`;
}
