// This app moved to /cak3d-aod/. Copies installed from the old address clear themselves and follow it there.
addEventListener('install', () => skipWaiting());
addEventListener('activate', e => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (n.startsWith('nightglow-')) await caches.delete(n);
  await registration.unregister();
  for (const c of await clients.matchAll({ type: 'window', includeUncontrolled: true })) if (new URL(c.url).pathname.startsWith('/nightglow')) c.navigate('/cak3d-aod/').catch(() => {});
})()));
