// Opens from the saved copy at once, and fetches a newer one for next time.
const NAME = 'nightglow-1', FILES = ['./', 'app.css', 'ui.js', 'nightglow.mjs', 'quotes.txt', 'zeet_logo.webp', 'manifest.webmanifest', 'icon-192.png'];
addEventListener('install', e => { skipWaiting(); e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES))); });
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('nightglow-') && n !== NAME).map(n => caches.delete(n)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(registration.scope)) return;
  e.respondWith(caches.open(NAME).then(async c => {
    const had = await c.match(e.request, { ignoreSearch: true });
    const fresh = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (had) { e.waitUntil(fresh.catch(() => {})); return had; } return fresh;
  }));
});
