/*global Ultraviolet*/
/* Lumen "Pepe" engine config: Ultraviolet v3 with its own prefix, so it runs next to the normal Ultraviolet engine.
 * Pepe reuses Lumen's uv/ files (bundle, handler, client, sw core) and adds its own service worker (pepe-sw.js)
 * plus the Epoxy transport (epoxy/index.mjs) instead of libcurl.
 * Paths follow wherever the pepe-proxy/ folder is served from (e.g. /pepe-proxy/ or /LumenProxy/pepe-proxy/).
 * This file runs in the service worker, in proxied pages, and in the Lumen page (pepe-proxy/pepe.js loads it).
 */
(function () {
    var dir = '/pepe-proxy/';
    try {
        var p = self.location.pathname, i = p.indexOf('/pepe-proxy/');
        if (i !== -1) dir = p.slice(0, i + '/pepe-proxy/'.length);
        else if (self.document && document.currentScript && document.currentScript.src) {
            dir = new URL('./', document.currentScript.src).pathname;
        }
    } catch (e) {}
    var app = dir.slice(0, dir.length - 'pepe-proxy/'.length); // folder that holds index.html and uv/

    self.__uv$config = {
        prefix: dir + 'service/',
        encodeUrl: Ultraviolet.codec.xor.encode,
        decodeUrl: Ultraviolet.codec.xor.decode,
        handler: app + 'uv/uv.handler.js',
        client: app + 'uv/uv.client.js',
        bundle: app + 'uv/uv.bundle.js',
        config: dir + 'pepe-uv.config.js',
        sw: app + 'uv/uv.sw.js'
    };

    // Same stand-in for document.startViewTransition as uv/uv.config.js (it crashes some Chrome builds inside proxied pages).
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
