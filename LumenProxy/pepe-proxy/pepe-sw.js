/* Lumen Pepe service worker (scope: pepe-proxy/service/).
 * Ultraviolet v3 with the Pepe prefix; requests go to bare-mux, which sends them over Wisp using the Epoxy transport.
 */
importScripts('../uv/uv.bundle.js', 'pepe-uv.config.js', '../uv/uv.sw.js');

const uv = new UVServiceWorker();

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (event) => {
    if (!uv.route(event)) return;
    event.respondWith(uv.fetch(event));
});
