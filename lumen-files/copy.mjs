// Copies Lumen's static files into dist/ for the lumen-files Worker (see cloudflare.config.ts), and writes their
// cache times to dist/_headers: the same as the router gave them (router/src/index.js, KEEP_AN_HOUR and
// KEEP_TEN_MINUTES in robotlegocatman/singlefile). Anything else is checked with the server every time (ETag).
// The Worker routes must cover exactly these paths (the PATHS list); a new folder here needs new routes too.
import { cpSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = fileURLToPath(new URL('./', import.meta.url));
const SRC = join(HERE, '..', 'LumenProxy');
const OUT = join(HERE, 'dist');
export const PATHS = ['sj-sw.js', 'gh-sw.js', 'push-sw.js', 'Scramjet', 'uv', 'baremux', 'libcurl', 'pepe-proxy'];

const AN_HOUR = /^\/LumenProxy\/(sj-sw\.js|Scramjet\/(scramjet(_bundled)?\.(js|mjs|wasm)|(Controller|transport)\/[\w.-]+\.m?js)|uv\/uv\.(bundle|client|handler|sw)\.js|pepe-proxy\/epoxy\/index\.mjs)$/;
const TEN_MINUTES = /^\/LumenProxy\/(Scramjet\/lumen-scramjet\.js|uv\/(lumen-uv|uv\.config)\.js|pepe-proxy\/(pepe|pepe-sw|pepe-uv\.config)\.js)$/;

rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'LumenProxy'), { recursive: true });
for (const p of PATHS) cpSync(join(SRC, p), join(OUT, 'LumenProxy', p), { recursive: true });

const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const f = join(dir, name);
    if (statSync(f).isDirectory()) walk(f); else files.push('/' + relative(OUT, f).split('\\').join('/'));
  }
})(join(OUT, 'LumenProxy'));

const rules = [];
for (const f of files.sort()) {
  const secs = AN_HOUR.test(f) ? 3600 : TEN_MINUTES.test(f) ? 600 : 0;
  if (secs) rules.push(`${f}\n  Cache-Control: public, max-age=${secs}`);
}
if (rules.length > 100) throw new Error('_headers allows 100 rules; there are ' + rules.length);
writeFileSync(join(OUT, '_headers'), rules.join('\n') + '\n');
writeFileSync(join(OUT, '.assetsignore'), '');   // serve everything copied (replaces cf's default ignore list)
console.log(`${files.length} files, ${rules.length} with cache times`);
