// One card: its number large in the corner over its shape, its kite in a painted sky, its name, and its
// gift on a ribbon in the shape's colour. A prize kite wears a gold frame. The reel in the other corner is its cost in string. On the back, a cat.
import { SHAPE_BY_ID } from '../kites/four-shapes-of-kite.js';
import { kiteName } from '../kites/thirty-six-named-kites.js';
import { kitePicture, shapeMark } from '../art/kite-pictures.js';
import { cardScene } from '../art/card-scenes.js';

const BACK = `<svg viewBox="0 0 100 140" preserveAspectRatio="none"><rect x="6" y="6" width="88" height="128" rx="7" fill="none" stroke="#ffe3a8" stroke-width="3"/>
  <g fill="none" stroke="#ffffff" stroke-opacity=".22" stroke-width="3"><path d="M10 30Q30 18 50 30T90 30M10 52Q30 40 50 52T90 52M10 96Q30 84 50 96T90 96M10 118Q30 106 50 118T90 118"/></g>
  <path d="M28 62L30 40L43 52H57L70 40L72 62Q74 92 50 94Q26 92 28 62Z" fill="#ffe3a8"/><g fill="#16467d"><ellipse cx="41" cy="69" rx="4" ry="6"/><ellipse cx="59" cy="69" rx="4" ry="6"/><path d="M46 79H54L50 84Z"/></g></svg>`;

const REEL = '<svg width="17" height="17" viewBox="0 0 20 20"><path d="M3 2H17V6H3ZM3 14H17V18H3Z" fill="#7a4a22"/><path d="M6 6H14V14H6Z" fill="#fff" stroke="#7a4a22" stroke-width="1.5"/><path d="M6 8.6H14M6 11.4H14" stroke="#d8483a" stroke-width="1.6"/></svg>';

export function faceHtml(kite) {
  const s = SHAPE_BY_ID[kite.shape];
  return `<div class="side face ${kite.prize ? 'prize' : ''}" style="--c:${s.colour};--deep:${s.deep};--pale:${s.pale}">
    ${cardScene(kite.prize ? 'prize' : kite.shape, kite.value, s.colour, kitePicture(kite, kite.prize ? 84 : 82))}
    <div class="num"><b>${kite.value}</b>${shapeMark(kite.shape, 26)}</div><div class="reel">${REEL}${kite.value}</div>
    <div class="kname">${kiteName(kite)}</div><div class="gift">${kite.gift ?? s.gift}</div></div>`;
}

export function kiteCard(kite) {
  const el = document.createElement('div');
  el.className = `card ${kite.shape}`;
  el.dataset.id = kite.id;
  el.innerHTML = `<div class="turn">${faceHtml(kite)}<div class="side back">${BACK}</div><div class="side fog">${shapeMark(kite.shape, 54)}<b>?</b><span>in the cloud</span></div></div>`;
  return el;
}

export const stillCard = (kite, cls = '') => `<div class="card still ${kite.shape} ${cls}"><div class="turn">${faceHtml(kite)}</div></div>`;
export const cardBack = (cls = '') => `<div class="card still down ${cls}"><div class="turn"><div class="side back">${BACK}</div></div></div>`;
