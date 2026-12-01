// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v130';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/LeafletMap-3060cf8340707334ecee53278c454565.js", "/adhan-home-app/_expo/static/js/web/[ch]-06f2f48f2028fffe4ac5cd27ed5b3dde.js", "/adhan-home-app/_expo/static/js/web/[ch]-d4b189296cd43dffbf4a9dd7ebcf6bc0.js", "/adhan-home-app/_expo/static/js/web/[id]-19d476adb9416ef24298ab3364138558.js", "/adhan-home-app/_expo/static/js/web/[id]-5527d3c3e9b693e84d5fddaca7f7b063.js", "/adhan-home-app/_expo/static/js/web/[id]-95afbb3b5645e70fea0e4dc4f3226869.js", "/adhan-home-app/_expo/static/js/web/[id]-ae9d1fb4a3f6ed3b3c6b187884b288ca.js", "/adhan-home-app/_expo/static/js/web/[id]-e170bdfe7a52027abb3fd311497db3c8.js", "/adhan-home-app/_expo/static/js/web/[id]-ecc485539211790118b3e8850ee978d3.js", "/adhan-home-app/_expo/static/js/web/[key]-93383a949fdedf2254b1f47ef3b28df1.js", "/adhan-home-app/_expo/static/js/web/[kind]-3fa7b1d212bb20b0d29e91c99a5d87c0.js", "/adhan-home-app/_expo/static/js/web/[lesson]-a457debd3799e0961777bd6a1fcd46c6.js", "/adhan-home-app/_expo/static/js/web/[n]-9a2c1d828ccf0831a516dbb63e7227df.js", "/adhan-home-app/_expo/static/js/web/[page]-f37690c99a99b5548ce61f49979d0d0b.js", "/adhan-home-app/_expo/static/js/web/[set]-4181f8cf3d63e4ca6be39b6358aceea0.js", "/adhan-home-app/_expo/static/js/web/[surah]-9766a3b64f1684d9df7cfa5d03e45e9f.js", "/adhan-home-app/_expo/static/js/web/[surah]-ad0203ef3516c20886184942ef430b58.js", "/adhan-home-app/_expo/static/js/web/[surah]-c031ec8001db855e9870562a6638adae.js", "/adhan-home-app/_expo/static/js/web/[surah]-fbf1503112e30df420622665c76ec01b.js", "/adhan-home-app/_expo/static/js/web/__common-ab4c9a1f124be02cc8472294d7741040.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-7cc9ab0a39ffa2a610a09d5e715ee81b.js", "/adhan-home-app/_expo/static/js/web/_layout-b6ea4c4c320574613e5e9c1d3e5b1350.js", "/adhan-home-app/_expo/static/js/web/accessibility-c5edff08bd31f6005f97f3cfac1cd8bf.js", "/adhan-home-app/_expo/static/js/web/account-a7baa7897426a635c0324118bfdc79fd.js", "/adhan-home-app/_expo/static/js/web/admin-7d16a3e69e00940370b5a2a982235a04.js", "/adhan-home-app/_expo/static/js/web/ask-f3a2d0f8eb738e3c9e3ee8f4662d4c32.js", "/adhan-home-app/_expo/static/js/web/book-6686ccc5b2469f11fed2c3c6a9220876.js", "/adhan-home-app/_expo/static/js/web/calendar-1bea78e7da7807fec337320f8fafd56b.js", "/adhan-home-app/_expo/static/js/web/check-79a726f2bd9e29966b8179c592fbc7d0.js", "/adhan-home-app/_expo/static/js/web/claim-a3eecf58eb8f3adf09eb4eb64026940f.js", "/adhan-home-app/_expo/static/js/web/costs-bb1a04efe0c86569aaa20c3696e5ed16.js", "/adhan-home-app/_expo/static/js/web/dates-26d92f6f1a5916b34ba6295509c634e4.js", "/adhan-home-app/_expo/static/js/web/discover-3d00627b88aded5ef2ef74580656a5f4.js", "/adhan-home-app/_expo/static/js/web/duas-4a37accc0895f1a2de003746a760dce3.js", "/adhan-home-app/_expo/static/js/web/edit-4f82346d49f00d2fe95d78e6c8baf586.js", "/adhan-home-app/_expo/static/js/web/eleven-5cdeee3f011190eabbc6d0f179744730.js", "/adhan-home-app/_expo/static/js/web/entry-158ed850447d841e7c021eca0e4f3b1b.js", "/adhan-home-app/_expo/static/js/web/events-0862af611e501990ca0ee20b1a153235.js", "/adhan-home-app/_expo/static/js/web/explore-25be3c6b4c271b2ab17e73d36f3b4515.js", "/adhan-home-app/_expo/static/js/web/features-9844607b97c4d23360eeb3524d4b8774.js", "/adhan-home-app/_expo/static/js/web/feedback-b65738d68d7925de68ed3075089d1c4b.js", "/adhan-home-app/_expo/static/js/web/full-cab9dd9d151d2d3cd60d716e60528560.js", "/adhan-home-app/_expo/static/js/web/glyphs-c36e41673ea41c93a7877a95f68fd6c4.js", "/adhan-home-app/_expo/static/js/web/hadith-a088b8cbd2b1a206ed20d42518d34039.js", "/adhan-home-app/_expo/static/js/web/hajj-bdb742416f24640b7523b39165c6645f.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-9f1c62a9c2480fc4a30f929c9d9f22ba.js", "/adhan-home-app/_expo/static/js/web/inbox-a9ba8b8c6a45dc71d862532cd43024f6.js", "/adhan-home-app/_expo/static/js/web/index-1720fa6dce965db3f1e2c0362e6d9c29.js", "/adhan-home-app/_expo/static/js/web/index-18509b45fa4fcb641df367871c91f35a.js", "/adhan-home-app/_expo/static/js/web/index-25a7ea06205cfa384e15b659865e295d.js", "/adhan-home-app/_expo/static/js/web/index-2fb48293e5e7edea7f8e47e5276bceb1.js", "/adhan-home-app/_expo/static/js/web/index-3f33fcb9101bf4ea730f4bfd736dc5c1.js", "/adhan-home-app/_expo/static/js/web/index-40fbd937cc3c0fa2e49b59544529d44d.js", "/adhan-home-app/_expo/static/js/web/index-513cf94984f2033b310bd21e5aad8daf.js", "/adhan-home-app/_expo/static/js/web/index-60165f38fb65daa8b456f0ffd5408634.js", "/adhan-home-app/_expo/static/js/web/index-718559bac9675e2c0e966f7e83c20fc8.js", "/adhan-home-app/_expo/static/js/web/index-8e371f0500ef76b9cefb3908b51784f7.js", "/adhan-home-app/_expo/static/js/web/index-92a90c7c83cd9e25d16e6354ea723911.js", "/adhan-home-app/_expo/static/js/web/index-92fafdf8ba5afd1f39f78cb61f0914df.js", "/adhan-home-app/_expo/static/js/web/index-b37a0aece90acc573bc5f8f63e1280fc.js", "/adhan-home-app/_expo/static/js/web/index-be06ab44b3a8a7a0d6a76bbd9fb18a99.js", "/adhan-home-app/_expo/static/js/web/index-c2a4b4a98a77ebb6f0076042a3836737.js", "/adhan-home-app/_expo/static/js/web/index-e7043a0d190a9a3f48e1e510cb800e6a.js", "/adhan-home-app/_expo/static/js/web/install-5d42a2971ac6ab3919fe9ec164f3fcad.js", "/adhan-home-app/_expo/static/js/web/itinerary-1a895395be7935b9322ee7d9018ed45f.js", "/adhan-home-app/_expo/static/js/web/kalimas-96a15f170365fbb4e63ba73db3eb585c.js", "/adhan-home-app/_expo/static/js/web/learn-3cbca4807413a10f8a11ce89bbf0852a.js", "/adhan-home-app/_expo/static/js/web/library-f7a9b4973f160e135bdd97be122cda97.js", "/adhan-home-app/_expo/static/js/web/live-28ec8c00c1a5699d078ef76b6e9e5e5e.js", "/adhan-home-app/_expo/static/js/web/location-871df5724443066fe844987cd422b949.js", "/adhan-home-app/_expo/static/js/web/me-a4946be808bdc2e1b1f40afba3079717.js", "/adhan-home-app/_expo/static/js/web/method-89df588a6c88348c0076c30b3a9fbf27.js", "/adhan-home-app/_expo/static/js/web/mictest-8adad18f60454b83be4a0b365ee9a49a.js", "/adhan-home-app/_expo/static/js/web/mosques-aa4674bfd29072f18f073c1e931417f5.js", "/adhan-home-app/_expo/static/js/web/notifications-4fe46efc0cd1121ced7cff90724bcbb3.js", "/adhan-home-app/_expo/static/js/web/organizer-ba29a31443fd8f727fc5fbccc02a0a1d.js", "/adhan-home-app/_expo/static/js/web/packing-e2f256fad1d51bbdb42d9ed46cdaed12.js", "/adhan-home-app/_expo/static/js/web/places-3cbe4a1b00e87c3c14f76b80b564797c.js", "/adhan-home-app/_expo/static/js/web/plan-a892bb5de491750e568c35ff8c1933ce.js", "/adhan-home-app/_expo/static/js/web/plan-c73dfebe3b3c92f83cf135bf600f04ac.js", "/adhan-home-app/_expo/static/js/web/plans-0df2ca4e275ce406fc19ebbda8083bbf.js", "/adhan-home-app/_expo/static/js/web/preferences-23ba38bfeceea10320e268bb4bf5c211.js", "/adhan-home-app/_expo/static/js/web/premium-93e7080426196ba84f7f900715829607.js", "/adhan-home-app/_expo/static/js/web/privacy-bc5fa96d184a6954fa2d9ee3e35c574e.js", "/adhan-home-app/_expo/static/js/web/prophets-03cef51102161b638ab633fdb209bdd5.js", "/adhan-home-app/_expo/static/js/web/qibla-d6501330558f25e21f482c952a84a14b.js", "/adhan-home-app/_expo/static/js/web/quiz-06a0fc1e2ae10a62b1245ac9041e85d9.js", "/adhan-home-app/_expo/static/js/web/quran-183288f492827e54c5c96392df11a75f.js", "/adhan-home-app/_expo/static/js/web/quran-search-f93d405f1b956b1e61b2d383030bdbca.js", "/adhan-home-app/_expo/static/js/web/ramadan-e221b56dc01b0225ac94294a025959e3.js", "/adhan-home-app/_expo/static/js/web/record-f7433411783f61e06af7ffa8c956ea76.js", "/adhan-home-app/_expo/static/js/web/saved-2b3283bee6ebb29f3f685a9575bb8c11.js", "/adhan-home-app/_expo/static/js/web/search-1819126c0231753275f3250f59955257.js", "/adhan-home-app/_expo/static/js/web/seerah-87c2c3664a04fccd1689b1fc4e1dd717.js", "/adhan-home-app/_expo/static/js/web/selftest-cb9d5ad9b56e3cbda56a5232c25533ee.js", "/adhan-home-app/_expo/static/js/web/settings-1ff9edec061cbe168c673df95d7bf173.js", "/adhan-home-app/_expo/static/js/web/sheikhs-9d2630a1e51d444b71ac398262dc2fb1.js", "/adhan-home-app/_expo/static/js/web/sira-7cfe61d2861d0b279deb132ec2f165f9.js", "/adhan-home-app/_expo/static/js/web/sources-0e599b82d8cb8351a28d16c7f83108f3.js", "/adhan-home-app/_expo/static/js/web/speakers-813a02d3bbae2c90ef298967ebbbaad5.js", "/adhan-home-app/_expo/static/js/web/terms-386e87a2cb2abddbbfd6bc4c71429565.js", "/adhan-home-app/_expo/static/js/web/today-00eee3fae12d216d16be994dffa99dc5.js", "/adhan-home-app/_expo/static/js/web/tour-003dbe2973c11d06e47fd83953f98bc3.js", "/adhan-home-app/_expo/static/js/web/travel-78c1f7f2e9edba30d625a65fb6491ebf.js", "/adhan-home-app/_expo/static/js/web/trip-82d4fe40b4daaee1229ca4e6cde06dca.js", "/adhan-home-app/_expo/static/js/web/visa-5890118d1ad2ba57b66545d8d8570a43.js", "/adhan-home-app/_expo/static/js/web/voice-29052c6bbdae7e5421656eee506141d8.js", "/adhan-home-app/_expo/static/js/web/wallpapers-86d2f8036f905c49428989464588d209.js", "/adhan-home-app/_expo/static/js/web/welcome-5214bb2ef3a2ebb449f9bf189ecf0794.js", "/adhan-home-app/_expo/static/js/web/zakat-0130c35b0bc18b224419866af80c0fdf.js"];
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
