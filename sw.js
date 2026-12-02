// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v146';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/+not-found-821726df7ce7c8f2344ea06f7d7f4992.js", "/adhan-home-app/_expo/static/js/web/LeafletMap-681c1ba99f37fc83fb479c8f79e4db16.js", "/adhan-home-app/_expo/static/js/web/[ch]-b87591c0e3d58b5030a3669b3ee0fc73.js", "/adhan-home-app/_expo/static/js/web/[ch]-bb7314d51937ae2cbc1278d464005cb9.js", "/adhan-home-app/_expo/static/js/web/[id]-53b8f8a4835b0ea81d184a14e4a4db46.js", "/adhan-home-app/_expo/static/js/web/[id]-9d4fd296e0377b71e3fc3a91503b49fa.js", "/adhan-home-app/_expo/static/js/web/[id]-9e589f8dd2f9b597d430954d88da79dc.js", "/adhan-home-app/_expo/static/js/web/[id]-da26df0dac1c4c1c1ad8e7247d9c57ee.js", "/adhan-home-app/_expo/static/js/web/[id]-ffe57383ed0afe28ee106b1734145311.js", "/adhan-home-app/_expo/static/js/web/[key]-f57bd96dd0ffec6f8774902fec2510a4.js", "/adhan-home-app/_expo/static/js/web/[kind]-e980e8e04a0ad5cb7adabe046186dd9a.js", "/adhan-home-app/_expo/static/js/web/[lesson]-6e5baa1399804869657ba737438d6abc.js", "/adhan-home-app/_expo/static/js/web/[lesson]-d11598367fd8e3b9119616f5028a2b2a.js", "/adhan-home-app/_expo/static/js/web/[n]-1d0e1afc2d6f1d5f8d7890dd33fb7da9.js", "/adhan-home-app/_expo/static/js/web/[page]-08255eb8d60fc0e9876dcf6b6a97bfdc.js", "/adhan-home-app/_expo/static/js/web/[set]-b59f54e8218085210ea101ba712d6116.js", "/adhan-home-app/_expo/static/js/web/[surah]-117092c5f4add9d2a0c3117f7f5ad8ab.js", "/adhan-home-app/_expo/static/js/web/[surah]-355562d8898d296bffae95775d9f759f.js", "/adhan-home-app/_expo/static/js/web/[surah]-3d99e17100094fb831e1f45a3e406b3c.js", "/adhan-home-app/_expo/static/js/web/[surah]-7db2828096c3bad0383749ee92ea716d.js", "/adhan-home-app/_expo/static/js/web/__common-2f615072af9749118ddb2750fcb1b11e.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-5afd593fb0757341b654bcc765174299.js", "/adhan-home-app/_expo/static/js/web/_layout-b7bd8c4aaeb9d901dca8c4da55c38109.js", "/adhan-home-app/_expo/static/js/web/accessibility-e73330da201de4768ec7b05c14839013.js", "/adhan-home-app/_expo/static/js/web/account-aca814ce6d4cb71323b71a8e313133f9.js", "/adhan-home-app/_expo/static/js/web/admin-8641603bf51cbc353b54f5be6ae48d2a.js", "/adhan-home-app/_expo/static/js/web/ask-b746ae55b52945fbb93458418da345b3.js", "/adhan-home-app/_expo/static/js/web/book-585544d76bc7a16442911b1c908ba76c.js", "/adhan-home-app/_expo/static/js/web/calendar-b9cb66d6b082e48ebe7b8940ebab480b.js", "/adhan-home-app/_expo/static/js/web/check-081775dc92bde8cd6d1e1d4024c5a06b.js", "/adhan-home-app/_expo/static/js/web/claim-934143904fcc92b0090ee02728d76d89.js", "/adhan-home-app/_expo/static/js/web/costs-05e49e6c861542b32d5f935b286ac5a1.js", "/adhan-home-app/_expo/static/js/web/dates-846e82eb8e7645d70ededc651ac3f8f2.js", "/adhan-home-app/_expo/static/js/web/discover-b5a7ab20e3252703a5e9cc708b31073a.js", "/adhan-home-app/_expo/static/js/web/duas-3a2706281d1e4c74033d669939bc40e0.js", "/adhan-home-app/_expo/static/js/web/edit-4e9f9d799f29b7db82c793e9fe5164dd.js", "/adhan-home-app/_expo/static/js/web/eleven-ac9df18dcffba02523898e47d20d23bf.js", "/adhan-home-app/_expo/static/js/web/entry-ee4e647cde12ef3b19e63f3fe9c71ef9.js", "/adhan-home-app/_expo/static/js/web/events-0e52ac1fc814de3e2d0326522d2fc8d7.js", "/adhan-home-app/_expo/static/js/web/explore-631c85c161d7898eddf89a8cc278b4ad.js", "/adhan-home-app/_expo/static/js/web/features-e425f5aec32b427ad0977cec16507a69.js", "/adhan-home-app/_expo/static/js/web/feedback-8d599ad379501acd52066ff628ff5bb3.js", "/adhan-home-app/_expo/static/js/web/full-f2a9dc9427f879e02c55f2a01366fa95.js", "/adhan-home-app/_expo/static/js/web/glyphs-21ae884bd8b13774639a9251540f7f76.js", "/adhan-home-app/_expo/static/js/web/hadith-4d1f672f919dcfead8260ac38a59fccc.js", "/adhan-home-app/_expo/static/js/web/hajj-8900c5f379187d207a1a27ef5209898d.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-7a2f192f9e0362a309f2743d6b5a5055.js", "/adhan-home-app/_expo/static/js/web/inbox-959ddd1458e037b1b1058b1837b3c3d8.js", "/adhan-home-app/_expo/static/js/web/index-0763302522118088059fdd978e4be6ef.js", "/adhan-home-app/_expo/static/js/web/index-156e6e4b808c80602b6b802a6aa03a7d.js", "/adhan-home-app/_expo/static/js/web/index-16d0bde00a1087843add53188a33078a.js", "/adhan-home-app/_expo/static/js/web/index-1cafef774cb3c0102ba66f85b3699b2c.js", "/adhan-home-app/_expo/static/js/web/index-24d883f4bafff3babdcb021d9f0d4c28.js", "/adhan-home-app/_expo/static/js/web/index-39379788da1154a3542d063e63ce66f6.js", "/adhan-home-app/_expo/static/js/web/index-4c8cfb74663c4d6236351e60e72f1e89.js", "/adhan-home-app/_expo/static/js/web/index-572ac84d787cab7c05593104412be256.js", "/adhan-home-app/_expo/static/js/web/index-5e3fbe4cb8ae3e9c53f5f43186848ccd.js", "/adhan-home-app/_expo/static/js/web/index-6930eb490cfa073ad1bfc4663c511980.js", "/adhan-home-app/_expo/static/js/web/index-6a2bf8ee1de345e36ad1b76ea974be89.js", "/adhan-home-app/_expo/static/js/web/index-6d601ddda70a77b6acd8b3598d38bc05.js", "/adhan-home-app/_expo/static/js/web/index-6e33d9f67febe0799c3a878b70e5e99f.js", "/adhan-home-app/_expo/static/js/web/index-7a458b6d599a72a970dca0c8bd343f00.js", "/adhan-home-app/_expo/static/js/web/index-91d6efe5faa01d4ac100d746c1a29f32.js", "/adhan-home-app/_expo/static/js/web/index-9d0e7e88e59e8411c4cee1bfb864dfef.js", "/adhan-home-app/_expo/static/js/web/index-f3e3281876cab5012253279d23083da5.js", "/adhan-home-app/_expo/static/js/web/install-d1734d95b5db4750f63ca88ce0f126b4.js", "/adhan-home-app/_expo/static/js/web/itinerary-93aaf5624db4d54cef8ac7cc4b3e9e08.js", "/adhan-home-app/_expo/static/js/web/kalimas-cfca4e1b9a4764734ba021e9e05433db.js", "/adhan-home-app/_expo/static/js/web/learn-7f711d7dc98eb244d4530e9a9955556c.js", "/adhan-home-app/_expo/static/js/web/library-273ff9d64508397820433d1e4a4ecbb7.js", "/adhan-home-app/_expo/static/js/web/live-139a4719d977ec6f0e9a6fbacdd59e2d.js", "/adhan-home-app/_expo/static/js/web/location-42d77847a75b9eaba3df2790f815ffbb.js", "/adhan-home-app/_expo/static/js/web/me-cf9cb744f55a89221ddcf2ff59d4633c.js", "/adhan-home-app/_expo/static/js/web/method-dd68e07d0bb7bc21ee36bf64f56c374b.js", "/adhan-home-app/_expo/static/js/web/mictest-a1eeb82f0fea10745a7fd2b888796dd5.js", "/adhan-home-app/_expo/static/js/web/mosques-b676dce3ea4e688f452eaf5ffd59f52a.js", "/adhan-home-app/_expo/static/js/web/notifications-012def37e0db17dfd55de0ba887177f5.js", "/adhan-home-app/_expo/static/js/web/organizer-243a06e125a72cf7c336ee6d14c21bff.js", "/adhan-home-app/_expo/static/js/web/packing-779cbb5174440f1dfef1a916ee2767c3.js", "/adhan-home-app/_expo/static/js/web/placement-75440928be7b3e8f220232a90f9eae85.js", "/adhan-home-app/_expo/static/js/web/places-f173249be5fcb6bdcddd8218adcf4298.js", "/adhan-home-app/_expo/static/js/web/plan-9f5f4f6c22acd0de40f66e5c2f1978d6.js", "/adhan-home-app/_expo/static/js/web/plan-e7f87c86841a6d2e179e2c1f165ecdf8.js", "/adhan-home-app/_expo/static/js/web/plans-97ddb3b91a8c8f43c6af01d8adf7bbc0.js", "/adhan-home-app/_expo/static/js/web/preferences-b23f467a9a0b91f5a7357440b487ab8e.js", "/adhan-home-app/_expo/static/js/web/premium-70659429e81d799fa1bf5f919d943f7e.js", "/adhan-home-app/_expo/static/js/web/privacy-0512d3645c9d1d558b4bad8864bc08d0.js", "/adhan-home-app/_expo/static/js/web/prophets-6e881e85202094512278d9f20ae80389.js", "/adhan-home-app/_expo/static/js/web/qibla-ae35eeccfc6037e1eb3d3bbfbfe1b642.js", "/adhan-home-app/_expo/static/js/web/quiz-e7c81384aacd265c21f9929fd79f03ce.js", "/adhan-home-app/_expo/static/js/web/quran-3eb602c8aadc10bf420c5e33708ea24f.js", "/adhan-home-app/_expo/static/js/web/quran-search-6dbb2f8c880c9cf275506bee399e0b40.js", "/adhan-home-app/_expo/static/js/web/ramadan-881859365a6ea3796de72acd51281fc7.js", "/adhan-home-app/_expo/static/js/web/record-1833e1eb4470852a1f930dd651cd004f.js", "/adhan-home-app/_expo/static/js/web/saved-948060944a33a013cddc441cf0d6df64.js", "/adhan-home-app/_expo/static/js/web/search-27f220ed0a010f8259e69645530721f2.js", "/adhan-home-app/_expo/static/js/web/seerah-12d71311b1acb934a2a145583dc4482a.js", "/adhan-home-app/_expo/static/js/web/selftest-e902fe8bc62d9e6bb0b9c953e0e0cc96.js", "/adhan-home-app/_expo/static/js/web/settings-9d9ca9f67b64a5cc620ea3db2536bd1b.js", "/adhan-home-app/_expo/static/js/web/sheikhs-492cbafc60d81aa3b303d1eef19dd53a.js", "/adhan-home-app/_expo/static/js/web/sira-c32aa95ceeae06682d3b62759f9d3547.js", "/adhan-home-app/_expo/static/js/web/sources-1afb6473c7daa0eab98b8ddeee28bd9c.js", "/adhan-home-app/_expo/static/js/web/speakers-89898b1041df35b9b95d4a48d3cd88ca.js", "/adhan-home-app/_expo/static/js/web/tasbih-2efac8e60596b0b9d8e44b207347b7df.js", "/adhan-home-app/_expo/static/js/web/terms-52306ac37e38f317c69019a8bd8bfbe6.js", "/adhan-home-app/_expo/static/js/web/today-efc3a6bb553686c5104e47be8fe4a6cb.js", "/adhan-home-app/_expo/static/js/web/tour-9e93fe6fd88d319ca6fae6f6b2d2affd.js", "/adhan-home-app/_expo/static/js/web/travel-c06e3258f6e8ab906a962430465c267e.js", "/adhan-home-app/_expo/static/js/web/trip-2f783ba926ce8547fa8ef26b6aec4b6f.js", "/adhan-home-app/_expo/static/js/web/visa-f12478661f4afc8c629af7d42f095440.js", "/adhan-home-app/_expo/static/js/web/voice-5f706abc8520872b5a13f99e4b431740.js", "/adhan-home-app/_expo/static/js/web/wallpapers-5a18ba1fe45ed073337914bc9d8f79f9.js", "/adhan-home-app/_expo/static/js/web/welcome-ccc305c0e59b12cf309a7f5fb6f62d9d.js", "/adhan-home-app/_expo/static/js/web/zakat-1f46c967b767903907389c8a41733b15.js"];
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
