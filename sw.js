const CACHE_NAME = 'unit-converter-v3';
const urlsToCache = [
  './',
  './index.html',
  './styles.css',
  './scripts.js',
  './sw.js',
  './icons/apple-touch-icon.png',
  './favicon-32x32.png',
  './favicon-16x16.png',
  './favicon.ico',
  './manifest.json',
  // Choices.js (Select2 replacement)
  'https://cdn.jsdelivr.net/npm/choices.js/public/assets/styles/choices.min.css',
  'https://cdn.jsdelivr.net/npm/choices.js/public/assets/scripts/choices.min.js',
  // Google Fonts
  'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap',
  'https://fonts.gstatic.com/s/inter/v19/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7.woff2',
  // Google Tag Manager
  'https://www.googletagmanager.com/gtag/js?id=G-92XK2C4QE4',
];

// Install a service worker
self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) {
        console.log('Opened cache');
        try {
          return cache.addAll(urlsToCache);
        } catch {
          return Promise.all(urlsToCache.map(function (url) { cache.add(url); }));
        }
      })
  );
});

// Cache and return requests
self.addEventListener('fetch', function (event) {
  // For API requests, use a network-first strategy
  if (event.request.url.includes('api.exchangerate-api.com')) {
    event.respondWith(fetch(event.request).catch(function () { }));
    return;
  }

  // For all other requests, use a cache-first strategy
  event.respondWith(
    caches.match(event.request)
      .then(function (response) {
        if (response) {
          return response;
        }

        // Determine if request is same-origin
        const requestUrl = new URL(event.request.url);
        const sameOrigin = requestUrl.origin === self.location.origin;

        // If not same-origin, use no-cors mode
        const fetchRequest = sameOrigin
          ? event.request
          : new Request(event.request, { mode: 'no-cors' });

        return fetch(fetchRequest);
      })
  );
});

// Update a service worker
self.addEventListener('activate', function (event) {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(function (cacheNames) {
      return Promise.all(
        cacheNames.map(function (cacheName) {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});


// PWA Version Check Logic
self.addEventListener('message', async (event) => { console.log(event);
  if (event.data && event.data.type === 'CHECK_VERSION') {
    try {
      // Get the cached manifest
      const currentManifestResponse = await caches.match('./manifest.json');
      const currentManifest = currentManifestResponse ? await currentManifestResponse.json() : null;

      // Fetch the latest manifest
      const newManifestRes = await fetch('./manifest.json', { cache: 'no-cache' });
      const newManifest = await newManifestRes.json();

      if (currentManifest && newManifest && currentManifest.version !== newManifest.version) {
        console.log('New PWA version detected. Notifying client.');

        // Notify the page
        event.source.postMessage({ "type": 'UPDATE_AVAILABLE', "version": newManifest.version, "oldVersion": currentManifest.version});

        // Delete all caches
        const cacheNames = await caches.keys();
        await Promise.all(cacheNames.map(name => caches.delete(name)));

        // Optionally, trigger the clients to reload
        const allClients = await self.clients.matchAll({ includeUncontrolled: true });
        allClients.forEach(client => client.postMessage({ type: 'FORCE_RELOAD' }));
      }
    } catch (error) {
      console.error('Failed to check for new version:', error);
    }
  }
});

