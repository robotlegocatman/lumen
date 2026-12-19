// Copies LumenProxy/ to the static Lumen mirrors: Oracle Object Storage buckets and the Azion storage bucket.
// Run by .github/workflows/mirror.yml on every push to main that changes LumenProxy/. Plain Node, no packages.
// Only files whose MD5 differs are uploaded; files no longer in the repo are deleted from the mirrors.
//
// Environment (GitHub secrets):
//   OCI_TENANCY, OCI_USER, OCI_FINGERPRINT, OCI_REGION, OCI_KEY (PEM)   a user that can only manage the buckets' objects
//   OCI_NAMESPACE, OCI_BUCKETS (comma separated)
//   AZION_S3_KEY, AZION_S3_SECRET, AZION_BUCKET, AZION_PREFIX            a storage key for that one bucket
// Any mirror whose settings are missing is skipped.
import { createHash, createHmac, createSign } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { extname, join } from 'node:path';

const ROOT = process.env.MIRROR_ROOT || process.cwd();
const DIR = 'LumenProxy';
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json', '.wasm': 'application/wasm', '.png': 'image/png',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8', '.md': 'text/plain; charset=utf-8'
};
const typeOf = f => TYPES[extname(f).toLowerCase()] || 'text/plain; charset=utf-8';
// Browsers keep the page 5 minutes and everything else an hour (fewer requests on Oracle's monthly allowance).
const cacheOf = f => /\.html$/i.test(f) ? 'public, max-age=300' : 'public, max-age=3600';

const files = execFileSync('git', ['ls-files', DIR], { cwd: ROOT, encoding: 'utf8' }).split('\n')
  .filter(f => f && !/(^|\/)readme[^/]*\.md$/i.test(f))
  .map(f => { const body = readFileSync(join(ROOT, f)); return { key: f, body, md5: createHash('md5').update(body).digest() }; });
console.log(`${files.length} files in ${DIR}/`);
const enc = k => k.split('/').map(encodeURIComponent).join('/');
let failed = 0;

async function eachLimit(items, n, fn) {
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => { while (i < items.length) await fn(items[i++]); }));
}
async function sync(name, remote, put, del) {
  const want = new Map(files.map(f => [f.key, f]));
  const changed = files.filter(f => remote.get(f.key) !== f.md5.toString('hex'));
  const gone = [...remote.keys()].filter(k => !want.has(k));
  await eachLimit(changed, 6, async f => { try { await put(f); } catch (e) { failed++; console.log(`  ${name}: upload ${f.key} failed: ${e.message}`); } });
  await eachLimit(gone, 6, async k => { try { await del(k); } catch (e) { failed++; console.log(`  ${name}: delete ${k} failed: ${e.message}`); } });
  console.log(`${name}: ${changed.length} uploaded, ${gone.length} deleted, ${files.length - changed.length} unchanged`);
}

// ---------- Oracle Object Storage (request signing: docs.oracle.com, "Request Signatures") ----------
async function oracle() {
  const e = process.env;
  if (!e.OCI_KEY || !e.OCI_USER || !e.OCI_BUCKETS) { console.log('Oracle: not set up, skipped'); return; }
  const host = `objectstorage.${e.OCI_REGION}.oraclecloud.com`;
  const keyId = `${e.OCI_TENANCY}/${e.OCI_USER}/${e.OCI_FINGERPRINT}`;
  async function call(method, path, body, extra = {}) {
    const headers = Object.assign({ date: new Date().toUTCString(), host }, extra);
    const signed = ['date', '(request-target)', 'host'];   // object uploads don't sign the body headers
    const line = h => h === '(request-target)' ? `(request-target): ${method.toLowerCase()} ${path}` : `${h}: ${headers[h]}`;
    const sig = createSign('RSA-SHA256').update(signed.map(line).join('\n')).sign(e.OCI_KEY, 'base64');
    headers.authorization = `Signature version="1",keyId="${keyId}",algorithm="rsa-sha256",headers="${signed.join(' ')}",signature="${sig}"`;
    const r = await fetch(`https://${host}${path}`, { method, headers, body });
    if (r.status >= 300) throw new Error(`HTTP ${r.status} ${(await r.text()).slice(0, 160)}`);
    return r;
  }
  for (const bucket of e.OCI_BUCKETS.split(',').map(s => s.trim()).filter(Boolean)) {
    const base = `/n/${e.OCI_NAMESPACE}/b/${bucket}/o`;
    const remote = new Map();
    let start = '';
    do {
      const j = await (await call('GET', `${base}?prefix=${DIR}/&fields=name,md5&limit=1000${start ? '&start=' + encodeURIComponent(start) : ''}`)).json();
      for (const o of j.objects || []) remote.set(o.name, o.md5 ? Buffer.from(o.md5, 'base64').toString('hex') : '');
      start = j.nextStartWith || '';
    } while (start);
    await sync(`Oracle ${bucket}`, remote,
      f => call('PUT', `${base}/${enc(f.key)}`, f.body, { 'content-type': typeOf(f.key), 'content-length': String(f.body.length), 'content-md5': f.md5.toString('base64'), 'cache-control': cacheOf(f.key) }),
      k => call('DELETE', `${base}/${enc(k)}`));
  }
}

// ---------- Azion Storage, S3-compatible (AWS Signature Version 4) ----------
async function azion() {
  const e = process.env;
  if (!e.AZION_S3_KEY || !e.AZION_S3_SECRET || !e.AZION_BUCKET) { console.log('Azion: not set up, skipped'); return; }
  const host = 's3.us-east-005.azionstorage.net', region = 'us-east-005', service = 's3';
  const prefix = (e.AZION_PREFIX ? e.AZION_PREFIX.replace(/\/$/, '') + '/' : '');
  const sha = b => createHash('sha256').update(b).digest('hex');
  const hmac = (k, s) => createHmac('sha256', k).update(s).digest();
  const s3enc = s => encodeURIComponent(s).replace(/[!'()*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());
  async function call(method, key, query = {}, body = Buffer.alloc(0), extra = {}) {
    const now = new Date().toISOString().replace(/[:-]|\.\d{3}/g, '');
    const day = now.slice(0, 8);
    const path = '/' + e.AZION_BUCKET + (key ? '/' + key.split('/').map(s3enc).join('/') : '');
    const qs = Object.keys(query).sort().map(k => s3enc(k) + '=' + s3enc(query[k])).join('&');
    const headers = Object.assign({ host, 'x-amz-date': now, 'x-amz-content-sha256': sha(body) }, extra);
    const names = Object.keys(headers).map(h => h.toLowerCase()).sort();
    const canon = [method, path, qs, names.map(h => h + ':' + String(headers[Object.keys(headers).find(k => k.toLowerCase() === h)]).trim()).join('\n') + '\n', names.join(';'), headers['x-amz-content-sha256']].join('\n');
    const scope = `${day}/${region}/${service}/aws4_request`;
    const toSign = ['AWS4-HMAC-SHA256', now, scope, sha(canon)].join('\n');
    const kSign = hmac(hmac(hmac(hmac('AWS4' + e.AZION_S3_SECRET, day), region), service), 'aws4_request');
    headers.authorization = `AWS4-HMAC-SHA256 Credential=${e.AZION_S3_KEY}/${scope}, SignedHeaders=${names.join(';')}, Signature=${createHmac('sha256', kSign).update(toSign).digest('hex')}`;
    delete headers.host;
    const r = await fetch(`https://${host}${path}${qs ? '?' + qs : ''}`, { method, headers, body: method === 'PUT' ? body : undefined });
    if (r.status >= 300) throw new Error(`HTTP ${r.status} ${(await r.text()).slice(0, 160)}`);
    return r;
  }
  const remote = new Map();
  let token = '';
  do {
    const q = { 'list-type': '2', prefix: prefix + DIR + '/' };
    if (token) q['continuation-token'] = token;
    const xml = await (await call('GET', '', q)).text();
    for (const m of xml.matchAll(/<Contents>([\s\S]*?)<\/Contents>/g)) {
      const key = (m[1].match(/<Key>([\s\S]*?)<\/Key>/) || [])[1];
      const etag = ((m[1].match(/<ETag>([\s\S]*?)<\/ETag>/) || [])[1] || '').replace(/&quot;|"/g, '');
      if (key) remote.set(key.replace(/&amp;/g, '&').slice(prefix.length), /^[0-9a-f]{32}$/.test(etag) ? etag : '');
    }
    token = /<IsTruncated>true<\/IsTruncated>/.test(xml) ? ((xml.match(/<NextContinuationToken>([\s\S]*?)<\/NextContinuationToken>/) || [])[1] || '') : '';
  } while (token);
  await sync('Azion', remote,
    f => call('PUT', prefix + f.key, {}, f.body, { 'content-type': typeOf(f.key), 'cache-control': cacheOf(f.key) }),
    k => call('DELETE', prefix + k));
}

await oracle().catch(err => { failed++; console.log('Oracle failed:', err.message); });
await azion().catch(err => { failed++; console.log('Azion failed:', err.message); });
if (failed) { console.log(failed + ' problem(s)'); process.exit(1); }
