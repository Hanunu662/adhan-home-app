// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v144';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/+not-found-af7df150366b80baa4d106734565a4cc.js", "/adhan-home-app/_expo/static/js/web/LeafletMap-681c1ba99f37fc83fb479c8f79e4db16.js", "/adhan-home-app/_expo/static/js/web/[ch]-bb7314d51937ae2cbc1278d464005cb9.js", "/adhan-home-app/_expo/static/js/web/[ch]-d5a76fc4d3293882bdac1fc17c5dde74.js", "/adhan-home-app/_expo/static/js/web/[id]-53b8f8a4835b0ea81d184a14e4a4db46.js", "/adhan-home-app/_expo/static/js/web/[id]-9d4fd296e0377b71e3fc3a91503b49fa.js", "/adhan-home-app/_expo/static/js/web/[id]-9e589f8dd2f9b597d430954d88da79dc.js", "/adhan-home-app/_expo/static/js/web/[id]-b37a80cfe342828af03554bda0224121.js", "/adhan-home-app/_expo/static/js/web/[id]-c8af3057893f5639598945fedcceac94.js", "/adhan-home-app/_expo/static/js/web/[key]-e59d94b7ad0323abf2e7221c1e172cf0.js", "/adhan-home-app/_expo/static/js/web/[kind]-28927a238d58ae17462d73357f36b0be.js", "/adhan-home-app/_expo/static/js/web/[lesson]-6e5baa1399804869657ba737438d6abc.js", "/adhan-home-app/_expo/static/js/web/[lesson]-ac730d737079677a64092cf174f096d0.js", "/adhan-home-app/_expo/static/js/web/[n]-1d0e1afc2d6f1d5f8d7890dd33fb7da9.js", "/adhan-home-app/_expo/static/js/web/[page]-e5a61dab17f081387a46a703cd1c598d.js", "/adhan-home-app/_expo/static/js/web/[set]-4261d4afac1284583dc2ff8d234c4ebf.js", "/adhan-home-app/_expo/static/js/web/[surah]-11c1a77669fda52fa4a7967f487a9ec3.js", "/adhan-home-app/_expo/static/js/web/[surah]-7db2828096c3bad0383749ee92ea716d.js", "/adhan-home-app/_expo/static/js/web/[surah]-aa315f67f3a3bb0d0f760d4dba2e14df.js", "/adhan-home-app/_expo/static/js/web/[surah]-d5e472b7e9e68a6a55d9662816717c14.js", "/adhan-home-app/_expo/static/js/web/__common-610babc61a9206cc72a5d8fd5b995912.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-1b9ff1e577b35b934652b1c9758e3bef.js", "/adhan-home-app/_expo/static/js/web/_layout-b7bd8c4aaeb9d901dca8c4da55c38109.js", "/adhan-home-app/_expo/static/js/web/accessibility-e73330da201de4768ec7b05c14839013.js", "/adhan-home-app/_expo/static/js/web/account-aca814ce6d4cb71323b71a8e313133f9.js", "/adhan-home-app/_expo/static/js/web/admin-8641603bf51cbc353b54f5be6ae48d2a.js", "/adhan-home-app/_expo/static/js/web/ask-7865b3be7bbe8ea5bb223d47de8191e6.js", "/adhan-home-app/_expo/static/js/web/book-585544d76bc7a16442911b1c908ba76c.js", "/adhan-home-app/_expo/static/js/web/calendar-6c664ef0585f98dee63aaee88580986f.js", "/adhan-home-app/_expo/static/js/web/check-081775dc92bde8cd6d1e1d4024c5a06b.js", "/adhan-home-app/_expo/static/js/web/claim-2231698bad88cb5f2ce17ab18fba2834.js", "/adhan-home-app/_expo/static/js/web/costs-c27515454b0fec3127a4de1c49871603.js", "/adhan-home-app/_expo/static/js/web/dates-846e82eb8e7645d70ededc651ac3f8f2.js", "/adhan-home-app/_expo/static/js/web/discover-b5a7ab20e3252703a5e9cc708b31073a.js", "/adhan-home-app/_expo/static/js/web/duas-3a2706281d1e4c74033d669939bc40e0.js", "/adhan-home-app/_expo/static/js/web/edit-cabd698f6598a8402ad553f331cafa87.js", "/adhan-home-app/_expo/static/js/web/eleven-ac9df18dcffba02523898e47d20d23bf.js", "/adhan-home-app/_expo/static/js/web/entry-f1b1962b2d77334508a81edb5689cfa6.js", "/adhan-home-app/_expo/static/js/web/events-b0b4cba98838dd04a5b2e20066a88dc9.js", "/adhan-home-app/_expo/static/js/web/explore-631c85c161d7898eddf89a8cc278b4ad.js", "/adhan-home-app/_expo/static/js/web/features-2ac975c9122b0023ad15c9232ebdc41a.js", "/adhan-home-app/_expo/static/js/web/feedback-8d599ad379501acd52066ff628ff5bb3.js", "/adhan-home-app/_expo/static/js/web/full-f2a9dc9427f879e02c55f2a01366fa95.js", "/adhan-home-app/_expo/static/js/web/glyphs-21ae884bd8b13774639a9251540f7f76.js", "/adhan-home-app/_expo/static/js/web/hadith-4d1f672f919dcfead8260ac38a59fccc.js", "/adhan-home-app/_expo/static/js/web/hajj-ee038fadc0f083969d65a023d08b149e.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-7a2f192f9e0362a309f2743d6b5a5055.js", "/adhan-home-app/_expo/static/js/web/inbox-0e0399ffb466e07bb636dff1811f544c.js", "/adhan-home-app/_expo/static/js/web/index-00fc8e6a023cb68cdfd996fb9203cb6e.js", "/adhan-home-app/_expo/static/js/web/index-1031d0964a51cea90d5d771320b74cc7.js", "/adhan-home-app/_expo/static/js/web/index-1883a05edc36c63ecd649276bdf35556.js", "/adhan-home-app/_expo/static/js/web/index-1cafef774cb3c0102ba66f85b3699b2c.js", "/adhan-home-app/_expo/static/js/web/index-39379788da1154a3542d063e63ce66f6.js", "/adhan-home-app/_expo/static/js/web/index-4c8cfb74663c4d6236351e60e72f1e89.js", "/adhan-home-app/_expo/static/js/web/index-572ac84d787cab7c05593104412be256.js", "/adhan-home-app/_expo/static/js/web/index-68bf9e102d99bc7e70cf9fbadddd5ca9.js", "/adhan-home-app/_expo/static/js/web/index-6930eb490cfa073ad1bfc4663c511980.js", "/adhan-home-app/_expo/static/js/web/index-6d601ddda70a77b6acd8b3598d38bc05.js", "/adhan-home-app/_expo/static/js/web/index-6e33d9f67febe0799c3a878b70e5e99f.js", "/adhan-home-app/_expo/static/js/web/index-8aa597c61a07d8619cc7ee71d9145d3d.js", "/adhan-home-app/_expo/static/js/web/index-8ed3874c60f2703defd9cab4d9b60ccc.js", "/adhan-home-app/_expo/static/js/web/index-9d0e7e88e59e8411c4cee1bfb864dfef.js", "/adhan-home-app/_expo/static/js/web/index-d5373a76d905d891e6fec420a22682e8.js", "/adhan-home-app/_expo/static/js/web/index-ea77c5f0f1100872efdc3a78271017d7.js", "/adhan-home-app/_expo/static/js/web/index-f5bd52e709fb4443ed4e6bda9a74e403.js", "/adhan-home-app/_expo/static/js/web/install-805a33311dca614790ee932c3f8855d2.js", "/adhan-home-app/_expo/static/js/web/itinerary-f1e062af38707193240102d1ba289238.js", "/adhan-home-app/_expo/static/js/web/kalimas-cfca4e1b9a4764734ba021e9e05433db.js", "/adhan-home-app/_expo/static/js/web/learn-70bf62f950800cb820da6ac32414f009.js", "/adhan-home-app/_expo/static/js/web/library-273ff9d64508397820433d1e4a4ecbb7.js", "/adhan-home-app/_expo/static/js/web/live-d9e99753a68b05e7c6bcda1dbccd6fd2.js", "/adhan-home-app/_expo/static/js/web/location-c06958660ea53da2a8c1581022a6e438.js", "/adhan-home-app/_expo/static/js/web/me-cf9cb744f55a89221ddcf2ff59d4633c.js", "/adhan-home-app/_expo/static/js/web/method-9ff93cc08232a429ed7df1a091f02832.js", "/adhan-home-app/_expo/static/js/web/mictest-a1eeb82f0fea10745a7fd2b888796dd5.js", "/adhan-home-app/_expo/static/js/web/mosques-b676dce3ea4e688f452eaf5ffd59f52a.js", "/adhan-home-app/_expo/static/js/web/notifications-5bbe21c85e5f4c3bc760407d546cac6b.js", "/adhan-home-app/_expo/static/js/web/organizer-c539d65cef25174cff02398b3e5f30fb.js", "/adhan-home-app/_expo/static/js/web/packing-b379a9406fee7d0de360e74359006fe1.js", "/adhan-home-app/_expo/static/js/web/placement-75440928be7b3e8f220232a90f9eae85.js", "/adhan-home-app/_expo/static/js/web/places-b394026e940cd1c703ecda8c6c938171.js", "/adhan-home-app/_expo/static/js/web/plan-957b5214bfd11e79513fe332d4f5a50a.js", "/adhan-home-app/_expo/static/js/web/plan-9f5f4f6c22acd0de40f66e5c2f1978d6.js", "/adhan-home-app/_expo/static/js/web/plans-c02fd934636a893ef076c67492dc9aa1.js", "/adhan-home-app/_expo/static/js/web/preferences-a6f658e6b5c5f6e668b3af98966602f3.js", "/adhan-home-app/_expo/static/js/web/premium-70659429e81d799fa1bf5f919d943f7e.js", "/adhan-home-app/_expo/static/js/web/privacy-0512d3645c9d1d558b4bad8864bc08d0.js", "/adhan-home-app/_expo/static/js/web/prophets-499142572e9a79d99fe1f7eff95abaee.js", "/adhan-home-app/_expo/static/js/web/qibla-a48926fe4875d34e2ae40d37683bbfaa.js", "/adhan-home-app/_expo/static/js/web/quiz-e7c81384aacd265c21f9929fd79f03ce.js", "/adhan-home-app/_expo/static/js/web/quran-3da8204f9a4fa63889b363291e29fe8a.js", "/adhan-home-app/_expo/static/js/web/quran-search-6dbb2f8c880c9cf275506bee399e0b40.js", "/adhan-home-app/_expo/static/js/web/ramadan-e6c0ae7d11e33d413f71ea1f7f79146f.js", "/adhan-home-app/_expo/static/js/web/record-1833e1eb4470852a1f930dd651cd004f.js", "/adhan-home-app/_expo/static/js/web/saved-948060944a33a013cddc441cf0d6df64.js", "/adhan-home-app/_expo/static/js/web/search-c75dfed959fc4e38d4d1d0e14e269cc4.js", "/adhan-home-app/_expo/static/js/web/seerah-12d71311b1acb934a2a145583dc4482a.js", "/adhan-home-app/_expo/static/js/web/selftest-e902fe8bc62d9e6bb0b9c953e0e0cc96.js", "/adhan-home-app/_expo/static/js/web/settings-d240021f45f4d3243bfa7df5f06de7b9.js", "/adhan-home-app/_expo/static/js/web/sheikhs-492cbafc60d81aa3b303d1eef19dd53a.js", "/adhan-home-app/_expo/static/js/web/sira-16e973e14fa8becb6cc7c7b9ba6c3a16.js", "/adhan-home-app/_expo/static/js/web/sources-1afb6473c7daa0eab98b8ddeee28bd9c.js", "/adhan-home-app/_expo/static/js/web/speakers-def4b10d4b8cfd587d440707334913db.js", "/adhan-home-app/_expo/static/js/web/tasbih-e85edb6ab1917c1b7a3dbc76a8623ee4.js", "/adhan-home-app/_expo/static/js/web/terms-52306ac37e38f317c69019a8bd8bfbe6.js", "/adhan-home-app/_expo/static/js/web/today-41e32f579c956b6ebd8f2a90034b6c53.js", "/adhan-home-app/_expo/static/js/web/tour-a74ce139d473b3c238113ed902703b14.js", "/adhan-home-app/_expo/static/js/web/travel-85c9432c1ba1fa907d303db85301f3b8.js", "/adhan-home-app/_expo/static/js/web/trip-c39637820fb6c8db6790d825c440d79d.js", "/adhan-home-app/_expo/static/js/web/visa-f12478661f4afc8c629af7d42f095440.js", "/adhan-home-app/_expo/static/js/web/voice-5f706abc8520872b5a13f99e4b431740.js", "/adhan-home-app/_expo/static/js/web/wallpapers-6dc2e4e8c050e9f399abd5221761c1f8.js", "/adhan-home-app/_expo/static/js/web/welcome-c8ae3d624f09edefee7e1edfecbaa298.js", "/adhan-home-app/_expo/static/js/web/zakat-1f46c967b767903907389c8a41733b15.js"];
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
