const CACHE_NAME = 'global-finans-v2';
const ASSETS = [
  '/',
  '/index.html',
  '/products.html',
  '/detail.html',
  '/about.html',
  '/contact.html',
  '/offline.html',
  '/js/app.js',
  '/data/sample.json',
  'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css',
  'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js'
];

self.addEventListener('install', (evt) => {
  evt.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('fetch', (evt) => {
  evt.respondWith(
    fetch(evt.request)
      .catch(() => {
        return caches.match(evt.request).then((res) => {
          if (res) return res;
          if (evt.request.mode === 'navigate') return caches.match('/offline.html');
        });
      })
  );
});