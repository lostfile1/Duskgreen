// People's own models, and homes claimed as an empty lot. Run from web/ after building:
//   CHROME=/usr/bin/google-chrome node test/models.mjs ../duskgreen
import { chromium } from 'playwright'; import { spawn } from 'node:child_process'; import { mkdtempSync, writeFileSync, readdirSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join, resolve } from 'node:path'; import { glb, vrm } from './tiny.mjs';
const sleep = ms => new Promise(r => setTimeout(r, ms)), U = 'http://localhost:8432/'; let failed = 0; const ok = (n, v) => { console.log(v ? 'ok  ' : 'FAIL', n); if (!v) failed++; };
const dir = mkdtempSync(join(tmpdir(), 'town-')), f = (n, b) => { const p = join(dir, n); writeFileSync(p, b); return p; };
const files = { vrm: f('stick.vrm', vrm()), only: f('only.vrm', vrm({ name: 'Private', avatarPermission: 'onlyAuthor' })), glb: f('pyramid.glb', glb()), junk: f('junk.glb', 'this is not a model'), far: f('far.glb', glb({ images: [{ uri: 'https://example.com/a.png' }] })) };
const town = spawn(resolve(process.argv[2] || '../duskgreen'), ['-addr', ':8432', '-data', join(dir, 'data')]); let said = ''; await new Promise((y, n) => { town.stdout.on('data', d => { said += d; if (/code:\s+\w+/.test(said)) y(); }); town.on('exit', () => n(new Error('the town did not start'))); });
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = async () => { const c = await b.newContext({ viewport: { width: 1000, height: 700 }, locale: 'en-US' }), p = await c.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.stack || e.message)); return p; };
const enter = async (p, name) => { await p.goto(U); await p.fill('#nm', name); await p.waitForFunction(() => !document.querySelector('#go').disabled); await p.click('#go'); await p.waitForFunction(() => window.duskgreen?.S.in); };
try {
  const S = (P, fn, a) => P.evaluate(fn, a), send = (P, m) => S(P, m => duskgreen.net.send(m), m), shut = P => S(P, () => { document.querySelector('#sheet header button')?.click(); document.querySelectorAll('.dialog').forEach(d => d.remove()); });
  const until = async (P, fn, a, ms = 20000) => { try { await P.waitForFunction(fn, a, { timeout: ms }); return true; } catch { return false; } };
  const wear = async (P, file) => { await S(P, () => duskgreen.open_you()); await P.waitForSelector('#mf', { state: 'attached' }); await P.setInputFiles('#mf', file); };
  const seen = (P, name) => until(P, n => [...duskgreen.S.people.values()].some(p => p.n === n && p.av?.skin), name), unseen = (P, name) => until(P, n => [...duskgreen.S.people.values()].some(p => p.n === n && p.av && !p.av.skin), name);
  const p = await page(), q = await page(); await enter(p, 'Ada'); await enter(q, 'Ben'); await send(p, { t: 'host', a: 'claim', m: said.match(/code:\s+(\w+)/)[1] }); await sleep(400);

  // an empty lot
  await send(q, { t: 'claim', v: -1 }); ok('a home can be claimed as an empty lot', await until(q, () => duskgreen.S.home && duskgreen.W.data.get(duskgreen.S.home)?.p.length === 0));
  const lot = await S(q, () => duskgreen.S.home); await send(q, { t: 'piece', id: lot, a: 'add', p: [0, 16, 2, 0, 2, 0, 3] }); ok('and built on from nothing', await until(q, () => duskgreen.W.data.get(duskgreen.S.home)?.p.length === 1));
  await S(p, () => duskgreen.open_home()); await sleep(500); ok('the picker offers the empty lot', await p.locator('.houses button:has-text("Empty lot")').count() === 1); await shut(p);

  await send(q, { t: 'go', k: '' }); await sleep(600);
  // a VRM
  await wear(p, files.vrm); ok('a VRM is worn', await until(p, () => duskgreen.me.av.skin?.kind === 'vrm' && duskgreen.S.mdl)); await shut(p);
  ok('the file is kept by the town', await until(p, () => true) && await (async () => { for (let i = 0; i < 40; i++) { try { if (readdirSync(join(dir, 'data', 'models')).length === 1) return true; } catch { } await sleep(250); } return false; })());
  ok('others see it', await seen(q, 'Ada'));
  const r = await fetch(U + 'model/' + await S(p, () => duskgreen.S.mdl)); ok('it is served as a download and nothing else', r.ok && r.headers.get('x-content-type-options') === 'nosniff' && /attachment/.test(r.headers.get('content-disposition') || '') && /sandbox/.test(r.headers.get('content-security-policy') || ''));
  for (const an of [0, 1, 2, 3, 4, 5, 6, 7]) await S(p, an => { const av = duskgreen.me.av; av.emo = an; av.emoT = .2; for (let i = 0; i < 6; i++) av.step(.03, an); }, an); ok('it moves through every pose', !p.errs.length);
  // a plain GLB
  await wear(q, files.glb); ok('a plain GLB is worn', await until(q, () => duskgreen.me.av.skin?.kind === 'glb')); await shut(q); ok('others see that too', await seen(p, 'Ben'));
  ok('a model is brought to the standard height', await S(q, () => Math.abs(duskgreen.me.av.h / (1.8 * duskgreen.me.av.s0) - 1) < .01));
  // choosing not to look
  await S(q, () => duskgreen.sk.show(false)); ok('anyone can hide other people’s models', await unseen(q, 'Ada')); await S(q, () => duskgreen.sk.show(true)); ok('and show them again', await seen(q, 'Ada'));
  const ada = await S(q, () => [...duskgreen.S.people.values()].find(p => p.n === 'Ada').h); await S(q, h => duskgreen.sk.setPlain(h, true), ada); ok('or hide one person’s', await unseen(q, 'Ada')); await S(q, h => duskgreen.sk.setPlain(h, false), ada);
  // files that are refused
  await wear(q, files.junk); ok('a file that is not a model is refused', await until(q, () => /not a GLB or VRM/.test(document.querySelector('#toast').textContent)));
  await wear(q, files.far); ok('a model that reaches for other files is refused', await until(q, () => /other files/.test(document.querySelector('#toast').textContent)));
  await wear(q, files.only); ok('a licence for the author only is pointed out', await until(q, () => /only its author/.test(document.querySelector('.dialog')?.textContent || ''))); await shut(q); ok('and nothing changes unless they go on', await S(q, () => duskgreen.me.av.skin?.kind === 'glb'));
  const up = await fetch(U + 'model?t=nonsense', { method: 'POST', body: glb() }); ok('nothing can be uploaded without being asked for', up.status >= 400);
  // coming back
  await enter(p, 'Ada'); ok('the model is still on after coming back', await until(p, () => duskgreen.me.av.skin?.kind === 'vrm'));
  // the host
  const ben = await S(p, () => [...duskgreen.S.people.values()].find(p => p.n === 'Ben').h); await send(p, { t: 'host', a: 'unmodel', h: ben });
  ok('the host can take a model out', await until(q, () => !duskgreen.S.mdl && !duskgreen.me.av.skin) && await unseen(p, 'Ben'));
  await wear(q, files.glb); await sleep(1500); await shut(q); ok('and it cannot be put back', await until(q, () => !duskgreen.S.mdl && !duskgreen.me.av.skin));
  await send(p, { t: 'host', a: 'models', on: false }); ok('the host can switch own models off', await until(p, () => !duskgreen.me.av.skin && !duskgreen.sk.can()) && await unseen(q, 'Ada'));
  await S(p, () => duskgreen.open_you()); await sleep(400); ok('then nobody is offered one', await p.locator('#mf').count() === 0); await shut(p);
  await send(p, { t: 'host', a: 'models', on: true }); ok('and on again', await until(p, () => duskgreen.me.av.skin?.kind === 'vrm') && await seen(q, 'Ada'));
  // the menus
  const dockIs = id => S(q, id => document.querySelector(`#dock [data-id=${id}]`).click(), id), txt = () => q.textContent('#sheet'), tab = async n => { await q.locator('.tabs button').nth(n).click(); await sleep(250); };
  ok('the dock has five places to go', await S(q, () => [...document.querySelectorAll('#dock button')].map(b => b.dataset.id).join()) === 'now,people,chat,home,you');
  await dockIs('now'); await sleep(300); ok('Explore opens on things to do', /Go fishing/.test(await txt())); await tab(1); ok('then places', /The drawing wall/.test(await txt())); await tab(2); ok('then plans', /Plan something/.test(await txt()) && await S(q, () => document.querySelector('#dock [data-id=now]').classList.contains('on')));
  await dockIs('chat'); await sleep(250); ok('Chat opens the message box and closes the panel', await S(q, () => !document.querySelector('#say').hidden && document.querySelector('#sheet').hidden && document.activeElement.id === 'msg')); await dockIs('chat'); ok('and closes it again', await S(q, () => document.querySelector('#say').hidden));
  await dockIs('you'); await sleep(250); ok('You opens on your look', /Surprise me/.test(await txt())); await tab(1); ok('settings', await q.locator('#lg').count() === 1); await tab(2); ok('account', /Your key/.test(await txt()) && await q.locator('#yn').count() === 1); await tab(3); ok('host', await q.locator('#hc').count() === 1);
  await dockIs('home'); await sleep(300); await S(q, () => [...document.querySelectorAll('#sheet button')].find(b => b.textContent === 'Build').click()); { const went = await until(q, () => !!duskgreen.build, null, 25000); ok('Build works from anywhere', went); if (!went) console.log(await S(q, () => ({ home: duskgreen.S.home, at: duskgreen.W.homeAt(duskgreen.me.x, duskgreen.me.z, 6)?.id, xz: [duskgreen.me.x, duskgreen.me.z], h: (({ x, z }) => [x, z])(duskgreen.W.homes.get(duskgreen.S.home) || {}), data: !!duskgreen.W.data.get(duskgreen.S.home), sheet: document.querySelector('#sheet').hidden, toast: document.querySelector('#toast').textContent, game: !!duskgreen.soc.game }))); } await q.keyboard.press('Escape'); await sleep(200);
  for (const P of [p, q]) ok('no errors in the page', !P.errs.length), P.errs.length && console.log([...new Set(P.errs)]);
} catch (e) { failed++; console.error(e); } finally { await b.close(); town.kill(); }
process.exit(failed ? 1 : 0);
