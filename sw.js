
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open('mission-slot-v1').then((cache) => {
      return cache.addAll([
        'index.html',
        'manifest.json',
        'icon192.png',
        'icon512.png',
        'image_2.png'
      ]);
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
