// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v115';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/LeafletMap-48deacc0911403bce630feb698c16715.js", "/adhan-home-app/_expo/static/js/web/[ch]-16a808c516d2e80279bcf8464568737a.js", "/adhan-home-app/_expo/static/js/web/[ch]-66f8c954aa6846a385d05df12762797c.js", "/adhan-home-app/_expo/static/js/web/[id]-9a3f4a9f6902a3363175f57e515a515a.js", "/adhan-home-app/_expo/static/js/web/[id]-a88127eb8f5068f21e812a0eb89008f0.js", "/adhan-home-app/_expo/static/js/web/[id]-abd27d10dde4794af0a457d409bfa004.js", "/adhan-home-app/_expo/static/js/web/[id]-b8627cc10c16fa36871b338169668d8c.js", "/adhan-home-app/_expo/static/js/web/[id]-c34cb3d9d04eb0181df3aa6d5b4020b5.js", "/adhan-home-app/_expo/static/js/web/[id]-f9afa6d626ea9a79247b83fb6595528d.js", "/adhan-home-app/_expo/static/js/web/[key]-8560586e78d95cdaaf797ef5c646f94e.js", "/adhan-home-app/_expo/static/js/web/[kind]-7e4b2b592a50a1744ec10e175d5e7d30.js", "/adhan-home-app/_expo/static/js/web/[lesson]-0c9261db9c3d962d3e9cab786f2b7098.js", "/adhan-home-app/_expo/static/js/web/[n]-720afca8bb3ffdc35818479ac6014eb6.js", "/adhan-home-app/_expo/static/js/web/[page]-35f32addefc613efbc799ebde0b576d9.js", "/adhan-home-app/_expo/static/js/web/[set]-a451d4ee02657ecba5a2a26a7536ee70.js", "/adhan-home-app/_expo/static/js/web/[surah]-78a5ef537ddd1a58f26eeae570d6dbec.js", "/adhan-home-app/_expo/static/js/web/[surah]-8290d0e669e2b3a588bc1ed2741c430c.js", "/adhan-home-app/_expo/static/js/web/[surah]-d236c19286f39dc012fe435acb2dab92.js", "/adhan-home-app/_expo/static/js/web/[surah]-e2cae67d1728a70b03b4f1221fc9ef0e.js", "/adhan-home-app/_expo/static/js/web/__common-40d27ef5f20d3aaa92cdc0d481501174.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-88eb9bb5bfbb266275f950d4fdb17b7f.js", "/adhan-home-app/_expo/static/js/web/_layout-f0985a66de3969532bc0becf5e394be7.js", "/adhan-home-app/_expo/static/js/web/accessibility-a7136092d26f7a9572310478909026a5.js", "/adhan-home-app/_expo/static/js/web/account-25ea9aa5970cad38753ce7d18a6419b9.js", "/adhan-home-app/_expo/static/js/web/admin-7c775bf5f0d6b3c0c7b91e86635f7738.js", "/adhan-home-app/_expo/static/js/web/ask-58c4627558e8e4567493885ff79c8e4a.js", "/adhan-home-app/_expo/static/js/web/book-a8b5b516f757bc019cfde659eb93997d.js", "/adhan-home-app/_expo/static/js/web/calendar-ba22beb4b57ab87ce2d6e41cb001b23c.js", "/adhan-home-app/_expo/static/js/web/check-646cc996d49790a730d6a8462b41b0ad.js", "/adhan-home-app/_expo/static/js/web/claim-41b1eccffe7d598414a14db8b88eac51.js", "/adhan-home-app/_expo/static/js/web/costs-5ffd8d9b84ab89cabac57cb1d62fc1d1.js", "/adhan-home-app/_expo/static/js/web/dates-52c2455152f4bdce54c5850387b6a975.js", "/adhan-home-app/_expo/static/js/web/discover-5bb40b852c2febfe50f666cee88c7cb5.js", "/adhan-home-app/_expo/static/js/web/duas-a91f39aeda41388759de8e04031eff2c.js", "/adhan-home-app/_expo/static/js/web/edit-82b5fd445e142f1e4c06894f9ade88e8.js", "/adhan-home-app/_expo/static/js/web/eleven-f4b2d1631e6b6d53d14b899a84bd1d35.js", "/adhan-home-app/_expo/static/js/web/entry-c3af610b83fcb7354c1aa9e0fffa0901.js", "/adhan-home-app/_expo/static/js/web/events-d96a61a8cf4467d2b7b79de6e2d1b5c2.js", "/adhan-home-app/_expo/static/js/web/explore-b85f72c0e330c1dd0a7b67a3177505b1.js", "/adhan-home-app/_expo/static/js/web/features-7ec99de15ab28b07e439b334a5e2ae18.js", "/adhan-home-app/_expo/static/js/web/feedback-84143857643fb5491fa0d4ab88d85096.js", "/adhan-home-app/_expo/static/js/web/full-0cc284f3041a7b9c9448d82aff65af31.js", "/adhan-home-app/_expo/static/js/web/glyphs-46215af164cfabec653d63f1693693fb.js", "/adhan-home-app/_expo/static/js/web/hadith-1ac16e8fa4dc734c3ab84c9f9205e4ed.js", "/adhan-home-app/_expo/static/js/web/hajj-531be8e09b8bbd46d1b19236534f4264.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-ad81a0e35941a9238016f4e42da18195.js", "/adhan-home-app/_expo/static/js/web/inbox-1e032e0828602d938de66ed9cc1bacc2.js", "/adhan-home-app/_expo/static/js/web/index-0df4979d9fa0deebb6392cc754140536.js", "/adhan-home-app/_expo/static/js/web/index-2e6467462801f75e575cbe3dfa756ddb.js", "/adhan-home-app/_expo/static/js/web/index-50a952348cdc56a8a817304e937b3e96.js", "/adhan-home-app/_expo/static/js/web/index-5645a94762ee37bcfbfebd76d51b505a.js", "/adhan-home-app/_expo/static/js/web/index-852ad1be0e91a2369bf0e14f9a636d80.js", "/adhan-home-app/_expo/static/js/web/index-8d27f4a17cdc6aed54df920153167ef9.js", "/adhan-home-app/_expo/static/js/web/index-954219843ef920ee250e2e4e4acfc6b8.js", "/adhan-home-app/_expo/static/js/web/index-aee15ad027bf2e4848ab245c74aebc41.js", "/adhan-home-app/_expo/static/js/web/index-c2a3fea7b8e06693615e3348c669790c.js", "/adhan-home-app/_expo/static/js/web/index-c6135e8c9eb0712e64ce6573e6a212e3.js", "/adhan-home-app/_expo/static/js/web/index-cfeebfd86e0c345a3e0916938e700822.js", "/adhan-home-app/_expo/static/js/web/index-da673a324d1d7e7ce456eba323480075.js", "/adhan-home-app/_expo/static/js/web/index-dc89610790db0cff5da15edd6ae78b5d.js", "/adhan-home-app/_expo/static/js/web/index-e0d22070daf80344c4f13eaee8af2f39.js", "/adhan-home-app/_expo/static/js/web/index-e791a4d2d0425dd8f9406d6bd43e5acd.js", "/adhan-home-app/_expo/static/js/web/index-ec301be3afb95cec87048e1b3079336e.js", "/adhan-home-app/_expo/static/js/web/install-02ee1d3c09b08d6ac842716c5f8b6098.js", "/adhan-home-app/_expo/static/js/web/itinerary-20f968b43c216def9296b143447fce93.js", "/adhan-home-app/_expo/static/js/web/kalimas-68c0a4b783b45344a5460fc33719ebc5.js", "/adhan-home-app/_expo/static/js/web/learn-257194d5dda9736ec2c88533756b4933.js", "/adhan-home-app/_expo/static/js/web/library-b8d7051655631794e4483c81b6654cbe.js", "/adhan-home-app/_expo/static/js/web/live-eecb4a3bd00386f9deb0a31dd5e8396b.js", "/adhan-home-app/_expo/static/js/web/location-4f647cac521a4998556681e52d991780.js", "/adhan-home-app/_expo/static/js/web/me-7d2dae49e14ed3f220672cf7faf4b15b.js", "/adhan-home-app/_expo/static/js/web/method-16210b2558ce70f6a74b09a9ceabe682.js", "/adhan-home-app/_expo/static/js/web/mictest-604896b8efdbdccf57710ce7a844d8f9.js", "/adhan-home-app/_expo/static/js/web/mosques-e0c8f31439dbf32f1f816fff330b56fd.js", "/adhan-home-app/_expo/static/js/web/notifications-48171e4679ced7d59cb8dbca8d12984b.js", "/adhan-home-app/_expo/static/js/web/organizer-e47c9746c0ca5ce3dba2bc46ef461ec2.js", "/adhan-home-app/_expo/static/js/web/packing-95bfc4cfe671398a0b1a9c41a5840f2b.js", "/adhan-home-app/_expo/static/js/web/places-e9f18f4ec2a9ad983c17c1b50a6ef168.js", "/adhan-home-app/_expo/static/js/web/plan-57268e302c1adcc888f43cc84f60ecb6.js", "/adhan-home-app/_expo/static/js/web/plan-ba496f5e00bd933275db8673a7466784.js", "/adhan-home-app/_expo/static/js/web/plans-681852bdc743f667e69cdd10740438b1.js", "/adhan-home-app/_expo/static/js/web/preferences-4efc60814a0493e165490beae65bb910.js", "/adhan-home-app/_expo/static/js/web/premium-d562815d6329944011671dacd5324c50.js", "/adhan-home-app/_expo/static/js/web/privacy-af483d5ef299b111218c1c2ffa32a75b.js", "/adhan-home-app/_expo/static/js/web/prophets-8d2971cc575973c61922d89c0e89952e.js", "/adhan-home-app/_expo/static/js/web/qibla-bc05a76cc8fdb0081b5d79db794a2a2a.js", "/adhan-home-app/_expo/static/js/web/quiz-d77e1780190308f50dc48db0f674f798.js", "/adhan-home-app/_expo/static/js/web/quran-63f502764dbe94c4032c5d47d646465d.js", "/adhan-home-app/_expo/static/js/web/quran-search-55032d2d51e76e0b81b144892d0c4670.js", "/adhan-home-app/_expo/static/js/web/ramadan-ebb73b94eabd425c0c4d96ddf72458db.js", "/adhan-home-app/_expo/static/js/web/record-593805f095ed5de8996a54e1b397954e.js", "/adhan-home-app/_expo/static/js/web/saved-22ee780c38dd8ddf3c2941ad94325722.js", "/adhan-home-app/_expo/static/js/web/search-9400873d506e9217d187aad34699edeb.js", "/adhan-home-app/_expo/static/js/web/seerah-5d46ded566f5bb6d0d0bacedadcdb0fd.js", "/adhan-home-app/_expo/static/js/web/selftest-2af8210f2bb57b57860bc58e22421015.js", "/adhan-home-app/_expo/static/js/web/settings-0bbf4abfc6208cd419070705cc80b021.js", "/adhan-home-app/_expo/static/js/web/sheikhs-c817eb371f12719c3cb4fd3834dfb878.js", "/adhan-home-app/_expo/static/js/web/sira-906886c2aa25e3b74f383595c83e4271.js", "/adhan-home-app/_expo/static/js/web/sources-f6c7fff49abc6eab92ca2a3e7d4f6475.js", "/adhan-home-app/_expo/static/js/web/speakers-c811eaa6609fdfb7d2e7b934574e3a39.js", "/adhan-home-app/_expo/static/js/web/terms-7ef7b886eb9d40cab8865d026369eacf.js", "/adhan-home-app/_expo/static/js/web/today-1afbd0c9404695d95ced920f642c89a1.js", "/adhan-home-app/_expo/static/js/web/tour-ee99759565c5a33bef266c5480345240.js", "/adhan-home-app/_expo/static/js/web/trip-006c0cde0d1348158f319fca059f2040.js", "/adhan-home-app/_expo/static/js/web/visa-7f5036eed2ef409005eafeb426a81074.js", "/adhan-home-app/_expo/static/js/web/voice-c9ef9159229aad57349c1a08e7f768a7.js", "/adhan-home-app/_expo/static/js/web/wallpapers-d90c2e0d1fb5986c3f9d4d59574c4d7f.js", "/adhan-home-app/_expo/static/js/web/welcome-828727ffe31661435ee14089ca1f4c09.js", "/adhan-home-app/_expo/static/js/web/zakat-79a5fd4e3239c3cd61b42db3a4320622.js"];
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
