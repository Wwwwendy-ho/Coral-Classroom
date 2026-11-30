/* Coral Cove offline support: keeps a copy of the app's files so it still opens without Wi-Fi.
   Network first, so a new upload to GitHub shows up the next time the iPad is online. */
var CACHE = 'coral-classroom-20261129-v62-perf60-sync';
var FILES = [
  './', 'index.html',
  'assets/models/crafted-shelly-view.glb', 'assets/models/crafted-lumi-view.glb',
  'assets/models/crafted-shelly.glb?v=organic-mp-2', 'assets/models/crafted-lumi.glb?v=crafted-lumi-1',
  'assets/world/shellstone-color.jpg', 'assets/world/world-surfaces.jpg',
  'seed-data.js?v=20261026', 'audio-clips.js?v=20261026', 'storage.js?v=20261026',
  'library.js', 'words.js', 'words-data.js', 'three.min.js', 'reef-models.js',
  'win.mp3', 'lobby-song.mp3', 'day-song.mp3',
  'night-song.mp3', 'deck-song.mp3', 'game-song.mp3', 'timer-song.mp3',
  'region-town-song.mp3', 'region-town-night-song.mp3',
  'region-lagoon-song.mp3', 'region-lagoon-night-song.mp3',
  'region-caves-song.mp3', 'region-caves-night-song.mp3',
  'region-patterns-song.mp3', 'region-patterns-night-song.mp3',
  'region-beach-song.mp3', 'region-beach-night-song.mp3',
  'region-light-song.mp3', 'region-light-night-song.mp3',
  'region-captain-song.mp3', 'region-captain-night-song.mp3',
  'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'
];
var DEFERRED_FILES = /^(?:(?:night|deck|game|timer|region-.*)-song\.mp3|day-song\.mp3|lobby-song\.mp3|win\.mp3|words-data\.js|reef-models\.js|assets\/models\/crafted-(?:shelly|lumi)\.glb(?:\?.*)?|icon-512\.png)$/;
var CORE_FILES = FILES.filter(function (f) { return !DEFERRED_FILES.test(f); });
var OFFLINE_PACK_FILES = FILES.filter(function (f) { return DEFERRED_FILES.test(f); }).concat([
  'assets/models/bok.glb', 'assets/models/hana.glb', 'assets/models/mira.glb',
  'assets/models/echo.glb', 'assets/models/pip.glb', 'assets/models/jisu.glb',
  'assets/models/captain-bay.glb', 'assets/models/cafe-seahorse.glb',
  'assets/models/restaurant-otter.glb', 'assets/models/shop-octopus.glb',
  'assets/models/taxi-squid.glb', 'assets/models/subway-ray.glb',
  'assets/models/hotel-whale.glb', 'assets/models/pharmacy-shrimp.glb',
  'assets/models/friend-seal.glb', 'assets/audio/cast/manifest.json',
  'assets/models/props/hat-straw_hat.glb', 'assets/models/props/hat-captain_cap.glb',
  'assets/models/props/hat-flower_lei.glb', 'assets/models/props/hat-bistro_beret.glb',
  'assets/models/props/hat-pearl_crown.glb', 'assets/models/props/hat-star_beret.glb',
  'assets/models/props/decor-teacup_statue.glb', 'assets/models/props/decor-mini_lighthouse.glb',
  'assets/models/props/decor-origami_boat.glb', 'assets/models/props/decor-crystal_chime.glb',
  'assets/models/props/decor-coral_lantern.glb', 'assets/models/props/decor-pearl_fountain.glb',
  'assets/models/props/prop-signboard.glb', 'assets/models/props/prop-bulletin-board.glb',
  'assets/models/props/prop-bookshelf.glb'
]);

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE_FILES); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('message', function (e) {
  var d = e && e.data;
  if (!d || d.type !== 'CACHE_OFFLINE_PACK') return;
  var reply = function (msg) { try { if (e.source && e.source.postMessage) e.source.postMessage(msg); } catch (_) {} };
  e.waitUntil(caches.open(CACHE).then(function (c) {
    var done = 0, total = OFFLINE_PACK_FILES.length;
    return OFFLINE_PACK_FILES.reduce(function (p, url) {
      return p.then(function () {
        return c.match(url, { ignoreSearch: true }).then(function (hit) {
          if (hit) { done++; reply({ type: 'OFFLINE_PACK_PROGRESS', done: done, total: total }); return; }
          return fetch(url, { credentials: 'same-origin' }).then(function (res) {
            if (res && res.status === 200 && res.type === 'basic') return c.put(url, res);
          }).catch(function () {}).then(function () {
            done++; reply({ type: 'OFFLINE_PACK_PROGRESS', done: done, total: total });
          });
        });
      });
    }, Promise.resolve());
  }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

// Music streams in pieces (Range requests). A piece can't be stored, so the whole song is saved once in the
// background, and later pieces come from that saved copy (offline too). A saved song is only replaced when
// CACHE above changes, so change it whenever a song file changes.
function rangeFromCache(req, cached) {
  return cached.arrayBuffer().then(function (buf) {
    var m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || ''), size = buf.byteLength;
    var start = m && m[1] ? +m[1] : 0, end = m && m[2] ? Math.min(+m[2], size - 1) : size - 1;
    if (m && !m[1] && m[2]) { start = Math.max(0, size - +m[2]); end = size - 1; }
    if (start >= size || start > end) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
    return new Response(buf.slice(start, end + 1), { status: 206, headers: {
      'Content-Type': cached.headers.get('Content-Type') || 'audio/mpeg', 'Content-Length': String(end - start + 1),
      'Content-Range': 'bytes ' + start + '-' + end + '/' + size, 'Accept-Ranges': 'bytes' } });
  });
}

// The app's fonts (Fredoka, Nunito Sans) come from Google Fonts. Saved the first time they load online, so the
// app keeps its look offline. Kept until CACHE above changes.
var FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];
function fontFromCache(req) {
  return caches.match(req).then(function (cached) {
    return cached || fetch(req).then(function (res) {
      if (res.ok || res.type === 'opaque') { var copy = res.clone(); caches.open(CACHE).then(function (c) { return c.put(req, copy); }).catch(function () {}); }
      return res;
    });
  });
}

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var reqUrl;
  try { reqUrl = new URL(e.request.url); } catch (err) { return; }
  if (reqUrl.protocol === 'https:' && FONT_HOSTS.indexOf(reqUrl.hostname) >= 0) { e.respondWith(fontFromCache(e.request)); return; }
  if (reqUrl.origin !== self.location.origin) return;
  if (e.request.headers.has('range')) {
    var url = e.request.url.split('#')[0];
    e.respondWith(caches.match(url, { ignoreSearch: true }).then(function (cached) {
      if (cached) return rangeFromCache(e.request, cached);
      e.waitUntil(fetch(url, { credentials: 'same-origin' }).then(function (res) {
        if (res.ok && res.status === 200 && res.type === 'basic') return caches.open(CACHE).then(function (c) { return c.put(url, res); });
      }).catch(function () {}));
      return fetch(e.request);
    }));
    return;
  }
  e.respondWith(
    // Ask GitHub every time instead of the browser's 10-minute cache, so an update shows up the
    // first time the app is reopened online. Unchanged files come back as a quick "not modified".
    fetch(e.request.mode === 'navigate' ? e.request.url : e.request, { cache: 'no-cache', credentials: 'same-origin' }).then(function (res) {
      if (res.status === 200 && res.type === 'basic') { var copy = res.clone(); caches.open(CACHE).then(function (c) { return c.put(e.request, copy); }).catch(function () {}); }
      return res;
    }).catch(function () {
      return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match('index.html'); });
    })
  );
});
