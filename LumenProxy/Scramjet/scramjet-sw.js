/* Lumen Scramjet service worker — PoxeyX1 controller + Safari-safe body transfer helpers */
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('message', function (event) {
  var d = event.data || {};
  if (d.type === 'SKIP_WAITING') self.skipWaiting();
  if (d.type === 'CLAIM') {
    try { self.clients.claim(); } catch (e) {}
  }
});

try {
  importScripts('/Scramjet/Controller/controller.sw.js');
} catch (err) {
  console.error('[scramjet-sw] controller.sw.js failed', err);
}

// Minimal route: let controller handle if present
self.addEventListener('fetch', function (event) {
  try {
    if (typeof $scramjetController !== 'undefined' && $scramjetController && typeof $scramjetController.shouldRoute === 'function') {
      if ($scramjetController.shouldRoute(event)) {
        event.respondWith($scramjetController.route(event));
      }
    }
  } catch (e) {
    console.error('[scramjet-sw] route error', e);
  }
});
