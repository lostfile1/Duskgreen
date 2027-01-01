// Things people do together: games on the green, clubs, and photos to share.
import * as THREE from 'three';
import { T, plural, said, lang, LANGS } from './i18n.js';
import { h, $, ago, toast, copy, ask, save } from './ui.js';
import { WALLPAL } from './world.js';
import { store } from './net.js';
import * as snd from './sound.js';

export function social(X) {
  const { S, W, me, cam, net, B, item, DEMO, others, now, goto_, open, closeSheet, refresh, form, stroke, link, line, dock } = X;
  const send = m => net.send(m);

  // ---- games ----
  const GAMES = {
    tag: ['Tag', 'One person is it. Touch someone and they are. Least time as it wins.'],
    seek: ['Hide and seek', 'Thirty seconds to hide. Whoever is found helps to look.'],
    draw: ['Draw and guess', 'Take turns drawing a word while the others guess it.'],
  };
  let G = null, G0 = 0, gname = '';
  const marks = new Map(), cone = new THREE.ConeGeometry(.17, .34, 4).rotateX(Math.PI), mat = new THREE.MeshBasicMaterial({ color: '#ffd27a' });
  const mine = () => G?.ps.find(p => p.h === S.h), playing = () => !!G?.in && G.ph !== 'over', left = () => Math.max(0, Math.ceil((G.left - (performance.now() - G0)) / 1000));
  const clock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  function game(m) {
    const was = G; G = m.k ? m : null; G0 = performance.now();
    if (G && !was && G.by !== S.h) { line('sys', '', T`${G.n} is starting a game: ${T(GAMES[G.k][0])}.`); snd.blip('bell'); }
    if (G && was?.ph !== G.ph && G.in) {
      if (G.ph !== 'lobby') { me.sit = null; me.pose = 0; }
      if (G.ph === 'hide') { closeSheet(); toast(mine().it ? T('You are looking. Count to thirty.') : T('Hide! They start looking in thirty seconds.')); snd.blip('good'); }
      if (G.ph === 'on' && G.k === 'tag') { closeSheet(); toast(mine().it ? T('You are it! Touch someone.') : T('Run! Stay on the green.')); snd.blip('good'); }
      if (G.ph === 'on' && G.k === 'seek') { toast(mine().it ? T('Go and find them.') : T('They are looking now. Keep still.')); snd.blip('bell'); }
      if (G.ph === 'over') { results(); snd.blip('goal'); }
    }
    if (G?.in && G.k === 'draw' && (G.ph === 'on' || G.ph === 'show')) drawPanel(was); else if (X.panel === 'gdraw') { closeSheet(); if (G?.ph === 'over') results(); }
    if (!G && X.panel === 'results') { /* let them read it */ }
    banner(); refresh('now');
  }
  function banner() {
    const e = $('#game'), show = G && (G.in ? G.ph !== 'over' && !(G.k === 'draw' && G.ph !== 'lobby') : G.ph === 'lobby'); e.hidden = !show; if (!show) return;
    const key = [G.k, G.ph, G.in, G.ps.length, G.by, mine()?.it, G.ps.filter(p => p.hid).length, lang.id].join();
    if (key !== banner.key) {
      banner.key = key; const m = mine(), b = h('b', {}), it = G.ps.find(p => p.it);
      const t = G.ph === 'lobby' ? [T(GAMES[G.k][0]), plural(G.ps.length, 'player')] : G.k === 'tag' ? [m.it ? T('You are it!') : T`${it?.n || ''} is it`, T('Stay on the green')] : G.ph === 'hide' ? [m.it ? T('Counting…') : T('Hide!'), ''] : [m.it ? T('Find them') : T('Hiding'), plural(G.ps.filter(p => p.hid).length, 'person still hidden', 'people still hidden')];
      e.replaceChildren(h('span', {}, h('b', {}, t[0]), t[1] ? h('small', {}, t[1]) : null), b, ...(G.in ? [G.ph === 'lobby' && G.by === S.h && G.ps.length > 1 ? B(T('Start'), () => send({ t: 'game', a: 'now' })) : null, B(T('Leave'), () => send({ t: 'game', a: 'leave' }), 'quiet')] : [B(T('Join'), () => send({ t: 'game', a: 'join' })), B(T('No thanks'), () => { e.hidden = true; G.no = true; }, 'quiet')]).filter(Boolean)); e.time = b;
    }
    if (G.no) e.hidden = true; e.time.textContent = clock(left());
  }
  function results() {
    const w = G.ps[0], unit = p => G.k === 'tag' ? T`${(p.s / 1000).toFixed(0)} s as it` : plural(p.s, 'point');
    open('results', T(GAMES[G.k][0]), [h('p', {}, G.ps.length < 2 ? T('Everyone else has left.') : w.h === S.h ? T('You won!') : T`${w.n} won.`), h('ul', {}, ...G.ps.map((p, i) => item(`${i + 1}. ${p.n}`, null, h('b', {}, unit(p))))), h('p', {}, B(T('Play again'), () => { closeSheet(); again(G?.k || gname); }), ' ', B(T('Another game'), openGames, 'quiet'))]); gname = G.k;
  }
  function again(k) { if (G && G.ph === 'over') { setTimeout(() => again(k), left() * 1000 + 400); return toast(T('Starting again in a moment.')); } if (G) return send({ t: 'game', a: 'join' }); send({ t: 'game', a: 'start', k }); }
  function openGames() {
    const alone = !others().length;
    open('games', T('Games'), [G && G.ph !== 'over' ? h('p', {}, G.ph === 'lobby' ? T`A game of ${T(GAMES[G.k][0])} is about to start.` : T`A game of ${T(GAMES[G.k][0])} is going on. You can join the next one.`) : null,
      h('ul', {}, ...Object.entries(GAMES).map(([k, [n, d]]) => item(T(n), T(d), B(T('Start'), () => { send({ t: 'game', a: 'start', k }); if (!alone) closeSheet(); })))),
      h('p', { class: 'dim' }, alone ? (DEMO ? T('These need two or more people, so they wait for a real town.') : T('These need at least two people. Send someone the link, and start one when they arrive.')) : T('Everyone in town is asked if they want to join.')), alone && !DEMO ? h('p', {}, B(T('Copy the link'), () => copy(link()))) : null]);
  }
  // Draw and guess. The panel is built once per turn and then only touched where something changed, so typing is never interrupted.
  const pen = { c: 1, r: 1 }; let P = null;
  function drawPanel(was) {
    const m = mine(), key = [G.turn, m.it, G.ph, !!G.word].join(), word = i => G.word?.[['en', 'es', 'fr', 'de', 'pt'].indexOf(lang.id)]?.split('|')[0];
    if (!P?.cv.isConnected || P.turn !== G.turn || P.it !== m.it) {
      const cv = P && P.turn === G.turn ? P.cv : h('canvas', { id: 'gdraw', width: 192, height: 96, 'aria-label': T('Drawing') }), x = cv.getContext('2d'); if (P?.turn !== G.turn) { x.fillStyle = WALLPAL[3]; x.fillRect(0, 0, 192, 96); }
      P = { cv, turn: G.turn, it: m.it, head: h('p', { class: 'word' }), log: h('div', { class: 'glog', role: 'log' }), who: h('div', { class: 'gps' }), time: h('b', {}), tools: h('div', {}) };
      cv.onpointerdown = cv.onpointermove = cv.onpointerup = cv.onpointercancel = null;
      const inp = h('input', { id: 'gg', maxLength: 40, autocomplete: 'off', placeholder: T('Your guess'), 'aria-label': T('Your guess') });
      if (m.it) { inkInput(cv); P.tools.append(h('div', { class: 'sw' }, ...WALLPAL.map((c, i) => h('button', { style: `background:${c}`, 'aria-label': T`Colour ${i + 1}`, class: i === pen.c ? 'on' : '', onclick: e => { pen.c = i; for (const b of e.target.parentNode.children) b.classList.toggle('on', b === e.target); } }))), h('div', { class: 'row', style: 'margin-top:8px' }, h('div', { class: 'seg' }, ...['Fine', 'Medium', 'Broad', 'Huge'].map((n, i) => B(T(n), e => { pen.r = [0, 1, 3, 6][i]; for (const b of e.target.parentNode.children) b.classList.toggle('on', b === e.target); }, [0, 1, 3, 6][i] === pen.r ? 'on' : ''))), B(T('Clear'), () => send({ t: 'game', a: 'clear' }), 'quiet'))); }
      else P.guess = h('form', { class: 'row', onsubmit: e => { e.preventDefault(); if (inp.value.trim()) send({ t: 'game', a: 'guess', m: inp.value.trim() }); inp.value = ''; } }, inp, h('button', {}, T('Guess')));
      open('gdraw', T('Draw and guess'), [h('div', { class: 'row' }, P.head, P.time), cv, P.tools, P.guess, P.log, P.who, B(T('Leave'), () => send({ t: 'game', a: 'leave' }), 'quiet')], { wide: true }); X.sheet.classList.add('tall'); if (P.guess && matchMedia('(pointer:fine)').matches) inp.focus();
    }
    if (P.key !== key) {
      P.key = key; const dr = G.ps.find(p => p.it)?.n || '', w = word(), bl = G.blank?.[['en', 'es', 'fr', 'de', 'pt'].indexOf(lang.id)];
      P.head.replaceChildren(...(G.ph === 'show' ? [T`It was: ${w}`] : m.it ? [T`Draw: ${w}`, G.swap ? B(T('Another word'), () => send({ t: 'game', a: 'swap' }), 'quiet') : ''] : m.got ? [T`Right! It is: ${w}`] : [T`${dr} is drawing.`, h('span', { class: 'blank' }, bl.replace(/_/g, '_ '))])); if (P.guess) P.guess.hidden = m.got || G.ph === 'show';
      if (G.ph === 'show') snd.blip('take');
    } else if (m.it && G.ph === 'on') { P.key = ''; if (P.n !== G.swap + word()) { P.n = G.swap + word(); return drawPanel(was); } P.key = key; }
    P.who.replaceChildren(...G.ps.map(p => h('span', { class: p.it ? 'it' : p.got ? 'got' : '' }, `${p.n} ${p.s}`)));
  }
  function inkInput(cv) {
    let last = null, buf = [], tm = 0; const x = cv.getContext('2d');
    const at = e => { const r = cv.getBoundingClientRect(); return [Math.max(0, Math.min(191, Math.floor((e.clientX - r.left) / r.width * 192))), Math.max(0, Math.min(95, Math.floor((e.clientY - r.top) / r.height * 96)))]; };
    const flush = () => { if (buf.length >= 2) { send({ t: 'game', a: 'ink', c: pen.c, r: pen.r, pts: buf }); buf = last ? buf.slice(-2) : []; } }, local = p => { x.fillStyle = WALLPAL[pen.c]; stroke(p, pen.r, (a, b) => x.fillRect(a, b, 1, 1)); };
    cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); last = at(e); buf = [...last]; local(last); flush(); clearInterval(tm); tm = setInterval(() => buf.length > 2 && flush(), 80); };
    cv.onpointermove = e => { if (!last) return; const p = at(e); if (p[0] === last[0] && p[1] === last[1]) return; local([...last, ...p]); last = p; buf.push(...p); if (buf.length >= 100) flush(); };
    cv.onpointerup = cv.onpointercancel = () => { clearInterval(tm); const l = last; last = null; if (buf.length > 2) flush(); buf = []; };
  }
  const on = {
    game,
    gink(m) { if (!P) return; const x = P.cv.getContext('2d'); if (m.clear) { x.fillStyle = WALLPAL[3]; x.fillRect(0, 0, 192, 96); return; } if (P.it) return; x.fillStyle = WALLPAL[m.c]; stroke(m.pts, m.r, (a, b) => x.fillRect(a, b, 1, 1)); },
    guess(m) { if (!P) return; P.log.append(h('p', { class: m.ok ? 'ok' : '' }, h('b', {}, m.n + ' '), m.ok ? T('got it!') : m.m)); while (P.log.children.length > 30) P.log.firstChild.remove(); P.log.scrollTop = 1e6; snd.blip(m.ok ? 'good' : 'chat'); },
    tagged(m) { toast(m.h === S.h ? T('You are it! Touch someone.') : T`${m.n} is it!`); snd.blip(m.h === S.h ? 'bell' : 'take'); },
    found(m) { toast(m.h === S.h ? T('Found! Now help to look.') : T`${m.by} found ${m.n}.`); snd.blip('take'); },
    clubs(m) { const f = !S.clubs; S.clubs = m.l; S.club = new Map(m.mine.map(c => [c.id, c])); if (m.since !== undefined) { S.unread = {}; for (const c of m.mine) { const n = c.chat.filter(x => x.at > m.since && x.f && x.f !== S.h).length; if (n) S.unread[c.id] = n; } } for (const id in S.unread) if (!S.club.has(+id)) delete S.unread[id]; X.chatTo(); dock(); refresh('people'); refresh('clubs'); refresh('club'); },
    clubsay(m) {
      S.club?.get(m.id)?.chat.push(m.m); const sys = !m.m.f; line('club', sys ? m.n : `${m.m.n} (${m.n})`, sys ? clubNews(m.m, m.n) : m.m.m); if (m.m.f !== S.h) snd.blip('chat');
      const l = $('#clog'); if (X.panel === 'club' && X.panelArg === m.id && l) { l.querySelector('.none')?.remove(); l.append(cline(m.m)); l.scrollTop = 1e6; } else if (!sys && m.m.f !== S.h) { S.unread[m.id] = (S.unread[m.id] || 0) + 1; dock(); refresh('people'); }
    },
  };
  // each frame
  const top = new THREE.Vector3();
  function step(t) {
    const want = new Map(); if (G && (G.ph === 'on' || G.ph === 'hide') && G.k !== 'draw') for (const p of G.ps) if (p.it) { const o = p.h === S.h ? me : S.people.get(p.id); if (o?.av?.g.visible || o === me) want.set(p.h, o); }
    for (const [k, o] of marks) if (!want.has(k)) { o.removeFromParent(); marks.delete(k); }
    for (const [k, o] of want) { let c = marks.get(k); if (!c) { c = new THREE.Mesh(cone, mat); W.scene.add(c); marks.set(k, c); } c.position.copy(top.set(o.x, o.y + o.av.h + (o === me ? .5 : .86) + Math.sin(t / 220) * .06, o.z)); c.rotation.y = t / 500; }
    const held = blind(); $('#count').hidden = !held; if (held) $('#count b').textContent = left();
  }
  setInterval(() => { if (G) { if (!$('#game').hidden || G.ph === 'lobby') banner(); if (P?.cv.isConnected) P.time.textContent = G.ph === 'on' ? clock(left()) : ''; } }, 250);
  const blind = () => G?.ph === 'hide' && !!mine()?.it;
  // Someone looking for people should not see their names through the bushes.
  const hidTag = p => G?.in && G.k === 'seek' && mine()?.it && !!G.ps.find(q => q.h === p.h)?.hid;

  // ---- clubs ----
  const clubNews = (m, n) => m.m === `${m.n} joined.` ? T`${m.n} joined.` : m.m === `${m.n} has a house now.` ? T`${m.n} has a house now.` : m.m;
  const cline = m => h('p', { class: m.f ? '' : 'sys' }, m.f ? h('b', {}, m.n + ' ') : null, m.f ? m.m : clubNews(m), h('small', {}, ' ' + ago(m.at, now())));
  const clubOf = id => S.clubs?.find(c => c.id === id), inClub = id => !!S.club?.has(id);
  function clubsPart() {
    const my = (S.clubs || []).filter(c => c.me), inv = (S.clubs || []).filter(c => c.inv && !c.me);
    return [h('h3', {}, T('Clubs')), inv.length ? h('ul', {}, ...inv.map(c => item(c.n, T('You are invited'), B(T('Join'), () => send({ t: 'club', a: 'join', id: c.id })), B(T('No'), () => send({ t: 'club', a: 'leave', id: c.id }), 'quiet')))) : null,
      my.length ? h('ul', {}, ...my.map(c => item(c.n, S.unread?.[c.id] ? plural(S.unread[c.id], 'new message') : T`${plural(c.c, 'member')}, ${c.on} here now`, B(T('Open'), () => openClub(c.id))))) : h('p', { class: 'dim' }, T('A few people with a house of their own, a chat that waits for you, and plans only you see.')),
      h('p', {}, B(my.length ? T('All clubs') : T('Find or start a club'), openClubs, 'quiet'))];
  }
  function openClubs() {
    if (X.panel !== 'clubs') send({ t: 'club', a: 'list' }); // others may have started some since
    const L = (S.clubs || []).filter(c => !c.me); open('clubs', T('Clubs'), [
      h('p', {}, B(T('Start a club'), () => { const n = h('input', { id: 'cn', maxLength: 32, placeholder: T('Night Gardeners') }), a = h('input', { id: 'ca', maxLength: 120, placeholder: T('What is it about?') }), f = h('input', { type: 'checkbox', id: 'cf', checked: true }); form(T('Start a club'), [n, h('div', { style: 'height:8px' }), a, h('label', { class: 'chk', htmlFor: 'cf' }, f, T('Anyone can join without asking'))], T('Start it'), () => { if (!n.value.trim()) { n.focus(); return false; } send({ t: 'club', a: 'found', n: n.value, m: a.value, on: f.checked }); X.open('clubs', T('Clubs'), h('p', {}, T('One moment…'))); setTimeout(() => { if (X.panel === 'clubs') { const c = S.clubs?.filter(c => c.me === 3).at(-1); c && c.n === n.value.trim() ? openClub(c.id) : openClubs(); } }, 600); }); })),
      L.length ? h('ul', {}, ...L.map(c => item(c.n, `${c.about ? c.about + '. ' : ''}${T`${plural(c.c, 'member')}, ${c.on} here now`}`, c.asked ? h('small', {}, T('Asked')) : B(c.free || c.inv ? T('Join') : T('Ask to join'), () => send({ t: 'club', a: 'join', id: c.id })), S.role ? B(T('Close|shut'), () => ask(T`Close ${c.n} for good? Its house and chat go too.`, T('Close it'), () => send({ t: 'club', a: 'close', id: c.id })), 'quiet') : null))) : h('p', { class: 'dim' }, T('There are no other clubs yet.'))]);
  }
  function openClub(id) {
    const c = clubOf(id), d = S.club?.get(id); if (!c || !d) return openClubs(); if (S.unread?.[id]) { delete S.unread[id]; dock(); }
    const keeper = c.me >= 2, hm = W.homes.get(c.house), i = h('input', { id: 'cm', maxLength: 400, autocomplete: 'off', placeholder: T('Write to the club'), 'aria-label': T('Write to the club') }), log = h('div', { id: 'clog', role: 'log' }, d.chat.length ? d.chat.map(cline) : h('p', { class: 'dim none' }, T('Nobody has said anything yet.')));
    const here = hm && W.homeAt(me.x, me.z)?.id === c.house, R = [null, null, T('Keeper'), T('Head')];
    open('club', c.n, [c.about ? h('p', { class: 'dim' }, c.about) : null, log, h('form', { class: 'row', onsubmit: e => { e.preventDefault(); if (i.value.trim()) send({ t: 'club', a: 'say', id, m: i.value }); i.value = ''; } }, i, h('button', {}, T('Send'))), h('p', { class: 'dim' }, T('The last hundred messages stay here for whoever was away.')),
      d.asks.length ? [h('h3', {}, T('Would like to join')), h('ul', {}, ...d.asks.map(a => item(a.n, null, B(T('Accept'), () => send({ t: 'club', a: 'yes', id, h: a.h })), B(T('No'), () => send({ t: 'club', a: 'no', id, h: a.h }), 'quiet'))))] : null,
      h('h3', {}, T('The house')), hm ? [h('div', { class: 'row', style: 'flex-wrap:wrap' }, here ? B(T('Build'), X.startBuild) : B(T('Go there'), () => goto_({ k: 'home', id: c.house })), B(T('Plan something'), () => X.openEvents(id), 'quiet'), keeper ? [B(T('Another building'), () => X.openRebuild(c.house), 'quiet'), B(T('Recent changes'), () => X.openHist(c.house), 'quiet')] : null), keeper ? [h('label', {}, T('Who can come in')), h('div', { class: 'seg' }, ...[T('Everyone'), T('Members')].map((n, v) => B(n, () => send({ t: 'home', a: 'access', id: c.house, v }), (hm.a ? 1 : 0) === v ? 'on' : '')))] : h('p', { class: 'dim' }, T('Everyone in the club can build here.'))]
        : keeper ? [h('p', { class: 'dim' }, T('Free, furnished, and everyone in the club can build in it.')), h('p', {}, B(T('Choose a house'), () => X.open('chouse', T('Choose a house'), X.housePicker(v => { send({ t: 'club', a: 'house', id, v }); openClub(id); }), { wide: true })))] : h('p', { class: 'dim' }, T('No house yet. A keeper can choose one.')),
      h('h3', {}, plural(d.members.length, 'member')), h('ul', {}, ...d.members.map(p => item(p.n + (p.h === S.h ? ` ${T('(you)')}` : ''), [R[p.r], p.on ? T('Here now') : null].filter(Boolean).join('. '), p.h !== S.h ? B(T('More'), () => member(c, p), 'quiet') : null))),
      keeper || c.free ? h('p', {}, B(T('Invite a friend'), () => { const fr = S.friends.f.filter(f => !d.members.some(p => p.h === f.h)); fr.length ? open('cinv', T('Invite a friend'), h('ul', {}, ...fr.map(f => item(f.n, null, B(T('Invite'), () => { send({ t: 'club', a: 'invite', id, h: f.h }); openClub(id); }))))) : toast(T('Make friends with someone first, then you can invite them.')); })) : null,
      keeper ? settings(c, id) : null, h('p', {}, B(T('Leave the club'), () => ask(d.members.length > 1 ? T`Leave ${c.n}?` : T`You are the last one in ${c.n}. If you leave it closes, and its house goes.`, T('Leave'), () => { send({ t: 'club', a: 'leave', id }); openClubs(); }), 'quiet'))], { arg: id }); log.scrollTop = 1e6;
  }
  function settings(c, id) { const n = h('input', { id: 'sn', maxLength: 32, value: c.n }), a = h('input', { id: 'sa', maxLength: 120, value: c.about }), f = h('input', { type: 'checkbox', id: 'sf', checked: c.free }); return h('details', {}, h('summary', {}, T('Settings')), h('label', { htmlFor: 'sn' }, T('Name')), n, h('label', { htmlFor: 'sa' }, T('What is it about?')), a, h('label', { class: 'chk', htmlFor: 'sf' }, f, T('Anyone can join without asking')), h('p', {}, B(T('Save'), () => { document.activeElement?.blur(); send({ t: 'club', a: 'set', id, n: n.value, m: a.value, on: f.checked }); }), ' ', c.me === 3 ? B(T('Close the club'), () => ask(T`Close ${c.n} for good? Its house and chat go too.`, T('Close it'), () => { send({ t: 'club', a: 'close', id }); openClubs(); }), 'quiet') : null)); }
  function member(c, p) {
    const s = (a, x) => () => { send({ t: 'club', id: c.id, h: p.h, a, ...x }); openClub(c.id); };
    open('member', p.n, [h('div', { class: 'seg', style: 'flex-direction:column' }, B(T('About them'), () => X.openPerson(p.h)), c.me === 3 ? B(p.r === 2 ? T('No longer a keeper') : T('Make them a keeper'), s('role', { v: p.r === 2 ? 1 : 2 })) : null, c.me === 3 ? B(T('Make them the head'), () => ask(T`Hand ${c.n} over to ${p.n}?`, T('Hand it over'), s('role', { v: 3 }))) : null, c.me > p.r && c.me >= 2 ? B(T('Remove from the club'), () => ask(T`Remove ${p.n} from ${c.n}?`, T('Remove'), s('out'))) : null), h('p', { class: 'dim' }, T('Keepers let people in and look after the house.')), h('p', {}, B(T('Back'), () => openClub(c.id), 'quiet'))]);
  }
  function inviteTo(H) { return (S.clubs || []).filter(c => (c.me >= 2 || c.me && c.free) && !S.club.get(c.id).members.some(p => p.h === H)).map(c => B(T`Invite to ${c.n}`, () => send({ t: 'club', a: 'invite', id: c.id, h: H }))); }

  // ---- photos ----
  // The picture is made here and goes nowhere unless you share it. The link
  // brings people to the spot it was taken from.
  function spotLink() {
    const hm = W.homeAt(me.x, me.z), r = v => +v.toFixed(2), p = {}; let x = me.x, z = me.z, y = cam.yaw;
    if (hm && hm.id !== 1) { p.visit = hm.id; [x, z] = W.local(hm, x, z); y -= hm.r; }
    p.at = [r(x), r(Math.max(0, me.y)), r(z), r(((y % 6.28319) + 6.28319) % 6.28319)].join(); if (S.role && S.staff.invite) p.invite = S.staff.invite;
    return location.origin + location.pathname + '#' + Object.entries(p).map(([k, v]) => k + '=' + encodeURIComponent(v).replaceAll('%2C', ',')).join('&');
  }
  async function shoot() {
    const hide = [], off = o => { if (o?.visible) { o.visible = false; hide.push(o); } }; for (const p of S.people.values()) { off(p.tag); off(p.bub); } for (const e of S.echoes) off(e.tag); off(me.bub); for (const m of marks.values()) off(m);
    const w = innerWidth, H = innerHeight, k = Math.min(2.5, 1920 / Math.max(w, H)), c = document.createElement('canvas'), bar = Math.round(Math.max(54, Math.min(w, H) * k * .075));
    try { W.cam.clearViewOffset(); W.r.setPixelRatio(k); W.r.setSize(w, H, false); W.cam.updateMatrixWorld(); W.r.render(W.scene, W.cam); c.width = W.r.domElement.width; c.height = W.r.domElement.height + bar; c.getContext('2d').drawImage(W.r.domElement, 0, 0); } finally { hide.forEach(o => o.visible = true); W.resize(); }
    const x = c.getContext('2d'), y = c.height - bar; x.fillStyle = '#17408b'; x.fillRect(0, y, c.width, bar); x.fillStyle = '#fdfdf8'; x.textBaseline = 'middle'; x.font = `800 ${bar * .46}px Overpass, sans-serif`; const hm = W.homeAt(me.x, me.z), t = hm && hm.id !== 1 ? `${hm.n}, ${S.town.name}` : S.town.name; x.fillText(t, bar * .4, y + bar * .54, c.width * .62); x.font = `500 ${bar * .34}px Overpass, sans-serif`; x.textAlign = 'right'; if (!DEMO) x.fillText(location.host, c.width - bar * .4, y + bar * .54, c.width * .3);
    return new Promise(r => c.toBlob(r, 'image/jpeg', .9));
  }
  async function photo() {
    if (X.building) return toast(T('Finish building first.')); closeSheet(); $('.dialog.photo')?.remove(); snd.blip('kick');
    const b = await shoot(); if (!b) return toast(T('The picture did not come out. Try again.')); const url = URL.createObjectURL(b), f = new File([b], 'duskgreen.jpg', { type: 'image/jpeg' }), l = spotLink(), done = () => { d.remove(); URL.revokeObjectURL(url); };
    const share = !DEMO && navigator.canShare?.({ files: [f] }), d = h('div', { class: 'dialog plate photo', role: 'dialog', 'aria-label': T('Your photo') }, h('img', { src: url, alt: T('Your photo') }), h('div', { class: 'row', style: 'flex-wrap:wrap' },
      share ? B(T('Share'), () => navigator.share({ files: [f], text: T`Come and find me in ${S.town.name}: ${l}` }).catch(e => { if (e.name !== 'AbortError') toast(T('Sharing did not work. Save it instead.')); })) : null, DEMO ? null : B(T('Save'), () => save('duskgreen.jpg', b, 'image/jpeg'), share ? 'quiet' : ''), DEMO ? null : B(T('Copy the link'), () => copy(l, T('Copied. It brings people to this very spot.')), 'quiet'),
      B(T('Face the camera'), () => { me.sit = null; me.yaw = cam.yaw; cam.pitch = Math.min(cam.pitch, .22); done(); setTimeout(photo, 450); }, 'quiet'), B(T('Close'), done, 'quiet')), DEMO ? h('p', { class: 'dim' }, T('Press and hold the picture to keep it.')) : h('p', { class: 'dim' }, T('Names are left out of the picture. The link opens the town right here.')));
    document.body.append(d);
  }
  return { on, step, openGames, openClub, openClubs, clubsPart, inviteTo, inClub, photo, spotLink, hidTag, blind, get game() { return G; }, playing, fast: () => G?.k === 'tag' && G.ph === 'on' && !!mine()?.it, GAMES, LANGS, said, store };
}
