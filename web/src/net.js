// The connection, and the key that says who you are. The key is made on this
// device and never leaves it: there is no account, e-mail or password.
import nacl from 'tweetnacl';
const hex = b => [...b].map(x => x.toString(16).padStart(2, '0')).join('');
const unhex = s => Uint8Array.from(s.match(/../g) || [], x => parseInt(x, 16));
// Anything saved while this was still called Porchlight comes along.
try { for (const k of Object.keys(localStorage)) if (k.startsWith('porchlight.')) { const n = 'duskgreen.' + k.slice(11); if (localStorage.getItem(n) === null) localStorage.setItem(n, localStorage.getItem(k)); localStorage.removeItem(k); } } catch { /* storage is off */ }
export const store = {
  get(k) { try { return localStorage.getItem('duskgreen.' + k); } catch { return this['_' + k] ?? null; } },
  set(k, v) { this['_' + k] = v; try { v === null ? localStorage.removeItem('duskgreen.' + k) : localStorage.setItem('duskgreen.' + k, v); } catch { /* private window: keep it for this visit */ } },
};
export function myKey() {
  let s = store.get('key');
  if (!/^[0-9a-f]{64}$/.test(s || '')) { s = hex(nacl.randomBytes(32)); store.set('key', s); }
  return { seed: s, ...nacl.sign.keyPair.fromSeed(unhex(s)) };
}
// Finds the key in whatever was pasted, or in a whole saved key file.
export function setKey(code) { const s = (code.match(/([0-9a-f]{8}-){7}[0-9a-f]{8}|\b[0-9a-f]{64}\b/i)?.[0] || '').replace(/-/g, '').toLowerCase(); if (s.length !== 64) return false; store.set('key', s); return true; }
export const keyCode = () => myKey().seed.match(/.{8}/g).join('-');

export class Net {
  constructor(on) { this.on = on; this.up = false; this.tries = 0; this.off = 0; this.rtt = 0; }
  // who() gives {name, look, invite, at}; until it is asked for, we only listen.
  open() {
    clearTimeout(this.timer);
    const demo = window.DuskgreenDemo;
    this.ws?.close?.();
    const w = this.ws = demo ? demo() : new WebSocket((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws');
    w.binaryType = 'arraybuffer';
    w.onmessage = e => {
      if (this.ws !== w) return;
      if (typeof e.data !== 'string') return this.on.bin(new DataView(e.data));
      const m = JSON.parse(e.data);
      if (m.t === 'hello') { this.nonce = m.nonce; this.on.hello(m); }
      else if (m.t === 'pong') { const now = Date.now(), r = now - m.w; if (!this.rtt || r < this.rtt * 1.5) { this.rtt = r; this.off = m.now + r / 2 - now; } }
      else if (m.t === 'bye') this.bye = m.m;
      else { if (m.t === 'welcome') { this.up = true; this.tries = 0; this.off = m.now - Date.now(); this.beat(); } this.on.msg(m); }
    };
    w.onclose = () => { if (this.ws !== w) return; const was = this.up; this.up = false; clearInterval(this.beater); const b = this.bye; this.bye = null; this.on.down(b, was); };
    w.onerror = () => {};
  }
  retry() { clearTimeout(this.timer); const d = Math.min(15000, 600 * 1.8 ** this.tries++) * (.7 + Math.random() * .6); this.timer = setTimeout(() => this.open(), d); }
  enter(me) {
    const k = myKey(), host = location.host;
    const sig = nacl.sign.detached(new TextEncoder().encode('duskgreen|' + host + '|' + this.nonce), k.secretKey);
    this.raw(JSON.stringify({ t: 'enter', key: hex(k.publicKey), sig: hex(sig), ...me }));
  }
  beat() { clearInterval(this.beater); const p = () => this.send({ t: 'ping', w: Date.now() }); p(); setTimeout(p, 700); this.beater = setInterval(p, 15000); }
  raw(d) { if (this.ws?.readyState === 1) this.ws.send(d); }
  send(m) { if (this.up) this.raw(JSON.stringify(m)); }
  now() { return Date.now() + this.off; }
}
