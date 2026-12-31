// Wealth Atlas was once served from this root, and its service worker answered for every address of the site, other apps
// included. This one takes its place and removes itself. Keep it at this address: a browser that still has the old worker
// finds it only here.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => {
  event.waitUntil(
    (async () => {
      // Only the old root app's cache. The apps' own caches are on the same origin.
      await caches.delete(`workbox-precache-v2-${self.registration.scope}`);
      const tabs = await self.clients.matchAll({ type: 'window' });
      await self.registration.unregister();
      await Promise.allSettled(tabs.map(tab => tab.navigate(tab.url)));
    })()
  );
});
