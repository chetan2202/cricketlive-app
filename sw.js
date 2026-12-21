// Replaces the service worker of the earlier CricketLive build published at this address. Browsers that
// still run the old one fetch this file, install it, and it removes the old offline cache, unregisters
// itself and reloads open tabs, so visitors get the current page. The lab itself has no service worker.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
      await self.registration.unregister();
      const tabs = await self.clients.matchAll({ type: 'window' });
      for (const tab of tabs) tab.navigate(tab.url);
    })(),
  );
});
