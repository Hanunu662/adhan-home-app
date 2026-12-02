// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v141';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/LeafletMap-9019dce6f89a03a4f38efa21277ec150.js", "/adhan-home-app/_expo/static/js/web/[ch]-ac09c886befc3aa27766485d4feeae32.js", "/adhan-home-app/_expo/static/js/web/[ch]-edda720c48cccec94fe31ec5f35d5d99.js", "/adhan-home-app/_expo/static/js/web/[id]-0db86b9e1766b47acfb4eae7896f6434.js", "/adhan-home-app/_expo/static/js/web/[id]-0f6663ce5d40d21b3148031a0498df8c.js", "/adhan-home-app/_expo/static/js/web/[id]-1eacbbb4b5a9e9e0d190254a5b3311c6.js", "/adhan-home-app/_expo/static/js/web/[id]-252fdc91b47fe0ff3fd2167506a1ec6b.js", "/adhan-home-app/_expo/static/js/web/[id]-cdd70b146b98cc0e46126a88757afeaf.js", "/adhan-home-app/_expo/static/js/web/[key]-66b25599857798ea78fdca61e5efac58.js", "/adhan-home-app/_expo/static/js/web/[kind]-9996e2cf046d9279afbe420ebfc35925.js", "/adhan-home-app/_expo/static/js/web/[lesson]-7a7b67f019c8844971f352bcf9b49b1c.js", "/adhan-home-app/_expo/static/js/web/[lesson]-cd921248511fc73f085da3335a81c536.js", "/adhan-home-app/_expo/static/js/web/[n]-6eb04f0440b57a8d5586f7e20a5c0376.js", "/adhan-home-app/_expo/static/js/web/[page]-5fb1499ed48e30050ccf299c907180d7.js", "/adhan-home-app/_expo/static/js/web/[set]-9e6a4f99d4dc5139998119c3b91f2a04.js", "/adhan-home-app/_expo/static/js/web/[surah]-aee5d2608f290b23171ea3b9c55d833b.js", "/adhan-home-app/_expo/static/js/web/[surah]-c2ea2a59a0b6b26925ef47df8e1628ed.js", "/adhan-home-app/_expo/static/js/web/[surah]-c494f3a0e3e9e400d808589093e92bbd.js", "/adhan-home-app/_expo/static/js/web/[surah]-d1bd8c818e9c36e6c2e4460cb93f1ae7.js", "/adhan-home-app/_expo/static/js/web/__common-fac216b971f1368b5d3acb7d761f78f4.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-b0cd993b9fb91392414f430cebca497a.js", "/adhan-home-app/_expo/static/js/web/_layout-cd1a4130bf720ba7daf6b5acab3f840b.js", "/adhan-home-app/_expo/static/js/web/accessibility-a8b562402fcc2b9a25d69eacab9738b9.js", "/adhan-home-app/_expo/static/js/web/account-1d231e017beb8f1f4cd37f14d118f981.js", "/adhan-home-app/_expo/static/js/web/admin-d4a5ef81e155c98a08412a91347596ad.js", "/adhan-home-app/_expo/static/js/web/ask-8d8070ff03daa3a64b59f24d75ad7b38.js", "/adhan-home-app/_expo/static/js/web/book-155371ace621cfd458c145f7a39a61de.js", "/adhan-home-app/_expo/static/js/web/calendar-866bbd7186d551440062e53b483cb217.js", "/adhan-home-app/_expo/static/js/web/check-d914ead01545d9b4badace939292b423.js", "/adhan-home-app/_expo/static/js/web/claim-45a4dde10b5a412a20f39fa9d0c8c34b.js", "/adhan-home-app/_expo/static/js/web/costs-cd6e0762321e0f41eb3c09655d1aafae.js", "/adhan-home-app/_expo/static/js/web/dates-7349e58c4a8cea81e8082cd1deacd39b.js", "/adhan-home-app/_expo/static/js/web/discover-cb41d008f5b545c7f54d8f609497c22a.js", "/adhan-home-app/_expo/static/js/web/duas-721c676b844bd78d7a64ad5ba1ef4feb.js", "/adhan-home-app/_expo/static/js/web/edit-573fbda80a0a7f9f19f291b400bbadaa.js", "/adhan-home-app/_expo/static/js/web/eleven-1a5a96c68936aa7a6dcab644e24903db.js", "/adhan-home-app/_expo/static/js/web/entry-7397ecf2508c3465021806227ccef5c1.js", "/adhan-home-app/_expo/static/js/web/events-aa7c6e69fe7e322f25b180f6ea80c29d.js", "/adhan-home-app/_expo/static/js/web/explore-775392140ed656a058df2c0d838d7af0.js", "/adhan-home-app/_expo/static/js/web/features-084ff4cc2776eb050febb424c4fc462c.js", "/adhan-home-app/_expo/static/js/web/feedback-6fe83d33bf7c64816e01928f6c8ca94c.js", "/adhan-home-app/_expo/static/js/web/full-2a1a55b6b97af8f82a9d7d9537aa9370.js", "/adhan-home-app/_expo/static/js/web/glyphs-e63dd968e120d7238d7bd98902bbe8c4.js", "/adhan-home-app/_expo/static/js/web/hadith-ffcba8e341f6c520616bf764d46c4f4b.js", "/adhan-home-app/_expo/static/js/web/hajj-d1c0797dca84f34057e97d1a76b3b9cb.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-1c534c110936ed965ac53d2e8eaefee1.js", "/adhan-home-app/_expo/static/js/web/inbox-163e06f805b3fdb4a4b93a978868eb74.js", "/adhan-home-app/_expo/static/js/web/index-02203e861cff664b149d7352b6414908.js", "/adhan-home-app/_expo/static/js/web/index-11db24af7fdff2ba9856fa9c29e5014b.js", "/adhan-home-app/_expo/static/js/web/index-1f1e467303580abe08492523d3ed97d4.js", "/adhan-home-app/_expo/static/js/web/index-22c1eb60bf6703a0b15cbcf2757552c0.js", "/adhan-home-app/_expo/static/js/web/index-319afb2db6c4afea6cedead0ba599f4a.js", "/adhan-home-app/_expo/static/js/web/index-40fa7dfa973224265d8c627ffdd4a87c.js", "/adhan-home-app/_expo/static/js/web/index-5e11c379074888616d5228e73e19169e.js", "/adhan-home-app/_expo/static/js/web/index-65a589bce9f2bb4ec0ef649c4f5c115b.js", "/adhan-home-app/_expo/static/js/web/index-66c7575b666864e1a208bd9f267b12a3.js", "/adhan-home-app/_expo/static/js/web/index-81922563a3f9ddf20855d49db36a7520.js", "/adhan-home-app/_expo/static/js/web/index-99639c70bea902296f2354d30c71dc94.js", "/adhan-home-app/_expo/static/js/web/index-9ed13fdf1489f34d1bb9344b2e2deb86.js", "/adhan-home-app/_expo/static/js/web/index-cbd85056f210c81d30fc67b3425c2d68.js", "/adhan-home-app/_expo/static/js/web/index-ddbabbd403ae1369bff324442093ef05.js", "/adhan-home-app/_expo/static/js/web/index-ea62df956634f266cda749d0c3773cef.js", "/adhan-home-app/_expo/static/js/web/index-f3503e1178c589b0b77fd0c632ad5b82.js", "/adhan-home-app/_expo/static/js/web/index-fa214a09a497f4f54061eb5fb1eb2083.js", "/adhan-home-app/_expo/static/js/web/install-84139a03f76554261e9759487d8e8f0b.js", "/adhan-home-app/_expo/static/js/web/itinerary-fab9a23a978dde7ad046f4c714332d1e.js", "/adhan-home-app/_expo/static/js/web/kalimas-f91410b22027cd431b25b67ef77bab46.js", "/adhan-home-app/_expo/static/js/web/learn-362f3076d59895580ac34a6f761414a4.js", "/adhan-home-app/_expo/static/js/web/library-30118ae5d50b084daa3614f896292cbe.js", "/adhan-home-app/_expo/static/js/web/live-d8f6327ee17649b27f23bdc0073f8870.js", "/adhan-home-app/_expo/static/js/web/location-a7f20f46c4e1e185eb84c8065f5fd0e4.js", "/adhan-home-app/_expo/static/js/web/me-4f3710cebff463bf7211a5a4952ef9e3.js", "/adhan-home-app/_expo/static/js/web/method-0e23256dcf852a5ba2e50b02b88aca6f.js", "/adhan-home-app/_expo/static/js/web/mictest-8d50c79dd91a408a632234dd3111f217.js", "/adhan-home-app/_expo/static/js/web/mosques-993485a7f5e9d23b6d6cd40781c0823e.js", "/adhan-home-app/_expo/static/js/web/notifications-ada241e41ccc790de95110468eccf2fc.js", "/adhan-home-app/_expo/static/js/web/organizer-a0e3f93ea2c525d778e9037484d27d1b.js", "/adhan-home-app/_expo/static/js/web/packing-99f9a577e53b8cb801847ce93b351f2e.js", "/adhan-home-app/_expo/static/js/web/placement-2c374e9fbb0fafe7b87d7e2963b3ec02.js", "/adhan-home-app/_expo/static/js/web/places-b3c8c3c3a1ffc1ffa5713a178185efc9.js", "/adhan-home-app/_expo/static/js/web/plan-4fe3fb85e616d3b767abbaaa7e1563f6.js", "/adhan-home-app/_expo/static/js/web/plan-6194de1819b1c917dd5f03774158094c.js", "/adhan-home-app/_expo/static/js/web/plans-9d268adf05f6d0e3934a9c0073106dc4.js", "/adhan-home-app/_expo/static/js/web/preferences-522f9c4c5d712f505a193609be603195.js", "/adhan-home-app/_expo/static/js/web/premium-611e14f9ad313e890150a03b4ebb4705.js", "/adhan-home-app/_expo/static/js/web/privacy-3c70ede404404f5051bda8c84f95f472.js", "/adhan-home-app/_expo/static/js/web/prophets-d6626db9b77609f4385e4200d335098f.js", "/adhan-home-app/_expo/static/js/web/qibla-252994e95bb04fa0d67685464900fee7.js", "/adhan-home-app/_expo/static/js/web/quiz-8e9f605a51265f869728d3fe47e2ff41.js", "/adhan-home-app/_expo/static/js/web/quran-017711bf09436f0629325a36998e904b.js", "/adhan-home-app/_expo/static/js/web/quran-search-ae0d4430aa24d4cec3cf28248ce8b64b.js", "/adhan-home-app/_expo/static/js/web/ramadan-5eb05c8aebacdc139a2fcc42e453b3f5.js", "/adhan-home-app/_expo/static/js/web/record-35f6836d26f4a4f38172973ad005508a.js", "/adhan-home-app/_expo/static/js/web/saved-b1c33960233421cd32de3dfa9e063118.js", "/adhan-home-app/_expo/static/js/web/search-9af7ddf4ef3d36ea33b74f5e419c0e6a.js", "/adhan-home-app/_expo/static/js/web/seerah-48f0d1a8fb44da843fa4edd623fcd1c9.js", "/adhan-home-app/_expo/static/js/web/selftest-6ef8df076b0bdf37b3f90152c326ccc8.js", "/adhan-home-app/_expo/static/js/web/settings-5991c0ec99a811c3011e01950f636932.js", "/adhan-home-app/_expo/static/js/web/sheikhs-6d210a92864f11724df53378d4fcd56b.js", "/adhan-home-app/_expo/static/js/web/sira-1d980b59db3dcb776e85b1127cf43ebe.js", "/adhan-home-app/_expo/static/js/web/sources-6a291962a002ae05744b7f0a491dff40.js", "/adhan-home-app/_expo/static/js/web/speakers-feb0a956794ca346301cd942a11d422a.js", "/adhan-home-app/_expo/static/js/web/terms-d7582fd6bce2e31df91675ca907f88fb.js", "/adhan-home-app/_expo/static/js/web/today-b208166ed07f65d2528476dcb00d11fd.js", "/adhan-home-app/_expo/static/js/web/tour-3f0f885793d90ceb000f24a3fcb638f8.js", "/adhan-home-app/_expo/static/js/web/travel-6ba539441eebe92eba73121a855942bf.js", "/adhan-home-app/_expo/static/js/web/trip-a0e4d3f51f68e52fae22c492a07e74e0.js", "/adhan-home-app/_expo/static/js/web/visa-8da4cecdff417a06089f6a5c3d419317.js", "/adhan-home-app/_expo/static/js/web/voice-2c54ee200d1983d4aca0f0843bf2b1f1.js", "/adhan-home-app/_expo/static/js/web/wallpapers-fae3970230d16c2f40a6657039b3c019.js", "/adhan-home-app/_expo/static/js/web/welcome-bf04da9d33d31358fcc71dece7ea541a.js", "/adhan-home-app/_expo/static/js/web/zakat-6e9831c879b8b8689a3baa4ac2cc1562.js"];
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
