// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v122';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/LeafletMap-1673bee6da21d19011cce1823517214e.js", "/adhan-home-app/_expo/static/js/web/[ch]-57f541ce7283bd2e11163d9a014e152f.js", "/adhan-home-app/_expo/static/js/web/[ch]-68b5ef2ebb11a96d8a1585a9ad0b2c0a.js", "/adhan-home-app/_expo/static/js/web/[id]-0f6da468e82055a3b33d4958ecda1d41.js", "/adhan-home-app/_expo/static/js/web/[id]-67af9291e98a637cb0033b7a3c441ebd.js", "/adhan-home-app/_expo/static/js/web/[id]-7d77eb578709296571a1bc4d6b66a8f5.js", "/adhan-home-app/_expo/static/js/web/[id]-8014ec8fd938d6f42c9c959cf1295a29.js", "/adhan-home-app/_expo/static/js/web/[id]-a94b95b99c09c1d4f1d790c2ed08beba.js", "/adhan-home-app/_expo/static/js/web/[id]-de56b0fd8a4a6d53df323358c155b64d.js", "/adhan-home-app/_expo/static/js/web/[key]-c93ca39da5165c07c2b2a6cabe8c5be0.js", "/adhan-home-app/_expo/static/js/web/[kind]-dfe37ddc44a01e8ed07a7fc1d3f4dbda.js", "/adhan-home-app/_expo/static/js/web/[lesson]-7b0aa219883db24e1abc9119f009eeb6.js", "/adhan-home-app/_expo/static/js/web/[n]-603750b6229b52e6c13dba7fc772e571.js", "/adhan-home-app/_expo/static/js/web/[page]-7a678500a40cb961816bb658f528da9b.js", "/adhan-home-app/_expo/static/js/web/[set]-23eb29310b3a22db064921532e2a22e9.js", "/adhan-home-app/_expo/static/js/web/[surah]-653b7b4852fe3263a935ac4db73d5d8f.js", "/adhan-home-app/_expo/static/js/web/[surah]-8743d5ebe098f94def7c6886d1dc6d9d.js", "/adhan-home-app/_expo/static/js/web/[surah]-b155e406e2a4eaf5900106411b9b409e.js", "/adhan-home-app/_expo/static/js/web/[surah]-ff149d5db4ffb517f8f9d6e7c47fb936.js", "/adhan-home-app/_expo/static/js/web/__common-d281ae86e5ea8710ba4c1966df14df22.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-740dceafcda823e11a250cb020fae25f.js", "/adhan-home-app/_expo/static/js/web/_layout-f0985a66de3969532bc0becf5e394be7.js", "/adhan-home-app/_expo/static/js/web/accessibility-906b35d071495f6b4224cf9154c2ea5f.js", "/adhan-home-app/_expo/static/js/web/account-34fef5a20ac08db4845c0e6e7bd25623.js", "/adhan-home-app/_expo/static/js/web/admin-0f65f6b836fc884b34ecda78cfc66154.js", "/adhan-home-app/_expo/static/js/web/ask-60ecd6f9d9a46f879f31482738a000cf.js", "/adhan-home-app/_expo/static/js/web/book-a8b5b516f757bc019cfde659eb93997d.js", "/adhan-home-app/_expo/static/js/web/calendar-827f462f87fcfb85d91af5b0ef6d1af1.js", "/adhan-home-app/_expo/static/js/web/check-09b393d7a61937fbcdc8f097f23b165a.js", "/adhan-home-app/_expo/static/js/web/claim-30c58644eb101fb474587258f50da908.js", "/adhan-home-app/_expo/static/js/web/costs-3e8b1563802437da24fad57ca67d9ad7.js", "/adhan-home-app/_expo/static/js/web/dates-52c2455152f4bdce54c5850387b6a975.js", "/adhan-home-app/_expo/static/js/web/discover-5bb40b852c2febfe50f666cee88c7cb5.js", "/adhan-home-app/_expo/static/js/web/duas-610fd4092eab4c683a80c811f5a7f5f5.js", "/adhan-home-app/_expo/static/js/web/edit-bbe73f18c788c8a976f2e4b5452c99bc.js", "/adhan-home-app/_expo/static/js/web/eleven-50638b2cb050057ab0f7dd24b129d743.js", "/adhan-home-app/_expo/static/js/web/entry-eb83e45549fc30ae1846b2e186a75f31.js", "/adhan-home-app/_expo/static/js/web/events-06254dc2ee6d2b5b3cf3c47aec41a4b2.js", "/adhan-home-app/_expo/static/js/web/explore-83306b0c8835f01da395e482e50f0f47.js", "/adhan-home-app/_expo/static/js/web/features-0c615b33335e33426dacd9a42d3f69fe.js", "/adhan-home-app/_expo/static/js/web/feedback-7a0bc778a8227657e2bf763a59e000b5.js", "/adhan-home-app/_expo/static/js/web/full-719b2002d434917e2c864759cef7dbf4.js", "/adhan-home-app/_expo/static/js/web/glyphs-f6bd75a79660f4d52a550b4106622c34.js", "/adhan-home-app/_expo/static/js/web/hadith-aad086cbd91baea943d9da12a16a58c2.js", "/adhan-home-app/_expo/static/js/web/hajj-bf1ffb6d7772e057b228b8a9b357e9f7.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-4586a5a8a6ee94861761537e7b7e7d49.js", "/adhan-home-app/_expo/static/js/web/inbox-fefa5aa86fffd71c54851c42cbc1e7cb.js", "/adhan-home-app/_expo/static/js/web/index-14379c6d87c9b4e0ef014aa318946a68.js", "/adhan-home-app/_expo/static/js/web/index-2adb3e99c07682fe386fd9d1c95f5762.js", "/adhan-home-app/_expo/static/js/web/index-30cb07e3f73db4a95f96067328088269.js", "/adhan-home-app/_expo/static/js/web/index-479db928f0e176b2fdae779ec209935a.js", "/adhan-home-app/_expo/static/js/web/index-568675d85ede9ec9b4bf84bee57d1c2c.js", "/adhan-home-app/_expo/static/js/web/index-849ccb4a6167086d846a5813b1a5b564.js", "/adhan-home-app/_expo/static/js/web/index-90b6b755d0b9eeec80def448ef1c4221.js", "/adhan-home-app/_expo/static/js/web/index-b17c7a586a3962ea2759b71e778ade95.js", "/adhan-home-app/_expo/static/js/web/index-b4782bcbfbc747a3eb3cd450dfa08282.js", "/adhan-home-app/_expo/static/js/web/index-b5db2a9262d55580f17a26e6086cba76.js", "/adhan-home-app/_expo/static/js/web/index-b7d1402a47b6bc7188d880e8e4e97f58.js", "/adhan-home-app/_expo/static/js/web/index-d07e95aea5f7d8ddc39ee86b99dac152.js", "/adhan-home-app/_expo/static/js/web/index-e4b292909b98911bb6c718eb693b4c21.js", "/adhan-home-app/_expo/static/js/web/index-f3998c3f3208aa10ddaea03b06ffaa29.js", "/adhan-home-app/_expo/static/js/web/index-f7cf85f6cf50962b594e0153541d2bf4.js", "/adhan-home-app/_expo/static/js/web/index-fdf66a0bde34e20ec1ff7a06395c44c8.js", "/adhan-home-app/_expo/static/js/web/install-10b580c96bcbe2c00b807ecd867dd239.js", "/adhan-home-app/_expo/static/js/web/itinerary-69ed1ad238e3c84a1ef374771a5d0e56.js", "/adhan-home-app/_expo/static/js/web/kalimas-42e32c980994b2fe5d9a5bb8789b6b0b.js", "/adhan-home-app/_expo/static/js/web/learn-41b3515e379da91fa418574b98c54bf0.js", "/adhan-home-app/_expo/static/js/web/library-eee07d899257832e5c66fb694ee2793a.js", "/adhan-home-app/_expo/static/js/web/live-f1af07d9a7a79cee32737f838ae3a82d.js", "/adhan-home-app/_expo/static/js/web/location-d3add1c2235be8ad51652f147a701085.js", "/adhan-home-app/_expo/static/js/web/me-a17fad9aff2a5194bd90e96d4c06de22.js", "/adhan-home-app/_expo/static/js/web/method-16210b2558ce70f6a74b09a9ceabe682.js", "/adhan-home-app/_expo/static/js/web/mictest-d8bd29c63a0e818c966054384bdb428e.js", "/adhan-home-app/_expo/static/js/web/mosques-f29ce3fd2b2becee8959710721512bd8.js", "/adhan-home-app/_expo/static/js/web/notifications-5d0331a07daaa2b88dc58d40332e675d.js", "/adhan-home-app/_expo/static/js/web/organizer-3f203734534422deadbdd3d195ac809e.js", "/adhan-home-app/_expo/static/js/web/packing-6c4ddb5bd509e3231217c776ff55de5c.js", "/adhan-home-app/_expo/static/js/web/places-b71d2f569ef1184a33855a61dcda6e48.js", "/adhan-home-app/_expo/static/js/web/plan-4a8943c18bdbbc07e11b96acf0d08292.js", "/adhan-home-app/_expo/static/js/web/plan-e234edcb584528841413418ef471acd6.js", "/adhan-home-app/_expo/static/js/web/plans-681852bdc743f667e69cdd10740438b1.js", "/adhan-home-app/_expo/static/js/web/preferences-b820069979b8618a5a3945de00994b2a.js", "/adhan-home-app/_expo/static/js/web/premium-d562815d6329944011671dacd5324c50.js", "/adhan-home-app/_expo/static/js/web/privacy-af483d5ef299b111218c1c2ffa32a75b.js", "/adhan-home-app/_expo/static/js/web/prophets-8f98062ae024d3786156ba4c4e547617.js", "/adhan-home-app/_expo/static/js/web/qibla-96f95c6557374860fe9459e035d63d5c.js", "/adhan-home-app/_expo/static/js/web/quiz-4735b94fb8f3aed6f0c87e606af06c96.js", "/adhan-home-app/_expo/static/js/web/quran-0ad39cff48ef007dee2bac4b03c096fe.js", "/adhan-home-app/_expo/static/js/web/quran-search-3631c0158961e99d3257089013baba85.js", "/adhan-home-app/_expo/static/js/web/ramadan-c4a47d31e38628a5fea2ce71e19a270d.js", "/adhan-home-app/_expo/static/js/web/record-2daa3e3bf26a4f2cead66e0bcea86175.js", "/adhan-home-app/_expo/static/js/web/saved-dad1e6c2376db746a2d2514a1316485e.js", "/adhan-home-app/_expo/static/js/web/search-8c818ad695b2a7ef7fe3171949119b5d.js", "/adhan-home-app/_expo/static/js/web/seerah-00afabb59e36e79fa5dce4b30fffbc56.js", "/adhan-home-app/_expo/static/js/web/selftest-a53c297fd40d3f3cec0b8d8d560176d2.js", "/adhan-home-app/_expo/static/js/web/settings-d07cbd6d18938dc147c44eccf3aa94c2.js", "/adhan-home-app/_expo/static/js/web/sheikhs-03682268decf25aacb1f25679ceb603e.js", "/adhan-home-app/_expo/static/js/web/sira-4971b421f80bfae7d85366e630baca80.js", "/adhan-home-app/_expo/static/js/web/sources-94f2da48fcc4ac22522ebbbab1c97e98.js", "/adhan-home-app/_expo/static/js/web/speakers-9093910a5a444e674558f1bc294bd35c.js", "/adhan-home-app/_expo/static/js/web/terms-ab9688c6f2654b515506f35128c49c38.js", "/adhan-home-app/_expo/static/js/web/today-5bfcfce43cb9040d75fd8ef0524b79a7.js", "/adhan-home-app/_expo/static/js/web/tour-eb62947d738fe26ed66bcc18cc74b626.js", "/adhan-home-app/_expo/static/js/web/trip-aa677d02f1a44f0e88b50cb38c98234c.js", "/adhan-home-app/_expo/static/js/web/visa-5ec14233b42dde8bf400e32053306ce3.js", "/adhan-home-app/_expo/static/js/web/voice-f6c538184ce9c7b9c8037a70907cc1ce.js", "/adhan-home-app/_expo/static/js/web/wallpapers-a2b59aeae48bd2cbdd01a988800fe9c2.js", "/adhan-home-app/_expo/static/js/web/welcome-7d36a1ddba0ff0b98bc7f24df15a8eab.js", "/adhan-home-app/_expo/static/js/web/zakat-79a5fd4e3239c3cd61b42db3a4320622.js"];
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
