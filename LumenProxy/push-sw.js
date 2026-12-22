/* Lumen's Web Push worker. Its scope, /LumenProxy/push/, is a path no page uses, so it controls nothing and stays
   out of Scramjet's way: it only shows the chat notifications the chat server sends while none of your Lumen pages is
   open, or while they're in the background on another of Lumen's links, where the browser hasn't allowed notifications
   (Settings > Chat > Desktop notifications; router/src/push.js in robotlegocatman/singlefile). Clicking one opens Lumen at that chat, or brings an open Lumen window to it. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', e => {
  let d = null;
  try { d = e.data && e.data.json(); } catch (x) {}
  if (!d || typeof d.t !== 'string') d = { t: 'Lumen', b: 'You have a new message.' };   // every push has to show something
  const icon = typeof d.i === 'string' && /^(https:\/\/|\/)/.test(d.i) ? d.i : undefined;
  e.waitUntil(self.registration.showNotification(d.t.slice(0, 120), {
    body: String(d.b || '').slice(0, 300),
    icon,
    tag: typeof d.g === 'string' && d.g ? d.g : undefined,
    renotify: !!d.g,
    data: { o: d.o || null, u: typeof d.u === 'string' && /^https?:\/\/[\w.:-]+$/.test(d.u) ? d.u : '' }
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const o = e.notification.data && e.notification.data.o, u = (e.notification.data && e.notification.data.u) || '';
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const open = wins.find(w => w.frameType !== 'nested' && new URL(w.url).pathname.startsWith('/LumenProxy/'));
    if (open) {
      try { await open.focus(); } catch (x) {}
      if (o) open.postMessage({ lumenOpen: o });
      return;
    }
    // u: Lumen is open on another of its links (this worker can't bring that tab forward): open the chat on that link.
    await self.clients.openWindow(u + '/LumenProxy/' + (o ? '?ln-open=' + encodeURIComponent(JSON.stringify(o)) : ''));
  })());
});
