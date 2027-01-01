// The interface in the reader's own language. Every sentence is looked up by
// its English text, with {0} {1} for the parts that change, so anything not
// yet translated simply stays English. To add a language: copy a file in
// src/lang, translate the right-hand sides, and list it here.
import es from './lang/es.json'; import fr from './lang/fr.json'; import de from './lang/de.json'; import pt from './lang/pt.json';
import { store } from './net.js';
export const LANGS = { en: 'English', es: 'Español', fr: 'Français', de: 'Deutsch', pt: 'Português' };
const D = { en: {}, es, fr, de, pt };
export const lang = { id: 'en', n: 0, get tag() { return this.id === (navigator.language || '').slice(0, 2) ? navigator.language : this.id === 'en' ? undefined : this.id === 'pt' ? 'pt-BR' : this.id; } };
const fill = (s, a) => s.replace(/\{(\d)\}/g, (_, i) => a[i] ?? '');
export const missing = new Set(); // for the tests
// T('Come in'), T`${n} is here.`, or T('%s is here', n) for sentences the town sends.
export function T(s, ...a) {
  if (s === null || s === undefined || s === '') return s ?? '';
  let i = 0; const k = Array.isArray(s) ? s.reduce((o, p, i) => o + p + (i < a.length ? `{${i}}` : ''), '') : a.length ? String(s).replace(/%[sd]/g, () => `{${i++}}`) : String(s);
  const t = D[lang.id][k]; if (t === undefined && lang.id !== 'en') missing.add(k);
  return fill((t ?? k).replace(/\|\w+$/, ''), a); // "Free|price" says which sense is meant
}
// What the town sends: the finished English in m, and maybe the sentence and its parts.
export const said = (m, f, a) => f ? T(f, ...(a || [])) : T(m);
export const plural = (n, one, many = one + 's') => { const r = lang.id === 'fr' || lang.id === 'pt' ? Math.abs(n) < 2 : n === 1; const k = `{0} ${n === 1 ? one : many}`, t = D[lang.id][`{0} ${r ? one : many}`]; if (t === undefined && lang.id !== 'en') missing.add(`{0} ${r ? one : many}`); return fill(t ?? k, [n]); };
export function setLang(id) {
  lang.id = D[id] ? id : 'en'; lang.n++; store.set('lang', lang.id); document.documentElement.lang = lang.id;
  for (const e of document.querySelectorAll('[data-t]')) e.textContent = T(e.dataset.t);
  for (const e of document.querySelectorAll('[data-tl]')) e.setAttribute('aria-label', T(e.dataset.tl));
  // notifications arrive while the page is closed, so leave their words where the worker can find them
  try { const w = {}; for (const [k, v] of Object.entries(D[lang.id])) if (PUSHED.includes(k)) w[k] = v; globalThis.caches?.open('duskgreen').then(c => c.put('words', new Response(JSON.stringify(w)))).catch(() => {}); } catch { /* English will do */ }
}
export const PUSHED = ['{0} is here', 'Your friend just came into {0}.', '{0} starts soon', 'It begins in about fifteen minutes.', '{0} wrote to you', 'It is waiting for you in {0}.', '{0} wrote in your guestbook: {1}', '{0} left a flower and a note: {1}', '{0} is now your friend', '{0} would like to be friends', '{0} called off {1}', '{0} is coming to {1}', '{0} would like to join {1}', '{0} invited you to {1}', '{0} let you into {1}', '{0} planned {1} with {2}', 'Something is happening in town.'];
export const firstLang = () => { const s = store.get('lang'); if (D[s]) return s; for (const l of navigator.languages || [navigator.language || 'en']) if (D[l.slice(0, 2)]) return l.slice(0, 2); return 'en'; };
