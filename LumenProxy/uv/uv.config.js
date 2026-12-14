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
        bundle: base + 'uv.bundle.js',
        config: base + 'uv.config.js',
        sw: base + 'uv.sw.js'
    };
})();
