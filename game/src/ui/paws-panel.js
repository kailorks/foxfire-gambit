// The paws panel: your three once-a-duel answers to the rival's line, with the hinted one marked.
import { canUse, PAWS } from '../paws/three-paws-once-a-duel.js';
import { pawIcon } from '../art/paw-icons.js';

export function pawsHtml(duel, aiming, hintedPaw) {
  return `<h3>Paws <small>once a duel</small></h3><div class="paws">${PAWS.map((paw) => {
    const spent = !duel.paws[paw.id];
    return `<button data-paw="${paw.id}" title="${paw.says}" class="${spent ? 'spent' : ''} ${aiming === paw.id ? 'aiming' : ''} ${hintedPaw?.id === paw.id && !spent ? 'advised' : ''}" ${canUse(duel, paw.id) ? '' : 'disabled'}>${pawIcon(paw.id, 40)}<b>${paw.name}</b><kbd>${paw.key.toUpperCase()}</kbd></button>`;
  }).join('')}</div><p>${line(duel, aiming, hintedPaw)}</p>`;
}

function line(duel, aiming, advised) {
  if (aiming) return `Pick where: ${PAWS.find((paw) => paw.id === aiming).says}`;
  if (advised && duel.paws[advised.id]) return `Hint: <b>${advised.id === 'tug' ? `Tug ${advised.slot + 1} \u21c4 ${advised.slot + 2}` : `${PAWS.find((paw) => paw.id === advised.id).name} slot ${advised.slot + 1}`}</b>`;
  return 'Your answers to their line';
}
