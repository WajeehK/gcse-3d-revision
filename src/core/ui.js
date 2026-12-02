import { BOARDS, ACCENT } from '../data/index.js';
import { courseFor } from './store.js';
import { esc } from './shell.js';
export const cap = (s) => s[0].toUpperCase() + s.slice(1);
export function ring(p, size = 34, color = 'var(--accent)') {
  const r = size / 2 - 3, c = 2 * Math.PI * r;
  return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="rgba(28,35,51,.1)" stroke-width="3"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-dasharray="${c * p} ${c}" transform="rotate(-90 ${size / 2} ${size / 2})"/></svg>`;
}
export function boardBadges(t, s = courseFor(t.subject)) {
  return `<span class="bb">${BOARDS.map((b) => `<i class="${t.boards.includes(b.id) ? 'on' : ''}${s.board === b.id ? ' me' : ''}" title="${esc(b.name)}${t.boards.includes(b.id) ? '' : ' (not included)'}">${b.short}</i>`).join('')}</span>`;
}
export function tierBadges(t, s = courseFor(t.subject)) {
  const out = [];
  if (t.higher) out.push(`<i class="tb">${s.board === 'cie' ? 'Extended' : 'Higher'}</i>`);
  if (t.separate) out.push('<i class="tb">Separate only</i>');
  return out.join('');
}
export const kindBadge = (t) => (t.model ? `<i class="kind k3d">${t.scene ? '3D model' : 'Interactive'}</i>` : '<i class="kind">Notes</i>');
export const accentOf = (s) => ACCENT[s];
