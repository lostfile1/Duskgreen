// The town shop, the pets that come from it, and who is wearing what.
import { h, toast, ask } from './ui.js';
import { T, plural } from './i18n.js';
import { label } from './world.js';
import { Pet, PETS } from './pets.js';

export function shop(X, hidden) {
  const { S, W, me, net, cam } = X; let tab = 'wear', trying = null, tryPet = null;
  const names = () => ({ party: T('Party hat'), straw: T('Straw hat'), flowers: T('Flower crown'), top: T('Top hat'), phones: T('Headphones'), wizard: T('Wizard hat'), crown: T('Crown'), glasses: T('Sunglasses'), scarf: T('Striped scarf'), bow: T('Bow tie'),
    pack: T('Green backpack'), cape: T('Cape'), wings: T('Golden wings'), balloon: T('Balloon'), lantern: T('Lantern'), slime: T('Slime'), duck: T('Duck'), rabbit: T('Rabbit'), cat: T('Cat|pet'), dog: T('Dog'), fox: T('Fox|pet'), owl: T('Owl'), robot: T('Little robot'),
    k63: T('Telescope'), k64: T('Aquarium'), k65: T('Grandfather clock'), k66: T('Disco ball'), k67: T('Arcade cabinet'), k68: T('Garden fountain'), k69: T('Hot tub'), k70: T('Grand piano') });
  const slots = () => ({ head: T('On your head'), face: T('On your face'), neck: T('Round your neck'), back: T('On your back'), hand: T('In your hand') });
  const has = id => S.has?.includes(id), slotOf = id => S.shop.find(i => i.id === id)?.slot;
  const B = X.B, item = X.item;
  function dress() { const w = trying ? [...S.wear.filter(id => slotOf(id) !== slotOf(trying)), trying] : S.wear; me.av.setWear(w || []); }
  function buy(it, n) { ask(T`Buy ${n} for ${plural(it.price, 'candle')}?`, T('Buy'), () => { trying = tryPet = null; net.send({ t: 'shop', a: 'buy', k: it.id }); }); }
  function open() {
    if (!S.shop) return; const N = names(), cost = it => T`${plural(it.price, 'candle')}`, try_ = it => B(trying === it.id || tryPet === it.id ? T('Trying') : T('Try'), () => { if (it.slot === 'pet') tryPet = tryPet === it.id ? null : it.id; else trying = trying === it.id ? null : it.id; dress(); open(); }, trying === it.id || tryPet === it.id ? 'on' : 'quiet');
    const of = s => S.shop.filter(i => i.slot === s); let body;
    if (tab === 'wear') body = Object.entries(slots()).flatMap(([s, title]) => [h('h3', {}, title), h('ul', {}, ...of(s).map(it => { const on = S.wear.includes(it.id); return has(it.id) ? item(N[it.id], on ? T('You are wearing it') : T('Yours'), B(on ? T('Take off') : T('Put on'), () => net.send({ t: 'shop', a: 'wear', k: it.id, on: !on }), on ? 'on' : '')) : item(N[it.id], cost(it), try_(it), B(T('Buy'), () => buy(it, N[it.id]))); }))]);
    if (tab === 'pets') { const nm = h('input', { id: 'petn', maxLength: 16, value: S.petn || '', placeholder: T('Its name'), 'aria-label': T('Its name'), onchange: e => net.send({ t: 'shop', a: 'petname', n: e.target.value }) });
      body = [h('p', { class: 'dim' }, T('A pet follows you around town, and everyone can see it.')), h('ul', {}, ...of('pet').map(it => { const on = S.pet === it.id; return has(it.id) ? item(N[it.id], on ? T('With you') : T('At home'), B(on ? T('Send home') : T('Bring along'), () => net.send({ t: 'shop', a: 'pet', k: on ? '' : it.id }), on ? 'on' : '')) : item(N[it.id], cost(it), try_(it), B(T('Buy'), () => buy(it, N[it.id]))); })), S.pet ? [h('label', { htmlFor: 'petn' }, T('Its name')), nm] : null]; }
    if (tab === 'home') { const TH = X.thumbs(); body = [h('p', { class: 'dim' }, T('Once bought, these are in Build under Shop, and you can place as many as you like.')), h('ul', {}, ...of('home').map(it => h('li', {}, h('img', { class: 'pic', alt: '', src: TH[it.kind] }), h('span', {}, N[it.id], h('small', {}, has(it.id) ? T('Yours') : cost(it))), has(it.id) ? null : B(T('Buy'), () => buy(it, N[it.id])))))]; }
    cam.face = tab !== 'home';
    X.open('shop', T('The shop'), [h('p', {}, h('b', {}, T`You have ${plural(S.coins, 'candle')}.`), ' ', h('span', { class: 'dim' }, T('Candles are earned in town and never sold.'))), body],
      { tab, short: tab !== 'home', tabs: [['wear', T('To wear'), () => go('wear')], ['pets', T('Pets'), () => go('pets')], ['home', T('Furniture'), () => go('home')]] });
  }
  const go = t => { tab = t; trying = tryPet = null; dress(); open(); };
  // pets: mine, and those of the people drawn near me
  const pets = new Map();
  function petFor(key, kind, name) {
    let p = pets.get(key); if (p && p.kind !== kind) { p.tag?.drop(); p.drop(); pets.delete(key); p = null; }
    if (!p && kind && PETS[kind]) { p = new Pet(kind, W.body); W.scene.add(p.g); pets.set(key, p); }
    if (p && (p.nm || '') !== (name || '')) { p.tag?.drop(); p.tag = null; p.nm = name || ''; if (name) { p.tag = label([name], { size: 19, plate: false, fg: '#e3dcf2' }); W.scene.add(p.tag); } }
    return p;
  }
  function step(dt) {
    if (trying || tryPet) { if (X.panel !== 'shop') { trying = tryPet = null; dress(); } }
    const mine = petFor('me', S.in ? tryPet || S.pet : '', tryPet ? '' : S.petn);
    if (mine) { mine.step(dt, me.x, me.y, me.z, me.av.g.rotation.y, !!me.sit); mine.g.visible = me.av.g.visible; if (mine.tag) mine.tag.visible = false; }
    for (const o of S.people.values()) { if (o.id === S.id) continue; const p = petFor(o.id, o.av && o.pet ? o.pet : '', o.petn); if (!p) continue;
      p.step(dt, o.x, o.y, o.z, o.av.g.rotation.y, o.an === 4); const see = o.av.g.visible && !hidden(o); p.g.visible = see;
      if (p.tag) { p.tag.visible = see && Math.hypot(o.x - me.x, o.z - me.z) < 9; p.tag.position.set(p.g.position.x, p.g.position.y + (p.fly ? .75 : .85), p.g.position.z); } }
    if (pets.size > S.people.size) for (const [k, p] of pets) if (k !== 'me' && !S.people.has(k)) { p.tag?.drop(); p.drop(); pets.delete(k); }
  }
  const take = m => { S.has = m.has || []; S.wear = m.wear || []; S.pet = m.pet || ''; S.petn = m.petn || ''; };
  const on = { shop(m) { take(m); S.coins = m.coins; trying = tryPet = null; dress(); X.refresh('shop'); } };
  return { on, open, step, names, welcome(m) { S.shop = m.shop || null; take(m); dress(); }, pets };
}
