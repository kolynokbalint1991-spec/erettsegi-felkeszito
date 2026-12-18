import { esc } from '../util.js';
import { mascotSVG, MSG, pick } from '../mascot.js';
import { LEVELS, masteryLevel } from '../engine.js';
import { S } from '../store.js';

export const pct = (x) => Math.round((x || 0) * 100);
export const bar = (p, cls = '') => `<div class="bar ${cls}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(p)}"><i style="width:${Math.max(0, Math.min(100, p))}%"></i></div>`;
export const ring = (p, label) => `<div class="ring" style="--p:${Math.round(p)}" role="img" aria-label="${esc(label || '')} ${Math.round(p)}%"><span>${Math.round(p)}%</span></div>`;
export const lvlDots = (l) => `<span class="lvl" title="${LEVELS[l]}" aria-label="Szint: ${LEVELS[l]}">${[1, 2, 3, 4].map(i => `<i class="${i <= l ? 'on' : ''}"></i>`).join('')}</span>`;
export const levelTag = (sid, tid) => { const l = masteryLevel(sid, tid); return `${lvlDots(l)} <span class="small muted">${LEVELS[l]}</span>`; };
export function dogName() { return S().profile.dogName || 'A bulldogod'; }
export function mascotSay(pose, msg, size = 84) {
  return `<div class="mascot-row"><div class="dog" style="width:${size}px">${mascotSVG(pose)}</div><div class="bubble">${esc(msg)}</div></div>`;
}
export function crumbs(list) {
  return `<nav class="small muted mb" aria-label="Morzsamenü">${list.map(([t, h]) => h ? `<a href="${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`).join(' › ')}</nav>`;
}
export { MSG, pick, mascotSVG };
