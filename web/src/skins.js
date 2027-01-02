// Who is drawn with a model of their own, and when. Models are only fetched
// for people close by, a few at a time, and anyone can choose not to see them.
import nacl from 'tweetnacl';
import { store } from './net.js';
import { T } from './i18n.js';
import { toast, ask } from './ui.js';

const phone = matchMedia('(pointer:coarse)').matches, MOST = phone ? 5 : 12, TEX = phone ? 512 : 1024, KEEP = phone ? 2 : 6;
const hex = b => [...b].map(x => x.toString(16).padStart(2, '0')).join('');
// A file's name is the first half of its SHA-512. (There is no crypto.subtle on a plain http page.)
const nameOf = async buf => hex((crypto.subtle ? new Uint8Array(await crypto.subtle.digest('SHA-512', buf)) : nacl.hash(new Uint8Array(buf))).subarray(0, 32));
// The copy of your own model that stays in this browser, so you can bring it to any town.
const kept = (op, v) => new Promise(done => { try { const o = indexedDB.open('duskgreen', 1); o.onupgradeneeded = () => o.result.createObjectStore('kv'); o.onerror = () => done(null); o.onsuccess = () => { const s = o.result.transaction('kv', op === 'get' ? 'readonly' : 'readwrite').objectStore('kv'), r = op === 'get' ? s.get('model') : op === 'put' ? s.put(v, 'model') : s.delete('model'); r.onsuccess = () => done(r.result ?? null); r.onerror = () => done(null); }; } catch { done(null); } });
// A first look at a file, before anything tries to open it: it must be whole, and must not reach out to other files.
export function inspect(buf) {
  const v = new DataView(buf), bad = T('That is not a GLB or VRM file.');
  if (buf.byteLength < 28 || v.getUint32(0, true) !== 0x46546c67 || v.getUint32(4, true) !== 2 || v.getUint32(8, true) !== buf.byteLength || v.getUint32(16, true) !== 0x4e4f534a) return bad;
  let g; try { g = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, v.getUint32(12, true)))); } catch { return bad; }
  if ([...(g.buffers || []), ...(g.images || [])].some(x => x.uri && !String(x.uri).startsWith('data:'))) return T('That model loads parts from other files. Save it as a single GLB or VRM file.');
  if ((g.extensionsRequired || []).some(e => ['KHR_draco_mesh_compression', 'EXT_meshopt_compression', 'KHR_texture_basisu'].includes(e))) return T('That model is compressed in a way this town cannot open. Save it without Draco, Meshopt or Basis compression.');
  return '';
}

export function skins(X) {
  const { S, me, net, DEMO } = X, files = new Map(), plain = new Set(JSON.parse(store.get('plain') || '[]')); let lib = null, mine = null;
  const code = () => lib ||= MODELS ? import('./skin.js') : null, can = () => MODELS && !DEMO && S.models > 0, showing = () => store.get('models') !== 'off';
  function file(hash) {
    if (!files.has(hash)) { files.set(hash, (async () => { const l = await kept('get'); if (l?.hash === hash) return l.buf; const r = await fetch('/model/' + hash); if (!r.ok) throw new Error('gone'); return r.arrayBuffer(); })()); if (files.size > KEEP) files.delete(files.keys().next().value); }
    return files.get(hash);
  }
  // puts on, changes or takes off what an avatar wears, one step at a time however fast the wishes change
  async function dress(av, hash) {
    av.want = hash; if (av.busy) return; av.busy = true;
    try { while (!av.gone && av.want !== (av.skin?.hash || '')) { const h = av.want; if (!h) { av.unwear(); break; } const buf = await file(h), inside = inspect(buf); if (inside) throw new Error(inside); const sk = await (await code()).loadSkin(buf, TEX); sk.hash = h; if (!av.gone && av.want === h) av.wear(sk); else sk.dispose(); } }
    catch { av.failed = av.want; files.delete(av.want); } finally { av.busy = false; }
  }
  const worn = av => av.skin?.hash || '';
  function tick() {
    if (!MODELS || DEMO) return; const on = can(); let n = 0;
    const mineNow = on ? S.mdl || '' : ''; if (worn(me.av) !== mineNow && me.av.want !== mineNow && me.av.failed !== mineNow) dress(me.av, mineNow); else if (!mineNow && me.av.skin) dress(me.av, '');
    const near = [...S.people.values()].filter(p => p.av).map(p => [Math.hypot(p.x - me.x, p.z - me.z), p]).sort((a, b) => a[0] - b[0]);
    for (const [d, p] of near) {
      let h = on && showing() && !plain.has(p.h) ? p.mdl || '' : ''; if (h && (d > (worn(p.av) === h ? 58 : 42) || n >= MOST || p.av.failed === h)) h = ''; if (h) n++;
      if (worn(p.av) !== h && (p.av.want !== h || !p.av.busy)) dress(p.av, h);
    }
  }
  setInterval(tick, 500);
  // choosing a file of your own
  async function choose(f) {
    if (!can()) return toast(T('Own models are switched off in this town.'));
    if (f.size > S.models) return toast(T`That file is too big. This town takes models up to ${S.models >> 20} MB.`);
    const buf = await f.arrayBuffer(), why = inspect(buf); if (why) return toast(why);
    toast(T('Opening your model…')); let sk; try { sk = await (await code()).loadSkin(buf, TEX); } catch (e) { return toast(e.unfit ? e.message : T('That model could not be opened.')); }
    const go = async () => { const hash = await nameOf(buf); sk.hash = hash; mine = { hash, buf, n: f.name }; await kept('put', mine); files.set(hash, Promise.resolve(buf)); store.set('model', hash); store.set('modelname', sk.info.name || f.name); S.mdl = hash; me.av.want = hash; me.av.failed = ''; me.av.wear(sk); toast(T('Your model is on.')); net.send({ t: 'model', a: 'want', h: hash, v: buf.byteLength }); X.refresh('you'); };
    if (sk.info.only) ask(T('This model’s licence says only its author may wear it. Carry on only if that is you.'), T('It is mine'), go); else go();
  }
  function off() { store.set('model', null); store.set('modelname', null); kept('del'); mine = null; S.mdl = ''; net.send({ t: 'model', a: 'none' }); tick(); X.refresh('you'); }
  // arriving somewhere that has not seen your model yet: bring it along
  async function arrive() { const want = store.get('model'); if (!can() || !want || S.mdl === want) return; const l = await kept('get'); if (l?.hash === want && l.buf.byteLength <= S.models) { mine = l; net.send({ t: 'model', a: 'want', h: want, v: l.buf.byteLength }); } }
  const on = {
    async model(m) {
      if ('max' in m) S.models = m.max;
      if (m.a === 'set') { S.mdl = m.h || ''; tick(); X.refresh('you'); }
      if (m.a === 'no') { store.set('model', null); S.mdl = ''; tick(); }
      if (m.a === 'send' && mine) { let r; try { r = await fetch('/model?t=' + m.k, { method: 'POST', body: mine.buf }); } catch { r = null; } if (!r?.ok) { toast(T(r ? await r.text() : 'The file did not arrive whole. Try again.')); S.mdl = ''; store.set('model', null); tick(); X.refresh('you'); } }
    },
  };
  return { on, choose, off, arrive, tick, can, showing, show(v) { store.set('models', v ? null : 'off'); tick(); }, isPlain: h => plain.has(h), setPlain(h, v) { v ? plain.add(h) : plain.delete(h); store.set('plain', JSON.stringify([...plain].slice(-200))); tick(); }, get name() { return store.get('modelname') || ''; } };
}
