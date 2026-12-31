// Service worker: app works offline and opens instantly.
// Bump VERSION whenever app files change so phones fetch the new version.
const VERSION = 'osc-3.0'; // keep in step with APP_VERSION in app.js
const SHELL = [
  './', 'index.html', 'styles.css', 'app.js', 'manifest.webmanifest',
  'assets/logo.png', 'assets/favicon.png', 'assets/icon-192.png', 'assets/icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // GitHub API, fonts: straight to network

  // Data files and pages: network first (always fresh), cache as fallback when offline.
  const fresh = url.pathname.includes('/data/') || req.mode === 'navigate' || /\.(js|css|html)$/.test(url.pathname);
  if (fresh) {
    e.respondWith(
      // 'no-cache' = always check GitHub for a newer file (never use a stale browser copy)
      fetch(req.mode === 'navigate' ? new Request(req.url, { cache: 'no-cache', credentials: 'same-origin' }) : new Request(req, { cache: 'no-cache' }))
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(VERSION).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('index.html')))
    );
    return;
  }
  // Images etc: cache first.
  e.respondWith(caches.match(req).then((r) => r || fetch(req)));
});

// Phone notifications: the push carries no text, so ask our Apps Script what to show.
self.addEventListener('push', (e) => {
  e.waitUntil((async () => {
    let n = {};
    try {
      const data = await (await fetch('data/links.json?push=' + Date.now(), { cache: 'no-store' })).json();
      const url = String((data.school || {}).notifUrl || '');
      if (/^https:\/\/script\.google\.com\//.test(url)) n = await (await fetch(url + '?action=notis', { cache: 'no-store' })).json();
    } catch { /* offline: show the general message */ }
    await self.registration.showNotification(n.tajuk || 'One Stop Center', {
      body: n.isi || 'Ada kemas kini baharu. Tekan untuk buka.', icon: 'assets/icon-192.png', badge: 'assets/favicon.png', tag: 'osc', renotify: true });
  })());
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => {
    const c = cs.find((x) => x.url.startsWith(self.registration.scope));
    return c ? c.focus().then((w) => w && w.navigate && w.navigate(self.registration.scope).catch(() => {})) : self.clients.openWindow(self.registration.scope);
  }));
});
