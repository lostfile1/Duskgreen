// Seasons and weather. Both follow the town's clock, so everyone in a town
// sees the same snow at the same moment; nothing is sent to make that so.
import * as THREE from 'three';
import { store } from './net.js';

const SEASONS = ['spring', 'summer', 'autumn', 'winter'];
export function weather(X) {
  const { S, W, me, net } = X, phone = matchMedia('(pointer:coarse)').matches, N = phone ? 260 : 560, BOX = 34, TALL = 17;
  let forced = null, kind = '', season = -1, checked = 0, amount = 0;
  const seed = () => [...(S.town?.name || '')].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7);
  const rnd = n => { let x = Math.imul(n ^ seed(), 2654435761) >>> 0; x ^= x >>> 15; x = Math.imul(x, 2246822519) >>> 0; x ^= x >>> 13; return (x >>> 0) / 4294967296; };
  function at(t) { // which season, and what is falling, at this moment of the town's clock
    const mo = (new Date(t).getUTCMonth() + (S.town?.south ? 6 : 0)) % 12, s = mo === 11 || mo < 2 ? 3 : mo < 5 ? 0 : mo < 8 ? 1 : 2, r = rnd(Math.floor(t / 12e5));
    return [s, s === 3 ? (r < .45 ? 'snow' : '') : s === 0 ? (r < .2 ? 'rain' : r < .45 ? 'petals' : '') : s === 1 ? (r < .14 ? 'rain' : '') : r < .25 ? 'rain' : r < .6 ? 'leaves' : ''];
  }
  // what falls: points for snow, leaves and petals; short lines for rain
  const P = new Float32Array(N * 3), V = new Float32Array(N * 3), L = new Float32Array(N * 6);
  for (let i = 0; i < N; i++) { P[i * 3] = (Math.random() - .5) * BOX; P[i * 3 + 1] = Math.random() * TALL; P[i * 3 + 2] = (Math.random() - .5) * BOX; V[i * 3] = Math.random() * 6.28; V[i * 3 + 1] = .7 + Math.random() * .6; V[i * 3 + 2] = Math.random() * 6.28; }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(P, 3)); const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(L, 3));
  const dot = document.createElement('canvas'); dot.width = dot.height = 32; { const x = dot.getContext('2d'); x.fillStyle = '#fff'; x.beginPath(); x.arc(16, 16, 14, 0, 7); x.fill(); }
  const pm = new THREE.PointsMaterial({ size: .13, map: new THREE.CanvasTexture(dot), alphaTest: .2, transparent: true, opacity: 0, depthWrite: false, fog: true }), lm = new THREE.LineBasicMaterial({ color: '#cfe0ff', transparent: true, opacity: 0, depthWrite: false });
  const pts = new THREE.Points(pg, pm), lines = new THREE.LineSegments(lg, lm); pts.frustumCulled = lines.frustumCulled = false; pts.visible = lines.visible = false; pts.renderOrder = lines.renderOrder = 5; W.scene.add(pts, lines);
  const LOOKS = { snow: ['#ffffff', .13, 1.5, .9], leaves: ['#e08a3a', .16, 1.9, .35], petals: ['#ffc4dc', .12, 1.2, .4] }; // colour, size, fall speed, how many of the flakes
  const showing = () => store.get('weather') !== 'off';
  function step(dt, under) {
    const t = performance.now();
    if (t > checked) { checked = t + 2000; const [s, k] = forced || at(net.now()); if (s !== season) { season = s; W.setSeason(showing() ? s : 1); } kind = showing() ? k : ''; if (LOOKS[kind]) { pm.color.set(LOOKS[kind][0]); pm.size = LOOKS[kind][1]; } W.scene.fog.far += ((kind === 'rain' || kind === 'snow' ? 135 : 185) - W.scene.fog.far) * .3; }
    amount += ((kind && !under ? 1 : 0) - amount) * Math.min(1, dt * 1.5); const rain = kind === 'rain', look = LOOKS[kind];
    pts.visible = amount > .02 && !!look; lines.visible = amount > .02 && rain; if (!pts.visible && !lines.visible) return;
    const cx = me.x, cz = me.z, half = BOX / 2, n = look ? Math.floor(N * look[3]) : N, fall = rain ? 19 : look[2];
    for (let i = 0; i < n; i++) { const j = i * 3; V[j] += dt * 1.3;
      let x = P[j] + (rain ? -1.5 : Math.sin(V[j]) * .5 + .25) * dt, y = P[j + 1] - fall * V[j + 1] * dt, z = P[j + 2] + (rain ? 0 : Math.cos(V[j] * .8 + V[j + 2]) * .4) * dt;
      if (y < 0) { y += TALL; x = cx + (Math.random() - .5) * BOX; z = cz + (Math.random() - .5) * BOX; }
      if (x - cx > half) x -= BOX; else if (cx - x > half) x += BOX; if (z - cz > half) z -= BOX; else if (cz - z > half) z += BOX;
      P[j] = x; P[j + 1] = y; P[j + 2] = z; if (rain) { const k = i * 6; L[k] = x; L[k + 1] = y; L[k + 2] = z; L[k + 3] = x + .05; L[k + 4] = y + .6; L[k + 5] = z; } }
    if (rain) { lg.setDrawRange(0, n * 2); lg.attributes.position.needsUpdate = true; lm.opacity = amount * .42; } else { pg.setDrawRange(0, n); pg.attributes.position.needsUpdate = true; pm.opacity = amount * .9; }
  }
  return { step, showing, show(v) { store.set('weather', v ? null : 'off'); season = -1; checked = 0; }, force(s, k) { forced = s == null ? null : [s, k || '']; checked = 0; }, get now() { return [SEASONS[season] || '', kind]; }, at, redo() { season = -1; checked = 0; } };
}
