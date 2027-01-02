// Drawing the town: evening sky, the green, streets, and every home as
// instances of the shared pieces, so a whole street is a few dozen draws.
import * as THREE from 'three';
import { T, plural } from './i18n.js';
import { KINDS, PAL, PLANTER, COMPUTER, build, boxes, changed } from './pieces.js';

export const WALLPAL = ['#d9d0e6', '#17191f', '#5b6270', '#ffffff', '#d8495a', '#ef8b3a', '#f0c75e', '#5f8f52', '#8fc7b5', '#2f8f9d', '#1f4fa3', '#6fa3c8', '#7a5fb0', '#e77fa8', '#8a5a3c', '#e8b48e'];
export const SEEDS = [['Poppy', '#e0483e'], ['Cornflower', '#4c7be0'], ['Sunflower', '#f5bd2e'], ['Peony', '#f08cb4'], ['Lavender', '#9a78d8'], ['Daisy', '#fbf7ee'], ['Marigold', '#f08a2c'], ['Moonflower', '#a8e6e0']];
const HORIZON = '#d8948b';
const pal = PAL.map(c => new THREE.Color(c));
const ON = new THREE.Color('#ffd58a'), OFF = new THREE.Color('#50507a');
const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);

// a soft window through walls so you can always see yourself
function cut(s, hole) {
      s.uniforms.uHole = hole;
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec4 uHole;')
        .replace('#include <color_fragment>', `#include <color_fragment>
 { vec3 p = -vViewPosition; if (uHole.w > .01 && p.z > uHole.z + .7) { float nn = p.z / uHole.z; /* near the camera: dissolve */ if (nn < .55 && fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))) >= smoothstep(.38, .55, nn)) discard; vec2 c = uHole.xy * (p.z / uHole.z); float d = length(p.xy - c) / (uHole.w * p.z / uHole.z);
   if (d < 1. && fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))) >= smoothstep(.72, 1., d)) discard; } }`);
}

export function makeMaterial(opts = {}, hole = null) {
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, ...opts });
  mat.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aTint;')
      .replace('#include <color_vertex>', `vec3 tintBy = vec3(1.);
#ifdef USE_INSTANCING_COLOR
 tintBy = instanceColor;
#endif
 vColor = vec3(1.); vColor = color * mix(vec3(1.), tintBy, aTint);`);
    if (hole) cut(s, hole);
  };
  mat.customProgramCacheKey = () => 'pl' + !!hole;
  return mat;
}

export function label(lines, { size = 34, bg = '#17408b', fg = '#fff', plate = true, w = 0 } = {}) {
  const c = document.createElement('canvas'), x = c.getContext('2d'), font = `700 ${size}px Overpass, sans-serif`;
  x.font = font; const tw = Math.ceil(Math.max(...lines.map(l => x.measureText(l).width)));
  c.width = Math.max(w, tw) + 36; c.height = lines.length * size * 1.25 + 24;
  x.font = font; x.textAlign = 'center'; x.textBaseline = 'middle';
  if (plate) { x.fillStyle = bg; x.beginPath(); x.roundRect(1, 1, c.width - 2, c.height - 2, 14); x.fill(); x.strokeStyle = fg; x.lineWidth = 3; x.beginPath(); x.roundRect(6, 6, c.width - 12, c.height - 12, 10); x.stroke(); }
  else { x.lineWidth = 7; x.strokeStyle = 'rgba(30,22,58,.75)'; x.lineJoin = 'round'; }
  lines.forEach((l, i) => { const y = 12 + size * 1.25 * (i + .5) + 2; if (!plate) x.strokeText(l, c.width / 2, y); x.fillStyle = fg; x.fillText(l, c.width / 2, y); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthWrite: false, transparent: true, fog: false }));
  s.scale.set(c.width / 150, c.height / 150, 1); s.renderOrder = 5;
  s.drop = () => { t.dispose(); s.material.dispose(); s.removeFromParent(); };
  return s;
}

const wrap = (s, n) => { const out = []; let l = ''; for (const w of s.split(' ')) for (const part of w.match(new RegExp(`.{1,${n}}`, 'gu')) || ['']) { if (l && (l + ' ' + part).length > n) { out.push(l); l = part; } else l = l ? l + ' ' + part : part; } if (l) out.push(l); return out.length > 5 ? [...out.slice(0, 5), T('and more in chat')] : out; };
export const bubble = s => label(wrap(s, 26), { size: 30, bg: '#fdfdf8', fg: '#1b2350' });

export class World {
  constructor(canvas) {
    this.hole = { value: new THREE.Vector4(0, 0, -9, 1.2) };
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    r.toneMapping = THREE.NoToneMapping;
    this.scene = new THREE.Scene(); this.scene.fog = new THREE.Fog(HORIZON, 60, 185);
    this.cam = new THREE.PerspectiveCamera(58, 1, .1, 900);
    this.scene.add(new THREE.HemisphereLight('#c9bdf5', '#6f8a72', 2.7));
    const sun = new THREE.DirectionalLight('#ffbe85', 2.3); sun.position.set(-60, 32, -45); this.scene.add(sun);
    this.mat = makeMaterial({}, this.hole);
    this.body = makeMaterial();
    this.ghost = makeMaterial({ transparent: true, opacity: .38, depthWrite: false });
    this.glow = new THREE.MeshBasicMaterial(); this.glow.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vViewPosition;').replace('#include <fog_vertex>', '#include <fog_vertex>\nvViewPosition = -mvPosition.xyz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vViewPosition;'); cut(s, this.hole); };
    this.homes = new Map(); this.data = new Map(); this.dirty = true; this.sets = {}; this.solids = [];
    this.scale = Math.min(devicePixelRatio, 1.75); this.maxScale = this.scale;
    this.sky(); this.land(); this.green();
    this.resize(); addEventListener('resize', () => this.resize());
    canvas.addEventListener('webglcontextlost', e => e.preventDefault());
  }
  resize() { if (this.r.xr.isPresenting) return; const w = innerWidth, h = innerHeight; this.r.setPixelRatio(this.scale); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.fov = w < h ? 68 : 56; this.cam.updateProjectionMatrix(); }
  sky() {
    const g = new THREE.SphereGeometry(700, 24, 16), s = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: 'varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
      fragmentShader: `varying vec3 p; vec3 c(int h){ return pow(vec3(h>>16&255,h>>8&255,h&255)/255., vec3(2.2)); }
void main(){ float y = p.y, w = max(0., dot(normalize(p.xz), normalize(vec2(-60.,-45.))));
 vec3 hz = mix(c(0xd8948b), c(0xffb978), pow(w, 4.) * .8);
 vec3 k = mix(hz, c(0x8f6aa8), smoothstep(0., .22, y)); k = mix(k, c(0x3c3f82), smoothstep(.18, .55, y)); k = mix(k, c(0x232a63), smoothstep(.5, 1., y));
 gl_FragColor = vec4(k, 1.);
 #include <colorspace_fragment>
}` });
    this.dome = new THREE.Mesh(g, s); this.scene.add(this.dome);
    const P = []; for (let i = 0; i < 420; i++) { const a = i * 2.39996, y = .25 + .75 * ((i * .618) % 1), r = Math.sqrt(1 - y * y); P.push(Math.cos(a) * r * 640, y * 640, Math.sin(a) * r * 640); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    this.dome.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: '#fff3dc', size: 2.2, sizeAttenuation: false, fog: false, transparent: true, opacity: .75, depthWrite: false })));
    // far hills
    const hill = (rad, h, col, seed) => { const n = 90, pos = [], ix = []; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, y = h * (.5 + .3 * Math.sin(a * 5 + seed) + .2 * Math.sin(a * 11 + seed * 2)); pos.push(Math.cos(a) * rad, -6, Math.sin(a) * rad, Math.cos(a) * rad, y, Math.sin(a) * rad); if (i < n) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); } const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); b.setIndex(ix); this.dome.add(new THREE.Mesh(b, new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide, fog: false }))); };
    hill(600, 62, '#a8718f', 1); hill(540, 34, '#8a5f86', 4);
  }
  land() {
    const flat = (g, c, y) => { const o = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: c })); o.rotation.x = -Math.PI / 2; o.position.y = y; this.scene.add(o); o.matrixAutoUpdate = false; o.updateMatrix(); return o; };
    this.ground = flat(new THREE.CircleGeometry(900, 48), '#5d8a5a', 0);
    const st = '#c2a79c';
    flat(new THREE.CircleGeometry(13, 40), st, .012); flat(new THREE.CircleGeometry(12.4, 40), '#cdb4a6', .016);
    flat(new THREE.RingGeometry(40.6, 43.4, 96), st, .014);
    for (let k = 0; k < 14; k++) flat(new THREE.RingGeometry(46.5 + 32 * k, 49.5 + 32 * k, 120), st, .014);
    for (const r of [0, 1]) flat(r ? new THREE.PlaneGeometry(3.4, 1000) : new THREE.PlaneGeometry(1000, 3.4), st, .013);
    this.pitch = flat(new THREE.PlaneGeometry(18, 28), '#6fa066', .02); this.pitch.position.set(-26, .02, 0);
    this.scene.children.at(-1).updateMatrix();
    // trees behind the plots and grass tufts, always the same for everyone
    const rnd = (() => { let s = 7; return () => (s = s * 16807 % 2147483647) / 2147483647; })();
    const spots = [[], [], []];
    for (let k = -1; k < 8; k++) { const R = k < 0 ? 38 : 74.5 + 32 * k, n = k < 0 ? 0 : Math.floor(R * .42); for (let i = 0; i < n; i++) { const a = (i + rnd() * .6) / n * 6.283, x = Math.cos(a) * R, z = Math.sin(a) * R; if (Math.abs(x) > 5 && Math.abs(z) > 5) spots[rnd() < .45 ? 1 : 0].push([x, 0, z, .8 + rnd() * .7, rnd() * 6]); } }
    for (const [x, z] of [[-14, -33], [14, -33], [-31, -19], [7, -37], [33, -30], [-36, -20], [-37, 19], [24, 36], [37, 8], [-6, 36]]) { spots[rnd() < .4 ? 1 : 0].push([x, 0, z, 1 + rnd() * .5, rnd() * 6]); this.solids.push([x - .3, 0, z - .3, x + .3, 3, z + .3]); }
    for (let i = 0; i < 900; i++) { const a = rnd() * 6.283, R = 14 + rnd() * 25, x = Math.cos(a) * R, z = Math.sin(a) * R; if (Math.abs(x) > 2.4 && Math.abs(z) > 2.4 && !(x < -16.5 && x > -35.5 && Math.abs(z) < 14.5) && ((x + 22) / 6.6) ** 2 + ((z + 25) / 5.6) ** 2 > 1) spots[2].push([x, 0, z, .6 + rnd() * .8, rnd() * 6]); }
    const greens = ['#4b7f58', '#5b9160', '#3f7360', '#6d9a55', '#c98a5e'].map(c => new THREE.Color(c));
    const tuft = [[0, 0, .3], [.09, .05, -.2], [-.08, .04, .5]].map(([x, z, r]) => ['k', x, .13, z, .07, .28, .05, 't', 0, 0, r]);
    [KINDS[26].p, KINDS[27].p, tuft].forEach((p, k) => { const im = new THREE.InstancedMesh(build(p), this.mat, spots[k].length); spots[k].forEach(([x, y, z, s, r], i) => { im.setMatrixAt(i, m.compose(v.set(x, y, z), q.setFromAxisAngle(up, r), new THREE.Vector3(s, s, s))); im.setColorAt(i, greens[k === 2 ? i % 2 + 1 : i % 5 === 4 && k ? 2 : i % 5]); }); im.frustumCulled = false; this.scene.add(im); (this.flora ||= []).push(im); });
  }
  // 0 spring, 1 summer, 2 autumn, 3 winter: the ground and the town's own trees change; what people planted keeps its paint
  setSeason(s) {
    const P = [['#6fae62', '#8cc56f', '#5a9a66', '#f0b6c8', '#e58fb0'], ['#4b7f58', '#5b9160', '#3f7360', '#6d9a55', '#c98a5e'], ['#c9752f', '#d9a441', '#b5472f', '#8f8a3a', '#d98f4e'], ['#d8e2e6', '#eef3f5', '#c4d0d6', '#b9c6c6', '#e6ecee']][s].map(c => new THREE.Color(c));
    const pine = new THREE.Color(s === 3 ? '#8fb0a6' : '#3f7360'), tuft = [['#7fb568', '#8cc56f'], ['#5b9160', '#3f7360'], ['#a89a4e', '#8f8a3a'], ['#e3eaec', '#cfdadd']][s].map(c => new THREE.Color(c));
    this.ground.material.color.set(['#69985c', '#5d8a5a', '#7d8a50', '#cfdadd'][s]); this.pitch.material.color.set(['#79aa68', '#6fa066', '#8d9a58', '#dbe4e6'][s]);
    this.flora.forEach((im, k) => { for (let i = 0; i < im.count; i++) im.setColorAt(i, k === 2 ? tuft[i % 2] : k === 1 ? (s === 1 ? P[i % 5 === 4 ? 2 : i % 5] : pine) : P[i % 5]); im.instanceColor.needsUpdate = true; });
  }
  green() {
    const P = [], L = [], add = (kind, x, y, z, rot, col, s = 1) => { // place a catalogue piece by hand
      const p = [0, kind, 0, 0, 0, rot, col]; for (const b of boxes(p)) this.solids.push([b[0] + x, b[1] + y, b[2] + z, b[3] + x, b[4] + y, b[5] + z]);
      const mm = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(up, rot * Math.PI / 2), new THREE.Vector3(s, s, s));
      const g = build(KINDS[kind].p), l = build(KINDS[kind].p, true); const o = new THREE.Mesh(g, this.tinted(pal[col])); o.applyMatrix4(mm); this.scene.add(o); if (l) { const n = new THREE.Mesh(l, new THREE.MeshBasicMaterial({ color: ON })); n.applyMatrix4(mm); this.scene.add(n); } if (KINDS[kind].pool) L.push([x, .05 + y, z, KINDS[kind].pool]); };
    add(40, 0, 0, 0, 0, 0, 1.5);
    for (const [x, z, r] of [[0, 3.6, 2], [0, -3.6, 0], [-3.6, 0, 1], [3.6, 0, 3]]) add(31, x, 0, z, r, 5);
    for (const [x, z] of [[11.5, 4], [-11.5, 4], [11.5, -4], [-11.5, -4], [4, 11.5], [-4, 11.5], [4, -11.5], [-4, -11.5], [-9, -27.5], [9, -27.5], [-15.6, 8], [-15.6, -8], [17.5, -12]]) add(15, x, 0, z, 0, 6);
    // the drawing wall, music table, notice board, goals and lantern posts
    const D = '#6b4630', K = '#2f3440', parts = [['b', 0, .3, -30, 17, .6, 1.2, '#a8a39b'], ['b', 0, 4.6, -30.3, 17, 8.4, .4, D], ['b', -8.35, 4.6, -30, .3, 8.4, .5, '#8a5a3c'], ['b', 8.35, 4.6, -30, .3, 8.4, .5, '#8a5a3c'], ['b', 0, 8.95, -30, 17.6, .35, 1, '#94404a'],
      ['c', 21, .06, -14, 5.6, .12, 5.6, '#7a5fb0'], ['b', 21, .55, -14, 2.8, .9, 1.4, D], ['b', 21, 1.05, -13.98, 2.7, .12, 1.3, K],
      ['b', 7.9, .9, 10, .12, 1.8, .12, D], ['b', 10.1, .9, 10, .12, 1.8, .12, D], ['b', 9, 1.6, 10, 2.5, 1.3, .12, '#8a5a3c'], ['b', 9, 2.35, 10, 2.8, .14, .5, '#94404a'],
      // the stall
      ['b', -9, .5, 10, 3, 1, .9, '#8a5a3c'], ['b', -9, 1.04, 10, 3.2, .1, 1.1, '#f4f1ea'], ...[-1.5, 1.5].flatMap(x => [.4, -.4].map(z => ['b', -9 + x, 1.3, 10 + z, .1, 2.6, .1, D])), ...[0, 1, 2, 3, 4, 5].map(i => ['b', -10.5 + i * .6, 2.68, 10, .6, .1, 1.7, i % 2 ? '#f4f1ea' : '#b5475f', 0, .12]),
      ['s', -9.9, 1.25, 10, .34, .34, .34, '#7a5fb0'], ['b', -9.2, 1.24, 10, .3, .3, .3, '#2f8f9d', .5], ['k', -8.5, 1.3, 10, .3, .44, .3, '#f0c75e'], ['c', -7.9, 1.22, 10, .24, .28, .24, '#d8495a']];
    for (let i = 0; i < 64; i++) parts.push(['b', 21 - 1.2 + i % 16 * .16, 1.13, -14.35 + (i >> 4) * .25, .12, .05, .18, ['#d8495a', '#f0c75e', '#8fc7b5', '#c9b8f0'][i >> 4]]);
    for (const z of [-14, 14]) parts.push(['c', -29, 1.2, z, .14, 2.4, .14, '#ffffff'], ['c', -23, 1.2, z, .14, 2.4, .14, '#ffffff'], ['b', -26, 2.4, z, 6.1, .14, .14, '#ffffff']);
    for (const [x, z, w, d] of [[-35, 0, .12, 28], [-17, 0, .12, 28], [-32, -14, 6, .12], [-20, -14, 6, .12], [-32, 14, 6, .12], [-20, 14, 6, .12]]) parts.push(['b', x, .22, z, w, .44, d, '#f4f1ea']);
    parts.push(['b', -26, .03, 0, 18, .02, .12, '#dfe8d6'], ['b', 24, .06, 12, 19, .1, 19, '#7a5a44']);
    this.scene.add(new THREE.Mesh(build(parts), this.mat));
    this.solids.push([-8.5, 0, -30.6, 8.5, 9, -29.4], [19.6, 0, -14.7, 22.4, 1.1, -13.3], [7.8, 0, 9.8, 10.2, 2.4, 10.2], [-10.6, 0, 9.5, -7.4, 1.1, 10.5]);
    // things people make, on real surfaces
    this.wallCv = document.createElement('canvas'); this.wallCv.width = 192; this.wallCv.height = 96;
    const wx = this.wallCv.getContext('2d'); wx.fillStyle = WALLPAL[0]; wx.fillRect(0, 0, 192, 96);
    this.wallTex = new THREE.CanvasTexture(this.wallCv); this.wallTex.colorSpace = THREE.SRGBColorSpace; this.wallTex.magFilter = THREE.NearestFilter; this.wallTex.generateMipmaps = false; this.wallTex.minFilter = THREE.LinearFilter;
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(16.4, 8.2), new THREE.MeshBasicMaterial({ map: this.wallTex })); wall.position.set(0, 4.65, -30.05); this.scene.add(wall);
    this.boardCv = document.createElement('canvas'); this.boardCv.width = 512; this.boardCv.height = 256; this.boardTex = new THREE.CanvasTexture(this.boardCv); this.boardTex.colorSpace = THREE.SRGBColorSpace;
    const bd = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.12), new THREE.MeshBasicMaterial({ map: this.boardTex })); bd.position.set(9, 1.6, 10.07); this.scene.add(bd); this.board('');
    // ball
    const bp = [['s', 0, 0, 0, .6, .6, .6, '#fdfdf8'], ...[[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map(([x, y, z]) => ['s', x * .19, y * .19, z * .19, .26, .26, .26, '#1f4fa3'])];
    this.ball = new THREE.Mesh(build(bp), this.body); this.ball.position.set(-26, .3, 0); this.ballTo = new THREE.Vector3(-26, .3, 0); this.scene.add(this.ball);
    // lanterns for the run
    this.lanterns = []; this.poolList = L;
    this.pools = this.pool(4000);
  }
  tinted(c) { const k = c.getHexString(); this._t ??= {}; if (this._t[k]) return this._t[k]; const mm = makeMaterial({}, this.hole), f = mm.onBeforeCompile; mm.onBeforeCompile = s => { f(s); s.vertexShader = s.vertexShader.replace('vec3 tintBy = vec3(1.);', `vec3 tintBy = vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)});`); }; mm.customProgramCacheKey = () => 'tint' + k; return this._t[k] = mm; }
  setLanterns(ls) {
    if (this.lanterns.length) return;
    ls.forEach(([x, z], i) => { const o = new THREE.Group(); o.position.set(x, 0, z); const post = new THREE.Mesh(build([['c', -2, 1.2, 0, .1, 2.4, .1, '#2f3440'], ['c', 2, 1.2, 0, .1, 2.4, .1, '#2f3440'], ['b', 0, 2.4, 0, 4.1, .08, .08, '#2f3440']]), this.body); const lamp = new THREE.Mesh(build([['s', 0, 2, 0, .5, .6, .5, '*'], ['s', -1.3, 2.1, 0, .3, .36, .3, '*'], ['s', 1.3, 2.1, 0, .3, .36, .3, '*']], true), new THREE.MeshBasicMaterial({ color: i ? '#c98a8a' : '#ffd58a' })); o.rotation.y = Math.atan2(-z, x) ; o.add(post, lamp); this.scene.add(o); this.lanterns.push({ o, lamp, x, z }); });
  }
  // Gates stand in an arc, one per linked town.
  setGates(gs) {
    this.gateGroup?.traverse(o => { o.geometry?.dispose(); o.drop?.(); }); this.gateGroup?.removeFromParent(); this.gateGroup = new THREE.Group(); this.scene.add(this.gateGroup);
    const list = gs.length ? gs : [null]; this.gates = list.map((g, i) => {
      const a = 2.356 + (i - (list.length - 1) / 2) * .33, x = -17 + Math.cos(a) * 9.5, z = 21 + Math.sin(a) * 9.5, o = new THREE.Group(); o.position.set(x, 0, z); o.rotation.y = Math.atan2(-Math.cos(a), -Math.sin(a));
      o.add(new THREE.Mesh(build([['b', -1.15, 1.6, 0, .4, 3.2, .5, '#a8a39b'], ['b', 1.15, 1.6, 0, .4, 3.2, .5, '#a8a39b'], ['b', 0, 3.3, 0, 3, .4, .62, '#7a5fb0'], ['b', 0, 3.6, 0, 2, .3, .5, '#7a5fb0'], ['b', 0, .05, 0, 2.6, .1, 1.4, '#a8a39b']]), this.mat));
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3.1), new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false, uniforms: { t: this.gt ??= { value: 0 }, on: { value: g?.up ? 1 : 0 } }, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }', fragmentShader: 'varying vec2 u; uniform float t, on; void main(){ float w = .5 + .5 * sin(u.y * 9. - t * 1.6 + sin(u.x * 7. + t) * 1.4); vec3 c = mix(vec3(.42,.3,.75), vec3(1.,.78,.45), w * u.y); gl_FragColor = vec4(mix(vec3(.2,.17,.3), c, on), mix(.55, .8, on)); }' })); pane.position.y = 1.6; o.add(pane);
      const s = label(g ? [g.n, g.up ? plural(g.here, 'person there', 'people there') : T('Not answering')] : [T('No road here yet')], { size: 30 }); s.position.set(0, 4.5, 0); o.add(s); this.gateGroup.add(o); return { g, x, z };
    });
  }
  lightLantern(i) { this.lanterns.forEach((l, k) => l.lamp.material.color.set(i < 0 ? (k ? '#c98a8a' : '#ffd58a') : k === i ? '#fff3a8' : '#7a5a80')); this.lanterns.forEach((l, k) => l.lamp.scale.setScalar(1)); }
  board(text, n = 0) {
    const c = this.boardCv, x = c.getContext('2d'); x.fillStyle = '#fdf6e6'; x.fillRect(0, 0, 512, 256); x.fillStyle = '#1b2350'; x.textBaseline = 'top'; x.font = '700 44px Overpass, sans-serif';
    let l = '', y = 24; for (const w of text.split(' ')) { if (x.measureText(l + w).width > 460) { x.fillText(l, 26, y); y += 48; l = ''; } l += w + ' '; } x.fillText(l, 26, y);
    x.font = '400 28px Overpass, sans-serif'; x.fillStyle = '#94404a'; x.fillText(text ? plural(n, 'answer today', 'answers today') : '', 26, 212); this.boardTex.needsUpdate = true;
  }
  pool(max) {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,190,96,.62)'); g.addColorStop(.45, 'rgba(255,170,80,.24)'); g.addColorStop(1, 'rgba(255,160,70,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const geo = new THREE.PlaneGeometry(2, 2); geo.rotateX(-Math.PI / 2);
    const im = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ map: t, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), max); im.frustumCulled = false; im.count = 0; im.renderOrder = 1; this.scene.add(im); return im;
  }
  // ---- homes ----
  setHead(h) { const o = this.homes.get(h.id); this.homes.set(h.id, h); h.c0 = Math.cos(h.r); h.s0 = Math.sin(h.r); if (!o || o.in !== h.in || o.x !== h.x || o.z !== h.z) this.dirty = true; if (o?.sign && (o.n !== h.n || o.x !== h.x || o.z !== h.z)) { o.sign.drop(); } else if (o?.sign) h.sign = o.sign; }
  setHome(d) { const o = this.data.get(d.id) || {}; o.boxN = -1; this.data.set(d.id, Object.assign(o, { ...d, p: d.p || [], book: d.book || [], b: d.b || [], plants: d.plants || {}, lab: d.lab || {}, ov: d.ov || {}, prog: d.prog || {}, scr: Object.fromEntries((d.scr || []).map(s => [s.r, s])) })); this.dirty = true; }
  dropHome(id, gone) { this.data.delete(id); const h = this.homes.get(id); if (h?.sign) { h.sign.drop(); h.sign = null; } if (gone) this.homes.delete(id); this.dirty = true; }
  local(h, x, z) { const dx = x - h.x, dz = z - h.z; return [dx * h.c0 - dz * h.s0, dx * h.s0 + dz * h.c0]; }
  toWorld(h, x, z) { return [h.x + x * h.c0 + z * h.s0, h.z - x * h.s0 + z * h.c0]; }
  homeAt(x, z, pad = 0) { for (const h of this.homes.values()) { if (Math.abs(x - h.x) > 16 || Math.abs(z - h.z) > 16) continue; const [a, b] = this.local(h, x, z); if (Math.abs(a) <= 10 + pad && Math.abs(b) <= 10 + pad) return h; } return null; }
  rebuild() {
    this.dirty = false;
    const list = KINDS.map(() => []), pools = [...this.poolList], plants = [[], [], [], []], posts = [];
    const now = Date.now() / 1000 + (this.clockOff || 0);
    for (const [id, d] of this.data) {
      const h = this.homes.get(id); if (!h) continue;
      const lit = h.in || id === 1;
      if (id !== 1) posts.push(h);
      for (const p0 of d.p) {
        const p = changed(d, p0); if (!p) continue;
        const [x, z] = this.toWorld(h, p[2] / 2, p[4] / 2), y = p[3] / 4, k = KINDS[p[1]];
        if (!k) continue;
        list[p[1]].push([x, y + (id === 1 ? .08 : 0), z, h.r + p[5] * Math.PI / 2, p[6], lit]);
        if (k.pool && lit) pools.push([x, y + (y ? .06 : .05), z, k.pool]);
        if (p[1] === PLANTER) { const pl = d.plants[p[0]]; if (pl) { const s = stage(pl, now); plants[Math.max(0, s - 1)].push([x, y + (id === 1 ? .5 : .42), z, h.r + p[0], pl.s, s === 0 ? .35 : 1]); } }
      }
    }
    const fill = (key, geo, light, arr) => {
      let im = this.sets[key];
      if (!arr.length) { if (im) im.count = 0; return; }
      if (!im || im.cap < arr.length) { if (im) { im.removeFromParent(); im.dispose(); } im = this.sets[key] = new THREE.InstancedMesh(geo(), light ? this.glow : this.mat, Math.ceil(arr.length * 1.5) + 16); im.cap = im.instanceMatrix.count; im.frustumCulled = false; this.scene.add(im); im.setColorAt(0, ON); }
      const M = im.instanceMatrix.array, C = im.instanceColor.array;
      for (let i = 0; i < arr.length; i++) { const [x, y, z, r, c, l] = arr[i], o = i * 16, a = Math.cos(r), b = Math.sin(r), sc = typeof l === 'number' ? l : 1; M[o] = a * sc; M[o + 2] = -b * sc; M[o + 5] = sc; M[o + 8] = b * sc; M[o + 10] = a * sc; M[o + 12] = x; M[o + 13] = y; M[o + 14] = z; M[o + 15] = 1; M[o + 1] = M[o + 3] = M[o + 4] = M[o + 6] = M[o + 7] = M[o + 9] = M[o + 11] = 0; const k = light ? (l ? ON : OFF) : c.isColor ? c : pal[c]; C[i * 3] = k.r; C[i * 3 + 1] = k.g; C[i * 3 + 2] = k.b; }
      im.count = arr.length; im.instanceMatrix.needsUpdate = im.instanceColor.needsUpdate = true;
    };
    list.forEach((a, k) => { fill('k' + k, () => build(KINDS[k].p), false, a); if (KINDS[k].p.some(p => p[7] === '*')) fill('l' + k, () => build(KINDS[k].p, true), true, a); });
    plants.forEach((a, k) => fill('p' + k, () => build(PLANTS[k]), false, a.map(x => { const c = new THREE.Color(SEEDS[x[4]][1]); return [...x.slice(0, 4), c, x[5]]; })));
    fill('post', () => build(MAILBOX), false, posts.map(h => { const [x, z] = this.toWorld(h, 2.1, 9.3); return [x, 0, z, h.r, h.in ? 10 : 19, 1]; }));
    const im = this.pools; im.count = Math.min(pools.length, 4000); for (let i = 0; i < im.count; i++) { const [x, y, z, r] = pools[i]; im.setMatrixAt(i, m.compose(v.set(x, y, z), q.identity(), one.clone().multiplyScalar(r))); } im.instanceMatrix.needsUpdate = true;
  }
  signs(x, z) { for (const h of this.homes.values()) { if (h.id === 1) continue; const [px, pz] = this.toWorld(h, 0, 10.2), d = Math.hypot(px - x, pz - z); if (d < 34 && !h.sign) { h.sign = label([h.n], { size: 34, bg: '#17408b' }); h.sign.position.set(px, 2.9, pz); this.scene.add(h.sign); } if (h.sign) h.sign.visible = Math.hypot(h.x - x, h.z - z) > 17; if (d < 34) continue; else if (d > 42 && h.sign) { h.sign.drop(); h.sign = null; } } }
  // Screens are small canvases, made only for computers close enough to read.
  screens(px, pz) {
    this.scr ??= new Map(); const want = new Set();
    for (const [id, d] of this.data) { const h = this.homes.get(id); if (!h || Math.hypot(h.x - px, h.z - pz) > 42) continue;
      for (const p0 of d.p) { if (p0[1] !== COMPUTER) continue; const p = changed(d, p0); if (!p) continue; const k = id + '.' + p[0], [x, z] = this.toWorld(h, p[2] / 2, p[4] / 2); if (Math.hypot(x - px, z - pz) > 26) continue; want.add(k);
        let o = this.scr.get(k); if (!o) { const cv = document.createElement('canvas'); cv.width = 384; cv.height = 240; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; const m = new THREE.Mesh(new THREE.PlaneGeometry(.82, .512), new THREE.MeshBasicMaterial({ map: t })); this.scene.add(m); o = { m, cv, t, key: '' }; this.scr.set(k, o); }
        const r = h.r + p[5] * Math.PI / 2; o.m.position.set(x + Math.sin(r) * .208, p[3] / 4 + 1.28, z + Math.cos(r) * .208); o.m.rotation.y = r;
        const s = d.scr[p[0]], key = JSON.stringify([s?.s, s?.c, !!s]); if (key === o.key) continue; o.key = key; const g = o.cv.getContext('2d'); g.fillStyle = s ? '#101a33' : '#0b0f1c'; g.fillRect(0, 0, 384, 240);
        if (s) { g.fillStyle = WALLPAL[s.c] || '#8fc7b5'; g.font = '700 26px ui-monospace, Menlo, Consolas, "DejaVu Sans Mono", monospace'; g.textBaseline = 'middle'; s.s.forEach((l, i) => { if (l) g.fillText(l, 14, 22 + i * 28, 358); }); g.fillStyle = 'rgba(255,255,255,.045)'; for (let y = 0; y < 240; y += 4) g.fillRect(0, y, 384, 1); } o.t.needsUpdate = true; } }
    for (const [k, o] of this.scr) if (!want.has(k)) { o.t.dispose(); o.m.geometry.dispose(); o.m.material.dispose(); o.m.removeFromParent(); this.scr.delete(k); }
  }
  // Where does a ray meet a home's pieces or its floor level?
  pick(h, ray, level = 0) {
    const d = this.data.get(h.id); if (!d) return null;
    const [ox, oz] = this.local(h, ray.origin.x, ray.origin.z), o = [ox, ray.origin.y, oz], dx = ray.direction.x, dz = ray.direction.z, dir = [dx * h.c0 - dz * h.s0, ray.direction.y, dx * h.s0 + dz * h.c0];
    let best = null;
    for (const p of d.p) { const k = KINDS[p[1]]; if (!k) continue; const b = boxes(p, [k.box])[0]; let t0 = 0, t1 = 1e9, ax = -1; for (let i = 0; i < 3; i++) { const inv = 1 / (dir[i] || 1e-9); let a = (b[i] - o[i]) * inv, c = (b[i + 3] - o[i]) * inv; if (a > c) [a, c] = [c, a]; if (a > t0) { t0 = a; ax = i; } t1 = Math.min(t1, c); } if (t0 < t1 && t0 > .5 && (!best || t0 < best.t)) best = { t: t0, piece: p, top: ax === 1 && dir[1] < 0, y: b[4] }; }
    const tg = (level - o[1]) / (dir[1] || 1e-9), g = tg > 0 ? { t: tg, x: o[0] + dir[0] * tg, y: level, z: o[2] + dir[2] * tg } : null;
    if (best) { best.x = o[0] + dir[0] * best.t; best.z = o[2] + dir[2] * best.t; }
    return { piece: best, ground: g };
  }
  drawWall(px, idx) { const x = this.wallCv.getContext('2d'); x.fillStyle = WALLPAL[idx]; for (const [a, b] of px) x.fillRect(a, b, 1, 1); this.wallTex.needsUpdate = true; }
  loadWall(b64) { const s = atob(b64), x = this.wallCv.getContext('2d'); for (let i = 0; i < 192 * 96; i++) { x.fillStyle = WALLPAL[s.charCodeAt(i >> 1) >> 4 * (i & 1) & 15]; x.fillRect(i % 192, i / 192 | 0, 1, 1); } this.wallTex.needsUpdate = true; }
  // Keep the frame rate: drop resolution before dropping frames.
  tune(ms) { this.ms = (this.ms || 16) * .95 + ms * .05; this.tn = (this.tn || 0) + 1; if (this.tn < 60) return; if (this.ms > 26 && this.scale > .6) { this.scale = Math.max(.6, this.scale * .85); this.tn = 0; this.resize(); } else if (this.ms < 18 && this.scale < this.maxScale) { this.scale = Math.min(this.maxScale, this.scale * 1.08); this.tn = -120; this.resize(); } }
  draw() { this.cam.getWorldPosition(v); this.dome.position.set(v.x, 0, v.z); this.r.render(this.scene, this.cam); }
}
export const stage = (p, now) => { const h = (now - p.at) / 3600 + 3 * p.n; return h < .03 ? 0 : h < 1 ? 1 : h < 8 ? 2 : h < 20 ? 3 : 4; };
const G = '#5f9a52', leaf = (n, y, r) => [...Array(n)].map((_, i) => ['s', Math.cos(i * 6.28 / n) * r, y, Math.sin(i * 6.28 / n) * r, .24, .08, .16, G, -i * 6.28 / n]);
const PLANTS = [[['b', 0, .06, 0, .03, .12, .03, G], ...leaf(2, .13, .06)], [['b', 0, .16, 0, .04, .32, .04, G], ...leaf(3, .12, .13), ...leaf(3, .26, .1)], [['b', 0, .28, 0, .04, .56, .04, G], ...leaf(4, .14, .15), ...leaf(3, .34, .12), ['s', 0, .6, 0, .14, .2, .14, 't']],
  [['b', 0, .34, 0, .05, .68, .05, G], ...leaf(4, .14, .17), ...leaf(3, .4, .13), ...[0, 1, 2, 3, 4, 5].map(i => ['s', Math.cos(i * 1.047) * .15, .74, Math.sin(i * 1.047) * .15, .2, .09, .16, 't', -i * 1.047]), ['s', 0, .78, 0, .15, .12, .15, '#6b4630']]];
const MAILBOX = [['b', 0, .5, 0, .08, 1, .08, '#6b4630'], ['b', 0, 1.1, 0, .3, .26, .46, 't'], ['b', .17, 1.24, .08, .03, .24, .06, '#d8495a']];
