// Walks every ready-made building the way a person would: in at the gate,
// through the door and up each flight of stairs. Fails if a floor cannot be
// reached. Reads the buildings as JSON, one list of pieces per building.
import { build } from 'esbuild'; import { readFileSync } from 'node:fs';
const out = await build({ stdin: { contents: "export { KINDS, boxes } from './src/pieces.js'", resolveDir: new URL('..', import.meta.url).pathname }, bundle: true, format: 'esm', write: false });
const { KINDS, boxes } = await import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].contents).toString('base64'));
const all = JSON.parse(readFileSync(0, 'utf8')); let bad = 0;
all.forEach((ps, n) => {
  const bs = ps.flatMap(p => boxes(p)), R = .3, STEP = .56, TALL = 1.6, G = .2;
  const floor = (x, y, z) => { let f = 0; for (const s of bs) if (s[4] <= y + STEP && s[4] > f && x > s[0] - .18 && x < s[3] + .18 && z > s[2] - .18 && z < s[5] + .18) f = s[4]; return f; };
  const free = (x, y, z) => !bs.some(s => s[4] > y + STEP && s[1] < y + TALL && Math.hypot(x - Math.max(s[0], Math.min(s[3], x)), z - Math.max(s[2], Math.min(s[5], z))) < R - .01);
  const seen = new Set(), q = [[1, 0, 9.8]], tops = new Map(); // tops: how many steps were walked at each height
  while (q.length) { const [x, y, z] = q.pop(), k = [Math.round(x / G), Math.round(y * 4), Math.round(z / G)].join(); if (seen.has(k)) continue; seen.add(k); const h = Math.round(y * 4); tops.set(h, (tops.get(h) || 0) + 1);
    for (const [a, b] of [[G, 0], [-G, 0], [0, G], [0, -G]]) { const X = x + a, Z = z + b; if (Math.abs(X) > 10 || Math.abs(Z) > 10) continue; const Y = floor(X, y, Z); if (Y < y - 1.2) continue; if (free(X, Y, Z)) q.push([X, Y, Z]); } }
  const want = [...new Set(ps.filter(p => p[1] === 0 && p[3] < 30).map(p => p[3] + 1))].filter(y => { const c = ps.filter(p => p[1] === 0 && p[3] + 1 === y).length; return c > 3; }), roofless = { 6: [13], 10: [25] }[n] || []; // a café's flat roof is not a place to go
  const miss = want.filter(y => !roofless.includes(y) && (tops.get(y) || 0) < 25); console.log(miss.length ? 'FAIL' : 'ok  ', n, 'pieces', ps.length, 'floors', want.join(), 'walked', want.map(y => tops.get(y) || 0).join()); if (miss.length) bad++;
});
process.exit(bad ? 1 : 0);
