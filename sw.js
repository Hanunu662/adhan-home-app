// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v152';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/+not-found-c0d22a3cb6466f568e95786a0d43188d.js", "/adhan-home-app/_expo/static/js/web/LeafletMap-061536dfe854f2e8d3d415e177bae628.js", "/adhan-home-app/_expo/static/js/web/[ch]-333cd18815977e6f4aa8101bcb68b1eb.js", "/adhan-home-app/_expo/static/js/web/[ch]-fca5f14e615e8d2411c13bf736294358.js", "/adhan-home-app/_expo/static/js/web/[id]-3993bc186ae87f6b755d85fbe7d15418.js", "/adhan-home-app/_expo/static/js/web/[id]-4d6db053f61ec18a74357726602425cf.js", "/adhan-home-app/_expo/static/js/web/[id]-7cd73d99933dfe3c941afdbf82f3faf9.js", "/adhan-home-app/_expo/static/js/web/[id]-c08764dae69ded408332da62d906abb1.js", "/adhan-home-app/_expo/static/js/web/[id]-e888a439b259f098bc130416f91a6f69.js", "/adhan-home-app/_expo/static/js/web/[key]-388b81f17795bd82cdb0101928c87264.js", "/adhan-home-app/_expo/static/js/web/[kind]-4228bcc4469efbcf6852a15776db4f1e.js", "/adhan-home-app/_expo/static/js/web/[lesson]-6b4b0cd4802bde12bb76c4903c38884e.js", "/adhan-home-app/_expo/static/js/web/[lesson]-f46e2cf931c328e721d5c22a57f4a5c6.js", "/adhan-home-app/_expo/static/js/web/[n]-78eb2077be35e93da668e3d4359670e3.js", "/adhan-home-app/_expo/static/js/web/[page]-55a613f32ab8b459642a9c49ada61b69.js", "/adhan-home-app/_expo/static/js/web/[set]-342d349f51a3a15634befe938ef1a076.js", "/adhan-home-app/_expo/static/js/web/[surah]-62f8328571a4cb754ab0df4208e5dd95.js", "/adhan-home-app/_expo/static/js/web/[surah]-6e81ce661020135efcc9ccc0fe56d32a.js", "/adhan-home-app/_expo/static/js/web/[surah]-cda1ff82b393ed81dca894685c835510.js", "/adhan-home-app/_expo/static/js/web/[surah]-d39e8635f059bab802d9c5fa8c5cf591.js", "/adhan-home-app/_expo/static/js/web/__common-cfe7c1f210d908d93adf89ab8bd8a0d1.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-923f5f9ccee6cb74a2926374c620533e.js", "/adhan-home-app/_expo/static/js/web/_layout-f6445201e92fb4430b58d12fd225981f.js", "/adhan-home-app/_expo/static/js/web/accessibility-9014a9a47571aacd064a1cb06b5a1255.js", "/adhan-home-app/_expo/static/js/web/account-96018f6a8f7bad4cec20b235fc1c8e5a.js", "/adhan-home-app/_expo/static/js/web/admin-bd3b9d13fa0693ab07a42c22e95de317.js", "/adhan-home-app/_expo/static/js/web/ask-088d20b10be0f5026e60f12429548248.js", "/adhan-home-app/_expo/static/js/web/book-51b25f273dcda24c283d2b0d7b88cbbd.js", "/adhan-home-app/_expo/static/js/web/calendar-3ccb28998a8182f6cb4638c46ea854b6.js", "/adhan-home-app/_expo/static/js/web/check-391fd407d5b85032d7e02089ae29d821.js", "/adhan-home-app/_expo/static/js/web/claim-c9ad4be8efe36c9b2fa26bf5bbe6948e.js", "/adhan-home-app/_expo/static/js/web/collections-6310b8635920325af20c92a0735e370b.js", "/adhan-home-app/_expo/static/js/web/costs-9bc23c51566309ee3c7be580b1cf70c7.js", "/adhan-home-app/_expo/static/js/web/dates-16cd833ff92cbb39ab5fe4318bb553f2.js", "/adhan-home-app/_expo/static/js/web/discover-17bf7c98f40e69758e0bc498a4529f30.js", "/adhan-home-app/_expo/static/js/web/duas-e80a519395d81457176eae76e10601ac.js", "/adhan-home-app/_expo/static/js/web/edit-9086e18905b83ea3b97d28c9641fde6c.js", "/adhan-home-app/_expo/static/js/web/eleven-ae09574369a74655e2a6316581ce239d.js", "/adhan-home-app/_expo/static/js/web/entry-ab22ed6298589806a1e246c81c8b87ac.js", "/adhan-home-app/_expo/static/js/web/events-bc17c6dd5342946271b9c4c5d43577f6.js", "/adhan-home-app/_expo/static/js/web/explore-dab4de94e63c97ad782fc8e790d1b93b.js", "/adhan-home-app/_expo/static/js/web/features-b2d5c968dd98e5b847a2fdc4a0790c41.js", "/adhan-home-app/_expo/static/js/web/feedback-29934a4481e2f9f118be366b968740fe.js", "/adhan-home-app/_expo/static/js/web/full-1241def34238d2c2918d24f4d0926a2c.js", "/adhan-home-app/_expo/static/js/web/glyphs-98bb7f30c747df3138da8c02ed04816d.js", "/adhan-home-app/_expo/static/js/web/hadith-e3aee2fbc608ec3d3ba98e6ad5f9040e.js", "/adhan-home-app/_expo/static/js/web/hajj-eb9a1bd23f1da1248c28725227fcf345.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-fc57ecf7ae4dcaa4bd0ab9ed05d341db.js", "/adhan-home-app/_expo/static/js/web/inbox-ec7aa0fad54c12d201802bcc671d3506.js", "/adhan-home-app/_expo/static/js/web/index-0461ac3f74cd3d2a8966c1d15d77da02.js", "/adhan-home-app/_expo/static/js/web/index-1f1130944f74fdd49336975aeb52541a.js", "/adhan-home-app/_expo/static/js/web/index-2b488ec5545ed61643afadf73a5fb95e.js", "/adhan-home-app/_expo/static/js/web/index-3d1b3472de10ca795b166e6871acb9e5.js", "/adhan-home-app/_expo/static/js/web/index-428ab1b3289c08b085c0c43d01a68130.js", "/adhan-home-app/_expo/static/js/web/index-5221ac29263299d0d0c2cc80931030e1.js", "/adhan-home-app/_expo/static/js/web/index-5c671b9221787fab0d8340a103f663b1.js", "/adhan-home-app/_expo/static/js/web/index-7994309ab5fbe828c4292dc35ad0c9ec.js", "/adhan-home-app/_expo/static/js/web/index-7bdeb617a47ecef8d27e6ec0239c5cc7.js", "/adhan-home-app/_expo/static/js/web/index-a69a42f582151d989fbf5cd995363054.js", "/adhan-home-app/_expo/static/js/web/index-d811d4665d6a4b894e854dce7dd5ee86.js", "/adhan-home-app/_expo/static/js/web/index-d8de1b454d179578456d9ea57f03e7fc.js", "/adhan-home-app/_expo/static/js/web/index-df13cbc22f93da29964ac44ba8559486.js", "/adhan-home-app/_expo/static/js/web/index-e7b97f086fb255111962eca117789c5f.js", "/adhan-home-app/_expo/static/js/web/index-ea28d00e603a9982d536c15f2e67e920.js", "/adhan-home-app/_expo/static/js/web/index-f1ba82df7b6725da2d476c40fe6988b1.js", "/adhan-home-app/_expo/static/js/web/index-ffbad86cc9be6d000305e91b3a49cc70.js", "/adhan-home-app/_expo/static/js/web/install-82591122840b48d0d4d02fa8d7a5f461.js", "/adhan-home-app/_expo/static/js/web/integrations-b90414aa730c88bc5ccede6a033557c8.js", "/adhan-home-app/_expo/static/js/web/itinerary-2adbbcbeb22746d7e5a1fe2fb7046667.js", "/adhan-home-app/_expo/static/js/web/kalimas-fcb403d7486a56ae95ee50e5fc221a19.js", "/adhan-home-app/_expo/static/js/web/learn-b1b69ceac6a699fef962fb6a556c2148.js", "/adhan-home-app/_expo/static/js/web/library-d8f84ba28f95a789bfcdec8fb13a4801.js", "/adhan-home-app/_expo/static/js/web/live-4fab6fac9734d1d6f40a071dca7e6e37.js", "/adhan-home-app/_expo/static/js/web/location-6c678f1b8b076c83c929ceff05f4454f.js", "/adhan-home-app/_expo/static/js/web/me-40c5cf1761f0cc153af9587996b5931a.js", "/adhan-home-app/_expo/static/js/web/method-fc7a56ce4a88315366329558f478c3dc.js", "/adhan-home-app/_expo/static/js/web/mictest-7249eb985234e246b14720e1d75bdb21.js", "/adhan-home-app/_expo/static/js/web/mosques-9c27ba0af45bdc53cfb2d84bac7c8c2e.js", "/adhan-home-app/_expo/static/js/web/notifications-3384cb17e6559a27009d80be5c48f08a.js", "/adhan-home-app/_expo/static/js/web/organizer-34fd598135771a03faaaeda02329e5e7.js", "/adhan-home-app/_expo/static/js/web/packing-38c1c39c58e84584fcb5c0699f840323.js", "/adhan-home-app/_expo/static/js/web/placement-c52ccd8349d0252a642629c2a5221639.js", "/adhan-home-app/_expo/static/js/web/places-51711033c4117dc3391ac94709e83fae.js", "/adhan-home-app/_expo/static/js/web/plan-740741ab9082fd036b0a1864981122a9.js", "/adhan-home-app/_expo/static/js/web/plan-969ffd9a5539bc2a53afe88fe05a5de9.js", "/adhan-home-app/_expo/static/js/web/plans-b12973aa02d299a29ea47c4a86023cd2.js", "/adhan-home-app/_expo/static/js/web/player-c9fef6fbb14b2f712d8e13396476233e.js", "/adhan-home-app/_expo/static/js/web/preferences-4346b2dcf4671a1fa14fbd14311a8d54.js", "/adhan-home-app/_expo/static/js/web/premium-58890754eab361d38a31339491faa9a5.js", "/adhan-home-app/_expo/static/js/web/privacy-9653a832cd3878ede5732ae01922c21a.js", "/adhan-home-app/_expo/static/js/web/prophets-7a67dc5eb041ac2d31ef7222b78ec647.js", "/adhan-home-app/_expo/static/js/web/qibla-84ecc03abd22964a1c67e509712ac028.js", "/adhan-home-app/_expo/static/js/web/quiz-7de6764ed1380818d4a1ff9d2c7aa408.js", "/adhan-home-app/_expo/static/js/web/quran-b1446d7d9f843074bf756c988e9e28d3.js", "/adhan-home-app/_expo/static/js/web/quran-downloads-991b01def78ad27e8da18bde27a73de7.js", "/adhan-home-app/_expo/static/js/web/quran-history-e2b3b99c9affa7694ebf16180ac86396.js", "/adhan-home-app/_expo/static/js/web/quran-reminders-a7c30cbec83c4cc32301df9596f6c29f.js", "/adhan-home-app/_expo/static/js/web/quran-search-bde30a7bcc458591577fe684386b7c12.js", "/adhan-home-app/_expo/static/js/web/ramadan-effc37a9005d14916f22eb14420b8af6.js", "/adhan-home-app/_expo/static/js/web/record-ad3915a3f3fcbfeefeec6ef30ab2ba7b.js", "/adhan-home-app/_expo/static/js/web/saved-8987aced14ef29538c6c817dafe37242.js", "/adhan-home-app/_expo/static/js/web/search-59bff632ba6f515cfc5cdb8d728f2c28.js", "/adhan-home-app/_expo/static/js/web/seerah-0c9f18232535995343a4229a9e05426c.js", "/adhan-home-app/_expo/static/js/web/selftest-da9115bb606d6ca2bed3d761c59f93be.js", "/adhan-home-app/_expo/static/js/web/settings-21622096872eadc39e6cfc8ffb33b748.js", "/adhan-home-app/_expo/static/js/web/sheikhs-9deac7bc90e907490e87f5178dca3291.js", "/adhan-home-app/_expo/static/js/web/sira-8e6952cdd13ce8207c557948e51ce267.js", "/adhan-home-app/_expo/static/js/web/sources-9e9d763bb8eca21530c1cccf5bd936bd.js", "/adhan-home-app/_expo/static/js/web/speakers-fc0fa7e8625c59b5a22f54ac9a00e548.js", "/adhan-home-app/_expo/static/js/web/tasbih-48064cc18ef3c8e7bce8cee1879f6044.js", "/adhan-home-app/_expo/static/js/web/terms-597f1644c861019f1098e8f7ca756c15.js", "/adhan-home-app/_expo/static/js/web/today-1b16170fb7476c2684838551243331ed.js", "/adhan-home-app/_expo/static/js/web/tour-89123efb999bf30c6430b55e71d575b4.js", "/adhan-home-app/_expo/static/js/web/travel-d6db74fb89b43924f8361011e941d6d8.js", "/adhan-home-app/_expo/static/js/web/trip-ecf90f926b5e528a432dda2eb7a743fd.js", "/adhan-home-app/_expo/static/js/web/visa-c98342366589c8b7cbb2527f557a67b2.js", "/adhan-home-app/_expo/static/js/web/voice-d1e9d9524389f50dfe09d0fa0476c8a2.js", "/adhan-home-app/_expo/static/js/web/wallpapers-730cb1e6ea2ab7b145d2749bed5db46a.js", "/adhan-home-app/_expo/static/js/web/welcome-2b5fe32f6284a6fac15c9e3071b4886e.js", "/adhan-home-app/_expo/static/js/web/zakat-5dc186618a9f8f7a32296fcd683dfdb3.js"];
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
