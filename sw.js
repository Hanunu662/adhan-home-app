// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v154';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/+not-found-511b3e2abf6a4970a1c6a745b3b98866.js", "/adhan-home-app/_expo/static/js/web/LeafletMap-460eabdaee45a2be9950cd93793125b4.js", "/adhan-home-app/_expo/static/js/web/[ch]-39734e6fe48a1af857a199d719ce03c6.js", "/adhan-home-app/_expo/static/js/web/[ch]-db619ddb8016450a0a7eefbcafa3c8a7.js", "/adhan-home-app/_expo/static/js/web/[id]-3044d89464293f275b58580ee6f21481.js", "/adhan-home-app/_expo/static/js/web/[id]-796a2f90ca4efb9a2845c6769f7bfb0b.js", "/adhan-home-app/_expo/static/js/web/[id]-a02e04c8008800684827d1ceb5d5026f.js", "/adhan-home-app/_expo/static/js/web/[id]-c153d615aa8c695908ccabeb08fa1aee.js", "/adhan-home-app/_expo/static/js/web/[id]-e9646dc6d2c1f1579bb9ac4ad3e6d8d4.js", "/adhan-home-app/_expo/static/js/web/[key]-0f68ae7bb3a240b9fc16015e7ecbac79.js", "/adhan-home-app/_expo/static/js/web/[kind]-189e5b60a9a579202b19888e70f8a748.js", "/adhan-home-app/_expo/static/js/web/[lesson]-1b96aca822b52f726209e3cceb46a9a6.js", "/adhan-home-app/_expo/static/js/web/[lesson]-c907335e17513396af30496859299631.js", "/adhan-home-app/_expo/static/js/web/[n]-2f7fdd72964930bfa0099d5082bb88a4.js", "/adhan-home-app/_expo/static/js/web/[page]-37e5ddb7669cac0e85af0639b3cd7f0f.js", "/adhan-home-app/_expo/static/js/web/[page]-76d327196a28e64da875b45d40577616.js", "/adhan-home-app/_expo/static/js/web/[set]-51deda6dd2c6c9385c6ef6775f16930a.js", "/adhan-home-app/_expo/static/js/web/[surah]-a07c5af2977af774ea232b539545725d.js", "/adhan-home-app/_expo/static/js/web/[surah]-c14c879aa4f76e193115d09ef4e29566.js", "/adhan-home-app/_expo/static/js/web/[surah]-d484264300191be5f44f176017412df8.js", "/adhan-home-app/_expo/static/js/web/[surah]-dc60592baa6001b8cabdcfecb26e155b.js", "/adhan-home-app/_expo/static/js/web/__common-50cea44c8255caef4635e472d6a521da.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-ae41ab4c8ff11af6258c8139a4daf110.js", "/adhan-home-app/_expo/static/js/web/_layout-ee50cdafac1ccb5f6682bb6072b0dcc0.js", "/adhan-home-app/_expo/static/js/web/accessibility-d2762359a91a69a4c72747466431eeba.js", "/adhan-home-app/_expo/static/js/web/account-cfa144e8c138dc7b57d2f911f6a93308.js", "/adhan-home-app/_expo/static/js/web/admin-b5df9bc5c206fa506b3db36638b9eda7.js", "/adhan-home-app/_expo/static/js/web/ask-9e3d574efc4782f0a3c62801b66e6c41.js", "/adhan-home-app/_expo/static/js/web/book-b97781878676530bb80cf9d0d404d8c8.js", "/adhan-home-app/_expo/static/js/web/calendar-57bc4be62b3836b353a008bb670ca652.js", "/adhan-home-app/_expo/static/js/web/check-483b4647eab1492f8b8313566886c143.js", "/adhan-home-app/_expo/static/js/web/claim-4dde49b679d607480bb3ce9440531804.js", "/adhan-home-app/_expo/static/js/web/collections-62ae0db26c8ff9b38ba8a4a72393cd36.js", "/adhan-home-app/_expo/static/js/web/costs-9b9c990cd08c547cb32687047b24c978.js", "/adhan-home-app/_expo/static/js/web/dates-37751eaf0ec37fcee726b02b331798ec.js", "/adhan-home-app/_expo/static/js/web/discover-6341a121b96569e28e106dcfa7006c25.js", "/adhan-home-app/_expo/static/js/web/duas-a1fbe2380368a4369473544c08770791.js", "/adhan-home-app/_expo/static/js/web/edit-d780624cbc22dbdfbc23d4a6c85b6ccf.js", "/adhan-home-app/_expo/static/js/web/eleven-6af6be2d6c7f51e33d988dd2851d64ae.js", "/adhan-home-app/_expo/static/js/web/entry-0439184cf01c09cdca0b476adf52b1f1.js", "/adhan-home-app/_expo/static/js/web/events-3068ca715a193332974a165589a99c3a.js", "/adhan-home-app/_expo/static/js/web/explore-9191ebcd0a98b9c5e27857503211d853.js", "/adhan-home-app/_expo/static/js/web/features-2286f57a1699573197c1a61fb87c88f5.js", "/adhan-home-app/_expo/static/js/web/feedback-535f629a1ee51eafbae6b2b22eb4b8cb.js", "/adhan-home-app/_expo/static/js/web/full-9696264b45551e362b9e0756d425beaa.js", "/adhan-home-app/_expo/static/js/web/glyphs-abd669a813072b4dd29802bd23635ac0.js", "/adhan-home-app/_expo/static/js/web/hadith-fbaf8ce6e3c6479c9889e0ee364ba58c.js", "/adhan-home-app/_expo/static/js/web/hajj-39ae7ce16d1bd2b399ca38aa38d48c15.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-853529a835613999808f113894532685.js", "/adhan-home-app/_expo/static/js/web/inbox-60973a6cff935449719353c6fb02e91f.js", "/adhan-home-app/_expo/static/js/web/index-1306f628417dd3e32fc6ced284b8ea57.js", "/adhan-home-app/_expo/static/js/web/index-1f2cf7ecfe9dc61835566ecc30b83099.js", "/adhan-home-app/_expo/static/js/web/index-2c0184b4d7bffc7a1579a0cfa2fedfa5.js", "/adhan-home-app/_expo/static/js/web/index-43a7ee49ee5a2a46a57921a2d273f708.js", "/adhan-home-app/_expo/static/js/web/index-661f1c519204660bf94ee865d721b074.js", "/adhan-home-app/_expo/static/js/web/index-6f05d67c5a8d56a3329818fda5562235.js", "/adhan-home-app/_expo/static/js/web/index-7729186c1970cf293358338a7b610047.js", "/adhan-home-app/_expo/static/js/web/index-8971d177331ce7e614389b3677c58b0c.js", "/adhan-home-app/_expo/static/js/web/index-8b84c4ca1b0803f0a1865d21d41b4553.js", "/adhan-home-app/_expo/static/js/web/index-abf41277a19ef33a72968e9932010f17.js", "/adhan-home-app/_expo/static/js/web/index-ae1d93fad353a596b0db9383e512789f.js", "/adhan-home-app/_expo/static/js/web/index-c9c18a28833b67327daa4af7b727f2be.js", "/adhan-home-app/_expo/static/js/web/index-d1094cefc63adb4fcbe413fee1270063.js", "/adhan-home-app/_expo/static/js/web/index-d83724ec589e4e7493749a7677defbe5.js", "/adhan-home-app/_expo/static/js/web/index-e8a61f59eff601f0a1229db919b1b224.js", "/adhan-home-app/_expo/static/js/web/index-f4f30ac69657dfa130ef477d8bbf6c6b.js", "/adhan-home-app/_expo/static/js/web/index-fec46d32d737d451a48f5c397bcf87c3.js", "/adhan-home-app/_expo/static/js/web/install-a37318e8b3ade23ed745e1cd210d6612.js", "/adhan-home-app/_expo/static/js/web/integrations-077c9a935035712aaf4aede58936a86a.js", "/adhan-home-app/_expo/static/js/web/itinerary-2f108e131ba01e6aca137074824d842a.js", "/adhan-home-app/_expo/static/js/web/kalimas-8a2f4339ae082b34f85b4fc011b1633a.js", "/adhan-home-app/_expo/static/js/web/learn-f58790f3f9652a766d3032271410eacc.js", "/adhan-home-app/_expo/static/js/web/library-51d624af1a6ba06cd0cc96f889a2d09b.js", "/adhan-home-app/_expo/static/js/web/live-b8b6c1d2bc1d0a1b11b982ad4927b699.js", "/adhan-home-app/_expo/static/js/web/location-a9a095c22ed92127896ef5062528866e.js", "/adhan-home-app/_expo/static/js/web/me-902e7b31543675b035b258e9cab5b5ae.js", "/adhan-home-app/_expo/static/js/web/method-b3eb9b2d50f670161b284e0a217b6fb5.js", "/adhan-home-app/_expo/static/js/web/mictest-93906fc7702b3f98f556eeb7455997c2.js", "/adhan-home-app/_expo/static/js/web/mosques-9f9eee73dacd7b3f4954e5e413e902b3.js", "/adhan-home-app/_expo/static/js/web/notifications-1135c429f2ea48466dd1fa7fc517b6c7.js", "/adhan-home-app/_expo/static/js/web/organizer-1716b7099ef88a1447e222d054788e5e.js", "/adhan-home-app/_expo/static/js/web/packing-196ca885b93f97c85cc569a45d3d437b.js", "/adhan-home-app/_expo/static/js/web/placement-5086657d0fa22306e86e3982e8215151.js", "/adhan-home-app/_expo/static/js/web/places-f1cfc535ae471febcab29ff1161f7dd2.js", "/adhan-home-app/_expo/static/js/web/plan-49ed886e97da96474864b7fd36f12e87.js", "/adhan-home-app/_expo/static/js/web/plan-5ed42363d06d9e5b6d3a76c965704736.js", "/adhan-home-app/_expo/static/js/web/plans-b9b0f5a211e0726685a7b7d708731160.js", "/adhan-home-app/_expo/static/js/web/player-e643f63b3e8e286523b5617d750cb53f.js", "/adhan-home-app/_expo/static/js/web/preferences-f6efe0800ffba7fdb64932429c05a6d8.js", "/adhan-home-app/_expo/static/js/web/premium-90797ea9b248dd26bdc86fa4040a39ae.js", "/adhan-home-app/_expo/static/js/web/privacy-aecbdb4e741cc569b62f45f10bea7a6e.js", "/adhan-home-app/_expo/static/js/web/prophets-06dbfcc9e098af23e55d44bb17daa78e.js", "/adhan-home-app/_expo/static/js/web/qibla-8c85b4a81eee2c1be87813cf3a56a1e2.js", "/adhan-home-app/_expo/static/js/web/quiz-39dd06d5a403a55b81b4ea9c81146e91.js", "/adhan-home-app/_expo/static/js/web/quran-92e8cfed14f80ab3dedadbd24fde5124.js", "/adhan-home-app/_expo/static/js/web/quran-downloads-660d62e56175d6accf6989eeb2b4fb35.js", "/adhan-home-app/_expo/static/js/web/quran-history-73655f05d13a7745de22ddaa1b3fca4c.js", "/adhan-home-app/_expo/static/js/web/quran-reminders-2429794e703a960b51dadd8dee4c31b8.js", "/adhan-home-app/_expo/static/js/web/quran-search-1356c0b38bb0700020bcc7dc59576305.js", "/adhan-home-app/_expo/static/js/web/ramadan-7fb978df3a69b9ff27c38a21a16466de.js", "/adhan-home-app/_expo/static/js/web/record-e4aeb567777063b4aae7a1e7ec12ec21.js", "/adhan-home-app/_expo/static/js/web/saved-9529b05eb16553e3af2e80ac8754e2a4.js", "/adhan-home-app/_expo/static/js/web/search-035f020b6b78b746780961069261ac8c.js", "/adhan-home-app/_expo/static/js/web/seerah-91e42eddfb18744aafd2e5e592f722e3.js", "/adhan-home-app/_expo/static/js/web/selftest-22cb253fb0a3ca20118ea3430f4c897c.js", "/adhan-home-app/_expo/static/js/web/settings-449d53bcf52386aada5ff01aae974745.js", "/adhan-home-app/_expo/static/js/web/sheikhs-60fe567b04a3d2cbb4087bb68d7866c1.js", "/adhan-home-app/_expo/static/js/web/sira-4bf4d6445673fb27b30e020b0ad41270.js", "/adhan-home-app/_expo/static/js/web/sources-8abbfb2b9c02fa849ae8160cd68920bc.js", "/adhan-home-app/_expo/static/js/web/speakers-0c6de5715a463666b945bff0f40b4d53.js", "/adhan-home-app/_expo/static/js/web/tasbih-58a15ca1b1786a397620f804016c02f2.js", "/adhan-home-app/_expo/static/js/web/terms-8645fba67becf8ebca3e9fde3eda3667.js", "/adhan-home-app/_expo/static/js/web/today-2e590401a718121d98f248c4b85b053e.js", "/adhan-home-app/_expo/static/js/web/tour-3e7c5592e27427e16a83e1c79b05db64.js", "/adhan-home-app/_expo/static/js/web/travel-0e0c3444e12ea306fbe03a1467d48d8e.js", "/adhan-home-app/_expo/static/js/web/trip-41f23395c8dd525ada9060044750cba6.js", "/adhan-home-app/_expo/static/js/web/visa-a9df00771544bd4ac050f59f61976414.js", "/adhan-home-app/_expo/static/js/web/voice-59a74f737bcf8c2386bc33e410c173db.js", "/adhan-home-app/_expo/static/js/web/wallpapers-69f97bf56c857ee223a8488abb826015.js", "/adhan-home-app/_expo/static/js/web/welcome-0a459a7bc58d0447412c4840ffa11fb6.js", "/adhan-home-app/_expo/static/js/web/zakat-b95dcd465ae5417e74690f0fbf8a01ec.js"];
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
