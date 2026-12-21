/*global Ultraviolet*/
/* Ultraviolet v3 config for Lumen.
 * Paths follow wherever the uv/ folder is served from (e.g. /LumenProxy/uv/ or /uv/), so the same file
 * works on every Lumen domain. This file runs in three places:
 *  - the service worker (/…/uv/sw.js) and proxied pages (/…/uv/service/…): found from location
 *  - the Lumen page itself: found from this script's own address
 * Requests go out through bare-mux to Lumen's Wisp servers (set up by uv/lumen-uv.js).
 */
(function () {
    var base = '/uv/';
    try {
        var p = self.location.pathname, i = p.indexOf('/uv/');
        if (i !== -1) base = p.slice(0, i + 4);
        else if (self.document && document.currentScript && document.currentScript.src) {
            base = new URL('./', document.currentScript.src).pathname;
        }
    } catch (e) {}

    self.__uv$config = {
        prefix: base + 'service/',
        encodeUrl: Ultraviolet.codec.xor.encode,
        decodeUrl: Ultraviolet.codec.xor.decode,
        handler: base + 'uv.handler.js',
        client: base + 'uv.client.js',
        bundle: base + 'uv.bundle.js?v=2', // ?v=2: Lumen's CSS url() fix (see lumen-uv.js)
        config: base + 'uv.config.js',
        sw: base + 'uv.sw.js'
    };

    // Proxied pages share the Lumen page's renderer process (same-origin iframe), and Chrome/Edge 158-160
    // crash the whole tab ("Aw, Snap" STATUS_BREAKPOINT) when YouTube runs document.startViewTransition()
    // there. View transitions are only an animation, so proxied pages get a stand-in that applies the DOM
    // update without animating, like a skipped transition. This file is added to every proxied page
    // before the site's scripts. Same fix as Scramjet's noViewTransitions() in Scramjet/lumen-scramjet.js.
    try {
        var D = self.document && self.Document && Document.prototype;
        if (D && typeof D.startViewTransition === 'function' && !D.startViewTransition.__lumenNoVT &&
            location.pathname.indexOf(self.__uv$config.prefix) === 0) {
            var shim = function startViewTransition(arg) {
                var update = typeof arg === 'function' ? arg : (arg && typeof arg.update === 'function' ? arg.update : null);
                var doc = this;
                var updateCallbackDone = Promise.resolve().then(function () { return update ? update.call(doc) : undefined; }).then(function () {});
                var ready = updateCallbackDone.then(function () { throw new DOMException('Skipped ViewTransition', 'AbortError'); });
                ready.catch(function () {});
                var finished = updateCallbackDone.then(function () {});
                finished.catch(function () {});
                var types = new Set(arg && typeof arg === 'object' && arg.types ? arg.types : []);
                return { updateCallbackDone: updateCallbackDone, ready: ready, finished: finished, types: types, skipTransition: function () {} };
            };
            shim.__lumenNoVT = true;
            Object.defineProperty(D, 'startViewTransition', { value: shim, writable: true, configurable: true, enumerable: true });
        }
    } catch (e) {}
})();
