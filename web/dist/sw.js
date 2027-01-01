// Shows notifications while the page is closed, in the language the page left
// for it. It never touches the page's own traffic.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let m = {}; try { m = e.data.json(); } catch { /* show the plain one below */ }
  e.waitUntil((async () => {
    let W = {}; try { W = await (await (await caches.open('duskgreen')).match('words'))?.json() || {}; } catch { /* English */ }
    const say = (p, plain) => { if (!p) return W[plain] || plain; let i = 0; const k = p[0].replace(/%[sd]/g, () => `{${i++}}`); return (W[k] || k).replace(/\{(\d)\}/g, (_, i) => p[+i + 1] ?? ''); };
    await self.registration.showNotification(say(m.ti, m.title || 'Duskgreen'), { body: say(m.bo, m.body || 'Something is happening in town.'), icon: 'icon-192.png', badge: 'icon-192.png', tag: 'k' + (m.k || 0) + (m.title || ''), data: { home: m.home | 0 } });
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const home = e.notification.data?.home;
  e.waitUntil((async () => { const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true }); for (const c of cs) if ('focus' in c) return c.focus(); return self.clients.openWindow('./' + (home ? '#visit=' + home : '')); })());
});
