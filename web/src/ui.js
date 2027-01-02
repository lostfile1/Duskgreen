// Small helpers for building the interface. Text only ever goes in as text.
import { T, plural, lang } from './i18n.js';
export function h(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'style') e.style.cssText = v;
    else if (k === 'class') e.className = v;
    else if (k in e && k !== 'list' && k !== 'form') e[k] = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...kids.flat(9).filter(x => x !== null && x !== undefined && x !== false));
  return e;
}
const P = {
  now: 'M12 3v3M12 18v3M4.5 7.5l2 1.2M17.5 15.3l2 1.2M4.5 16.5l2-1.2M17.5 8.7l2-1.2M12 8.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7z',
  people: 'M9 11a3.2 3.2 0 100-6.4A3.2 3.2 0 009 11zM3 19.5c0-3.4 2.6-5.6 6-5.6s6 2.2 6 5.6M16 5a3 3 0 010 5.8M17.5 14.2c2.200.6 3.5 2.4 3.5 5.3',
  home: 'M3.500 11.500L12 4l8.500 7.500M6 10v9.500h12V10M10 19.500V14h4v5.500',
  cal: 'M4.500 6.500h15v13h-15zM4.500 10.500h15M8.500 4v4M15.500 4v4',
  you: 'M12 11.500a3.800 3.800 0 100-7.600 3.800 3.800 0 000 7.600zM4.500 20c0-4 3.200-6.300 7.500-6.300s7.500 2.300 7.500 6.300',
  compass: 'M12 20.500a8.500 8.500 0 100-17 8.500 8.500 0 000 17zM15.500 8.500l-2 5-5 2 2-5z', pin: 'M12 21s-6.500-6-6.500-11a6.500 6.500 0 0113 0c0 5-6.500 11-6.500 11zM12 12.300a2.300 2.300 0 100-4.600 2.300 2.300 0 000 4.600z',
  eye: 'M2.500 12s3.500-6.500 9.500-6.500S21.500 12 21.500 12s-3.500 6.500-9.500 6.500S2.500 12 2.500 12zM12 14.800a2.800 2.800 0 100-5.600 2.800 2.800 0 000 5.600z',
  chat: 'M4 5.500h16v10.500h-9l-4.500 3.800V16H4z', mic: 'M12 14.500a3 3 0 003-3V7a3 3 0 00-6 0v4.500a3 3 0 003 3zM6.500 11.500a5.500 5.500 0 0011 0M12 17v3.500',
  smile: 'M12 20.500a8.500 8.500 0 100-17 8.500 8.500 0 000 17zM8.500 14c.8 1.300 2 2 3.500 2s2.700-.7 3.500-2M9 9.500v.5M15 9.500v.5', camera: 'M4 8h3.200l1.600-2.500h6.400L16.800 8H20v10.500H4zM12 16.300a3.400 3.400 0 100-6.800 3.400 3.400 0 000 6.800z', jump: 'M12 19V6M6.500 11.500L12 6l5.500 5.500', x: 'M6 6l12 12M18 6L6 18',
};
export const icon = n => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); const p = document.createElementNS(s.namespaceURI, 'path'); p.setAttribute('d', P[n].replace('2.200.6', '2.2 .6')); s.append(p); return s; };
export const $ = s => document.querySelector(s);
export const ago = (t, now) => { const s = Math.max(0, now - t); return s < 90 ? T('just now') : s < 5400 ? plural(Math.round(s / 60), 'minute ago', 'minutes ago') : s < 129600 ? plural(Math.round(s / 3600), 'hour ago', 'hours ago') : plural(Math.round(s / 86400), 'day ago', 'days ago'); };
export const when = t => new Intl.DateTimeFormat(lang.tag, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }).format(t * 1000);
let tm;
export function toast(m) { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(tm); tm = setTimeout(() => t.hidden = true, 3200 + m.length * 35); }
export async function copy(text, said = T('Copied.')) { try { await navigator.clipboard.writeText(text); toast(said); } catch { sheetText(text); } }
function sheetText(text) { const i = h('textarea', { value: text, readOnly: true, rows: 3 }); const d = h('div', { class: 'dialog plate' }, h('p', {}, T('Copy this:')), i, h('button', { onclick: () => d.remove() }, T('Close'))); document.body.append(d); i.select(); }
export function ask(q, yes, fn, no) { const d = h('div', { class: 'dialog plate', role: 'alertdialog' }, h('p', {}, q), h('div', { class: 'row' }, h('button', { onclick: () => { d.remove(); fn(); } }, yes), h('button', { class: 'quiet', onclick: () => { d.remove(); no?.(); } }, no ? T('No thanks') : T('Cancel')))); document.body.append(d); const [y, n] = d.querySelectorAll('button'); if (no) { n.focus(); y.disabled = true; setTimeout(() => y.disabled = false, 700); } else y.focus(); /* a question you did not ask for can never catch a stray key press */ }
export function save(name, text, type) { const u = URL.createObjectURL(new Blob([text], { type })); const a = h('a', { href: u, download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }
