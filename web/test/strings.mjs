// Finds every sentence the interface can show and checks that each language
// has it, with the same gaps. `node test/strings.mjs --list` prints them all.
import { parse } from 'acorn'; import { readFileSync, readdirSync } from 'node:fs';
const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8'), keys = new Set(), add = k => k && /[A-Za-z]/.test(k) && keys.add(k);
const lits = (n, f) => { if (!n || typeof n !== 'object') return; if (Array.isArray(n)) return n.forEach(x => lits(x, f)); f(n); for (const k in n) lits(n[k], f); };
const tpl = q => q.quasis.reduce((o, p, i) => o + p.value.cooked + (i < q.expressions.length ? `{${i}}` : ''), '');
const strs = n => { const o = []; lits(n, x => x.type === 'Literal' && typeof x.value === 'string' && o.push(x.value)); return o; };
const leaf = n => n.type === 'ConditionalExpression' ? [...leaf(n.consequent), ...leaf(n.alternate)] : n.type === 'LogicalExpression' ? [...leaf(n.left), ...leaf(n.right)] : n.type === 'Literal' ? [n.value] : n.type === 'MemberExpression' && n.object.type === 'ArrayExpression' ? strs(n.object) : [];
for (const f of readdirSync(new URL('../src', import.meta.url)).filter(f => f.endsWith('.js'))) lits(parse(read('src/' + f), { ecmaVersion: 'latest', sourceType: 'module' }), n => {
  if (n.type === 'TaggedTemplateExpression' && n.tag.name === 'T') add(tpl(n.quasi));
  if (n.type === 'CallExpression' && n.callee.name === 'T' && n.arguments[0]) leaf(n.arguments[0]).forEach(add);
  if (n.type === 'CallExpression' && n.callee.name === 'plural') { const [a, b] = [n.arguments[1]?.value, n.arguments[2]?.value]; if (a) { add('{0} ' + a); add('{0} ' + (b || a + 's')); } }
  const name = n.type === 'VariableDeclarator' && n.id.name;
  if (['EMOTES', 'HOUSES', 'GAMES', 'cats', 'PUSHED', 'PROJ', 'FISH', 'HINTS'].includes(name)) strs(n.init).filter(s => /^[A-Z{]/.test(s)).forEach(add);
  if (name === 'ACTS') strs(n.init).forEach(s => add(s + '{0}'));
  if (name === 'DO') n.init.elements.forEach(e => add(e.elements[1].value));
  if (name === 'DOCK') n.init.elements.forEach(e => add(e.elements[1].value));
  if (name === 'SEEDS') n.init.elements.forEach(e => add(e.elements[0].value));
  if (['LOOK', 'TRACKS', 'KINDS'].includes(name) || (n.type === 'Property' && n.key.name === 'n' && f === 'pieces.js')) lits(n, x => { if (x.type === 'Property' && x.key.name === 'n' && x.value.type === 'Literal') add(x.value.value); if (x.type === 'Property' && x.key.name === 'of') strs(x.value).filter(s => s[0] !== '#').forEach(add); });
});
for (const m of read('public/index.html').matchAll(/data-tl?="([^"]+)"/g)) add(m[1]);
JSON.parse(read('src/examples.json')).forEach(e => { add(e.n); add(e.about); });
// what the town itself says
const go = readdirSync(new URL('../../town', import.meta.url)).filter(f => f.endsWith('.go') && !f.endsWith('_test.go')).map(f => read('../town/' + f)).join('\n') + read('../main.go') + read('../models.go'), S = '"((?:[^"\\\\]|\\\\.)*)"', gap = s => { let i = 0; return JSON.parse(`"${s}"`).replace(/%[sd]/g, () => `{${i++}}`); };
for (const r of [`t\\.toast\\(\\w+, ${S}`, `Kick\\(${S}\\)`, `return nil, ${S}`, `why = ${S}`, `bye\\(${S}\\)`, `return ${S}\\n`, `t\\.news\\([^\\n]*?, "\\w+", [^\\n]*?, ${S}`, `s :?= ${S}\\n`, `words_\\(${S}`, `t\\.earn\\([^\\n]*, ${S}\\)`, `"toast", "m": ${S}`, `bad\\(w, [\\w.]+, ${S}`]) for (const m of go.matchAll(new RegExp(r, 'g'))) { const k = gap(m[1]); if (/[a-z] [a-z]|[a-z]{3}/.test(k) && !/^(invite)$|"/.test(k)) add(k); }
for (const m of go.match(/var questions = \[\]string\{([\s\S]*?)\n\}/)[1].matchAll(new RegExp(S, 'g'))) add(m[1]);
for (const m of go.matchAll(new RegExp(`logAct2?\\(c, ${S},`, 'g'))) add(m[1]);
for (const m of go.match(/what := map\[string\]string\{([\s\S]*?)\}\[/)[1].matchAll(new RegExp(`: ${S}`, 'g'))) add(m[1]);
for (const m of go.matchAll(new RegExp(`const hostHelp = ${S}`, 'g'))) add(m[1]);
if (process.argv.includes('--list')) { console.log(JSON.stringify([...keys], null, 0)); process.exit(); }
let bad = 0; const gaps = s => [...new Set(s.match(/\{\d\}/g) || [])].sort().join();
for (const l of ['es', 'fr', 'de', 'pt']) { const d = JSON.parse(read(`src/lang/${l}.json`)); for (const k of keys) if (!d[k]) { bad++; console.log(l, 'lacks', JSON.stringify(k)); } else if (gaps(d[k]) !== gaps(k)) { bad++; console.log(l, 'has other gaps in', JSON.stringify(k)); } for (const k in d) if (!keys.has(k)) { bad++; console.log(l, 'no longer needs', JSON.stringify(k)); } }
console.log(bad ? `${bad} problems` : `${keys.size} sentences, all there in every language`); process.exit(bad ? 1 : 0);
