// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v132';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/LeafletMap-5176c4352d77d85fa52e4ed25c21ac7a.js", "/adhan-home-app/_expo/static/js/web/[ch]-613b7346a590e892eee8202148a042df.js", "/adhan-home-app/_expo/static/js/web/[ch]-6bca7e00011afa6f4ca6b884b3472da8.js", "/adhan-home-app/_expo/static/js/web/[id]-640289d580426a884c6692a89830eeb5.js", "/adhan-home-app/_expo/static/js/web/[id]-6ae1449df9525e340ce1eaab830eac65.js", "/adhan-home-app/_expo/static/js/web/[id]-6ce336362a4d328a3b65a33d047c7243.js", "/adhan-home-app/_expo/static/js/web/[id]-8d715d0a36301a2c12e473e4ff97bc40.js", "/adhan-home-app/_expo/static/js/web/[id]-9bd931be5b55957df6baf55906c98ea9.js", "/adhan-home-app/_expo/static/js/web/[key]-9fe5bf61115b1508ce6aba7cef4d1e94.js", "/adhan-home-app/_expo/static/js/web/[kind]-dc9dac94a8f2a1a7c6d86d6ac4ac8191.js", "/adhan-home-app/_expo/static/js/web/[lesson]-0447685dcf1c189ebafbd340b2de85ef.js", "/adhan-home-app/_expo/static/js/web/[lesson]-ba1c6ae045c1a57a318915c1231805bb.js", "/adhan-home-app/_expo/static/js/web/[n]-52a8e22b094108d5132f73a2c89bbf78.js", "/adhan-home-app/_expo/static/js/web/[page]-aa4b3f52963c5de1dde7ecf23a530e70.js", "/adhan-home-app/_expo/static/js/web/[set]-ec58881ade0a302dc655cdb53b23cba8.js", "/adhan-home-app/_expo/static/js/web/[surah]-3345c96299f687e2007aa0d17c11aebb.js", "/adhan-home-app/_expo/static/js/web/[surah]-52fd77bd415ab5b255c6ab5501b2fe00.js", "/adhan-home-app/_expo/static/js/web/[surah]-71d7767071a01b08e25f97ed7b3ead4a.js", "/adhan-home-app/_expo/static/js/web/[surah]-7efd65b936e19c0d2b65311958d38923.js", "/adhan-home-app/_expo/static/js/web/__common-f7daa6527d51202e74df06919d8b25ed.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-0b329a0a87b93e2d2c8e60a06fa75c57.js", "/adhan-home-app/_expo/static/js/web/_layout-cd1a4130bf720ba7daf6b5acab3f840b.js", "/adhan-home-app/_expo/static/js/web/accessibility-443518deaa8c3430e38c401cfc517992.js", "/adhan-home-app/_expo/static/js/web/account-e07082a691370cb9ddaa3b756f648420.js", "/adhan-home-app/_expo/static/js/web/admin-1a6fefeda53796f476e62880e70f8531.js", "/adhan-home-app/_expo/static/js/web/ask-ae5b92d0813b9ad2082fde5eaec26ca9.js", "/adhan-home-app/_expo/static/js/web/book-155371ace621cfd458c145f7a39a61de.js", "/adhan-home-app/_expo/static/js/web/calendar-20b0d8d0fd1e421423648e8906cbf8a2.js", "/adhan-home-app/_expo/static/js/web/check-712e07c29c18996899342ed2cba68770.js", "/adhan-home-app/_expo/static/js/web/claim-db76f2bc4d47a606cbb66829028e5f4b.js", "/adhan-home-app/_expo/static/js/web/costs-680b0266b46577a0d9f2dd2eed104f3b.js", "/adhan-home-app/_expo/static/js/web/dates-7349e58c4a8cea81e8082cd1deacd39b.js", "/adhan-home-app/_expo/static/js/web/discover-cb41d008f5b545c7f54d8f609497c22a.js", "/adhan-home-app/_expo/static/js/web/duas-a6c2c46ce01ff449ecccb694d5ee5d08.js", "/adhan-home-app/_expo/static/js/web/edit-e2b572d8d796598538dba04d03634675.js", "/adhan-home-app/_expo/static/js/web/eleven-53a6b2a898300f4ec8aae5f0be15ce66.js", "/adhan-home-app/_expo/static/js/web/entry-280d89c7971173f67df00890df0b8599.js", "/adhan-home-app/_expo/static/js/web/events-1adfaed9b14de0bdcd99e2586cdc121d.js", "/adhan-home-app/_expo/static/js/web/explore-775392140ed656a058df2c0d838d7af0.js", "/adhan-home-app/_expo/static/js/web/features-79d86ded0ac6d8ca4621457665401c74.js", "/adhan-home-app/_expo/static/js/web/feedback-6a6c9f63a0bb3006eca05cbc05c434c9.js", "/adhan-home-app/_expo/static/js/web/full-7a32a2a4f5feff904bdad49bf3caf636.js", "/adhan-home-app/_expo/static/js/web/glyphs-164e238f2d2df9d328afc70dff5c5f39.js", "/adhan-home-app/_expo/static/js/web/hadith-2bf6a1d6b2009fbcb6bab7556841c1e0.js", "/adhan-home-app/_expo/static/js/web/hajj-ea92288c6fd914c224ba5f5ab5dc6064.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-d43dd3cbba609a914aefb5ca668a25bb.js", "/adhan-home-app/_expo/static/js/web/inbox-163e06f805b3fdb4a4b93a978868eb74.js", "/adhan-home-app/_expo/static/js/web/index-19f7d0c378de1cfbc9d1f94140c2ef38.js", "/adhan-home-app/_expo/static/js/web/index-3fe99126c3ff43c5797aa05e727b6bfd.js", "/adhan-home-app/_expo/static/js/web/index-5c2127796792b72b3803824fe06cea39.js", "/adhan-home-app/_expo/static/js/web/index-686a20cfb5d3901ff6b499ddd3bf0124.js", "/adhan-home-app/_expo/static/js/web/index-804451145c06b296fb389839ba0b6934.js", "/adhan-home-app/_expo/static/js/web/index-91f5cbf62509081178e185bec9033b90.js", "/adhan-home-app/_expo/static/js/web/index-93edda967739f27b17dcce38ff64d819.js", "/adhan-home-app/_expo/static/js/web/index-9ed13fdf1489f34d1bb9344b2e2deb86.js", "/adhan-home-app/_expo/static/js/web/index-a63393ac3af5175a662ee05c120e3f77.js", "/adhan-home-app/_expo/static/js/web/index-b701bd92b5f0e3f6f0bce2c0c7f5e39d.js", "/adhan-home-app/_expo/static/js/web/index-b78719d83d27db1b586bc3b2dc3ccd81.js", "/adhan-home-app/_expo/static/js/web/index-bf46680b1e1fca01680691b6faf18016.js", "/adhan-home-app/_expo/static/js/web/index-c11cf16968bb8e17b4f205433b1ab03c.js", "/adhan-home-app/_expo/static/js/web/index-c2635e4e8eedb135692e7d40f20b8d23.js", "/adhan-home-app/_expo/static/js/web/index-d1ba400218685993b7d1545cc53e65c9.js", "/adhan-home-app/_expo/static/js/web/index-e4db8be4e2c7663b5c29dfe6a4a20110.js", "/adhan-home-app/_expo/static/js/web/index-f3cc903608596df1169c2f3a17a0c142.js", "/adhan-home-app/_expo/static/js/web/install-50b094a3f869e92b5e42646e9f039745.js", "/adhan-home-app/_expo/static/js/web/itinerary-4b9cc3e8dec25fe2809d7f4141aebe46.js", "/adhan-home-app/_expo/static/js/web/kalimas-6f9d534cc25a20ea1676ab6c853de983.js", "/adhan-home-app/_expo/static/js/web/learn-7c4b4bdf3577189ff00ca409e3655e7f.js", "/adhan-home-app/_expo/static/js/web/library-be1155c8447f459a064cbc3a8244d595.js", "/adhan-home-app/_expo/static/js/web/live-6db5686534fec5533913099f76ae70b3.js", "/adhan-home-app/_expo/static/js/web/location-59ec89c17dbda98b3e05f18dc52cdeb0.js", "/adhan-home-app/_expo/static/js/web/me-f8eefa17725c1f289036cf5ca5c5b3a4.js", "/adhan-home-app/_expo/static/js/web/method-0e23256dcf852a5ba2e50b02b88aca6f.js", "/adhan-home-app/_expo/static/js/web/mictest-12e95ee0caed32050e2aca9bc50640a7.js", "/adhan-home-app/_expo/static/js/web/mosques-dd7ed48722798d88b88d231a0854bfa2.js", "/adhan-home-app/_expo/static/js/web/notifications-0d5fb70e4dd207d7f4ae16621fc89fa3.js", "/adhan-home-app/_expo/static/js/web/organizer-a0106b0015a461a54e32fd0e0161857a.js", "/adhan-home-app/_expo/static/js/web/packing-e1698604e5dcd156a63f9a0cb549de4a.js", "/adhan-home-app/_expo/static/js/web/placement-0d59d83b492b22a9883382ad16eb7fdd.js", "/adhan-home-app/_expo/static/js/web/places-bde2701537467b8edb9a786156dab6d5.js", "/adhan-home-app/_expo/static/js/web/plan-8462ad42056bb6fd23bbdcae8c94823f.js", "/adhan-home-app/_expo/static/js/web/plan-d03231fa5a963899d51113f36b9822ea.js", "/adhan-home-app/_expo/static/js/web/plans-366bff730428094fc5070078dc79d124.js", "/adhan-home-app/_expo/static/js/web/preferences-1f388530b0ed5d153b9989e4bbe84bed.js", "/adhan-home-app/_expo/static/js/web/premium-fca4dbdc94368aa355b55b45e176e1cb.js", "/adhan-home-app/_expo/static/js/web/privacy-3c70ede404404f5051bda8c84f95f472.js", "/adhan-home-app/_expo/static/js/web/prophets-39233e47cbaf7fb8697eef707238879a.js", "/adhan-home-app/_expo/static/js/web/qibla-92ca6103dfa25b87f10f6c4f52fc2156.js", "/adhan-home-app/_expo/static/js/web/quiz-86333333e90cfc36c30ba2b2004b9742.js", "/adhan-home-app/_expo/static/js/web/quran-b4ffef348d1926e4f162163c72ebf779.js", "/adhan-home-app/_expo/static/js/web/quran-search-8e3b316537e714d503b383394dc6b41a.js", "/adhan-home-app/_expo/static/js/web/ramadan-d9c1e50daca0657954eb62bc91690a7c.js", "/adhan-home-app/_expo/static/js/web/record-e9ca9488f358d121e03bafec27674527.js", "/adhan-home-app/_expo/static/js/web/saved-b224ce09889d2f65e7a382eb85be91d5.js", "/adhan-home-app/_expo/static/js/web/search-decfd07765a06420b0358a74b11564de.js", "/adhan-home-app/_expo/static/js/web/seerah-11e148a4c0c25407e0b8eccce17e4206.js", "/adhan-home-app/_expo/static/js/web/selftest-8aa38714839a41e3767e64e7cb059a48.js", "/adhan-home-app/_expo/static/js/web/settings-00936f6fe41e78deedecab868ed4abb2.js", "/adhan-home-app/_expo/static/js/web/sheikhs-d744af6d7c7c98778494816b85f1aa52.js", "/adhan-home-app/_expo/static/js/web/sira-06c916474f8f75dfa375a6ed7427a4df.js", "/adhan-home-app/_expo/static/js/web/sources-25d3a83d60d75307946c3c114b4072dc.js", "/adhan-home-app/_expo/static/js/web/speakers-74bdee063aa572ae88eaa70d316cb0de.js", "/adhan-home-app/_expo/static/js/web/terms-d7582fd6bce2e31df91675ca907f88fb.js", "/adhan-home-app/_expo/static/js/web/today-b208166ed07f65d2528476dcb00d11fd.js", "/adhan-home-app/_expo/static/js/web/tour-1a246cdae60755d130ec3facd137cc1f.js", "/adhan-home-app/_expo/static/js/web/travel-7557483e783596b2905d72f1d86705fc.js", "/adhan-home-app/_expo/static/js/web/trip-438e11acff994fa4ca66af73dbf49009.js", "/adhan-home-app/_expo/static/js/web/visa-1b2bec94982fcbdd79e816b220944123.js", "/adhan-home-app/_expo/static/js/web/voice-856d9f3db4afa75a89c87110fe826751.js", "/adhan-home-app/_expo/static/js/web/wallpapers-c2daca520b5a79680d71b9b09808ea63.js", "/adhan-home-app/_expo/static/js/web/welcome-5b3cb153ba6894480857296ed0f91479.js", "/adhan-home-app/_expo/static/js/web/zakat-6e9831c879b8b8689a3baa4ac2cc1562.js"];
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
