const CACHE_NAME = 'madina-shell-v40';
const APP_SHELL = [
  './', './index.html', './style.css', './app.js', './stories-content.js',
  './features.js', './school.js', './auth.js', './manifest.webmanifest',
  './apple-touch-icon.png?v=20261201-pwa-install-v2',
  './icon-192.png?v=20261201-pwa-install-v2',
  './icon.svg?v=20261201-pwa-install-v2'
];
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('push', event => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch (_) {
    payload = { body: event.data ? event.data.text() : '' };
  }
  const title = payload.title || 'Madrassah Al Madina';
  const options = {
    body: payload.body || 'Tu as une nouvelle notification.',
    icon: './icons/icon-192.png',
    badge: './icons/icon-192.png',
    data: { url: payload.url || './' },
    tag: payload.tag || 'madina-notification'
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const target = new URL(event.notification.data && event.notification.data.url || './', self.location.origin).href;
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const client of list) {
      if (client.url.startsWith(self.location.origin) && 'focus' in client) {
        client.navigate(target);
        return client.focus();
      }
    }
    return self.clients.openWindow(target);
  }));
});

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key.startsWith('madina-shell-') && key !== CACHE_NAME).map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.includes('/rest/') || url.pathname.includes('/auth/') || url.pathname.includes('/functions/')) return;
  // Toujours demander les fichiers de l'application au serveur en premier :
  // cela évite de servir une ancienne version après une longue absence.
  event.respondWith(fetch(request).then(response => {
    if (response && response.ok) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(request, copy)).catch(() => {});
    }
    return response;
  }).catch(async () => {
    const exact = await caches.match(request);
    if (exact) return exact;
    const fallback = await caches.match(url.pathname);
    if (fallback) return fallback;
    if (request.mode === 'navigate') return caches.match('./index.html');
    return Response.error();
  }));
});
