// Pets from the town shop. A pet is only ever drawn: each browser makes it
// trot after its owner by itself, so pets cost the town nothing to run.
import * as THREE from 'three';
import { build } from './pieces.js';

const ink = '#241d2b', eyes = (y, z, dx = .05, c = ink) => [['b', -dx, y, z, .035, .045, .012, c], ['b', dx, y, z, .035, .045, .012, c]];
const four = (x, z, c, h = .12) => [[-x, -z], [x, -z], [-x, z], [x, z]].map(([a, b]) => ['b', a, h / 2, b, .065, h, .065, c]);
const beast = (c, c2, o = {}) => [['b', 0, .21, 0, .21, .18, .46, c], ...four(.07, .16, c2 || c), ['b', 0, .37, .25, .23, .2, .21, c], ...eyes(.39, .36), ['b', 0, .33, .37, o.snout || .08, .05, o.long || .03, o.nose || '#f0b9b9'],
  ...[-1, 1].map(s => o.flop ? ['b', s * .13, .4, .24, .04, .17, .11, c2 || c] : ['k', s * .075, .52, .24, .09, o.ear || .12, .05, c, 0, 0, -s * .12]),
  ['b', 0, .36, -.28, .055, .3, .055, c, 0, o.tail || -.45], ...(o.tip ? [['b', 0, .49, -.345, .075, .11, .075, o.tip, 0, o.tail || -.45]] : []), ...(o.chest ? [['b', 0, .17, .2, .16, .12, .08, o.chest]] : [])];
export const PETS = {
  slime: [['s', 0, .17, 0, .46, .36, .46, '#7fd6a0'], ['s', 0, .1, 0, .54, .2, .54, '#7fd6a0'], ...eyes(.2, .215, .07), ['b', 0, .13, .225, .08, .02, .012, ink]],
  duck: [['s', 0, .17, 0, .3, .26, .4, '#f0c75e'], ['s', 0, .37, .13, .21, .21, .21, '#f0c75e'], ['b', 0, .35, .27, .1, .04, .1, '#ef8b3a'], ...eyes(.4, .225, .055), ['b', 0, .24, -.2, .12, .1, .1, '#f0c75e', 0, -.5], ['b', -.06, .02, .02, .07, .03, .12, '#ef8b3a'], ['b', .06, .02, .02, .07, .03, .12, '#ef8b3a']],
  rabbit: [['s', 0, .18, 0, .3, .3, .4, '#e9e2d6'], ['s', 0, .37, .14, .25, .23, .23, '#e9e2d6'], ...eyes(.39, .25, .06), ['b', 0, .34, .255, .04, .03, .02, '#e77fa8'], ['b', -.06, .6, .1, .06, .28, .04, '#e9e2d6', 0, -.1], ['b', .06, .6, .1, .06, .28, .04, '#e9e2d6', 0, -.1], ['b', -.06, .6, .122, .03, .2, .01, '#f0b9b9', 0, -.1], ['b', .06, .6, .122, .03, .2, .01, '#f0b9b9', 0, -.1], ['s', 0, .2, -.21, .12, .12, .12, '#ffffff']],
  cat: beast('#d9853a', '#f4f1ea', { tip: '#f4f1ea', chest: '#f4f1ea' }),
  dog: beast('#a9744a', '#8a5a3c', { flop: true, snout: .13, long: .12, nose: ink, tail: -.9, chest: '#e0c9a8' }),
  fox: beast('#e0672f', '#3a2a2a', { ear: .17, tip: '#f4f1ea', chest: '#f4f1ea', snout: .09, long: .1, nose: ink, tail: -1.1 }),
  owl: [['s', 0, .2, 0, .32, .4, .28, '#8a6a4a'], ['s', 0, .16, .08, .22, .26, .16, '#e0c9a8'], ['s', -.075, .3, .12, .13, .13, .06, '#f4f1ea'], ['s', .075, .3, .12, .13, .13, .06, '#f4f1ea'], ...eyes(.3, .155, .075), ['k', 0, .24, .16, .06, .07, .06, '#ef8b3a', 0, 1.6], ['k', -.1, .42, 0, .08, .1, .06, '#8a6a4a'], ['k', .1, .42, 0, .08, .1, .06, '#8a6a4a'],
    ['b', -.18, .2, -.02, .05, .26, .2, '#6b4f36', 0, 0, .2], ['b', .18, .2, -.02, .05, .26, .2, '#6b4f36', 0, 0, -.2]],
  robot: [['b', 0, .22, 0, .3, .26, .28, '#a8a39b'], ['b', 0, .45, 0, .24, .18, .22, '#c9ccd4'], ['b', 0, .45, .112, .18, .08, .01, ink], ['b', -.045, .45, .12, .04, .04, .01, '#7fe3d0'], ['b', .045, .45, .12, .04, .04, .01, '#7fe3d0'], ['b', 0, .6, 0, .02, .12, .02, '#5b6270'], ['s', 0, .68, 0, .07, .07, .07, '#d8495a'],
    ['c', -.17, .08, 0, .16, .06, .16, '#2f3440', 0, 0, 1.5708], ['c', .17, .08, 0, .16, .06, .16, '#2f3440', 0, 0, 1.5708], ['b', 0, .24, .145, .12, .08, .01, '#f0c75e']],
};
const geos = {};
export class Pet {
  constructor(kind, mat) { this.kind = kind; this.g = new THREE.Group(); this.m = new THREE.Mesh(geos[kind] ||= build(PETS[kind]), mat); this.g.add(this.m); this.t = Math.random() * 9; this.fresh = true; this.fly = kind === 'owl'; this.v = 0; }
  // o: where the owner is and which way they face. The pet keeps to a spot behind and beside them.
  step(dt, ox, oy, oz, yaw, sitting) {
    const g = this.g, side = this.fly ? .42 : .75, back = this.fly ? .1 : .7, tx = ox + Math.cos(yaw) * side - Math.sin(yaw) * back, tz = oz - Math.sin(yaw) * side - Math.cos(yaw) * back, ty = oy + (this.fly ? 1.55 : 0);
    if (this.fresh || Math.hypot(tx - g.position.x, tz - g.position.z) > 14) { g.position.set(tx, ty, tz); g.rotation.y = yaw; this.fresh = false; }
    const dx = tx - g.position.x, dz = tz - g.position.z, d = Math.hypot(dx, dz), want = d > .35 ? Math.min(7.5, d * 3.2) : 0; this.v += (want - this.v) * Math.min(1, dt * 8);
    if (d > .02 && this.v > .02) { const st = Math.min(d, this.v * dt); g.position.x += dx / d * st; g.position.z += dz / d * st; let a = Math.atan2(dx, dz) - g.rotation.y; a = ((a + 9.4248) % 6.2832) - 3.1416; g.rotation.y += a * Math.min(1, dt * 10); }
    else { let a = yaw - g.rotation.y; a = ((a + 9.4248) % 6.2832) - 3.1416; g.rotation.y += a * Math.min(1, dt * 3); }
    g.position.y += (ty - g.position.y) * Math.min(1, dt * 8);
    this.t += dt * (2 + this.v * 3); const m = this.m, hop = this.v > .3;
    if (this.fly) { m.position.y = Math.sin(this.t * 1.4) * .06; m.rotation.z = Math.sin(this.t * .7) * .06; }
    else if (this.kind === 'slime') { const q = hop ? Math.abs(Math.sin(this.t * 1.6)) : .5 + Math.sin(this.t) * .04; m.scale.set(1.12 - q * .22, .8 + q * .4, 1.12 - q * .22); m.position.y = hop ? q * .12 : 0; }
    else if (this.kind === 'robot') { m.rotation.x = hop ? .1 : 0; m.position.y = Math.sin(this.t * 3) * .006; }
    else { m.position.y = hop ? Math.abs(Math.sin(this.t * 2.2)) * (this.kind === 'rabbit' || this.kind === 'duck' ? .14 : .06) : 0; m.rotation.x = hop ? Math.sin(this.t * 2.2) * .07 : sitting ? -.28 : 0; m.rotation.z = hop ? 0 : Math.sin(this.t * .5) * .02; }
  }
  drop() { this.g.removeFromParent(); }
}
