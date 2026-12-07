// OSC Admin (preview) service worker: network only, nothing is cached.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return; // data, API calls etc. go straight to the network
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<meta name="viewport" content="width=device-width"><p style="font-family:sans-serif;padding:24px">Tiada internet. Cuba lagi.</p>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
