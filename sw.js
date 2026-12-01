// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v119';
const BASE = '/adhan-home-app';
const SHELL = [BASE + '/', BASE + '/manifest.webmanifest', BASE + '/icons/icon-192.png', BASE + '/icons/icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

// Hashed app files and fonts never change, so they live in their own cache that survives updates:
// after a new version only the files that actually changed are downloaded again.
const ASSETS = 'adhan-home-assets';
const KEEP_ASSETS = 300;

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      // Only old app shells. Saved books, voices and audio live in their own caches and must survive updates.
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('adhan-home-v') && k !== VERSION).map((k) => caches.delete(k))))
      // Old versions' files pile up; keep the newest few hundred.
      .then(() => caches.open(ASSETS))
      .then((c) => c.keys().then((reqs) => Promise.all(reqs.slice(0, Math.max(0, reqs.length - KEEP_ASSETS)).map((r) => c.delete(r)))))
      .then(() => self.clients.claim()),
  );
});

// Every screen's code, listed by the build. After the page asks (see index.html), the files not yet
// saved are fetched one at a time, so screens never opened still work offline later.
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/LeafletMap-4e8ddd82f114402912ed1d02c14e10b8.js", "/adhan-home-app/_expo/static/js/web/[ch]-5d2b1fd29e2a3537f92d137a0f4695bb.js", "/adhan-home-app/_expo/static/js/web/[ch]-a72da35d34624c7d6d3840fd5d79df9f.js", "/adhan-home-app/_expo/static/js/web/[id]-1820d6b575582e378ffe71c9bf30e310.js", "/adhan-home-app/_expo/static/js/web/[id]-2678b17412145b862067140cd863c358.js", "/adhan-home-app/_expo/static/js/web/[id]-2a98ad5fbe3389674414ed74dbffd276.js", "/adhan-home-app/_expo/static/js/web/[id]-43e443bf8e171dfd1b10826aba2f8fdc.js", "/adhan-home-app/_expo/static/js/web/[id]-5f7aeec3f291d592264bda69c81c2738.js", "/adhan-home-app/_expo/static/js/web/[id]-9d8a37716e6ffc55ae8feb2de594aac5.js", "/adhan-home-app/_expo/static/js/web/[key]-8333fab00d428c023d7b642aa5c6deeb.js", "/adhan-home-app/_expo/static/js/web/[kind]-daa7f6eae4425046f9cb971a3490f64e.js", "/adhan-home-app/_expo/static/js/web/[lesson]-470d92ee3682af33ea11148ff514234d.js", "/adhan-home-app/_expo/static/js/web/[n]-567b0911480d959f2e9d36d44a474ca8.js", "/adhan-home-app/_expo/static/js/web/[page]-1992094166efc463f8ece27a5c491e47.js", "/adhan-home-app/_expo/static/js/web/[set]-674b0793d837e89e990c331b476f06b3.js", "/adhan-home-app/_expo/static/js/web/[surah]-00f5cf9b2c16bb3f5d376a5300ede051.js", "/adhan-home-app/_expo/static/js/web/[surah]-24193f2ac86a65a3d56435e1472d134c.js", "/adhan-home-app/_expo/static/js/web/[surah]-6249e5bbace249b7c9a5d58ff8b498df.js", "/adhan-home-app/_expo/static/js/web/[surah]-79cce5e771869c0f2dfcd3787c0d63eb.js", "/adhan-home-app/_expo/static/js/web/__common-9f8847d65c1012072629c5dc88ca6deb.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-7d3537865edb36647deb7e1b40af3c29.js", "/adhan-home-app/_expo/static/js/web/_layout-f0985a66de3969532bc0becf5e394be7.js", "/adhan-home-app/_expo/static/js/web/accessibility-d861086fa32b7c0744476165ee5f6ea4.js", "/adhan-home-app/_expo/static/js/web/account-78fb9b4ec1659227aab6f9f9d9b8151c.js", "/adhan-home-app/_expo/static/js/web/admin-a916c808a1992aeb75f85c874cace600.js", "/adhan-home-app/_expo/static/js/web/ask-c26f7743adbe41bcbbd3c837d7b3996b.js", "/adhan-home-app/_expo/static/js/web/book-a8b5b516f757bc019cfde659eb93997d.js", "/adhan-home-app/_expo/static/js/web/calendar-b9bcea81fc3b97ceb48d1c9d2cfed928.js", "/adhan-home-app/_expo/static/js/web/check-fd3611fe9fcef90281a0a039a802b22c.js", "/adhan-home-app/_expo/static/js/web/claim-168ce9b32b57129d125e6844c0504285.js", "/adhan-home-app/_expo/static/js/web/costs-40226af40fdc056b4ae182373d51e3a5.js", "/adhan-home-app/_expo/static/js/web/dates-52c2455152f4bdce54c5850387b6a975.js", "/adhan-home-app/_expo/static/js/web/discover-5bb40b852c2febfe50f666cee88c7cb5.js", "/adhan-home-app/_expo/static/js/web/duas-c86340fe06196f822001709e107ca20f.js", "/adhan-home-app/_expo/static/js/web/edit-60fc7a4edee0a7685849cd3614b143a6.js", "/adhan-home-app/_expo/static/js/web/eleven-feb2861c3c6810664d2170accfb82039.js", "/adhan-home-app/_expo/static/js/web/entry-37024f6834aef68257cbaf834401daaa.js", "/adhan-home-app/_expo/static/js/web/events-a6ebff74e2693b9df2346d70ee275db4.js", "/adhan-home-app/_expo/static/js/web/explore-83306b0c8835f01da395e482e50f0f47.js", "/adhan-home-app/_expo/static/js/web/features-13fe36571c059b59d6f7eb27d1c0f2d8.js", "/adhan-home-app/_expo/static/js/web/feedback-9402491ae01e9069f932221d6ceab9ee.js", "/adhan-home-app/_expo/static/js/web/full-09b72fb31b5445af2d3bf699ee0e5a56.js", "/adhan-home-app/_expo/static/js/web/glyphs-90aee94ed4d192c96b6d2a7ff2efda02.js", "/adhan-home-app/_expo/static/js/web/hadith-4dedf7124536fd8990bdb2f938c13da2.js", "/adhan-home-app/_expo/static/js/web/hajj-5846610fdc672c48ce8aac313d3b0ecc.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-1752a86d94a66402accea0f448f78865.js", "/adhan-home-app/_expo/static/js/web/inbox-fefa5aa86fffd71c54851c42cbc1e7cb.js", "/adhan-home-app/_expo/static/js/web/index-29e9ca1414a3630fb24b2fec7808cafa.js", "/adhan-home-app/_expo/static/js/web/index-2b46614556c4dbb48a5357fda3ca49e2.js", "/adhan-home-app/_expo/static/js/web/index-329197bce47813b54c103fdce95866d8.js", "/adhan-home-app/_expo/static/js/web/index-3c3e7edead23e4fe5e12217843805331.js", "/adhan-home-app/_expo/static/js/web/index-44ca0616ffcf62f39eb74b6530be2171.js", "/adhan-home-app/_expo/static/js/web/index-568675d85ede9ec9b4bf84bee57d1c2c.js", "/adhan-home-app/_expo/static/js/web/index-576945b367fb0d07b0bc709a19c9b532.js", "/adhan-home-app/_expo/static/js/web/index-5b6873226d7737d41edde54ca7fb845d.js", "/adhan-home-app/_expo/static/js/web/index-6db83680f059e1ff526e251eb47b2a1e.js", "/adhan-home-app/_expo/static/js/web/index-8f5631d58e6aec4c89ff97a5b08f2d96.js", "/adhan-home-app/_expo/static/js/web/index-bbadd360f3dfe6d7b8654b79fd89c76d.js", "/adhan-home-app/_expo/static/js/web/index-c9bfe5eeeea80f2ddce49ebbd6989ed0.js", "/adhan-home-app/_expo/static/js/web/index-cf485d029ebd7b064f7c4b98075fa6de.js", "/adhan-home-app/_expo/static/js/web/index-f39e08ecce22b37f8f2dff0acc90f7f2.js", "/adhan-home-app/_expo/static/js/web/index-f42477cce51977758f2a8cb114bba448.js", "/adhan-home-app/_expo/static/js/web/index-fe60e0bc8544a717f54e25aa3102aa4d.js", "/adhan-home-app/_expo/static/js/web/install-a0044ac1fad4cdde0a5adeff1f1686c5.js", "/adhan-home-app/_expo/static/js/web/itinerary-923c94591d7be5ac26942603e186699f.js", "/adhan-home-app/_expo/static/js/web/kalimas-4c2d6b72eda56fd53894ba1b2510c518.js", "/adhan-home-app/_expo/static/js/web/learn-257194d5dda9736ec2c88533756b4933.js", "/adhan-home-app/_expo/static/js/web/library-f2bdc39c8e583a6afe50191875a04f11.js", "/adhan-home-app/_expo/static/js/web/live-5def1e9021a2329c871b3b365ef4fe80.js", "/adhan-home-app/_expo/static/js/web/location-a509ccae9321b059c5dd69f5e64a7c7f.js", "/adhan-home-app/_expo/static/js/web/me-a17fad9aff2a5194bd90e96d4c06de22.js", "/adhan-home-app/_expo/static/js/web/method-16210b2558ce70f6a74b09a9ceabe682.js", "/adhan-home-app/_expo/static/js/web/mictest-d5017839b4eaa48b8d402b41c80cbdd6.js", "/adhan-home-app/_expo/static/js/web/mosques-a06bea7d5da70c48517231a78080308b.js", "/adhan-home-app/_expo/static/js/web/notifications-6628933f01e7f3822ff56d450d5f587e.js", "/adhan-home-app/_expo/static/js/web/organizer-4e0d5a0bf577ef733b8bc18e272f092f.js", "/adhan-home-app/_expo/static/js/web/packing-d85c1814f96db0ba0980162b1730fab2.js", "/adhan-home-app/_expo/static/js/web/places-241780e812e3a4030bc54e9eb93f4273.js", "/adhan-home-app/_expo/static/js/web/plan-20f3503fc62d702d924b2c534a4436bd.js", "/adhan-home-app/_expo/static/js/web/plan-db183f4896d5b283a476be51e931f84c.js", "/adhan-home-app/_expo/static/js/web/plans-681852bdc743f667e69cdd10740438b1.js", "/adhan-home-app/_expo/static/js/web/preferences-8a2a1d6d5b2647724b8b21e866bcb21d.js", "/adhan-home-app/_expo/static/js/web/premium-d562815d6329944011671dacd5324c50.js", "/adhan-home-app/_expo/static/js/web/privacy-af483d5ef299b111218c1c2ffa32a75b.js", "/adhan-home-app/_expo/static/js/web/prophets-2ad4e627a0d9b5c16ade2d0f6aecf057.js", "/adhan-home-app/_expo/static/js/web/qibla-f6e9f102c05365b2632f9d272aec5970.js", "/adhan-home-app/_expo/static/js/web/quiz-9a50917709ee83374559749ff09eaa1c.js", "/adhan-home-app/_expo/static/js/web/quran-0ad39cff48ef007dee2bac4b03c096fe.js", "/adhan-home-app/_expo/static/js/web/quran-search-1098e217b923bd68ae9354d6cdd34542.js", "/adhan-home-app/_expo/static/js/web/ramadan-e9cebb6849ba1044e0221956cc2d4efb.js", "/adhan-home-app/_expo/static/js/web/record-93fa07b060cab920848f2c6900a20449.js", "/adhan-home-app/_expo/static/js/web/saved-3413a72030b06c0c6be184d09b516e98.js", "/adhan-home-app/_expo/static/js/web/search-cc45052b5902047507cd39df8fdb1a89.js", "/adhan-home-app/_expo/static/js/web/seerah-7cf204512cf30f7674634cbc5a136b51.js", "/adhan-home-app/_expo/static/js/web/selftest-f992984d979f71669f725fff1174c995.js", "/adhan-home-app/_expo/static/js/web/settings-9f483f0bf3467abdbeff34d6846f817f.js", "/adhan-home-app/_expo/static/js/web/sheikhs-a1e5303d9511a5b282f1f818f6abae24.js", "/adhan-home-app/_expo/static/js/web/sira-a41e0d20794d10165e54b0bfc0b75296.js", "/adhan-home-app/_expo/static/js/web/sources-8a058a4d4a27851fd1aa27d4233c5192.js", "/adhan-home-app/_expo/static/js/web/speakers-0e74714424d07f347b66f089c3d9ba0e.js", "/adhan-home-app/_expo/static/js/web/terms-ab9688c6f2654b515506f35128c49c38.js", "/adhan-home-app/_expo/static/js/web/today-5bfcfce43cb9040d75fd8ef0524b79a7.js", "/adhan-home-app/_expo/static/js/web/tour-111a7a619a9c2f1b14928f680b3d6289.js", "/adhan-home-app/_expo/static/js/web/trip-351221dae1e3666c6afcb67edcc8bd05.js", "/adhan-home-app/_expo/static/js/web/visa-c69f4f104d609a47469a6885c4e55261.js", "/adhan-home-app/_expo/static/js/web/voice-38dec747f9d287cc6912bd08a93ae853.js", "/adhan-home-app/_expo/static/js/web/wallpapers-c8a9783297bb3599c8ba9450554eb41f.js", "/adhan-home-app/_expo/static/js/web/welcome-6f14f836bd99e48a2eeb0539186103c0.js", "/adhan-home-app/_expo/static/js/web/zakat-79a5fd4e3239c3cd61b42db3a4320622.js"];
async function warm() {
  const c = await caches.open(ASSETS);
  for (const u of CHUNKS) {
    if (await c.match(u)) continue;
    try {
      const r = await fetch(u);
      if (r.ok) await c.put(u, r);
    } catch {
      return; // offline or flaky: try again next visit
    }
  }
}
self.addEventListener('message', (event) => {
  if (event.data === 'warm') event.waitUntil(warm());
});

// Quran audio the person saved for offline (see src/lib/offlineAudio.ts). Saved files play from
// here, with byte ranges so seeking works; everything else goes to the network as usual.
const AUDIO_CACHE = 'adhan-home-quran-audio';
const AUDIO_HOSTS = ['download.quranicaudio.com', 'mirrors.quranicaudio.com', 'everyayah.com', 'verses.quran.com', 'cdn.islamic.network', 'audio.qurancdn.com'];

async function savedAudio(req) {
  const cache = await caches.open(AUDIO_CACHE);
  const hit = await cache.match(req.url);
  if (!hit) return fetch(req);
  const range = req.headers.get('range');
  if (!range) return hit;
  const buf = await hit.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(range);
  const size = buf.byteLength;
  const start = m && m[1] ? Number(m[1]) : 0;
  const end = Math.min(m && m[2] ? Number(m[2]) : size - 1, size - 1);
  if (start >= size) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': hit.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': `bytes ${start}-${end}/${size}`,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes',
    },
  });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (AUDIO_HOSTS.includes(url.host)) {
    event.respondWith(savedAudio(req).catch(() => fetch(req)));
    return;
  }
  if (url.origin !== self.location.origin) return; // Quran text handles its own caching

  // Pages: the newest page if the network answers quickly, otherwise the saved one straight away
  // (so a slow connection never leaves a blank screen), updating the saved copy in the background.
  if (req.mode === 'navigate') {
    const fresh = fetch(req).then((res) => {
      if (res.ok || res.status === 404) {
        const copy = res.clone();
        caches.open(VERSION).then((c) => c.put(BASE + '/', copy));
      }
      return res;
    });
    event.respondWith(
      caches.match(BASE + '/').then((saved) => {
        if (!saved) return fresh;
        const late = new Promise((resolve) => setTimeout(() => resolve(saved), 1500));
        return Promise.race([fresh.catch(() => saved), late]);
      }),
    );
    event.waitUntil(fresh.then(() => undefined, () => undefined));
    return;
  }

  // Hashed app files, fonts and images: cache first.
  if (url.pathname.startsWith(BASE + '/_expo/') || url.pathname.startsWith(BASE + '/assets/') || url.pathname.startsWith(BASE + '/icons/')) {
    event.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(ASSETS).then((c) => c.put(req, copy));
            }
            return res;
          }),
      ),
    );
  }
});

// Alerts sent by the server (web push), so they arrive even when Adhan Home is closed.
self.addEventListener('push', (event) => {
  let d = {};
  try {
    d = event.data ? event.data.json() : {};
  } catch (e) {
    d = { body: event.data ? event.data.text() : '' };
  }
  const title = d.title || 'Adhan Home';
  const icon = new URL('icons/icon-192.png', self.registration.scope).href;
  event.waitUntil(
    self.registration.showNotification(title, {
      body: d.body || '',
      icon,
      badge: icon,
      // The same tag as the alert the open app shows, so the two never double up.
      tag: d.tag || title,
      data: { url: d.url || '/' },
    }),
  );
});

// Clicking a notification brings the app forward, on the right screen.
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const path = String((event.notification.data && event.notification.data.url) || '/').replace(/^\/+/, '');
  const target = new URL(path, self.registration.scope).href;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      const open = list.find((c) => 'focus' in c);
      if (open) {
        if (path && 'navigate' in open) open.navigate(target).catch(() => {});
        return open.focus();
      }
      return self.clients.openWindow(target);
    }),
  );
});
