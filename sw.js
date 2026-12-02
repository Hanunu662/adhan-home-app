// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v153';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/+not-found-c0d22a3cb6466f568e95786a0d43188d.js", "/adhan-home-app/_expo/static/js/web/LeafletMap-6029c38ca9a3e491ce0997f9313bf96c.js", "/adhan-home-app/_expo/static/js/web/[ch]-333cd18815977e6f4aa8101bcb68b1eb.js", "/adhan-home-app/_expo/static/js/web/[ch]-fca5f14e615e8d2411c13bf736294358.js", "/adhan-home-app/_expo/static/js/web/[id]-2d46c8f8a4a3645a694df065061d5d08.js", "/adhan-home-app/_expo/static/js/web/[id]-4d6db053f61ec18a74357726602425cf.js", "/adhan-home-app/_expo/static/js/web/[id]-7cd73d99933dfe3c941afdbf82f3faf9.js", "/adhan-home-app/_expo/static/js/web/[id]-dc0c94bb1d7a7db1c4120da57ced2bf1.js", "/adhan-home-app/_expo/static/js/web/[id]-e888a439b259f098bc130416f91a6f69.js", "/adhan-home-app/_expo/static/js/web/[key]-166f660e48ced3f2662dfb594dca4aab.js", "/adhan-home-app/_expo/static/js/web/[kind]-4228bcc4469efbcf6852a15776db4f1e.js", "/adhan-home-app/_expo/static/js/web/[lesson]-6b4b0cd4802bde12bb76c4903c38884e.js", "/adhan-home-app/_expo/static/js/web/[lesson]-f46e2cf931c328e721d5c22a57f4a5c6.js", "/adhan-home-app/_expo/static/js/web/[n]-78eb2077be35e93da668e3d4359670e3.js", "/adhan-home-app/_expo/static/js/web/[page]-8f21a6d14a3dd16d4171e55a91ed358d.js", "/adhan-home-app/_expo/static/js/web/[set]-342d349f51a3a15634befe938ef1a076.js", "/adhan-home-app/_expo/static/js/web/[surah]-14b8e884eb5d9c7b43b4f2db728a1612.js", "/adhan-home-app/_expo/static/js/web/[surah]-cda1ff82b393ed81dca894685c835510.js", "/adhan-home-app/_expo/static/js/web/[surah]-ed53816a70798e8d865719e25c1f11dc.js", "/adhan-home-app/_expo/static/js/web/[surah]-f346108c67ae0c028e9ae148d0fa02a1.js", "/adhan-home-app/_expo/static/js/web/__common-90b5a622ac39834cb56721bbfe4f9f2a.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-923f5f9ccee6cb74a2926374c620533e.js", "/adhan-home-app/_expo/static/js/web/_layout-ee11b3e9c65fb3213686bf80c0365e0c.js", "/adhan-home-app/_expo/static/js/web/accessibility-9014a9a47571aacd064a1cb06b5a1255.js", "/adhan-home-app/_expo/static/js/web/account-96018f6a8f7bad4cec20b235fc1c8e5a.js", "/adhan-home-app/_expo/static/js/web/admin-bd3b9d13fa0693ab07a42c22e95de317.js", "/adhan-home-app/_expo/static/js/web/ask-088d20b10be0f5026e60f12429548248.js", "/adhan-home-app/_expo/static/js/web/book-51b25f273dcda24c283d2b0d7b88cbbd.js", "/adhan-home-app/_expo/static/js/web/calendar-3ccb28998a8182f6cb4638c46ea854b6.js", "/adhan-home-app/_expo/static/js/web/check-391fd407d5b85032d7e02089ae29d821.js", "/adhan-home-app/_expo/static/js/web/claim-c9ad4be8efe36c9b2fa26bf5bbe6948e.js", "/adhan-home-app/_expo/static/js/web/collections-6310b8635920325af20c92a0735e370b.js", "/adhan-home-app/_expo/static/js/web/costs-4b947abbdc8b599f1e6e0be039b02cc1.js", "/adhan-home-app/_expo/static/js/web/dates-16cd833ff92cbb39ab5fe4318bb553f2.js", "/adhan-home-app/_expo/static/js/web/discover-17bf7c98f40e69758e0bc498a4529f30.js", "/adhan-home-app/_expo/static/js/web/duas-e80a519395d81457176eae76e10601ac.js", "/adhan-home-app/_expo/static/js/web/edit-9086e18905b83ea3b97d28c9641fde6c.js", "/adhan-home-app/_expo/static/js/web/eleven-ae09574369a74655e2a6316581ce239d.js", "/adhan-home-app/_expo/static/js/web/entry-f8919baf1f39256cb8cdf21f65a44256.js", "/adhan-home-app/_expo/static/js/web/events-bc17c6dd5342946271b9c4c5d43577f6.js", "/adhan-home-app/_expo/static/js/web/explore-dab4de94e63c97ad782fc8e790d1b93b.js", "/adhan-home-app/_expo/static/js/web/features-b2d5c968dd98e5b847a2fdc4a0790c41.js", "/adhan-home-app/_expo/static/js/web/feedback-29934a4481e2f9f118be366b968740fe.js", "/adhan-home-app/_expo/static/js/web/full-42f81f6f5000ae905d5ee9744b26257b.js", "/adhan-home-app/_expo/static/js/web/glyphs-092b802b6cda216604fab0abe62bd425.js", "/adhan-home-app/_expo/static/js/web/hadith-e3aee2fbc608ec3d3ba98e6ad5f9040e.js", "/adhan-home-app/_expo/static/js/web/hajj-eb9a1bd23f1da1248c28725227fcf345.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-aae80cc9073a0dc9a51cf80e36b85b09.js", "/adhan-home-app/_expo/static/js/web/inbox-ec7aa0fad54c12d201802bcc671d3506.js", "/adhan-home-app/_expo/static/js/web/index-0461ac3f74cd3d2a8966c1d15d77da02.js", "/adhan-home-app/_expo/static/js/web/index-19af879d65f6517a1e8af1f5384b167a.js", "/adhan-home-app/_expo/static/js/web/index-1f1130944f74fdd49336975aeb52541a.js", "/adhan-home-app/_expo/static/js/web/index-2b488ec5545ed61643afadf73a5fb95e.js", "/adhan-home-app/_expo/static/js/web/index-38af34c0a576ac34a90a5e2f8fdca401.js", "/adhan-home-app/_expo/static/js/web/index-3d1b3472de10ca795b166e6871acb9e5.js", "/adhan-home-app/_expo/static/js/web/index-428ab1b3289c08b085c0c43d01a68130.js", "/adhan-home-app/_expo/static/js/web/index-5221ac29263299d0d0c2cc80931030e1.js", "/adhan-home-app/_expo/static/js/web/index-5c671b9221787fab0d8340a103f663b1.js", "/adhan-home-app/_expo/static/js/web/index-7bdeb617a47ecef8d27e6ec0239c5cc7.js", "/adhan-home-app/_expo/static/js/web/index-a69a42f582151d989fbf5cd995363054.js", "/adhan-home-app/_expo/static/js/web/index-d811d4665d6a4b894e854dce7dd5ee86.js", "/adhan-home-app/_expo/static/js/web/index-d8de1b454d179578456d9ea57f03e7fc.js", "/adhan-home-app/_expo/static/js/web/index-e7b97f086fb255111962eca117789c5f.js", "/adhan-home-app/_expo/static/js/web/index-f1ba82df7b6725da2d476c40fe6988b1.js", "/adhan-home-app/_expo/static/js/web/index-f834fad147e57e9cf8ff2b48193d26ef.js", "/adhan-home-app/_expo/static/js/web/index-ffbad86cc9be6d000305e91b3a49cc70.js", "/adhan-home-app/_expo/static/js/web/install-82591122840b48d0d4d02fa8d7a5f461.js", "/adhan-home-app/_expo/static/js/web/integrations-ddf0e74cb3552b9d538eab681a89a7b6.js", "/adhan-home-app/_expo/static/js/web/itinerary-2adbbcbeb22746d7e5a1fe2fb7046667.js", "/adhan-home-app/_expo/static/js/web/kalimas-fcb403d7486a56ae95ee50e5fc221a19.js", "/adhan-home-app/_expo/static/js/web/learn-b1b69ceac6a699fef962fb6a556c2148.js", "/adhan-home-app/_expo/static/js/web/library-d8f84ba28f95a789bfcdec8fb13a4801.js", "/adhan-home-app/_expo/static/js/web/live-4fab6fac9734d1d6f40a071dca7e6e37.js", "/adhan-home-app/_expo/static/js/web/location-6c678f1b8b076c83c929ceff05f4454f.js", "/adhan-home-app/_expo/static/js/web/me-40c5cf1761f0cc153af9587996b5931a.js", "/adhan-home-app/_expo/static/js/web/method-fc7a56ce4a88315366329558f478c3dc.js", "/adhan-home-app/_expo/static/js/web/mictest-7249eb985234e246b14720e1d75bdb21.js", "/adhan-home-app/_expo/static/js/web/mosques-9c27ba0af45bdc53cfb2d84bac7c8c2e.js", "/adhan-home-app/_expo/static/js/web/notifications-3384cb17e6559a27009d80be5c48f08a.js", "/adhan-home-app/_expo/static/js/web/organizer-34fd598135771a03faaaeda02329e5e7.js", "/adhan-home-app/_expo/static/js/web/packing-38c1c39c58e84584fcb5c0699f840323.js", "/adhan-home-app/_expo/static/js/web/placement-c52ccd8349d0252a642629c2a5221639.js", "/adhan-home-app/_expo/static/js/web/places-3bb6fcf93073463c07bd74f78a6db0cb.js", "/adhan-home-app/_expo/static/js/web/plan-57110a1fcf8057c4ff331f6e53254d79.js", "/adhan-home-app/_expo/static/js/web/plan-740741ab9082fd036b0a1864981122a9.js", "/adhan-home-app/_expo/static/js/web/plans-b12973aa02d299a29ea47c4a86023cd2.js", "/adhan-home-app/_expo/static/js/web/player-d892213f7abed0cd63b173b18e757845.js", "/adhan-home-app/_expo/static/js/web/preferences-29412bec2024aa54e416c6c5f82793d0.js", "/adhan-home-app/_expo/static/js/web/premium-58890754eab361d38a31339491faa9a5.js", "/adhan-home-app/_expo/static/js/web/privacy-9653a832cd3878ede5732ae01922c21a.js", "/adhan-home-app/_expo/static/js/web/prophets-782c3da81eb4707cba72db7e5b2e9181.js", "/adhan-home-app/_expo/static/js/web/qibla-3291dd7ce4267291f48725dad85bb713.js", "/adhan-home-app/_expo/static/js/web/quiz-7de6764ed1380818d4a1ff9d2c7aa408.js", "/adhan-home-app/_expo/static/js/web/quran-b1446d7d9f843074bf756c988e9e28d3.js", "/adhan-home-app/_expo/static/js/web/quran-downloads-4eb0ca9ff88adc299893c663485634a9.js", "/adhan-home-app/_expo/static/js/web/quran-history-e2b3b99c9affa7694ebf16180ac86396.js", "/adhan-home-app/_expo/static/js/web/quran-reminders-a7c30cbec83c4cc32301df9596f6c29f.js", "/adhan-home-app/_expo/static/js/web/quran-search-bde30a7bcc458591577fe684386b7c12.js", "/adhan-home-app/_expo/static/js/web/ramadan-effc37a9005d14916f22eb14420b8af6.js", "/adhan-home-app/_expo/static/js/web/record-f767e8ee76fdcdac8ab03210617e183f.js", "/adhan-home-app/_expo/static/js/web/saved-8987aced14ef29538c6c817dafe37242.js", "/adhan-home-app/_expo/static/js/web/search-294ebc3d8c925dda3c4de3a0a8082f13.js", "/adhan-home-app/_expo/static/js/web/seerah-0c9f18232535995343a4229a9e05426c.js", "/adhan-home-app/_expo/static/js/web/selftest-db00926e036916b968be254e6a4baa6d.js", "/adhan-home-app/_expo/static/js/web/settings-6cacb41aaf25d1fd80fb3fa57df96404.js", "/adhan-home-app/_expo/static/js/web/sheikhs-9deac7bc90e907490e87f5178dca3291.js", "/adhan-home-app/_expo/static/js/web/sira-8e6952cdd13ce8207c557948e51ce267.js", "/adhan-home-app/_expo/static/js/web/sources-185af830e39ae7827c30f606eae1dd76.js", "/adhan-home-app/_expo/static/js/web/speakers-e827c37798cbf45962a3bfbed587ea0e.js", "/adhan-home-app/_expo/static/js/web/tasbih-48064cc18ef3c8e7bce8cee1879f6044.js", "/adhan-home-app/_expo/static/js/web/terms-597f1644c861019f1098e8f7ca756c15.js", "/adhan-home-app/_expo/static/js/web/today-1b16170fb7476c2684838551243331ed.js", "/adhan-home-app/_expo/static/js/web/tour-398c626366b3afdfe3b6593333fe3612.js", "/adhan-home-app/_expo/static/js/web/travel-d6db74fb89b43924f8361011e941d6d8.js", "/adhan-home-app/_expo/static/js/web/trip-9ae4446fc7da6b91f58c61cc59cbac9a.js", "/adhan-home-app/_expo/static/js/web/visa-4f3ae8e2a39cf7fb981bb14bb298b2d8.js", "/adhan-home-app/_expo/static/js/web/voice-d1e9d9524389f50dfe09d0fa0476c8a2.js", "/adhan-home-app/_expo/static/js/web/wallpapers-730cb1e6ea2ab7b145d2749bed5db46a.js", "/adhan-home-app/_expo/static/js/web/welcome-74831d1b996e3f652ccb7fa1edcca385.js", "/adhan-home-app/_expo/static/js/web/zakat-5dc186618a9f8f7a32296fcd683dfdb3.js"];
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
