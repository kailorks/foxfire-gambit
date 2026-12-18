// The eight cats of the Wind Festival, in the order their roofs are climbed. Each has a life total, a
// trick that bends one rule (announced before you play), a temper its lines follow, and a look.
import { biscuit } from './cats/biscuit.js';
import { clove } from './cats/auntie-clove.js';
import { barnacle } from './cats/old-barnacle.js';
import { soot } from './cats/soot.js';
import { plume } from './cats/madame-plume.js';
import { niptuck } from './cats/nip-and-tuck.js';
import { gale } from './cats/professor-gale.js';
import { marmalade } from './cats/queen-marmalade.js';

export const RIVALS = [biscuit, clove, barnacle, soot, plume, niptuck, gale, marmalade];

/** A name short enough for a score line: Gale, Plume, Nip and Tuck. */
export const shortName = (rival) => rival.name.replace(/^(Auntie|Old|Madame|Professor|Queen) /, '');

export const RIVAL_BY_ID = Object.fromEntries(RIVALS.map((rival) => [rival.id, rival]));
