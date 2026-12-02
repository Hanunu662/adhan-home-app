// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v134';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/LeafletMap-c05a4608cc27ce93b5ff155d48eb5458.js", "/adhan-home-app/_expo/static/js/web/[ch]-5170912041885cc5547c4767f33328eb.js", "/adhan-home-app/_expo/static/js/web/[ch]-5c71937eac888a630d5653d0d830f6a7.js", "/adhan-home-app/_expo/static/js/web/[id]-0db86b9e1766b47acfb4eae7896f6434.js", "/adhan-home-app/_expo/static/js/web/[id]-4e48760d8ac2d99f92e9dd1bb9f1e609.js", "/adhan-home-app/_expo/static/js/web/[id]-6974d048f26b9ad3dc147b9c3b781caa.js", "/adhan-home-app/_expo/static/js/web/[id]-b1d1ef5bfe7b6bf4baa0e38092b9803f.js", "/adhan-home-app/_expo/static/js/web/[id]-e13b5cdd51db05a54b3ae77b4eaa642d.js", "/adhan-home-app/_expo/static/js/web/[key]-3ef2c2b39cfa7a2fd7e3d54195da1254.js", "/adhan-home-app/_expo/static/js/web/[kind]-b22fe6bb8782aa5bc2061e00178ee516.js", "/adhan-home-app/_expo/static/js/web/[lesson]-0c7cbdac480d49e14acf738431ce778c.js", "/adhan-home-app/_expo/static/js/web/[lesson]-db0c9f8926585d526a8fb6c1990dd0ae.js", "/adhan-home-app/_expo/static/js/web/[n]-9b9b6deff5cd253113859b13b6f37ef7.js", "/adhan-home-app/_expo/static/js/web/[page]-582be4fe110695d5dda6ca52c6c2d3e0.js", "/adhan-home-app/_expo/static/js/web/[set]-9e6a4f99d4dc5139998119c3b91f2a04.js", "/adhan-home-app/_expo/static/js/web/[surah]-385ff47136b65975ba1453e43cfc8bb6.js", "/adhan-home-app/_expo/static/js/web/[surah]-3d6c2b2cf428cd25d54ba7b6fa3278ee.js", "/adhan-home-app/_expo/static/js/web/[surah]-57c4a2a4b6f49405f710d1c2cd9dfce9.js", "/adhan-home-app/_expo/static/js/web/[surah]-b8a8b3e4f978b43202262d967767a899.js", "/adhan-home-app/_expo/static/js/web/__common-5a2dcd56354db1ed40822f34eef04a3f.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-b7aa022d611836c19ad841740d5237ea.js", "/adhan-home-app/_expo/static/js/web/_layout-cd1a4130bf720ba7daf6b5acab3f840b.js", "/adhan-home-app/_expo/static/js/web/accessibility-a8b562402fcc2b9a25d69eacab9738b9.js", "/adhan-home-app/_expo/static/js/web/account-1d231e017beb8f1f4cd37f14d118f981.js", "/adhan-home-app/_expo/static/js/web/admin-d4a5ef81e155c98a08412a91347596ad.js", "/adhan-home-app/_expo/static/js/web/ask-a081b77130adc38335529e68e360481c.js", "/adhan-home-app/_expo/static/js/web/book-155371ace621cfd458c145f7a39a61de.js", "/adhan-home-app/_expo/static/js/web/calendar-c25c0a4f9a0f62ebf1ff84a64e94ff7a.js", "/adhan-home-app/_expo/static/js/web/check-f4479d578ba3435baa475ebaed493507.js", "/adhan-home-app/_expo/static/js/web/claim-a319ec539c264a95607d7218fdef9017.js", "/adhan-home-app/_expo/static/js/web/costs-ce580966e7282f0749459a1607b0de78.js", "/adhan-home-app/_expo/static/js/web/dates-7349e58c4a8cea81e8082cd1deacd39b.js", "/adhan-home-app/_expo/static/js/web/discover-cb41d008f5b545c7f54d8f609497c22a.js", "/adhan-home-app/_expo/static/js/web/duas-6c17c098652d8f883685274053e8cae7.js", "/adhan-home-app/_expo/static/js/web/edit-050ea0e7006359c3e4ad754707c0eaec.js", "/adhan-home-app/_expo/static/js/web/eleven-1a5a96c68936aa7a6dcab644e24903db.js", "/adhan-home-app/_expo/static/js/web/entry-b49e09e93bd4be7e2f328524d3fdbb68.js", "/adhan-home-app/_expo/static/js/web/events-700d98dcac23da8184c099dff179c66a.js", "/adhan-home-app/_expo/static/js/web/explore-775392140ed656a058df2c0d838d7af0.js", "/adhan-home-app/_expo/static/js/web/features-b00706f5f19b9e67c878c85af109da9c.js", "/adhan-home-app/_expo/static/js/web/feedback-6fe83d33bf7c64816e01928f6c8ca94c.js", "/adhan-home-app/_expo/static/js/web/full-7392408bd67a1d77c0c5a73e759cc83e.js", "/adhan-home-app/_expo/static/js/web/glyphs-fe77f20a01abc177fa20eaad5d4308a5.js", "/adhan-home-app/_expo/static/js/web/hadith-0bcfbd2435a85912ede0923ba259cf39.js", "/adhan-home-app/_expo/static/js/web/hajj-c7db3942a1d2652366aa0d9333a7d7ca.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-43823d5ab5a901214ac816eb93dbf7de.js", "/adhan-home-app/_expo/static/js/web/inbox-163e06f805b3fdb4a4b93a978868eb74.js", "/adhan-home-app/_expo/static/js/web/index-02203e861cff664b149d7352b6414908.js", "/adhan-home-app/_expo/static/js/web/index-034eb23e553d3301764f7d21383443c8.js", "/adhan-home-app/_expo/static/js/web/index-1659974cafe771fa825961e09f8c5ab5.js", "/adhan-home-app/_expo/static/js/web/index-1cd38a46cd32ac9029e79b0df04f10d1.js", "/adhan-home-app/_expo/static/js/web/index-1f1e467303580abe08492523d3ed97d4.js", "/adhan-home-app/_expo/static/js/web/index-28cc3fe089bfc738cfdaa290d6f6725c.js", "/adhan-home-app/_expo/static/js/web/index-3812f540f2f809ad85ebd50d1e2356f0.js", "/adhan-home-app/_expo/static/js/web/index-5db77f3a92a06160b727f0eaea0a61cc.js", "/adhan-home-app/_expo/static/js/web/index-88f0da262394cc808f5d54ce611fb015.js", "/adhan-home-app/_expo/static/js/web/index-9ed13fdf1489f34d1bb9344b2e2deb86.js", "/adhan-home-app/_expo/static/js/web/index-ab066930a8fadbc381f2657bdc2cd63d.js", "/adhan-home-app/_expo/static/js/web/index-b1c41ca0017760da8dfb15f7c00ad456.js", "/adhan-home-app/_expo/static/js/web/index-c8e5bb79ff006cd03866fecb3c52c244.js", "/adhan-home-app/_expo/static/js/web/index-cd019b0b3e9f6e8d6ba8658a10b677f4.js", "/adhan-home-app/_expo/static/js/web/index-d3dc725789ae141883a5b7e093103ff9.js", "/adhan-home-app/_expo/static/js/web/index-db41e238c48173250e4655bed37e44e1.js", "/adhan-home-app/_expo/static/js/web/index-fa214a09a497f4f54061eb5fb1eb2083.js", "/adhan-home-app/_expo/static/js/web/install-3099d886fb30378a64764f8c71629a13.js", "/adhan-home-app/_expo/static/js/web/itinerary-1be45632fce6b569a8c4a7dffc19c1b9.js", "/adhan-home-app/_expo/static/js/web/kalimas-4a480d83cdbdb33d261e78f1fd2be3f1.js", "/adhan-home-app/_expo/static/js/web/learn-26edc70bbc1d30f7fcf049d102e59f3c.js", "/adhan-home-app/_expo/static/js/web/library-c14512a293470502833dd2bf39e02bb8.js", "/adhan-home-app/_expo/static/js/web/live-17abe1a500232e41b232ebdd95df2305.js", "/adhan-home-app/_expo/static/js/web/location-8d7120237008bbe43bd1d01962a4fc2a.js", "/adhan-home-app/_expo/static/js/web/me-4f3710cebff463bf7211a5a4952ef9e3.js", "/adhan-home-app/_expo/static/js/web/method-0e23256dcf852a5ba2e50b02b88aca6f.js", "/adhan-home-app/_expo/static/js/web/mictest-5faa42afaab1d5a41ae86e3e7b66713e.js", "/adhan-home-app/_expo/static/js/web/mosques-fe2c80ebbdafe313b50f60736d6c2762.js", "/adhan-home-app/_expo/static/js/web/notifications-cac9b5128018cfd963fe363dfe5beaf7.js", "/adhan-home-app/_expo/static/js/web/organizer-c90282b3153b6deb989e470bf835eb9a.js", "/adhan-home-app/_expo/static/js/web/packing-ab29f2d72ddfc473476a6c6531692036.js", "/adhan-home-app/_expo/static/js/web/placement-f60769c7dd18e3728dcd49f07aceae46.js", "/adhan-home-app/_expo/static/js/web/places-e411f895669282d9806a7bfea7764094.js", "/adhan-home-app/_expo/static/js/web/plan-bdf7fa4449f836d666b3483db46ac695.js", "/adhan-home-app/_expo/static/js/web/plan-d2b243b9581a764815a05766ff29d459.js", "/adhan-home-app/_expo/static/js/web/plans-f8c05d5a143722d5c1614072a18e3faf.js", "/adhan-home-app/_expo/static/js/web/preferences-c1d667a07ee18dd2a906e261d5a9377d.js", "/adhan-home-app/_expo/static/js/web/premium-611e14f9ad313e890150a03b4ebb4705.js", "/adhan-home-app/_expo/static/js/web/privacy-3c70ede404404f5051bda8c84f95f472.js", "/adhan-home-app/_expo/static/js/web/prophets-172d88f3164d1021e738568201882de3.js", "/adhan-home-app/_expo/static/js/web/qibla-3030fb200f371c2320e763afa2383c1f.js", "/adhan-home-app/_expo/static/js/web/quiz-6a927e90584486ad57414cb6bd46b96e.js", "/adhan-home-app/_expo/static/js/web/quran-017711bf09436f0629325a36998e904b.js", "/adhan-home-app/_expo/static/js/web/quran-search-98f3241c2a1b88812b17921c880588f5.js", "/adhan-home-app/_expo/static/js/web/ramadan-876936310d281c43e0cba9246700f0da.js", "/adhan-home-app/_expo/static/js/web/record-1450848538ee4ec88493b5968272b289.js", "/adhan-home-app/_expo/static/js/web/saved-f8135ff7424b48c6eaeb876d460225b8.js", "/adhan-home-app/_expo/static/js/web/search-819837703220f96fd152dcf692946abe.js", "/adhan-home-app/_expo/static/js/web/seerah-e5e739c589ee659152997601fedf8055.js", "/adhan-home-app/_expo/static/js/web/selftest-0b42e5fe15c1e4a428ff32487c34789c.js", "/adhan-home-app/_expo/static/js/web/settings-6a0a6aa02658d3980a7642f6d00840b2.js", "/adhan-home-app/_expo/static/js/web/sheikhs-6d210a92864f11724df53378d4fcd56b.js", "/adhan-home-app/_expo/static/js/web/sira-8eba26702df13486802f44b966ec233a.js", "/adhan-home-app/_expo/static/js/web/sources-41392b43bdb1c8a535914a00150d4674.js", "/adhan-home-app/_expo/static/js/web/speakers-baa91c0af09340a7f38527e2345cafc2.js", "/adhan-home-app/_expo/static/js/web/terms-d7582fd6bce2e31df91675ca907f88fb.js", "/adhan-home-app/_expo/static/js/web/today-b208166ed07f65d2528476dcb00d11fd.js", "/adhan-home-app/_expo/static/js/web/tour-63c6588b23d84a81c6302df06049cf63.js", "/adhan-home-app/_expo/static/js/web/travel-e9159ba3b5e19a9cead608e09b96c4d2.js", "/adhan-home-app/_expo/static/js/web/trip-5cd47c0dfaecfcbe4057bddf415f139e.js", "/adhan-home-app/_expo/static/js/web/visa-50dd2e95e97448e1171a59e84add706a.js", "/adhan-home-app/_expo/static/js/web/voice-2c54ee200d1983d4aca0f0843bf2b1f1.js", "/adhan-home-app/_expo/static/js/web/wallpapers-f0ec9c02a4e19ecae919ba8a38ce02b8.js", "/adhan-home-app/_expo/static/js/web/welcome-3896e27b240bffb6a61de751d891d745.js", "/adhan-home-app/_expo/static/js/web/zakat-6e9831c879b8b8689a3baa4ac2cc1562.js"];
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
