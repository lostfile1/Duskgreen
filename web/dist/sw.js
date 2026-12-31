// Shows notifications while the page is closed. It stores nothing and never
// touches the page's own traffic.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let m = {}; try { m = e.data.json(); } catch { /* show the plain one below */ }
  e.waitUntil(self.registration.showNotification(m.title || 'Porchlight', { body: m.body || 'Something is happening in town.', icon: 'icon-192.png', badge: 'icon-192.png', tag: 'k' + (m.k || 0) + (m.title || ''), data: { home: m.home | 0 } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const home = e.notification.data?.home;
  e.waitUntil((async () => { const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true }); for (const c of cs) if ('focus' in c) return c.focus(); return self.clients.openWindow('./' + (home ? '#visit=' + home : '')); })());
});
