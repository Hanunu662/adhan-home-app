// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v131';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/LeafletMap-f2f0f3a90857c2dbac07356c7a218e6a.js", "/adhan-home-app/_expo/static/js/web/[ch]-acaf38c2ffb5c6b82445e8821d403c7e.js", "/adhan-home-app/_expo/static/js/web/[ch]-b45879b73f5660ccd4daadb704c9d81c.js", "/adhan-home-app/_expo/static/js/web/[id]-0e04678c36aff5ef26293442b601aa47.js", "/adhan-home-app/_expo/static/js/web/[id]-60646efe76e4513117bc125fafea0860.js", "/adhan-home-app/_expo/static/js/web/[id]-bdb45e093f1a97371d3a6ae6361ed02e.js", "/adhan-home-app/_expo/static/js/web/[id]-c90a7a221cecee39f64d20eda05f7e85.js", "/adhan-home-app/_expo/static/js/web/[id]-da945b6a3a473097025127098a0df6b6.js", "/adhan-home-app/_expo/static/js/web/[key]-ff7d04a9cd4f8ed65d4425429955c502.js", "/adhan-home-app/_expo/static/js/web/[kind]-2669b3d84a1b487ab1b68952d55d566a.js", "/adhan-home-app/_expo/static/js/web/[lesson]-48b2cd9c456bc34b1f30330fa2b4394a.js", "/adhan-home-app/_expo/static/js/web/[lesson]-81ab899647fea94811395551c6a82b33.js", "/adhan-home-app/_expo/static/js/web/[n]-6a6204583caaa363a69e77b4ef4e5b2b.js", "/adhan-home-app/_expo/static/js/web/[page]-94b0c18dfb7ff8faee65c5e93bf327fd.js", "/adhan-home-app/_expo/static/js/web/[set]-ca4320daee7a84781e80ce3c12f2e2f6.js", "/adhan-home-app/_expo/static/js/web/[surah]-2f2ffb45632554e370cb605426a235ad.js", "/adhan-home-app/_expo/static/js/web/[surah]-813be20207ff7193e8ecd0fddb73af28.js", "/adhan-home-app/_expo/static/js/web/[surah]-8d25b9dbab126309e1355db550b18329.js", "/adhan-home-app/_expo/static/js/web/[surah]-d25044797a9e8572bf301b412a612fca.js", "/adhan-home-app/_expo/static/js/web/__common-2591ea7ea9ed17778c954628407f47cd.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-ac7272c2bd8675cb60856705029b2df7.js", "/adhan-home-app/_expo/static/js/web/_layout-cd1a4130bf720ba7daf6b5acab3f840b.js", "/adhan-home-app/_expo/static/js/web/accessibility-28c7ca48ea81b5fbfc7f7266b6abb9de.js", "/adhan-home-app/_expo/static/js/web/account-29300819a9d8c7030fc883cd5006fd08.js", "/adhan-home-app/_expo/static/js/web/admin-b3244b649a5791223365fddf3f0be5ea.js", "/adhan-home-app/_expo/static/js/web/ask-9e28529667c8d3890a484e42f25eb2b2.js", "/adhan-home-app/_expo/static/js/web/book-155371ace621cfd458c145f7a39a61de.js", "/adhan-home-app/_expo/static/js/web/calendar-25d0544e8be0693fbf973d50a9a08623.js", "/adhan-home-app/_expo/static/js/web/check-1187bd2c66a7b4d09d5546ffe46d4cc8.js", "/adhan-home-app/_expo/static/js/web/claim-e006bc0d7345833b4befdfe4320638ed.js", "/adhan-home-app/_expo/static/js/web/costs-ec8a9076529d7b1fd5299619ecad7888.js", "/adhan-home-app/_expo/static/js/web/dates-7349e58c4a8cea81e8082cd1deacd39b.js", "/adhan-home-app/_expo/static/js/web/discover-cb41d008f5b545c7f54d8f609497c22a.js", "/adhan-home-app/_expo/static/js/web/duas-75670ba0ad6d778d2449f3a204921cdb.js", "/adhan-home-app/_expo/static/js/web/edit-2ef7d7c716be2b1cba8b6669d0f06434.js", "/adhan-home-app/_expo/static/js/web/eleven-719af32b2bf4d682a6302c866dc0292c.js", "/adhan-home-app/_expo/static/js/web/entry-c07de3acda045b853625cd12a12249f5.js", "/adhan-home-app/_expo/static/js/web/events-bd8856cafcab09b672fe67d384482cc7.js", "/adhan-home-app/_expo/static/js/web/explore-775392140ed656a058df2c0d838d7af0.js", "/adhan-home-app/_expo/static/js/web/features-5ce4b309030e97688834b17f737c117f.js", "/adhan-home-app/_expo/static/js/web/feedback-441a501cc6d19689c0ff61dfb9b4178a.js", "/adhan-home-app/_expo/static/js/web/full-09e384396306a9cd1c1c57891c893727.js", "/adhan-home-app/_expo/static/js/web/glyphs-b2d14a7377139969a2f8d55f02db5d85.js", "/adhan-home-app/_expo/static/js/web/hadith-21c19b9ca81af6f40506232a876dfac5.js", "/adhan-home-app/_expo/static/js/web/hajj-9bfdac85f8ac6f60e978ff33a34050ec.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-514fd108dce45ba6c5241336038897fa.js", "/adhan-home-app/_expo/static/js/web/inbox-163e06f805b3fdb4a4b93a978868eb74.js", "/adhan-home-app/_expo/static/js/web/index-002c0e7ac1ee6b8751ee40c1356151b3.js", "/adhan-home-app/_expo/static/js/web/index-02fdacabe47b0f01124689403f3789f0.js", "/adhan-home-app/_expo/static/js/web/index-06d51fef9a7d8318a7b23c45996fb572.js", "/adhan-home-app/_expo/static/js/web/index-0dbd5d62dcdc024e9d661143c37c4bda.js", "/adhan-home-app/_expo/static/js/web/index-1764f31a15e6602c4463c0a270f22c7e.js", "/adhan-home-app/_expo/static/js/web/index-2cc49c0ae9b4ed9dbe2836e9ce5bb9de.js", "/adhan-home-app/_expo/static/js/web/index-3008647e811344231a990d44e8815f7e.js", "/adhan-home-app/_expo/static/js/web/index-3aa5ed19d68bddc0c2a73bffb9d5420c.js", "/adhan-home-app/_expo/static/js/web/index-7abc031ba23b233f14ca2d0c525cd5e6.js", "/adhan-home-app/_expo/static/js/web/index-820a149bad5cbeb736d567cbcf5c570d.js", "/adhan-home-app/_expo/static/js/web/index-822b2a785d1120e4137c293b0b5ce7ab.js", "/adhan-home-app/_expo/static/js/web/index-8fc3f0a9aaebf1c050b973e874b27233.js", "/adhan-home-app/_expo/static/js/web/index-9ed13fdf1489f34d1bb9344b2e2deb86.js", "/adhan-home-app/_expo/static/js/web/index-c305acf2d23c3d893a38c47fe6d660b2.js", "/adhan-home-app/_expo/static/js/web/index-d70a01dffdd6b963955e5faf1fad6726.js", "/adhan-home-app/_expo/static/js/web/index-e15bada0644452b752adb12c6a02b5cd.js", "/adhan-home-app/_expo/static/js/web/index-ebd2aa2b6de9fc650db92e7892b3d788.js", "/adhan-home-app/_expo/static/js/web/install-90ef6545a143e0147e409d401cc8740f.js", "/adhan-home-app/_expo/static/js/web/itinerary-6f885d67773e4b147938bdda3943e460.js", "/adhan-home-app/_expo/static/js/web/kalimas-3d891bece21300a26c35044cf5542060.js", "/adhan-home-app/_expo/static/js/web/learn-7c4b4bdf3577189ff00ca409e3655e7f.js", "/adhan-home-app/_expo/static/js/web/library-0684df34c7ef11512c7f2ed5f1005324.js", "/adhan-home-app/_expo/static/js/web/live-5ae78f35e58460502ff1800956485aae.js", "/adhan-home-app/_expo/static/js/web/location-43bd8f093042366b8eeb2623296a06ec.js", "/adhan-home-app/_expo/static/js/web/me-f8eefa17725c1f289036cf5ca5c5b3a4.js", "/adhan-home-app/_expo/static/js/web/method-0e23256dcf852a5ba2e50b02b88aca6f.js", "/adhan-home-app/_expo/static/js/web/mictest-d2a89213ec7e020b744360327332d018.js", "/adhan-home-app/_expo/static/js/web/mosques-daf4232daa1f6527bb2d24ff3b59b287.js", "/adhan-home-app/_expo/static/js/web/notifications-d08292243285a0c6b38b6545602a63f8.js", "/adhan-home-app/_expo/static/js/web/organizer-3f25c0446022afe001c2fe3332650382.js", "/adhan-home-app/_expo/static/js/web/packing-10673fdf91d4533ffe9386aa32f655fb.js", "/adhan-home-app/_expo/static/js/web/placement-f5bc5c0fce57c514e53efd2d3b2df3a4.js", "/adhan-home-app/_expo/static/js/web/places-2efb0499e1290311e5ab8d88ae098364.js", "/adhan-home-app/_expo/static/js/web/plan-4347b94a200dce4e678173ac438a146d.js", "/adhan-home-app/_expo/static/js/web/plan-9f9a2f88c172b2a1c1c12bb87fa8ba3a.js", "/adhan-home-app/_expo/static/js/web/plans-1a8b6373cd80f3f36cb74283f79908d0.js", "/adhan-home-app/_expo/static/js/web/preferences-4c1b18cb814e431966f84439e870c00f.js", "/adhan-home-app/_expo/static/js/web/premium-fca4dbdc94368aa355b55b45e176e1cb.js", "/adhan-home-app/_expo/static/js/web/privacy-3c70ede404404f5051bda8c84f95f472.js", "/adhan-home-app/_expo/static/js/web/prophets-1bf74b4c66b78e45f2595fcfe534a57d.js", "/adhan-home-app/_expo/static/js/web/qibla-e7483c5aa31c03f8a55b88261e16c56b.js", "/adhan-home-app/_expo/static/js/web/quiz-3daeff38a61a917013cc438dc65145c4.js", "/adhan-home-app/_expo/static/js/web/quran-b4ffef348d1926e4f162163c72ebf779.js", "/adhan-home-app/_expo/static/js/web/quran-search-557c1849ed66f72ecccb67e40d760213.js", "/adhan-home-app/_expo/static/js/web/ramadan-a5cfd6b9cf5974de85e7543447e09863.js", "/adhan-home-app/_expo/static/js/web/record-32d07a2fba9db87054fa39abb646b808.js", "/adhan-home-app/_expo/static/js/web/saved-b57b688f551cf71ead47c21f8bb16055.js", "/adhan-home-app/_expo/static/js/web/search-09bca77312485440b56cfbef052236f8.js", "/adhan-home-app/_expo/static/js/web/seerah-7fca0fcd803d9cc2da95a23d56b8e292.js", "/adhan-home-app/_expo/static/js/web/selftest-575d6b66e4f84e41f68f20c67f565254.js", "/adhan-home-app/_expo/static/js/web/settings-daf5f218fccc32b1dd45f42b377d93e4.js", "/adhan-home-app/_expo/static/js/web/sheikhs-65c5f652c085d7a6a2f86d97057dba71.js", "/adhan-home-app/_expo/static/js/web/sira-031b915f93f62930ad9ffd061a96e505.js", "/adhan-home-app/_expo/static/js/web/sources-ee9d8cd1bb5fbec75e3acd3f84d73c6f.js", "/adhan-home-app/_expo/static/js/web/speakers-932e7f4503a6b376100e4150179f3b65.js", "/adhan-home-app/_expo/static/js/web/terms-d7582fd6bce2e31df91675ca907f88fb.js", "/adhan-home-app/_expo/static/js/web/today-b208166ed07f65d2528476dcb00d11fd.js", "/adhan-home-app/_expo/static/js/web/tour-9376c6206573708cd32d2de3a7bdb746.js", "/adhan-home-app/_expo/static/js/web/travel-35c3870b59498ee79b1a146e387be3b1.js", "/adhan-home-app/_expo/static/js/web/trip-3662a32933c38e6ae6bc3fc3d7555e33.js", "/adhan-home-app/_expo/static/js/web/visa-b9f0246659332f37d7f13b521ef29ac9.js", "/adhan-home-app/_expo/static/js/web/voice-78115f1353eb19037088ba87f34fc032.js", "/adhan-home-app/_expo/static/js/web/wallpapers-fd04f27d36820c0157d89cbab3d99b97.js", "/adhan-home-app/_expo/static/js/web/welcome-94e783fa40239fe02290599bce584323.js", "/adhan-home-app/_expo/static/js/web/zakat-6e9831c879b8b8689a3baa4ac2cc1562.js"];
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
