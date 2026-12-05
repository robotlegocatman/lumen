/* plain-feather: serves Lumen straight from the GitHub repo, so a push to GitHub updates the site.
 *
 * Every request maps to a file in robotlegocatman/lumen (branch main) on raw.githubusercontent.com.
 * GitHub labels every file text/plain and adds headers that block pages, so this Worker sets the
 * right content type from the file extension and drops those headers. Responses are cached at
 * Cloudflare's edge for CACHE_SECONDS, so GitHub sees few requests; a push shows up within ~5 minutes.
 * If GitHub can't be reached, the same file is tried from jsDelivr.
 *
 * Paths behave like the old static-assets Worker:
 *   /folder        -> 307 to /folder/      (when /folder/index.html exists)
 *   /folder/index.html -> 307 to /folder/
 *   /folder/       -> /folder/index.html
 */

const REPO = 'robotlegocatman/lumen';
const BRANCH = 'main';
const ORIGINS = [
  `https://raw.githubusercontent.com/${REPO}/${BRANCH}`,
  `https://cdn.jsdelivr.net/gh/${REPO}@${BRANCH}`
];
const CACHE_SECONDS = 300;

const TYPES = {
  html: 'text/html; charset=utf-8', htm: 'text/html; charset=utf-8',
  js: 'text/javascript; charset=utf-8', mjs: 'text/javascript; charset=utf-8', cjs: 'text/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8', json: 'application/json; charset=utf-8', map: 'application/json; charset=utf-8',
  txt: 'text/plain; charset=utf-8', md: 'text/plain; charset=utf-8', xml: 'application/xml',
  wasm: 'application/wasm', svg: 'image/svg+xml',
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', avif: 'image/avif', ico: 'image/x-icon',
  mp3: 'audio/mpeg', ogg: 'audio/ogg', wav: 'audio/wav', m4a: 'audio/mp4',
  mp4: 'video/mp4', webm: 'video/webm',
  woff: 'font/woff', woff2: 'font/woff2', ttf: 'font/ttf', otf: 'font/otf'
};

// Headers worth passing on from GitHub; everything else (its CSP sandbox, X-Frame-Options: deny, ...) is dropped.
const KEEP = ['etag', 'last-modified', 'content-range', 'accept-ranges'];

export default {
  async fetch(request) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, HEAD' } });
    }
    const url = new URL(request.url);
    let path;
    try { path = decodeURIComponent(url.pathname); } catch { return notFound(); }
    if (path.includes('/../') || path.endsWith('/..')) return notFound();

    if (path.endsWith('/index.html')) return redirect(url, path.slice(0, -'index.html'.length));

    const file = path.endsWith('/') ? path + 'index.html' : path;
    let res = await getFile(file, request);

    // "/LumenProxy" with no slash: send to "/LumenProxy/" if that folder has an index.html.
    if (res.status === 404 && !path.endsWith('/') && !/\.[a-z0-9]+$/i.test(path)) {
      const dir = await getFile(path + '/index.html', request, 'HEAD');
      if (dir.ok) return redirect(url, path + '/');
    }
    return res;
  }
};

async function getFile(file, request, method = request.method) {
  const encoded = file.split('/').map(encodeURIComponent).join('/');
  const headers = {};
  const range = request.headers.get('range');
  if (range) headers.range = range;

  let upstream = null;
  for (const origin of ORIGINS) {
    try {
      upstream = await fetch(origin + encoded, {
        method,
        headers,
        cf: { cacheTtl: CACHE_SECONDS, cacheEverything: true }
      });
      if (upstream.ok || upstream.status === 206 || upstream.status === 404) break; // a real answer
    } catch (err) {
      upstream = null; // network error: try the next origin
    }
  }
  if (!upstream) return new Response('Lumen could not reach GitHub right now. Try again in a minute.', { status: 502, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  if (upstream.status === 404) return notFound();
  if (!upstream.ok && upstream.status !== 206) {
    return new Response('Lumen could not load this file from GitHub (' + upstream.status + ').', { status: 502, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  }

  const out = new Headers();
  for (const k of KEEP) { const v = upstream.headers.get(k); if (v) out.set(k, v); }
  const m = /\.([a-z0-9]+)$/i.exec(file);
  out.set('content-type', (m && TYPES[m[1].toLowerCase()]) || 'application/octet-stream');
  out.set('cache-control', 'public, max-age=0, must-revalidate');
  return new Response(method === 'HEAD' ? null : upstream.body, { status: upstream.status, headers: out });
}

function redirect(url, path) {
  return new Response(null, { status: 307, headers: { location: path.split('/').map(encodeURIComponent).join('/') + url.search } });
}

function notFound() {
  return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
