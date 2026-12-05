// Supabase moved to project aewmxslhouuihfqdtzzb (the old one was restricted).
try{var _o='rplvuirnbpns'+'vqoykesi',_n='aewmxslhouuihfqdtzzb',_ok='sb_publishable_yXAa0Cr986'+'RKoyCMpWAdxw_esVervCZ';if(localStorage.getItem('lumen_supabase_anon')===_ok)localStorage.removeItem('lumen_supabase_anon');for(var _i=localStorage.length-1;_i>=0;_i--){var _k=localStorage.key(_i);if(!_k)continue;if(_k.indexOf('sb-'+_o)===0){localStorage.removeItem(_k);continue;}var _v=localStorage.getItem(_k);if(_v&&_v.indexOf(_o)!==-1)localStorage.setItem(_k,_v.split(_o).join(_n));}}catch(_e){}
var _SYSTEM_PATHS = ["C:/Windows/System32/kernel32.dll", "/var/www/html/lumen-os/", "https://lumen.local/api/v1/auth"];
var _devBuildVer = "3.0.1";

var APPS = {
    'lumen': {title: 'LUMEN // HUB', path: 'script/Apps/Cine/index.html', icon: 'https://cdn.worldvectorlogo.com/logos/netflix-logo-icon.svg', pinned: true},
    'term': {title: 'Lumify', path: 'script/Apps/Spotify/index.html', icon: 'https://cdn.pixabay.com/photo/2016/10/22/00/15/spotify-1759471_1280.jpg', pinned: true},
    'files': {title: 'PS5 Emu', path: 'script/Apps/Ps5/index.html', icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-OeL_be7RFaoHi3PswkuAR5XcMgBNRDynsg&s', pinned: true},
    'web': {title: 'Lumen Browser', path: 'script/Apps/Web/index.html', icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeD89ZcX5W1FBtal7RerasT27q-OmZqnBixQ&s', pinned: true},
    'settings': {title: 'CONFIG', internal: true, icon: 'https://cdn.iconscout.com/icon/free/png-256/free-apple-settings-icon-svg-download-png-493162.png', pinned: true},
    'wallpapers': {title: 'Wallpapers', internal: true, icon: '', pinned: true},
    'weather': {title: 'Weather', internal: true, icon: '', pinned: true},
    'discord': {title: 'Discord', path: 'script/Apps/Discord/index.html', icon: 'https://assets-global.website-files.com/6257adef93867e50d84d30e2/636e0a6a49cf127bf92de1e2_icon_clyde_blurple_RGB.png', pinned: false},
    'roblox': {title: 'Roblox', path: 'script/Apps/Roblox/index.html', icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9KvNyFWMg_bjo_q_1IVLKFWbfCeonn2qDow&s', pinned: false},
    'android': {title: 'Android', path: 'script/Apps/Android/index.html', icon: 'https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/android-icon.png', pinned: false},
    'ciniai': {title: 'Cini AI', path: 'script/Apps/Cini/index.html', icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkLXhvns5Rrdf-XBNlWcPIRh0hlJfWnEtBWg&s', pinned: false},
    'VM': {title: 'Windows Virtual-Machine', path: 'script/Apps/VM/index.html', icon: 'https://static1.squarespace.com/static/68e69c83884dc82cc035a923/69454e29c6db7516b2566fca/69454e32c6db7516b256749a/1766149682532/Virtualbox_logo.png?format=original', pinned: false},
    'crunchyroll': {title: 'CrunchyRoll', path: 'script/Apps/Crunchy/index.html', icon: 'https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/a0a4547a-06c5-4740-b87a-ca9c4fa0171e/dduaesk-2b3e85d2-3116-4eb5-8260-f413d1fc670e.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi9hMGE0NTQ3YS0wNmM1LTQ3NDAtYjg3YS1jYTljNGZhMDE3MWUvZGR1YWVzay0yYjNlODVkMi0zMTE2LTRlYjUtODI2MC1mNDEzZDFmYzY3MGUucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.vReffTSSKpde4w8EwFxz_CttxlLay8fXOq0goYh6rsg', pinned: false},
    'Geforce': {title: 'GEFORCE NOW', path: 'script/Apps/Geforce/index.html', icon: 'https://play-lh.googleusercontent.com/_-b_HQXrVyyhZSHj_BoE9u_-cxkcHDH_yLX5rDjJsFMIfsCNQs9F3QP4JvEFcWaSIz0=w240-h480-rw', pinned: false},
    'Fortnite': {title: 'Fortnite', path: 'script/Apps/Fortnite/index.html', icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShiXrQ-cvZeDyQNPIZCv_hsaUCAe5j_rXJ7Q&s', pinned: false},
    'RocketL': {title: 'Rocket League', path: 'script/Apps/RocketL/index.html', icon: 'https://ygo-assets-entities-us.yougov.net/87bb7a16-2b62-11e8-82b1-37bb0d207ced.jpg?zcw=518&zch=518&zct=10&zcl=0', pinned: false},
    'Xbox': {title: 'Xbox', path: 'script/Apps/Xbox/index.html', icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRknRQh-WRK4F75YB3EAlfrsqAk66Xjn45sBg&s', pinned: false},
};

var savedPins = localStorage.getItem('c_pins_v2');
if(savedPins) {
    let p = JSON.parse(savedPins);
    for(let k in p) {
        if(APPS[k]) APPS[k].pinned = p[k];
    }
}

function syncPins() {
    let obj = {};
    for(let k in APPS) obj[k] = APPS[k].pinned;
    localStorage.setItem('c_pins_v2', JSON.stringify(obj));
}


// iOS Photos-style gallery icon (safe data URI)
APPS.wallpapers.icon = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">' +
  '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
  '<stop stop-color="#ff6b6b"/><stop offset=".25" stop-color="#feca57"/>' +
  '<stop offset=".5" stop-color="#1dd1a1"/><stop offset=".75" stop-color="#54a0ff"/>' +
  '<stop offset="1" stop-color="#5f27cd"/></linearGradient></defs>' +
  '<rect width="128" height="128" rx="28" fill="url(#g)"/>' +
  '<circle cx="40" cy="40" r="14" fill="#fff"/>' +
  '<path fill="#fff" d="M16 100l30-36 16 18 14-14 36 32H16z"/>' +
  '</svg>'
);


/* Proxy helper for app iframes (UV) */
window.lumenProxyUrl = function (targetUrl) {
    try {
        var enc;
        if (typeof Ultraviolet !== 'undefined' && Ultraviolet.codec && Ultraviolet.codec.xor) {
            enc = Ultraviolet.codec.xor.encode(targetUrl);
        } else if (self.__uv$config && self.__uv$config.encodeUrl) {
            enc = self.__uv$config.encodeUrl(targetUrl);
        } else {
            enc = btoa(unescape(encodeURIComponent(targetUrl))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
        }
        var prefix = (self.__uv$config && self.__uv$config.prefix) || '/uv/service/';
        return prefix + enc;
    } catch (e) {
        return targetUrl;
    }
};
window.lumenEnsureProxySW = async function () {
    if (!('serviceWorker' in navigator)) return false;
    try {
        await navigator.serviceWorker.register('/uv/sw.js', { scope: '/uv/' });
        await navigator.serviceWorker.ready;
        return true;
    } catch (e) {
        console.warn('lumenEnsureProxySW', e);
        return false;
    }
};

var wallpaperRegistry = {
    "Default": {id: "Default", name: "Default", url: "https://aewmxslhouuihfqdtzzb.supabase.co/storage/v1/object/public/Wallpapers/default.mp4", locked: false},
    "33A56": {id: "33A56", name: "33A56", url: "https://aewmxslhouuihfqdtzzb.supabase.co/storage/v1/object/public/Wallpapers/33A56.mp4", locked: false},
    "45E33": {id: "45E33", name: "45E33", url: "https://aewmxslhouuihfqdtzzb.supabase.co/storage/v1/object/public/Wallpapers/45E33.mp4", locked: false},
    "55Cine": {id: "55Cine", name: "Lumen 55", url: "https://aewmxslhouuihfqdtzzb.supabase.co/storage/v1/object/public/Wallpapers/55Cine.PNG", locked: false},
    "BlackHole": {id: "BlackHole", name: "Black Hole", url: "https://aewmxslhouuihfqdtzzb.supabase.co/storage/v1/object/public/Wallpapers/BlackHole.mp4", locked: false},
    "Gojo": {id: "Gojo", name: "Gojo", url: "https://aewmxslhouuihfqdtzzb.supabase.co/storage/v1/object/public/Wallpapers/Gojo.mp4", locked: false},
    "Hunt": {id: "Hunt", name: "Hunt Showdown", url: "https://aewmxslhouuihfqdtzzb.supabase.co/storage/v1/object/public/Wallpapers/Hunt.mp4", locked: false},
    "Minecraft01": {id: "Minecraft01", name: "Minecraft 01", url: "https://aewmxslhouuihfqdtzzb.supabase.co/storage/v1/object/public/Wallpapers/Minecraft01.mp4", locked: false},
    "Minecraft02": {id: "Minecraft02", name: "Minecraft 02", url: "https://aewmxslhouuihfqdtzzb.supabase.co/storage/v1/object/public/Wallpapers/Minecraft02.mp4", locked: false},
    "Minecraft03": {id: "Minecraft03", name: "Minecraft 03", url: "https://aewmxslhouuihfqdtzzb.supabase.co/storage/v1/object/public/Wallpapers/Minecraft03.mp4", locked: false},
    "Monkey": {id: "Monkey", name: "Monkey", url: "https://aewmxslhouuihfqdtzzb.supabase.co/storage/v1/object/public/Wallpapers/Monkey.mp4", locked: false},
    "RainyCity": {id: "RainyCity", name: "Rainy City", url: "https://aewmxslhouuihfqdtzzb.supabase.co/storage/v1/object/public/Wallpapers/RainyCity.mp4", locked: false},
    "Yuta": {id: "Yuta", name: "Yuta", url: "https://aewmxslhouuihfqdtzzb.supabase.co/storage/v1/object/public/Wallpapers/Yuta.mp4", locked: false}
};


var sysConfig = JSON.parse(localStorage.getItem('lumen_sys_config')) || {};
if(sysConfig.optBg === undefined) sysConfig.optBg = false;
// Recover from older builds that auto-paused wallpapers
if (sysConfig.optBg === true && !sysConfig.userSetOptBg) {
    sysConfig.optBg = false;
}
if(sysConfig.shortBoot === undefined) sysConfig.shortBoot = false;
if(sysConfig.wpLoop === undefined) sysConfig.wpLoop = false;
if(sysConfig.idleLock === undefined) sysConfig.idleLock = false; 
if(sysConfig.redirectConfirm === undefined) sysConfig.redirectConfirm = false; 
if(!sysConfig.panicKey) sysConfig.panicKey = '`';
if(!sysConfig.homeWallpaper) sysConfig.homeWallpaper = 'Default';
if(!wallpaperRegistry[sysConfig.homeWallpaper]) sysConfig.homeWallpaper = 'Default';
if(!wallpaperRegistry[sysConfig.lockWallpaper]) sysConfig.lockWallpaper = 'Gojo';
if(!sysConfig.lockWallpaper) sysConfig.lockWallpaper = 'green';
if(!sysConfig.cloak) sysConfig.cloak = 'none';

window.updateSysSetting = function(key, value) {
    sysConfig[key] = value;
    localStorage.setItem('lumen_sys_config', JSON.stringify(sysConfig));
    if(key === 'optBg') applySystemSettings();
    if(key === 'wpLoop') updateWallpaperLoop();
};

var cloaks = {
    none: {title: "Lumen-OS", icon: ""},
    google: {title: "Google", icon: "https://www.google.com/favicon.ico"},
    drive: {title: "My Drive - Google Drive", icon: "https://ssl.gstatic.com/images/branding/product/1x/drive_2020q4_32dp.png"},
    canvas: {title: "Dashboard", icon: "https://du11hjcvx0uqb.cloudfront.net/br/dist/images/favicon-e10d657a73.ico"},
    classroom: {title: "Classes", icon: "https://ssl.gstatic.com/classroom/favicon.png"}
};

window.updateCloak = function(key) {
    sysConfig.cloak = key;
    localStorage.setItem('lumen_sys_config', JSON.stringify(sysConfig));
    applyCloak();
};

function applyCloak() {
    var k = sysConfig.cloak || 'none';
    var sel = cloaks[k];
    var icons = document.querySelectorAll("link[rel*='icon']");
    for(var i=0; i<icons.length; i++) icons[i].remove();
    
    if(sel && k !== 'none') {
        document.title = sel.title;
        let n = document.createElement('link');
        n.type = 'image/x-icon';
        n.rel = 'shortcut icon';
        n.href = sel.icon;
        document.getElementsByTagName('head')[0].appendChild(n);
    } else {
        document.title = "Lumen-OS";
    }
}
setInterval(applyCloak, 2000);

var isDesktopActive = false;
var bootActive = true;
var enterCount = 0;
var highestZ = 500;
var activeWindowId = null;
var isMediaPlaying = false;
var isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
var activeCtxId = null;

// Mobile supported — no blocking warning
// isMobile is still available for layout tweaks
if (isMobile) {
    document.documentElement.classList.add('is-mobile');
    document.body && document.body.classList.add('is-mobile');
}

async function loadDynamicResources() {
    renderUI();
    initWallpapers();
    setupAppContextMenu();
}

window.onbeforeunload = function(e) {
    if(sysConfig.redirectConfirm) {
        let msg = "Are you sure you want to leave? This helps block GoGuardian redirects.";
        e.returnValue = msg;
        return msg;
    }
};

document.addEventListener("DOMContentLoaded", function() {
    applyCloak();
    loadDynamicResources();
    document.getElementById('boot-layer').style.display = 'block';
    loadDesktop();
    updateSidebarData();
    var dock = document.getElementById('dock-container');
    if (dock) {
        // Hide dock under boot screen
        dock.style.opacity = '0';
        dock.style.pointerEvents = 'none';
    }
});

function renderUI() {
    let dock = document.getElementById('dock-container');
    let dHTML = '<div class="dock-item" onclick="toggleStartMenu()"><img src="https://missionsupport.archden.org/wp-content/uploads/2022/02/windows11-icon.png"></div><div class="dock-sep"></div><div class="dock-item" onclick="toggleAppDrawer()"><svg width="24" height="24" viewBox="0 0 24 24" fill="#aaa"><path d="M4 4h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 10h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 16h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4z"/></svg></div><div class="dock-sep"></div>';
    
    let pGrid = document.getElementById('pinned-grid');
    let pHTML = '';
    
    for(let id in APPS) {
        if(APPS[id].pinned) {
            dHTML += '<div class="dock-item" data-id="'+id+'" onmousedown="DragSystem.start(event,this,\'dock\',\''+id+'\')" onclick="toggleApp(\''+id+'\')" oncontextmenu="openDockCtx(event, \''+id+'\')"><img src="'+APPS[id].icon+'"></div>';
            pHTML += '<div class="pinned-item" onclick="toggleApp(\''+id+'\')"><img src="'+APPS[id].icon+'"><span>'+APPS[id].title+'</span></div>';
        }
    }
    
    dock.innerHTML = dHTML;
    pGrid.innerHTML = pHTML;
    populateDrawer();
}

function openDockCtx(e, id) {
    e.preventDefault(); e.stopPropagation();
    hideAllCtx();
    activeCtxId = id;
    let m = document.getElementById('dock-ctx-menu');
    if(m) {
        m.style.display = 'block';
        m.style.left = e.pageX + 'px';
        m.style.top = e.pageY + 'px';
    }
}

function openDrawerCtx(e, id) {
    e.preventDefault(); 
  e.stopPropagation();
    hideAllCtx();
    activeCtxId = id;
    let m = document.getElementById('drawer-ctx-menu');
    if(m) {
        m.style.display = 'block';
        m.style.left = e.pageX + 'px';
        m.style.top = e.pageY + 'px';
    }
}

document.getElementById('ctx-pin-app').onclick = function() {
    if(activeCtxId && APPS[activeCtxId]) {
        APPS[activeCtxId].pinned = true;
        syncPins();
        renderUI();
    }
    hideAllCtx();
}

document.getElementById('ctx-unpin-app').onclick = function() {
    if(activeCtxId && APPS[activeCtxId]) {
        APPS[activeCtxId].pinned = false;
        syncPins();
        renderUI();
    }
    hideAllCtx();
}

function hideAllCtx() {
    let menus = ['app-context-menu','desktop-context-menu','drawer-ctx-menu','dock-ctx-menu'];
    for(let i=0; i<menus.length; i++) {
        let m = document.getElementById(menus[i]);
        if(m) m.style.display = 'none';
    }
}
document.addEventListener('click', hideAllCtx);

document.addEventListener('keydown', function(e) {
    if(bootActive && e.key === 'Enter' && document.getElementById('boot-layer').style.display !== 'none') {
        enterCount++;
        if(enterCount >= 2) skipBootSequence();
        setTimeout(function(){ enterCount = 0; }, 500);
    }
    if(e.key && sysConfig.panicKey && e.key.toLowerCase() === sysConfig.panicKey.toLowerCase()) {
        window.location.href = "https://google.com";
    }
});

function startBootSequence() {
    var cb = document.getElementById('boot-content');
    var bv = document.getElementById('boot-video');
    if (cb) cb.style.display = 'none';

    var skipTimer = setTimeout(function () {
        if (bootActive) skipBootSequence();
    }, 12000);

    function clearSkip() { try { clearTimeout(skipTimer); } catch (e) {} }

    if (!bv) {
        clearSkip();
        skipBootSequence();
        return;
    }

    bv.style.display = 'block';
    bv.style.opacity = '1';
    bv.playsInline = true;
    bv.setAttribute('playsinline', '');
    // User clicked Enter — browser allows sound
    bv.muted = false;
    bv.volume = 1.0;

    var bootSrc = 'https://aewmxslhouuihfqdtzzb.supabase.co/storage/v1/object/public/Wallpapers/Boot.mp4';
    if (sysConfig.shortBoot) {
        // still use full boot file if quick missing
        bootSrc = bootSrc;
    }
    try {
        if (!bv.src || bv.src.indexOf('Boot.mp4') === -1) {
            bv.src = bootSrc;
        }
        bv.load();
    } catch (e) {}

    bv.onended = function () {
        clearSkip();
        if (bootActive) skipBootSequence();
    };
    bv.onerror = function () {
        clearSkip();
        if (bootActive) skipBootSequence();
    };

    var playAttempt = bv.play();
    if (playAttempt !== undefined) {
        playAttempt.then(function () {
            // playing with sound
        }).catch(function () {
            // fallback: try muted then unmute
            bv.muted = true;
            bv.play().then(function () {
                bv.muted = false;
            }).catch(function () {
                clearSkip();
                if (bootActive) skipBootSequence();
            });
        });
    }
}

function skipBootSequence() {
    if (!bootActive) return;
    bootActive = false;
    var lay = document.getElementById('boot-layer');
    var bv = document.getElementById('boot-video');
    if (bv) {
        try { bv.pause(); } catch (e) {}
        bv.style.display = 'none';
    }

    if (lay) {
        lay.style.opacity = '0';
        lay.style.pointerEvents = 'none';
        var lock = document.getElementById('lock-screen');
        if (lock) {
            lock.classList.add('active');
            // Ensure lock text is visible even if animation fails
            try {
                lock.querySelectorAll('.l-day, .l-date, .l-time').forEach(function (el) {
                    el.style.opacity = '1';
                    el.style.transform = 'none';
                });
            } catch (e) {}
        }

        var lv = document.getElementById('lock-video');
        if (lv && lv.style.display !== 'none') {
            lv.play().catch(function () {});
        }

        setTimeout(function () {
            if (lay) {
                lay.style.display = 'none';
                lay.style.visibility = 'hidden';
            }
        }, 400);
        try { updateClock(); } catch (e) {}
    }
}

// Tap/click boot screen to skip if stuck
document.addEventListener('DOMContentLoaded', function () {
    var lay = document.getElementById('boot-layer');
    if (lay) {
        lay.addEventListener('click', function (e) {
            if (!bootActive) return;
            if (e.target && e.target.id === 'boot-btn') return;
            // second interaction after enter can skip
            if (document.getElementById('boot-content') &&
                document.getElementById('boot-content').style.display === 'none') {
                skipBootSequence();
            }
        });
    }
});

function showNotification(title, msg) {
    let c = document.getElementById('toast-container');
    let t = document.createElement('div');
    t.className = 'toast-notification';
    t.innerHTML = '<div class="toast-header"><div class="toast-app-info"><div class="toast-icon"><i class="fas fa-bell"></i></div><span>System</span></div><i class="fas fa-times toast-close"></i></div><div class="toast-title">' + title + '</div><div class="toast-body">' + msg + '</div>';
    c.appendChild(t);
    
    setTimeout(function(){ t.classList.add('show'); }, 100);
    t.onclick = function() {
        t.classList.remove('show');
        setTimeout(function(){ t.remove(); }, 400);
    };
    setTimeout(t.onclick, 6000);
}

var welcomeShown = false;
window.unlockSystem = function() {
    let scr = document.getElementById('lock-screen');
    scr.classList.add('slide-up');
    setTimeout(function() {
        scr.classList.remove('active');
        isDesktopActive = true;
        var dock = document.getElementById('dock-container');
        if (dock) {
            dock.classList.remove('dock-hidden');
            dock.style.opacity = '1';
            dock.style.pointerEvents = 'auto';
            dock.style.transform = 'translateX(-50%)';
            dock.style.visibility = 'visible';
        }
        document.getElementById('lock-video').pause();
        
        let bV = document.getElementById('bg-video');
        if (bV && bV.style.display !== 'none' && bV.src) {
            bV.muted = true;
            bV.play().catch(function(e){});
            setTimeout(function(){ bV.play().catch(function(){}); }, 400);
        }
        let bI = document.getElementById('bg-img');
        if (bI && bI.src) { bI.style.display = 'block'; bI.style.opacity = '1'; }
        if(!welcomeShown) {
            showNotification("Welcome To Lumen-OS", "Checkout Settings for FAQ!");
            welcomeShown = true;
        }
    }, 600);
    resetIdle();
};

function applyMediaToElements(url, vidEl, imgEl, isBg) {
    if(!url || !vidEl || !imgEl) return;
    try {
        if (url.indexOf('http') !== 0 && url.indexOf('blob:') !== 0 && url.indexOf('data:') !== 0) {
            url = new URL(url, window.location.href).href;
        }
    } catch (e) {}

    imgEl.alt = '';
    imgEl.removeAttribute('alt');

    var isImg = /\.(png|jpe?g|gif|webp|bmp|svg)$/i.test(url.split('?')[0]);

    function paintFallback() {
        // Soft gradient so desktop is never a blank black void
        document.body.style.background =
            'radial-gradient(ellipse at 30% 20%, #1a1530 0%, #0a0a0f 45%, #050508 100%)';
    }

    if (isImg) {
        try { vidEl.pause(); } catch (e) {}
        vidEl.removeAttribute('src');
        vidEl.style.display = 'none';
        imgEl.style.display = 'block';
        imgEl.style.opacity = '1';
        imgEl.onerror = function () {
            imgEl.style.display = 'none';
            paintFallback();
            console.warn('Wallpaper image failed:', url);
        };
        imgEl.onload = function () {
            document.body.style.background = '#000';
        };
        imgEl.src = url;
    } else {
        imgEl.style.display = 'none';
        imgEl.removeAttribute('src');
        vidEl.style.display = 'block';
        vidEl.style.opacity = '1';
        vidEl.muted = true;
        vidEl.loop = true;
        vidEl.playsInline = true;
        vidEl.setAttribute('playsinline', '');
        vidEl.setAttribute('webkit-playsinline', '');
        vidEl.onerror = function () {
            vidEl.style.display = 'none';
            paintFallback();
            console.warn('Wallpaper video failed:', url);
        };
        vidEl.onloadeddata = function () {
            document.body.style.background = '#000';
            vidEl.play().catch(function () {});
        };
        vidEl.src = url;
        try { vidEl.load(); } catch (e) {}
        var tryPlay = function () { vidEl.play().catch(function () {}); };
        // Always attempt play (ignore optBg for user-chosen wallpapers)
        tryPlay();
        setTimeout(tryPlay, 200);
        setTimeout(tryPlay, 800);
    }
}

function initWallpapers() {
    let bV = document.getElementById('bg-video');
    let bI = document.getElementById('bg-img');
    let lV = document.getElementById('lock-video');
    let lI = document.getElementById('lock-img');
    
    if(wallpaperRegistry[sysConfig.homeWallpaper]) {
        applyMediaToElements(wallpaperRegistry[sysConfig.homeWallpaper].url, bV, bI, true);
    }
    if(wallpaperRegistry[sysConfig.lockWallpaper]) {
        applyMediaToElements(wallpaperRegistry[sysConfig.lockWallpaper].url, lV, lI, false);
    } else {
        applyMediaToElements("Videos/green.mp4", lV, lI, false);
    }
    
    updateWallpaperLoop();
    let wChk = document.getElementById('wp-loop-chk');
    if(wChk) wChk.checked = sysConfig.wpLoop;
}

function updateWallpaperLoop() {
    let bV = document.getElementById('bg-video');
    let lV = document.getElementById('lock-video');
    if(bV) bV.loop = sysConfig.wpLoop;
    if(lV) lV.loop = sysConfig.wpLoop;
    if(!sysConfig.optBg && isDesktopActive && bV && bV.paused && bV.style.display !== 'none') {
        bV.play().catch(function(e){});
    }
}

function updateClock() {
    var n = new Date();
    var dayFiles = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    var dArr = ['SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY'];
    var mArr = ['JANUARY','FEBRUARY','MARCH','APRIL','MAY','JUNE','JULY','AUGUST','SEPTEMBER','OCTOBER','NOVEMBER','DECEMBER'];

    var hrs = n.getHours().toString().padStart(2, '0');
    var min = n.getMinutes().toString().padStart(2, '0');
    var dNum = n.getDate().toString().padStart(2, '0');
    var dName = dArr[n.getDay()];
    var dayFile = dayFiles[n.getDay()];
    var yr = n.getFullYear();
    var daySrc = 'assets/days/' + dayFile + '.png';

    var lockImg = document.getElementById('lock-day-img');
    var hudImg = document.getElementById('hud-day-img');
    var lDay = document.getElementById('lock-day-large');
    var hDay = document.getElementById('lbl-day');
    var lDat = document.getElementById('lock-date');
    var lTim = document.getElementById('lock-time');

    if (lockImg) {
        if (lockImg.getAttribute('src') !== daySrc) {
            lockImg.src = daySrc;
            lockImg.alt = dName;
        }
    } else if (lDay) {
        lDay.innerHTML = '<img id="lock-day-img" class="day-wordmark" src="' + daySrc + '" alt="' + dName + '">';
    }

    if (hudImg) {
        if (hudImg.getAttribute('src') !== daySrc) {
            hudImg.src = daySrc;
            hudImg.alt = dName;
        }
    } else if (hDay) {
        hDay.innerHTML = '<img id="hud-day-img" class="day-wordmark" src="' + daySrc + '" alt="' + dName + '">';
    }

    // Vertex-style: "19 NOVEMBER 2026."
    var dateLine = dNum + ' ' + mArr[n.getMonth()] + ' ' + yr + '.';
    var timeLine = '- ' + hrs + ':' + min + ' -';
    if (lDat) lDat.innerText = dateLine;
    if (lTim) lTim.innerText = timeLine;
    var dDat = document.getElementById('desk-date');
    var dTim = document.getElementById('desk-time');
    if (dDat) dDat.innerText = dateLine;
    if (dTim) dTim.innerText = timeLine;
}
setInterval(updateClock, 1000);

var idleTime = 0;
function resetIdle() { idleTime = 0; }
document.addEventListener('mousemove', resetIdle);
document.addEventListener('keypress', resetIdle);

setInterval(function() {
    idleTime++;
    let scr = document.getElementById('lock-screen');
    if(sysConfig.idleLock && idleTime >= 180 && !scr.classList.contains('active') && !bootActive) {
        if(isMediaPlaying) {
            idleTime = 0; 
        } else {
            isDesktopActive = false;
            scr.classList.remove('slide-up');
            scr.classList.add('active');
            document.getElementById('bg-video').pause();
            let lv = document.getElementById('lock-video');
            if(lv.style.display !== 'none') lv.play().catch(function(e){});
        }
    }
}, 1000);

window.launchLastPlayed = function() { toggleApp('files'); };
window.resumeSpotify = function() { toggleApp('term'); };
window.openUpdateLog = function() {
    let u = document.getElementById('update-modal');
    if(u && u.showModal) u.showModal();
    else if(u) u.style.display = 'flex';
};

function updateSidebarData() {
    try {
        let ps = JSON.parse(localStorage.getItem('ps_purchased'));
        if(ps && ps.length > 0) {
            let el = document.getElementById('last-game-name');
            if (el) el.innerText = "PS5 Library Ready";
        }
    } catch(e) {}

    var nameEl = document.getElementById('spotify-track-name');
    var artEl = document.getElementById('spotify-album-art');
    var subEl = document.querySelector('#spotify-quick-play .sidebar__info small');
    if (!nameEl) return;

    var title = null;
    var cover = null;
    var artist = null;

    // 1) cinify / app cache
    try {
        var sp = JSON.parse(localStorage.getItem('lumen_music_cache') || localStorage.getItem('cinify_cache'));
        if (sp) {
            var keys = Object.keys(sp);
            if (keys.length > 0) {
                var last = sp[keys[keys.length - 1]];
                if (last) {
                    title = last.title || last.name || last.track || null;
                    cover = last.cover || last.image || last.albumArt || null;
                    artist = last.artist || last.subtitle || null;
                }
            }
        }
    } catch (e) {}

    try {
        var np = JSON.parse(localStorage.getItem('lumen_now_playing'));
        if (np && np.title) {
            title = np.title;
            cover = np.cover || cover;
            artist = np.artist || artist;
        }
    } catch (e) {}

    // 2) Any audible media element in the OS (iframes same-origin may not be visible)
    if (!title) {
        var medias = document.querySelectorAll('audio, video');
        for (var i = 0; i < medias.length; i++) {
            var m = medias[i];
            if (['bg-video', 'lock-video', 'boot-video'].indexOf(m.id) !== -1) continue;
            if (!m.paused && !m.muted && m.volume > 0) {
                title = m.getAttribute('data-title') || m.title || 'Now Playing';
                break;
            }
        }
    }

    // 3) Media Session API
    try {
        if (!title && navigator.mediaSession && navigator.mediaSession.metadata) {
            var md = navigator.mediaSession.metadata;
            title = md.title || title;
            artist = md.artist || artist;
            if (md.artwork && md.artwork[0]) cover = md.artwork[0].src || cover;
        }
    } catch (e) {}

    if (title) {
        nameEl.innerText = title;
        if (subEl) subEl.innerText = artist || 'Playing';
        if (cover && artEl) artEl.src = cover;
    }
}
setInterval(updateSidebarData, 2000);

// Allow apps / pages to report now playing
window.setNowPlaying = function(info) {
    try {
        if (!info) {
            localStorage.removeItem('lumen_now_playing');
        } else {
            localStorage.setItem('lumen_now_playing', JSON.stringify({
                title: info.title || info.name || 'Now Playing',
                artist: info.artist || '',
                cover: info.cover || info.image || ''
            }));
        }
        updateSidebarData();
    } catch (e) {}
};


function populateDrawer() {
    let g = document.getElementById('drawer-grid');
    g.innerHTML = '';
    for(let key in APPS) {
        let a = APPS[key];
        let d = document.createElement('div');
        d.className = 'drawer-item';
        d.dataset.id = key;
        d.innerHTML = '<img src="' + a.icon + '" style="pointer-events:none;"><span>' + a.title + '</span>';
        
        d.onmousedown = function(e) { DragSystem.start(e, this, 'drawer', this.dataset.id); };
        d.onclick = function(e) {
            if(!DragSystem.isDragMove) {
                toggleApp(this.dataset.id);
                toggleAppDrawer();
            }
        };
        d.oncontextmenu = function(e) { openDrawerCtx(e, this.dataset.id); }
        g.appendChild(d);
    }
}

function filterDrawer(val) {
    let items = document.querySelectorAll('.drawer-item');
    let q = val.toLowerCase();
    for(let i=0; i<items.length; i++) {
        let txt = items[i].innerText.toLowerCase();
        if(txt.includes(q)) items[i].style.display = 'flex';
        else items[i].style.display = 'none';
    }
}

function toggleAppDrawer() {
    let d = document.getElementById('app-drawer');
    if(d.classList.contains('open')) {
        d.classList.remove('open');
        setTimeout(function(){ d.style.display='none'; }, 300);
    } else {
        d.style.display = 'block';
        setTimeout(function(){ d.classList.add('open'); }, 10);
    }
}

function toggleApp(id) {
    let w = document.getElementById('win-' + id);
    if(w) {
        if(w.classList.contains('minimized')) {
            w.classList.remove('minimized');
            w.classList.add('active');
            w.style.zIndex = ++highestZ;
            activeWindowId = id;
            startImmersiveMode(w);
        } else if(activeWindowId === id) {
            minimizeWindow(id);
        } else {
            w.style.zIndex = ++highestZ;
            activeWindowId = id;
            startImmersiveMode(w);
        }
    } else {
        openWindow(id);
    }
}

function openWindow(id) {
    let m = document.getElementById('start-menu');
    if(m) {
        m.classList.remove('open');
        setTimeout(function(){ m.style.display='none'; }, 300);
    }
    
    let layer = document.getElementById('windows-layer');
    let win = document.getElementById('win-' + id);
    
    if(!win) {
        let dat = APPS[id] || {title: 'APP', path: 'about:blank'};
        win = document.createElement('div');
        win.id = 'win-' + id;
        win.className = 'window active header-visible';
        win.style.zIndex = ++highestZ;
        
        let iframeStr = dat.internal ? '<iframe id="frame-' + id + '"></iframe>' : '<iframe id="frame-' + id + '" src="' + dat.path + '"></iframe>';
        
        win.innerHTML =
            '<div class="win-header" onmousedown="DragSystem.startWinDrag(event, \'' + id + '\')" ontouchstart="DragSystem.startWinDrag(event, \'' + id + '\')">' +
              '<div class="win-title">' + dat.title + '</div>' +
              '<div class="win-controls">' +
                '<button type="button" class="win-btn btn-min" data-win-action="min" data-win-id="' + id + '" title="Minimize" aria-label="Minimize">−</button>' +
                '<button type="button" class="win-btn btn-close" data-win-action="close" data-win-id="' + id + '" title="Close" aria-label="Close">×</button>' +
              '</div>' +
            '</div>' +
            '<div class="win-body">' + iframeStr + '</div>' +
            '<div class="win-resize" onmousedown="DragSystem.startWinResize(event,\'' + id + '\')" ontouchstart="DragSystem.startWinResize(event,\'' + id + '\')"></div>';
        
        layer.appendChild(win);
        
        if(dat.internal && id === 'wallpapers') {
            // Render wallpaper UI in-page (no srcdoc) so buttons always work
            let body = win.querySelector('.win-body');
            if (body) {
                body.innerHTML = '';
                let root = document.createElement('div');
                root.className = 'lumen-wp-app';
                root.innerHTML =
                  '<h1>Lumen Wallpapers</h1>' +
                  '<p>From Supabase Storage. Choose target, then tap a tile.</p>' +
                  '<div class="lumen-wp-row">' +
                    '<button type="button" class="lumen-wp-chip" data-mode="home">Desktop</button>' +
                    '<button type="button" class="lumen-wp-chip" data-mode="lock">Lock</button>' +
                    '<button type="button" class="lumen-wp-chip on" data-mode="both">Both</button>' +
                  '</div>' +
                  '<div class="lumen-wp-grid"></div>';
                body.appendChild(root);
                let mode = 'both';
                window.wpMode = 'both';
                root.querySelectorAll('.lumen-wp-chip').forEach(function(chip) {
                    chip.addEventListener('click', function(e) {
                        e.preventDefault();
                        e.stopPropagation();
                        mode = chip.getAttribute('data-mode');
                        window.wpMode = mode;
                        root.querySelectorAll('.lumen-wp-chip').forEach(function(c) {
                            c.classList.toggle('on', c === chip);
                        });
                    });
                });
                let grid = root.querySelector('.lumen-wp-grid');
                Object.keys(wallpaperRegistry).forEach(function(k) {
                    let d = wallpaperRegistry[k];
                    if (d.locked && unlockedWallpapers.indexOf(d.id) === -1) return;
                    let tile = document.createElement('button');
                    tile.type = 'button';
                    tile.className = 'lumen-wp-tile';
                    tile.setAttribute('data-key', k);
                    let abs = d.url;
                    try { abs = new URL(d.url, window.location.href).href; } catch (err) {}
                    if (/\.(png|jpe?g|gif|webp|bmp)$/i.test(d.url)) {
                        tile.innerHTML = '<img src="' + abs + '" alt=""><span>' + d.name + '</span>';
                    } else {
                        tile.innerHTML = '<video src="' + abs + '" muted loop playsinline preload="metadata"></video><span>' + d.name + '</span>';
                    }
                    tile.addEventListener('click', function(e) {
                        e.preventDefault();
                        e.stopPropagation();
                        window.wpMode = mode;
                        try {
                            setWallpaper(k, mode);
                        } catch (err) {
                            console.error(err);
                            showNotification('Wallpaper', 'Failed: ' + (err.message || err));
                        }
                    });
                    let v = tile.querySelector('video');
                    if (v) {
                        tile.addEventListener('mouseenter', function() { v.play().catch(function(){}); });
                        tile.addEventListener('mouseleave', function() { v.pause(); });
                        tile.addEventListener('touchstart', function() { v.play().catch(function(){}); }, {passive:true});
                    }
                    grid.appendChild(tile);
                });
            }
        } else if(dat.internal && id === 'settings') {
            let f = document.getElementById('frame-' + id);
            if(f) {
                let html = `
                <!DOCTYPE html>
                <html>
                <head>
                    <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@900&family=Rajdhani:wght@400;600;700&display=swap" rel="stylesheet">
                    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
                    <style>
                        body { background: #000; color: #fff; font-family: 'Rajdhani', sans-serif; padding: 25px; margin: 0; outline: none; }
                        * { outline: none; -webkit-tap-highlight-color: transparent; }
                        h2 { border-bottom: 2px solid #333; padding-bottom: 10px; font-weight: 700; letter-spacing: 1px; }
                        .setting-card { background: #111; border: 1px solid #333; padding: 15px; border-radius: 10px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; }
                        .setting-text { display: flex; flex-direction: column; }
                        .setting-text b { color: #fff; font-size: 15px; }
                        .setting-text small { color: #888; font-size: 13px; }
                        .switch { position: relative; display: inline-block; width: 40px; height: 20px; }
                        .switch input { opacity: 0; width: 0; height: 0; }
                        .slider { position: absolute; cursor: pointer; inset: 0; background-color: #444; transition: .3s; border-radius: 34px; }
                        .slider:before { position: absolute; content: ""; height: 14px; width: 14px; left: 3px; bottom: 3px; background-color: #fff; transition: .3s; border-radius: 50%; }
                        input:checked + .slider { background-color: #fff; }
                        input:checked + .slider:before { transform: translateX(20px); background-color: #000; }
                        input[type="text"], select { background: #222; color: #fff; border: 1px solid #444; padding: 6px; border-radius: 6px; }
                        input:focus, select:focus { border-color: #888; }
                    </style>
                </head>
                <body>
                    <h2>SYSTEM CONFIGURATION</h2>
                    <div class="setting-card">
                        <div class="setting-text"><b>Optimized Background</b><small>Disables video background</small></div>
                        <label class="switch"><input type="checkbox" id="chk-bg" onchange="window.parent.updateSysSetting('optBg',this.checked)"><span class="slider"></span></label>
                    </div>
                    <div class="setting-card">
                        <div class="setting-text"><b>Fast Boot</b><small>Skips the startup sequence</small></div>
                        <label class="switch"><input type="checkbox" id="chk-boot" onchange="window.parent.updateSysSetting('shortBoot',this.checked)"><span class="slider"></span></label>
                    </div>
                    <div class="setting-card">
                        <div class="setting-text"><b>Idle Lock Screen</b><small>Locks system when away for 3 minutes</small></div>
                        <label class="switch"><input type="checkbox" id="chk-idle" onchange="window.parent.updateSysSetting('idleLock',this.checked)"><span class="slider"></span></label>
                    </div>
                    <div class="setting-card">
                        <div class="setting-text"><b>Redirect Confirmation</b><small>Helps Protect Against GoGuardian tracking!</small></div>
                        <label class="switch"><input type="checkbox" id="chk-redir" onchange="window.parent.updateSysSetting('redirectConfirm',this.checked)"><span class="slider"></span></label>
                    </div>
                    <div class="setting-card">
                        <div class="setting-text"><b>Tab Cloaking</b><small>Disguises OS as another site</small></div>
                        <select id="cloak-select" onchange="window.parent.updateCloak(this.value)">
                            <option value="none">None (Lumen-OS)</option>
                            <option value="google">Google</option>
                            <option value="drive">Google Drive</option>
                            <option value="canvas">Canvas</option>
                        </select>
                    </div>
                    <div class="setting-card">
                        <div class="setting-text"><b>Panic Key</b><small>Instant site redirection shortcut</small></div>
                        <input type="text" id="panic-input" maxlength="1" style="width:40px; text-align:center; font-weight:bold; font-size:16px;" onkeyup="window.parent.updateSysSetting('panicKey',this.value)">
                    </div>
                    <script>
                        var prefs = window.parent.sysConfig;
                        document.getElementById('chk-bg').checked = prefs.optBg;
                        document.getElementById('chk-boot').checked = prefs.shortBoot;
                        document.getElementById('chk-idle').checked = prefs.idleLock;
                        document.getElementById('chk-redir').checked = prefs.redirectConfirm;
                        document.getElementById('cloak-select').value = prefs.cloak;
                        document.getElementById('panic-input').value = prefs.panicKey;
                    <\/script>
                </body>
                </html>`;
                f.srcdoc = html;
            }
        }
    } else {
        win.classList.remove('minimized');
        win.classList.add('active');
        win.style.zIndex = ++highestZ;
    }
    
    activeWindowId = id;
    startImmersiveMode(win);
}

function closeWindow(id) {
    let w = document.getElementById('win-' + id);
    if(w) w.remove();
    if(activeWindowId === id) activeWindowId = null;
    endImmersiveMode();
}

function minimizeWindow(id) {
    let w = document.getElementById('win-' + id);
    if(w) {
        w.classList.add('minimized');
        w.classList.remove('active');
        if(activeWindowId === id) activeWindowId = null;
    }
    endImmersiveMode();
}

function startImmersiveMode(win) {
    if (win) win.classList.add('header-visible');
    keepDockVisible();
}

function endImmersiveMode() {
    keepDockVisible();
    let aw = document.querySelectorAll('.window.active:not(.minimized)');
    if(aw.length === 0) {
        activeWindowId = null;
    } else {
        let t = aw[aw.length - 1];
        activeWindowId = t.id.replace('win-', '');
        t.style.zIndex = ++highestZ;
        if (t) t.classList.add('header-visible');
    }
}

var dockTimer;
var dEl = document.getElementById('dock-container');
// Dock always stays visible when apps are open
function keepDockVisible() {
    if (dEl) dEl.classList.remove('dock-hidden');
}
if (dEl) dEl.classList.remove('dock-hidden');
var _bottomTrig = document.getElementById('bottom-trigger');
if (_bottomTrig) {
    _bottomTrig.addEventListener('mouseenter', keepDockVisible);
}

document.getElementById('top-trigger').addEventListener('mouseenter', function() {
    if(activeWindowId) {
        let w = document.getElementById('win-' + activeWindowId);
        if(w && !w.classList.contains('minimized')) w.classList.add('header-visible');
    }
});

/* header always visible — mouseover hide removed */

var desktopLayout = JSON.parse(localStorage.getItem('lumen_desktop_v2')) || [];

function saveDesktop() {
    localStorage.setItem('lumen_desktop_v2', JSON.stringify(desktopLayout));
    loadDesktop();
}

function loadDesktop() {
    let c = document.getElementById('desktop-area');
    let ex = document.querySelectorAll('.desktop-app');
    for(let j=0; j<ex.length; j++) ex[j].remove();
    
    desktopLayout.forEach(function(item, idx) {
        let d = document.createElement('div');
        d.className = 'desktop-app';
        d.style.left = item.x + 'px';
        d.style.top = item.y + 'px';
        d.setAttribute('data-idx', idx);
        
        if(item.type === 'folder') {
            let gHTML = '<div class="d-folder-grid">';
            let mx = item.apps.slice(0, 4);
            mx.forEach(function(a) {
                if(APPS[a]) gHTML += '<img src="' + APPS[a].icon + '">';
            });
            gHTML += '</div>';
            if(!item.hideName) gHTML += '<div class="d-label">' + (item.customName || 'Folder') + '</div>';
            
            d.innerHTML = gHTML;
            d.onclick = function(ev) {
                if(DragSystem.isDragMove) return;
                ev.stopPropagation();
                if(!this.classList.contains('expanded-folder')) {
                    closeAllFolders();
                    expandFolder(this, item, idx);
                }
            };
        } else {
            let a = APPS[item.id];
            if(a) {
                let iSrc = item.customIcon || a.icon;
                let lbl = item.customName || a.title;
                let h = '<img src="' + iSrc + '" class="d-icon">';
                if(!item.hideName) h += '<div class="d-label">' + lbl + '</div>';
                d.innerHTML = h;
                d.ondblclick = function(ev) { ev.stopPropagation(); toggleApp(item.id); };
            }
        }
        
        d.onmousedown = function(ev) {
            ev.stopPropagation();
            if(ev.button === 0) DragSystem.start(ev, d, 'desktop', idx);
        };
        
        d.oncontextmenu = function(ev) {
            ev.preventDefault(); ev.stopPropagation();
            hideAllCtx();
            let m = document.getElementById('app-context-menu');
            if(m) {
                m.style.display = 'block';
                m.style.left = ev.pageX + 'px';
                m.style.top = ev.pageY + 'px';
                m.setAttribute('data-target-idx', idx);
            }
        };
        
        c.appendChild(d);
    });
}

function expandFolder(el, dat, idx) {
    el.classList.add('expanded-folder');
    
    let h = '<div class="folder-header">' + (dat.customName || 'Folder') + ' <i class="fas fa-times" onclick="closeAllFolders(event)"></i></div>';
    h += '<div class="folder-grid-expanded">';
    for(let k=0; k<dat.apps.length; k++) {
        let aId = dat.apps[k];
        let info = APPS[aId];
        if(info) {
            h += '<div class="f-app" onclick="event.stopPropagation(); toggleApp(\'' + aId + '\')"><img src="' + info.icon + '"><span>' + info.title + '</span></div>';
        }
    }
    h += '</div>';
    el.innerHTML = h;
    
    setTimeout(function() {
        let rect = el.getBoundingClientRect();
        let sibs = document.querySelectorAll('.desktop-app:not(.expanded-folder)');
        for(let s=0; s<sibs.length; s++) {
            let sib = sibs[s];
            let sr = sib.getBoundingClientRect();
            if(!(rect.right < sr.left || rect.left > sr.right || rect.bottom < sr.top || rect.top > sr.bottom)) {
                let push = (rect.bottom - sr.top) + 20;
                sib.style.transform = 'translateY(' + push + 'px)';
                sib.setAttribute('data-pushed', 'true');
            }
        }
    }, 50);
}

function closeAllFolders(ev) {
    if(ev) ev.stopPropagation();
    let op = document.querySelectorAll('.expanded-folder');
    if(op.length === 0) return;
    
    for(let i=0; i<op.length; i++) op[i].classList.remove('expanded-folder');
    
    let push = document.querySelectorAll('.desktop-app[data-pushed="true"]');
    for(let j=0; j<push.length; j++) {
        push[j].style.transform = '';
        push[j].removeAttribute('data-pushed');
    }
    setTimeout(loadDesktop, 250);
}

function setupAppContextMenu() {
    let m = document.getElementById('app-context-menu');
    if(!m) return;
    m.innerHTML = `
        <li class="ctx-item" id="ctx-rename" role="menuitem" tabindex="0"><i class="fas fa-edit fa-fw" aria-hidden="true"></i> Rename</li>
        <li class="ctx-item" id="ctx-hidename" role="menuitem" tabindex="0"><i class="fas fa-eye-slash fa-fw" aria-hidden="true"></i> Toggle Name</li>
        <li class="ctx-item" id="ctx-changeicon" role="menuitem" tabindex="0"><i class="fas fa-image fa-fw" aria-hidden="true"></i> Change Icon</li>
        <li class="ctx-separator" role="separator"></li>
        <li class="ctx-item" id="ctx-delete" role="menuitem" tabindex="0"><i class="fas fa-trash fa-fw" style="color:#aaa;" aria-hidden="true"></i> Remove</li>
    `;
    
    document.getElementById('ctx-rename').onclick = function() {
        let i = m.getAttribute('data-target-idx');
        let nm = prompt("Enter new name:", desktopLayout[i].customName || "");
        if(nm !== null) {
            desktopLayout[i].customName = nm.trim() === "" ? "App" : nm;
            saveDesktop();
        }
        m.style.display = 'none';
    };
    
    document.getElementById('ctx-hidename').onclick = function() {
        let i = m.getAttribute('data-target-idx');
        desktopLayout[i].hideName = !desktopLayout[i].hideName;
        saveDesktop();
        m.style.display = 'none';
    };
    
    document.getElementById('ctx-changeicon').onclick = function() {
        let i = m.getAttribute('data-target-idx');
        let url = prompt("Enter image URL for custom icon:");
        if(url) {
            desktopLayout[i].customIcon = url;
            saveDesktop();
        }
        m.style.display = 'none';
    };
    
    document.getElementById('ctx-delete').onclick = function() {
        let i = m.getAttribute('data-target-idx');
        desktopLayout.splice(i, 1);
        saveDesktop();
        m.style.display = 'none';
    };
}

document.addEventListener('contextmenu', function(e) {
    let ids = ['desktop-area', 'windows-layer', 'bg-video', 'bg-img', 'snow-fx', 'right-sidebar'];
    if(ids.includes(e.target.id) || e.target.tagName === 'BODY' || e.target.closest('#right-sidebar')) {
        e.preventDefault();
        hideAllCtx();
        let m = document.getElementById('desktop-context-menu');
        if(m) {
            m.style.display = 'block';
            let x = e.pageX, y = e.pageY;
            if(x + 200 > window.innerWidth) x = window.innerWidth - 200;
            if(y + 100 > window.innerHeight) y = window.innerHeight - 100;
            m.style.left = x + 'px';
            m.style.top = y + 'px';
        }
    }
});

var DragSystem = {
    dragging: false, startPos: {x:0,y:0}, sourceType: null, sourceEl: null,
    idx: null, appId: null, proxy: document.getElementById('drag-proxy'),
    pImg: document.getElementById('proxy-img'), badge: document.getElementById('folder-badge'),
    
    init: function() {
        window.addEventListener('mousemove', e => this.move(e));
        window.addEventListener('mouseup', e => this.end(e));
        window.addEventListener('touchmove', e => { if (this.sourceType === 'window' || this.sourceType === 'win-resize') { e.preventDefault(); this.move(e); } }, {passive:false});
        window.addEventListener('touchend', e => this.end(e));
    },
    startWinResize: function(e, id) {
        e.preventDefault();
        e.stopPropagation();
        var win = document.getElementById('win-' + id);
        if (!win) return;
        var pt = e.touches ? e.touches[0] : e;
        this.startPos = {x: pt.clientX, y: pt.clientY};
        this.sourceType = 'win-resize';
        this.sourceEl = win;
        this.dragging = true;
        var r = win.getBoundingClientRect();
        this.resizeOrigin = {w: r.width, h: r.height};
        win.style.transition = 'none';
        win.style.zIndex = ++highestZ;
    },
    
    start: function(e, el, type, id) {
        this.startPos = {x: e.clientX, y: e.clientY};
        this.sourceType = type; this.sourceEl = el; this.isDragMove = false;
        if(type === 'drawer' || type === 'dock') this.appId = id;
        else if(type === 'desktop') { this.idx = id; this.sourceEl.style.opacity = '0.5'; }
    },
    
    startWinDrag: function(e, id) {
        var t = e.target;
        if (t && (t.closest && t.closest('.win-btn, [data-win-action], .win-controls'))) {
            return; // don't drag when pressing close/min
        }
        if (e.button !== undefined && e.button !== 0) return;
        e.preventDefault();
        var win = document.getElementById('win-' + id);
        if (!win) return;
        var pt = e.touches ? e.touches[0] : e;
        this.startPos = {x: pt.clientX, y: pt.clientY};
        this.sourceType = 'window';
        this.sourceEl = win;
        this.isDragMove = false;
        this.dragging = true;
        var r = win.getBoundingClientRect();
        this.winOrigin = {left: r.left, top: r.top};
        win.style.transition = 'none';
        win.classList.add('header-visible');
        win.style.zIndex = ++highestZ;
    },
    
    move: function(e) {
        if(!this.sourceEl) return;
        var pt = e.touches ? e.touches[0] : e;
        if (!pt) return;
        let dx = Math.abs(pt.clientX - this.startPos.x);
        let dy = Math.abs(pt.clientY - this.startPos.y);

        // Window drag
        if (this.sourceType === 'window' && this.winOrigin) {
            if (dx > 2 || dy > 2) this.isDragMove = true;
            var nl = this.winOrigin.left + (pt.clientX - this.startPos.x);
            var nt = this.winOrigin.top + (pt.clientY - this.startPos.y);
            nl = Math.max(-40, Math.min(nl, window.innerWidth - 80));
            nt = Math.max(0, Math.min(nt, window.innerHeight - 60));
            this.sourceEl.style.left = nl + 'px';
            this.sourceEl.style.top = nt + 'px';
            this.sourceEl.style.right = 'auto';
            this.sourceEl.style.bottom = 'auto';
            this.sourceEl.style.transform = 'none';
            return;
        }
        // Window resize
        if (this.sourceType === 'win-resize' && this.resizeOrigin) {
            var nw = Math.max(280, this.resizeOrigin.w + (pt.clientX - this.startPos.x));
            var nh = Math.max(200, this.resizeOrigin.h + (pt.clientY - this.startPos.y));
            nw = Math.min(nw, window.innerWidth - 16);
            nh = Math.min(nh, window.innerHeight - 16);
            this.sourceEl.style.width = nw + 'px';
            this.sourceEl.style.height = nh + 'px';
            this.sourceEl.style.maxWidth = 'none';
            this.sourceEl.style.maxHeight = 'none';
            this.isDragMove = true;
            return;
        }
        
        if(dx > 3 || dy > 3) {
            this.dragging = true; this.isDragMove = true;
            if(this.sourceType === 'desktop' || this.sourceType === 'drawer' || this.sourceType === 'dock') {
                if(this.sourceType === 'drawer') toggleAppDrawer();
                this.proxy.style.display = 'block';
                this.proxy.style.left = (e.clientX - 25) + 'px';
                this.proxy.style.top = (e.clientY - 25) + 'px';
                
                if(this.sourceType === 'drawer' || this.sourceType === 'dock') {
                    if(APPS[this.appId]) this.pImg.src = APPS[this.appId].icon;
                } else {
                    let itm = desktopLayout[this.idx];
                    if(itm.type === 'app') {
                        if(APPS[itm.id]) this.pImg.src = APPS[itm.id].icon;
                    } else {
                        this.pImg.src = '';
                        this.badge.style.display = 'flex';
                        this.badge.innerText = itm.apps.length;
                    }
                }
            }
        }
    },
    
    end: function(e) {
        if (this.sourceEl && this.sourceType === 'window') {
            this.sourceEl.style.transition = '';
        }
        this.winOrigin = null;
        this.resizeOrigin = null;
        if(!this.sourceEl) return;
        if(!this.isDragMove && this.sourceType === 'desktop') { this.reset(); return; }
        if(!this.dragging) { this.reset(); return; }
        
        if(this.sourceType === 'desktop' || this.sourceType === 'drawer' || this.sourceType === 'dock') {
            let nx = Math.round((e.clientX - 40) / 90) * 90;
            let ny = Math.round((e.clientY - 40) / 100) * 100;
            
            if(e.clientY > window.innerHeight - 80) {
                if(this.sourceType === 'desktop') desktopLayout.splice(this.idx, 1);
            } else {
                let tIdx = -1;
                let aAll = document.querySelectorAll('.desktop-app');
                for(let i=0; i<aAll.length; i++) {
                    if(aAll[i] !== this.sourceEl) {
                        let r = aAll[i].getBoundingClientRect();
                        if(e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom) tIdx = aAll[i].dataset.idx;
                    }
                }
                
                if(tIdx > -1) {
                    let targ = desktopLayout[tIdx];
                    let drp = (this.sourceType === 'drawer' || this.sourceType === 'dock') ? [this.appId] : (desktopLayout[this.idx].type === 'app' ? [desktopLayout[this.idx].id] : desktopLayout[this.idx].apps);
                    
                    if(targ.type === 'app') {
                        targ.type = 'folder';
                        targ.apps = [targ.id].concat(drp);
                        delete targ.id;
                    } else {
                        targ.apps.push.apply(targ.apps, drp);
                    }
                    if(this.sourceType === 'desktop') desktopLayout.splice(this.idx, 1);
                } else {
                    if(this.sourceType === 'drawer' || this.sourceType === 'dock') {
                        desktopLayout.push({type: 'app', id: this.appId, x: nx, y: ny});
                    } else {
                        desktopLayout[this.idx].x = nx;
                        desktopLayout[this.idx].y = ny;
                    }
                }
            }
            saveDesktop();
        }
        this.reset();
    },
    
    reset: function() {
        this.dragging = false;
        if(this.sourceEl) this.sourceEl.style.opacity = '1';
        this.sourceEl = null;
        this.proxy.style.display = 'none';
        this.badge.style.display = 'none';
    }
};
DragSystem.init();

window.toggleDesktopSize = function(l) {
    if(l) document.getElementById('desktop-area').classList.add('desktop-large-mode');
    else document.getElementById('desktop-area').classList.remove('desktop-large-mode');
    document.getElementById('desktop-context-menu').style.display = 'none';
};

var unlockedWallpapers = JSON.parse(localStorage.getItem('lumen_unlocked_wp')) || ['default'];
window.wpMode = 'both';

window.setWallpaper = function setWallpaper(k, modeOrNoti) {
    var d = wallpaperRegistry[k];
    if (!d) {
        console.warn('Wallpaper key not found:', k);
        try { showNotification('Wallpaper', 'Not found: ' + k); } catch (e) {}
        return;
    }

    var mode = window.wpMode || 'both';
    if (modeOrNoti === 'home' || modeOrNoti === 'lock' || modeOrNoti === 'both') {
        mode = modeOrNoti;
        window.wpMode = mode;
    }

    // Force animated/desktop background on when user picks a wallpaper
    sysConfig.optBg = false;
    try { updateSysSetting('optBg', false); } catch (e) {}

    var abs = d.url;
    try { abs = new URL(d.url, window.location.href).href; } catch (e) {}

    if (mode === 'home' || mode === 'both') {
        applyMediaToElements(abs, document.getElementById('bg-video'), document.getElementById('bg-img'), true);
        updateSysSetting('homeWallpaper', k);
        // Force play on desktop
        var bV = document.getElementById('bg-video');
        if (bV) {
            bV.style.display = 'block';
            bV.style.opacity = '1';
            setTimeout(function(){ bV.play().catch(function(){}); }, 100);
            setTimeout(function(){ bV.play().catch(function(){}); }, 500);
        }
        var bI = document.getElementById('bg-img');
        if (bI && /\.(png|jpe?g|gif|webp)$/i.test(abs)) {
            bI.style.display = 'block';
            bI.style.opacity = '1';
            bI.src = abs;
        }
    }
    if (mode === 'lock' || mode === 'both') {
        applyMediaToElements(abs, document.getElementById('lock-video'), document.getElementById('lock-img'), false);
        updateSysSetting('lockWallpaper', k);
    }

    try { updateWallpaperLoop(); } catch (e) {}
    try { showNotification('Wallpaper', (d.name || k) + ' set'); } catch (e) {}
}

function openWallpaperMenu() {
    let m = document.getElementById('wallpaper-menu');
    let gu = document.getElementById('wp-grid-unlocked');
    let gl = document.getElementById('wp-grid-locked');
    if(!m) return;
    
    if(m.showModal) m.showModal();
    else m.style.display = 'flex';
    m.classList.add('open');
    
    gu.innerHTML = '';
    gl.innerHTML = '';
    
    for(let k in wallpaperRegistry) {
        let d = wallpaperRegistry[k];
        let ul = !d.locked || unlockedWallpapers.includes(d.id);
        let c = document.createElement('div');
        c.className = "wp-card " + (ul ? "" : "wp-locked");
        
        if(ul) {
            let mHtml = "";
            if(d.url.match(/\.(png|jpg|jpeg|gif)$/i)) mHtml = '<img src="' + d.url + '" alt="wp">';
            else mHtml = '<video src="' + d.url + '" preload="auto" playsinline muted loop onmouseover="this.play()" onmouseout="this.pause()"></video>';
            
            c.innerHTML = mHtml + '<div class="wp-info">' + d.name + '</div>';
            c.setAttribute('data-key', k);
            c.onclick = function() {
                setWallpaper(this.getAttribute('data-key'));
                let crds = document.querySelectorAll('.wp-card');
                for(let j=0; j<crds.length; j++) crds[j].classList.remove('active-wp');
                this.classList.add('active-wp');
            };
            gu.appendChild(c);
        } else {
            c.innerHTML = '<div class="wp-info"><i class="fas fa-lock"></i></div>';
            gl.appendChild(c);
        }
    }
    
    let chk = document.getElementById('wp-loop-chk');
    if(chk) {
        chk.checked = sysConfig.wpLoop;
        chk.onchange = e => updateSysSetting('wpLoop', e.target.checked);
    }
}

var sInp = document.getElementById('start-search-input');
if(sInp) {
    sInp.addEventListener('keydown', function(e) {
        if(e.key === 'Enter') {
            let q = this.value.trim();
            if(wallpaperRegistry[q]) {
                setWallpaper(q, true);
                this.value = "";
                this.blur();
            }
        }
    });
}

function toggleStartMenu() {
    let sm = document.getElementById('start-menu');
    if(sm.classList.contains('open')) {
        sm.classList.remove('open');
        setTimeout(function(){ sm.style.display='none'; }, 300);
    } else {
        sm.style.display = 'flex';
        setTimeout(function(){ sm.classList.add('open'); }, 10);
    }
}

document.addEventListener('click', function(e) {
    let sm = document.getElementById('start-menu');
    if(sm && !sm.contains(e.target) && !e.target.closest('.dock-item')) {
        sm.classList.remove('open');
        setTimeout(function(){ sm.style.display='none'; }, 300);
    }
});

var cvsSnow = document.getElementById('snow-fx');
if(cvsSnow) {
    var ctxSnow = cvsSnow.getContext('2d');
    var sW = window.innerWidth, sH = window.innerHeight;
    cvsSnow.width = sW; cvsSnow.height = sH;
    
    var flakes = [];
    for(var f=0; f<30; f++) flakes.push({x: Math.random()*sW, y: Math.random()*sH, r: Math.random()*2, s: Math.random()+0.5});
    
    function drawSnow() {
        if(isDesktopActive) {
            ctxSnow.clearRect(0, 0, sW, sH);
            ctxSnow.fillStyle = "rgba(255,255,255,0.3)";
            for(let i=0; i<flakes.length; i++) {
                let fl = flakes[i];
                ctxSnow.beginPath();
                ctxSnow.arc(fl.x, fl.y, fl.r, 0, Math.PI * 2);
                ctxSnow.fill();
                fl.y += fl.s;
                if(fl.y > sH) fl.y = 0;
            }
        }
        requestAnimationFrame(drawSnow);
    }
    drawSnow();
}

var MODES = ['FAST', 'THINKING', 'LIVE'];
var cMode = 0;
var isCiriActive = false;
var holdTimer = null;
var hasBootCiri = false;
var expectKey = false;
var sStream = null;
var cImgB64 = null;
var cImgMime = null;

function checkApiKey() {
    let st = document.getElementById('status-text');
    let si = document.getElementById('status-icon');
    if(!st) return;
    if(localStorage.getItem('ciri_key')) {
        st.textContent = "Secure"; st.className = "secure";
        si.innerHTML = '<svg class="secure-svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M9 12l2 2 4-4"></path></svg>';
    } else {
        st.textContent = "Unstable"; st.className = "unstable";
        si.innerHTML = '<svg class="unstable-svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>';
    }
}
checkApiKey();

window.autoGrow = function(el) { el.style.height = "5px"; el.style.height = (el.scrollHeight) + "px"; };

window.addEventListener('keydown', function(e) {
    if(e.altKey && (e.code === 'KeyS' || e.key.toLowerCase() === 's')) {
        if(!holdTimer && !isCiriActive) {
            holdTimer = setTimeout(function() {
                document.body.classList.add('ciri-active');
                isCiriActive = true;
                let cInp = document.getElementById('chat-input');
                if(!hasBootCiri) {
                    let bs = document.getElementById('ciri-boot-screen');
                    if(bs) bs.style.display = 'flex';
                    setTimeout(function(){ document.getElementById('boot-ciri-text').classList.add('typing'); }, 300);
                    setTimeout(function(){ document.getElementById('boot-sub-text').classList.add('show'); }, 1100);
                    setTimeout(function() {
                        document.getElementById('boot-loader').style.opacity = '1';
                        setTimeout(function() {
                            document.getElementById('boot-status-text').textContent = "Connection Established.";
                            document.getElementById('boot-spinner').style.display = 'none';
                            setTimeout(function() {
                                bs.style.filter = 'blur(10px)'; bs.style.opacity = '0';
                                setTimeout(function() {
                                    bs.style.display = 'none';
                                    hasBootCiri = true;
                                    if(cInp) cInp.focus();
                                }, 800);
                            }, 1800);
                        }, 1000);
                    }, 2200);
                } else {
                    setTimeout(function(){ if(cInp) cInp.focus(); }, 100);
                }
            }, 2000);
        }
    } else if(e.code === 'Escape' && isCiriActive) {
        closeCiri();
    }
});

window.addEventListener('keyup', function(e) {
    if(e.code === 'KeyS' || e.key.toLowerCase() === 's' || e.key === 'Alt') {
        clearTimeout(holdTimer); holdTimer = null;
    }
});

window.closeCiri = function() {
    document.body.classList.remove('ciri-active');
    isCiriActive = false;
};

var aMedia = null;
var nHide;
var cNoti = document.getElementById('lumen-noti');

function showNoti() {
    if(!cNoti) return;
    cNoti.classList.add('active'); cNoti.classList.remove('minimized');
    let rb = document.getElementById('restore-btn');
    if(rb) rb.classList.remove('visible');
    resetNH();
}

function hideNoti() {
    if(!cNoti) return;
    cNoti.classList.remove('active'); cNoti.classList.remove('minimized');
    let rb = document.getElementById('restore-btn');
    if(rb) rb.classList.remove('visible');
    clearTimeout(nHide);
}

function resetNH() {
    clearTimeout(nHide);
    if(cNoti && cNoti.classList.contains('active') && !cNoti.classList.contains('minimized')) {
        nHide = setTimeout(function() {
            cNoti.classList.add('minimized');
            setTimeout(function(){ let rb = document.getElementById('restore-btn'); if(rb) rb.classList.add('visible'); }, 300);
        }, 5000);
    }
}

if(cNoti) {
    cNoti.addEventListener('mouseenter', function(){ clearTimeout(nHide); });
    cNoti.addEventListener('mouseleave', resetNH);
    let mn = document.getElementById('minimize-noti-btn');
    if(mn) mn.onclick = function() {
        cNoti.classList.add('minimized');
        setTimeout(function(){ let rb = document.getElementById('restore-btn'); if(rb) rb.classList.add('visible'); }, 300);
    };
    let rbtn = document.getElementById('restore-btn');
    if(rbtn) rbtn.onclick = function() {
        this.classList.remove('visible');
        cNoti.classList.remove('minimized');
        resetNH();
    };
    let clbtn = document.getElementById('close-noti-btn');
    if(clbtn) clbtn.onclick = function() {
        if(aMedia) aMedia.pause();
        hideNoti();
    };
}

setInterval(function() {
    let fnd = null;
    let md = document.querySelectorAll('audio, video');
    for(let i=0; i<md.length; i++) {
        let m = md[i];
        if(!m.paused && !m.muted && m.volume > 0 && !['bg-video', 'lock-video', 'boot-video'].includes(m.id)) fnd = m;
    }
    
    let ifr = document.querySelectorAll('iframe');
    for(let j=0; j<ifr.length; j++) {
        try {
            let idc = ifr[j].contentDocument || ifr[j].contentWindow.document;
            if(idc) {
                let imd = idc.querySelectorAll('audio, video');
                for(let k=0; k<imd.length; k++) {
                    if(!imd[k].paused && !imd[k].muted && imd[k].volume > 0) fnd = imd[k];
                }
            }
        } catch(e) {}
    }
    
    isMediaPlaying = !!fnd;
    if(fnd !== aMedia) {
        if(fnd) { aMedia = fnd; setupM(); showNoti(); }
        else { aMedia = null; hideNoti(); }
    }
    
    if(aMedia) {
        let ct = document.getElementById('current-time');
        if(ct) ct.textContent = fmtT(aMedia.currentTime);
        if(isFinite(aMedia.duration) && aMedia.duration > 0) {
            let pf = document.getElementById('progress-fill');
            if(pf) pf.style.width = ((aMedia.currentTime / aMedia.duration) * 100) + "%";
            let tt = document.getElementById('total-time');
            if(tt) tt.textContent = fmtT(aMedia.duration);
        }
    }
}, 1000);

function setupM() {
    if(!aMedia) return;
    let nt = document.getElementById('noti-title');
    if(nt) nt.innerText = aMedia.title || "Web Media Playing";
    
    let pp = document.getElementById('play-pause');
    if(pp) pp.onclick = function() { aMedia.paused ? aMedia.play() : aMedia.pause(); resetNH(); };
    
    aMedia.addEventListener('play', function() {
        let iPl = document.getElementById('icon-play');
        let iPa = document.getElementById('icon-pause');
        if(iPl) iPl.classList.add('hidden-svg');
        if(iPa) iPa.classList.add('visible-svg');
        showNoti();
    });
    
    aMedia.addEventListener('pause', function() {
        let iPl = document.getElementById('icon-play');
        let iPa = document.getElementById('icon-pause');
        if(iPl) { iPl.classList.remove('hidden-svg'); iPl.classList.add('visible-svg'); }
        if(iPa) { iPa.classList.remove('visible-svg'); iPa.classList.add('hidden-svg'); }
    });
    
    let sb = document.getElementById('skip-back');
    if(sb) sb.onclick = function() { if(isFinite(aMedia.currentTime)) aMedia.currentTime = Math.max(0, aMedia.currentTime - 15); resetNH(); };
    
    let sf = document.getElementById('skip-forward');
    if(sf) sf.onclick = function() { if(isFinite(aMedia.duration) && aMedia.duration > 0) aMedia.currentTime = Math.min(aMedia.duration, aMedia.currentTime + 15); resetNH(); };
    
    let pha = document.getElementById('progress-hit-area');
    if(pha) pha.onclick = function(e) {
        if(isFinite(aMedia.duration) && aMedia.duration > 0) {
            let r = this.getBoundingClientRect();
            let p = (e.clientX - r.left) / r.width;
            aMedia.currentTime = p * aMedia.duration;
        }
        resetNH();
    };
}

function fmtT(s) {
    if(isNaN(s) || !isFinite(s)) return "0:00";
    let m = Math.floor(s / 60);
    let se = Math.floor(s % 60);
    return m + ":" + se.toString().padStart(2, '0');
}

function drawFV() {
    requestAnimationFrame(drawFV);
    let cv = document.getElementById('visualizer');
    if(!cv) return;
    let cx = cv.getContext('2d');
    
    cv.width = cv.parentElement.clientWidth;
    cv.height = 14;
    
    let bL = 32;
    cx.clearRect(0, 0, cv.width, cv.height);
    let bW = (cv.width / bL) * 2;
    let xP = 0;
    
    for(let i=0; i<bL; i++) {
        let bH = aMedia && !aMedia.paused ? (Math.random() * cv.height) : 2;
        cx.fillStyle = "#fff";
        cx.beginPath();
        cx.roundRect(xP, cv.height - bH, bW - 1.5, bH, 2);
        cx.fill();
        xP += bW;
    }
}
drawFV();

var fLT = performance.now();
var fFr = 0;
var fLC = 0;

function chkFps() {
    let nw = performance.now();
    fFr++;
    if(nw - fLT >= 1000) {
        let cFps = fFr;
        let fv = document.getElementById('fps-val');
        if(fv) fv.innerText = cFps;

        if(cFps <= 20) {
            fLC++;
            // Low FPS no longer forces optBg (was killing wallpapers on iPad)
            if(fLC >= 5) { fLC = 0; }
        } else {
            fLC = 0;
        }
        
        fFr = 0;
        fLT = nw;
    }
    requestAnimationFrame(chkFps);
}
requestAnimationFrame(chkFps);


/* lumen-win-controls-delegate */
function lumenWinControlHandler(e) {
    var btn = e.target.closest && e.target.closest('[data-win-action]');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    var id = btn.getAttribute('data-win-id');
    var act = btn.getAttribute('data-win-action');
    if (act === 'close') {
        try { DragSystem.sourceEl = null; DragSystem.dragging = false; } catch (err) {}
        closeWindow(id);
    } else if (act === 'min') {
        minimizeWindow(id);
    }
}
document.addEventListener('click', lumenWinControlHandler, true);
document.addEventListener('pointerup', lumenWinControlHandler, true);
document.addEventListener('touchend', lumenWinControlHandler, true);


APPS.weather.icon = 'data:image/svg+xml,' + encodeURIComponent('<svg viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 9"></path><polyline points="13 11 9 17 15 17 11 23"></polyline></svg>');


document.getElementById('weatherSearchBtn')?.addEventListener('click', async () => {
    const input = document.getElementById('weatherCityInput');
    const titleEl = document.getElementById('weatherCityTitle');
    const tempEl = document.getElementById('weatherTemp');
    const condEl = document.getElementById('weatherCondition');
    const city = (input.value || '').trim();
    if (!city) return;

    titleEl.textContent = 'Searching ' + city + '...';
    tempEl.textContent = '--';
    condEl.textContent = 'Fetching live weather data...';

    try {
        const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
        const geoData = await geoRes.json();
        if (!geoData.results || geoData.results.length === 0) {
            titleEl.textContent = 'City Not Found';
            condEl.textContent = 'Please check the spelling and try again.';
            return;
        }
        const loc = geoData.results[0];
        const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&current_weather=true`);
        const weatherData = await weatherRes.json();
        const cw = weatherData.current_weather;
        if (!cw) throw new Error('No weather data');

        const tempF = Math.round((cw.temperature * 9/5) + 32);
        titleEl.textContent = loc.name + (loc.country ? ', ' + loc.country : '');
        tempEl.textContent = tempF + '°F (' + cw.temperature + '°C)';
        condEl.textContent = 'Wind Speed: ' + cw.windspeed + ' km/h | Elevation: ' + loc.elevation + 'm';
    } catch (e) {
        titleEl.textContent = 'Error Fetching Weather';
        condEl.textContent = 'Network or API limit reached. Try another city.';
    }
});
