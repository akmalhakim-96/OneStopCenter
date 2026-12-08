// Service worker: app works offline and opens instantly.
// Bump VERSION whenever app files change so phones fetch the new version.
const VERSION = 'osc-2.0'; // keep in step with APP_VERSION in app.js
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
