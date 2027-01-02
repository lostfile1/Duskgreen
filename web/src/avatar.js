import * as THREE from 'three';
import { build } from './pieces.js';

export const SKIN = ['#f6d3b8', '#e8b48e', '#c98a5e', '#9a613c', '#6d4128', '#4a2c1e', '#b9d6c2', '#a9b8e8', '#d9b3e6', '#c9ccd4', '#8fae6b', '#f2efe9'];
export const HAIRC = ['#2b2024', '#5a3825', '#8f5a2f', '#d9a441', '#c9512f', '#e8e4dc', '#7d8792', '#3e7cb8', '#e07fb0', '#7a5fb0', '#4fa08b', '#d8495a'];
export const CLOTH = ['#d8495a', '#ef8b3a', '#f0c75e', '#5f8f52', '#2f8f9d', '#1f4fa3', '#7a5fb0', '#e77fa8', '#f4f1ea', '#5b6270', '#2f3440', '#8a5a3c'];
// look: skin, hair, hair colour, ears, top, top colour, trousers, face, height, extra
export const LOOK = [
  { n: 'Skin', of: SKIN }, { n: 'Hair', of: ['None', 'Short', 'Bob', 'Long', 'Bun', 'Curly', 'Spiky', 'Ponytail'] }, { n: 'Hair colour', of: HAIRC },
  { n: 'Ears', of: ['Plain', 'Cat', 'Fox', 'Bunny', 'Bear', 'Horns'] }, { n: 'Top', of: ['Shirt', 'Hoodie', 'Dress', 'Overalls', 'Coat'] }, { n: 'Top colour', of: CLOTH }, { n: 'Trousers', of: CLOTH },
  { n: 'Face', of: ['Calm', 'Happy', 'Sleepy', 'Wide-eyed', 'Glasses', 'Robot'] }, { n: 'Height', of: ['Small', 'Short|height', 'Middle', 'Tall'] }, { n: 'Extra', of: ['Nothing', 'Scarf', 'Backpack', 'Tail', 'Wings', 'Cap', 'Halo'] }];
export const randomLook = () => { const l = LOOK.map(k => Math.floor(Math.random() * k.of.length)); if (l[0] > 5 && Math.random() < .7) l[0] %= 6; if (!l[1]) l[1] = 1; return l; };

// Things from the town shop. Each goes on the head (h), the body (b) or into the right hand (a).
const ring = (n, f) => Array.from({ length: n }, (_, i) => f(i / n * 6.2832, i));
export const WEAR = {
  party: ['h', [['k', 0, .63, 0, .24, .38, .24, '#e77fa8'], ['s', 0, .84, 0, .09, .09, .09, '#f0c75e'], ['c', 0, .46, 0, .27, .03, .27, '#f0c75e']]],
  straw: ['h', [['c', 0, .47, 0, .84, .04, .84, '#e0c27a'], ['c', 0, .55, 0, .48, .16, .48, '#e0c27a'], ['c', 0, .5, 0, .5, .05, .5, '#94404a']]],
  flowers: ['h', ring(9, (a, i) => ['s', Math.cos(a) * .25, .47, Math.sin(a) * .23, .12, .1, .12, ['#e77fa8', '#f0c75e', '#f4f1ea'][i % 3]]).concat(ring(9, a => ['s', Math.cos(a + .35) * .25, .45, Math.sin(a + .35) * .23, .09, .07, .09, '#5f8f52']))],
  top: ['h', [['c', 0, .47, 0, .68, .04, .68, '#241d2b'], ['c', 0, .68, 0, .42, .4, .42, '#241d2b'], ['c', 0, .53, 0, .44, .07, .44, '#d8495a']]],
  phones: ['h', [['b', 0, .5, 0, .56, .05, .09, '#2f3440'], ['b', -.26, .36, 0, .04, .26, .07, '#2f3440'], ['b', .26, .36, 0, .04, .26, .07, '#2f3440'], ['b', -.27, .25, 0, .08, .2, .2, '#d8495a'], ['b', .27, .25, 0, .08, .2, .2, '#d8495a']]],
  wizard: ['h', [['c', 0, .47, 0, .84, .04, .84, '#4a3f66'], ['k', 0, .8, 0, .46, .66, .46, '#4a3f66'], ['c', 0, .52, 0, .47, .06, .47, '#f0c75e'], ['s', 0, .72, .15, .09, .09, .05, '#f0c75e']]],
  crown: ['h', [['c', 0, .5, 0, .46, .1, .46, '#f0c75e'], ...ring(6, a => ['k', Math.cos(a) * .19, .61, Math.sin(a) * .19, .1, .14, .1, '#f0c75e']), ['s', 0, .5, .23, .08, .08, .05, '#d8495a'], ['s', .2, .5, -.11, .07, .07, .05, '#6fa3c8'], ['s', -.2, .5, -.11, .07, .07, .05, '#5f8f52']]],
  glasses: ['h', [['b', -.11, .25, .222, .17, .11, .02, '#17191f'], ['b', .11, .25, .222, .17, .11, .02, '#17191f'], ['b', 0, .27, .222, .08, .025, .02, '#17191f'], ['b', -.215, .27, .1, .02, .025, .24, '#17191f'], ['b', .215, .27, .1, .02, .025, .24, '#17191f']]],
  scarf: ['b', [['b', 0, .62, 0, .42, .12, .37, '#2f8f9d'], ['b', 0, .62, .19, .42, .05, .005, '#f4f1ea'], ['b', -.1, .42, .17, .11, .36, .05, '#2f8f9d'], ['b', -.1, .3, .175, .11, .05, .05, '#f4f1ea']]],
  bow: ['b', [['b', -.075, .55, .145, .1, .09, .03, '#d8495a'], ['b', .075, .55, .145, .1, .09, .03, '#d8495a'], ['b', 0, .55, .15, .05, .06, .04, '#94404a']]],
  pack: ['b', [['b', 0, .34, -.23, .38, .46, .2, '#5f8f52'], ['b', 0, .24, -.35, .26, .2, .06, '#39705a'], ['b', 0, .58, -.23, .4, .06, .22, '#39705a'], ['b', -.15, .4, .14, .05, .4, .02, '#39705a'], ['b', .15, .4, .14, .05, .4, .02, '#39705a']]],
  cape: ['b', [['b', 0, .26, -.19, .56, .7, .03, '#94404a', 0, .14], ['b', 0, .6, 0, .5, .06, .34, '#94404a'], ['s', 0, .58, .16, .08, .08, .05, '#f0c75e']]],
  wings: ['b', [-1, 1].flatMap(s => [['b', s * .4, .5, -.2, .62, .36, .03, '#f0c75e', s * .45, 0, s * .45], ['b', s * .36, .28, -.2, .44, .26, .03, '#ffe9a8', s * .45, 0, s * .2], ['b', s * .3, .12, -.19, .26, .16, .03, '#f0c75e', s * .45, 0, 0]])],
  balloon: ['a', [['b', 0, .16, .08, .012, 1.3, .012, '#f4f1ea'], ['s', 0, .98, .08, .38, .46, .38, '#d8495a'], ['k', 0, .75, .08, .08, .06, .08, '#d8495a', 0, 3.1416]]],
  lantern: ['a', [['b', 0, -.56, .07, .02, .14, .02, '#2f3440'], ['k', 0, -.62, .07, .2, .07, .2, '#2f3440'], ['b', 0, -.74, .07, .14, .18, .14, '#ffd27a'], ['b', 0, -.84, .07, .17, .03, .17, '#2f3440']]],
};

function parts(l, worn = []) {
  const at = (i) => LOOK[i].of[l[i] % LOOK[i].of.length], ix = i => l[i] % LOOK[i].of.length;
  const sk = at(0), hc = at(2), tc = at(5), bc = at(6), ink = '#241d2b';
  const face = ix(7), head = [['b', 0, .23, 0, .46, .44, .42, sk], ['b', 0, 0, 0, .16, .1, .16, sk]];
  const eye = (w, h, y = .24) => head.push(['b', -.11, y, .215, w, h, .02, ink], ['b', .11, y, .215, w, h, .02, ink]);
  if (face === 0) eye(.055, .09);
  if (face === 1) { eye(.055, .09); head.push(['b', 0, .11, .215, .14, .04, .02, '#a4414f']); }
  if (face === 2) eye(.09, .025);
  if (face === 3) { eye(.09, .11); head.push(['b', -.095, .265, .228, .03, .035, .01, '#ffffff'], ['b', .125, .265, .228, .03, .035, .01, '#ffffff']); }
  if (face === 4) { eye(.05, .07); head.push(['b', -.11, .24, .222, .15, .13, .01, '#cfe6f2'], ['b', .11, .24, .222, .15, .13, .01, '#cfe6f2'], ['b', 0, .25, .225, .08, .02, .02, ink]); eye(.05, .07); }
  if (face === 5) head.push(['b', 0, .25, .212, .36, .15, .02, ink], ['b', -.09, .25, .226, .07, .07, .01, '#7fe3d0'], ['b', .09, .25, .226, .07, .07, .01, '#7fe3d0'], ['b', 0, .5, 0, .03, .14, .03, '#5b6270'], ['s', 0, .59, 0, .09, .09, .09, '#d8495a']);
  if (face !== 1 && face !== 5) head.push(['b', 0, .12, .215, .08, .02, .02, '#a4414f']);
  const hair = ix(1), cap = [['b', 0, .45, -.01, .5, .1, .46, hc], ['b', 0, .3, -.2, .5, .36, .08, hc]];
  if (hair) head.push(...cap, ['b', 0, .42, .2, .46, .08, .06, hc]);
  if (hair === 2) head.push(['b', -.24, .24, -.04, .06, .36, .34, hc], ['b', .24, .24, -.04, .06, .36, .34, hc]);
  if (hair === 3) head.push(['b', -.24, .16, -.06, .06, .52, .3, hc], ['b', .24, .16, -.06, .06, .52, .3, hc], ['b', 0, .02, -.22, .5, .72, .08, hc]);
  if (hair === 4) head.push(['s', 0, .6, -.08, .26, .24, .26, hc]);
  if (hair === 5) for (const [x, y, z] of [[-.2, .46, .1], [.2, .46, .1], [0, .52, .05], [-.2, .46, -.14], [.2, .46, -.14], [-.24, .28, -.1], [.24, .28, -.1], [0, .5, -.16]]) head.push(['s', x, y, z, .26, .24, .26, hc]);
  if (hair === 6) for (const [x, z, r] of [[-.16, .1, .3], [0, .12, 0], [.16, .1, -.3], [-.12, -.1, .35], [.12, -.1, -.35], [0, -.04, 0]]) head.push(['k', x, .56, z, .16, .26, .16, hc, 0, 0, r]);
  if (hair === 7) head.push(['b', 0, .36, -.28, .12, .12, .12, hc], ['b', 0, .1, -.32, .14, .5, .1, hc, 0, .15]);
  const ears = ix(3), ec = hair ? hc : sk;
  if (ears === 1 || ears === 2) { const h = ears === 2 ? .3 : .22; for (const s of [-1, 1]) head.push(['k', s * .16, .56, 0, .19, h, .12, ec, 0, 0, -s * .15], ['k', s * .16, .55, .035, .1, h * .6, .08, '#f0b9b9', 0, 0, -s * .15]); }
  if (ears === 3) for (const s of [-1, 1]) head.push(['b', s * .11, .72, -.02, .1, .44, .06, ec, 0, 0, -s * .12], ['b', s * .11, .72, .015, .05, .34, .02, '#f0b9b9', 0, 0, -s * .12]);
  if (ears === 4) for (const s of [-1, 1]) head.push(['s', s * .2, .52, 0, .2, .2, .1, ec]);
  if (ears === 5) for (const s of [-1, 1]) head.push(['k', s * .15, .58, .06, .1, .24, .1, '#e7dcc4', 0, 0, -s * .35]);
  const top = ix(4), body = [['b', 0, .3, 0, .44, .6, .26, tc]];
  if (top === 1) body.push(['b', 0, .58, -.12, .36, .14, .16, tc], ['b', 0, .18, .135, .26, .14, .02, bc]);
  if (top === 2) body.push(['k', 0, .02, 0, .8, .56, .62, tc], ['b', 0, .18, 0, .46, .06, .28, bc]);
  if (top === 3) body.push(['b', 0, .2, .005, .45, .4, .27, bc], ['b', -.14, .46, .005, .06, .3, .275, bc], ['b', .14, .46, .005, .06, .3, .275, bc]);
  if (top === 4) body.push(['b', 0, .08, 0, .5, .6, .32, tc], ['b', 0, .3, .165, .02, .56, .01, ink], ['b', 0, .6, 0, .34, .08, .3, bc]);
  const ex = ix(9);
  if (ex === 1) body.push(['b', 0, .62, 0, .4, .12, .36, '#d8495a'], ['b', .1, .42, .17, .11, .36, .05, '#d8495a']);
  if (ex === 2) body.push(['b', 0, .34, -.22, .36, .44, .2, '#8a5a3c'], ['b', 0, .26, -.34, .24, .2, .06, '#a9744a']);
  if (ex === 3) body.push(['b', 0, .02, -.24, .1, .1, .3, ec, 0, .5], ['b', 0, .2, -.42, .1, .34, .1, ec, 0, -.3], ['b', 0, .38, -.47, .12, .1, .12, '#f4f1ea', 0, -.3]);
  if (ex === 4) for (const s of [-1, 1]) body.push(['b', s * .34, .46, -.2, .5, .3, .03, '#f4f1ea', s * .4, 0, s * .4], ['b', s * .3, .28, -.2, .34, .2, .03, '#e3dcf2', s * .4, 0, s * .2]);
  if (ex === 5) head.push(['b', 0, .5, -.02, .52, .14, .48, tc], ['b', 0, .45, .3, .4, .04, .2, tc]);
  if (ex === 6) for (let i = 0; i < 10; i++) { const a = i * .628; head.push(['b', Math.cos(a) * .2, .72, Math.sin(a) * .2, .13, .04, .04, '#f0c75e', -a + 1.57]); }
  const sleeve = top === 3 ? '#f4f1ea' : tc;
  const arm = [['b', 0, -.14, 0, .13, .32, .15, sleeve], ['b', 0, -.4, 0, .11, .22, .12, sk]];
  const leg = [['b', 0, -.22, 0, .17, .46, .19, top === 2 ? sk : bc], ['b', 0, -.5, .03, .18, .12, .26, ink]];
  const held = []; for (const id of worn) { const w = WEAR[id]; if (w) (w[0] === 'h' ? head : w[0] === 'b' ? body : held).push(...w[1]); }
  return [head, body, arm, leg, held];
}

// The rod lives in the right arm's own space. With that arm held out (see an === 7 below) it leaves the hand and points forward and up over the water.
const ROD = build([['b', 0, -1.04, .72, .035, .035, 2.1, '#6b4630', 0, .64], ['b', 0, -.5, 0, .05, .05, .24, '#2f3440', 0, .64], ['c', 0, -.58, .1, .09, .05, .09, '#2f3440', 0, 0, 1.5708]]), TIP = [0, -1.66, 1.56];
export class Avatar {
  constructor(look, mat, worn = []) { this.g = new THREE.Group(); this.mat = mat; this.t = Math.random() * 9; this.worn = worn; this.setLook(look); this.emo = -1; this.emoT = 0; }
  setWear(worn) { this.worn = worn || []; this.setLook(this.look); }
  setLook(look) {
    const key = look.join() + '|' + this.worn.join(); this.look = look;
    if (key === this.key) return;
    this.key = key; this.drop();
    const [h, b, a, l, hd] = parts(look, this.worn).map(p => p.length ? build(p) : null);
    this.geos = [h, b, a, l, hd].filter(Boolean);
    const mk = (g, x, y) => { const m = new THREE.Mesh(g, this.mat); m.position.set(x, y, 0); m.matrixAutoUpdate = true; this.g.add(m); return m; };
    this.body = mk(b, 0, .56); this.head = mk(h, 0, 1.2);
    this.armL = mk(a, -.29, 1.12); this.armR = mk(a, .29, 1.12); this.rod = new THREE.Mesh(ROD, this.mat); this.rod.visible = false; this.armR.add(this.rod); this.held = null; if (hd) { this.held = new THREE.Mesh(hd, this.mat); this.armR.add(this.held); } this.legL = mk(l, -.11, .58); this.legR = mk(l, .11, .58);
    this.own = [this.body, this.head, this.armL, this.armR, this.legL, this.legR];
    this.s0 = [.82, .92, 1, 1.1][look[8] % 4]; this.g.scale.setScalar(this.s0); this.h = 1.8 * this.s0;
    if (this.skin) this.cover();
  }
  drop() { this.geos?.forEach(g => g.dispose()); this.own?.forEach(m => m.removeFromParent()); }
  dispose() { this.gone = true; this.unwear(); this.drop(); this.g.clear(); }
  // A model of the person's own (skin.js) goes over the built-in body, which stays underneath to come back to.
  wear(skin) { this.unwear(); this.skin = skin; this.g.add(skin.root); this.cover(); }
  cover() { this.own.forEach(m => m.visible = false); this.g.scale.setScalar(1); this.skin.setHeight(1.8 * this.s0); this.h = this.skin.h; }
  unwear() { if (!this.skin) return; this.skin.dispose(); this.skin = null; this.own.forEach(m => m.visible = true); this.g.scale.setScalar(this.s0); this.h = 1.8 * this.s0; }
  emote(v) { this.emo = v; this.emoT = 2.4; }
  // seen through its own eyes, an avatar has no head in the way
  first(on) { const v = !on && !this.skin; if (this.head.visible !== v) this.head.visible = v; }
  // where the tip of the rod is in the world, for the line that hangs from it
  rodTip(v) { this.g.updateMatrixWorld(true); return this.rod.localToWorld(v.set(...TIP)); }
  // an: 0 idle 1 walk 2 run 3 air 4 sit 5 dance 6 lie down 7 fishing
  step(dt, an) {
    const s = this; s.t += dt * (an === 2 ? 12 : an === 1 ? 8 : an === 5 ? 7 : an === 7 && s.bite ? 5 : 2);
    const w = Math.sin(s.t), amp = an === 2 ? 1 : an === 1 ? .55 : 0, k = Math.min(1, dt * 14);
    let aL = -w * amp, aR = w * amp, lL = w * amp, lR = -w * amp, y = 0, tilt = an === 2 ? .14 : 0, hx = 0, hz = 0, aLz = -.08, aRz = .08, lean = 0, turn = 0;
    if (an === 0) { y = w * .008; hx = w * .02; }
    if (an === 1 || an === 2) y = Math.abs(Math.cos(s.t)) * .05 * (amp + .3);
    if (an === 3) { aLz = -1.3; aRz = 1.3; lL = .5; lR = -.3; }
    if (an === 4) { y = -.44; lL = lR = -1.5; aL = aR = -.5; }
    if (an === 5) { y = Math.abs(w) * .1; aL = -1.8 + w * .7; aR = -1.8 - w * .7; hz = w * .18; turn = Math.sin(s.t / 2) * .5; lL = w * .35; lR = -w * .35; }
    if (an === 6) { lean = -1.5; y = .25; }
    if (an === 7) { // fishing: a flick to cast, then a still rod that dips and shakes on a bite
      if (s.was !== 7) s.castT = .5; s.castT = Math.max(0, (s.castT || 0) - dt); const c = s.castT / .5;
      aR = -1.25 - c * c * 1.5 + (s.bite ? .22 + Math.sin(s.t * 9) * .07 : w * .025); aL = -.45 + (s.bite ? .1 : 0); aLz = -.18; tilt = s.bite ? .1 : .03; y = w * .006; hx = .08;
    } s.was = an; if (s.rod.visible !== (an === 7 && !s.skin)) s.rod.visible = an === 7 && !s.skin; if (s.held) s.held.visible = an !== 7;
    if (s.emoT > 0) {
      s.emoT -= dt; const f = Math.sin(s.emoT * 14);
      if (s.emo === 0) { aRz = 2.6 + f * .3; aR = 0; }
      if (s.emo === 1) { hx = -.2 + f * .08; y += Math.abs(f) * .03; }
      if (s.emo === 2) { aL = aR = -1.4; aLz = .35 + f * .3; aRz = -.35 - f * .3; }
      if (s.emo === 3) { aLz = -2.8; aRz = 2.8; y += Math.abs(f) * .16; }
      if (s.emo === 4) { hx = .16 * f; }
      if (s.emo === 5) { hz = 0; turn = f * .25; }
      if (s.emo === 6) { tilt = .8; hx = .3; }
      if (s.emo === 7) { aL = aR = -1.2; aLz = .5; aRz = -.5; }
    }
    s.g.rotation.x += (lean - s.g.rotation.x) * k;
    if (s.skin) return s.skin.pose({ aL, aR, lL, lR, y, tilt, hx, hz, aLz, aRz, turn, emo: s.emoT > 0 ? s.emo : -1 }, k, dt, an);
    const L = (o, p, v) => o[p] += (v - o[p]) * k;
    L(s.armL.rotation, 'x', aL); L(s.armR.rotation, 'x', aR); L(s.armL.rotation, 'z', aLz); L(s.armR.rotation, 'z', aRz);
    L(s.legL.rotation, 'x', lL); L(s.legR.rotation, 'x', lR); L(s.body.rotation, 'x', tilt); L(s.head.rotation, 'x', hx); L(s.head.rotation, 'z', hz); L(s.head.rotation, 'y', an === 5 ? 0 : turn);
    s.body.rotation.y = an === 5 ? turn : 0;
    s.head.position.z = tilt * .5; s.armL.position.z = s.armR.position.z = tilt * .4;
    for (const [m, b] of [[s.body, .56], [s.head, 1.2], [s.armL, 1.12], [s.armR, 1.12], [s.legL, .58], [s.legR, .58]]) L(m.position, 'y', b + y - (m === s.head ? tilt * .16 : 0));
  }
}
