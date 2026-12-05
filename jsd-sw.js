/* Lumen worker for the jsDelivr link (installed by go.svg).
 *
 * jsDelivr serves .html files as text/plain, so the browser would show Lumen's pages as text.
 * This worker fetches those files from jsDelivr and hands them back as text/html. Folder URLs
 * (ending in "/") get that folder's index.html. Every other file passes through untouched,
 * except ones jsDelivr labels plain text or octet-stream, which get the type their extension says.
 *
 * Lumen's own workers (LumenProxy/sj-sw.js, LumenProxy/gh-sw.js) have narrower scopes, so they
 * still handle their own folders. On the normal site (poop.skin) nothing registers this file.
 */
'use strict';

const BASE = new URL('./', self.location.href).pathname; // e.g. /gh/<user>/lumen@main/

const TYPES = {
  html: 'text/html; charset=utf-8', htm: 'text/html; charset=utf-8',
  js: 'text/javascript; charset=utf-8', mjs: 'text/javascript; charset=utf-8', cjs: 'text/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8', json: 'application/json', map: 'application/json',
  wasm: 'application/wasm', svg: 'image/svg+xml', xml: 'application/xml',
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', ico: 'image/x-icon',
  mp3: 'audio/mpeg', ogg: 'audio/ogg', wav: 'audio/wav', mp4: 'video/mp4', webm: 'video/webm',
  woff: 'font/woff', woff2: 'font/woff2', ttf: 'font/ttf', otf: 'font/otf'
};

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' && req.method !== 'HEAD') return;
  const u = new URL(req.url);
  if (u.origin !== self.location.origin || !u.pathname.startsWith(BASE)) return;

  let path = u.pathname;
  if (path.endsWith('/')) path += 'index.html';
  const m = /\.([a-z0-9]+)$/i.exec(path);
  const type = m && TYPES[m[1].toLowerCase()];
  if (!type) return;
  e.respondWith(serve(path + u.search, type, req));
});

async function serve(pathAndSearch, type, req) {
  const res = await fetch(pathAndSearch, { method: req.method, credentials: 'omit', redirect: 'follow' });
  const given = res.headers.get('content-type') || '';
  const wrong = /^text\/html/.test(type) ? !/^text\/html/i.test(given)
    : (!given || /^text\/plain|^application\/octet-stream/i.test(given));
  if (!res.ok || !wrong) return res;

  const headers = new Headers(res.headers);
  ['content-encoding', 'content-length', 'x-content-type-options'].forEach(h => headers.delete(h));
  headers.set('content-type', type);
  return new Response(req.method === 'HEAD' ? null : res.body, { status: res.status, statusText: res.statusText, headers });
}
