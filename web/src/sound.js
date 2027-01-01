// Music everyone can play together, small sound effects, and voice.
let ctx, master, noise;
export const audio = { get ctx() { return ctx; }, vol: .7 };
export function wake() {
  if (!ctx) {
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return;
    ctx = new A();
    const lim = ctx.createDynamicsCompressor();
    master = ctx.createGain(); master.gain.value = audio.vol; master.connect(lim); lim.connect(ctx.destination);
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === 'suspended') ctx.resume();
}
export function volume(v) { audio.vol = v; if (master) master.gain.value = v; }
const env = (at, g, a, d) => { const n = ctx.createGain(); n.gain.setValueAtTime(0.0001, at); n.gain.linearRampToValueAtTime(g, at + a); n.gain.exponentialRampToValueAtTime(.0001, at + a + d); return n; };
function tone(out, at, f, type, g, a, d, f2) { const o = ctx.createOscillator(), n = env(at, g, a, d); o.type = type; o.frequency.setValueAtTime(f, at); if (f2) o.frequency.exponentialRampToValueAtTime(f2, at + d * .6); o.connect(n); n.connect(out); o.start(at); o.stop(at + a + d + .05); }
function hiss(out, at, hp, g, d, type = 'highpass') { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), n = env(at, g, .001, d); s.buffer = noise; f.type = type; f.frequency.value = hp; s.connect(f); f.connect(n); n.connect(out); s.start(at, Math.random() * .5); s.stop(at + d + .05); }
export function blip(kind) {
  if (!ctx || ctx.state !== 'running') return;
  const t = ctx.currentTime;
  if (kind === 'chat') tone(master, t, 880, 'sine', .06, .005, .12);
  if (kind === 'place') { tone(master, t, 180, 'triangle', .22, .002, .09, 90); }
  if (kind === 'take') tone(master, t, 320, 'triangle', .14, .002, .1, 620);
  if (kind === 'good') [523, 659, 784].forEach((f, i) => tone(master, t + i * .09, f, 'triangle', .13, .005, .3));
  if (kind === 'bell') [0, .7, 1.4].forEach(o => { tone(master, t + o, 660, 'sine', .2, .005, 1.4); tone(master, t + o, 1320, 'sine', .07, .005, .8); });
  if (kind === 'goal') [392, 523, 659, 784].forEach((f, i) => tone(master, t + i * .11, f, 'square', .06, .005, .22));
  if (kind === 'kick') tone(master, t, 140, 'sine', .4, .002, .12, 50);
}
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16]; // pentatonic, so any pattern sounds all right
const hz = n => 440 * 2 ** ((n - 69) / 12);
export const TRACKS = [
  { n: 'Drums', rows: ['Kick', 'Snare', 'Hat', 'Clap', 'Tom', 'Rim', 'Shaker', 'Bell'], c: '#d8495a' },
  { n: 'Bass', c: '#f0c75e' }, { n: 'Keys', c: '#8fc7b5' }, { n: 'Bells', c: '#c9b8f0' }];
export function note(tr, v, out = master, at = ctx?.currentTime) {
  if (!ctx) return;
  if (tr === 0) [() => tone(out, at, 130, 'sine', .7, .002, .22, 42), () => { hiss(out, at, 1400, .28, .14); tone(out, at, 190, 'triangle', .2, .001, .08); }, () => hiss(out, at, 7500, .11, .045),
    () => { hiss(out, at, 1100, .25, .1, 'bandpass'); hiss(out, at + .02, 1100, .2, .12, 'bandpass'); }, () => tone(out, at, 200, 'sine', .4, .002, .2, 90), () => tone(out, at, 1700, 'square', .06, .001, .03), () => hiss(out, at, 5000, .06, .09), () => { tone(out, at, 800, 'square', .05, .001, .18); tone(out, at, 540, 'square', .05, .001, .18); }][v]();
  if (tr === 1) { tone(out, at, hz(36 + SCALE[v]), 'triangle', .42, .005, .32); tone(out, at, hz(36 + SCALE[v]), 'square', .05, .005, .18); }
  if (tr === 2) { tone(out, at, hz(60 + SCALE[v]), 'sawtooth', .05, .01, .3); tone(out, at, hz(60.08 + SCALE[v]), 'triangle', .1, .01, .4); }
  if (tr === 3) { tone(out, at, hz(72 + SCALE[v]), 'sine', .13, .002, .7); tone(out, at, hz(84.02 + SCALE[v]), 'sine', .035, .002, .3); }
}
// One player per music source. All of them run off the town's clock, so two
// people standing together hear the same beat.
export class Player {
  constructor() { this.next = -1; }
  step(m, now, gain) {
    if (!ctx || ctx.state !== 'running') return;
    if (!this.out) { this.out = ctx.createGain(); this.out.gain.value = 0; this.out.connect(master); }
    this.out.gain.setTargetAtTime(m && m.on ? gain * .8 : 0, ctx.currentTime, .15);
    if (!m || !m.on || gain < .01) { this.next = -1; return; }
    const len = 15000 / m.bpm, cur = now / len;
    if (this.next < cur - 1 || this.next > cur + 8) this.next = Math.ceil(cur);
    while (this.next * len < now + 220) {
      const at = Math.max(ctx.currentTime, ctx.currentTime + (this.next * len - now) / 1000), st = this.next % 16;
      for (let tr = 0; tr < 4; tr++) for (let v = 0; v < 8; v++) if (m.g[tr][st] >> v & 1) note(tr, v, this.out, at);
      this.next++;
    }
  }
  stop() { if (this.out) { this.out.disconnect(); this.out = null; } this.next = -1; }
}

// ---- voice: 16 kHz ADPCM through the town, never directly between people,
// so nobody learns anybody else's address. ----
const STEP = [7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45, 50, 55, 60, 66, 73, 80, 88, 97, 107, 118, 130, 143, 157, 173, 190, 209, 230, 253, 279, 307, 337, 371, 408, 449, 494, 544, 598, 658, 724, 796, 876, 963, 1060, 1166, 1282, 1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327, 3660, 4026, 4428, 4871, 5358, 5894, 6484, 7132, 7845, 8630, 9493, 10442, 11487, 12635, 13899, 15289, 16818, 18500, 20350, 22385, 24623, 27086, 29794, 32767];
const IDX = [-1, -1, -1, -1, 2, 4, 6, 8];
export function encode(pcm, st) { // Float32 -> [pred lo, hi, index, nibbles...]
  const out = new Uint8Array(3 + (pcm.length + 1 >> 1));
  let { p, i } = st; out[0] = p & 255; out[1] = p >> 8 & 255; out[2] = i;
  for (let k = 0; k < pcm.length; k++) {
    const s = Math.max(-32768, Math.min(32767, pcm[k] * 32767 | 0)); let d = s - p, n = 0, q = STEP[i], v = q >> 3;
    if (d < 0) { n = 8; d = -d; }
    if (d >= q) { n |= 4; d -= q; v += q; } q >>= 1; if (d >= q) { n |= 2; d -= q; v += q; } q >>= 1; if (d >= q) { n |= 1; v += q; }
    p = Math.max(-32768, Math.min(32767, n & 8 ? p - v : p + v)); i = Math.max(0, Math.min(88, i + IDX[n & 7]));
    out[3 + (k >> 1)] |= n << (k & 1 ? 4 : 0);
  }
  st.p = p; st.i = i; return out;
}
export function decode(b) {
  let p = (b[0] | b[1] << 8) << 16 >> 16, i = Math.min(88, b[2]); const out = new Float32Array((b.length - 3) * 2);
  for (let k = 0; k < out.length; k++) {
    const n = b[3 + (k >> 1)] >> (k & 1 ? 4 : 0) & 15, q = STEP[i]; let v = q >> 3;
    if (n & 4) v += q; if (n & 2) v += q >> 1; if (n & 1) v += q >> 2;
    p = Math.max(-32768, Math.min(32767, n & 8 ? p - v : p + v)); i = Math.max(0, Math.min(88, i + IDX[n & 7])); out[k] = p / 32768;
  }
  return out;
}
const WORKLET = `registerProcessor('mic',class extends AudioWorkletProcessor{constructor(){super();this.b=[];this.a=0;this.s=0;this.n=0}process(i){const x=i[0][0];if(x){const r=sampleRate/16000;for(let k=0;k<x.length;k++){this.s+=x[k];this.n++;this.a++;if(this.a>=r){this.a-=r;this.b.push(this.s/this.n);this.s=0;this.n=0;if(this.b.length===640){this.port.postMessage(Float32Array.from(this.b));this.b=[]}}}}return true}})`;
export const voice = {
  on: false, talking: 0, who: new Map(), muted: new Set(),
  async start(send) {
    if (!navigator.mediaDevices?.getUserMedia || !window.AudioWorkletNode) throw new Error('Voice needs a secure address (https). Everything else works without it.');
    wake();
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    const url = URL.createObjectURL(new Blob([WORKLET], { type: 'text/javascript' }));
    try { await ctx.audioWorklet.addModule(url); } finally { URL.revokeObjectURL(url); }
    this.src = ctx.createMediaStreamSource(this.stream); this.node = new AudioWorkletNode(ctx, 'mic', { numberOfOutputs: 0 });
    const st = { p: 0, i: 0 }; let hang = 0, floor = .004;
    this.node.port.onmessage = ({ data }) => {
      let e = 0; for (const v of data) e += v * v; e = Math.sqrt(e / data.length);
      floor = Math.min(floor * 1.01 + 1e-6, Math.max(e, .002));
      if (e > Math.max(.008, floor * 2.5)) hang = 10;
      if (hang-- > 0) { this.talking = performance.now(); const b = encode(data, st), m = new Uint8Array(b.length + 1); m[0] = 2; m.set(b, 1); send(m); }
    };
    this.src.connect(this.node); this.on = true;
  },
  stop() { this.on = false; this.stream?.getTracks().forEach(t => t.stop()); this.src?.disconnect(); this.node?.disconnect(); this.stream = this.src = this.node = null; for (const w of this.who.values()) w.pan.disconnect(); this.who.clear(); },
  hear(id, b) {
    if (!ctx || this.muted.has(id) || ctx.state !== 'running') return;
    let w = this.who.get(id);
    if (!w) { const pan = ctx.createPanner(); pan.panningModel = 'equalpower'; pan.distanceModel = 'linear'; pan.refDistance = 3; pan.maxDistance = 24; pan.rolloffFactor = 1; pan.connect(master); w = { pan, at: 0 }; this.who.set(id, w); }
    const pcm = decode(b), buf = ctx.createBuffer(1, pcm.length, 16000), s = ctx.createBufferSource(); buf.copyToChannel(pcm, 0); s.buffer = buf; s.connect(w.pan);
    const t = ctx.currentTime; if (w.at < t + .01) w.at = t + .12; if (w.at > t + .6) return;
    s.start(w.at); w.at += buf.duration; w.last = performance.now();
  },
  far(id, on) { const w = this.who.get(id); if (w && !!w.far !== on) { w.far = on; w.pan.maxDistance = on ? 66 : 24; w.pan.refDistance = on ? 14 : 3; } }, // someone on the stage
  place(id, x, y, z) { const w = this.who.get(id); if (w) { w.pan.positionX.value = x; w.pan.positionY.value = y; w.pan.positionZ.value = z; } },
  ears(x, y, z, yaw) { const l = ctx?.listener; if (!l) return; if (l.positionX) { l.positionX.value = x; l.positionY.value = y; l.positionZ.value = z; l.forwardX.value = -Math.sin(yaw); l.forwardY.value = 0; l.forwardZ.value = -Math.cos(yaw); } else { l.setPosition(x, y, z); l.setOrientation(-Math.sin(yaw), 0, -Math.cos(yaw), 0, 1, 0); } },
};
