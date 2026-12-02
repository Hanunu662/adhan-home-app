// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v149';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/+not-found-373b600e7aa9ebc17232734be9b37652.js", "/adhan-home-app/_expo/static/js/web/LeafletMap-92f7b2303ba2c6d3e01f3d9778c700b4.js", "/adhan-home-app/_expo/static/js/web/[ch]-c00ba2788560c3bf1e178e51010a600f.js", "/adhan-home-app/_expo/static/js/web/[ch]-c466219c3e9c7a6469652b373b02887f.js", "/adhan-home-app/_expo/static/js/web/[id]-2141dc087a168223b427d3393ffd45db.js", "/adhan-home-app/_expo/static/js/web/[id]-5788fc2f387a5f51c2db8e5a49b8bd8b.js", "/adhan-home-app/_expo/static/js/web/[id]-59a9be9dfad145af55ee38343bf468c9.js", "/adhan-home-app/_expo/static/js/web/[id]-d99b149c808ae09a5290d17701ecc836.js", "/adhan-home-app/_expo/static/js/web/[id]-f3847c8aa60161b54801606bd7673faa.js", "/adhan-home-app/_expo/static/js/web/[key]-e8e6943052c43edc7482f610366ae680.js", "/adhan-home-app/_expo/static/js/web/[kind]-2896a2ef6ba45c1a51c440cdd6707436.js", "/adhan-home-app/_expo/static/js/web/[lesson]-9806ef41f363b555a220f27020adefab.js", "/adhan-home-app/_expo/static/js/web/[lesson]-d03387452e2fc8cbf7e1c528b6b4e363.js", "/adhan-home-app/_expo/static/js/web/[n]-f6c9a51748bb9ce46f6087822dcf0e21.js", "/adhan-home-app/_expo/static/js/web/[page]-e2b34063849b645334a7de51497f7637.js", "/adhan-home-app/_expo/static/js/web/[set]-1fafed5c98fbc326c5db1bbca09397d3.js", "/adhan-home-app/_expo/static/js/web/[surah]-7b696b2a28508a2c6307e1b0994ddd63.js", "/adhan-home-app/_expo/static/js/web/[surah]-9d374107c8dbaba05d392269ff298508.js", "/adhan-home-app/_expo/static/js/web/[surah]-bc6618c34e187271b86c114fa86b165b.js", "/adhan-home-app/_expo/static/js/web/[surah]-de3126a407f3d14d63389407a27f1770.js", "/adhan-home-app/_expo/static/js/web/__common-16e6c810ce3a6edb836cedf866a06aa2.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-b6661bed5655f1aee04cd93a55933cd6.js", "/adhan-home-app/_expo/static/js/web/_layout-b7bd8c4aaeb9d901dca8c4da55c38109.js", "/adhan-home-app/_expo/static/js/web/accessibility-224b4cdc584f2d6259cca3b1c6e39489.js", "/adhan-home-app/_expo/static/js/web/account-4c830e950cd74811769cd4c44fcd6a42.js", "/adhan-home-app/_expo/static/js/web/admin-d6ab769c7e68b1e58b2469808e7b05a9.js", "/adhan-home-app/_expo/static/js/web/ask-98dfa2c13a3e12da6918f37d53494a1c.js", "/adhan-home-app/_expo/static/js/web/book-585544d76bc7a16442911b1c908ba76c.js", "/adhan-home-app/_expo/static/js/web/calendar-a53e5d0968e0a276140b71576510a5bc.js", "/adhan-home-app/_expo/static/js/web/check-860f764967b21cd440d74705e9b2a322.js", "/adhan-home-app/_expo/static/js/web/claim-a6815facbb00b19b99ce4832419e779d.js", "/adhan-home-app/_expo/static/js/web/costs-ea4279ced3fa3a5cc0d5d4ca5b67f0ed.js", "/adhan-home-app/_expo/static/js/web/dates-846e82eb8e7645d70ededc651ac3f8f2.js", "/adhan-home-app/_expo/static/js/web/discover-b5a7ab20e3252703a5e9cc708b31073a.js", "/adhan-home-app/_expo/static/js/web/duas-9f244782f4e18d6ed9267602a2d70f95.js", "/adhan-home-app/_expo/static/js/web/edit-b7862403fce866db52090f1128dbd56a.js", "/adhan-home-app/_expo/static/js/web/eleven-c201b3355fb640679411927c24a60aff.js", "/adhan-home-app/_expo/static/js/web/entry-8de10d28ce355246af1e2f1fe69a96fd.js", "/adhan-home-app/_expo/static/js/web/events-9b91e59209701b19dbbdac058dbebddf.js", "/adhan-home-app/_expo/static/js/web/explore-631c85c161d7898eddf89a8cc278b4ad.js", "/adhan-home-app/_expo/static/js/web/features-c95e77d344f8d1d40a37c99e5666c2d1.js", "/adhan-home-app/_expo/static/js/web/feedback-0d66ec978c0822f448d59bfe725f48d0.js", "/adhan-home-app/_expo/static/js/web/full-b788a0222350b9f41922dee79e4a7ce3.js", "/adhan-home-app/_expo/static/js/web/glyphs-bd9ec6d765786040148b028e84a78c0a.js", "/adhan-home-app/_expo/static/js/web/hadith-ccc8d2582ab4b32414aa6774d870be4a.js", "/adhan-home-app/_expo/static/js/web/hajj-beca5dad84e750baa67f3dfb60082fe1.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-1d780ff0f72990789b6370a232c22e08.js", "/adhan-home-app/_expo/static/js/web/inbox-58f8869e0c3a6d3db85989a9decb7126.js", "/adhan-home-app/_expo/static/js/web/index-07117435167e7e5f8d3fdd9c79490fe0.js", "/adhan-home-app/_expo/static/js/web/index-29eac8d2ecf8a23b9f41b88049e49c78.js", "/adhan-home-app/_expo/static/js/web/index-2ddbde4c163a437194abb8045777b077.js", "/adhan-home-app/_expo/static/js/web/index-32d24572f1e63be9165df4478294209c.js", "/adhan-home-app/_expo/static/js/web/index-32ed8a873ebdc920dbce43f29d080831.js", "/adhan-home-app/_expo/static/js/web/index-4933646b6b8de9e535d76005ecec3ded.js", "/adhan-home-app/_expo/static/js/web/index-7c4cabeb4ae8545567ca7fbdfbc1d649.js", "/adhan-home-app/_expo/static/js/web/index-7ceabf631572a8b3104e50ef2ec3cc86.js", "/adhan-home-app/_expo/static/js/web/index-7d88eca8ef20059a4e602b2e157734c2.js", "/adhan-home-app/_expo/static/js/web/index-801c3328afcf8b0da4cb5ad076285f38.js", "/adhan-home-app/_expo/static/js/web/index-8d3adbb037902e08676a76bb1665bd90.js", "/adhan-home-app/_expo/static/js/web/index-a7977184f2e5bb0ee3ef6491349da619.js", "/adhan-home-app/_expo/static/js/web/index-b5c3a0c4c0b89c46514ba27a02833321.js", "/adhan-home-app/_expo/static/js/web/index-bc7d1f8b036d6103c391f194fdc46ea7.js", "/adhan-home-app/_expo/static/js/web/index-de2122f7c4fe5a47b806fac0ebe05684.js", "/adhan-home-app/_expo/static/js/web/index-f00fef80639075d8fe1a8bfb4164f5ad.js", "/adhan-home-app/_expo/static/js/web/index-f47b9331e7f364939a5cbb3394116205.js", "/adhan-home-app/_expo/static/js/web/install-b1c92b5a63774381757d33606dafa325.js", "/adhan-home-app/_expo/static/js/web/itinerary-faf92c607f95303a034632a62ef060dd.js", "/adhan-home-app/_expo/static/js/web/kalimas-c5162f918fc3e35f1fc032706d4e9af8.js", "/adhan-home-app/_expo/static/js/web/learn-27f50c3ff9400150b42041554ba2cbe8.js", "/adhan-home-app/_expo/static/js/web/library-ef05fa9c6e0d300b1eb7880b023374a9.js", "/adhan-home-app/_expo/static/js/web/live-0ac2565c289b4944757cf29c2326ca29.js", "/adhan-home-app/_expo/static/js/web/location-0ec11acca1c1d27ce140506a0da6cc98.js", "/adhan-home-app/_expo/static/js/web/me-da0287ed4d9b32cdd15b4558f2da412c.js", "/adhan-home-app/_expo/static/js/web/method-7e61dd876f6616beda8228c0955d3206.js", "/adhan-home-app/_expo/static/js/web/mictest-dd5660d7266f4f4dc53e8a52ad18740c.js", "/adhan-home-app/_expo/static/js/web/mosques-1586b0b7378e6cac8577b73463b3c983.js", "/adhan-home-app/_expo/static/js/web/notifications-a594b785a4e24e1264c9c28f855cd453.js", "/adhan-home-app/_expo/static/js/web/organizer-079fa1fe00285c0847a0c86bcc7d3030.js", "/adhan-home-app/_expo/static/js/web/packing-95750ba32449e327b28a96fd70a61207.js", "/adhan-home-app/_expo/static/js/web/placement-a8c9d36c24924bc291cf33ab9f545fcf.js", "/adhan-home-app/_expo/static/js/web/places-2afb5af1e4a11b686974e4dde911be25.js", "/adhan-home-app/_expo/static/js/web/plan-80601cff7069ea0c1d365bf3a922e2f4.js", "/adhan-home-app/_expo/static/js/web/plan-9264127f2268f268b5f285ae6a431dd2.js", "/adhan-home-app/_expo/static/js/web/plans-835f0b6ed9cfc0f0304622da79712b32.js", "/adhan-home-app/_expo/static/js/web/preferences-bc8e6112a871e81946eebd661a063671.js", "/adhan-home-app/_expo/static/js/web/premium-98f0d8b51eb6721519749ba8b786a4d9.js", "/adhan-home-app/_expo/static/js/web/privacy-0512d3645c9d1d558b4bad8864bc08d0.js", "/adhan-home-app/_expo/static/js/web/prophets-43fbf97c0daf859817f920923d93f428.js", "/adhan-home-app/_expo/static/js/web/qibla-01253ffce42e6dfbc95ba417ad76bd25.js", "/adhan-home-app/_expo/static/js/web/quiz-2e5985d553ded6551e124417c6c91fc4.js", "/adhan-home-app/_expo/static/js/web/quran-9681d3523093ea3d312ab200146afd5e.js", "/adhan-home-app/_expo/static/js/web/quran-search-9634eb035ecaf5478468dbce0abf6920.js", "/adhan-home-app/_expo/static/js/web/ramadan-b87c13b2c4bab6466700f4846ec1ee29.js", "/adhan-home-app/_expo/static/js/web/record-998b19575fd7314e76902157d1d969b6.js", "/adhan-home-app/_expo/static/js/web/saved-ec706a66e3755bb54c23aa2a9d7d2ae7.js", "/adhan-home-app/_expo/static/js/web/search-371cde9c2897b4ec59c609acb9b6bc1b.js", "/adhan-home-app/_expo/static/js/web/seerah-71a586f7ee4ecdad6cdbbcb1cbefaf47.js", "/adhan-home-app/_expo/static/js/web/selftest-1e46e617cc25726d8babf6525216f0c0.js", "/adhan-home-app/_expo/static/js/web/settings-4bf03d3eb2ed4c564750c60cba802bfa.js", "/adhan-home-app/_expo/static/js/web/sheikhs-8f62fe1b7025f12233e9e03c63ff0f2e.js", "/adhan-home-app/_expo/static/js/web/sira-dfd15c009601cdb587810b6a347da1f5.js", "/adhan-home-app/_expo/static/js/web/sources-64c0071f7a3134851ed388e10b47ec42.js", "/adhan-home-app/_expo/static/js/web/speakers-e791e5b4d3ed6abc49b67e7c29e6cc1d.js", "/adhan-home-app/_expo/static/js/web/tasbih-df87eb9a06e8ca89245e39973b4b60de.js", "/adhan-home-app/_expo/static/js/web/terms-52306ac37e38f317c69019a8bd8bfbe6.js", "/adhan-home-app/_expo/static/js/web/today-70521d937c3f2bf5c8e8502f9db4ca00.js", "/adhan-home-app/_expo/static/js/web/tour-c4ada90fdf8bcee44b9ed37acd65976e.js", "/adhan-home-app/_expo/static/js/web/travel-0c71da14db228b6a90dca18cf2733df1.js", "/adhan-home-app/_expo/static/js/web/trip-8cfed4f5c36075fe406d41d3301823e5.js", "/adhan-home-app/_expo/static/js/web/visa-316daa40ad7d3bf814376e6913653536.js", "/adhan-home-app/_expo/static/js/web/voice-4972b2603d7c0f9a5a0ec5c704e7372c.js", "/adhan-home-app/_expo/static/js/web/wallpapers-e76c8d9f6288268c4cacceb37c375811.js", "/adhan-home-app/_expo/static/js/web/welcome-e0a3ab4f44dcae48cdebaf1dacf1af7a.js", "/adhan-home-app/_expo/static/js/web/zakat-1f46c967b767903907389c8a41733b15.js"];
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
