// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v117';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/LeafletMap-ad32f1125d2a751fb9a70c31b9bb7d01.js", "/adhan-home-app/_expo/static/js/web/[ch]-2ccf8fb67759d37a78a9541b3ab813bb.js", "/adhan-home-app/_expo/static/js/web/[ch]-c35a31aa42055a7be8fdfcd97531c0d4.js", "/adhan-home-app/_expo/static/js/web/[id]-56185262af2b94291b91eccdf999bc76.js", "/adhan-home-app/_expo/static/js/web/[id]-5f7aeec3f291d592264bda69c81c2738.js", "/adhan-home-app/_expo/static/js/web/[id]-62f8d827476194e72269fa8e9f50d20a.js", "/adhan-home-app/_expo/static/js/web/[id]-7401e590eb9f3062ee459cf7df56f90f.js", "/adhan-home-app/_expo/static/js/web/[id]-89e6c2e37d40485197eef6993d594060.js", "/adhan-home-app/_expo/static/js/web/[id]-edaf6df8e9d492b382d10a336e2f4b92.js", "/adhan-home-app/_expo/static/js/web/[key]-04824452f3121f6d847724c15dea1ea9.js", "/adhan-home-app/_expo/static/js/web/[kind]-865cf47dd7fe597a9ccf837aa2c23c69.js", "/adhan-home-app/_expo/static/js/web/[lesson]-db02a74fc51a10a07e3570dfa31acd5c.js", "/adhan-home-app/_expo/static/js/web/[n]-e64d6f429d62166ee294dbacf4e22144.js", "/adhan-home-app/_expo/static/js/web/[page]-1992094166efc463f8ece27a5c491e47.js", "/adhan-home-app/_expo/static/js/web/[set]-b3ba04b7f3b7e5e88ee8ccc310301b4a.js", "/adhan-home-app/_expo/static/js/web/[surah]-0581bef81238311d02ee90310144a695.js", "/adhan-home-app/_expo/static/js/web/[surah]-13b77b2f61290e214b2d9ef61595d2ec.js", "/adhan-home-app/_expo/static/js/web/[surah]-507772874c82ece29394246d7cd1ccf5.js", "/adhan-home-app/_expo/static/js/web/[surah]-d8b6a250be7381ca78bf7c120e984661.js", "/adhan-home-app/_expo/static/js/web/__common-7036a5c42ff4323df869caceafc90702.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-7d3537865edb36647deb7e1b40af3c29.js", "/adhan-home-app/_expo/static/js/web/_layout-f0985a66de3969532bc0becf5e394be7.js", "/adhan-home-app/_expo/static/js/web/accessibility-d861086fa32b7c0744476165ee5f6ea4.js", "/adhan-home-app/_expo/static/js/web/account-78fb9b4ec1659227aab6f9f9d9b8151c.js", "/adhan-home-app/_expo/static/js/web/admin-51ab4252db364028b02e51b84d606eed.js", "/adhan-home-app/_expo/static/js/web/ask-a1011210773b3dd7a5f515557225f6a6.js", "/adhan-home-app/_expo/static/js/web/book-a8b5b516f757bc019cfde659eb93997d.js", "/adhan-home-app/_expo/static/js/web/calendar-caae14d672b62db721d347d3cb6e7b00.js", "/adhan-home-app/_expo/static/js/web/check-d842af49fd8c58ccbb4079184ec12320.js", "/adhan-home-app/_expo/static/js/web/claim-34ea77c139a347a8ed4b46127b255ccd.js", "/adhan-home-app/_expo/static/js/web/costs-be69fe8bc29f1196fa2a8ac1679f2e2b.js", "/adhan-home-app/_expo/static/js/web/dates-52c2455152f4bdce54c5850387b6a975.js", "/adhan-home-app/_expo/static/js/web/discover-5bb40b852c2febfe50f666cee88c7cb5.js", "/adhan-home-app/_expo/static/js/web/duas-a81bf9a00bf4c641f784dcb43f3d8326.js", "/adhan-home-app/_expo/static/js/web/edit-ad1d157996f857559032856c515daf0c.js", "/adhan-home-app/_expo/static/js/web/eleven-d63977e4a616e17461b09a5526fe3c6a.js", "/adhan-home-app/_expo/static/js/web/entry-192d93d8f32e6d1980459c1c7fb7cc5e.js", "/adhan-home-app/_expo/static/js/web/events-dcb2b71f1132735d10d581d2e3ac7054.js", "/adhan-home-app/_expo/static/js/web/explore-b85f72c0e330c1dd0a7b67a3177505b1.js", "/adhan-home-app/_expo/static/js/web/features-eebf84c23553e43baddc3f4477958912.js", "/adhan-home-app/_expo/static/js/web/feedback-9402491ae01e9069f932221d6ceab9ee.js", "/adhan-home-app/_expo/static/js/web/full-2518d1918329c99a9e580ee535c269e5.js", "/adhan-home-app/_expo/static/js/web/glyphs-bf75e1e503ff05101afb53759446996f.js", "/adhan-home-app/_expo/static/js/web/hadith-712957552fdbdf1d1f4d219168479bdb.js", "/adhan-home-app/_expo/static/js/web/hajj-67b5d02e40b101014f4d78a583c568ca.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-d1e6a7161c657c5258a99c336798ba9a.js", "/adhan-home-app/_expo/static/js/web/inbox-1e032e0828602d938de66ed9cc1bacc2.js", "/adhan-home-app/_expo/static/js/web/index-01033da6f96509e828db72a74cb2eefb.js", "/adhan-home-app/_expo/static/js/web/index-0690c1b359ba5eb923b088f40ff7b610.js", "/adhan-home-app/_expo/static/js/web/index-0dfe99dabcbbdacc633908ba05631df9.js", "/adhan-home-app/_expo/static/js/web/index-1035596436bf2d5f8be9b64563f847f7.js", "/adhan-home-app/_expo/static/js/web/index-569441ca9a25aef595ca7c14219f5470.js", "/adhan-home-app/_expo/static/js/web/index-5b6873226d7737d41edde54ca7fb845d.js", "/adhan-home-app/_expo/static/js/web/index-7755cbd4bc0f2d05934538608488285f.js", "/adhan-home-app/_expo/static/js/web/index-83acdb7728ac9685dac8fd3438c668d3.js", "/adhan-home-app/_expo/static/js/web/index-89cd6a8990129bf6586036fd291c05f4.js", "/adhan-home-app/_expo/static/js/web/index-ac28fe82c3afb8083cf29365b3dcd843.js", "/adhan-home-app/_expo/static/js/web/index-ad26b97648bc4b050871902cc3d2131b.js", "/adhan-home-app/_expo/static/js/web/index-b2bc7b288a7bf2644a481d69ebfbc6e3.js", "/adhan-home-app/_expo/static/js/web/index-b7ce63aa43c544a6aff44fa7134189cd.js", "/adhan-home-app/_expo/static/js/web/index-c893d8538abb9b5beb9deb3244af1ee0.js", "/adhan-home-app/_expo/static/js/web/index-c9bfe5eeeea80f2ddce49ebbd6989ed0.js", "/adhan-home-app/_expo/static/js/web/index-ed7af2a10c7934a1e6bdeead1b64c150.js", "/adhan-home-app/_expo/static/js/web/install-e25cd021735ba8e081db0a63def8b508.js", "/adhan-home-app/_expo/static/js/web/itinerary-357ffeb0aaafbd7fd433c65db0f1f851.js", "/adhan-home-app/_expo/static/js/web/kalimas-65890b55bf349d4c34eb696d0c86b80b.js", "/adhan-home-app/_expo/static/js/web/learn-257194d5dda9736ec2c88533756b4933.js", "/adhan-home-app/_expo/static/js/web/library-60db2faf5a2420f65ebd17e95a1c5110.js", "/adhan-home-app/_expo/static/js/web/live-732fd7125887fbeeae9384502f68e136.js", "/adhan-home-app/_expo/static/js/web/location-2aa986d305665cce8e9e0ba81fbfade4.js", "/adhan-home-app/_expo/static/js/web/me-7d2dae49e14ed3f220672cf7faf4b15b.js", "/adhan-home-app/_expo/static/js/web/method-16210b2558ce70f6a74b09a9ceabe682.js", "/adhan-home-app/_expo/static/js/web/mictest-8e470cbe4bfdca0a7757b82dabea37b7.js", "/adhan-home-app/_expo/static/js/web/mosques-1e7f23ca8979e21594410e69988471c1.js", "/adhan-home-app/_expo/static/js/web/notifications-3996ef9f674ea4012c1cfdfe530f85e0.js", "/adhan-home-app/_expo/static/js/web/organizer-d10e1a1d94fc3564e5929d40a83a1ebc.js", "/adhan-home-app/_expo/static/js/web/packing-9425619dbd1b15eef0578becbcd15b77.js", "/adhan-home-app/_expo/static/js/web/places-e54a70d013f117f5fe85974efb624037.js", "/adhan-home-app/_expo/static/js/web/plan-3d1723a32f9bd27065700c52bf6a770b.js", "/adhan-home-app/_expo/static/js/web/plan-ac921366139837a18dc6b43fb2f0abcc.js", "/adhan-home-app/_expo/static/js/web/plans-681852bdc743f667e69cdd10740438b1.js", "/adhan-home-app/_expo/static/js/web/preferences-e62655eb7663df207a2338bf43baf718.js", "/adhan-home-app/_expo/static/js/web/premium-d562815d6329944011671dacd5324c50.js", "/adhan-home-app/_expo/static/js/web/privacy-af483d5ef299b111218c1c2ffa32a75b.js", "/adhan-home-app/_expo/static/js/web/prophets-3203da0563031c9ec1a8c9490c2f9bcd.js", "/adhan-home-app/_expo/static/js/web/qibla-d299273d501c3f0ca97666652b92fa28.js", "/adhan-home-app/_expo/static/js/web/quiz-faa5b5fc3ac8fb305e9894c109149636.js", "/adhan-home-app/_expo/static/js/web/quran-63f502764dbe94c4032c5d47d646465d.js", "/adhan-home-app/_expo/static/js/web/quran-search-8c1aaaea5603c5087daf1a9fead1839a.js", "/adhan-home-app/_expo/static/js/web/ramadan-b714a88de7f65e060110e60fe1ebbf4d.js", "/adhan-home-app/_expo/static/js/web/record-56b4367a412f9895b5beaa3b2a286e21.js", "/adhan-home-app/_expo/static/js/web/saved-08c0a421881e749ee5f7daa534ffe43d.js", "/adhan-home-app/_expo/static/js/web/search-b701c3b8619c1acecc945752964fb008.js", "/adhan-home-app/_expo/static/js/web/seerah-9afa167a6e9fcd32d0ee8f0d66e582f4.js", "/adhan-home-app/_expo/static/js/web/selftest-aa8ba85bea3b4b2683cdc73f69d7627d.js", "/adhan-home-app/_expo/static/js/web/settings-729482c7789ebcb56992985669a71d6d.js", "/adhan-home-app/_expo/static/js/web/sheikhs-a1e5303d9511a5b282f1f818f6abae24.js", "/adhan-home-app/_expo/static/js/web/sira-ae59609ef29840915cb3941802996261.js", "/adhan-home-app/_expo/static/js/web/sources-86a21dec7726904a7e4cd87ce830507a.js", "/adhan-home-app/_expo/static/js/web/speakers-c03733999005c61e700a5762e589ce08.js", "/adhan-home-app/_expo/static/js/web/terms-ab9688c6f2654b515506f35128c49c38.js", "/adhan-home-app/_expo/static/js/web/today-1afbd0c9404695d95ced920f642c89a1.js", "/adhan-home-app/_expo/static/js/web/tour-4ba45ad7657db006a7543d5f83ba9cd9.js", "/adhan-home-app/_expo/static/js/web/trip-b5fd9a65895377400a5d5be8df271c8f.js", "/adhan-home-app/_expo/static/js/web/visa-e4702e4b612ed84f7d2501f32a454ff3.js", "/adhan-home-app/_expo/static/js/web/voice-38dec747f9d287cc6912bd08a93ae853.js", "/adhan-home-app/_expo/static/js/web/wallpapers-09185768b2c6bf4fe60c2c4736b0b1cc.js", "/adhan-home-app/_expo/static/js/web/welcome-542b397af716e34bfe3a963fcfce969f.js", "/adhan-home-app/_expo/static/js/web/zakat-79a5fd4e3239c3cd61b42db3a4320622.js"];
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
