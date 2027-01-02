// The first minute: five small things to try, one at a time, and a few candles for finishing.
import { h, $, toast } from './ui.js';
import { T } from './i18n.js';
import { store } from './net.js';

export function guide(X) {
  const { S, me, cam, net } = X, box = $('#guide'), did = {}; let i = -1, base = null, timer = 0;
  const touch = matchMedia('(pointer:coarse)').matches, send = net.send.bind(net);
  net.send = m => { if (m?.t === 'emote') did.emote = true; if (m?.t === 'say' || m?.t === 'club') did.say = true; return send(m); };
  const steps = () => [
    [touch ? T('Drag the left half of the screen to walk.') : T('Walk with W A S D or the arrow keys.'), () => Math.hypot(me.x - base.x, me.z - base.z) > 5],
    [touch ? T('Drag the right half of the screen to look around.') : T('Hold the mouse button and drag to look around.'), () => Math.abs(cam.yaw - base.yaw) > .8],
    [T('Tap the smiley at the top and wave.'), () => did.emote],
    [T('Tap Chat and say hello.'), () => did.say],
    [T('Tap Home and take a free home. It stays yours.'), () => !!S.home]];
  function paint() { const L = steps(); box.replaceChildren(h('div', { class: 'dots', role: 'img', 'aria-label': T`Step ${i + 1} of ${L.length}` }, ...L.map((_, k) => h('i', { class: k < i ? 'done' : k === i ? 'now' : '' }))), h('p', {}, L[i][0]), h('button', { class: 'quiet', onclick: () => stop(false) }, T('Skip'))); box.hidden = false; }
  function next() { i++; base = { x: me.x, z: me.z, yaw: cam.yaw }; if (i >= steps().length) return stop(true); if (steps()[i][1]()) return next(); paint(); }
  function stop(done) { clearInterval(timer); timer = 0; box.hidden = true; i = -1; store.set('guide', '1'); if (done) { net.send({ t: 'guided' }); toast(T('That is the tour. Here are 5 candles to start you off.')); } }
  return {
    get on() { return i >= 0; },
    // the town says whether this person has done it before; a skip is remembered by this browser
    start(m) { if (timer || m.guided || store.get('guide')) return false; i = -1; did.emote = did.say = false; next(); if (i < 0) return false; timer = setInterval(() => { if (i >= 0 && S.in && steps()[i][1]()) next(); }, 350); return true; },
    repaint() { if (i >= 0) paint(); }, end() { if (timer) { clearInterval(timer); timer = 0; box.hidden = true; i = -1; } },
  };
}
