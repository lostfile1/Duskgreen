import * as THREE from 'three';
import { KINDS, PAL, PLANTER, MUSICBOX, COMPUTER, boxes, build, changed } from './pieces.js';
import EXAMPLES from './examples.json';
import { Avatar, LOOK, randomLook } from './avatar.js';
import { World, SEEDS, WALLPAL, label, bubble, stage } from './world.js';
import { Net, store, keyCode, setKey } from './net.js';
import * as snd from './sound.js';
import { signMaking, passTo, unb64, glb, glbAvatar } from './carry.js';
import { h, icon, $, ago, when, toast, copy, ask, save } from './ui.js';
import { T, plural, said, lang, LANGS, setLang, firstLang, missing } from './i18n.js';
import { social } from './social.js';
import { places } from './places.js';
import { skins } from './skins.js';
import { shop } from './shop.js';
import { guide } from './guide.js';
import { weather } from './weather.js';

const DEMO = !!window.DuskgreenDemo; setLang(firstLang());
const low = s => lang.id === 'de' ? s : s.toLowerCase(), seed = i => low(T(SEEDS[i][0])); // German keeps its capitals
const newsText = n => n.w + ' ' + said(n.m, n.f, n.a);
const ACTS = ['built at ', 'removed things at ', 'changed things at ', 'wrote in the guestbook of ', 'started the club ', 'closed the club ', 'rebuilt '];
const actText = k => { const a = ACTS.find(a => k.startsWith(a)); return a ? T(a + '%s', k.slice(a.length)) : T(k); };
const W = new World($('#view')), voice = snd.voice;
const S = { people: new Map(), echoes: [], friends: { f: [], asks: [], blocked: [] }, events: [], board: {}, runs: { today: [] }, news: [], blooms: Array(8).fill(0), music: null, home: 0, role: '', town: {}, thirsty: [], in: false, staff: {} };
let look; try { look = JSON.parse(store.get('look')); } catch { /* none yet */ }
if (!Array.isArray(look) || look.length !== 10) look = randomLook();
const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---- me ----
const me = { x: 3, y: 0, z: 6, vy: 0, yaw: 2.6, an: 0, ground: true, av: new Avatar(look, W.body), sit: null, held: 0 };
W.scene.add(me.av.g);
const cam = { yaw: .35, pitch: .2, dist: 7, d: 7 };
const keys = new Set(), stick = { x: 0, y: 0 };
let build_ = null, ghostRun = null, run = null;

// ---- connection ----
let entered = false, wantAt = 0, invite = '';
const hash = new URLSearchParams(location.hash.slice(1));
wantAt = +hash.get('visit') || 0; let wantSpot = (hash.get('at') || '').split(',').map(Number); if (wantSpot.length < 3 || !wantSpot.every(Number.isFinite)) wantSpot = null; invite = hash.get('invite') || '';
// Arriving through a gate: the pass came from our home town, signed there.
let pass = null; const travelling = hash.get('travel');
if (hash.get('pass')) { try { pass = JSON.parse(unb64(hash.get('pass'))); if (typeof pass.name === 'string' && pass.name) store.set('name', pass.name.slice(0, 24)); if (Array.isArray(pass.look) && pass.look.length === 10) { look = pass.look.map(n => (n | 0) & 31); store.set('look', JSON.stringify(look)); me.av.setLook(look); } } catch { pass = null; } }
if (hash.size && !DEMO) history.replaceState(null, '', location.pathname);
const net = new Net({
  hello(m) { S.hello = m; if (m.wall) W.loadWall(m.wall); S.rules = m.rules || ''; this.words(); if (entered) net.enter(whoami()); },
  words() { // what the door says, again in another language if need be
    const m = S.hello; if (!m) return;
    const seen = store.get('rules') === S.rules; $('#rules').hidden = !S.rules || seen; $('#rules p').textContent = S.rules; $('#go').textContent = S.rules && !seen ? T('Agree and come in') : T('Come in');
    if (entered) return;
    $('#townname').textContent = m.town; document.title = m.town; $('#go').disabled = false;
    $('#here').textContent = DEMO ? T('A private copy of the town, running on this device. Nobody else can join this one.') : m.here ? T`${plural(m.here, 'person is', 'people are')} here now.` : T('The lamps are lit. You would be the first one here.');
  },
  msg(m) { const f = on[m.t]; if (f) f(m); },
  bin(v) {
    const t = v.getUint8(0);
    if (t === 1) {
      const seen = v.getUint8(1) ? new Set() : null;
      for (let o = 2; o + 10 <= v.byteLength; o += 10) {
        const id = v.getUint16(o, true), p = S.people.get(id); seen?.add(id); if (!p) continue;
        const x = v.getInt16(o + 2, true) / 50, y = v.getInt16(o + 4, true) / 50, z = v.getInt16(o + 6, true) / 50;
        if (!p.av) { show(p); p.x = x; p.y = y; p.z = z; }
        if (Math.hypot(x - p.tx, z - p.tz) > 12) { p.x = x; p.y = y; p.z = z; }
        p.tx = x; p.ty = y; p.tz = z; p.tyaw = v.getUint8(o + 8) / 256 * 6.28319; p.an = v.getUint8(o + 9);
      }
      if (seen) for (const p of S.people.values()) if (p.av && !seen.has(p.id)) hide(p);
    } else if (t === 2) { const id = v.getUint16(1, true), p = S.people.get(id); if (p) { p.talk = performance.now(); voice.hear(id, new Uint8Array(v.buffer, 3)); } }
    else if (t === 3) { W.ballTo.set(v.getInt16(1, true) / 50, v.getInt16(3, true) / 50, v.getInt16(5, true) / 50); }
  },
  down(why, was) {
    if (voice.on) { voice.stop(); tools(); }
    if (why === 'invite') { entered = false; doorOpen(); $('#codebox').hidden = false; $('#code').focus(); $('#here').textContent = invite ? T('That invite code did not work.') : T('This town is for people with an invite.'); invite = ''; return net.open(); }
    if (why && !/restarting|full|keep up/.test(why)) { entered = false; doorOpen(); $('#here').textContent = T(why); $('#go').disabled = false; $('#go').textContent = T('Come back in'); $('#rules').hidden = true; return; }
    if (entered) toast(T(why) || (was ? T('Connection lost. Finding the way back…') : T('Still trying to reach the town…'))); else if (!was) $('#here').textContent = T(why) || T('The town is not answering. Trying again…');
    net.retry();
  },
});
if (store.get('keep')) { $('#nm').required = false; $('#nm').placeholder = T('Leave empty to stay as you were'); }
const whoami = () => ({ keep: !!store.get('keep') && !$('#nm').value.trim(), name: store.get('name') || '', look, invite, at: wantAt, spot: wantSpot?.slice(0, 3), pass: pass ? { doc: pass.doc, sig: pass.sig } : null });
function useLang(id) { setLang(id); gd.repaint(); dock(); tools(); place(); chatTo(); if (S.board.q) W.board(T(S.board.q), S.board.n); W.setGates(S.gates || []); net.on.words?.(); }
$('#lang').append(...Object.entries(LANGS).map(([k, n]) => h('option', { value: k }, n))); $('#lang').value = lang.id; $('#lang').onchange = e => { useLang(e.target.value); };
function doorOpen() { S.in = false; $('#door').hidden = false; $('#hud').hidden = true; closeSheet(); stopBuild(); }
$('#nm').value = store.get('keep') ? '' : store.get('name') || '';
$('#enter').onsubmit = e => {
  e.preventDefault(); snd.wake();
  const n = $('#nm').value.trim(); if (!n && !store.get('keep')) return $('#nm').focus();
  if (n) store.set('name', n); store.set('look', JSON.stringify(look)); if (!$('#codebox').hidden) invite = $('#code').value.trim();
  store.set('rules', S.rules || ''); $('#rules').hidden = true;
  entered = true; $('#go').disabled = true; document.activeElement?.blur();
  if (net.ws?.readyState === 1 && net.nonce) net.enter(whoami()); else net.open();
};

const S4 = p => `${p.n}#${p.h.slice(0, 4)}`;
function show(p) { if (p.av || p.id === S.id) return; p.av = new Avatar(p.l, W.body, p.w); p.tag = label([S4(p)], { size: 26, plate: false, fg: p.r ? '#ffd27a' : '#fff' }); p.tag.position.y = p.av.h + .34; W.scene.add(p.av.g, p.tag); p.x = p.tx ?? p.x; p.z = p.tz ?? p.z; }
function hide(p) { if (!p.av) return; p.av.dispose(); p.av.g.removeFromParent(); p.tag.drop(); p.bub?.drop(); p.av = p.tag = p.bub = null; }
function person(m) { const o = S.people.get(m.id); if (o) hide(o); const p = { id: m.id, h: m.h, n: m.n, l: m.l, r: m.r, mdl: m.mdl || '', w: m.w || [], pet: m.pet || '', petn: m.petn || '', home: m.home, x: m.x, y: m.y, z: m.z, tx: o?.tx ?? m.x, ty: o?.ty ?? m.y, tz: o?.tz ?? m.z, tyaw: o?.tyaw ?? 0, an: 0 }; S.people.set(m.id, p); }
const others = () => [...S.people.values()].filter(p => p.id !== S.id);
const now = () => net.now() / 1000;

const on = {
  welcome(m) {
    for (const p of S.people.values()) hide(p); S.people.clear();
    for (const id of [...W.homes.keys()]) W.dropHome(id, true); W.data.clear(); loading.clear();
    Object.assign(S, { id: m.id, h: m.h, home: m.home, role: m.role, town: m.town, events: m.events || [], music: m.music, blooms: m.blooms, thirsty: m.thirsty || [], in: true, vapid: m.vapid || '', quiet: m.quiet || 0, fish: m.fish || {}, catch: m.catch, stats: null, noecho: m.noecho, staff: { reports: m.reports || [], bans: m.bans || {}, invite: m.invite || '', list: m.list || {}, noscripts: m.noscripts, nomodels: m.nomodels, models: m.hasmodels } });
    W.clockOff = net.off / 1000; m.people.forEach(person); m.homes.forEach(x => W.setHead(x));
    const self = S.people.get(m.id); Object.assign(me, { x: self.x, y: self.y, z: self.z, vy: 0, sit: null }); me.sent = '';
    if (store.get('keep')) { store.set('keep', null); store.set('name', self.n); look = [...self.l]; store.set('look', JSON.stringify(look)); me.av.setLook(look); }
    if (!S.was) { me.yaw = Math.PI; cam.yaw = 0; cam.pitch = .22; const hm = W.homes.get(wantAt); if (hm) { me.yaw = hm.r + Math.PI; cam.yaw = hm.r; } if (wantSpot?.length > 3) { cam.yaw = wantSpot[3] + (hm?.r || 0); me.yaw = cam.yaw + Math.PI; } }
    if (pass && !m.apart && /^https?:\/\//.test(pass.home || '')) store.set('homeTown', new URL(pass.home).origin + '/');
    if (m.apart) toast(T('You already have a separate self in this town, so you came in as that one.')); pass = null; S.coins = m.coins; S.gates = m.gates || []; W.setGates(S.gates); net.send({ t: 'trade', a: 'list' });
    wantAt = 0; wantSpot = null; S.capts = m.capts; if (S.capts && store.get('capts')) net.send({ t: 'capts', on: true }); W.loadWall(m.wall); W.setLanterns(m.lanterns); W.ballTo.set(...m.ball); W.ball.position.copy(W.ballTo); S.score = m.score;
    makeEchoes(m.echoes || []);
    $('#door').hidden = true; $('#hud').hidden = false; $('#go').disabled = false; dock(); tools(); place(); chatTo();
    if (voice.on) net.send({ t: 'hear', on: true });
    const news = [...(m.news || []), ...(m.mail || []).map(x => ({ k: 'dm', w: x.n, m: x.m, at: x.at, h: x.f }))];
    (m.mail || []).forEach(x => line('dm', x.n, x.m)); S.news.push(...news);
    if (S.was) toast(T('You are back.'));
    if (!S.was) { S.was = true; if (m.new) hintStart(m); else openNow(news.length); if (m.town.note) line('sys', '', m.town.note); }
  },
  join(m) { const fresh = !S.people.has(m.id); person(m); if (m.id === S.id) { S.role = m.r; return; } if (fresh) { line('sys', '', T`${m.n} is here.`); if (S.friends.f.some(f => f.h === m.h)) nudge_(1, T`${m.n} is here`, T('Your friend just came in.')); } refresh('people'); place(); },
  leave(m) { const p = S.people.get(m.id); if (p) { hide(p); S.people.delete(m.id); refresh('people'); place(); } },
  put(m) { me.x = m.x; me.y = m.y; me.z = m.z; me.vy = 0; me.sit = null; me.sent = ''; },
  say(m) {
    const k = m.k === 'dm' ? (m.h === S.h ? T`to ${nameOf(m.to)}` : `${m.n} (private)`) : m.n;
    line(m.k, k, m.m + (m.later ? '  ' + T('(They will get this when they are next here.)') : '')); if (m.h !== S.h) { snd.blip('chat'); if (m.k === 'dm') nudge_(4, T`${m.n} wrote to you`, ''); }
    if (m.k === 'dm') return; const p = m.id === S.id ? me : S.people.get(m.id);
    if (p?.av) { p.bub?.drop(); p.bub = bubble(m.m); p.bubT = performance.now() + 4000 + m.m.length * 60; W.scene.add(p.bub); }
  },
  alone() { if (!S.toldAlone) { S.toldAlone = true; line('sys', '', others().length ? T('Nobody is close enough to hear that. Switch to “Town” to reach everyone.') : T('Nobody else is here yet, but notes, drawings and guestbooks will be found later.')); } },
  emote(m) { (m.id === S.id ? me : S.people.get(m.id))?.av?.emote(m.v); },
  home(m) { W.setHome(m); refresh('home'); refresh('visit'); },
  hd(m) { W.setHead(m.h); refresh('people'); refresh('home'); place(); },
  gone(m) { W.dropHome(m.id, true); if (m.id === S.home) S.home = 0; },
  claimed(m) { S.home = m.id; me.yaw = W.homes.get(m.id).r + Math.PI; cam.yaw = W.homes.get(m.id).r; snd.blip('good'); openHome(); if (!DEMO && keyLoose()) setTimeout(keyBox, 1600); else toast(T('This is yours now. It costs nothing and it stays yours.')); navigator.storage?.persist?.().catch(() => {}); },
  pc(m) { const d = W.data.get(m.id); if (!d) return; const i = d.p.findIndex(p => p[0] === m.p[0]); if (m.a === 'add') { d.p.push(m.p); if (build_ && m.by === S.id) build_.placed(m.p, m.r); } if (m.a === 'set' && i >= 0) d.p[i] = m.p; if (m.a === 'del' && i >= 0) { d.p.splice(i, 1); for (const k of ['plants', 'lab', 'ov', 'prog', 'scr']) delete d[k]?.[m.p[0]]; } W.dirty = true; build_?.changed(); },
  plant(m) { const d = W.data.get(m.id); if (d) { if (m.p) d.plants[m.r] = m.p; else delete d.plants[m.r]; W.dirty = true; } },
  book(m) { const d = W.data.get(m.id); if (d) { d.book = m.b || []; refresh('visit'); refresh('home'); } },
  blooms(m) { S.blooms = m.b; snd.blip('take'); },
  music(m) { if (m.id) { const d = W.data.get(m.id); if (d) d.music = m.music; } else S.music = m.music; if (panel === 'music') paintSeq(); },
  draw(m) { const px = []; stroke(m.pts, m.r, (x, y) => px.push([x, y])); W.drawWall(px, m.c); paintDraw(); },
  wall(m) { W.loadWall(m.wall); paintDraw(); },
  board(m) { S.board = m; W.board(T(m.q), m.n); refresh('board'); },
  runs(m) { S.runs = m; refresh('run'); },
  events(m) { S.events = m.e; refresh('events'); },
  push(m) { S.quiet = m.quiet; refresh('you'); },
  bell(m) { nudge_(2, T`${m.title} is starting`, ''); snd.blip('bell'); line('sys', '', m.home ? T`${m.title} is starting at ${W.homes.get(m.home)?.n || T('a home')}.` : T`${m.title} is starting on the green.`); toast(T`${m.title} is starting now.`); },
  friends(m) { S.friends = m; store.set('people', JSON.stringify([m.f.map(f => f.h), m.blocked.map(f => f.h)])); refresh('people'); chatTo(); dock(); },
  news(m) { S.news.push(m.n); line('sys', '', newsText(m.n)); snd.blip('chat'); dock(); },
  goal(m) { S.score = m.s; W.ball.position.set(-26, 3, 0); W.ballTo.set(-26, 3, 0); if (Math.hypot(me.x + 26, me.z) < 40) { snd.blip('goal'); toast(T`Goal! ${m.s[0]} to ${m.s[1]}`); } },
  run(m) {
    if (m.a === 'go') { run = { i: 1, at: performance.now(), n: 1 }; W.lightLantern(1); snd.blip('good'); ghostRun = S.runs.best?.p?.length ? { p: S.runs.best.p, at: performance.now(), av: new Avatar(S.runs.best.l || S.runs.best.look, W.ghost) } : null; if (ghostRun) W.scene.add(ghostRun.av.g); closeSheet(); toast(T('Follow the bright lantern!')); }
    if (m.a === 'next' && run) { run.i = m.i; W.lightLantern(m.i); snd.blip('take'); }
    if (m.a === 'done' || m.a === 'over') { endRun(); if (m.a === 'done') { snd.blip('good'); toast(m.best ? T`${(m.ms / 1000).toFixed(1)} seconds. The best anyone has done!` : T`${(m.ms / 1000).toFixed(1)} seconds.`); } }
  },
  toast(m) { toast(said(m.m, m.f, m.a)); }, town(m) { S.town.name = m.name; S.town.note = m.note; if ('rules' in m) { if (m.rules && m.rules !== S.rules) line('sys', '', T`House rules: ${m.rules.replace(/\n/g, ' ')}`); S.rules = m.rules || ''; store.set('rules', S.rules); } document.title = m.name; place(); if (m.note) line('sys', '', m.note); },
  gates(m) { S.gates = m.g; W.setGates(m.g); refresh('travel'); },
  coins(m) { S.coins = m.c; if (m.why) { toast(`${plural(m.d, 'candle')} ${T(m.why)}.`); snd.blip('take'); } refresh('market'); refresh('shop'); },
  market(m) { S.market = m.list || []; S.own = m.own || []; S.coins = m.coins; store.set('pocket', JSON.stringify(S.own.slice(0, 40).map(x => ({ doc: x.doc, sig: x.sig })))); refresh('market'); if (build_) paintBuild(true); },
  stamped(m) { build_?.undo.push(['unstamp', m.ids]); },
  // computers
  scr(m) { const d = W.data.get(m.id); if (!d) return; if (m.on) d.scr[m.r] = m; else delete d.scr[m.r]; if (m.n) d.prog[m.r] = m.n; },
  ov(m) { const d = W.data.get(m.id); if (!d) return; if (m.o) d.ov[m.r] = m.o; else delete d.ov[m.r]; W.dirty = true; },
  label(m) { const d = W.data.get(m.id); if (!d) return; if (m.n) d.lab[m.r] = m.n; else delete d.lab[m.r]; if (build_) paintBuild(true); },
  csay(m) { line('comp', m.n, m.m); const at = compSpot(m.id, m.r); if (!at) return; const k = m.id + '.' + m.r, o = csays.get(k); o?.b.drop(); const b = bubble(m.m); b.position.set(at[0], at[1] + 2.05 + b.scale.y / 2, at[2]); W.scene.add(b); csays.set(k, { b, t: performance.now() + 4000 + m.m.length * 60 }); },
  tone(m) { const at = compSpot(m.id, m.r); if (at && Math.hypot(at[0] - me.x, at[2] - me.z) < 24) snd.note(m.i, m.v); },
  pay(m) { ask(T`${m.by} at ${m.home} asks for ${plural(m.n, 'candle')} for ${m.what || T('something')}. You have ${S.coins}.`, T('Pay'), () => net.send({ t: 'comp', a: 'pay', id: m.id, r: m.r, v: m.tok, on: true }), () => net.send({ t: 'comp', a: 'pay', id: m.id, r: m.r, v: m.tok, on: false })); },
  prog(m) { if (panel === 'prog' && panelArg === m.id + '.' + m.r) progCame(m); },
  progerr(m) { if (panel === 'prog' && panelArg === m.id + '.' + m.r) net.send({ t: 'comp', a: 'get', id: m.id, r: m.r }); else toast(T`${m.n} has stopped. ${m.m}`); },
  styles(m) { houseShots ??= shoot(m.l.map(l => l.filter(p => Math.abs(p[2]) < 13 && p[4] < 9)), 168); houseAsked?.(); },
  export(m) { exported?.(m); exported = null; },
  hist(m) { S.hist = m; refresh('hist'); }, log(m) { S.log = m; refresh('log'); }, towns(m) { S.towns = m.l; refresh('towns'); },
  cap(m) { line('cap', m.n, m.m); const p = m.id === S.id ? me : S.people.get(m.id); if (p?.av) { p.bub?.drop(); p.bub = bubble('“' + m.m + '”'); p.bubT = performance.now() + 4000 + m.m.length * 60; W.scene.add(p.bub); } },
  staff(m) { S.staff = m; S.role = m.role; dock(); refresh('you'); },
};
const X = { S, W, me, cam, net, DEMO, thumbs: () => makeThumbs(), now: () => now(), others: () => others(), goto_: m => goto_(m), open: (...a) => open(...a), closeSheet: () => closeSheet(), refresh: id => refresh(id), form: (...a) => form(...a), stroke: (...a) => stroke(...a), link: id => link(id), line: (...a) => line(...a), dock: () => dock(), chatTo: () => chatTo(), startBuild: () => startBuild(), housePicker: f => housePicker(f), openRebuild: id => openRebuild(id), openEvents: c => openEvents(c), openHist: id => { S.hist = null; openHist(id); }, openPerson: H => openPerson(H), B: (...a) => B(...a), item: (...a) => item(...a), get sheet() { return sheet; }, get panel() { return panel; }, get panelArg() { return panelArg; }, get building() { return !!build_; } };
const soc = social(X); Object.assign(on, soc.on);
X.gameOn = () => soc.playing(); X.prompt = () => prompt_(); const pl = places(X); Object.assign(on, pl.on);
const sk = skins(X); Object.assign(on, sk.on); const sh = shop(X, p => soc.hidTag(p)); Object.assign(on, sh.on); const gd = guide(X), wx = weather(X); on.south = m => { S.town.south = m.on; wx.redo(); refresh('you'); };
{ const w = on.welcome; on.welcome = m => { sh.welcome(m); w.call(on, m); S.models = m.models | 0; S.mdl = m.mdl || ''; sk.arrive(); wx.redo(); }; }
const clubHome = hm => !!hm?.club && soc.inClub(hm.club), canBuild = (hm, d) => hm.id === S.home || clubHome(hm) || (hm.pub && !!S.role) || !!d?.b.some(b => b.h === S.h);
function endRun() { run = null; W.lightLantern(-1); if (ghostRun) { ghostRun.av.dispose(); ghostRun.av.g.removeFromParent(); ghostRun = null; } }
const nameOf = x => S.friends.f.find(f => f.h === x)?.n || [...S.people.values()].find(p => p.h === x)?.n || 'someone';

// ---- echoes: real visitors' real paths, plainly marked, so a quiet town still shows signs of life ----
function makeEchoes(list) { S.echoes.forEach(e => { if (e.av) { e.av.dispose(); e.av.g.removeFromParent(); e.tag.drop(); } }); S.echoes = list.map((e, i) => ({ ...e, off: i * 7.3 })); }
function stepEchoes(dt, t) {
  const live = others().filter(p => p.av && Math.hypot(p.x - me.x, p.z - me.z) < 60).length, n = Math.max(0, 5 - live), from = S.echoes.length ? Math.floor(t / 90) % S.echoes.length : 0;
  S.echoes.forEach((e, i) => {
    const want = (i - from + S.echoes.length) % S.echoes.length < n, len = e.p.length / 2 / 2;
    if (!want) { if (e.av) { e.av.dispose(); e.av.g.removeFromParent(); e.tag.drop(); e.av = null; } return; }
    if (!e.av) { e.av = new Avatar(e.look, W.ghost); e.tag = label([e.n, ago(e.at, now())], { size: 20, plate: false, fg: '#e3dcf2' }); e.tag.material.opacity = .85; W.scene.add(e.av.g, e.tag); }
    follow(e.av, e.p, .5, (t + e.off) % (len + 4), dt); e.tag.position.set(e.av.g.position.x, e.av.h + .45, e.av.g.position.z); e.tag.visible = e.av.g.visible && Math.hypot(e.av.g.position.x - me.x, e.av.g.position.z - me.z) < 22;
  });
}
function follow(av, p, step, t, dt) {
  const n = p.length / 2, f = t / step, i = Math.floor(f); av.g.visible = i < n - 1; if (i >= n - 1) return;
  const k = f - i, x0 = p[i * 2] / 50, z0 = p[i * 2 + 1] / 50, x1 = p[i * 2 + 2] / 50, z1 = p[i * 2 + 3] / 50, d = Math.hypot(x1 - x0, z1 - z0) / step;
  if (d > 12) { av.g.visible = false; return; }
  av.g.position.set(x0 + (x1 - x0) * k, 0, z0 + (z1 - z0) * k); if (d > .2) turn(av.g.rotation, Math.atan2(x1 - x0, z1 - z0), dt); av.step(dt, d > 4 ? 2 : d > .3 ? 1 : 0);
}
const turn = (r, to, dt) => { let d = (to - r.y) % 6.28319; if (d > Math.PI) d -= 6.28319; if (d < -Math.PI) d += 6.28319; r.y += d * Math.min(1, dt * 11); };

// ---- keeping your key ----
// The key is the whole account and browsers do lose data, so say so when it
// starts to matter, and keep a quiet reminder up until a copy exists.
const keyLoose = () => !DEMO && !store.get('homeTown') && store.get('keysaved') !== keyCode().slice(0, 8);
function saveKey() { save('duskgreen-key.txt', T`This is your key for ${S.town.name} (${location.origin}).\n\n${keyCode()}\n\nIt is your whole account: your name, home, friends and everything you own.\nTo use it on another device: come in, open You, then "Use a saved key".\nAnyone who has it can be you, so keep it private. Nobody can replace it if it is lost.\n`, 'text/plain'); store.set('keysaved', keyCode().slice(0, 8)); toast(T('Saved. Keep that file somewhere private.')); refresh('now'); refresh('you'); }
function keyBox() { const d = h('div', { class: 'dialog plate', role: 'alertdialog' }, h('p', {}, T('This home is yours. Save your key so you cannot lose it.')), h('p', { style: 'font-weight:400' }, T('There is no password here. A key in this browser is what makes you you, and browsers sometimes clear their data. A saved copy gets you back in from anywhere.')), h('div', { class: 'row' }, B(T('Save my key'), () => { d.remove(); saveKey(); }), B(T('Later'), () => d.remove(), 'quiet'))); document.body.append(d); d.querySelector('button').focus(); }

// ---- notifications ----
const canPush = () => !DEMO && S.vapid && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const pushOn = () => canPush() && Notification.permission === 'granted' && store.get('push') === S.h;
async function pushStart() {
  try {
    if (await Notification.requestPermission() !== 'granted') return toast(T('The browser did not allow notifications. You can change that in its site settings.'));
    await navigator.serviceWorker.register('sw.js'); const r = await navigator.serviceWorker.ready, key = Uint8Array.from(atob(S.vapid.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
    let s = await r.pushManager.getSubscription(); const old = s?.options?.applicationServerKey; if (s && (!old || new Uint8Array(old).some((x, i) => x !== key[i]))) { await s.unsubscribe(); s = null; }
    s ||= await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key }); const j = s.toJSON();
    net.send({ t: 'push', a: 'on', doc: j.endpoint, k: j.keys.p256dh, sig: j.keys.auth }); store.set('push', S.h); toast(T('Done. You will hear about it, at most a few times a day.'));
  } catch (e) { toast(T`This browser could not turn them on: ${e.message}`); }
  refresh('you');
}
async function pushStop() { store.set('push', null); try { const s = await (await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription(); if (s) { net.send({ t: 'push', a: 'off', doc: s.endpoint }); await s.unsubscribe(); } } catch { /* nothing to stop */ } toast(T('Notifications are off.')); refresh('you'); }
// While the page is open but out of sight, the town does not push: we tell you ourselves.
function nudge_(kind, title, body) { if (document.visibilityState === 'visible' || !pushOn() || S.quiet & kind) return; navigator.serviceWorker.ready.then(r => r.showNotification(title, { body, icon: 'icon-192.png', tag: 'k' + kind + title })).catch(() => {}); }
function pushBox() {
  if (DEMO) return null; const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (!canPush()) return [h('h3', {}, T('Notifications')), h('p', { class: 'dim' }, !isSecureContext ? T('These need a secure address (https).') : ios ? T('On iPhone and iPad, add this page to your Home Screen first (Share, then Add to Home Screen) and open it from there.') : T('This browser does not support them.'))];
  if (!pushOn()) return [h('h3', {}, T('Notifications')), h('p', { class: 'dim' }, T('Hear about it when a friend arrives, a plan is about to start or someone leaves you a message, even with this page closed. A few a day at most.')), B(T('Turn on'), pushStart)];
  return [h('h3', {}, T('Notifications')), h('p', { class: 'dim' }, T('On for this browser. Tell me about:')), h('div', { class: 'seg' }, ...[[T('Friends'), 1], [T('Plans'), 2], [T('Messages'), 4]].map(([n, b]) => B(n, () => { S.quiet ^= b; net.send({ t: 'push', a: 'set', v: S.quiet }); }, S.quiet & b ? '' : 'on'))), h('p', {}, B(T('Turn off'), pushStop, 'quiet'))];
}

// ---- chat ----
function line(k, who, m) { const p = h('p', { class: k }, who ? h('b', {}, who + ' ') : null, m), l = $('#log'); l.append(p); while (l.children.length > 80) l.firstChild.remove(); setTimeout(() => p.classList.add('old'), 14000); l.scrollTop = 1e6; }
function chatTo() { const s = $('#to'), v = s.value; s.replaceChildren(h('option', { value: 'near' }, T('Nearby')), h('option', { value: 'town' }, T('Town')), ...(S.clubs || []).filter(c => c.me).map(c => h('option', { value: 'c' + c.id }, c.n)), ...S.friends.f.map(f => h('option', { value: f.h }, f.on ? f.n : `${f.n} (away)`))); s.value = v; if (!s.value) s.value = 'near'; }
function openChat(to) { const f = $('#say'); f.hidden = false; $('#log').classList.add('open'); if (to) $('#to').value = to; $('#msg').placeholder = T('Say something'); $('#msg').focus(); dockOn(); }
function closeChat() { $('#say').hidden = true; $('#log').classList.remove('open'); $('#msg').blur(); dockOn(); }
$('#say').onsubmit = e => { e.preventDefault(); const m = $('#msg').value.trim(), to = $('#to').value; if (!m) return closeChat(); if (/^c\d+$/.test(to)) net.send({ t: 'club', a: 'say', id: +to.slice(1), m }); else net.send({ t: 'say', k: to === 'near' || to === 'town' ? to : 'dm', h: to, m }); $('#msg').value = ''; if (matchMedia('(pointer:fine)').matches) closeChat(); };

// ---- panels ----
let panel = '', panelArg = null, panelDock = '', panelTab = '';
const sheet = $('#sheet');
function open(id, title, body, opt = {}) { const same = panel === id && panelTab === (opt.tab || ''), top = same ? sheet.lastChild.scrollTop : 0, was = sheet.hidden; panel = id; panelArg = opt.arg; panelDock = opt.dock || id; panelTab = opt.tab || ''; sheet.className = 'plate' + (opt.wide ? ' wide' : '') + (opt.short ? ' short' : '') + (was ? ' rise' : ''); sheet.replaceChildren(...[h('header', {}, h('h2', {}, title), h('button', { onclick: closeSheet, 'aria-label': T('Close') }, icon('x'))), opt.tabs ? h('nav', { class: 'tabs', role: 'tablist' }, ...opt.tabs.map(([k, n, f]) => h('button', { role: 'tab', 'aria-selected': String(k === opt.tab), class: k === opt.tab ? 'on' : '', onclick: () => k === opt.tab || f() }, n))) : null, h('div', {}, body)].filter(Boolean)); sheet.hidden = false; document.body.classList.add('busy'); sheet.lastChild.scrollTop = top; closeChat(); dockOn(); }
function closeSheet() { panel = panelDock = panelTab = ''; sheet.hidden = true; document.body.classList.remove('busy'); dockOn(); }
const typing = () => sheet.contains(document.activeElement) && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
function refresh(id) { if (panel !== id || typing()) return; ({ shop: sh.open, book: pl.openBook, projects: pl.openProjects, games: soc.openGames, clubs: soc.openClubs, club: () => soc.openClub(panelArg), people: openPeople, now: () => openNow(), home: openHome, events: openEvents, board: openBoard, visit: () => openVisit(panelArg), run: openRun, you: openYou, market: openMarket, travel: openTravel, hist: () => openHist(panelArg), log: () => openLog(panelArg), towns: openTowns })[id]?.(); }
const DOCK = [['now', 'Explore', () => openNow(), 'compass'], ['people', 'People', () => openPeople()], ['chat', 'Chat', () => openChat()], ['home', 'Home', () => openHome()], ['you', 'You', () => openYou()]];
const explore = tab => ({ dock: 'now', tab, tabs: [['now', T('To do'), () => openNow()], ['travel', T('Places'), () => openTravel()], ['events', T('Plans'), () => openEvents()]] });
function dock() { const badge = { now: S.news.length, people: S.friends.asks.length + Object.values(S.unread || {}).reduce((a, b) => a + b, 0) + (S.clubs || []).filter(c => c.inv && !c.me).length, you: S.role ? S.staff.reports?.length : 0 }; $('#dock').replaceChildren(...DOCK.map(([id, n, f, ic]) => h('button', { 'data-id': id, onclick: () => id === 'chat' ? ($('#say').hidden ? (closeSheet(), f()) : closeChat()) : panelDock === id ? closeSheet() : f() }, icon(ic || id), T(n), badge[id] ? h('i', {}, badge[id]) : null))); dockOn(); }
function dockOn() { for (const b of $('#dock').children) b.classList.toggle('on', b.dataset.id === 'chat' ? !$('#say').hidden : b.dataset.id === panelDock); }
function tools() {
  $('#tools').replaceChildren(...[
    h('button', { class: 'round' + (cam.first ? ' on' : ''), 'aria-label': cam.first ? T('See yourself from behind') : T('See through your own eyes'), title: T('Change the view (V)'), onclick: () => setView(!cam.first) }, icon('eye')),
    h('button', { class: 'round', 'aria-label': T('Gestures'), title: T('Gestures'), onclick: openEmotes }, icon('smile')),
    h('button', { class: 'round', 'aria-label': T('Take a photo'), title: T('Take a photo'), onclick: soc.photo }, icon('camera')),
    DEMO ? null : h('button', { class: 'round' + (voice.on ? ' on' : ''), 'aria-label': voice.on ? T('Turn voice off') : T('Turn voice on'), title: T('Voice'), onclick: toggleVoice }, icon('mic'))].filter(Boolean));
}
function setView(first) { cam.first = first; store.set('first', first ? '1' : null); if (!first) cam.pitch = Math.max(-.25, cam.pitch); tools(); toast(first ? T('You see through your own eyes.') : T('You see yourself from behind.')); }
cam.first = store.get('first') === '1';
async function toggleVoice() {
  if (voice.on) { voice.stop(); net.send({ t: 'hear', on: false }); toast(T('Voice is off. Nobody hears you, and you hear nobody.')); return tools(); }
  try { await voice.start(b => net.up && net.raw(b)); net.send({ t: 'hear', on: true }); toast(S.capts ? T('Voice is on. People close to you can hear you. This town also writes captions for those who need them; nothing is kept.') : T('Voice is on. People close to you can hear you.')); } catch (e) { toast(e.name === 'NotAllowedError' ? T('The browser did not allow the microphone.') : e.message); }
  tools();
}
$('#place').onclick = () => { const hm = W.homeAt(me.x, me.z); if (hm && hm.id !== 1) hm.id === S.home ? openHome() : openVisit(hm.id); else openTravel(); };
function place() { const hm = S.in && W.homeAt(me.x, me.z), n = S.people.size; $('#place').replaceChildren(icon('pin'), h('span', {}, hm ? hm.n : S.town.name || '', h('small', {}, n > 1 ? T`${n} people here` : T('Just you for now')))); $('#place').title = T('Go somewhere'); }
const goto_ = m => { net.send({ t: 'go', ...m }); if (innerWidth < 700) closeSheet(); };
const item = (a, b, ...btn) => h('li', {}, h('span', {}, a, b ? h('small', {}, b) : null), ...btn);
const B = (t, f, c) => h('button', { class: c, onclick: f }, t);

function openTravel() { open('travel', T('Go somewhere'), [h('ul', {}, ...[[T('The green'), T('The fire, and whoever is around it'), { k: '' }], [T('The drawing wall'), T('Everyone shares one wall'), { k: 'wall' }], [T('The music table'), T('Build a loop together'), { k: 'music' }], [T('The pitch'), T('A ball and two goals'), { k: 'ball' }], [T('The lantern run'), T('One lap, against the clock'), { k: 'run' }], [T('The stall'), T('Objects people here have made'), { k: 'market' }], [T('The pond'), T('Fish, and fill your collection book'), { k: 'pond' }], ...[...W.homes.values()].filter(x => x.pub).map(x => [x.n, T('A public place'), { k: 'home', id: x.id }]), [T('The shared garden'), T('Plant something and come back for it'), { k: 'home', id: 1 }], ...(S.home ? [[T('Your home'), '', { k: 'home', id: S.home }]] : [])].map(([a, b, m]) => item(a, b, B(T('Go'), () => goto_(m))))), h('h3', {}, T('Other towns')), S.gates?.length || store.get('homeTown') ? h('ul', {}, store.get('homeTown') ? item(T('Home'), new URL(store.get('homeTown')).host, B(T('Go back'), () => location.href = store.get('homeTown'))) : null, ...(S.gates || []).map(g => item(g.n, g.up ? T`${plural(g.here, 'person', 'people')} there now` : T('Not answering'), B(T('Travel'), () => travel(g.url))))) : h('p', { class: 'dim' }, DEMO ? T('Gates open once the town runs on a real address. Each town has its own host, and you are the same person in all of them.') : T('The host can open gates to other towns. You are the same person on both sides.')), DEMO ? null : h('p', {}, B(T('Find more towns'), () => { S.towns = null; net.send({ t: 'towns' }); openTowns(); }))], explore('travel')); }

// Gates. Only our home town signs passes, because only it holds our real key.
function travel(url) {
  const home = store.get('homeTown');
  if (home && home !== location.origin + '/') { location.href = home + '#travel=' + encodeURIComponent(url); return; }
  let known = [[], []]; try { known = JSON.parse(store.get('people')) || known; } catch { /* none */ }
  const p = passTo(url, known[0], known[1]), n = p.count;
  ask(n ? T`Travel to ${new URL(url).host}? You arrive as yourself, with your name, your look, ${plural(n, 'object')} you own, and your friend and block lists. Your key stays here.` : T`Travel to ${new URL(url).host}? You arrive as yourself, with your name, your look, and your friend and block lists. Your key stays here.`, T('Travel'), () => location.href = p.link);
}

// ---- the market: things people made, for candles people earned ----
const mthumb = new Map();
function making(m) { try { return JSON.parse(m.doc).p.map((p, i) => [i, ...p]); } catch { return []; } }
function thumbsFor(list) { const need = list.filter(m => !mthumb.has(m.id)); if (need.length) shoot(need.map(m => making(m))).forEach((u, i) => mthumb.set(need[i].id, u)); return list.map(m => mthumb.get(m.id)); }
function openMarket() {
  const L = S.market || [], O = S.own || [], tl = thumbsFor(L), to = thumbsFor(O), pic = u => h('img', { src: u, alt: '', class: 'pic' }), cost = m => m.price ? plural(m.price, 'candle') : T('Free');
  open('market', T('The stall'), [h('p', {}, h('b', {}, T`You have ${plural(S.coins || 0, 'candle')}.`)), h('p', { class: 'dim' }, T('You earn candles by taking part: watering, answering, running, turning up. They cannot be bought or cashed out.')),
    h('h3', {}, T('For sale')), L.length ? h('ul', {}, ...L.map((m, i) => { const mine = m.by === S.h, own = O.some(o => o.id === m.id); return h('li', {}, pic(tl[i]), h('span', {}, m.n, h('small', {}, T`by ${m.mn}, ${cost(m)}${m.sold ? T`, ${m.sold} sold` : ''}`)), mine ? h('small', {}, T('Yours')) : own ? h('small', {}, T('You have it')) : B(m.price ? T('Buy') : T('Take'), () => { if (m.price > S.coins) return toast(T`That costs ${plural(m.price, 'candle')}.`); net.send({ t: 'trade', a: 'buy', id: m.id }); })); })) : h('p', { class: 'dim' }, T('Nothing yet. Build something at home, choose Change, then “Make an object”, and it can be the first.')),
    O.length ? [h('h3', {}, T('What you own')), h('p', { class: 'dim' }, T('Place these from the Mine tab while building. They come with you through gates.')), h('ul', {}, ...O.map((m, i) => h('li', {}, pic(to[i]), h('span', {}, m.n, h('small', {}, m.by === S.h ? T`Made by you, ${m.price < 0 ? T('not for sale') : cost(m)}` : T`by ${m.mn}`)), m.by === S.h ? B(T('Price'), () => priceBox(m)) : null, B(T('Let go'), () => ask(T`Let go of ${m.n}? Copies already placed stay where they are.`, T('Let go'), () => net.send({ t: 'trade', a: 'let', id: m.id })), 'quiet'))))] : null]);
}
function form(title, fields, yes, fn) { const d = h('div', { class: 'dialog plate' }, h('p', {}, title), ...fields, h('div', { class: 'row', style: 'margin-top:14px' }, B(yes, () => { if (fn() !== false) d.remove(); }), B(T('Cancel'), () => d.remove(), 'quiet'))); document.body.append(d); d.querySelector('input')?.focus(); }
const priceIn = v => h('input', { id: 'pr', type: 'number', min: 0, max: 999, value: v, placeholder: T('Leave empty to keep it to yourself') });
function priceBox(m) { const p = priceIn(m.price < 0 ? '' : m.price); form(T`Candles for ${m.n}? Zero means free. Empty takes it off the stall.`, [p], T('Set price'), () => { net.send({ t: 'trade', a: 'price', id: m.id, v: p.value === '' ? -1 : +p.value | 0 }); }); }

// ---- the list of towns: no owner, just towns telling each other ----
function openTowns() {
  const L = S.towns; open('towns', T('More towns'), [h('p', { class: 'dim' }, T('Each is run by someone else, with its own rules. You are the same person in all of them.')),
    !L ? h('p', {}, T('Asking around…')) : L.length ? h('ul', {}, ...L.map(t => item(t.n, T`${t.about ? t.about + '. ' : ''}${plural(t.here, 'person', 'people')} there now. ${new URL(t.url).host}`, B(T('Travel'), () => travel(t.url)), S.role === 'host' ? B(T('Hide'), () => { net.send({ t: 'host', a: 'hide', m: t.url, on: true }); net.send({ t: 'towns' }); }, 'quiet') : null))) : h('p', {}, T('This town does not know any others yet.') + ' ' + (S.role === 'host' ? T('Under You, you can list this town and introduce it to another.') : T('The host can introduce it to some.')))]);
}

// ---- computers ----
const csays = new Map(); let exported = null;
const getExport = (k, f) => { exported = f; net.send({ t: 'export', k }); };
function compSpot(id, r) { const hm = W.homes.get(id), d = W.data.get(id), p0 = d?.p.find(p => p[0] === r), p = p0 && changed(d, p0); if (!hm || !p) return null; const [x, z] = W.toWorld(hm, p[2] / 2, p[4] / 2); return [x, p[3] / 4, z]; }
let ed = null; // the open editor
const DO = [['on("use", f)', 'someone pressed it. f gets who'], ['on("near", f)  on("leave", f)', 'someone came close, or left'], ['on("say", f)', 'someone nearby said !words. f gets who, words'], ['on("message", f)  send(text)', 'talk to other computers in this home'], ['show(text)  write(line, text)  clear()  color("mint")', 'the screen: 8 lines of 22 letters'], ['say(text)', 'speak out loud'], ['play("bells", 5)', 'drums, bass, keys or bells, notes 1 to 8'], ['every(2, f)  after(5, f)  cancel(id)', 'timers, in seconds'], ['save("name", value)  load("name", default)', 'remember things'], ['thing("door")', 'a piece you named. Then :hide() :show() :move(x, up, z) :turn(1) :paint(1 to 24) :reset()'], ['charge(who, 3, "a drink", f)', 'ask for candles. f gets who, paid'], ['pay(who, 5)  till()', 'pay from this computer’s till'], ['people()  who.name  owner  clock()  date()  time()', 'who and when']];
function openProg(id, r) {
  const d = W.data.get(id), was = ed?.key === id + '.' + r && ed.dirty ? ed.src.value : null;
  const src = h('textarea', { id: 'src', class: 'code', spellcheck: false, autocapitalize: 'off', autocomplete: 'off', rows: 14, maxLength: 8000, 'aria-label': T('Program'), oninput: () => { ed.dirty = true; count(); }, onkeydown: e => { if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); src.setRangeText('  ', src.selectionStart, src.selectionEnd, 'end'); ed.dirty = true; } if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run_(); } } });
  const name = h('input', { id: 'pname', maxLength: 24, value: d?.prog[r] || '', placeholder: T('What is it called?') }), out = h('pre', { class: 'code out', 'aria-live': 'polite' }), st = h('p', { class: 'dim' }, T('Reading…')), till = h('span', {}), num = h('span', { class: 'dim' });
  const count = () => { const l = src.value.slice(0, src.selectionStart).split('\n').length; num.textContent = T`Line ${l}. ${src.value.length} of 8000`; }; src.onclick = src.onkeyup = count;
  const run_ = () => { ed.dirty = false; ed.ran = true; net.send({ t: 'comp', a: 'put', id, r, n: name.value || T('Computer'), m: src.value }); setTimeout(() => net.send({ t: 'comp', a: 'get', id, r }), 1300); };
  const pick = h('select', { 'aria-label': T('Examples'), onchange: () => { const e = EXAMPLES[pick.value]; if (!e) return; const put = () => { src.value = e.src; name.value = e.n; ed.dirty = true; count(); st.textContent = T`${T(e.about)}. Press Run to start it.`; }; src.value.trim() && ed.dirty ? ask(T('Replace what you have written?'), T('Replace it'), put) : put(); pick.value = ''; } }, h('option', { value: '' }, T('Start from an example')), ...EXAMPLES.map((e, i) => h('option', { value: i }, T(e.n) + ': ' + T(e.about))));
  ed = { key: id + '.' + r, count, src, name, out, st, till, id, r, dirty: was !== null, first: true };
  open('prog', T('Computer'), [name, h('p', {}, pick), src, h('div', { class: 'row', style: 'margin-top:8px' }, B(T('Run'), run_, 'on'), B(T('Stop'), () => net.send({ t: 'comp', a: 'power', id, r, on: false }), 'quiet'), num), st, out, till,
    h('details', {}, h('summary', {}, T('What it can do')), h('p', { class: 'dim' }, T('The language is Lua. Programs run while someone is around, and stop by themselves if they get stuck.')), h('dl', {}, ...DO.flatMap(([a, b]) => [h('dt', {}, h('code', {}, a)), h('dd', {}, T(b))])))], { wide: true, arg: id + '.' + r });
  sheet.classList.add('tall'); if (was !== null) src.value = was; count(); net.send({ t: 'comp', a: 'get', id, r });
}
function progCame(m) {
  if (!ed?.src.isConnected) return; if (!ed.dirty && ed.src !== document.activeElement || ed.first && !ed.dirty) { ed.src.value = m.src; if (m.name) ed.name.value = m.name; } ed.count(); ed.first = false;
  ed.st.textContent = m.off ? T('The host has switched computers off in this town.') : m.err ? m.err : m.on && m.src ? T('Running.') : m.src ? T('Stopped.') : T('Empty. Pick an example or write something, then press Run.'); ed.st.className = m.err ? 'bad' : 'dim';
  ed.out.textContent = m.log.join('\n'); ed.out.hidden = !m.log.length; ed.out.scrollTop = 1e6; const ln = m.err?.match(/^line (\d+)/); if (ln && ed.ran) { ed.ran = false; const ls = ed.src.value.split('\n'), a = ls.slice(0, ln[1] - 1).join('\n').length + (ln[1] > 1 ? 1 : 0); ed.src.focus(); ed.src.setSelectionRange(a, a + (ls[ln[1] - 1] || '').length); }
  ed.till.replaceChildren(...(m.till && (ed.id === S.home || S.clubs?.some(c => c.house === ed.id && c.me >= 2)) ? [h('p', {}, T`The till holds ${plural(m.till, 'candle')}. `, B(T('Take them'), () => net.send({ t: 'comp', a: 'till', id: ed.id, r: ed.r })))] : []));
}

// ---- who changed what ----
function openHist(id) {
  const x = S.hist?.id === id ? S.hist : null; if (!x) net.send({ t: 'hist', id });
  const say = v => [v.add && T`${v.add} added`, v.del && T`${v.del} removed`, v.set && T`${v.set} changed`, v.prog && T`${v.prog} reprogrammed`].filter(Boolean).join(', ');
  open('hist', T('Recent changes'), [h('p', { class: 'dim' }, T('Taking someone’s changes back leaves everyone else’s alone.')), !x ? h('p', {}, T('Looking…')) : x.l.length ? h('ul', {}, ...x.l.map(v => item(v.n + (v.h === S.h ? ' ' + T('(you)') : ''), `${say(v)}, ${ago(v.to, now())}`, B(T('Take back'), () => ask(T`Take back what ${v.h === S.h ? T('you') : v.n} did then (${say(v)})?`, T('Take it back'), () => net.send({ t: 'hist', a: 'undo', id, h: v.h, w: v.from, v: v.to })), 'quiet')))) : h('p', {}, T('Nothing has changed lately.'))], { arg: id });
}
function openLog(H) {
  const x = S.log && S.log.h === (H || '') ? S.log : null; if (!x) { S.log = null; net.send({ t: 'log', h: H || '' }); }
  open('log', H ? T('What they did') : T('Town log'), [h('p', { class: 'dim' }, T('What people did to shared things. It never holds what they said or where they went.')), !x ? h('p', {}, T('Looking…')) : x.l.length ? h('ul', {}, ...x.l.map(a => item(a.n + ' ' + actText(a.k) + (a.w ? ' ' + a.w : ''), (a.c > 1 ? T`${a.c} times` + ', ' : '') + ago(a.t, now()), H ? null : B(T('Person'), () => openPerson(a.h), 'quiet')))) : h('p', {}, T('Nothing yet.'))], { arg: H });
}

// The answer to "I logged in and there was nothing to do".
function openNow(fresh) {
  const L = [], t = now(), near = others(), add = (a, b, ...x) => L.push(item(a, b, ...x)), on_ = S.friends.f.filter(f => f.on);
  if (S.news.length) { const N = S.news.splice(0); for (const n of N.slice(-12).reverse()) add(n.k === 'dm' ? T`${n.w} wrote to you: ${n.m}` : newsText(n), ago(n.at, t), n.k === 'dm' ? B(T('Reply'), () => { closeSheet(); openChat(n.h); }) : n.k === 'friend' ? B(T('See'), () => openPeople()) : null); dock(); }
  const top = L.length ? [h('h3', {}, T('Since you were last here')), h('ul', {}, ...L.splice(0))] : [];
  for (const e of S.events.filter(e => e.when - t < 86400).slice(0, 2)) add(e.title, e.when < t ? T('Happening now') : when(e.when), B(T('Go'), () => goto_(e.home ? { k: 'home', id: e.home } : { k: '' })));
  for (const f of on_.slice(0, 3)) add(T`${f.n} is here`, T('Your friend'), B(T('Join them'), () => goto_({ k: 'friend', h: f.h })));
  if (near.length > on_.length) { const g = near.filter(p => Math.hypot(p.tx, p.tz) < 45).length; add(g ? T`${plural(g, 'person is', 'people are')} on the green` : T`${plural(near.length, 'person is', 'people are')} around town`, T('Say hello'), B(T('Go'), () => goto_({ k: '' }))); }
  if (S.home && keyLoose()) add(T('Save your key'), T('It is the only way back in if this browser clears its data'), B(T('Save'), saveKey));
  if (!S.home) add(T('Take a free home'), T('It comes furnished, and it stays yours'), B(T('Choose'), openHome));
  if (!S.board.mine) add(T(S.board.q) || T('Today’s question'), S.board.n ? T`${plural(S.board.n, 'answer')} so far. Yours unlocks them.` : T('Be the first to answer'), B(T('Answer'), openBoard));
  if (S.thirsty.length) add(S.thirsty[0] === 1 ? T('The shared garden is thirsty') : T`${W.homes.get(S.thirsty[0])?.n || T('A home')} has a thirsty plant`, T('Watering makes it bloom sooner'), B(T('Go'), () => goto_({ k: 'home', id: S.thirsty[0] })));
  if (S.runs.best) add(T`Beat ${S.runs.best.n}’s lantern run`, T`${(S.runs.best.ms / 1000).toFixed(1)} seconds. You race their ghost.`, B(T('Go'), () => goto_({ k: 'run' }))); else add(T('Set the first lantern run'), T('Whoever comes next races your ghost'), B(T('Go'), () => goto_({ k: 'run' })));
  if (S.market?.length) add(T('Look at the stall'), T`${plural(S.market.length, 'object')} made by people here. You have ${plural(S.coins, 'candle')}.`, B(T('Look'), openMarket));
  const nl = pl.nowLine(); if (nl) add(nl[0], nl[1], B(T('Look'), nl[2]));
  add(T('Go fishing'), T`${Object.keys(S.fish || {}).length} of 18 kinds in your book`, B(T('Go'), () => goto_({ k: 'pond' })));
  if (others().length || !S.home) add(T('Play a game together'), soc.game?.ph === 'lobby' ? T('One is about to start') : T('Tag, hide and seek, or draw and guess'), B(T('Look'), soc.openGames));
  add(T('Add to the music table'), S.music?.on ? T('It is playing now') : T('It is quiet at the moment'), B(T('Go'), () => goto_({ k: 'music' })));
  add(T('Leave a drawing on the wall'), T('Someone will see it, even if you miss each other'), B(T('Go'), () => goto_({ k: 'wall' })));
  open('now', T('Right now'), [...top, top.length ? h('h3', {}, T('Things to do')) : null, h('ul', {}, ...L.slice(0, 7)), !near.length && !DEMO ? [h('h3', {}, T('It is quiet')), h('p', { class: 'dim' }, T('Towns come alive when people pick a time. Send the link, or plan an evening.')), h('div', { class: 'row' }, B(T('Copy the link'), () => copy(link())), B(T('Plan something'), () => openEvents()))] : null, h('h3', {}, T('Yours and the town’s')), h('div', { class: 'row wrap' }, B(T('Shop'), sh.open), B(T('Collection book'), pl.openBook, 'quiet'), B(T('Built by the town'), pl.openProjects, 'quiet'), B(T('Games'), soc.openGames, 'quiet'))], explore('now'));
}
const link = id => location.origin + location.pathname + (id || (S.role && S.staff.invite) ? '#' : '') + new URLSearchParams({ ...(id ? { visit: id } : {}), ...(S.role && S.staff.invite ? { invite: S.staff.invite } : {}) });

function openPeople() {
  const F = S.friends, fr = new Set(F.f.map(f => f.h)), here = others().sort((a, b) => a.n.localeCompare(b.n));
  open('people', T('People'), [
    F.asks.length ? [h('h3', {}, T('Would like to be friends')), h('ul', {}, ...F.asks.map(f => item(f.n, null, B(T('Accept'), () => net.send({ t: 'friend', a: 'ask', h: f.h })), B(T('No'), () => net.send({ t: 'friend', a: 'no', h: f.h }), 'quiet'))))] : null,
    h('h3', {}, T('Here now')), here.length ? h('ul', {}, ...here.map(p => item(S4(p), p.r === 'host' ? T('Host') : p.r ? T('Helper') : fr.has(p.h) ? T('Friend') : null, B(T('More'), () => openPerson(p.h))))) : h('p', { class: 'dim' }, T('Only you at the moment.')),
    h('h3', {}, T('Friends')), F.f.length ? h('ul', {}, ...F.f.map(f => item(f.n, f.on ? T('Here now') : T`Last here ${ago(f.seen, now())}`, f.on ? B(T('Join'), () => goto_({ k: 'friend', h: f.h })) : null, B(T('More'), () => openPerson(f.h), 'quiet')))) : h('p', { class: 'dim' }, T('Tap someone, then “Be friends”. Friends can find each other, write privately and build together.')),
    soc.clubsPart(),
    F.blocked.length ? [h('h3', {}, T('Blocked')), h('ul', {}, ...F.blocked.map(f => item(f.n, null, B(T('Unblock'), () => net.send({ t: 'block', h: f.h, on: false }), 'quiet'))))] : null,
    DEMO ? null : h('p', {}, B(T('Copy a link to invite people'), () => copy(link())))]);
}
function openPerson(H) {
  const p = [...S.people.values()].find(p => p.h === H), f = S.friends.f.find(f => f.h === H), n = p?.n || f?.n || T('Someone'), hm = p?.home || f?.home, mine = W.data.get(S.home);
  open('person', p ? S4(p) : n, [h('div', { class: 'seg', style: 'flex-direction:column' },
    f ? B(T('Write privately'), () => { closeSheet(); openChat(H); }) : B(T('Be friends'), () => net.send({ t: 'friend', a: 'ask', h: H })),
    f && p ? B(T('Go to them'), () => goto_({ k: 'friend', h: H })) : null, hm && W.homes.has(hm) ? B(T('Visit their home'), () => goto_({ k: 'home', id: hm })) : null,
    f && S.home ? B(mine?.b.some(b => b.h === H) ? T('Stop them building at your place') : T('Let them build at your place'), () => { net.send({ t: 'home', a: 'builder', h: H, on: !mine?.b.some(b => b.h === H) }); toast(T('Done.')); }) : null,
    f && S.coins ? B(T('Give them candles'), () => { const n = h('input', { id: 'gv', type: 'number', min: 1, max: S.coins, value: Math.min(5, S.coins) }); form(T`How many? You have ${S.coins}.`, [n], T('Give'), () => { net.send({ t: 'trade', a: 'give', h: H, v: +n.value | 0 }); }); }) : null,
    ...(f ? soc.inviteTo(H) : []),
    p?.mdl && sk.can() ? B(sk.isPlain(H) ? T('Show their own model') : T('Show their built-in look instead'), () => { sk.setPlain(H, !sk.isPlain(H)); openPerson(H); }) : null,
    f ? B(T('End the friendship'), () => ask(T`End your friendship with ${n}?`, T('End it'), () => { net.send({ t: 'friend', a: 'drop', h: H }); closeSheet(); })) : null),
    h('h3', {}, T('If something is wrong')), h('p', { class: 'dim' }, T('Blocking works both ways and takes effect at once: you vanish from each other completely.')),
    h('div', { class: 'row' }, B(T('Block'), () => { net.send({ t: 'block', h: H, on: true }); closeSheet(); toast(T`You and ${n} can no longer see or hear each other.`); }, 'bad'), B(T('Report to the host'), () => reportBox(H, n), 'quiet')),
    S.role && H !== S.h ? [h('h3', {}, T('Host')), h('div', { class: 'seg' }, B(T('Mute 1 hour'), () => net.send({ t: 'host', a: 'mute', h: H, v: 60 })), B(T('Unmute'), () => net.send({ t: 'host', a: 'mute', h: H, v: 0 })), B(T('Send out'), () => net.send({ t: 'host', a: 'kick', h: H })), B(T('What they did'), () => openLog(H)), p?.mdl ? B(T('Remove their model'), () => ask(T`Take ${n}’s model out of this town? Nobody can wear that file here again.`, T('Remove'), () => net.send({ t: 'host', a: 'unmodel', h: H }))) : null, B(T('Undo their building'), () => ask(T`Take back everything ${n} built, changed or removed in other people’s homes?`, T('Take it back'), () => net.send({ t: 'host', a: 'undo', h: H }))), B(T('Clear their marks'), () => ask(T`Remove everything ${n} drew and wrote?`, T('Remove it'), () => net.send({ t: 'host', a: 'clean', h: H }))), B(T('Ban'), () => ask(T`Ban ${n}? Their home is packed away and what they drew and wrote is removed.`, T('Ban'), () => { net.send({ t: 'host', a: 'ban', h: H }); closeSheet(); })), S.role === 'host' ? B(p?.r === 'helper' ? T('Remove as helper') : T('Make a helper'), () => net.send({ t: 'host', a: 'role', h: H, on: p?.r !== 'helper' })) : null)] : null], { arg: H });
}
function reportBox(H, n) { const i = h('textarea', { rows: 3, maxLength: 300, id: 'why' }); open('report', T`Report ${n}`, [h('label', { htmlFor: 'why' }, T('What happened?')), i, h('p', { class: 'dim' }, T('The host also gets the last few messages said near you.')), B(T('Send report'), () => { net.send({ t: 'report', h: H, m: i.value }); closeSheet(); })]); }

const HOUSES = [['Cottage', 'Fireplace, sofa, red roof'], ['Workshop', 'Desk with a computer, books, green roof'], ['Studio', 'Your own music box, a table for friends'], ['Log cabin', 'A porch, a fire and tall pines'], ['Castle', 'Turrets, flags and a roof to walk on'], ['Windmill', 'Three floors and big sails'], ['Café', 'Counter, awnings and tables outside'], ['Greenhouse', 'Glass all round, nine planters and a pond'], ['Observatory', 'A dome, and a telescope on the roof'], ['Library', 'Two floors of books'], ['Glass villa', 'A terrace upstairs, a pond below'], ['Treehouse', 'Up the stairs, among the branches']];
// Every building with its picture. The town sends the pieces once; the drawing is done here.
let houseShots = null, houseAsked = null;
function housePicker(pick) {
  const bare = document.createElement('canvas'), x = bare.getContext('2d'); bare.width = bare.height = 168; x.fillStyle = '#c9d5f3'; x.fillRect(0, 0, 168, 168); x.fillStyle = '#6f9a63'; x.beginPath(); x.moveTo(84, 62); x.lineTo(156, 100); x.lineTo(84, 138); x.lineTo(12, 100); x.fill(); x.fillStyle = '#8a5a3c'; for (const [a, b] of [[84, 62], [156, 100], [84, 138], [12, 100]]) x.fillRect(a - 2, b - 16, 4, 18);
  const box = h('div', { class: 'houses' }, h('button', { onclick: () => pick(-1) }, h('img', { alt: '', src: bare.toDataURL() }), h('b', {}, T('Empty lot')), h('small', {}, T('Bare ground. Build it all yourself.'))), ...HOUSES.map(([a, b], i) => h('button', { onclick: () => pick(i) }, h('img', { alt: '', src: houseShots?.[i] }), h('b', {}, T(a)), h('small', {}, T(b)))));
  if (!houseShots) { houseAsked = () => box.querySelectorAll('img').forEach((e, i) => { if (i) e.src = houseShots[i - 1]; }); net.send({ t: 'styles' }); }
  return box;
}
function openRebuild(id) {
  open('rebuild', T('Another building'), [h('p', {}, T('This replaces the whole home, inside and garden too. Save a copy first if you want to keep what is there.')), id === S.home && !DEMO ? h('p', {}, B(T('Save a copy'), () => getExport('file', m => save('my-duskgreen-home.json', homeFile(m), 'application/json')), 'quiet')) : null,
    housePicker(i => ask(i < 0 ? T('Clear everything here, down to bare ground?') : T`Replace everything here with this one: ${T(HOUSES[i][0])}?`, i < 0 ? T('Clear it') : T('Replace'), () => { net.send({ t: 'home', a: 'style', id, v: i }); closeSheet(); }))], { wide: true });
}
function openHome() {
  if (!S.home) {
    return open('home', T('Take a home'), [h('p', {}, T('Pick one to start from. You can change every wall later. Homes are free, one each, and nobody can sell you a better spot.')), housePicker(i => net.send({ t: 'claim', v: i }))], { wide: true });
  }
  const hm = W.homes.get(S.home), d = W.data.get(S.home); if (!hm) return;
  const at = lot()?.id === S.home, nm = h('input', { value: hm.n, maxLength: 40, id: 'hname', onchange: e => net.send({ t: 'home', a: 'name', n: e.target.value }) });
  open('home', hm.n, [h('div', { class: 'row wrap' }, B(T('Build'), buildHome), at ? null : B(T('Go home'), () => goto_({ k: 'home', id: S.home }), 'quiet'), DEMO ? null : B(T('Copy link to it'), () => copy(link(S.home)), 'quiet')),
    h('label', { htmlFor: 'hname' }, T('Name on the gate')), nm, h('label', {}, T('Who can come in')), h('div', { class: 'seg' }, ...[T('Everyone'), T('Friends'), T('Only me')].map((n, i) => B(n, () => net.send({ t: 'home', a: 'access', v: i }), hm.a === i ? 'on' : ''))),
    h('h3', {}, T('Guestbook')), book(d, S.home, true),
    comps(d, S.home), h('h3', {}, T('The building')), h('div', { class: 'row wrap' }, B(T('Another building'), () => openRebuild(S.home), 'quiet'), B(T('Recent changes'), () => { S.hist = null; openHist(S.home); }, 'quiet')),
    d?.b.length ? [h('h3', {}, T('Building with you')), h('ul', {}, ...d.b.map(b => item(b.n, null, B(T('Stop'), () => net.send({ t: 'home', a: 'builder', h: b.h, on: false }), 'quiet'))))] : null,
    h('h3', {}, T('Your home as a file')), h('p', { class: 'dim' }, T('It belongs to you. Keep a copy, or bring it to another town.')),
    h('div', { class: 'row' }, DEMO ? B(T('Copy it'), () => getExport('copy', m => copy(homeFile(m), T('Your home is on the clipboard.')))) : B(T('Save a copy'), () => getExport('file', m => save('my-duskgreen-home.json', homeFile(m), 'application/json'))), B(T('Load one'), loadHome, 'quiet')), DEMO ? null : [h('p', { class: 'dim' }, T('Or as a 3D model that Blender, Godot and most other tools open.')), B(T('Save as GLB'), async () => save('duskgreen-home.glb', await glb(W.data.get(S.home).p), 'model/gltf-binary'), 'quiet')]]);
  if (!d) load(S.home);
}
// Build from anywhere: walk home first if need be.
const lot = () => { const in_ = W.homeAt(me.x, me.z), own = W.homes.get(S.home); if (in_ || !own) return in_ || W.homeAt(me.x, me.z, 6); const [a, b] = W.local(own, me.x, me.z); return Math.abs(a) <= 16 && Math.abs(b) <= 16 ? own : W.homeAt(me.x, me.z, 6); }; // at your own gate counts as being there
function buildHome() { if (lot()?.id === S.home) return startBuild(); goto_({ k: 'home', id: S.home }); closeSheet(); if (!W.data.get(S.home)) load(S.home); let n = 0; const t = setInterval(() => { if (lot()?.id === S.home && W.data.get(S.home)) { clearInterval(t); startBuild(); } else if (++n > 130 || S.home == null) clearInterval(t); }, 150); }
const homeFile = m => JSON.stringify({ duskgreen: 1, name: m.name, pieces: (m.p || []).map(p => p.slice(1)), programs: m.pr });
function comps(d, id) { const l = (d?.p || []).filter(p => p[1] === COMPUTER); return l.length ? [h('h3', {}, T('Computers')), h('ul', {}, ...l.map(p => item(d.prog[p[0]] || T('Not programmed yet'), d.scr[p[0]] ? T('Running') : d.prog[p[0]] ? T('Resting') : null, B(T('Open'), () => openProg(id, p[0])))))] : null; }
function loadHome() { const f = h('input', { type: 'file', accept: '.json,application/json', onchange: async () => { try { const j = JSON.parse(await f.files[0].text()); if (!Array.isArray(j.pieces) || !j.pieces.every(p => Array.isArray(p) && p.length === 6 && p.every(Number.isInteger))) throw 0; ask(T`Replace your home with this one (${plural(j.pieces.length, 'piece')})?`, T('Replace'), () => net.send({ t: 'import', ps: j.pieces.map(p => [0, ...p]), pr: Array.isArray(j.programs) ? j.programs : [] })); } catch { toast(T('That is not a saved Duskgreen home.')); } } }); f.click(); }
function book(d, id, own) { const b = d?.book || []; return b.length ? h('ul', {}, ...b.map((e, i) => item(e.m, e.n + ', ' + ago(e.at, now()) + (e.fl >= 0 ? ', ' + T`with a ${seed(e.fl)}` : ''), own ? B(T('Remove'), () => net.send({ t: 'home', a: 'unbook', v: i }), 'quiet') : null)).reverse()) : h('p', { class: 'dim' }, own ? T('Nobody has written yet. A link to your home is the best way to change that.') : T('Nobody has written here yet.')); }
function openVisit(id) {
  const hm = W.homes.get(id), d = W.data.get(id); if (!hm) return closeSheet(); if (clubHome(hm)) return soc.openClub(hm.club); let fl = -1;
  const i = h('textarea', { rows: 2, maxLength: 240, id: 'gb', placeholder: T('I liked your…') }), have = S.blooms.map((n, k) => [n, k]).filter(([n]) => n);
  const seg = h('div', { class: 'seg' }, ...have.map(([n, k]) => B(T(SEEDS[k][0]) + ` (${n})`, e => { fl = fl === k ? -1 : k; for (const b of seg.children) b.classList.toggle('on', b === e.target && fl === k); })));
  const here = W.homeAt(me.x, me.z)?.id === id, nm = h('input', { id: 'pn', maxLength: 40, value: hm.n, onchange: e => net.send({ t: 'home', a: 'name', id, n: e.target.value }) });
  const keep = hm.pub && S.role ? [h('h3', {}, T('Looking after it')), h('div', { class: 'row', style: 'flex-wrap:wrap' }, here ? B(T('Build'), startBuild) : B(T('Go there'), () => goto_({ k: 'home', id })), B(T('Another building'), () => openRebuild(id), 'quiet'), B(T('Recent changes'), () => { S.hist = null; openHist(id); }, 'quiet')), h('label', { htmlFor: 'pn' }, T('Name')), nm, comps(d, id), S.role === 'host' ? h('p', {}, B(T('Remove this building'), () => ask(T`Remove ${hm.n} for good, with everything in it?`, T('Remove'), () => { net.send({ t: 'host', a: 'unpublic', id }); closeSheet(); }), 'quiet')) : null] : null;
  open('visit', hm.n, [keep, h('p', { class: 'dim' }, hm.pub ? T('A public place. Everyone is welcome, and the host looks after it.') : hm.club ? T`The house of ${hm.on}.` : hm.on ? T`${hm.on}’s home.` + ' ' + (hm.in ? T('They are here now.') : T`Last here ${ago(hm.seen, now())}.`) : T('An example to look around in.')), h('label', { htmlFor: 'gb' }, T('Leave a note for them')), i, have.length ? [h('label', {}, T('Leave a flower with it')), seg] : null, h('p', {}, B(T('Sign the guestbook'), () => { if (!i.value.trim()) return i.focus(); net.send({ t: 'book', id, m: i.value, v: fl }); i.value = ''; i.blur(); toast(T('Signed. They will see it when they are next here.')); })), h('h3', {}, T('Guestbook')), book(d, id)], { arg: id });
}

function openEvents(club) {
  if (typeof club !== 'number') club = 0;
  const t = new Date(Date.now() + 864e5); t.setHours(20, 0, 0, 0); const loc = new Date(t - t.getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
  const ti = h('input', { id: 'evt', maxLength: 80, placeholder: T('Music table evening') }), wh = h('input', { id: 'evw', type: 'datetime-local', value: loc }), at = h('select', { id: 'eva' }, h('option', { value: '' }, T('On the green')), S.home ? h('option', { value: '1' }, T('At my place')) : null, ...[...W.homes.values()].filter(x => x.pub).map(x => h('option', { value: 'p' + x.id }, x.n)), ...(S.clubs || []).filter(c => c.me).map(c => h('option', { value: 'c' + c.id }, T`Only ${c.n}`))); if (club) at.value = 'c' + club;
  open('events', T('Plans'), [h('p', { class: 'dim' }, T('A place feels alive when people turn up together. Pick a time; a bell rings for everyone here when it starts.')),
    S.events.length ? h('ul', {}, ...S.events.map(e => item(e.title, T`${e.club ? (S.clubs?.find(c => c.id === e.club)?.n || '') + ', ' : ''}${e.when < now() ? T('Happening now') : when(e.when)}, ${e.home ? W.homes.get(e.home)?.n || T('a home') : T('on the green')}. ${plural(e.going, 'person', 'people')} going.`, B(e.me ? T('Going') : T('I’ll come'), () => net.send({ t: 'event', a: 'going', id: e.id, on: !e.me }), e.me ? 'on' : ''), DEMO ? null : B(T('To calendar'), () => ics(e), 'quiet'), e.by === S.h || S.role ? B(T('Cancel'), () => ask(T`Call off “${e.title}”?`, T('Call it off'), () => net.send({ t: 'event', a: 'del', id: e.id })), 'quiet') : null))) : h('p', {}, T('Nothing planned yet.')),
    h('h3', {}, T('Plan something')), h('label', { htmlFor: 'evt' }, T('What')), ti, h('label', { htmlFor: 'evw' }, T('When')), wh, h('label', { htmlFor: 'eva' }, T('Where')), at,
    h('p', {}, B(T('Add the plan'), () => { const s = new Date(wh.value).getTime() / 1000; if (!ti.value.trim()) return ti.focus(); net.send({ t: 'event', a: 'add', m: ti.value, w: Math.round(s) || 0, on: at.value === '1', c: at.value[0] === 'c' ? +at.value.slice(1) : 0, id: at.value[0] === 'p' ? +at.value.slice(1) : 0 }); ti.value = ''; document.activeElement.blur(); }))], club ? {} : explore('events'));
}
function ics(e) { const f = t => new Date(t * 1000).toISOString().replace(/[-:]|\.\d+/g, ''), x = s => s.replace(/[\\;,]/g, c => '\\' + c); save('duskgreen-plan.ics', ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Duskgreen//EN', 'BEGIN:VEVENT', `UID:${e.id}-${e.when}@${location.host}`, `DTSTAMP:${f(Date.now() / 1000)}`, `DTSTART:${f(e.when)}`, `DTEND:${f(e.when + 5400)}`, `SUMMARY:${x(e.title)}`, `DESCRIPTION:${x(link(e.home))}`, 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n'), 'text/calendar'); }

function openBoard() {
  const b = S.board, i = h('textarea', { rows: 2, maxLength: 200, id: 'ans', value: b.mine || '' });
  open('board', T(b.q) || T('Today’s question'), [h('label', { htmlFor: 'ans' }, b.mine ? T('Your answer') : T('Answer to see what everyone else said')), i, h('p', {}, B(b.mine ? T('Change it') : T('Pin it up'), () => { if (!i.value.trim()) return i.focus(); net.send({ t: 'answer', m: i.value }); i.blur(); })), b.answers ? [h('h3', {}, T('Today')), h('ul', {}, ...b.answers.map(a => item(a.m, a.n)))] : h('p', { class: 'dim' }, T`${plural(b.n || 0, 'answer')} so far.`), b.ya?.length ? [h('h3', {}, T`Last time: ${T(b.yq)}`), h('ul', {}, ...b.ya.map(a => item(a.m, a.n)))] : null]);
}
function openRun() { const r = S.runs; open('run', T('Lantern run'), [h('p', {}, T('One lap of the green, lantern to lantern. You race the ghost of the best run so far.')), h('p', {}, B(T('Start'), () => { net.send({ t: 'run' }); })), r.best ? h('p', {}, T`Best ever: ${r.best.n}, ${(r.best.ms / 1000).toFixed(1)} s`) : null, h('h3', {}, T('Today')), r.today.length ? h('ul', {}, ...r.today.map((x, i) => item(`${i + 1}. ${x.n}`, null, h('b', {}, (x.ms / 1000).toFixed(1) + ' s')))) : h('p', { class: 'dim' }, T('Nobody has run today.'))]); }

// drawing
const pen = { c: 10, r: 1 }; let drawCv = null;
function paintDraw() { if (drawCv?.isConnected) drawCv.getContext('2d').drawImage(W.wallCv, 0, 0); }
function openDraw() {
  drawCv = h('canvas', { id: 'draw', width: 192, height: 96, 'aria-label': T('Drawing wall') }); let last = null, buf = [], tm = 0;
  const at = e => { const r = drawCv.getBoundingClientRect(); return [Math.max(0, Math.min(191, Math.floor((e.clientX - r.left) / r.width * 192))), Math.max(0, Math.min(95, Math.floor((e.clientY - r.top) / r.height * 96)))]; };
  const flush = () => { if (buf.length >= 2) { net.send({ t: 'draw', c: pen.c, r: pen.r, pts: buf }); buf = buf.slice(-2); if (!last) buf = []; } };
  drawCv.onpointerdown = e => { drawCv.setPointerCapture(e.pointerId); last = at(e); buf = [...last]; local(last); flush(); clearInterval(tm); tm = setInterval(() => buf.length > 2 && flush(), 90); };
  const local = p => { const px = []; stroke(p, pen.r, (x, y) => px.push([x, y])); W.drawWall(px, pen.c); paintDraw(); };
  drawCv.onpointermove = e => { if (!last) return; const p = at(e); if (p[0] === last[0] && p[1] === last[1]) return; local([...last, ...p]); last = p; buf.push(...p); if (buf.length >= 100) flush(); };
  drawCv.onpointerup = drawCv.onpointercancel = () => { clearInterval(tm); if (buf.length > 2) flush(); last = null; buf = []; };
  const sw = h('div', { class: 'sw' }, ...WALLPAL.map((c, i) => h('button', { style: `background:${c}`, 'aria-label': T`Colour ${i + 1}`, class: i === pen.c ? 'on' : '', onclick: e => { pen.c = i; for (const b of sw.children) b.classList.toggle('on', b === e.target); } })));
  const sz = h('div', { class: 'seg' }, ...[T('Fine'), T('Medium'), T('Broad'), T('Huge')].map((n, i) => B(n, e => { pen.r = [0, 1, 3, 6][i]; for (const b of sz.children) b.classList.toggle('on', b === e.target); }, [0, 1, 3, 6][i] === pen.r ? 'on' : '')));
  open('draw', T('The drawing wall'), [drawCv, h('p', {}, sw), sz, h('p', { class: 'dim' }, T('One wall, shared by everyone, kept between visits.'))], { wide: true }); paintDraw();
}
export function stroke(p, r, set) {
  const dot = (cx, cy) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + (r >> 1) && cx + x >= 0 && cx + x < 192 && cy + y >= 0 && cy + y < 96) set(cx + x, cy + y); };
  let [x, y] = p; dot(x, y);
  for (let i = 2; i + 1 < p.length; i += 2) { const x1 = p[i], y1 = p[i + 1], dx = Math.abs(x1 - x), dy = -Math.abs(y1 - y), sx = x1 < x ? -1 : 1, sy = y1 < y ? -1 : 1; let e = dx + dy; while (x !== x1 || y !== y1) { const e2 = 2 * e; if (e2 >= dy) { e += dy; x += sx; } if (e2 <= dx) { e += dx; y += sy; } dot(x, y); } }
}
// music
let mus = { id: 0, tr: 3 }, seq = null, lastStep = -1;
const tune = id => id ? W.data.get(id)?.music : S.music;
function openMusic(id) {
  mus.id = id; const t = tune(id); if (!t) return; seq = h('div', { id: 'seq' }); let paint = null;
  const cell = e => { const b = document.elementFromPoint(e.clientX, e.clientY); return b?.dataset?.s && seq.contains(b) ? b : null; };
  const hit = b => { const s = +b.dataset.s, v = +b.dataset.v, m = tune(id); if (!!(m.g[mus.tr][s] >> v & 1) === paint) return; m.g[mus.tr][s] ^= 1 << v; b.classList.toggle('on', paint); if (paint) snd.note(mus.tr, v); net.send({ t: 'music', id, a: 'note', c: mus.tr, r: s, v, on: paint }); };
  seq.onpointerdown = e => { const b = cell(e); if (!b) return; seq.setPointerCapture(e.pointerId); paint = !b.classList.contains('on'); hit(b); }; seq.onpointermove = e => { if (paint === null) return; const b = cell(e); if (b) hit(b); }; seq.onpointerup = seq.onpointercancel = () => paint = null;
  for (let v = 7; v >= 0; v--) for (let s = 0; s < 16; s++) seq.append(h('b', { 'data-s': s, 'data-v': v, class: s % 4 ? '' : 'q' }));
  const tabs = h('div', { class: 'seg' }, ...snd.TRACKS.map((k, i) => B(T(k.n), e => { mus.tr = i; for (const b of tabs.children) b.classList.toggle('on', b === e.target); paintSeq(); }, i === mus.tr ? 'on' : '')));
  open('music', id ? T('Music box') : T('Music table'), [tabs, h('p', {}, seq), h('div', { class: 'row' }, B(t.on ? T('Stop') : T('Play'), e => { const o = !tune(id).on; net.send({ t: 'music', id, a: 'on', on: o }); e.target.textContent = o ? T('Stop') : T('Play'); }), h('input', { type: 'range', min: 50, max: 180, value: t.bpm, 'aria-label': T('Speed'), onchange: e => { net.send({ t: 'music', id, a: 'bpm', v: +e.target.value }); e.target.blur(); } }), B(T('Clear'), () => net.send({ t: 'music', id, a: 'clear', c: mus.tr }), 'quiet')), h('p', { class: 'dim' }, id ? T('Plays for anyone who stops by.') : T('Everyone at the table edits the same loop, and it is still here tomorrow. Every note fits, so you cannot get it wrong.'))], { wide: true }); paintSeq();
}
function paintSeq() { const t = tune(mus.id); if (!seq?.isConnected || !t) return; seq.style.setProperty('--c', snd.TRACKS[mus.tr].c); for (const b of seq.children) b.classList.toggle('on', !!(t.g[mus.tr][b.dataset.s] >> b.dataset.v & 1)); }

const EMOTES = ['Wave', 'Laugh', 'Clap', 'Cheer', 'Nod', 'Shake head', 'Bow', 'Open arms'];
function openEmotes() { if (panel === 'emote') return closeSheet(); open('emote', T('Gestures'), [h('div', { class: 'seg' }, ...EMOTES.map((n, i) => B(T(n), () => { net.send({ t: 'emote', v: i }); if (innerWidth < 700) closeSheet(); }))), h('p', {}), h('div', { class: 'seg' }, B(T('Dance'), () => { me.pose = 5; closeSheet(); }), B(T('Sit'), () => { me.pose = 4; closeSheet(); }), B(T('Lie down'), () => { me.pose = 6; closeSheet(); }))]); }

function modelBox() {
  if (!sk.can()) return null;
  const f = h('input', { type: 'file', accept: '.vrm,.glb,model/gltf-binary', hidden: true, id: 'mf', onchange: () => { if (f.files[0]) sk.choose(f.files[0]); f.value = ''; } });
  return [h('h3', {}, T('Your own model')), h('p', { class: 'dim' }, T`Wear a VRM or GLB model of your own instead of the built-in look. Up to ${S.models >> 20} MB. Only use a model you have the right to use. The host can take it out of the town.`), f,
    S.mdl ? h('p', {}, h('b', {}, T`Wearing: ${sk.name || T('your model')}`)) : null, h('div', { class: 'row' }, B(S.mdl ? T('Choose another file') : T('Choose a file'), () => f.click()), S.mdl ? B(T('Take it off'), sk.off, 'quiet') : null)];
}
function modelsSeen() { return sk.can() ? [h('h3', {}, T('Other people’s own models')), h('div', { class: 'seg' }, ...[T('Show'), T('Hide')].map((n, i) => B(n, () => { sk.show(!i); openYou(); }, sk.showing() === !i ? 'on' : ''))), h('p', { class: 'dim' }, T('Hidden, everyone has the built-in look. You can also do this for one person, from their card.'))] : null; }
let youTab = 'look';
function openYou(tab) {
  if (typeof tab === 'string') youTab = tab; if (DEMO && youTab === 'host') youTab = 'look';
  const nm = h('input', { id: 'yn', value: store.get('name') || '', maxLength: 24, onchange: e => { if (e.target.value.trim()) { store.set('name', e.target.value.trim()); sendLook(); } } });
  const sendLook = () => { store.set('look', JSON.stringify(look)); me.av.setLook(look); clearTimeout(sendLook.t); sendLook.t = setTimeout(() => net.send({ t: 'look', n: store.get('name'), look }), 350); };
  const rows = LOOK.map((k, i) => k.of[0][0] === '#' ? [h('label', {}, T(k.n)), h('div', { class: 'sw' }, ...k.of.map((c, j) => h('button', { style: `background:${c}`, 'aria-label': T(k.n) + ' ' + (j + 1), class: look[i] === j ? 'on' : '', onclick: e => { look[i] = j; for (const b of e.target.parentNode.children) b.classList.toggle('on', b === e.target); sendLook(); } })))]
    : h('div', { class: 'pickrow' }, h('button', { 'aria-label': T`Previous ${T(k.n)}`, onclick: e => step(e, i, -1) }, '‹'), h('span', {}, h('b', {}, T(k.n)), h('br'), h('span', {}, T(k.of[look[i]]))), h('button', { 'aria-label': T`Next ${T(k.n)}`, onclick: e => step(e, i, 1) }, '›')));
  const step = (e, i, d) => { const n = LOOK[i].of.length; look[i] = (look[i] + d + n) % n; e.target.parentNode.querySelector('span span').textContent = T(LOOK[i].of[look[i]]); sendLook(); };
  const sec = (...x) => x; cam.face = youTab === 'look'; const lg = h('select', { id: 'lg', onchange: () => { useLang(lg.value); openYou(); } }, ...Object.entries(LANGS).map(([k, n]) => h('option', { value: k }, n))); lg.value = lang.id;
  const tabs = [['look', T('Look|style'), () => openYou('look')], ['settings', T('Settings'), () => openYou('settings')], ['account', T('Account'), () => openYou('account')], DEMO ? null : ['host', T('Host'), () => openYou('host')]].filter(Boolean);
  const body = youTab === 'look' ? [h('div', { class: 'row' }, B(T('Surprise me'), () => { look = randomLook(); sendLook(); openYou(); })), ...rows.flat(), modelBox(),
    DEMO ? null : h('p', {}, B(T('Save my avatar as GLB'), async () => save('duskgreen-avatar.glb', await glbAvatar(me.av), 'model/gltf-binary'), 'quiet'))]
    : youTab === 'settings' ? [h('label', { htmlFor: 'lg' }, T('Language')), lg,
    h('h3', {}, T('Sound')), h('input', { type: 'range', min: 0, max: 100, value: snd.audio.vol * 100, 'aria-label': T('Volume'), oninput: e => { snd.volume(e.target.value / 100); store.set('vol', e.target.value); } }),
    S.capts ? [h('h3', {}, T('Captions')), h('p', { class: 'dim' }, T('Read what people near you say out loud. The town’s own computer writes it down for you and keeps nothing.')), h('div', { class: 'seg' }, ...[T('On'), T('Off')].map((n, i) => B(n, () => { store.set('capts', i ? null : '1'); net.send({ t: 'capts', on: !i }); openYou(); }, !store.get('capts') === !!i ? 'on' : '')))] : null,
    pushBox(), modelsSeen(),
    h('h3', {}, T('Seasons and weather')), h('div', { class: 'seg' }, ...[T('Show'), T('Hide')].map((n, i) => B(n, () => { wx.show(!i); openYou(); }, wx.showing() === !i ? 'on' : ''))), h('p', { class: 'dim' }, T('Snow, rain and falling leaves, and a town that changes through the year. Everyone sees the same weather.')),
    h('h3', {}, T('Echoes')), h('p', { class: 'dim' }, T('After you leave, others may see a faint, labelled replay of your last walk on the green. Never inside homes.')), h('div', { class: 'seg' }, ...[T('Leave one'), T('Leave none')].map((n, i) => B(n, () => { S.noecho = !!i; net.send({ t: 'echo', on: !i }); openYou(); }, !!S.noecho === !!i ? 'on' : ''))),
    S.vr ? [h('h3', {}, T('Headset')), h('p', { class: 'dim' }, T('Left stick walks, right stick turns, trigger uses things, A jumps.')), B(T('Enter in VR'), startVR)] : null]
    : youTab === 'account' ? [h('label', { htmlFor: 'yn' }, T('Name')), nm, h('p', { class: 'dim' }, T`Shown as ${store.get('name')}#${(S.h || '').slice(0, 4)}. The part after # comes from your key, so nobody can pretend to be you.`),
    DEMO ? null : sec(h('h3', {}, T('Your key')), h('p', { class: 'dim' }, T('This is your whole account. Save it to use the same you on another device, and never show it to anyone.')), keyLoose() ? h('p', {}, h('b', {}, T('You have not saved a copy yet.'))) : null, h('div', { class: 'row', style: 'flex-wrap:wrap' }, B(T('Save my key'), saveKey), B(T('Copy it'), () => { copy(keyCode(), T('Copied. Keep it somewhere private.')); store.set('keysaved', keyCode().slice(0, 8)); }, 'quiet'), B(T('Use a saved key'), () => { const i = h('input', { id: 'ky', autocomplete: 'off' }), d = h('div', { class: 'dialog plate' }, h('p', {}, T('Paste your saved key, or open the file. It replaces the one on this device.')), i, h('input', { type: 'file', accept: '.txt,text/plain', 'aria-label': T('Key file'), style: 'margin-top:8px', onchange: async e => { i.value = (await e.target.files[0]?.text())?.match(/([0-9a-f]{8}-){7}[0-9a-f]{8}/i)?.[0] || ''; if (!i.value) toast(T('There is no key in that file.')); } }), h('div', { class: 'row', style: 'margin-top:12px' }, B(T('Use it'), () => { if (setKey(i.value)) { store.set('keysaved', keyCode().slice(0, 8)); store.set('homeTown', null); store.set('keep', '1'); location.reload(); } else toast(T('That is not a whole key.')); }), B(T('Cancel'), () => d.remove(), 'quiet'))); document.body.append(d); i.focus(); }, 'quiet'))),
    h('h3', {}, T('Leave for good')), B(T('Delete everything I left here'), () => ask(T('Delete your home, notes, drawings, friends and name from this town? This cannot be undone.'), T('Delete it all'), () => net.send({ t: 'forget', m: 'forget me' })), 'quiet')]
    : hostBox();
  open('you', T('You'), body, { tabs, tab: youTab, short: youTab === 'look' });
}
function hostBox() {
  if (!S.role) { const i = h('input', { id: 'hc', autocomplete: 'off', placeholder: T('Host code') }); return [h('h3', {}, T('Do you run this town?')), h('div', { class: 'row' }, i, B(T('Become host'), () => { net.send({ t: 'host', a: 'claim', m: i.value.trim() }); i.blur(); }))]; }
  const s = S.staff, tn = h('input', { id: 'tn', value: S.town.name, maxLength: 40 }), nt = h('input', { id: 'tt', value: S.town.note || '', maxLength: 200 }), ru = h('textarea', { id: 'ru', rows: 5, maxLength: 800, value: S.rules || '', placeholder: T('Be kind.\nNo advertising.') }), iv = h('input', { id: 'iv', value: s.invite || '', maxLength: 40, placeholder: T('Empty means anyone can come in') });
  return [h('h3', {}, S.role === 'host' ? T('You are the host') : T('You are a helper')), s.reports?.length ? h('ul', {}, ...s.reports.map(r => item(T`${r.by} about ${r.name}: ${r.why || T('no details')}`, r.lines?.join('\n'), B(T('Person'), () => openPerson(r.about), 'quiet'), B(T('Done'), () => net.send({ t: 'host', a: 'done', id: r.id }))))) : h('p', { class: 'dim' }, T('No reports.')),
    S.role === 'host' ? [h('label', { htmlFor: 'tn' }, T('Town name')), tn, h('label', { htmlFor: 'tt' }, T('Note everyone sees on arrival')), nt, h('p', {}, B(T('Save'), () => { net.send({ t: 'host', a: 'name', n: tn.value, m: nt.value }); toast(T('Saved.')); })), h('label', { htmlFor: 'ru' }, T('House rules, shown before anyone comes in')), ru, h('p', {}, B(T('Save rules'), () => { net.send({ t: 'host', a: 'rules', m: ru.value }); toast(T('Saved. Everyone sees them the next time they come in.')); })), h('label', { htmlFor: 'iv' }, T('Invite code')), iv, h('p', {}, B(T('Set code'), () => { net.send({ t: 'host', a: 'invite', m: iv.value }); iv.blur(); toast(iv.value ? T('Newcomers now need that code. Links you copy include it.') : T('Anyone can come in.')); }))] : null,
    S.role === 'host' ? (() => { const g = h('input', { id: 'gu', placeholder: 'https://town.example.org', autocomplete: 'off' }); return [h('h3', {}, T('Gates to other towns')), S.gates?.length ? h('ul', {}, ...S.gates.map(x => item(x.n, x.url, B(T('Close'), () => { net.send({ t: 'host', a: 'ungate', m: x.url }); }, 'quiet')))) : null, g, h('p', {}, B(T('Open a gate'), () => { net.send({ t: 'host', a: 'gate', m: g.value }); g.blur(); }))]; })() : null,
    S.role === 'host' ? [h('h3', {}, T('Seasons')), h('p', { class: 'dim' }, T('Which half of the world this town’s seasons follow.')), h('div', { class: 'seg' }, ...[T('North'), T('South')].map((n, i) => B(n, () => net.send({ t: 'host', a: 'south', on: !!i }), !!S.town.south === !!i ? 'on' : '')))] : null,
    S.role === 'host' ? publicPart() : null, S.role === 'host' ? townList() : null, h('h3', {}, T('Watching over')), h('div', { class: 'seg', style: 'margin-bottom:10px' }, B(T('Visitors'), () => { S.stats = null; pl.openStats(); }), B(T('Town log'), () => { S.log = null; openLog(''); }), S.role === 'host' ? B(s.noscripts ? T('Switch computers on') : T('Switch computers off'), () => net.send({ t: 'host', a: 'scripts', on: !!s.noscripts })) : null, S.role === 'host' && s.models ? B(s.nomodels ? T('Allow own models') : T('Stop own models'), () => net.send({ t: 'host', a: 'models', on: !!s.nomodels })) : null),
    B(T('Wipe the drawing wall'), () => ask(T('Wipe the whole wall?'), T('Wipe it'), () => net.send({ t: 'host', a: 'wipe' })), 'quiet'), Object.keys(s.bans || {}).length ? [h('h3', {}, T('Banned')), h('ul', {}, ...Object.entries(s.bans).map(([k, b]) => item(b.name, null, B(T('Unban'), () => net.send({ t: 'host', a: 'unban', h: k }), 'quiet'))))] : null];
}

function publicPart() {
  const L = [...W.homes.values()].filter(x => x.pub);
  return [h('h3', {}, T('Public buildings')), h('p', { class: 'dim' }, T('Places that belong to the town: a café, a library, a hall. Anyone can come in, plans can be held there, and what their machines earn goes towards what the town is building.')), L.length ? h('ul', {}, ...L.map(x => item(x.n, null, B(T('Open'), () => openVisit(x.id), 'quiet')))) : null,
    h('p', {}, B(T('Add a public building'), () => open('pubnew', T('Add a public building'), housePicker(v => { const n = h('input', { id: 'pb', maxLength: 40, value: v < 0 ? '' : T(HOUSES[v][0]) }); form(T('What is it called?'), [n], T('Open it'), () => { if (!n.value.trim()) { n.focus(); return false; } net.send({ t: 'host', a: 'public', v, n: n.value }); closeSheet(); }); }), { wide: true })))];
}

function townList() {
  const l = S.staff.list || {}, u = h('input', { id: 'lu', value: l.url || (DEMO ? '' : location.origin + '/'), autocomplete: 'off' }), a = h('input', { id: 'la', value: l.about || '', maxLength: 120, placeholder: T('A quiet place to build') }), m = h('input', { id: 'lm', placeholder: 'https://town.example.org', autocomplete: 'off' });
  return [h('h3', {}, T('The list of towns')), h('p', { class: 'dim' }, l.on ? T`This town is listed. It knows ${plural(l.known || 0, 'other town')}.` : T('If you list this town, people in other towns can find it and travel here. Towns tell each other; nobody is in charge of the list.')), h('label', { htmlFor: 'lu' }, T('This town’s address')), u, h('label', { htmlFor: 'la' }, T('In a few words')), a, h('div', { class: 'row', style: 'margin-top:10px' }, B(l.on ? T('Update') : T('List this town'), () => { net.send({ t: 'host', a: 'list', on: true, m: u.value, n: a.value }); a.blur(); }), l.on ? B(T('Take it off'), () => net.send({ t: 'host', a: 'list', on: false }), 'quiet') : null),
    h('label', { htmlFor: 'lm' }, T('Introduce it to a town you know')), m, h('p', {}, B(T('Introduce'), () => { net.send({ t: 'host', a: 'meet', m: m.value }); m.blur(); })), B(l.show === false ? T('Show the list to people here') : T('Do not show the list here'), () => net.send({ t: 'host', a: 'showlist', on: l.show === false }), 'quiet'), l.hidden?.length ? h('ul', {}, ...l.hidden.map(x => item(x, T('Hidden'), B(T('Unhide'), () => { net.send({ t: 'host', a: 'hide', m: x, on: false }); net.send({ t: 'host', a: 'meet', m: x }); }, 'quiet')))) : null];
}

// ---- building ----
let thumbs = null;
const makeThumbs = () => thumbs ??= shoot(KINDS.map((_, i) => [[0, i, 0, 0, 0, 0, 5]]));
function shoot(list, size = 92) {
  const c = document.createElement('canvas'); c.width = c.height = size; const r = new THREE.WebGLRenderer({ canvas: c, alpha: true, antialias: true, preserveDrawingBuffer: true }), s = new THREE.Scene(), cm = new THREE.PerspectiveCamera(30, 1, .1, 50); s.add(new THREE.HemisphereLight('#fff', '#8a90b0', 2.6)); const d = new THREE.DirectionalLight('#fff', 2); d.position.set(3, 5, 4); s.add(d); const mt = new THREE.MeshLambertMaterial({ vertexColors: true }), lm = new THREE.MeshBasicMaterial({ color: '#ffd27a' });
  const out = list.map(ps => { const g = groupOf(ps, mt, lm); s.add(g); const bx = new THREE.Box3().setFromObject(g), q = bx.getCenter(new THREE.Vector3()), z = bx.getSize(new THREE.Vector3()).length() * 1.75 + .3; cm.position.set(q.x + z * .5, q.y + z * .42, q.z + z * .76); cm.lookAt(q); r.render(s, cm); const u = c.toDataURL(); g.traverse(o => o.geometry?.dispose()); g.removeFromParent(); return u; });
  r.dispose(); r.forceContextLoss(); return out;
}
function groupOf(ps, mt, lm) { const g = new THREE.Group(); for (const p of ps) { const k = KINDS[p[1]]; if (!k) continue; for (const l of [false, true]) { const q = build(k.p.map(x => x[7] === 't' ? x.with(7, PAL[p[6]] || PAL[0]) : x), l); if (!q) continue; const o = new THREE.Mesh(q, l ? lm : mt); o.position.set(p[2] / 2, p[3] / 4, p[4] / 2); o.rotation.y = p[5] * Math.PI / 2; g.add(o); } } return g; }
function startBuild() {
  const hm = lot(), d = hm && W.data.get(hm.id); if (!d || !canBuild(hm, d)) return toast(T('Stand inside a home you can build in.'));
  closeSheet(); document.body.classList.add('building'); me.pose = 0; me.sit = null;
  const g = new THREE.Group(), gm = new THREE.MeshBasicMaterial({ color: '#ffd27a', transparent: true, opacity: .5, depthTest: true }), sel = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: '#fff3a8', depthTest: false })); sel.renderOrder = 9; sel.visible = false; W.scene.add(g, sel);
  const b = build_ = {
    h: hm, d, kind: 16, col: 17, rot: 0, cat: 'Rooms', at: null, lift: 0, free: false, sel: null, undo: [], mk: null, many: null, g, sm: sel,
    mesh() { g.traverse(o => o.geometry?.dispose()); g.clear(); if (this.mk) { g.add(groupOf(making(this.mk), gm, gm)); this.mkS = making(this.mk).some(p => KINDS[p[1]]?.s) ? 3 : 0; return; } if (this.kind === null) return; for (const l of [false, true]) { const q = build(KINDS[this.kind].p, l); if (q) g.add(new THREE.Mesh(q, gm)); } },
    // pieces snap so walls meet floors; furniture moves in half metres
    aim(ray) {
      const r = W.pick(hm, ray, this.lift), k = this.mk ? { s: this.mkS } : KINDS[this.kind]; if (!r || !k) return;
      const s = k.s, on = r.piece && (r.piece.top || s) && (!r.ground || r.piece.t < r.ground.t) ? r.piece : null, p = on || r.ground; if (!p) return;
      let x = p.x * 2, z = p.z * 2; const y = Math.max(0, Math.round((on ? (s === 2 && KINDS[on.piece[1]].s === 1 ? on.piece[3] / 4 : on.top ? on.y : on.piece[3] / 4) : this.lift) * 4) + (on ? this.nudge || 0 : 0));
      const sn = (a, o) => Math.round((a - o) / 4) * 4 + o;
      if (s === 1 && !this.free) { x = sn(x, 2); z = sn(z, 0); } else if (s === 2 && !this.free) { if (this.rot & 1) { x = sn(x, 0); z = sn(z, 0); } else { x = sn(x, 2); z = sn(z, 2); } } else if (s === 3 && !this.free) { x = sn(x, 0); z = sn(z, 0); } else { x = Math.round(x); z = Math.round(z); }
      if (Math.abs(x) > 20 || Math.abs(z) > 20 || y > 60) return; this.at = [x, y, z]; this.pos();
    },
    pos() { if (!this.at || (this.kind === null && !this.mk)) { g.visible = false; return; } const [x, z] = W.toWorld(hm, this.at[0] / 2, this.at[2] / 2); g.visible = true; g.position.set(x, this.at[1] / 4 + .01, z); g.rotation.y = hm.r + this.rot * Math.PI / 2; g.scale.setScalar(1.01); },
    put() { if (!this.at || (this.kind === null && !this.mk)) return toast(T('Point at the ground first.')); if (this.mk) { net.send({ t: 'stamp', id: hm.id, v: this.mk.id, p: [0, 0, ...this.at, this.rot, 0] }); return snd.blip('place'); } if (d.p.length >= 500) return toast(T('This home is full at 500 pieces.')); net.send({ t: 'piece', id: hm.id, a: 'add', p: [0, this.kind, this.at[0], this.at[1], this.at[2], this.rot, this.col], r: 1 }); snd.blip('place'); },
    placed(p, r) { if (r === 1) this.undo.push(['del', p]); if (r === 2) this.undo.forEach(u => { if (u[1].tmp === p.slice(1).join()) u[1] = p; }); },
    pickAt(ray) { const r = W.pick(hm, ray, 0); const id = r?.piece ? r.piece.piece[0] : null; if (this.many) { if (id) this.many.has(id) ? this.many.delete(id) : this.many.add(id); this.lines(); paintBuild(true); return; } this.sel = id; this.changed(); },
    lines() { this.ml?.forEach(l => l.removeFromParent()); this.ml = [...this.many || []].map(id => { const p = d.p.find(p => p[0] === id); if (!p) return null; const l = sel.clone(); l.visible = true; frame(l, p); W.scene.add(l); return l; }).filter(Boolean); },
    // turn the chosen pieces into one signed object
    object() { const ps = [...this.many].map(id => d.p.find(p => p[0] === id)).filter(Boolean); if (!ps.length) return toast(T('Tap the pieces that belong to it first.')); if (ps.length > 100) return toast(T('An object can have up to 100 pieces.')); const mid = i => (Math.min(...ps.map(p => p[i])) + Math.max(...ps.map(p => p[i]))) / 2, big = ps.some(p => KINDS[p[1]].s), q = big ? 4 : 1, cx = Math.round(mid(2) / q) * q, cz = Math.round(mid(4) / q) * q, cy = Math.min(...ps.map(p => p[3])); const nm = h('input', { id: 'mn', maxLength: 40, placeholder: T('What is it called?') }), pr = priceIn(''); form(T('Make this one object. You sign it, so everyone can see it is your work.') + (ps.some(p => p[1] === COMPUTER) ? ' ' + T('Its program goes with it, and whoever has it can read that.') : ''), [nm, h('label', { htmlFor: 'pr', style: 'display:block;margin:12px 0 5px' }, T('Price in candles')), pr], T('Make it'), () => { if (!nm.value.trim()) { nm.focus(); return false; } const go = s => net.send({ t: 'make', ...signMaking(nm.value.trim(), store.get('name') || '', ps.map(p => [p[1], p[2] - cx, p[3] - cy, p[4] - cz, p[5], p[6]]), s), v: pr.value === '' ? -1 : +pr.value | 0 }); if (hm.id === S.home) getExport('make', m => go(m.pr.map(x => ({ ...x, i: ps.findIndex(p => p[0] === m.p[x.i][0]) })).filter(x => x.i >= 0))); else go([]); this.many = null; this.lines(); paintBuild(true); }); },
    get piece() { return this.sel && d.p.find(p => p[0] === this.sel); },
    edit(f) { const p = this.piece; if (!p) return; const q = [...p]; f(q); if (Math.abs(q[2]) > 20 || Math.abs(q[4]) > 20 || q[3] < 0 || q[3] > 60) return; this.undo.push(['set', p]); net.send({ t: 'piece', id: hm.id, a: 'set', p: q }); snd.blip('place'); },
    del() { const p = this.piece; if (!p) return; this.undo.push(['add', p]); net.send({ t: 'piece', id: hm.id, a: 'del', p }); this.sel = null; snd.blip('take'); this.changed(); },
    back() { const u = this.undo.pop(); if (!u) return toast(T('Nothing to undo.')); if (u[0] === 'unstamp') { net.send({ t: 'unstamp', id: hm.id, pts: u[1] }); return snd.blip('take'); } net.send({ t: 'piece', id: hm.id, a: u[0], p: u[1], r: 0 }); snd.blip('take'); },
    changed() { const p = this.piece; sel.visible = !!p; if (p) frame(sel, p); paintBuild(); },
  };
  function frame(o, p) { const x = boxes(p, [KINDS[p[1]].box])[0], [wx, wz] = W.toWorld(hm, (x[0] + x[3]) / 2, (x[2] + x[5]) / 2); o.position.set(wx, (x[1] + x[4]) / 2, wz); o.rotation.y = hm.r; o.scale.set(x[3] - x[0] + .06, x[4] - x[1] + .06, x[5] - x[2] + .06); }
  me.av.g.visible = true; b.mesh(); d.building = true; W.dirty = true; cam.dist = Math.max(cam.dist, 9); cam.pitch = Math.max(cam.pitch, .55); $('#build').hidden = false; paintBuild(true); toast(matchMedia('(pointer:coarse)').matches ? T('Tap where it should go, then Place.') : T('Click to place. R turns it. Right-drag or arrows look around.'));
}
function stopBuild() { if (!build_) return; build_.g.traverse(o => o.geometry?.dispose()); build_.g.removeFromParent(); build_.many = null; build_.lines(); build_.d.building = false; W.dirty = true; build_.sm.geometry.dispose(); build_.sm.removeFromParent(); build_ = null; $('#build').hidden = true; document.body.classList.remove('building'); }
let bkey = '';
function paintBuild(force) {
  const b = build_; if (!b) return; const k = [b.cat, b.kind, b.col, b.sel, b.lift, b.free, b.d.p.length, b.piece?.join()].join('|'); if (k === bkey && !force) return; bkey = k;
  const TH = makeThumbs(), cats = ['Build', 'Rooms', 'Outside', 'Fun', ...(S.has?.some(k => k[0] === 'k') ? ['Shop'] : [])], old = $('#build .bin')?.scrollLeft || 0, oldc = $('#build .sw')?.scrollLeft || 0, sel = b.piece;
  $('#build').replaceChildren(
    h('div', { class: 'cats' }, ...cats.map(c => B(T(c), () => { b.cat = c; b.sel = null; b.mk = null; b.many = null; b.lines(); b.kind = KINDS.findIndex((x, i) => x.g === c && (c !== 'Shop' || S.has?.includes('k' + i))); b.mesh(); b.pos(); b.changed(); paintBuild(true); $('#build .bin').scrollLeft = 0; }, b.kind !== null && b.cat === c ? 'on' : '')), S.own?.length ? B(T('Mine'), () => { b.cat = 'Mine'; b.kind = null; b.sel = null; b.many = null; b.lines(); b.mk = S.own[0]; b.mesh(); b.pos(); b.changed(); paintBuild(true); }, b.mk ? 'on' : '') : null, B(T('Change'), () => { b.cat = 'Change'; b.mk = null; b.kind = null; b.mesh(); b.pos(); paintBuild(true); }, b.kind === null && !b.mk ? 'on' : ''), B(T('Done'), stopBuild)),
    b.mk ? h('div', { class: 'bin' }, ...S.own.map((m, i) => h('button', { class: m.id === b.mk.id ? 'on' : '', onclick: () => { b.mk = m; b.mesh(); b.pos(); paintBuild(true); } }, h('img', { src: thumbsFor(S.own)[i], alt: '' }), m.n))) : b.many ? h('p', { style: 'margin:6px 2px' }, T`Tap every piece that belongs to it. ${b.many.size} chosen.`) : b.kind !== null ? h('div', { class: 'bin' }, ...KINDS.map((x, i) => x.g === b.cat && (x.g !== 'Shop' || S.has?.includes('k' + i)) ? h('button', { class: i === b.kind ? 'on' : '', onclick: () => { b.kind = i; b.mesh(); b.pos(); paintBuild(); } }, h('img', { src: TH[i], alt: '' }), T(x.n)) : null)) : h('p', { style: 'margin:6px 2px' }, sel ? b.d.lab[sel[0]] ? T`${T(KINDS[sel[1]].n)}, named ${b.d.lab[sel[0]]}, selected.` : T`${T(KINDS[sel[1]].n)} selected.` : T('Tap a piece to move, paint or remove it.')),
    h('div', { class: 'sw' }, ...PAL.map((c, i) => h('button', { style: `background:${c}`, 'aria-label': T`Paint ${i + 1}`, class: (sel ? sel[6] : b.col) === i ? 'on' : '', onclick: () => { b.col = i; if (sel) b.edit(q => q[6] = i); paintBuild(); } }))),
    b.many ? h('div', { class: 'acts' }, B(T('Make it one object'), () => b.object(), 'on'), B(T('Cancel'), () => { b.many = null; b.lines(); paintBuild(true); })) : b.kind !== null || b.mk ? h('div', { class: 'acts' }, B(T('Place'), () => b.put(), 'on'), B(T('Turn'), () => { b.rot = (b.rot + 1) % 4; b.pos(); }), B(T('Down'), () => { if (b.at) { b.at[1] = Math.max(0, b.at[1] - 1); b.lift = b.at[1] / 4; b.pos(); } }), B(T('Up'), () => { if (b.at) { b.at[1]++; b.lift = b.at[1] / 4; b.pos(); } }), B(b.free ? T('Free|snap') : T('Snaps'), () => { b.free = !b.free; paintBuild(); }), B(T('Undo'), () => b.back()), h('span', { style: 'padding:10px 4px;font-size:14px' }, T`${b.d.p.length} of 500`))
      : h('div', { class: 'acts' }, ...(sel ? [B(T('Remove'), () => b.del(), 'bad'), B(T('Turn'), () => b.edit(q => q[5] = (q[5] + 1) % 4)), B(T('Left'), () => nudge(-1, 0)), B(T('Right'), () => nudge(1, 0)), B(T('Away'), () => nudge(0, -1)), B(T('Closer'), () => nudge(0, 1)), B(T('Up'), () => b.edit(q => q[3]++)), B(T('Down'), () => b.edit(q => q[3]--)), B(T('Name'), () => { const i = h('input', { id: 'ln', maxLength: 20, value: b.d.lab[sel[0]] || '' }); form(T('A name for computers to call it by. Several pieces can share one.'), [i], T('Save'), () => { net.send({ t: 'label', id: b.h.id, r: sel[0], n: i.value }); }); }), sel[1] === COMPUTER ? B(T('Program'), () => { stopBuild(); openProg(b.h.id, sel[0]); }, 'on') : null, B(T('Another'), () => { b.kind = sel[1]; b.col = sel[6]; b.rot = sel[5]; b.cat = KINDS[sel[1]].g; b.sel = null; b.mesh(); b.pos(); b.changed(); paintBuild(true); })] : []), B(T('Undo'), () => b.back()), B(T('Make an object'), () => { b.sel = null; b.changed(); b.many = new Set(); paintBuild(true); })));
  const bin = $('#build .bin'); if (bin) bin.scrollLeft = old; $('#build .sw').scrollLeft = oldc;
}
function nudge(dx, dz) { const a = cam.yaw - build_.h.r, q = Math.round(a / (Math.PI / 2)), c = Math.round(Math.cos(q * Math.PI / 2)), s = Math.round(Math.sin(q * Math.PI / 2)); build_.edit(p => { p[2] += dx * c + dz * s; p[4] += -dx * s + dz * c; }); }

// ---- what can I do right here? ----
let act = null;
function findAct() {
  const near = (x, z, r) => Math.hypot(me.x - x, me.z - z) < r, fa = pl.act(); if (fa) return fa;
  if (me.sit || me.pose) return { n: T('Get up'), f: () => { me.sit = null; me.pose = 0; } };
  if (run) return null;
  if (near(W.ball.position.x, W.ball.position.z, 2.1)) return { n: T('Kick'), f: () => { net.send({ t: 'kick', v: Math.round(me.yaw * 100) }); snd.blip('kick'); } };
  let best = null; const t = now();
  for (const p of others()) if (p.av) { const d = Math.hypot(p.x - me.x, p.z - me.z); if (d < 2 && (!best || d + 1 < best.d)) best = { d: d + 1, n: T`Say hello to ${p.n}`, ui: 1, f: () => openPerson(p.h) }; }
  for (const [id, d] of W.data) {
    const hm = W.homes.get(id); if (!hm || Math.hypot(hm.x - me.x, hm.z - me.z) > 18) continue; const [lx, lz] = W.local(hm, me.x, me.z), mine = canBuild(hm, d);
    for (const p of d.p) { const k = KINDS[p[1]]; if (p[1] !== PLANTER && p[1] !== MUSICBOX && p[1] !== COMPUTER && !k.sit) continue; const ds = Math.hypot(p[2] / 2 - lx, p[4] / 2 - lz) + Math.abs(p[3] / 4 - me.y) * .7; if (ds > 1.7 || (best && ds > best.d)) continue;
      if (k.sit) { best = { d: ds + .4, n: T`Sit on the ${low(T(k.n))}`, f: () => { const [x, z] = W.toWorld(hm, p[2] / 2, p[4] / 2); me.sit = { x, y: p[3] / 4 + k.sit - .1, z }; me.yaw = hm.r + p[5] * Math.PI / 2; me.pose = 0; } }; continue; }
      if (p[1] === COMPUTER) { const s = d.scr[p[0]], nm = d.prog[p[0]]; if (s?.use) best = { d: ds - .3, n: T`Press ${nm || T('the computer')}`, f: () => { net.send({ t: 'comp', a: 'use', id, r: p[0] }); snd.blip('chat'); } }; else if (mine) best = { d: ds, n: nm ? T`Open ${nm}` : T('Program this computer'), ui: 1, f: () => openProg(id, p[0]) }; continue; }
      if (p[1] === MUSICBOX) { best = { d: ds, n: T('Play the music box'), ui: 1, f: () => openMusic(id) }; continue; }
      const pl = d.plants[p[0]]; if (!pl) { if (mine || id === 1) best = { d: ds, n: T('Plant something'), ui: 1, f: () => openSeeds(id, p[0]) }; continue; }
      const s = stage(pl, t), nm = seed(pl.s);
      if (s === 4 && (pl.by === S.h || (id !== 1 && mine))) best = { d: ds, n: T`Pick the ${nm}`, f: () => net.send({ t: 'plant', id, a: 'pick', r: p[0] }) };
      else if (s < 4 && t - pl.w > 21600) best = { d: ds, n: pl.by === S.h ? T`Water your ${nm}` : T`Water ${pl.name}’s ${nm}`, f: () => { net.send({ t: 'plant', id, a: 'water', r: p[0] }); snd.blip('good'); S.thirsty = S.thirsty.filter(x => x !== id); toast(T('Watered. It will bloom three hours sooner.')); } };
      else best = { d: ds, n: s === 4 ? T`${pl.name}’s ${nm}, in bloom` : T`${pl.name}’s ${nm}` + ', ' + T(['just planted', 'sprouting', 'growing', 'in bud'][s]), f: () => toast(s === 4 ? T('Whoever planted it can pick it and give it away.') : T('It grows in real time. Come back later.')) };
    }
    if (id !== 1 && id !== S.home && Math.hypot(lx - 2, lz - 9.6) < 2.4 && !best) best = { d: 2, n: T('Sign the guestbook'), ui: 1, f: () => openVisit(id) };
  }
  if (best) return best;
  const pa = pl.near(); if (pa) return pa;
  if (near(-9, 11, 2.8)) return { n: T('Look at the stall'), ui: 1, f: openMarket };
  for (const g of W.gates || []) if (near(g.x, g.z, 1.9)) return { n: g.g ? T`Travel to ${g.g.n}` : T('Where does this go?'), ui: 1, f: () => g.g ? travel(g.g.url) : openTravel() };
  if (near(9, 11.4, 2.6)) return { n: T('Read the board'), ui: 1, f: openBoard };
  if (Math.abs(me.x) < 9 && me.z < -21 && me.z > -29.5) return { n: T('Draw on the wall'), ui: 1, f: openDraw };
  if (near(21, -14, 3.6)) return { n: T('Play the music table'), ui: 1, f: () => openMusic(0) };
  if (near(0, 42, 4)) return { n: T('Lantern run'), f: vr ? () => net.send({ t: 'run' }) : openRun };
  if (near(0, 0, 5) && me.ground) return { n: T('Sit by the fire'), f: () => { const a = Math.round(Math.atan2(me.x, me.z) / (Math.PI / 2)) * (Math.PI / 2); me.sit = { x: Math.sin(a) * 3.55, y: .4, z: Math.cos(a) * 3.55 }; me.yaw = a + Math.PI; } };
  return null;
}
function openSeeds(id, r) { open('seeds', T('Plant something'), [h('p', { class: 'dim' }, T('It takes about 20 hours to bloom, less if people water it. Pick it, then leave it with a note at someone’s home.')), h('ul', {}, ...SEEDS.map(([n, c], i) => h('li', {}, h('i', { style: `width:22px;height:22px;border-radius:50%;background:${c}` }), h('span', {}, T(n)), B(T('Plant'), () => { net.send({ t: 'plant', id, a: 'sow', r, v: i }); snd.blip('place'); closeSheet(); }))))]); }
$('#prompt').onclick = () => act?.f();
let pText = '';
function prompt_() { act = S.in && !build_ ? findAct() : null; const t = act?.n || (run ? `${((performance.now() - run.at) / 1000).toFixed(1)} s` : ''); if (t === pText) return; pText = t; const p = $('#prompt'); p.hidden = !t; p.replaceChildren(act ? h('kbd', {}, 'E') : '', t); }
function hintStart(m) { if (gd.start(m)) return; toast(matchMedia('(pointer:coarse)').matches ? T('Left thumb walks, right thumb looks. Tap the blue sign when one appears.') : T('W A S D to walk, drag to look, Enter to talk, E to use things.')); setTimeout(() => { if (S.in && !panel) openNow(); }, 7000); }

// ---- movement ----
const inside = [];
function solidsNear() { // boxes near me, each with the frame it lives in
  inside.length = 0; inside.push([null, W.solids], [null, pl.solids]);
  for (const [id, d] of W.data) { const hm = W.homes.get(id); if (!hm || Math.hypot(hm.x - me.x, hm.z - me.z) > 19) continue; if (d.boxN !== d.p.length || d.boxV !== W.ver) { d.box = d.p.flatMap(p => { p = KINDS[p[1]] && changed(d, p); return p ? boxes(p) : []; }); d.boxN = d.p.length; d.boxV = W.ver; } inside.push([hm, d.box]); }
}
W.ver = 0; const rb = W.rebuild.bind(W); W.rebuild = () => { W.ver++; rb(); };
const R = .3, STEP = .56, TALL = 1.6;
function floorAt(x, y, z) { let f = 0; for (const [hm, bs] of inside) { const [a, b] = hm ? W.local(hm, x, z) : [x, z]; for (const s of bs) if (s[4] <= y + STEP && s[4] > f && a > s[0] - .18 && a < s[3] + .18 && b > s[2] - .18 && b < s[5] + .18) f = s[4]; } return f; }
function roofAt(x, y, z) { for (const [hm, bs] of inside) { if (!hm) continue; const [a, b] = W.local(hm, x, z); for (const s of bs) if (s[1] > y + 1.7 && a > s[0] && a < s[3] && b > s[2] && b < s[5]) return true; } return false; }
function pushOut() {
  for (const [hm, bs] of inside) { let [a, b] = hm ? W.local(hm, me.x, me.z) : [me.x, me.z], hit = false;
    for (const s of bs) { if (s[4] <= me.y + STEP || s[1] >= me.y + TALL) continue; const cx = Math.max(s[0], Math.min(s[3], a)), cz = Math.max(s[2], Math.min(s[5], b)); let dx = a - cx, dz = b - cz; const d = Math.hypot(dx, dz); if (d >= R) continue; hit = true;
      if (d > 1e-4) { a = cx + dx / d * R; b = cz + dz / d * R; } else { const l = a - s[0], r = s[3] - a, n = b - s[2], f = s[5] - b, m = Math.min(l, r, n, f); if (m === l) a = s[0] - R; else if (m === r) a = s[3] + R; else if (m === n) b = s[2] - R; else b = s[5] + R; } }
    if (hit) { if (hm) [me.x, me.z] = W.toWorld(hm, a, b); else { me.x = a; me.z = b; } } }
}
let noGo = 0;
function allowed(x, z) { const hm = W.homeAt(x, z, .15); if (!hm || hm.id === 1 || hm.id === S.home || hm.a === 0 || S.role) return true; if (hm.club ? clubHome(hm) : hm.a === 1 && S.friends.f.some(f => f.h === hm.o)) return true; if (W.data.get(hm.id)?.b.some(b => b.h === S.h)) return true; if (performance.now() > noGo) { noGo = performance.now() + 4000; toast(T`${hm.n} is private right now.`); } return false; }
function move(dt) {
  if (soc.blind()) { keys.clear(); stick.x = stick.y = 0; me.v = 0; me.hop = false; me.an = 0; return; }
  let ix = stick.x, iz = stick.y; if (keys.has('KeyW') || (keys.has('ArrowUp'))) iz -= 1; if (keys.has('KeyS') || keys.has('ArrowDown')) iz += 1; if (keys.has('KeyA')) ix -= 1; if (keys.has('KeyD')) ix += 1;
  if (keys.has('ArrowLeft')) cam.yaw += dt * 2.2; if (keys.has('ArrowRight')) cam.yaw -= dt * 2.2;
  const l = Math.hypot(ix, iz), going = l > .12;
  if (going && (me.sit || me.pose)) { if (me.sit) { me.x += Math.sin(me.yaw) * .7; me.z += Math.cos(me.yaw) * .7; me.y = Math.max(0, me.y - .3); } me.sit = null; me.pose = 0; }
  solidsNear();
  if (me.sit) { me.x = me.sit.x; me.y = me.sit.y; me.z = me.sit.z; me.an = 4; return; }
  const sp = !going ? 0 : l < .62 || keys.has('ShiftLeft') || build_ ? 3 : soc.fast() ? 8.2 : 7, ang = Math.atan2(ix, iz) + cam.yaw;
  me.v = (me.v || 0) + (sp - (me.v || 0)) * Math.min(1, dt * 12); if (going) { me.dir = ang; let d = (ang - me.yaw) % 6.28319; if (d > Math.PI) d -= 6.28319; if (d < -Math.PI) d += 6.28319; me.yaw += d * Math.min(1, dt * 13); cam.face = false; }
  const steps = Math.max(1, Math.ceil(me.v * dt / .2)), sx = Math.sin(me.dir || 0) * me.v * dt / steps, sz = Math.cos(me.dir || 0) * me.v * dt / steps;
  if (me.v > .05) for (let i = 0; i < steps; i++) { const ox = me.x, oz = me.z; me.x += sx; me.z += sz; pushOut(); if (!allowed(me.x, me.z)) { me.x = ox; me.z = oz; if (!allowed(ox, oz)) { const hm = W.homeAt(ox, oz, .15); [me.x, me.z] = W.toWorld(hm, .5, 11.5); } break; } }
  const d = Math.hypot(me.x, me.z); if (d > 480) { me.x *= 480 / d; me.z *= 480 / d; }
  const f = floorAt(me.x, me.y, me.z); me.vy -= 22 * dt; let y = me.y + me.vy * dt;
  if (y <= f) { y = me.vy < 0 && me.y - f < STEP + .01 && me.y < f ? me.y + (f - me.y) * Math.min(1, dt * 18) : f; if (me.y >= f || f - y < .01) y = f; me.vy = 0; me.ground = true; } else if (me.ground && y - f < .4 && me.vy <= 0) { y = Math.max(f, me.y - dt * 7); me.vy = 0; } else me.ground = false;
  if (me.ground && y < .05 && pl.wade(me.x, me.z)) y = -.42; // knee-deep in the pond
  if ((keys.has('Space') || me.hop) && me.ground) { me.vy = 7.6; me.ground = false; } me.hop = false; me.y = y;
  me.an = !me.ground && Math.abs(me.vy) > 2 ? 3 : me.v > 4.5 ? 2 : me.v > .4 ? 1 : me.pose || 0;
}
let sendAt = 0;
function report(t) { if (t < sendAt) return; sendAt = t + 100; const b = new DataView(new ArrayBuffer(9)); b.setUint8(0, 1); b.setInt16(1, Math.round(me.x * 50), true); b.setInt16(3, Math.round(me.y * 50), true); b.setInt16(5, Math.round(me.z * 50), true); b.setUint8(7, Math.round(me.yaw / 6.28319 * 256) & 255); b.setUint8(8, me.an); const k = [...new Uint8Array(b.buffer)].join(); if (k !== me.sent) { me.sent = k; net.raw(b.buffer); } }

addEventListener('beforeunload', () => net.ws?.close());
// coming back to the tab after the phone slept: reconnect at once, not on the next timer
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && entered && !net.up && net.ws?.readyState !== 0) { net.tries = 0; net.open(); } });

// ---- input ----
const view = $('#view'), touches = new Map(), rc = new THREE.Raycaster(), v2 = new THREE.Vector2();
const ray = e => { v2.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); rc.setFromCamera(v2, W.cam); return rc.ray; };
view.oncontextmenu = e => e.preventDefault();
view.onpointerdown = e => {
  snd.wake(); if (!S.in) return; document.activeElement?.blur?.(); try { view.setPointerCapture(e.pointerId); } catch { /* gone already */ }
  const left = e.pointerType !== 'mouse' && e.clientX < innerWidth * .45 && ![...touches.values()].some(t => t.stick);
  touches.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, at: performance.now(), stick: left, b: e.button }); if (!$('#say').hidden && e.pointerType !== 'mouse') closeChat();
};
view.onpointermove = e => {
  const t = touches.get(e.pointerId); if (!t) { if (build_ && (build_.kind !== null || build_.mk) && e.pointerType === 'mouse') build_.aim(ray(e)); return; }
  const dx = e.clientX - t.x, dy = e.clientY - t.y; t.x = e.clientX; t.y = e.clientY;
  if (t.stick) { let x = t.x - t.x0, y = t.y - t.y0; const l = Math.hypot(x, y); if (l < 8 && $('#stick').hidden) return; const m = Math.min(1, 54 / (l || 1)); x *= m; y *= m; stick.x = x / 54; stick.y = y / 54; const s = $('#stick'); s.hidden = false; s.style.left = t.x0 + 'px'; s.style.top = t.y0 + 'px'; s.firstChild.style.transform = `translate(${x}px,${y}px)`; return; }
  const look_ = [...touches.values()].filter(t => !t.stick);
  if (look_.length === 2) { const d = Math.hypot(look_[0].x - look_[1].x, look_[0].y - look_[1].y); if (t.pd) cam.dist = clampD(cam.dist * t.pd / d); look_.forEach(q => q.pd = d); return; }
  cam.yaw -= dx * .0062; cam.pitch = Math.max(cam.first ? -1.25 : -.25, Math.min(cam.first ? 1.25 : 1.35, cam.pitch + dy * .005)); cam.face = false;
};
const clampD = d => Math.max(2.2, Math.min(build_ ? 24 : 15, d));
const up_ = e => {
  const t = touches.get(e.pointerId); touches.delete(e.pointerId); if (!t) return; if (t.stick) { stick.x = stick.y = 0; $('#stick').hidden = true; }
  if (e.type === 'pointercancel' || Math.hypot(t.x - t.x0, t.y - t.y0) > 9 || performance.now() - t.at > 450) return;
  if (build_) { const r = ray(e); if (build_.kind === null && !build_.mk) build_.pickAt(r); else { build_.aim(r); if (e.pointerType === 'mouse' && t.b === 0) build_.put(); } return; }
  const r = ray(e); let best = null; for (const p of others()) { if (!p.av) continue; const c = new THREE.Vector3(p.x, p.y + .95, p.z), d = r.distanceToPoint(c), z = c.distanceTo(r.origin); if (d < .75 && z < 35 && (!best || z < best.z)) best = { p, z }; } if (best) openPerson(best.p.h);
};
view.onpointerup = view.onpointercancel = up_;
view.addEventListener('wheel', e => { e.preventDefault(); cam.dist = clampD(cam.dist * (1 + Math.sign(e.deltaY) * .1)); }, { passive: false });
$('#jump').append(icon('jump')); $('#jump').onpointerdown = e => { e.preventDefault(); me.hop = true; };
addEventListener('keydown', e => {
  if (!S.in || document.querySelector('.dialog')) { if (e.key === 'Escape') document.querySelector('.dialog')?.remove(); return; }
  if (e.key === 'Escape') { if (build_) stopBuild(); else if (!$('#say').hidden) closeChat(); else closeSheet(); return; }
  if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) { if (build_ && (e.ctrlKey || e.metaKey) && e.code === 'KeyZ') { e.preventDefault(); build_.back(); } return; }
  if (e.target.tagName === 'BUTTON' && (e.code === 'Space' || e.code === 'Enter')) return;
  if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault(); keys.add(e.code); if (e.repeat) return;
  if (e.code === 'Enter') { e.preventDefault(); openChat(); } if (e.code === 'KeyE' && !build_) act?.f(); if (e.code === 'KeyV' && !e.repeat) setView(!cam.first);
  if (e.code === 'KeyB' && !build_) startBuild(); else if (build_) { if (e.code === 'KeyR') { if (build_.sel) build_.edit(q => q[5] = (q[5] + 1) % 4); else { build_.rot = (build_.rot + 1) % 4; build_.pos(); } } if (e.code === 'Delete' || e.code === 'KeyX') build_.del(); if (e.code === 'KeyF' && build_.at) { build_.at[1]++; build_.lift = build_.at[1] / 4; build_.pos(); } if (e.code === 'KeyV' && build_.at) { build_.at[1] = Math.max(0, build_.at[1] - 1); build_.lift = build_.at[1] / 4; build_.pos(); } }
});
addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => { keys.clear(); stick.x = stick.y = 0; touches.clear(); $('#stick').hidden = true; });

// ---- VR: the same town from inside, for people who have a headset ----
let vr = null;
async function startVR() {
  try {
    const s = await navigator.xr.requestSession('immersive-vr', { optionalFeatures: ['local-floor'] });
    closeSheet(); stopBuild(); W.cam.clearViewOffset(); W.r.xr.enabled = true; W.r.xr.setReferenceSpaceType('local-floor'); await W.r.xr.setSession(s);
    const rig = new THREE.Group(); rig.add(W.cam); W.scene.add(rig); vr = { s, rig, yaw: me.yaw + Math.PI, sign: null, text: '', was: {} }; me.av.g.visible = false; me.sit = null; me.pose = 0; W.hole.value.w = 1e-4;
    s.addEventListener('end', () => { vr.sign?.drop(); W.scene.add(W.cam); rig.removeFromParent(); cam.yaw = vr.yaw; vr = null; stick.x = stick.y = 0; W.r.xr.enabled = false; me.av.g.visible = true; W.resize(); });
  } catch (e) { toast(T`The headset did not start: ${e.message}`); }
}
function stepVR(dt) {
  let sx = 0, sy = 0, tx = 0, trig = false, a = false;
  for (const i of vr.s.inputSources) { const g = i.gamepad; if (!g) continue; const x = g.axes[2] ?? g.axes[0] ?? 0, y = g.axes[3] ?? g.axes[1] ?? 0; if (i.handedness === 'left') { sx = x; sy = y; } else { tx = x; a ||= !!g.buttons[4]?.pressed; } trig ||= !!g.buttons[0]?.pressed; }
  stick.x = Math.abs(sx) > .15 ? sx : 0; stick.y = Math.abs(sy) > .15 ? sy : 0;
  if (Math.abs(tx) > .7 && !vr.was.t) { vr.yaw -= Math.sign(tx) * Math.PI / 6; vr.was.t = 1; } else if (Math.abs(tx) < .3) vr.was.t = 0; // turn in steps, which is kinder to stomachs
  if (a && !vr.was.a) me.hop = true; vr.was.a = a; const usable = act && !act.ui; if (trig && !vr.was.g && usable) act.f(); vr.was.g = trig;
  vr.rig.position.set(me.x, me.y - (me.sit ? .55 : 0), me.z); vr.rig.rotation.y = vr.yaw; vr.rig.updateMatrixWorld(true);
  const f = W.r.xr.getCamera().getWorldDirection(tmp); cam.yaw = Math.atan2(-f.x, -f.z); me.av.g.visible = false;
  const text = act ? (usable ? act.n : T`${act.n} (outside VR)`) : run ? T('Run!') : ''; if (text !== vr.text) { vr.text = text; vr.sign?.drop(); vr.sign = text ? label([text], { size: 30 }) : null; if (vr.sign) { vr.sign.scale.multiplyScalar(.5); W.scene.add(vr.sign); } } vr.sign?.position.set(me.x - Math.sin(cam.yaw) * 2, me.y + 1.15, me.z - Math.cos(cam.yaw) * 2);
}

// ---- the loop ----
const loading = new Set(); function load(id) { if (!loading.has(id) && !W.data.has(id)) { loading.add(id); net.send({ t: 'load', id }); } }
const players = new Map(); let last = performance.now(), slow = 0; const tmp = new THREE.Vector3();
function tick(t) {
  const raw = t - last; last = t; const dt = Math.min(.05, Math.max(0, raw / 1000)); if (document.visibilityState === 'visible' && raw < 250 && !vr) W.tune(raw);
  if (S.in) { move(dt); report(t); } else if (!reduced) cam.yaw += dt * .05;
  me.av.g.position.set(me.x, me.y, me.z); me.av.g.rotation.y = me.yaw; me.av.step(dt, me.an);
  for (const p of S.people.values()) { if (!p.av) continue; const k = Math.min(1, dt * 11); p.x += (p.tx - p.x) * k; p.y += (p.ty - p.y) * k; p.z += (p.tz - p.z) * k; p.av.g.position.set(p.x, p.y, p.z); turn(p.av.g.rotation, p.tyaw, dt); p.av.step(dt, p.an);
    const d = Math.hypot(p.x - me.x, p.z - me.z); const cd = vr ? 9 : Math.hypot(p.x - W.cam.position.x, p.y + 1 - W.cam.position.y, p.z - W.cam.position.z); p.av.g.visible = d > .7 && cd > (cam.fp ? .5 : 2.4); /* nobody can stand in your face, or the camera's */ p.tag.visible = d < 30 && cd > (cam.fp ? 1.2 : 4) && !soc.hidTag(p); p.tag.position.set(p.x, p.y + p.av.h + .34, p.z); const sp = performance.now() - (p.talk || -9e9) < 300; if (sp !== p.sp) { p.sp = sp; p.tag.material.color.set(sp ? '#ffd27a' : '#fff'); } if (p.bub) bub(p); voice.on && voice.place(p.id, p.x, p.y + 1.5, p.z); }
  if (me.bub) bub(me); if (S.in) { soc.step(t); pl.step(t); } sh.step(dt); wx.step(dt, W.r_ > 2.4);
  stepEchoes(dt, t / 1000); if (ghostRun) follow(ghostRun.av, ghostRun.p, .2, (performance.now() - ghostRun.at) / 1000, dt);
  W.ball.position.lerp(W.ballTo, Math.min(1, dt * 12)); W.ball.rotation.z -= (W.ballTo.x - W.ball.position.x) * 2; W.ball.rotation.x += (W.ballTo.z - W.ball.position.z) * 2;
  W.gt && (W.gt.value = t / 1000);
  // camera
  if (vr) stepVR(dt); else {
  let yaw = cam.yaw, pitch = cam.pitch, dist = cam.dist; const panelUp = cam.face && (panel === 'you' || panel === 'shop'); if (panelUp) { yaw = me.yaw; pitch = .1; dist = innerWidth < 700 ? 4.6 : 3.6; } else cam.face = false;
  if (panelUp !== cam.wasUp) { cam.wasUp = panelUp; cam.syaw = undefined; } cam.d += (dist - cam.d) * Math.min(1, dt * 9);
  const cy = me.y + 1.45, cp = Math.cos(pitch), fp = cam.fp = !!cam.first && !panelUp && !build_ && S.in; me.av.g.visible = !(fp && me.av.skin); me.av.first(fp); // your own arms, legs and rod stay in view; a model of your own is hidden whole
  if (fp) { // through your own eyes: the camera sits where the head is, and the body turns with it
    const ey = me.y + (me.an === 4 ? 1.02 : me.an === 6 ? .4 : 1.46) * me.av.h / 1.8, sx = Math.sin(yaw), cz = Math.cos(yaw); if (!me.sit && me.pose !== 7) me.yaw = yaw + Math.PI;
    W.cam.position.set(me.x - sx * .1, ey, me.z - cz * .1); tmp.set(me.x - sx * cp * 4, ey - Math.sin(pitch) * 4, me.z - cz * cp * 4);
  } else { W.cam.position.set(me.x + Math.sin(yaw) * cp * cam.d, Math.max(.25, cy + Math.sin(pitch) * cam.d), me.z + Math.cos(yaw) * cp * cam.d); tmp.set(me.x, cy, me.z); }
  const mob = innerWidth < 700; W.cam.lookAt(tmp); const shift = !sheet.hidden || build_; W.cam.setViewOffset(innerWidth, innerHeight, shift && !mob && !build_ ? 190 : 0, build_ ? innerHeight * .1 : shift && mob ? Math.max(0, innerHeight / 2 - (64 + sheet.offsetTop) / 2) : S.in ? 0 : innerHeight * (mob ? .12 : .08), innerWidth, innerHeight);
  W.cam.updateMatrixWorld(); tmp.set(me.x, me.y + 1, me.z).applyMatrix4(W.cam.matrixWorldInverse); const under = S.in && roofAt(me.x, me.y, me.z); W.r_ = (W.r_ || 1.2) + ((under ? 4.6 : 1.15) - (W.r_ || 1.2)) * Math.min(1, dt * 6); W.hole.value.set(tmp.x, tmp.y, Math.min(-.5, tmp.z), fp ? 1e-4 : W.r_); }
  if (t > slow) { slow = t + 200; if (S.in) { near(); prompt_(); W.signs(me.x, me.z); W.screens(me.x, me.z); for (const [k, o] of csays) if (performance.now() > o.t) { o.b.drop(); csays.delete(k); } music(); if (voice.on) voice.ears(me.x, me.y + 1.5, me.z, cam.yaw); } }
  if (W.dirty && t > (W.next || 0)) { W.next = t + 120; W.rebuild(); }
  if (panel === 'music' && seq) { const m = tune(mus.id), s = m?.on ? Math.floor(net.now() / (15000 / m.bpm)) % 16 : -1; if (s !== lastStep) { lastStep = s; for (const b of seq.children) b.classList.toggle('t', +b.dataset.s === s); } }
  W.draw();
}
const bub = p => { if (performance.now() > p.bubT) { p.bub.drop(); p.bub = null; return; } p.bub.position.set(p.x, p.y + p.av.h + .55 + p.bub.scale.y / 2, p.z); };
let pl_ = -1, plantT = 0;
function near() {
  for (const hm of W.homes.values()) { const d = Math.hypot(hm.x - me.x, hm.z - me.z); if (d < 150) load(hm.id); else if (d > 200 && W.data.has(hm.id) && hm.id !== S.home) { W.data.delete(hm.id); loading.delete(hm.id); net.send({ t: 'drop', id: hm.id }); W.dirty = true; } }
  const at = W.homeAt(me.x, me.z)?.id || 0; if (at !== pl_) { pl_ = at; place(); if (panel === 'home') refresh('home'); } if (performance.now() > plantT) { plantT = performance.now() + 60000; W.dirty = true; }
}
function music() {
  const at = net.now(), use = (id, m, d) => { let p = players.get(id); const g = Math.max(0, 1 - d / 34) ** 2; if (!p) { if (g < .01 || !m?.on) return; players.set(id, p = new snd.Player()); } p.step(m, at, g * .8); if (g < .01) { p.stop(); players.delete(id); } };
  use(0, S.music, Math.hypot(me.x - 21, me.z + 14)); for (const [id, d] of W.data) { if (!d.music?.on && !players.has(id)) continue; const b = d.p.find(p => p[1] === MUSICBOX), hm = W.homes.get(id); if (!hm) continue; const [x, z] = b ? W.toWorld(hm, b[2] / 2, b[4] / 2) : [1e6, 1e6]; use(id, b ? d.music : null, Math.hypot(me.x - x, me.z - z) * 1.6); }
}
if (store.get('vol') !== null) snd.volume(store.get('vol') / 100);
document.fonts?.load('700 30px Overpass').finally(() => { W.board(T('What brings you here?')); W.r.setAnimationLoop(tick); if (travelling && /^https?:\/\//.test(travelling)) { travel(travelling); } net.open(); });
navigator.xr?.isSessionSupported?.('immersive-vr').then(y => S.vr = y).catch(() => {});
window.duskgreen = { soc, pl, sk, sh, gd, wx, setView, open_you: t => openYou(t || 'look'), open_home: () => openHome(), lang, missing: () => [...missing], setLang: useLang, S, W, me, cam, net, keys, get build() { return build_; }, KINDS }; // for the curious, and the tests
