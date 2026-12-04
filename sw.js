/* Trackie moved to https://enjelz.github.io/trackie/.
   This replaces the old offline service worker: it clears the old offline copy and reloads open
   windows, so they land on the "Trackie has moved" page (index.html), which forwards them. */
const VERSION = 'moved';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('budget-tracker-')).map((k) => caches.delete(k)));
    await self.clients.claim();
    for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url).catch(() => {});
  })());
});
// No fetch handler: every request goes straight to the network.
