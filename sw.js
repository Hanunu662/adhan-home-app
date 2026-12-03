// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v157';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/+not-found-bc5b2d0fc8e6a4c41a2ff7594fadd9f1.js", "/adhan-home-app/_expo/static/js/web/LeafletMap-0aee0319210bae73c26aff8e40baf368.js", "/adhan-home-app/_expo/static/js/web/[ch]-8edf27c7cefc1ab1e46aaa708e77835d.js", "/adhan-home-app/_expo/static/js/web/[ch]-f843ee92fd01a6668e564c6c9ddbc345.js", "/adhan-home-app/_expo/static/js/web/[code]-236f87770026f5f78fcfd2fc72ccdab7.js", "/adhan-home-app/_expo/static/js/web/[id]-11b8a788bf23cb9f1575bc828bf63665.js", "/adhan-home-app/_expo/static/js/web/[id]-23a345398c25554e59a1a652b0172971.js", "/adhan-home-app/_expo/static/js/web/[id]-4e107c7b57153a1a5342ab8274780134.js", "/adhan-home-app/_expo/static/js/web/[id]-5ed0cee48629f4f06cc6820d5d35480c.js", "/adhan-home-app/_expo/static/js/web/[id]-6e9375298d07cdb717f6ae5a44e13f71.js", "/adhan-home-app/_expo/static/js/web/[id]-8241910129130fbb9efe7ce9e3a4be24.js", "/adhan-home-app/_expo/static/js/web/[id]-a04b664eff5740e4dfb723708d93049d.js", "/adhan-home-app/_expo/static/js/web/[id]-a50fb1cadb6685f9ba3ad7a20f841215.js", "/adhan-home-app/_expo/static/js/web/[key]-1677b054c1c1e59dc9d63f6c5d3838e7.js", "/adhan-home-app/_expo/static/js/web/[kind]-5fcf44445afc1ad6e08fda4ff1947569.js", "/adhan-home-app/_expo/static/js/web/[lesson]-253188ae401554d38c6498e66053517a.js", "/adhan-home-app/_expo/static/js/web/[lesson]-b391230d02ba67e96a1a2cb9014e2ab4.js", "/adhan-home-app/_expo/static/js/web/[n]-68d5c036ef3c42e1dc93e39d18547f52.js", "/adhan-home-app/_expo/static/js/web/[page]-466e554ab3f3115b70145f63aa5ef095.js", "/adhan-home-app/_expo/static/js/web/[page]-513f24de2f1999245da6f2e62ae98ae3.js", "/adhan-home-app/_expo/static/js/web/[set]-d816d7a23615dda34b2ff07b247d389c.js", "/adhan-home-app/_expo/static/js/web/[surah]-1679002ba3afb2761e8406fb10bdf909.js", "/adhan-home-app/_expo/static/js/web/[surah]-3ce1222d1988a0a1c70351c35cdd7ef7.js", "/adhan-home-app/_expo/static/js/web/[surah]-448b097cb6e55bcbdd5e64663dfc5207.js", "/adhan-home-app/_expo/static/js/web/[surah]-f000a2c31a3c468d64789421881e66b4.js", "/adhan-home-app/_expo/static/js/web/__common-976dc41d3562445dedaacf007c2fae0d.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-1be6da6c208f6c73608d63a5fe87157c.js", "/adhan-home-app/_expo/static/js/web/_layout-1c0044b82c109b34794865871cd90599.js", "/adhan-home-app/_expo/static/js/web/accessibility-9c7bb3fb9a56e54a66ca25da1127f8b9.js", "/adhan-home-app/_expo/static/js/web/account-13047cda79fabb61d4c735bdbe9aa347.js", "/adhan-home-app/_expo/static/js/web/admin-30a46fdadd6e8650fb0aba8e704bb737.js", "/adhan-home-app/_expo/static/js/web/ask-1bd778c4f7a3f90e89d4bb9e259ae507.js", "/adhan-home-app/_expo/static/js/web/book-401901b6d074f0f7f57a7fdec32ceb06.js", "/adhan-home-app/_expo/static/js/web/calendar-33b1782296c707ad141adf0df03ba2f7.js", "/adhan-home-app/_expo/static/js/web/check-382217a850cf9cbafcccb7c0d0d28d2b.js", "/adhan-home-app/_expo/static/js/web/claim-c57a612aca1557ec3c0aa172d3f680fd.js", "/adhan-home-app/_expo/static/js/web/collections-8fd73fffd8196a4b38d4a8409f16046e.js", "/adhan-home-app/_expo/static/js/web/costs-af502dbb44db917bb47a6e123a1b794c.js", "/adhan-home-app/_expo/static/js/web/dates-a170705b8c90891b7221a5eac8e305b4.js", "/adhan-home-app/_expo/static/js/web/discover-fb0f94dde71f8632b0b6179e793caec9.js", "/adhan-home-app/_expo/static/js/web/duas-7d6b66037d8ff93a9e36a59e0dc7a684.js", "/adhan-home-app/_expo/static/js/web/edit-6a5d027f30d2205049c5f2a5738d8e3d.js", "/adhan-home-app/_expo/static/js/web/eleven-b8443ae56bd06bf9413478664d3236e6.js", "/adhan-home-app/_expo/static/js/web/entry-08a2eb71c2875da0a6e57d10dad235a0.js", "/adhan-home-app/_expo/static/js/web/events-22b65119139c2dc27e1948b0bf83e379.js", "/adhan-home-app/_expo/static/js/web/explore-ce2e2eb71db5ef4075fa7fb31638cf30.js", "/adhan-home-app/_expo/static/js/web/features-25376abc060168765b56ee1effcfbbb8.js", "/adhan-home-app/_expo/static/js/web/feedback-d1ce558a94caf6884c502caf98d8491c.js", "/adhan-home-app/_expo/static/js/web/full-488e9eba62ab8cdef9759dee2e572347.js", "/adhan-home-app/_expo/static/js/web/glyphs-a0c076ebb093c7b973b063a2dd1f08e6.js", "/adhan-home-app/_expo/static/js/web/hadith-bd149be22c455733107967c9c095dc7f.js", "/adhan-home-app/_expo/static/js/web/hajj-dd75f58f774178137e24dab60cfcaf03.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-4c8bc362afc1a4ff699b13962ab458ed.js", "/adhan-home-app/_expo/static/js/web/inbox-0637b93b31bd051f77da5f069adf1c5a.js", "/adhan-home-app/_expo/static/js/web/index-0bf963b3427aff871dfd1bfea1149232.js", "/adhan-home-app/_expo/static/js/web/index-15f3393842b95f34350cc97f5a3f715f.js", "/adhan-home-app/_expo/static/js/web/index-18b52ec34739db708757716b80fdf40e.js", "/adhan-home-app/_expo/static/js/web/index-41c4f32e1627d95d5249133a5ddbcedf.js", "/adhan-home-app/_expo/static/js/web/index-459060c256b051d9925f905d567ed640.js", "/adhan-home-app/_expo/static/js/web/index-5f09236d593c563602e2e53983abd50b.js", "/adhan-home-app/_expo/static/js/web/index-65f740720fc995a9ca9729740625add0.js", "/adhan-home-app/_expo/static/js/web/index-69d44b2edeeec6d7e42919669d100769.js", "/adhan-home-app/_expo/static/js/web/index-6e4c0f00243ddf8dce3d9279ace4498f.js", "/adhan-home-app/_expo/static/js/web/index-6fd6a9315d49b5add11fe76b319c628d.js", "/adhan-home-app/_expo/static/js/web/index-8027cadcc7703ffa38fbbbbf3db081f1.js", "/adhan-home-app/_expo/static/js/web/index-844f8d0cb62d45e0eb41b23d4246ff6e.js", "/adhan-home-app/_expo/static/js/web/index-b6e187fd66ebc4c943ea970b1cb68153.js", "/adhan-home-app/_expo/static/js/web/index-bfa71262b7c96dc70439870f0666244e.js", "/adhan-home-app/_expo/static/js/web/index-ca3c5445fdcf6b4444133521de6bd5fc.js", "/adhan-home-app/_expo/static/js/web/index-cbd8d335280c5d4e720074d07bb6933a.js", "/adhan-home-app/_expo/static/js/web/index-d55d2686b0d3bd35c9037d488571e36d.js", "/adhan-home-app/_expo/static/js/web/index-d8cc27fadb0a075731acdae0b455b13d.js", "/adhan-home-app/_expo/static/js/web/index-e4170a3420ef20aee2fa60b74c9d3879.js", "/adhan-home-app/_expo/static/js/web/install-fbcb1af2b47027fb704e471f830bd504.js", "/adhan-home-app/_expo/static/js/web/integrations-955b4d6f2d774abd08a8f56deee16f55.js", "/adhan-home-app/_expo/static/js/web/itinerary-977b2f7a820a48234a6dac59f7798371.js", "/adhan-home-app/_expo/static/js/web/kalimas-8cbda6b8cb1007e8d8c0d201163defe6.js", "/adhan-home-app/_expo/static/js/web/learn-04d355747ff4af641526db320878e56c.js", "/adhan-home-app/_expo/static/js/web/library-d13ddf988677ccdf64162d39761e1429.js", "/adhan-home-app/_expo/static/js/web/live-fc3e77ab9ff227ddacbff294c9eb1e13.js", "/adhan-home-app/_expo/static/js/web/location-37993d0f225971be777ab1fad4702368.js", "/adhan-home-app/_expo/static/js/web/me-199110691e9ac2d435f3a45042191ce8.js", "/adhan-home-app/_expo/static/js/web/method-435721efc0a8a4ee37ddb86850474491.js", "/adhan-home-app/_expo/static/js/web/mictest-27e2454d2c530a440caf443a2961a3ce.js", "/adhan-home-app/_expo/static/js/web/mosques-4fd5c04810ea9d7726c489dd24766ef8.js", "/adhan-home-app/_expo/static/js/web/notifications-5fc40847e02edb51cc88cd469c004e00.js", "/adhan-home-app/_expo/static/js/web/organizer-d3806308c1aa13ee31c55e5d9f312470.js", "/adhan-home-app/_expo/static/js/web/packing-ca981a9bccdaa97be505741cd38f5db3.js", "/adhan-home-app/_expo/static/js/web/placement-df58164faf1e92cd9a5fe1e94351e04e.js", "/adhan-home-app/_expo/static/js/web/placement-f723939d4190cf93ce24d0f1e6182300.js", "/adhan-home-app/_expo/static/js/web/places-96d181b25c493bbd620ab47785690338.js", "/adhan-home-app/_expo/static/js/web/plan-aa7002ef46d2b4636a0f923e5016018f.js", "/adhan-home-app/_expo/static/js/web/plan-c8f97e7228ac46bfdaf03dfd18940c6e.js", "/adhan-home-app/_expo/static/js/web/plans-f710a78aa2d343fa51468962b8961cbd.js", "/adhan-home-app/_expo/static/js/web/player-7ff2204c24f1b814d74409b558b8e895.js", "/adhan-home-app/_expo/static/js/web/practice-617b962492d438b0d0b41ec04c3dfdd8.js", "/adhan-home-app/_expo/static/js/web/preferences-577fa5386b3ca4b1fc9e2098f4d7a7bb.js", "/adhan-home-app/_expo/static/js/web/premium-6acf269724003766e3c215ea3857721d.js", "/adhan-home-app/_expo/static/js/web/privacy-d4d2fe92e8aa2391d0a71cda6d666b47.js", "/adhan-home-app/_expo/static/js/web/prophets-56e55ec49ef936988e108b6bbde28934.js", "/adhan-home-app/_expo/static/js/web/qibla-fb131d3f32b29f8870ec7b733ef5e0f8.js", "/adhan-home-app/_expo/static/js/web/quiz-ce3a1b0527ab83f4712ed6d098cdfe7e.js", "/adhan-home-app/_expo/static/js/web/quran-2204b08caa5d81b80c8f49a564e6b09c.js", "/adhan-home-app/_expo/static/js/web/quran-downloads-bd05b3a0a42245ea77e77bbf19e0c296.js", "/adhan-home-app/_expo/static/js/web/quran-history-c859ebd63fb05789035afe0193f55976.js", "/adhan-home-app/_expo/static/js/web/quran-reminders-e982906c7318b1b3e3158e19d93b9fba.js", "/adhan-home-app/_expo/static/js/web/quran-search-9d1bc7a7a0b46b5dc6912a33251535d4.js", "/adhan-home-app/_expo/static/js/web/ramadan-42d6a382b91031e01d4a32246f66ae61.js", "/adhan-home-app/_expo/static/js/web/record-bfb3d08d65f6f99887eef2be3683ea2e.js", "/adhan-home-app/_expo/static/js/web/saved-2e6d442ca5ab12831cc8ec27b4de6c19.js", "/adhan-home-app/_expo/static/js/web/search-015589e46f1cc1b05b539c48187fc221.js", "/adhan-home-app/_expo/static/js/web/seerah-ba6f8bffb18be2e2e88d0ba80409d4f0.js", "/adhan-home-app/_expo/static/js/web/selftest-bd3f8df2706dcff2d4cc286351a97541.js", "/adhan-home-app/_expo/static/js/web/settings-6bd5520a4fa71ed9b7850f3d91860232.js", "/adhan-home-app/_expo/static/js/web/sheikhs-69b253bc0b90aa4cccb28242f41bbaf0.js", "/adhan-home-app/_expo/static/js/web/sira-e555cd7b23252c08584a01da865263f7.js", "/adhan-home-app/_expo/static/js/web/sources-d43918e6c5ac9bdcab41a7acb0ed97df.js", "/adhan-home-app/_expo/static/js/web/speakers-9a6acad978b0fd03d896c3539daaf3db.js", "/adhan-home-app/_expo/static/js/web/tasbih-26bbc80d4560b56ceacf1ea34d0ecd8d.js", "/adhan-home-app/_expo/static/js/web/terms-c50258d01e5c25d239828e1e5ea9fca2.js", "/adhan-home-app/_expo/static/js/web/today-52a5612b64db4f406be0663cfbcb764a.js", "/adhan-home-app/_expo/static/js/web/tour-f81c67deb0eaff0891baba29a6502ef4.js", "/adhan-home-app/_expo/static/js/web/travel-76e7991aad9ac67a82cbaad7fe420456.js", "/adhan-home-app/_expo/static/js/web/trip-0020f9f9ecbcf01cb09057fba7dce054.js", "/adhan-home-app/_expo/static/js/web/tutor-9527f03d3a31925251c91aee28ceea5a.js", "/adhan-home-app/_expo/static/js/web/visa-5c24288664174f73f66cd9c797ee81f8.js", "/adhan-home-app/_expo/static/js/web/voice-319a991cc4aa4a8bfdbc020b222d80ea.js", "/adhan-home-app/_expo/static/js/web/wallpapers-d2e3a3bf44f07befef5d6615997757f8.js", "/adhan-home-app/_expo/static/js/web/welcome-eb2db6fd189381ee281d85fb8095a74f.js", "/adhan-home-app/_expo/static/js/web/zakat-fbabe2c3e16efea062f4a275646fe6f0.js"];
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
