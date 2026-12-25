// Selalu ambil dari jaringan; cache hanya cadangan saat offline
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open('igd').then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request)));
});
