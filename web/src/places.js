// Places on the green that everyone shares: the pond and its fish, the things
// the town builds together, and the host's view of how the town is doing.
import * as THREE from 'three';
import { build } from './pieces.js';
import { label } from './world.js';
import { T, plural, lang } from './i18n.js';
import { h, $, toast } from './ui.js';
import * as snd from './sound.js';

// [id, name, what it is for]. The town has the same list, with what each costs.
const PROJ = [['fountain', 'Fountain', 'Water in the middle of town. Toss in a candle and make a wish.'], ['stage', 'Stage', 'Whoever stands on it is heard across the whole green.'], ['clock', 'Clock tower', 'Shows the time and chimes on the hour.'],
  ['lighthouse', 'Lighthouse', 'A light that turns, so the green can be found from far away.'], ['wheel', 'Big wheel', 'A slow ride with a view over the whole town.']];
const SITE = { fountain: [0, -16], stage: [17, 30], clock: [13, -24], lighthouse: [36, -7], wheel: [25, -25] };
// [name, when it bites]. Same order as the town's list.
const FISH = [['Minnow', 0], ['Perch', 0], ['Roach', 0], ['Sunfish', 2], ['Carp', 0], ['Tench', 1], ['Trout', 3], ['Pike', 0], ['Eel', 4], ['Catfish', 4], ['Goldfish', 2], ['Crayfish', 0], ['Frog', 3], ['Moon carp', 5], ['Silver bream', 6], ['Golden sturgeon', 7], ['Old boot', 0], ['Bottle with a note', 0]];
const HINTS = ['Not caught yet', 'Bites in the morning', 'Bites by day', 'Bites in the evening', 'Bites at night', 'Bites around midnight', 'Only when three people fish together', 'Very rare'];
// body, fins, length, height, pattern (1 stripes, 2 spots, 3 pale belly)
const LOOKS = [['#9fb4c2', '#7d93a3', .55, .4, 3], ['#8fae6b', '#d8495a', .75, .72, 1], ['#b9c4cc', '#e0774a', .7, .62, 3], ['#f0c75e', '#ef8b3a', .6, .9, 2], ['#b08a4f', '#8a6a3a', .95, .85, 3], ['#6d8a4e', '#4f6b3a', .85, .75, 0], ['#c98a8a', '#a86a6a', .85, .6, 2], ['#7a9a5e', '#55733f', 1.05, .5, 2],
  ['#5b6270'], ['#6b5a4a', '#4a3f35', 1.05, .7, 0], ['#ef8b3a', '#f0c75e', .55, .7, 0], ['#d8495a'], ['#5f8f52'], ['#e3dcf2', '#b8a8e6', .9, .8, 2], ['#dfe6ea', '#9fb4c2', .8, .95, 0], ['#f0c75e', '#c99a2e', 1.1, .55, 1], ['#6b4630'], ['#8fc7b5']];
const PX = -22, PZ = -25, RX = 6, RZ = 5;

export function places(X) {
  const { S, W, me, cam, net, B, item, DEMO, open, closeSheet, refresh, form, line, goto_ } = X, send = m => net.send(m);
  const lamp = new THREE.MeshBasicMaterial({ color: '#ffd58a' }), solids = [];
  const thing = (parts, x = 0, z = 0, ry = 0) => { const g = new THREE.Group(), a = build(parts), l = build(parts, true); if (a) g.add(new THREE.Mesh(a, W.mat)); if (l) g.add(new THREE.Mesh(l, lamp)); g.position.set(x, 0, z); g.rotation.y = ry; W.scene.add(g); return g; };
  const dist = (x, z) => Math.hypot(me.x - x, me.z - z), D = '#6b4630', K = '#2f3440', ST = '#a8a39b';

  // ---- the pond ----
  {
    const p = [['b', -17.4, .3, -25, 5, .1, 1.5, '#8a5a3c'], ...[-19.6, -17.4, -15.2].flatMap(x => [-.66, .66].map(z => ['c', x, .12, -25 + z, .16, .5, .16, D]))];
    for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283; if (Math.abs(a - 0) < .2 || a > 6.1) continue; p.push(['s', PX + Math.cos(a) * (RX + .3), .1, PZ + Math.sin(a) * (RZ + .3), .7 + i % 3 * .25, .4, .6, i % 2 ? ST : '#8f8a84', a]); }
    for (let i = 0; i < 9; i++) { const x = PX - 4.2 + i * .42 + (i % 2) * .2, z = PZ - 2.6 - (i % 3) * .3; p.push(['b', x, .55, z, .04, 1.1, .04, '#4d8052', 0, 0, (i % 3 - 1) * .12], ['c', x - (i % 3 - 1) * .07, 1.12, z, .09, .26, .09, D]); }
    for (const [x, z, s] of [[-1.6, 1.9, .8], [-2.5, 1.2, .55], [2.4, -2.2, .7], [1.2, 2.6, .5]]) p.push(['c', PX + x, .075, PZ + z, s, .02, s, '#4d8052']);
    p.push(['s', PX - 1.6, .13, PZ + 1.9, .24, .16, .24, '#e77fa8'], ['s', PX + 2.4, .13, PZ - 2.2, .2, .14, .2, '#fdfdf8']);
    thing(p);
    const w = new THREE.Mesh(new THREE.CircleGeometry(1, 44), new THREE.MeshLambertMaterial({ color: '#3f7f9c', transparent: true, opacity: .9 })); w.rotation.x = -Math.PI / 2; w.scale.set(RX, RZ, 1); w.position.set(PX, .06, PZ); W.scene.add(w);
    solids.push([-19.9, 0, -25.75, -14.9, .35, -24.25]);
  }
  const inPond = (x, z, pad) => ((x - PX) / (RX + pad)) ** 2 + ((z - PZ) / (RZ + pad)) ** 2 < 1;
  const wade = (x, z) => inPond(x, z, -.25) && !(x > -19.95 && Math.abs(z + 25) < .8);
  const bob = new THREE.Mesh(new THREE.SphereGeometry(.11, 8, 6), new THREE.MeshBasicMaterial({ color: '#e0483e' })); bob.visible = false; W.scene.add(bob);
  let fs = null; // 'wait' or 'bite' while a line is out
  // Everyone who is fishing gets a line from the tip of the rod to a float on the water, so it is plain what they are doing.
  const lines = new Map(), tipV = new THREE.Vector3(), lineMat = new THREE.LineBasicMaterial({ color: '#f4f1ea', transparent: true, opacity: .8 }), floatGeo = new THREE.SphereGeometry(.09, 8, 6), floatMat = new THREE.MeshBasicMaterial({ color: '#e0483e' });
  const spot = (x, z) => { const d = Math.hypot(PX - x, PZ - z), k = Math.min(1, 2.6 / d); let fx = x + (PX - x) * k, fz = z + (PZ - z) * k; if (!inPond(fx, fz, -.4)) { fx = PX + (x - PX) * .72; fz = PZ + (z - PZ) * .72; } return [fx, fz]; };
  function lineFor(key, av, fx, fy, fz, own) {
    let l = lines.get(key); if (!av) { if (l) { l.line.removeFromParent(); l.line.geometry.dispose(); l.ball?.removeFromParent(); lines.delete(key); } return; }
    if (!l) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(27), 3)); l = { line: new THREE.Line(g, lineMat), ball: own ? null : new THREE.Mesh(floatGeo, floatMat) }; l.line.frustumCulled = false; W.scene.add(l.line); if (l.ball) W.scene.add(l.ball); lines.set(key, l); }
    const a = av.skin ? tipV.set(av.g.position.x + Math.sin(av.g.rotation.y) * .6, av.g.position.y + av.h * .62, av.g.position.z + Math.cos(av.g.rotation.y) * .6) : av.rodTip(tipV), P = l.line.geometry.attributes.position, sag = av.bite ? 0 : .35;
    for (let i = 0; i < 9; i++) { const u = i / 8; P.setXYZ(i, a.x + (fx - a.x) * u, a.y + (fy - a.y) * u - Math.sin(u * Math.PI) * sag * (1 - u * .5), a.z + (fz - a.z) * u); } P.needsUpdate = true; if (l.ball) l.ball.position.set(fx, fy, fz);
  }
  const fname = k => T(FISH[k][0]), low = s => lang.id === 'de' ? s : s.toLowerCase();
  function cast() {
    if (X.gameOn()) return toast(T('Not in the middle of a game.'));
    me.sit = null; me.pose = 7; me.yaw = Math.atan2(PX - me.x, PZ - me.z); fs = 'wait'; send({ t: 'fish', a: 'cast' });
    const [x, z] = spot(me.x, me.z); bob.position.set(x, .1, z); bob.visible = true; snd.blip('place');
  }
  function reel() { fs = null; bob.visible = false; if (me.pose === 7) me.pose = 0; X.prompt(); }
  function got(m) {
    S.fish = m.fish || S.fish; const n = fname(m.k); snd.blip(m.new ? 'good' : 'take'); refresh('book');
    if (m.k === 17) return form(m.note ? T`A bottle with a note inside. It says: “${m.note}”` : T('A bottle with a note inside. The note is too wet to read.'), [], T('Keep fishing'), cast);
    toast((m.k === 16 ? T('An old boot. Somebody will be missing that.') : m.new ? T`${n}, ${m.cm} cm. New in your book!` : m.best ? T`${n}, ${m.cm} cm. Your biggest yet!` : T`${n}, ${m.cm} cm.`) + (m.earned ? ' ' + T`${plural(m.earned, 'candle')} for you.` : ''));
  }
  // pictures, drawn here so nothing has to be downloaded
  function pic(i, known) {
    const c = h('canvas', { width: 96, height: 60, class: 'fishpic' }), x = c.getContext('2d'), [col, fin, L, H, pat] = LOOKS[i], eye = (ex, ey) => { x.fillStyle = '#fff'; x.beginPath(); x.arc(ex, ey, 3.2, 0, 7); x.fill(); x.fillStyle = '#17191f'; x.beginPath(); x.arc(ex + .6, ey, 1.6, 0, 7); x.fill(); };
    x.translate(48, 30); x.lineCap = 'round'; x.lineJoin = 'round';
    if (i === 8) { x.strokeStyle = col; x.lineWidth = 8; x.beginPath(); for (let t = -38; t <= 34; t += 2) x.lineTo(t, Math.sin(t / 9) * 9); x.stroke(); eye(31, Math.sin(34 / 9) * 9 - 1); }
    else if (i === 11) { x.fillStyle = col; x.beginPath(); x.ellipse(2, 0, 15, 9, 0, 0, 7); x.fill(); for (let k = 0; k < 4; k++) { x.beginPath(); x.ellipse(-16 - k * 6, 0, 5, 8 - k * 1.3, 0, 0, 7); x.fill(); } for (const s of [-1, 1]) { x.strokeStyle = col; x.lineWidth = 3; x.beginPath(); x.moveTo(12, s * 6); x.lineTo(26, s * 15); x.stroke(); x.beginPath(); x.ellipse(31, s * 17, 8, 5, s * .5, 0, 7); x.fill(); x.lineWidth = 1.5; x.beginPath(); x.moveTo(15, s * 2); x.lineTo(40, s * 4); x.stroke(); } eye(12, -4); }
    else if (i === 12) { x.fillStyle = col; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(-14, s * 13, 14, 5, s * -.4, 0, 7); x.fill(); } x.beginPath(); x.ellipse(0, 0, 22, 15, 0, 0, 7); x.fill(); x.beginPath(); x.arc(16, -11, 6, 0, 7); x.arc(16, 11, 6, 0, 7); x.fill(); eye(17, -11); eye(17, 11); }
    else if (i === 16) { x.fillStyle = col; x.beginPath(); x.moveTo(-12, -26); x.lineTo(6, -26); x.lineTo(7, 2); x.quadraticCurveTo(34, 4, 34, 18); x.lineTo(34, 24); x.lineTo(-12, 24); x.closePath(); x.fill(); x.fillStyle = '#3a2a20'; x.fillRect(-12, 19, 46, 6); x.strokeStyle = '#f0c75e'; x.lineWidth = 2; for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(1, -16 + k * 7); x.lineTo(6, -14 + k * 7); x.stroke(); } }
    else if (i === 17) { x.rotate(-.35); x.fillStyle = col; x.globalAlpha = .85; x.beginPath(); x.roundRect(-30, -12, 44, 24, 8); x.fill(); x.fillRect(12, -5, 18, 10); x.globalAlpha = 1; x.fillStyle = '#a9744a'; x.fillRect(29, -5, 8, 10); x.fillStyle = '#fdf6e6'; x.save(); x.rotate(.2); x.fillRect(-22, -6, 26, 12); x.restore(); }
    else {
      const w = 36 * L, hh = 20 * H, body = () => { x.beginPath(); x.ellipse(2, 0, w, hh, 0, 0, 7); };
      x.fillStyle = fin; x.beginPath(); x.moveTo(-w + 8, 0); x.lineTo(-w - 9, -hh * .8 - 2); x.lineTo(-w - 5, 0); x.lineTo(-w - 9, hh * .8 + 2); x.fill();
      x.beginPath(); x.moveTo(-w * .35, -hh + 3); x.lineTo(w * .05, -hh - 8); x.lineTo(w * .4, -hh + 4); x.fill(); x.beginPath(); x.moveTo(-w * .1, hh - 3); x.lineTo(w * .05, hh + 7); x.lineTo(w * .3, hh - 4); x.fill();
      x.fillStyle = col; body(); x.fill(); x.save(); body(); x.clip();
      if (pat === 1) { x.fillStyle = fin; x.globalAlpha = .55; for (const s of [-.55, -.2, .15, .5]) x.fillRect(w * s, -hh, w * .13, hh * 2); }
      if (pat === 2) { x.fillStyle = fin; x.globalAlpha = .7; for (let k = 0; k < 9; k++) { x.beginPath(); x.arc(-w * .7 + k * w * .17, (k * 37 % 11 - 5) / 6 * hh * .6, 2.3, 0, 7); x.fill(); } }
      if (pat === 3) { x.fillStyle = '#fff'; x.globalAlpha = .45; x.fillRect(-w, hh * .15, w * 2 + 4, hh); }
      x.restore(); eye(w * .62, -hh * .2);
    }
    if (!known) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-in'; x.fillStyle = '#0d2a63'; x.fillRect(0, 0, 96, 60); }
    return c;
  }
  function openBook() {
    const F = S.fish || {}, n = FISH.filter((_, i) => F[i]).length, c = S.catch;
    open('book', T('Collection book'), [h('p', {}, T`${n} of ${FISH.length} found in the pond.`), c && c.day ? h('p', { class: 'dim' }, T`Biggest catch today: ${c.n}, ${low(fname(c.k))}, ${c.cm} cm.`) : null,
      h('div', { class: 'book' }, ...FISH.map(([name, hint], i) => { const f = F[i]; return h('div', { class: f ? '' : 'no' }, pic(i, !!f), h('b', {}, f ? T(name) : '?'), h('small', {}, f ? (i < 16 ? T`${f[0]} caught, biggest ${f[1]} cm` : T`${f[0]} found`) : T(HINTS[hint]))); })),
      h('p', {}, B(T('Go to the pond'), () => goto_({ k: 'pond' }))), h('p', { class: 'dim' }, T('Some only bite at certain hours, and one only when three people fish together.'))], { wide: true });
  }

  // ---- things the town builds together ----
  let P = { cur: '', l: [] }; const made = new Map(), anim = []; let site = null, wheel = null, hands = [], hour = -1;
  const pr = id => P.l.find(p => p.id === id), pname = id => T(PROJ.find(p => p[0] === id)[1]), done = id => !!pr(id)?.done;
  const BUILD = {
    fountain() {
      const g = thing([['c', 0, .25, -16, 5.2, .5, 5.2, ST], ['c', 0, .47, -16, 4.6, .08, 4.6, '#6fb3d1'], ['c', 0, 1.05, -16, .7, 2, .7, ST], ['c', 0, 2.05, -16, 2.1, .2, 2.1, ST], ['c', 0, 2.17, -16, 1.8, .06, 1.8, '#6fb3d1'], ['s', 0, 2.6, -16, .5, .6, .5, '#f0c75e']]);
      const m = new THREE.MeshBasicMaterial({ color: '#d7eef7' }), drops = [...Array(10)].map((_, i) => { const d = new THREE.Mesh(new THREE.SphereGeometry(.05, 6, 4), m); g.add(d); return d; });
      solids.push([-.4, 0, -16.4, .4, 2.2, -15.6], [-2.4, 0, -18.4, 2.4, .5, -13.6]);
      anim.push(t => { const big = performance.now() < (g.splash || 0) ? 1.9 : 1; drops.forEach((d, i) => { const u = (t / 900 + i / 10) % 1, a = i * 2.39; d.position.set(Math.cos(a) * u * 1.5 * big, 2.3 + (u * 1.8 - u * u * 3.6) * big, -16 + Math.sin(a) * u * 1.5 * big); }); });
      return g;
    },
    stage() {
      solids.push([14, 0, 26, 20, .6, 34], [13.2, 0, 28, 14, .3, 32], [19.8, 0, 26, 20, 4.2, 34]);
      return thing([['b', 17, .3, 30, 6, .6, 8, '#8a5a3c'], ['b', 13.6, .15, 30, .8, .3, 4, '#a9744a'], ['b', 19.9, 2.4, 30, .2, 3.6, 8, '#94404a'], ...[[14.2, 26.2], [14.2, 33.8], [19.7, 26.2], [19.7, 33.8]].map(([x, z]) => ['b', x, 2.4, z, .2, 3.6, .2, D]), ['b', 17, 4.3, 30, 6.6, .2, 8.6, '#b5475f'], ['b', 14.1, 4.05, 30, .08, .08, 7.6, K], ...[0, 1, 2, 3, 4, 5, 6].map(i => ['s', 14.1, 3.92, 26.7 + i * 1.1, .22, .26, .22, '*']), ['b', 19.74, 2.6, 30, .06, 2.2, 5, '#f0c75e'], ['b', 19.7, 2.6, 30, .06, 1.9, 4.7, '#94404a']]);
    },
    clock() {
      const g = thing([['b', 13, .4, -24, 3, .8, 3, ST], ['b', 13, 4.8, -24, 2.4, 8.4, 2.4, '#c9b08a'], ['b', 13, 9.3, -24, 2.8, .8, 2.8, '#8a5a3c'], ['p', 13, 10.8, -24, 3.3, 2.2, 3.3, '#1f4fa3'], ['c', 13, 7.4, -22.78, 1.9, .08, 1.9, '#fdfdf8', 0, 1.5708], ['c', 11.78, 7.4, -24, 1.9, .08, 1.9, '#fdfdf8', 0, 0, 1.5708], ['b', 13, 1.3, -22.77, .9, 1.8, .08, D], ...[0, 1, 2, 3].flatMap(i => { const a = i * 1.5708, u = Math.sin(a) * .78, v = Math.cos(a) * .78; return [['b', 13 + u, 7.4 + v, -22.72, .1, .1, .04, K], ['b', 11.72, 7.4 + v, -24 + u, .04, .1, .1, K]]; })]);
      const hm = new THREE.MeshBasicMaterial({ color: K }); hands = [];
      for (const [x, z, ax] of [[13, -22.7, 'z'], [11.7, -24, 'x']]) for (const [len, w] of [[.5, .1], [.76, .06]]) { const pv = new THREE.Group(), b = new THREE.Mesh(new THREE.BoxGeometry(ax === 'z' ? w : .04, len, ax === 'z' ? .04 : w), hm); b.position.y = len / 2 - .06; pv.add(b); pv.position.set(x, 7.4, z); g.add(pv); hands.push([pv, ax]); }
      solids.push([11.5, 0, -25.5, 14.5, 9, -22.5]); hour = -1; return g;
    },
    lighthouse() {
      const g = thing([['c', 36, 1.5, -7, 3.4, 3, 3.4, '#f4f1ea'], ['c', 36, 4.5, -7, 3, 3, 3, '#d8495a'], ['c', 36, 7.5, -7, 2.6, 3, 2.6, '#f4f1ea'], ['c', 36, 10.1, -7, 2.3, 2.2, 2.3, '#d8495a'], ['c', 36, 11.3, -7, 3.6, .2, 3.6, K], ['c', 36, 12.2, -7, 1.5, 1.6, 1.5, '*'], ['k', 36, 13.7, -7, 2.5, 1.4, 2.5, K], ['b', 36, 1, -5.28, .9, 1.9, .1, D]]);
      const cone = new THREE.ConeGeometry(1.9, 30, 14, 1, true).translate(0, -15, 0).rotateZ(Math.PI / 2), bm = new THREE.MeshBasicMaterial({ color: '#ffe9b0', transparent: true, opacity: .07, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false });
      const beam = new THREE.Group(); beam.add(new THREE.Mesh(cone, bm)); const o = new THREE.Mesh(cone, bm); o.rotation.y = Math.PI; beam.add(o); beam.position.set(36, 12.2, -7); g.add(beam);
      solids.push([34.3, 0, -8.7, 37.7, 12, -5.3]); anim.push(t => { beam.rotation.y = t / 2400; }); return g;
    },
    wheel() {
      const R = 7.5, H = 10.6, col = '#f4f1ea', parts = [...[-1, 1].flatMap(s => [-1.1, 1.1].map(z => ['b', s * 2.3, H / 2, z, .32, 11.55, .32, '#94404a', 0, 0, s * .4095])), ['c', 0, H, 0, .7, 3, .7, K, 0, 1.5708], ['b', 0, .2, 0, 10.4, .4, 3.4, ST], ['b', 0, .5, 2.6, 3.2, .2, 1.8, '#8a5a3c']];
      const g = thing(parts, 25, -25, -Math.PI / 4), rot = new THREE.Group(), rp = []; rot.position.y = H; g.add(rot);
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; for (const z of [-.9, .9]) rp.push(['b', -Math.sin(a) * R / 2, Math.cos(a) * R / 2, z, .09, R, .09, col, 0, 0, a]); rp.push(['b', -Math.sin(a) * R, Math.cos(a) * R, 0, .14, .14, 1.9, K]); }
      for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; for (const z of [-.92, .92]) rp.push(['s', -Math.sin(a) * R, Math.cos(a) * R, z, .2, .2, .2, '*']); }
      rot.add(new THREE.Mesh(build(rp), W.mat), new THREE.Mesh(build(rp, true), lamp)); const tm = new THREE.MeshLambertMaterial({ color: col }); for (const z of [-.9, .9]) { const t = new THREE.Mesh(new THREE.TorusGeometry(R, .1, 6, 56), tm); t.position.z = z; rot.add(t); }
      const cars = ['#d8495a', '#f0c75e', '#2f8f9d', '#7a5fb0', '#ef8b3a', '#5f8f52', '#e77fa8', '#1f4fa3'].map(c => { const o = new THREE.Mesh(build([['b', 0, -.4, 0, .08, .8, .08, K], ['b', 0, -.8, 0, 1.9, .1, 1.5, c], ['b', 0, -2.3, 0, 1.7, .12, 1.3, c], ['b', 0, -1.9, -.45, 1.5, .1, .45, '#fdfdf8'], ['b', -.82, -1.95, 0, .08, .7, 1.3, c], ['b', .82, -1.95, 0, .08, .7, 1.3, c], ['b', 0, -1.95, -.62, 1.7, .7, .08, c], ...[[-.8, -.6], [.8, -.6], [-.8, .6], [.8, .6]].map(([x, z]) => ['b', x, -1.25, z, .06, .9, .06, K])]), W.mat); g.add(o); return o; });
      solids.push([24.2, 0, -25.8, 25.8, .4, -24.2]);
      wheel = { R, H, cars, rot, seat: null, at(i, t) { const a = i * Math.PI / 4 + t; return [-Math.sin(a) * R, H + Math.cos(a) * R]; } };
      anim.push(() => { const t = net.now() / 1000 * 6.283 / 90; rot.rotation.z = t; cars.forEach((c, i) => { const [x, y] = wheel.at(i, t); c.position.set(x, y, 0); }); if (wheel.seat) { if (me.sit !== wheel.seat) wheel.seat = null; else { const [x, y] = wheel.at(wheel.seat.i, t); wheel.seat.x = 25 + x * .7071; wheel.seat.z = -25 + x * .7071; wheel.seat.y = y - 1.95; } } });
      return g;
    },
  };
  function ride() { const t = net.now() / 1000 * 6.283 / 90; let best = 0; for (let i = 1; i < 8; i++) if (wheel.at(i, t)[1] < wheel.at(best, t)[1]) best = i; const [x, y] = wheel.at(best, t); wheel.seat = { i: best, x: 25 + x * .7071, z: -25 + x * .7071, y: y - 1.95 }; me.pose = 0; me.sit = wheel.seat; me.yaw = -Math.PI / 4; closeSheet(); toast(T('Round you go. Move to get off.')); }
  function sites() {
    for (const p of P.l) if (p.done && !made.has(p.id)) made.set(p.id, BUILD[p.id]());
    if (site) { site.g.traverse(o => o.geometry?.dispose()); site.g.removeFromParent(); site.s.drop(); site = null; }
    const c = pr(P.cur); if (!c) return; const [x, z] = SITE[c.id], g = thing([...[[-2.6, -2.6], [2.6, -2.6], [-2.6, 2.6], [2.6, 2.6]].map(([a, b]) => ['b', a, .5, b, .12, 1, .12, D]), ...[[0, -2.6, 5.2, .05], [0, 2.6, 5.2, .05], [-2.6, 0, .05, 5.2], [2.6, 0, .05, 5.2]].map(([a, b, w, d]) => ['b', a, .8, b, w, .05, d, '#f0c75e']), ['b', 0, 1.1, -2.6, .1, 2.2, .1, D], ['s', 0, .18, 0, 1.6, .36, 1.3, '#a9744a']], x, z);
    const s = label([pname(c.id), T`${c.got} of ${c.cost} candles`], { size: 28 }); s.position.set(x, 2.9, z - 2.6); W.scene.add(s); site = { g, s, id: c.id, x, z };
  }
  function openProjects() {
    const give = n => B(String(n), () => send({ t: 'proj', a: 'give', v: n }), S.coins >= n ? '' : 'quiet');
    open('projects', T('Built by the town'), [h('p', { class: 'dim' }, T('Everyone chips in candles, and when there are enough it is built for good, with the names of those who helped.')), h('p', {}, h('b', {}, T`You have ${plural(S.coins || 0, 'candle')}.`)),
      h('ul', { class: 'projs' }, ...PROJ.map(([id, n, about]) => { const p = pr(id) || { cost: 0, got: 0, by: [] }, cur = id === P.cur, who = p.by.map(b => `${b.n} ${b.c}`).join(', ');
        return h('li', { class: p.done ? 'done' : cur ? 'cur' : '' }, h('span', {}, h('b', {}, T(n)), h('small', {}, T(about)),
          p.done ? h('small', {}, p.n ? T`Built. ${plural(p.n, 'person', 'people')} helped: ${who}` : T('Built.')) : cur ? [h('i', { class: 'bar' }, h('i', { style: `width:${Math.min(100, p.got / p.cost * 100)}%` })), h('small', {}, T`${p.got} of ${p.cost} candles` + (p.mine ? '. ' + T`${p.mine} from you` : '')), h('div', { class: 'row gives' }, give(1), give(5), give(20), B(T('Go there'), () => goto_({ k: 'site', h: id }), 'quiet'))] : h('small', {}, T`Later: ${plural(p.cost, 'candle')}`)),
        !p.done && !cur && S.role === 'host' ? B(T('Build this next'), () => send({ t: 'host', a: 'project', k: id }), 'quiet') : p.done ? B(T('Go'), () => goto_({ k: 'site', h: id }), 'quiet') : null); }))]);
  }
  // one line for the Now panel
  const nowLine = () => { const c = pr(P.cur); return c && [T`Help build: ${pname(c.id)}`, T`${c.got} of ${c.cost} candles so far`, openProjects]; };

  // ---- how the town is doing ----
  function openStats() {
    const m = S.stats; if (!m) { send({ t: 'stats' }); return open('stats', T('Visitors'), h('p', {}, T('Counting…'))); }
    const by = new Map(m.days.map(d => [d.d, d])), t0 = Date.parse(m.today + 'T00:00:00Z'), day = i => by.get(new Date(t0 - i * 864e5).toISOString().slice(0, 10)) || { came: 0, new: 0, kept: 0, peak: 0, sec: 0 }, span = (a, b, k) => { let n = 0; for (let i = a; i < b; i++) n += day(i)[k]; return n; };
    const td = day(0), max = Math.max(1, ...[...Array(30)].map((_, i) => day(i).came)), fresh = span(1, 31, 'new'), kept = span(1, 31, 'kept'), fmt = i => new Intl.DateTimeFormat(lang.tag, { month: 'short', day: 'numeric' }).format(t0 - i * 864e5);
    open('stats', T('Visitors'), [h('h3', {}, T('Today')), h('p', {}, T`${plural(td.came, 'person', 'people')} came, ${td.new} for the first time. Most at once: ${td.peak}.`), td.came ? h('p', { class: 'dim' }, T`About ${Math.round(td.sec / td.came / 60)} minutes each.`) : null,
      h('h3', {}, T('The last 30 days')), h('div', { class: 'bars', role: 'img', 'aria-label': T`Visits a day, from ${fmt(29)} to ${fmt(0)}. The most was ${max}.` }, ...[...Array(30)].map((_, k) => { const d = day(29 - k); return h('i', { style: `height:${Math.max(2, d.came / max * 100)}%`, title: `${fmt(29 - k)}: ${d.came}`, class: d.came ? '' : 'none' }); })), h('p', { class: 'dim row' }, h('span', {}, fmt(29)), h('span', { style: 'text-align:right' }, fmt(0))),
      h('p', {}, T`This week: ${span(0, 7, 'came')} visits. The week before: ${span(7, 14, 'came')}.`),
      h('h3', {}, T('Do people come back?')), h('p', {}, fresh ? T`${kept} of ${fresh} newcomers in the last month came back on another day.` : T('No newcomers in the last month to judge by.')), h('p', { class: 'dim' }, T('This is the number to watch. If most newcomers never return, more features will not fix it; more reasons to meet will.')),
      h('h3', {}, T('Altogether')), h('p', {}, T`${plural(m.people, 'person', 'people')} known here, ${plural(m.homes, 'home')}, ${plural(m.clubs, 'club')}.`), h('p', { class: 'dim' }, T('Only counts are kept. Nothing here says who anyone is or what they did.')), h('p', {}, B(T('Count again'), () => { S.stats = null; openStats(); }, 'quiet'))]);
  }

  const on = {
    proj(m) { P = m; sites(); refresh('projects'); refresh('now'); },
    built(m) { line('sys', '', T`The town has built something new: ${pname(m.id)}. ${plural(m.n, 'person', 'people')} helped.`); toast(T`Finished: ${pname(m.id)}!`); snd.blip('bell'); },
    wish(m) { const g = made.get('fountain'); if (g) g.splash = performance.now() + 900; if (dist(0, -16) < 30) snd.blip('take'); if (m.id === S.id) toast(T('Your wish is in the water.')); },
    fish(m) { if (m.a === 'cast') fs = 'wait'; if (m.a === 'bite' && fs) { fs = 'bite'; snd.blip('good'); toast(T('A bite! Pull!')); X.prompt(); } if (m.a === 'away') { if (fs) toast(T('It got away.')); reel(); } if (m.a === 'got') { reel(); got(m); } },
    caught(m) { line('sys', '', m.k < 16 ? T`${m.n} caught: ${low(fname(m.k))}, ${m.cm} cm.` : T`${m.n} fished out: ${low(fname(m.k))}.`); },
    catch(m) { S.catch = m.c; refresh('book'); },
    stats(m) { S.stats = m; if (X.panel === 'stats') openStats(); },
  };
  // what the big button offers while a line is out; this comes before everything else
  const act = () => fs === 'bite' ? { n: T('Pull!'), f: () => send({ t: 'fish', a: 'pull' }) } : fs ? { n: T('Waiting for a bite…'), f: () => { send({ t: 'fish', a: 'stop' }); reel(); } } : null;
  // and what is here to do
  function near() {
    if (inPond(me.x, me.z, 2) && !me.sit) return { n: T('Cast a line'), f: cast };
    if (site && dist(site.x, site.z) < 4.6) return { n: T`Help build: ${pname(site.id)}`, ui: 1, f: openProjects };
    if (made.has('fountain') && dist(0, -16) < 4.4) return { n: T('Make a wish'), f: () => send({ t: 'proj', a: 'wish' }) };
    if (wheel && dist(25, -25) < 5.2 && !me.sit) return { n: T('Ride the big wheel'), f: ride };
    return null;
  }
  const onStage = p => made.has('stage') && p.x > 14 && p.x < 20 && p.z > 26 && p.z < 34 && p.y > .4;
  function step(t) {
    if (fs && me.pose !== 7) { send({ t: 'fish', a: 'stop' }); reel(); }
    if (bob.visible) bob.position.y = fs === 'bite' ? .02 + Math.sin(t / 50) * .05 : .1 + Math.sin(t / 400) * .025;
    me.av.bite = fs === 'bite'; lineFor('me', bob.visible ? me.av : null, bob.position.x, bob.position.y, bob.position.z, true);
    for (const p of S.people.values()) { if (p.id === S.id) continue; const on = p.av && p.an === 7 && p.av.g.visible; if (on) { const [fx, fz] = spot(p.x, p.z); lineFor(p.id, p.av, fx, .1 + Math.sin(t / 400 + p.id) * .025, fz); } else if (lines.has(p.id)) lineFor(p.id, null); }
    if (lines.size > S.people.size) for (const k of lines.keys()) if (k !== 'me' && !S.people.has(k)) lineFor(k, null);
    for (const f of anim) f(t);
    if (hands.length) { const d = new Date(net.now()), m = d.getMinutes(), hr = d.getHours(); if (m !== step.m) { step.m = m; const a = [(hr % 12 + m / 60) / 12 * 6.283, m / 60 * 6.283]; hands.forEach(([pv, ax], i) => { if (ax === 'z') pv.rotation.z = -a[i % 2]; else pv.rotation.x = a[i % 2]; }); } if (hr !== hour) { if (hour >= 0 && dist(13, -24) < 80) snd.blip('bell'); hour = hr; } }
    if (snd.voice.on && made.has('stage')) for (const p of S.people.values()) if (p.av) snd.voice.far(p.id, onStage(p));
  }
  return { on, act, near, step, solids, wade, openBook, openProjects, openStats, nowLine, done, get fishing() { return !!fs; } };
}
