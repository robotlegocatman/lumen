// Makes the small game pictures Lumen's Games page shows: LumenProxy/Scramjet/game-thumbs/.
//
//   cd tools/game-thumbs && npm i && npm run build        (then commit what changed and push)
//
// GN-Math's covers add up to over 350 MB (some are 10 MB each) for pictures shown about 170 px wide. This makes a small
// WebP of each cover and each CloudMoon icon, and joins them into a few pack files, so a browser can keep all of them
// after a handful of requests (see "game thumbnails" in LumenProxy/index.html).
//   index.json   {packs: [{file, size, items: [[key, start, length], ...]}]}   key: gn/<cover file>, or the icon's address
//   <hash>.bin   the WebPs, one after another. A changed pack gets a new name, so unchanged ones aren't downloaded again.
// Games added since the last build aren't in it: Lumen loads those pictures the old way (and keeps them too).
//
// They're in Scramjet/ because that folder is served by lumen-files (static files that don't count toward the
// Worker's daily requests) on every domain; a folder of its own would need new Worker routes on each one.
// COVERS=<folder>: use a copy of github.com/gn-math/covers instead of downloading each cover.
import { createHash, randomUUID } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const OUT = fileURLToPath(new URL('../../LumenProxy/Scramjet/game-thumbs/', import.meta.url));
const GN = 'https://raw.githubusercontent.com/gn-math/', PACK = 100;   // pictures per pack, in the order the page shows them
const get = async (url, headers) => { const r = await fetch(url, { headers, signal: AbortSignal.timeout(60e3) }); if (!r.ok) throw new Error('HTTP ' + r.status); return Buffer.from(await r.arrayBuffer()); };

async function covers() {
  const zones = JSON.parse(await get(GN + 'assets/main/zones.json'));
  const files = zones.filter(z => z.id !== -1).map(z => /^\{COVER_URL\}\/([^?#]+)$/.exec(z.cover || '')).filter(Boolean).map(m => m[1]);
  return [...new Set(files)].filter(f => /^[\w.-]+$/.test(f)).map(f => ({ key: 'gn/' + f, w: 320, h: 180, q: 70,
    load: () => process.env.COVERS ? readFileSync(join(process.env.COVERS, f)) : get(GN + 'covers/main/' + f) }));
}
async function icons() {
  const id = randomUUID(), site = 'https://web.cloudmoonapp.com';
  const j = JSON.parse(await get('https://api.prod.cloudmoonapp.com/game/guest_list?device_type=web&site=cm&query_uuid=' + id + '&device_id=' + id, { 'x-user-language': 'en', origin: site, referer: site + '/' }));
  return [...new Set(j.data.list.map(g => g.icon_url).filter(u => /^https:\/\//.test(u || '')))].map(u => ({ key: u, w: 144, h: 144, q: 75, load: () => get(u) }));
}

async function shrink(items) {
  const todo = [...items.entries()], out = [];
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let t; (t = todo.shift());) {
      const [i, p] = t;
      try {
        const data = await p.load();
        if ((await sharp(data).metadata()).pages > 1) continue;   // animated: Lumen shows the original
        // As small as still fills w x h (cards crop the rest), never bigger than it was.
        out[i] = { key: p.key, data: await sharp(data, { failOn: 'none' }).resize(p.w, p.h, { fit: 'outside', withoutEnlargement: true }).webp({ quality: p.q, effort: 6 }).toBuffer() };
      } catch (e) { console.log('skipped', p.key, e.message); }
    }
  }));
  return out.filter(Boolean);
}

const lists = await Promise.all([covers(), icons()]);
if (lists.some(l => l.length < 50)) throw new Error('a list looks too short: ' + lists.map(l => l.length));
const packs = [], files = new Map();
for (const list of lists) {
  const pics = await shrink(list);
  if (pics.length < list.length * 0.9) throw new Error('only ' + pics.length + ' of ' + list.length + ' pictures worked');
  for (let i = 0; i < pics.length; i += PACK) {
    const part = pics.slice(i, i + PACK), data = Buffer.concat(part.map(p => p.data));
    const file = createHash('sha256').update(data).digest('hex').slice(0, 16) + '.bin';
    let at = 0;
    packs.push({ file, size: data.length, items: part.map(p => { const e = [p.key, at, p.data.length]; at += p.data.length; return e; }) });
    files.set(file, data);
  }
}
mkdirSync(OUT, { recursive: true });
for (const f of readdirSync(OUT)) if (/^[0-9a-f]{16}\.bin$/.test(f) && !files.has(f)) rmSync(join(OUT, f));
for (const [f, data] of files) writeFileSync(join(OUT, f), data);
writeFileSync(join(OUT, 'index.json'), JSON.stringify({ packs }));
console.log(packs.reduce((n, p) => n + p.items.length, 0) + ' pictures in ' + packs.length + ' packs, ' + (packs.reduce((n, p) => n + p.size, 0) / 1e6).toFixed(1) + ' MB');
console.log(packs.map(p => p.items.length + ':' + Math.round(p.size / 1e3) + 'KB').join(' '));
