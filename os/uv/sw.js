/* UV service worker entry – place at /uv/sw.js
 * Works with both older and newer Ultraviolet builds.
 */
try {
  importScripts('uv.bundle.js');
  importScripts('uv.config.js');
} catch (e) {
  console.error('[uv sw] failed to import bundle/config', e);
}

// Newer UV: uv.sw.js defines UVServiceWorker class only
// Older UV: uv.sw.js may already set up fetch – import carefully
try {
  importScripts('uv.sw.js');
} catch (e) {
  console.error('[uv sw] failed to import uv.sw.js', e);
}

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// Only attach fetch if we have UVServiceWorker and it isn't already handled
try {
  if (typeof UVServiceWorker === 'function') {
    const uv = new UVServiceWorker();
    self.addEventListener('fetch', (event) => {
      event.respondWith(
        (async () => {
          try {
            if (typeof uv.route === 'function') {
              if (uv.route(event)) return await uv.fetch(event);
              return await fetch(event.request);
            }
            return await uv.fetch(event);
          } catch (err) {
            console.error('[uv sw] fetch error', err);
            return new Response('UV proxy error: ' + (err && err.message ? err.message : String(err)), {
              status: 500,
              headers: { 'Content-Type': 'text/plain' }
            });
          }
        })()
      );
    });
  } else {
    console.error('[uv sw] UVServiceWorker is not defined – check uv.sw.js');
  }
} catch (e) {
  console.error('[uv sw] setup failed', e);
}
