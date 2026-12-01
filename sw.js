// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v116';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/LeafletMap-07a698a2d3a0ff62da10e338383bf25a.js", "/adhan-home-app/_expo/static/js/web/[ch]-00ff9185bdebd1ab4471858a292e79ad.js", "/adhan-home-app/_expo/static/js/web/[ch]-0c244fada0409e9ab23ceacd2589b923.js", "/adhan-home-app/_expo/static/js/web/[id]-367066dc4cb8c51665f2148d3a859409.js", "/adhan-home-app/_expo/static/js/web/[id]-5f7aeec3f291d592264bda69c81c2738.js", "/adhan-home-app/_expo/static/js/web/[id]-7e85f75ad7b1964c4d22ca74c3326fb0.js", "/adhan-home-app/_expo/static/js/web/[id]-89e6c2e37d40485197eef6993d594060.js", "/adhan-home-app/_expo/static/js/web/[id]-a24e810f34c4fd156a54b8b03c53d568.js", "/adhan-home-app/_expo/static/js/web/[id]-cc535a1b7912bb93c9c46750721a447d.js", "/adhan-home-app/_expo/static/js/web/[key]-829c017ef1eccb164e17143f5d98acdd.js", "/adhan-home-app/_expo/static/js/web/[kind]-865cf47dd7fe597a9ccf837aa2c23c69.js", "/adhan-home-app/_expo/static/js/web/[lesson]-fcaec850f7ed7267d81e09a932754108.js", "/adhan-home-app/_expo/static/js/web/[n]-069a7bf8b0fc9b00501ba7575686fd02.js", "/adhan-home-app/_expo/static/js/web/[page]-1992094166efc463f8ece27a5c491e47.js", "/adhan-home-app/_expo/static/js/web/[set]-b3ba04b7f3b7e5e88ee8ccc310301b4a.js", "/adhan-home-app/_expo/static/js/web/[surah]-31a43c78211c624bb660ed5d3cc2ffdd.js", "/adhan-home-app/_expo/static/js/web/[surah]-429be5ea95841574ee3b0e0f1864001a.js", "/adhan-home-app/_expo/static/js/web/[surah]-b7425a57f0f0d1e44ced37791649321c.js", "/adhan-home-app/_expo/static/js/web/[surah]-d7ced0854cc7796d276a90e6416b9c19.js", "/adhan-home-app/_expo/static/js/web/__common-368a42e8fa1d6da998d5aae160d1024f.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-7d3537865edb36647deb7e1b40af3c29.js", "/adhan-home-app/_expo/static/js/web/_layout-f0985a66de3969532bc0becf5e394be7.js", "/adhan-home-app/_expo/static/js/web/accessibility-d861086fa32b7c0744476165ee5f6ea4.js", "/adhan-home-app/_expo/static/js/web/account-9828dca7b15b7facf8f44897d81ff298.js", "/adhan-home-app/_expo/static/js/web/admin-bf704f71786baea1e88fbf49ad123028.js", "/adhan-home-app/_expo/static/js/web/ask-5949382421f252dad74f32cc6a612f8b.js", "/adhan-home-app/_expo/static/js/web/book-a8b5b516f757bc019cfde659eb93997d.js", "/adhan-home-app/_expo/static/js/web/calendar-8a55b01f373fbbef3295e73e3d05c151.js", "/adhan-home-app/_expo/static/js/web/check-d842af49fd8c58ccbb4079184ec12320.js", "/adhan-home-app/_expo/static/js/web/claim-4482479990699b24645d70967a0bc893.js", "/adhan-home-app/_expo/static/js/web/costs-f4923e1f561a320bdc7ee5e7c1cf6a9d.js", "/adhan-home-app/_expo/static/js/web/dates-52c2455152f4bdce54c5850387b6a975.js", "/adhan-home-app/_expo/static/js/web/discover-5bb40b852c2febfe50f666cee88c7cb5.js", "/adhan-home-app/_expo/static/js/web/duas-8739dc20d5d72f70a16a2a89d50732b1.js", "/adhan-home-app/_expo/static/js/web/edit-a62ef93c46442d418afc0edb8d911cc7.js", "/adhan-home-app/_expo/static/js/web/eleven-e1c008be9f303d23854025ef54810bb5.js", "/adhan-home-app/_expo/static/js/web/entry-4d93ea034023efacb533d872ce3890bf.js", "/adhan-home-app/_expo/static/js/web/events-5a6f8c5ad890f397d6b500fffcf6df7c.js", "/adhan-home-app/_expo/static/js/web/explore-b85f72c0e330c1dd0a7b67a3177505b1.js", "/adhan-home-app/_expo/static/js/web/features-eebf84c23553e43baddc3f4477958912.js", "/adhan-home-app/_expo/static/js/web/feedback-f57b0a5af1bd0bf11437f85a29b0c72e.js", "/adhan-home-app/_expo/static/js/web/full-6ec1e8ec426e20d9ccd732f692c02021.js", "/adhan-home-app/_expo/static/js/web/glyphs-43994721eb66b7eeb115a2eeb6325eeb.js", "/adhan-home-app/_expo/static/js/web/hadith-9f425daea2be84e86618931672f75e33.js", "/adhan-home-app/_expo/static/js/web/hajj-67b5d02e40b101014f4d78a583c568ca.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-1fcdb5ca44cd1cb2d7c31dcae19fa419.js", "/adhan-home-app/_expo/static/js/web/inbox-1e032e0828602d938de66ed9cc1bacc2.js", "/adhan-home-app/_expo/static/js/web/index-1035596436bf2d5f8be9b64563f847f7.js", "/adhan-home-app/_expo/static/js/web/index-1d9e3fd9a93d2288624997259743d0c3.js", "/adhan-home-app/_expo/static/js/web/index-2da7b87356bd983964d18cb28c9909e4.js", "/adhan-home-app/_expo/static/js/web/index-4a3936fdbd75f2a9e3fb7af4f6eb6e1b.js", "/adhan-home-app/_expo/static/js/web/index-555526d213bdec02114f13633193bb59.js", "/adhan-home-app/_expo/static/js/web/index-55aa04fc946c3c348f2d62982f42cc1e.js", "/adhan-home-app/_expo/static/js/web/index-5b6873226d7737d41edde54ca7fb845d.js", "/adhan-home-app/_expo/static/js/web/index-6e245fbb3daf19857fa51ebc61d406d6.js", "/adhan-home-app/_expo/static/js/web/index-b13c4c29d90dc2d3205d448868ab2687.js", "/adhan-home-app/_expo/static/js/web/index-b7ce63aa43c544a6aff44fa7134189cd.js", "/adhan-home-app/_expo/static/js/web/index-bc94cc58b2c75b4637cf5d1cd22e1f74.js", "/adhan-home-app/_expo/static/js/web/index-c6c2e26ef65f6f3bfc92ac7d4b322d68.js", "/adhan-home-app/_expo/static/js/web/index-c9bfe5eeeea80f2ddce49ebbd6989ed0.js", "/adhan-home-app/_expo/static/js/web/index-cfeebfd86e0c345a3e0916938e700822.js", "/adhan-home-app/_expo/static/js/web/index-da673a324d1d7e7ce456eba323480075.js", "/adhan-home-app/_expo/static/js/web/index-ed7af2a10c7934a1e6bdeead1b64c150.js", "/adhan-home-app/_expo/static/js/web/install-690484c60395bef21af773039777dd07.js", "/adhan-home-app/_expo/static/js/web/itinerary-762872eb8d6a507577421419176ba703.js", "/adhan-home-app/_expo/static/js/web/kalimas-20d3288b3bcbee6a549cc704ec139f00.js", "/adhan-home-app/_expo/static/js/web/learn-257194d5dda9736ec2c88533756b4933.js", "/adhan-home-app/_expo/static/js/web/library-d39f3c57bf08b3a9600a8c35ef6bf7e5.js", "/adhan-home-app/_expo/static/js/web/live-a2460ec1a4d44519486adf03bfe589ca.js", "/adhan-home-app/_expo/static/js/web/location-8e0dbcdb918cb94dcc79ad7ed5d37cfb.js", "/adhan-home-app/_expo/static/js/web/me-7d2dae49e14ed3f220672cf7faf4b15b.js", "/adhan-home-app/_expo/static/js/web/method-16210b2558ce70f6a74b09a9ceabe682.js", "/adhan-home-app/_expo/static/js/web/mictest-1b07c18a454492b1994c81a40d683136.js", "/adhan-home-app/_expo/static/js/web/mosques-477589e7732dd4a0722f6ae6f109e0fa.js", "/adhan-home-app/_expo/static/js/web/notifications-154912fc858e4dfd9ec233e422b9223b.js", "/adhan-home-app/_expo/static/js/web/organizer-6b918f2db19960c7b06e1c828b2e5186.js", "/adhan-home-app/_expo/static/js/web/packing-09c60474ac473cbd4db8db5b4e3ebec4.js", "/adhan-home-app/_expo/static/js/web/places-cb7e3dcd8dbed720ed0da663257eb5eb.js", "/adhan-home-app/_expo/static/js/web/plan-923033a200f6b9d6c8dc012238105431.js", "/adhan-home-app/_expo/static/js/web/plan-ac921366139837a18dc6b43fb2f0abcc.js", "/adhan-home-app/_expo/static/js/web/plans-681852bdc743f667e69cdd10740438b1.js", "/adhan-home-app/_expo/static/js/web/preferences-d44dc25a2f59897e962f58afa28962c2.js", "/adhan-home-app/_expo/static/js/web/premium-d562815d6329944011671dacd5324c50.js", "/adhan-home-app/_expo/static/js/web/privacy-af483d5ef299b111218c1c2ffa32a75b.js", "/adhan-home-app/_expo/static/js/web/prophets-bbf6a6affbb7d67d0715bc2f9a580d68.js", "/adhan-home-app/_expo/static/js/web/qibla-d6d3a6233c9a57f6d4599d1f25742659.js", "/adhan-home-app/_expo/static/js/web/quiz-ae638337ac3b65ab20762e40c1f011a2.js", "/adhan-home-app/_expo/static/js/web/quran-63f502764dbe94c4032c5d47d646465d.js", "/adhan-home-app/_expo/static/js/web/quran-search-324b56d6017c21b87ed595b0f4335cd3.js", "/adhan-home-app/_expo/static/js/web/ramadan-ebb73b94eabd425c0c4d96ddf72458db.js", "/adhan-home-app/_expo/static/js/web/record-6666ddb125c922b76e3d12f307da061d.js", "/adhan-home-app/_expo/static/js/web/saved-c94ec367dd9336850745303868f6b1ac.js", "/adhan-home-app/_expo/static/js/web/search-b869d491c9bfc81db01ef90dad29569b.js", "/adhan-home-app/_expo/static/js/web/seerah-9afa167a6e9fcd32d0ee8f0d66e582f4.js", "/adhan-home-app/_expo/static/js/web/selftest-ceb6fa59903b85fd042022f32dca1405.js", "/adhan-home-app/_expo/static/js/web/settings-80d14f6de842285d7a844b2b3e4812da.js", "/adhan-home-app/_expo/static/js/web/sheikhs-a1e5303d9511a5b282f1f818f6abae24.js", "/adhan-home-app/_expo/static/js/web/sira-ae59609ef29840915cb3941802996261.js", "/adhan-home-app/_expo/static/js/web/sources-a0617e8ec5bc45cfedfd2eff31b1b592.js", "/adhan-home-app/_expo/static/js/web/speakers-a2af4a2bd701642a1daa3b3b46851f5d.js", "/adhan-home-app/_expo/static/js/web/terms-7ef7b886eb9d40cab8865d026369eacf.js", "/adhan-home-app/_expo/static/js/web/today-1afbd0c9404695d95ced920f642c89a1.js", "/adhan-home-app/_expo/static/js/web/tour-e89b61b193c1e9df72f9dd2ff1eca1da.js", "/adhan-home-app/_expo/static/js/web/trip-9ec34d6a25c844dd89358eb3cd010ef0.js", "/adhan-home-app/_expo/static/js/web/visa-19abded78db95bab2de52dcddfde51c9.js", "/adhan-home-app/_expo/static/js/web/voice-38dec747f9d287cc6912bd08a93ae853.js", "/adhan-home-app/_expo/static/js/web/wallpapers-ee5579ac84931b3a01a8523dc45e0976.js", "/adhan-home-app/_expo/static/js/web/welcome-956b0eed5e39064114e163b8cebf36c0.js", "/adhan-home-app/_expo/static/js/web/zakat-79a5fd4e3239c3cd61b42db3a4320622.js"];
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
