// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v142';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/LeafletMap-98364f32ecfbf380dd601e2fc14f01dc.js", "/adhan-home-app/_expo/static/js/web/[ch]-f87722fd1511f080a48840f32689fb00.js", "/adhan-home-app/_expo/static/js/web/[ch]-fdfa1e25792a3a97154db57d1553d36c.js", "/adhan-home-app/_expo/static/js/web/[id]-42f11219150e00cd275c15f25aa50737.js", "/adhan-home-app/_expo/static/js/web/[id]-58d895e148855cc297309c0be713b901.js", "/adhan-home-app/_expo/static/js/web/[id]-7636812bae84bf2cbede11e6d3b670fe.js", "/adhan-home-app/_expo/static/js/web/[id]-b29e9b3062cf14fac60d3441416ffe88.js", "/adhan-home-app/_expo/static/js/web/[id]-c4e092fb61ca64fbff48328a19a1d5d7.js", "/adhan-home-app/_expo/static/js/web/[key]-bc32c7b01235b10ec5781bb75ad1bd40.js", "/adhan-home-app/_expo/static/js/web/[kind]-f9e8dc9a6b60919e2adffa25fd15662b.js", "/adhan-home-app/_expo/static/js/web/[lesson]-4c5a815e95697fcba20ea8c794624197.js", "/adhan-home-app/_expo/static/js/web/[lesson]-503945fcfec448c93fde5ecd57b6eb98.js", "/adhan-home-app/_expo/static/js/web/[n]-54921f0ac35d0951b644a52d4e926934.js", "/adhan-home-app/_expo/static/js/web/[page]-c57c50c5bcd46c1a8cc0e1bf5246d447.js", "/adhan-home-app/_expo/static/js/web/[set]-2b355a322bb675e4b1cc470e736b3677.js", "/adhan-home-app/_expo/static/js/web/[surah]-369956ad6cd7fe31d35e7cecd76eade0.js", "/adhan-home-app/_expo/static/js/web/[surah]-67b20883dc0619aadefa871bc846336c.js", "/adhan-home-app/_expo/static/js/web/[surah]-c33164a0c19af235ad72f4f8aa703f17.js", "/adhan-home-app/_expo/static/js/web/[surah]-fecb5c6a022e0c578aef9bbdd9bdfc06.js", "/adhan-home-app/_expo/static/js/web/__common-c14886514a7e706b21dbd4edfe480929.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-5c8937901e41d2f638997fcfd1fe49d9.js", "/adhan-home-app/_expo/static/js/web/_layout-865252fa5943a3833fed5ca2214b962b.js", "/adhan-home-app/_expo/static/js/web/accessibility-50ca624f272028b2d367108897a5e5a2.js", "/adhan-home-app/_expo/static/js/web/account-e47fcda24f3b8497c92660eb98db4232.js", "/adhan-home-app/_expo/static/js/web/admin-e11b8cd255612a5a802f8845d15cea66.js", "/adhan-home-app/_expo/static/js/web/ask-312767463e1814ee44f1182a32e85f7a.js", "/adhan-home-app/_expo/static/js/web/book-9b6cbebeb438132dd44228a28f544f1a.js", "/adhan-home-app/_expo/static/js/web/calendar-cc50399073e7b97afca75f621a7c0a62.js", "/adhan-home-app/_expo/static/js/web/check-64de445e4f5532ad8b181937ba57e0bf.js", "/adhan-home-app/_expo/static/js/web/claim-be001f082597c97572999a1744b9ce90.js", "/adhan-home-app/_expo/static/js/web/costs-9e84239f423ab5acc0cbfe8b1f9ea045.js", "/adhan-home-app/_expo/static/js/web/dates-e47c4758e756114a0f174bb8143d09fa.js", "/adhan-home-app/_expo/static/js/web/discover-8bb4de2645c31534581a9ca0e8fe0149.js", "/adhan-home-app/_expo/static/js/web/duas-f759eeaa94443b685ce296b305486b55.js", "/adhan-home-app/_expo/static/js/web/edit-cc5dd03137fba94616abce68e1d6aa1f.js", "/adhan-home-app/_expo/static/js/web/eleven-4f30ff3c144ec4935698b729fd6a1370.js", "/adhan-home-app/_expo/static/js/web/entry-8860ff74f57c42328c5a23da65ae9bd8.js", "/adhan-home-app/_expo/static/js/web/events-424c0a26e8417d6c5020104e292083da.js", "/adhan-home-app/_expo/static/js/web/explore-df2cbcbb677fde917cc06ac5539b6452.js", "/adhan-home-app/_expo/static/js/web/features-8ca1f1a32ad32a5e27e57b6924eb396c.js", "/adhan-home-app/_expo/static/js/web/feedback-40e4d4156a1ab617f31bce017c75ae01.js", "/adhan-home-app/_expo/static/js/web/full-06817ca337c337995f15152e97a2c2d7.js", "/adhan-home-app/_expo/static/js/web/glyphs-6a24004eec20927c05b1a1cb495cba14.js", "/adhan-home-app/_expo/static/js/web/hadith-9378699965a2da98dff602db5597dd79.js", "/adhan-home-app/_expo/static/js/web/hajj-530b1ff8b2fe7d5786bcfd4ac32d679c.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-d6b2d62b1548a2ff5d76309f10d6c082.js", "/adhan-home-app/_expo/static/js/web/inbox-40bf45dee24c49cb137255e9ce0283c0.js", "/adhan-home-app/_expo/static/js/web/index-0085cc051827e29ad02c466d9c9713e9.js", "/adhan-home-app/_expo/static/js/web/index-05227e1e7c63f84c7ac561a322a2416e.js", "/adhan-home-app/_expo/static/js/web/index-2e088090bb0bf80244e280c1de451e2f.js", "/adhan-home-app/_expo/static/js/web/index-46ce451f85e5223acbe086909ff8eb94.js", "/adhan-home-app/_expo/static/js/web/index-577f2abcec56a87ba431346d7b709330.js", "/adhan-home-app/_expo/static/js/web/index-86bcc67505c7d403a35f0a9965866bec.js", "/adhan-home-app/_expo/static/js/web/index-8773b85f25b0ae0299c4e1dc3fa67b91.js", "/adhan-home-app/_expo/static/js/web/index-8874bcd4047da04fd183a1799bcc6a5c.js", "/adhan-home-app/_expo/static/js/web/index-8c7d2de35b5071860560058ab9587375.js", "/adhan-home-app/_expo/static/js/web/index-9ab04105a82d47e835e4ca4fdb449403.js", "/adhan-home-app/_expo/static/js/web/index-9d482ca366bbc683d3ec0843ae93c945.js", "/adhan-home-app/_expo/static/js/web/index-b569377561015007a45047662d045f36.js", "/adhan-home-app/_expo/static/js/web/index-e2d688fdf64667d93ebd986b175da3de.js", "/adhan-home-app/_expo/static/js/web/index-e5a97edc1c061c762862ffdd52958db7.js", "/adhan-home-app/_expo/static/js/web/index-e7d64e4d54e01118bec3b3cb0c69fd4f.js", "/adhan-home-app/_expo/static/js/web/index-eb17dcd5f0b642f938fd9cff07e11c95.js", "/adhan-home-app/_expo/static/js/web/index-fee33233c4e3c85be7ef09923541ecb1.js", "/adhan-home-app/_expo/static/js/web/install-d61648f0f8a7567bc84b472687b36cc1.js", "/adhan-home-app/_expo/static/js/web/itinerary-ac786456c6e08722efe783a3e238c25b.js", "/adhan-home-app/_expo/static/js/web/kalimas-866d8056184a34d8847b0cbf3ea682a0.js", "/adhan-home-app/_expo/static/js/web/learn-10f16094d9d9ad48aa3bec256362c164.js", "/adhan-home-app/_expo/static/js/web/library-e7b2ab5fa04cb082a014c1d3c5e804a5.js", "/adhan-home-app/_expo/static/js/web/live-5c4c7e021d73347cad95018cdb9ae496.js", "/adhan-home-app/_expo/static/js/web/location-42c437f5f2be924a8269ab3a0e4b8e14.js", "/adhan-home-app/_expo/static/js/web/me-477f172baf6643d9a3a5f20fc87ed5dd.js", "/adhan-home-app/_expo/static/js/web/method-6502ca67194a8597785d8122f2fdc0ff.js", "/adhan-home-app/_expo/static/js/web/mictest-19c9b7aca750a753d8639e49873a22d7.js", "/adhan-home-app/_expo/static/js/web/mosques-b2e486a7467fbd74249ba7a547c8757b.js", "/adhan-home-app/_expo/static/js/web/notifications-9fcd0722d735a3fc6d7bd06cbaa9efc8.js", "/adhan-home-app/_expo/static/js/web/organizer-71c8051f3899921344152e6c7f07a392.js", "/adhan-home-app/_expo/static/js/web/packing-0045b35446cfe0388875634d4cd02b75.js", "/adhan-home-app/_expo/static/js/web/placement-f656d166f37223be0037b8fa5cbfefc4.js", "/adhan-home-app/_expo/static/js/web/places-cf393ab015d2c514abc2b8102196a259.js", "/adhan-home-app/_expo/static/js/web/plan-599fbc61ee86b80569e7349f0c1707bf.js", "/adhan-home-app/_expo/static/js/web/plan-f5f2f3e6011a718ab3b9e613744b3cef.js", "/adhan-home-app/_expo/static/js/web/plans-eb1437078a9ff18670316ce087bb8f98.js", "/adhan-home-app/_expo/static/js/web/preferences-0ac9b16eb39c80fb69ebd0755f14920d.js", "/adhan-home-app/_expo/static/js/web/premium-666c88dfdd8d9dc8277ae293ad3c551c.js", "/adhan-home-app/_expo/static/js/web/privacy-24958c662628d6ded34cb4a0966eb1e3.js", "/adhan-home-app/_expo/static/js/web/prophets-5c6af0f47a12818f5e444aabd7d2790c.js", "/adhan-home-app/_expo/static/js/web/qibla-bdd87fd7d2ba5518cd595849723e9657.js", "/adhan-home-app/_expo/static/js/web/quiz-a609ae79923103ec3e648ace899e5097.js", "/adhan-home-app/_expo/static/js/web/quran-423916cecae5eff7773db6cfe9a2ca6f.js", "/adhan-home-app/_expo/static/js/web/quran-search-0bc8d5bfaafd160d935031c099b17bd9.js", "/adhan-home-app/_expo/static/js/web/ramadan-e582337261701809086690457992b412.js", "/adhan-home-app/_expo/static/js/web/record-1e25585825da702bc361ef4fc87af91f.js", "/adhan-home-app/_expo/static/js/web/saved-4bf405fcee7e1efa2cbfbcc215d2d6ce.js", "/adhan-home-app/_expo/static/js/web/search-4521e79c45524140fd8636206c9c66be.js", "/adhan-home-app/_expo/static/js/web/seerah-3c9307f6f3b88c57ede45b19f8c56c80.js", "/adhan-home-app/_expo/static/js/web/selftest-3d68f0545f82f4814926cdcd14dedaf8.js", "/adhan-home-app/_expo/static/js/web/settings-b961f51d80629b50f9bc2f68c5a7c43d.js", "/adhan-home-app/_expo/static/js/web/sheikhs-bb219d6be4ac82af2703eecccad5f214.js", "/adhan-home-app/_expo/static/js/web/sira-c707a90889a2da7e8c189b267c5177fc.js", "/adhan-home-app/_expo/static/js/web/sources-fb5f06b5e2440cac72a9679bcda82d5d.js", "/adhan-home-app/_expo/static/js/web/speakers-094d5102910a04af45f8d6bb3f7d9a8f.js", "/adhan-home-app/_expo/static/js/web/tasbih-1353381dbffad8e3e42c0800c70f136d.js", "/adhan-home-app/_expo/static/js/web/terms-ed5ffe9fa34a5c89ffee512cb4928196.js", "/adhan-home-app/_expo/static/js/web/today-781d7ad643e586238359d07eac95aa78.js", "/adhan-home-app/_expo/static/js/web/tour-8c0984511bbc5b29f9d4409c3475fd48.js", "/adhan-home-app/_expo/static/js/web/travel-5f44cd2c07c8534bf1e0b008dfe17c96.js", "/adhan-home-app/_expo/static/js/web/trip-7a2320afa3a1f69981eb11f442511c92.js", "/adhan-home-app/_expo/static/js/web/visa-97f9fe9d6ef7e57f548635a448ddec33.js", "/adhan-home-app/_expo/static/js/web/voice-f72a320eb96a55148fac9d0a9c16a570.js", "/adhan-home-app/_expo/static/js/web/wallpapers-827c0ed87ac90fb9b1824718a2d9bc7c.js", "/adhan-home-app/_expo/static/js/web/welcome-d9a55b5bcd9e7baaac7e2890b214ec2c.js", "/adhan-home-app/_expo/static/js/web/zakat-4e0dc1b935b644c83cf202fa5e3591b8.js"];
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
