// Everything a home can be made of. Each piece is a short list of simple
// shapes, so any home, however big, costs a known and small amount to draw.
import * as THREE from 'three';

export const PAL = ['#f4f1ea', '#c9b08a', '#a8a39b', '#e7a58f', '#8a5a3c', '#a9744a', '#2f3440', '#5b6270', '#d8495a', '#6fa3c8', '#f0c75e', '#5f8f52',
  '#39705a', '#7a5fb0', '#8fc7b5', '#e77fa8', '#ef8b3a', '#b5475f', '#94404a', '#1f4fa3', '#2f8f9d', '#e3dcf2', '#4a3f66', '#17191f'];

// parts: [shape, x, y, z, w, h, d, colour, rotY, rotX, rotZ]
// shape: b box, c cylinder, k cone, s ball, r roof wedge, g gable
// colour: 't' takes the paint colour; '*' is a light that is on when the owner is in
const W = '#a9744a', D = '#6b4630', M = '#5b6270', G = '#4d8052', G2 = '#3b6b52', S = '#a8a39b', CL = '#f4f1ea', K = '#2f3440';
const legs = (w, d, h, c = D) => [[-w, -d], [w, -d], [-w, d], [w, d]].map(([x, z]) => ['b', x, h / 2, z, .08, h, .08, c]);
export const KINDS = [
  { n: 'Floor', g: 'Build', p: [['b', 0, .125, 0, 2, .25, 2, 't']], s: 1 },
  { n: 'Wall', g: 'Build', p: [['b', 0, 1.5, 0, 2, 3, .16, 't']], s: 2 },
  { n: 'Low wall', g: 'Build', p: [['b', 0, .5, 0, 2, 1, .16, 't']], s: 2 },
  { n: 'Doorway', g: 'Build', p: [['b', -.78, 1.5, 0, .44, 3, .16, 't'], ['b', .78, 1.5, 0, .44, 3, .16, 't'], ['b', 0, 2.65, 0, 1.12, .7, .16, 't'],
    ['b', -.52, 1.15, 0, .08, 2.3, .24, CL], ['b', .52, 1.15, 0, .08, 2.3, .24, CL], ['b', 0, 2.32, 0, 1.12, .08, .24, CL]],
    c: [[-.78, 0, 0, .44, 3, .16], [.78, 0, 0, .44, 3, .16], [0, 2.3, 0, 1.1, .7, .16]], s: 2 },
  { n: 'Window', g: 'Build', p: [['b', 0, .5, 0, 2, 1, .16, 't'], ['b', 0, 2.6, 0, 2, .8, .16, 't'], ['b', -.8, 1.6, 0, .4, 1.2, .16, 't'], ['b', .8, 1.6, 0, .4, 1.2, .16, 't'],
    ['b', 0, 1.6, 0, 1.2, 1.2, .04, '*'], ['b', 0, 1.6, 0, .06, 1.2, .1, CL], ['b', 0, 1.6, 0, 1.2, .06, .1, CL], ['b', 0, .98, .04, 1.36, .07, .3, CL]], c: [[0, 0, 0, 2, 3, .16]], s: 2 },
  { n: 'Roof', g: 'Build', p: [['r', 0, 0, 0, 2.02, 1, 2, 't']], c: [[0, 0, -.5, 2, .5, 1], [0, 0, .5, 2, 1, 1]], s: 1 },
  { n: 'Gable', g: 'Build', p: [['g', 0, 0, 0, 2, 1, .16, 't']], c: [[0, 0, 0, 2, .7, .16]], s: 2 },
  { n: 'Pillar', g: 'Build', p: [['b', 0, 1.5, 0, .24, 3, .24, 't'], ['b', 0, .1, 0, .36, .2, .36, 't'], ['b', 0, 2.92, 0, .36, .16, .36, 't']] },
  { n: 'Stairs', g: 'Build', p: [0, 1, 2, 3, 4, 5].map(i => ['b', 0, .25 + i * .25, -1.67 + i * .667, 1.9, .5 + i * .5, .667, i % 2 ? 't' : 't']), c: [0, 1, 2, 3, 4, 5].map(i => [0, 0, -1.67 + i * .667, 1.9, .5 + i * .5, .667]), s: 0 },
  { n: 'Fence', g: 'Outside', p: [['b', 0, .72, 0, 2, .09, .05, 't'], ['b', 0, .35, 0, 2, .09, .05, 't'], ...[-.85, -.51, -.17, .17, .51, .85].map(x => ['b', x, .48, .03, .13, .96, .05, 't'])], c: [[0, 0, 0, 2, .96, .14]] },
  { n: 'Path stone', g: 'Outside', p: [['b', 0, .03, 0, .92, .06, .92, 't', .06]], c: [] },
  { n: 'Glass wall', g: 'Build', p: [['b', 0, 1.5, 0, 1.88, 2.9, .03, '*'], ['b', 0, .05, 0, 2, .1, .12, 't'], ['b', 0, 2.95, 0, 2, .1, .12, 't'], ['b', -.96, 1.5, 0, .08, 3, .12, 't'], ['b', .96, 1.5, 0, .08, 3, .12, 't']], c: [[0, 0, 0, 2, 3, .12]], s: 2 },
  { n: 'Block', g: 'Build', p: [['b', 0, .5, 0, 1, 1, 1, 't']] },
  { n: 'Small block', g: 'Build', p: [['b', 0, .25, 0, .5, .5, .5, 't']] },
  { n: 'Drum', g: 'Build', p: [['c', 0, .5, 0, 1, 1, 1, 't']] },
  { n: 'Porch lamp', g: 'Outside', p: [['c', 0, .06, 0, .34, .12, .34, K], ['c', 0, 1.1, 0, .09, 2.1, .09, K], ['b', 0, 2.34, 0, .24, .32, .24, '*'], ['k', 0, 2.6, 0, .46, .2, .46, K]], c: [[0, 0, 0, .2, 2.6, .2]], pool: 3.4 },
  { n: 'Chair', g: 'Rooms', p: [...legs(.19, .19, .45), ['b', 0, .48, 0, .48, .07, .48, 't'], ['b', 0, .82, -.21, .48, .6, .06, 't']], c: [[0, 0, 0, .48, .5, .48]], sit: .5 },
  { n: 'Table', g: 'Rooms', p: [...legs(.52, .32, .72), ['b', 0, .76, 0, 1.3, .08, .86, 't']], c: [[0, 0, 0, 1.3, .8, .86]] },
  { n: 'Sofa', g: 'Rooms', p: [['b', 0, .24, .02, 1.9, .34, .82, 't'], ['b', 0, .6, -.32, 1.9, .56, .22, 't'], ['b', -.88, .46, .02, .2, .5, .82, 't'], ['b', .88, .46, .02, .2, .5, .82, 't'], ['b', -.4, .45, .08, .74, .12, .62, CL], ['b', .4, .45, .08, .74, .12, .62, CL]], c: [[0, 0, 0, 1.9, .5, .85], [0, 0, -.32, 1.9, .88, .22]], sit: .5 },
  { n: 'Bed', g: 'Rooms', p: [['b', 0, .2, 0, 1.4, .26, 2, D], ['b', 0, .42, .05, 1.34, .22, 1.88, CL], ['b', 0, .47, .35, 1.4, .2, 1.3, 't'], ['b', 0, .6, -1, 1.4, .9, .1, D], ['b', 0, .58, -.68, .8, .14, .36, '#ffffff']], c: [[0, 0, 0, 1.4, .56, 2.1]] },
  { n: 'Bookshelf', g: 'Rooms', p: [['b', 0, 1, -.16, 1.2, 2, .04, 't'], ['b', -.58, 1, 0, .05, 2, .34, 't'], ['b', .58, 1, 0, .05, 2, .34, 't'], ...[0.03, .5, .98, 1.46, 1.97].map(y => ['b', 0, y, 0, 1.2, .05, .34, 't']),
    ...[[-.42, .2, '#94404a'], [-.3, .2, '#1f4fa3'], [-.18, .2, '#f0c75e'], [.2, .2, '#5f8f52'], [.35, .2, '#7a5fb0'], [-.4, .68, '#2f8f9d'], [-.2, .68, '#e7a58f'], [0, .68, '#2f3440'], [.3, .68, '#d8495a'], [-.35, 1.16, '#ef8b3a'], [-.1, 1.16, '#6fa3c8'], [.1, 1.16, '#94404a'], [.4, 1.16, '#39705a'], [-.3, 1.64, '#e3dcf2'], [.15, 1.64, '#1f4fa3']].map(([x, y, c]) => ['b', x, y + .02, .02, .1, .32, .22, c])], c: [[0, 0, 0, 1.2, 2, .36]] },
  { n: 'Rug', g: 'Rooms', p: [['b', 0, .012, 0, 2.4, .024, 1.7, 't'], ['b', 0, .018, 0, 2.1, .024, 1.4, CL], ['b', 0, .024, 0, 1.94, .024, 1.24, 't']], c: [] },
  { n: 'Floor lamp', g: 'Rooms', p: [['c', 0, .03, 0, .34, .06, .34, K], ['c', 0, .8, 0, .05, 1.5, .05, K], ['c', 0, 1.6, 0, .4, .34, .4, '*']], c: [[0, 0, 0, .2, 1.7, .2]], pool: 2.4 },
  { n: 'Desk', g: 'Rooms', p: [...legs(.62, .28, .7, M), ['b', 0, .74, 0, 1.4, .06, .7, 't'], ['b', 0, 1.06, -.08, .56, .46, .4, CL], ['b', 0, 1.08, .13, .42, .32, .02, '*'], ['b', 0, .8, .24, .5, .04, .16, S]], c: [[0, 0, 0, 1.4, .8, .7]] },
  { n: 'Fireplace', g: 'Rooms', p: [['b', -.66, .55, 0, .3, 1.1, .5, 't'], ['b', .66, .55, 0, .3, 1.1, .5, 't'], ['b', 0, 1.2, 0, 1.76, .2, .6, 't'], ['b', 0, 2.15, -.08, 1, 1.7, .36, 't'], ['b', 0, .55, -.2, 1.02, 1.1, .1, K], ['k', 0, .4, 0, .5, .55, .3, '*'], ['c', 0, .1, .02, .12, .7, .12, D, 0, 0, 1.57]], c: [[0, 0, 0, 1.7, 3, .5]], pool: 2.6 },
  { n: 'Planter', g: 'Outside', p: [['b', 0, .2, 0, .8, .4, .8, 't'], ['b', 0, .41, 0, .66, .04, .66, '#4a3328']] },
  { n: 'Tree', g: 'Outside', p: [['c', 0, 1, 0, .3, 2, .3, D], ['s', 0, 2.7, 0, 2.2, 1.8, 2.2, 't'], ['s', .5, 3.5, .3, 1.4, 1.2, 1.4, 't'], ['s', -.6, 3.1, -.4, 1.3, 1.1, 1.3, 't']], c: [[0, 0, 0, .4, 2, .4]] },
  { n: 'Pine', g: 'Outside', p: [['c', 0, .4, 0, .26, .8, .26, D], ['k', 0, 1.5, 0, 2, 1.7, 2, 't'], ['k', 0, 2.5, 0, 1.6, 1.5, 1.6, 't'], ['k', 0, 3.4, 0, 1.1, 1.4, 1.1, 't']], c: [[0, 0, 0, .4, 2, .4]] },
  { n: 'Bush', g: 'Outside', p: [['s', 0, .4, 0, 1.1, .9, 1, 't'], ['s', .4, .3, .2, .7, .6, .7, 't']], c: [[0, 0, 0, .8, .7, .8]] },
  { n: 'Flowers', g: 'Outside', p: [...[[-.3, .1], [.1, -.3], [.3, .25], [-.05, .3], [-.25, -.25], [.35, -.1], [.02, 0]].flatMap(([x, z], i) => [['b', x, .16, z, .03, .32, .03, G], ['s', x, .34 + i % 3 * .05, z, .17, .13, .17, 't']])], c: [] },
  { n: 'Rock', g: 'Outside', p: [['s', 0, .3, 0, 1, .8, .8, 't'], ['s', .4, .16, .3, .5, .4, .5, 't']], c: [[0, 0, 0, .8, .6, .7]] },
  { n: 'Bench', g: 'Outside', p: [['b', -.7, .22, 0, .08, .44, .4, K], ['b', .7, .22, 0, .08, .44, .4, K], ['b', 0, .46, 0, 1.7, .07, .46, 't'], ['b', 0, .78, -.22, 1.7, .3, .05, 't'], ['b', -.7, .66, -.2, .06, .5, .06, K], ['b', .7, .66, -.2, .06, .5, .06, K]], c: [[0, 0, 0, 1.7, .5, .5]], sit: .5 },
  { n: 'Music box', g: 'Fun', p: [['b', 0, .4, 0, 1, .8, .56, 't'], ['b', 0, .86, .04, .9, .1, .44, K], ...[-.3, -.1, .1, .3].map((x, i) => ['b', x, .93, .04, .14, .05, .3, ['#d8495a', '#f0c75e', '#8fc7b5', '#e3dcf2'][i]]), ['c', -.24, .42, .28, .34, .06, .34, K, 0, 1.57], ['c', .24, .42, .28, .34, .06, .34, K, 0, 1.57]], c: [[0, 0, 0, 1, .95, .56]] },
  { n: 'Picture', g: 'Rooms', p: [['b', 0, 1.7, .1, .9, .7, .05, D], ['b', 0, 1.7, .13, .76, .56, .02, 't'], ['b', 0, 1.55, .145, .76, .22, .01, G2], ['s', .18, 1.8, .14, .16, .16, .03, '#f0c75e']], c: [] },
  { n: 'Counter', g: 'Rooms', p: [['b', 0, .42, 0, 1, .84, .6, 't'], ['b', 0, .88, 0, 1.04, .07, .66, CL], ['b', 0, .6, .31, .3, .03, .03, K]], c: [[0, 0, 0, 1, .92, .62]] },
  { n: 'Stove', g: 'Rooms', p: [['b', 0, .44, 0, .9, .88, .62, 't'], ['b', 0, .4, .32, .66, .4, .02, K], ['b', 0, .9, 0, .9, .04, .62, K], ['c', -.2, .94, 0, .26, .03, .26, M], ['c', .22, .94, 0, .26, .03, .26, M]], c: [[0, 0, 0, .9, .95, .62]] },
  { n: 'Fridge', g: 'Rooms', p: [['b', 0, .9, 0, .8, 1.8, .7, 't'], ['b', 0, 1.2, .36, .78, .02, .01, K], ['b', -.3, 1.45, .37, .04, .3, .04, S], ['b', -.3, .85, .37, .04, .5, .04, S]], c: [[0, 0, 0, .8, 1.8, .7]] },
  { n: 'Bathtub', g: 'Rooms', p: [['b', 0, .3, 0, 1.7, .56, .8, 't'], ['b', 0, .585, 0, 1.5, .02, .62, '#9fd3e6'], ['b', -.76, .74, 0, .05, .3, .05, S], ['b', -.68, .88, 0, .2, .05, .05, S]], c: [[0, 0, 0, 1.7, .58, .8]] },
  { n: 'String lights', g: 'Outside', p: [['b', 0, 2.62, 0, 4, .02, .02, K], ...[-1.8, -1.2, -.6, 0, .6, 1.2, 1.8].map((x, i) => ['s', x, 2.52 - (i % 2) * .04, 0, .14, .18, .14, '*'])], c: [], pool: 2.4 },
  { n: 'Pond', g: 'Outside', p: [['c', 0, .05, 0, 2.6, .12, 2.2, S], ['c', 0, .1, 0, 2.2, .06, 1.8, '#3f7f9c'], ['c', .4, .14, .2, .4, .02, .4, G], ['s', .42, .2, .2, .16, .1, .16, '#e77fa8']], c: [] },
  { n: 'Campfire', g: 'Outside', p: [...[0, 1, 2, 3, 4, 5, 6].map(i => ['s', Math.cos(i * .9) * .48, .08, Math.sin(i * .9) * .48, .26, .2, .26, S]), ['c', 0, .14, 0, .12, .8, .12, D, .5, 0, 1.4], ['c', 0, .14, 0, .12, .8, .12, D, 2, 0, 1.4], ['k', 0, .45, 0, .5, .8, .5, '*']], c: [[0, 0, 0, .8, .4, .8]], pool: 4 },
  { n: 'Statue', g: 'Fun', p: [['b', 0, .3, 0, 1, .6, 1, S], ['c', 0, 1.05, 0, .5, .9, .4, 't'], ['s', 0, 1.75, 0, .5, .55, .5, 't'], ['k', -.15, 2.05, 0, .14, .24, .14, 't'], ['k', .15, 2.05, 0, .14, .24, .14, 't'], ['b', .34, 1.35, .1, .14, .7, .14, 't', 0, 0, -.9]], c: [[0, 0, 0, 1, 2, 1]] },
  { n: 'Arcade', g: 'Fun', p: [['b', 0, .9, -.1, .74, 1.8, .6, 't'], ['b', 0, 1.3, .21, .58, .5, .03, '*'], ['b', 0, .92, .3, .74, .1, .34, K], ['b', 0, 1.72, .24, .74, .24, .1, '#f0c75e'], ['c', -.18, 1.02, .3, .04, .14, .04, '#d8495a']], c: [[0, 0, 0, .74, 1.8, .8]] },
  { n: 'Telescope', g: 'Fun', p: [['b', 0, .5, .2, .05, 1.05, .05, K, 0, .35], ['b', -.2, .5, -.12, .05, 1.05, .05, K, 0, -.2, -.35], ['b', .2, .5, -.12, .05, 1.05, .05, K, 0, -.2, .35], ['c', 0, 1.25, 0, .2, 1.1, .2, 't', 0, .9], ['c', 0, 1.6, .44, .26, .16, .26, K, 0, .9]], c: [[0, 0, 0, .6, 1.2, .6]] },
  { n: 'Hammock', g: 'Outside', p: [['c', -1.4, .75, 0, .12, 1.5, .12, D], ['c', 1.4, .75, 0, .12, 1.5, .12, D], ['b', -.95, .85, 0, .95, .05, .7, 't', 0, 0, -.55], ['b', 0, .6, 0, 1.1, .05, .8, 't'], ['b', .95, .85, 0, .95, .05, .7, 't', 0, 0, .55]], c: [[0, 0, 0, 1.6, .62, .7]], sit: .62 },
];
export const PLANTER = 25, MUSICBOX = 32, LAMP = 15;

const base = {};
function shape(s) {
  if (base[s]) return base[s];
  let g;
  if (s === 'b') g = new THREE.BoxGeometry(1, 1, 1);
  if (s === 'c') g = new THREE.CylinderGeometry(.5, .5, 1, 10);
  if (s === 'k') g = new THREE.ConeGeometry(.5, 1, 8);
  if (s === 's') g = new THREE.IcosahedronGeometry(.5, 1);
  if (s === 'r' || s === 'g') {
    // r: rises towards +z with a thin deck; g: rises towards +x, solid
    const v = s === 'r'
      ? [[-.5, 0, -.5], [.5, 0, -.5], [.5, 1, .5], [-.5, 1, .5], [-.5, -.14, -.5], [.5, -.14, -.5], [.5, .86, .5], [-.5, .86, .5]]
      : [[-.5, 0, .5], [.5, 0, .5], [.5, 1, .5], [-.5, 0, -.5], [.5, 0, -.5], [.5, 1, -.5]];
    const f = s === 'r'
      ? [[0, 3, 2], [0, 2, 1], [4, 5, 6], [4, 6, 7], [0, 1, 5], [0, 5, 4], [3, 7, 6], [3, 6, 2], [0, 4, 7], [0, 7, 3], [1, 2, 6], [1, 6, 5]]
      : [[0, 1, 2], [3, 5, 4], [0, 2, 5], [0, 5, 3], [1, 4, 5], [1, 5, 2], [0, 3, 4], [0, 4, 1]];
    g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(f.flat().flatMap(i => v[i]), 3));
    g.computeVertexNormals();
  }
  return base[s] = g.index ? g.toNonIndexed() : g;
}

const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v3 = new THREE.Vector3(), sc = new THREE.Vector3(), nm = new THREE.Matrix3(), col = new THREE.Color();
// Fold a parts list into one flat-shaded mesh. Lights go to a second mesh.
export function build(parts, wantLight = false) {
  const P = [], N = [], C = [], T = [];
  for (const [s, x, y, z, w, h, d, c, ry = 0, rx = 0, rz = 0] of parts) {
    if ((c === '*') !== wantLight) continue;
    const g = shape(s), p = g.attributes.position, n = g.attributes.normal;
    m4.compose(v3.set(x, y, z), q.setFromEuler(e.set(rx, ry, rz)), sc.set(w, h, d));
    nm.getNormalMatrix(m4);
    col.set(c === 't' || c === '*' ? '#ffffff' : c);
    const flat = s !== 's';
    for (let i = 0; i < p.count; i += 3) {
      const tri = [0, 1, 2].map(k => new THREE.Vector3().fromBufferAttribute(p, i + k).applyMatrix4(m4));
      const fn = new THREE.Vector3().crossVectors(tri[1].clone().sub(tri[0]), tri[2].clone().sub(tri[0])).normalize();
      for (let k = 0; k < 3; k++) {
        P.push(tri[k].x, tri[k].y, tri[k].z);
        const nn = flat && s !== 'c' && s !== 'k' ? fn : new THREE.Vector3().fromBufferAttribute(n, i + k).applyMatrix3(nm).normalize();
        N.push(nn.x, nn.y, nn.z);
        C.push(col.r, col.g, col.b);
        T.push(c === 't' ? 1 : 0);
      }
    }
  }
  if (!P.length) return null;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  g.setAttribute('aTint', new THREE.Float32BufferAttribute(T, 1));
  return g;
}

for (const k of KINDS) { // solid boxes: given, or the bounds of the shape
  if (!k.c) {
    const b = new THREE.Box3().setFromBufferAttribute(build(k.p.map(p => p.with(7, 't'))).attributes.position);
    k.c = [[(b.min.x + b.max.x) / 2, b.min.y, (b.min.z + b.max.z) / 2, b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z]];
  }
  const b = new THREE.Box3().setFromBufferAttribute(build(k.p.map(p => p.with(7, 't'))).attributes.position);
  k.box = [(b.min.x + b.max.x) / 2, b.min.y, (b.min.z + b.max.z) / 2, b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z];
}

// A piece's boxes in plot coordinates: [minx,miny,minz,maxx,maxy,maxz]
export function boxes(p, list = KINDS[p[1]].c) {
  const [, , x, y, z, r] = p;
  return list.map(([cx, cy, cz, w, h, d]) => {
    const [ax, az] = r === 0 ? [cx, cz] : r === 1 ? [cz, -cx] : r === 2 ? [-cx, -cz] : [-cz, cx];
    if (r & 1) [w, d] = [d, w];
    const X = x / 2 + ax, Y = y / 4 + cy, Z = z / 2 + az;
    return [X - w / 2, Y, Z - d / 2, X + w / 2, Y + h, Z + d / 2];
  });
}
