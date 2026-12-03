// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v155';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/+not-found-9ae75d86be48b8be3d62016f73c50432.js", "/adhan-home-app/_expo/static/js/web/LeafletMap-ccb65f1f221c3a0667d2092ca3e71648.js", "/adhan-home-app/_expo/static/js/web/[ch]-c58b6bd24b11bac4f599d6e012ba3195.js", "/adhan-home-app/_expo/static/js/web/[ch]-d08fd07787fb720a2debbdf1d78c0e7c.js", "/adhan-home-app/_expo/static/js/web/[code]-886ae020141ecf9a02275eff141ab49c.js", "/adhan-home-app/_expo/static/js/web/[id]-1678c177b3a55ad34e0fdce23e537efa.js", "/adhan-home-app/_expo/static/js/web/[id]-36ef48058011eac018749ec46dde7dd4.js", "/adhan-home-app/_expo/static/js/web/[id]-53c91f2073dcaf11583338fdd548343f.js", "/adhan-home-app/_expo/static/js/web/[id]-53f333475f19900c83dffd98dee70f5a.js", "/adhan-home-app/_expo/static/js/web/[id]-57415ee465e3e6855adb0041959684c1.js", "/adhan-home-app/_expo/static/js/web/[id]-878b5daba2cc785af5f82a6f3962806c.js", "/adhan-home-app/_expo/static/js/web/[id]-bd81a43be75bf4020a6933f43a906cff.js", "/adhan-home-app/_expo/static/js/web/[key]-616d3082bb14b603123ec3d0bb64ef33.js", "/adhan-home-app/_expo/static/js/web/[kind]-7193af1c8969f47826a51b31c2f60fe0.js", "/adhan-home-app/_expo/static/js/web/[lesson]-2620d2045fc53aa90ada72b72c5550b9.js", "/adhan-home-app/_expo/static/js/web/[lesson]-3619822e8d27d7fde08e481b2979c199.js", "/adhan-home-app/_expo/static/js/web/[n]-c296f38d12721e2acd78738db6a9fb48.js", "/adhan-home-app/_expo/static/js/web/[page]-5d70fc5cf26dab52e75048003b07127a.js", "/adhan-home-app/_expo/static/js/web/[page]-fbdd9be16e91a83356183eb3b29cae45.js", "/adhan-home-app/_expo/static/js/web/[set]-f02118f19f566858e393d7e8a04e9cd6.js", "/adhan-home-app/_expo/static/js/web/[surah]-38cb516750101103fb0677b6e979a663.js", "/adhan-home-app/_expo/static/js/web/[surah]-3a78e3b9612fb0a4d538c73ec372163b.js", "/adhan-home-app/_expo/static/js/web/[surah]-78f4d164550883d2934fcf10322e28c4.js", "/adhan-home-app/_expo/static/js/web/[surah]-fecba2da8edf672155408a8dbb1704cf.js", "/adhan-home-app/_expo/static/js/web/__common-a402bb1034cee724386405f9edf10e1b.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-1981ebfe3c1afdf7842c6f7f7b6382ae.js", "/adhan-home-app/_expo/static/js/web/_layout-9e32ca6d1629cf47fb9b43299823969f.js", "/adhan-home-app/_expo/static/js/web/accessibility-467015ae3fb9b0cce7238bce7f4aa743.js", "/adhan-home-app/_expo/static/js/web/account-bea82461df6a75fd5421987cd8b42b0c.js", "/adhan-home-app/_expo/static/js/web/admin-439045f558942a562def29cfe5454537.js", "/adhan-home-app/_expo/static/js/web/ask-03d3babac61165af34540b16caff77ca.js", "/adhan-home-app/_expo/static/js/web/book-d04210e19a842e2a42ac7dcb660c0d2f.js", "/adhan-home-app/_expo/static/js/web/calendar-a823a4064bf2823dc3dcc114b4401318.js", "/adhan-home-app/_expo/static/js/web/check-f3560ac3252f07f57da3dad4de34f415.js", "/adhan-home-app/_expo/static/js/web/claim-eb9f39e811986ff62f78c01047f53352.js", "/adhan-home-app/_expo/static/js/web/collections-2d2fc5f77429afc1e4ee09e5742f2d99.js", "/adhan-home-app/_expo/static/js/web/costs-9323db95e5a2090738419b88c89b7dd7.js", "/adhan-home-app/_expo/static/js/web/dates-de79009975341b7ce4c4573099d7106e.js", "/adhan-home-app/_expo/static/js/web/discover-9c170b4dfc214ca14e485574cf9e9994.js", "/adhan-home-app/_expo/static/js/web/duas-006759f8979f85f57bf11d0dee89d107.js", "/adhan-home-app/_expo/static/js/web/edit-f40cdb0e59846797ed2397326cdff81d.js", "/adhan-home-app/_expo/static/js/web/eleven-1b853406acd201e2f7b733b2562009d4.js", "/adhan-home-app/_expo/static/js/web/entry-73c542e224c6d24fd568350dda446402.js", "/adhan-home-app/_expo/static/js/web/events-93c16c3766605a3d513720b168b91d33.js", "/adhan-home-app/_expo/static/js/web/explore-a041e34cfa203dd2df51a4e0a4a62cf9.js", "/adhan-home-app/_expo/static/js/web/features-7cc8a97c4d5e3b9f756573e695d0ba60.js", "/adhan-home-app/_expo/static/js/web/feedback-27a48d86f2a12c20c40926ba9827ad14.js", "/adhan-home-app/_expo/static/js/web/full-0fab9f52de8117d8188351d4f9f0d994.js", "/adhan-home-app/_expo/static/js/web/glyphs-d5f3c3b139bf3a0021f8105aad4ae5a6.js", "/adhan-home-app/_expo/static/js/web/hadith-31e571f91e50172f18bfb71f5a55fd30.js", "/adhan-home-app/_expo/static/js/web/hajj-c7ab1f47adca3df149eb08b040d741db.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-80a69314db6d32b05498b2aa88613d7a.js", "/adhan-home-app/_expo/static/js/web/inbox-7c3412aa468dc663d8e069a2abe77080.js", "/adhan-home-app/_expo/static/js/web/index-056aa9e2e040f646a2d6467aa27cfaea.js", "/adhan-home-app/_expo/static/js/web/index-412b787729712b76b1c08b03f4d1f876.js", "/adhan-home-app/_expo/static/js/web/index-471362ec96a30f84a928f68fb754afcc.js", "/adhan-home-app/_expo/static/js/web/index-53ce9ca8e328514889ab56400e2cec2e.js", "/adhan-home-app/_expo/static/js/web/index-6512da4dfe0fa755db2a4130923cc9f8.js", "/adhan-home-app/_expo/static/js/web/index-6a9bde20e9df2ce6ec314d16ba7a71b1.js", "/adhan-home-app/_expo/static/js/web/index-6acdda8d74bdcac760556c324bdd4e62.js", "/adhan-home-app/_expo/static/js/web/index-76bc6c50de1d44876f8612608034d692.js", "/adhan-home-app/_expo/static/js/web/index-7d368b5fdb14dc107b3596be64d2cdde.js", "/adhan-home-app/_expo/static/js/web/index-8294b5e6355e3173f82e5b2fcaf12b8a.js", "/adhan-home-app/_expo/static/js/web/index-8ab5aa4373b452e9070e8a40bf914fbd.js", "/adhan-home-app/_expo/static/js/web/index-920e3accff2c609e84b7aeb81297a8ea.js", "/adhan-home-app/_expo/static/js/web/index-a09ad04b574f6a908b6b0dee3f753da6.js", "/adhan-home-app/_expo/static/js/web/index-a88fedaa37e937a2d01c45f01912ed30.js", "/adhan-home-app/_expo/static/js/web/index-abe5a8a50cab251b036084ac515152ad.js", "/adhan-home-app/_expo/static/js/web/index-b6d3d66b6b37f8e0c2bfc0c4019287eb.js", "/adhan-home-app/_expo/static/js/web/index-f69865597feb4ad2b5da85ff6618bc5c.js", "/adhan-home-app/_expo/static/js/web/index-faf9b74d53f65a3db4ff57b34a2c082c.js", "/adhan-home-app/_expo/static/js/web/install-cfe6e08b6ab466aa441e1a74eaed5282.js", "/adhan-home-app/_expo/static/js/web/integrations-75fb573bc84026947d018758ee287026.js", "/adhan-home-app/_expo/static/js/web/itinerary-decd3685ef14c4bb49148347444f2354.js", "/adhan-home-app/_expo/static/js/web/kalimas-a61c945a621171445c2c0054cfb5c195.js", "/adhan-home-app/_expo/static/js/web/learn-7b7103b05bbcbf939fef2629e6031e4d.js", "/adhan-home-app/_expo/static/js/web/library-cbafa2fc1d32f280372fe9f0dfa78307.js", "/adhan-home-app/_expo/static/js/web/live-f4243ef5b12cb6c2c2c55f4fcf2dfb14.js", "/adhan-home-app/_expo/static/js/web/location-90e6b9156ab0bbe77c1927c1b759015f.js", "/adhan-home-app/_expo/static/js/web/me-439d13c2152335c5e21ee3c036c62d60.js", "/adhan-home-app/_expo/static/js/web/method-13853dc274252f10f0ee1678f3de2161.js", "/adhan-home-app/_expo/static/js/web/mictest-26722270d22c40689fcb6e9c5531f81c.js", "/adhan-home-app/_expo/static/js/web/mosques-8d9e1423ab6a621e1fac617a046861ab.js", "/adhan-home-app/_expo/static/js/web/notifications-b4ce192e95bcdff6208a8e8005873285.js", "/adhan-home-app/_expo/static/js/web/organizer-20de7b74e9d6e6fb89249c4c385683af.js", "/adhan-home-app/_expo/static/js/web/packing-06755a2a6f2efb97e461c35cdde86232.js", "/adhan-home-app/_expo/static/js/web/placement-999d224c3029660d72e4a1e1432ba384.js", "/adhan-home-app/_expo/static/js/web/places-755512e6c8a84d7c2f7fe2cd89ef50f2.js", "/adhan-home-app/_expo/static/js/web/plan-5b1ebce47ead4e163c6855666d732c8b.js", "/adhan-home-app/_expo/static/js/web/plan-9c9c3f5a4e5d4e5d30f917178c5dc058.js", "/adhan-home-app/_expo/static/js/web/plans-611ef17a2b8ed6936091b1485e9f226f.js", "/adhan-home-app/_expo/static/js/web/player-c0e8813df8e2bc7dbfee981db976055b.js", "/adhan-home-app/_expo/static/js/web/preferences-059c3a58db8340206949f67074df0c8f.js", "/adhan-home-app/_expo/static/js/web/premium-2cd40c9365754f52538955b86395482f.js", "/adhan-home-app/_expo/static/js/web/privacy-e20224b52010648cee577ee67d5b7a3e.js", "/adhan-home-app/_expo/static/js/web/prophets-c2410d81a43abbcef7346e36c0c9ca20.js", "/adhan-home-app/_expo/static/js/web/qibla-4e9cbe9e9c86aa792b24323de7e6f4ff.js", "/adhan-home-app/_expo/static/js/web/quiz-975a0160a9a7b9ce762fb4bc8f871ffb.js", "/adhan-home-app/_expo/static/js/web/quran-81991366ad8a2e5f29ffd87df49ab6d0.js", "/adhan-home-app/_expo/static/js/web/quran-downloads-a674037c00c9ff2487e41529f186fd76.js", "/adhan-home-app/_expo/static/js/web/quran-history-9d864e37a6641acd19fc47ff0e97157b.js", "/adhan-home-app/_expo/static/js/web/quran-reminders-b30330d680d312766f54f2486c53da61.js", "/adhan-home-app/_expo/static/js/web/quran-search-f7a34b131db8052f9b2755d784b77176.js", "/adhan-home-app/_expo/static/js/web/ramadan-fa978ebd1b5c539e1b678fabc4d6d3bb.js", "/adhan-home-app/_expo/static/js/web/record-7fba3ca38f71e8d2917a7c300ff7acf0.js", "/adhan-home-app/_expo/static/js/web/saved-0560ab4f5bed6255089a11c8ac5871b4.js", "/adhan-home-app/_expo/static/js/web/search-6c6d5765ffe77b913845d170d215bc90.js", "/adhan-home-app/_expo/static/js/web/seerah-a33ebdf915257a29a5d4d380f25d8c67.js", "/adhan-home-app/_expo/static/js/web/selftest-98b0e29d04b7cb82e038bf6a03413bf7.js", "/adhan-home-app/_expo/static/js/web/settings-11dc26fb5bc5c13a2e0552da5bc3cb42.js", "/adhan-home-app/_expo/static/js/web/sheikhs-9646cf04b6b284586c5331535075a59f.js", "/adhan-home-app/_expo/static/js/web/sira-87fa169e86807287077332e433336bbe.js", "/adhan-home-app/_expo/static/js/web/sources-76575b98df72c31590f820b359326f35.js", "/adhan-home-app/_expo/static/js/web/speakers-b241892d55eb85bdd26c1125417b5081.js", "/adhan-home-app/_expo/static/js/web/tasbih-9b080b0f0d1c59aee2d5f93c82011ae4.js", "/adhan-home-app/_expo/static/js/web/terms-8dc90b0b394fd00f349604b34508a4bb.js", "/adhan-home-app/_expo/static/js/web/today-aee2f16a2425f00c463975f4b45b1707.js", "/adhan-home-app/_expo/static/js/web/tour-11f0f59a12d38b6867563fa8e11ae5a9.js", "/adhan-home-app/_expo/static/js/web/travel-1a8fbb3b18021f8e4c50db2033604c83.js", "/adhan-home-app/_expo/static/js/web/trip-716d23440e5d08993d8a910a6f58ead5.js", "/adhan-home-app/_expo/static/js/web/visa-75041765f5cc8999ad58a1785648ac4d.js", "/adhan-home-app/_expo/static/js/web/voice-740393c227b5b2d8fd30e9e669eae535.js", "/adhan-home-app/_expo/static/js/web/wallpapers-f8e9ff20c5d5e07ea661fbd2a3cd2314.js", "/adhan-home-app/_expo/static/js/web/welcome-e274ca40f2e637ced52cdc6642b58c09.js", "/adhan-home-app/_expo/static/js/web/zakat-cf49c6b65ef1dd28c49c58bc314da474.js"];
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

// Quran Foundation's Quran fonts (Hafs, IndoPak Nastaleeq and the mushaf page fonts), kept for offline reading.
// Their terms allow caching them as part of the app with credit; a new copy is fetched when it changes there.
const FONT_CACHE = 'adhan-home-quran-fonts';
async function quranFont(req) {
  const cache = await caches.open(FONT_CACHE);
  const hit = await cache.match(req.url);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) cache.put(req.url, res.clone()).catch(() => {});
  return res;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.host === 'verses.quran.foundation' && url.pathname.startsWith('/fonts/')) {
    event.respondWith(quranFont(req).catch(() => fetch(req)));
    return;
  }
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
