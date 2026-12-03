// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v159';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/+not-found-e2962070dabf98c268461d4650302f4d.js", "/adhan-home-app/_expo/static/js/web/LeafletMap-594c959790b558ff0e291af32e91ec47.js", "/adhan-home-app/_expo/static/js/web/[ch]-4e0474a0f1648aaf9aa25a7ebecfb001.js", "/adhan-home-app/_expo/static/js/web/[ch]-96700fdd572edb1513ea4e329348137a.js", "/adhan-home-app/_expo/static/js/web/[code]-eae94477dc1a42d806296683eee35b6a.js", "/adhan-home-app/_expo/static/js/web/[id]-0fa37eb6f0b19679a40261c2c99f925f.js", "/adhan-home-app/_expo/static/js/web/[id]-22afd201670c787fc26018d120a7f2c1.js", "/adhan-home-app/_expo/static/js/web/[id]-2edf1297afe1c2ffa9bf9fce96d8b201.js", "/adhan-home-app/_expo/static/js/web/[id]-41b31d0bd6d73538b30bb5e976dbd097.js", "/adhan-home-app/_expo/static/js/web/[id]-47f096c82b726b27d25ef25e8a84e3e8.js", "/adhan-home-app/_expo/static/js/web/[id]-6172212e1eb0f681a6fefbc8029d311c.js", "/adhan-home-app/_expo/static/js/web/[id]-6392ffecdae8e6c543f755e54c04e865.js", "/adhan-home-app/_expo/static/js/web/[id]-75a45c9b1e8f7669828f60096c4f7e97.js", "/adhan-home-app/_expo/static/js/web/[id]-bcffb8751d12cb037f14e1be6023a82c.js", "/adhan-home-app/_expo/static/js/web/[key]-6f4c6b248a79e347300804791c37cb13.js", "/adhan-home-app/_expo/static/js/web/[kind]-4d79ba47e6dc853bded0915bc24a5f91.js", "/adhan-home-app/_expo/static/js/web/[lesson]-6eb791ada4e3e84d63183cf910c6f396.js", "/adhan-home-app/_expo/static/js/web/[lesson]-be69d9f5c95bd43c5ce9cdbea8d36e51.js", "/adhan-home-app/_expo/static/js/web/[n]-ef3bd984938d88b6c41c92603e7883c3.js", "/adhan-home-app/_expo/static/js/web/[page]-842a4759068412434d3635d934bc67a6.js", "/adhan-home-app/_expo/static/js/web/[page]-a2bb860029825efa9ba4c1b56898c48e.js", "/adhan-home-app/_expo/static/js/web/[set]-ecfa0f9c62c0a7292864be46329e0a28.js", "/adhan-home-app/_expo/static/js/web/[surah]-3952a299583ca2334cfd08ceb6b5ba9d.js", "/adhan-home-app/_expo/static/js/web/[surah]-50e5d34efc2f164ce6d90593a457b994.js", "/adhan-home-app/_expo/static/js/web/[surah]-544704e787d24605d08f53dd7c9553a1.js", "/adhan-home-app/_expo/static/js/web/[surah]-84860c5c2439a55a9c05dda165512e7c.js", "/adhan-home-app/_expo/static/js/web/__common-ef2133a63815d10ad02141ca2e3a381b.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-66615d854fc154da85921aa56403e300.js", "/adhan-home-app/_expo/static/js/web/_layout-a01054ea6b691db147bc40e9dcd1c203.js", "/adhan-home-app/_expo/static/js/web/accessibility-76f0a2616421966b69d12e0826ee3c98.js", "/adhan-home-app/_expo/static/js/web/account-a9d1be8b774bec12ce8ebaa239827b27.js", "/adhan-home-app/_expo/static/js/web/admin-c79a4e93f0d1947d4983cadfaf49540d.js", "/adhan-home-app/_expo/static/js/web/ask-c6812fd5383213d6a6faad78bb706546.js", "/adhan-home-app/_expo/static/js/web/book-abfadb69781a6550e5470156cbeed44a.js", "/adhan-home-app/_expo/static/js/web/calendar-8b150c8bbdb0187a86f54b1cc2fe797c.js", "/adhan-home-app/_expo/static/js/web/check-8390ee947828171fe7f932382d4d1a2c.js", "/adhan-home-app/_expo/static/js/web/claim-6a4fe639787372c5fbcee726a4c60789.js", "/adhan-home-app/_expo/static/js/web/collections-bbc7e0ee9d010a4037778f9b3b98c485.js", "/adhan-home-app/_expo/static/js/web/costs-34e8837ae5af19068f180b400d0780b5.js", "/adhan-home-app/_expo/static/js/web/dates-fe1a8e5b3d8dda911f03a5f4f0e77d90.js", "/adhan-home-app/_expo/static/js/web/discover-015aa19186f8b067dcb11b35fe653228.js", "/adhan-home-app/_expo/static/js/web/duas-069c45bf6246137b3830eba4c3ef5481.js", "/adhan-home-app/_expo/static/js/web/edit-80b8a937ea6dceee5a92ed4f34ab41da.js", "/adhan-home-app/_expo/static/js/web/eleven-74fc6d6cd919ebd8b23cae1ac8b9bbfe.js", "/adhan-home-app/_expo/static/js/web/entry-17364b074a8ed2834145d86159dc9156.js", "/adhan-home-app/_expo/static/js/web/events-3c388b0996417a1a24fbb1dcdd93432d.js", "/adhan-home-app/_expo/static/js/web/explore-e4fc3afd708593c14be7b43f5d9e0f0e.js", "/adhan-home-app/_expo/static/js/web/features-a89bd238feaded9257f7d7b0fbb7cbee.js", "/adhan-home-app/_expo/static/js/web/feedback-c5e8a9c257084f81d5a4f76a2810c878.js", "/adhan-home-app/_expo/static/js/web/full-5aa6b8057fadaff930f31c54e543a84f.js", "/adhan-home-app/_expo/static/js/web/glyphs-6fc6734d38d431c43bd8266d2a5fa87b.js", "/adhan-home-app/_expo/static/js/web/hadith-f74c712424b227d9f2f016f6677898e4.js", "/adhan-home-app/_expo/static/js/web/hajj-8ff0db274e25a5e54e1881c1093c1f73.js", "/adhan-home-app/_expo/static/js/web/hisn-fc1f4f42706245398ecd830c0c11b648.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-069be040c615ff7177545edd845428ce.js", "/adhan-home-app/_expo/static/js/web/inbox-de26113d86594bc50c1448ecc100d6bc.js", "/adhan-home-app/_expo/static/js/web/index-27523052a986bb992f7603b6a96d67f7.js", "/adhan-home-app/_expo/static/js/web/index-29d299004a6483d168460731b4b623bf.js", "/adhan-home-app/_expo/static/js/web/index-33475d9a548cb3243dc89ec696807b02.js", "/adhan-home-app/_expo/static/js/web/index-3e983d0090b442867902c099817bcd5a.js", "/adhan-home-app/_expo/static/js/web/index-478889bcb1621bcdc98d760dfea9db65.js", "/adhan-home-app/_expo/static/js/web/index-566765a4bd5568e858ee7aa4b6e957a0.js", "/adhan-home-app/_expo/static/js/web/index-71bf1b0bae197b816020110398176e54.js", "/adhan-home-app/_expo/static/js/web/index-7ed0fddc6e5ae71e9db3673feb3ead85.js", "/adhan-home-app/_expo/static/js/web/index-831c549e6d6480d6e2b8785a00306cd3.js", "/adhan-home-app/_expo/static/js/web/index-8955a4cdd9e21da6cd902707e5904931.js", "/adhan-home-app/_expo/static/js/web/index-a595696ba30280e3c8e76c5db70b9342.js", "/adhan-home-app/_expo/static/js/web/index-bac475b65a05464f08b02738b296fbc9.js", "/adhan-home-app/_expo/static/js/web/index-dab51875c748b7f5c11c1c0884ecc11d.js", "/adhan-home-app/_expo/static/js/web/index-e21b88d506315efd65514b6433656aac.js", "/adhan-home-app/_expo/static/js/web/index-e9c23dacfc740e987cea5bbbd86753a2.js", "/adhan-home-app/_expo/static/js/web/index-eae86a5bbf696237cb527f47ba01e580.js", "/adhan-home-app/_expo/static/js/web/index-eeff95c531c11dec7b8fe4b9d2c6ec3d.js", "/adhan-home-app/_expo/static/js/web/index-f17d70422bd34c92cf4fb7608c2b87f2.js", "/adhan-home-app/_expo/static/js/web/index-f66a84a45cf22cb1992a8d6c4851632d.js", "/adhan-home-app/_expo/static/js/web/index-f94b814878b6c0e40fc5cbfaebb549c6.js", "/adhan-home-app/_expo/static/js/web/install-3a0383433d4b5364fbaafb24519c5768.js", "/adhan-home-app/_expo/static/js/web/integrations-1eb48583ed0dc46de7b63ff7d5b7e436.js", "/adhan-home-app/_expo/static/js/web/itinerary-0d191b724a3301e50ad6d7518fb48479.js", "/adhan-home-app/_expo/static/js/web/kalimas-0c532dc086c42dc03737fe88a7f00cc3.js", "/adhan-home-app/_expo/static/js/web/learn-851f1c3713987d6ff414fcc6935522e2.js", "/adhan-home-app/_expo/static/js/web/library-0e1931ff5ac7c5dee1f572124a62e401.js", "/adhan-home-app/_expo/static/js/web/live-082bca05d0ec9e20794772c397ab5f57.js", "/adhan-home-app/_expo/static/js/web/location-ece4d2898f8915693d7b64b448a19018.js", "/adhan-home-app/_expo/static/js/web/me-e1924658e95744b213d23f17de47fbe8.js", "/adhan-home-app/_expo/static/js/web/method-ca8f75eae11833e93b52fe78e93c87a8.js", "/adhan-home-app/_expo/static/js/web/mictest-21254bdb4ede4b6f0819a2a569be925e.js", "/adhan-home-app/_expo/static/js/web/mosques-0a53399327378b8da7fa99dd0a353955.js", "/adhan-home-app/_expo/static/js/web/notifications-7152a6f3a618ae4166fff483b231c4a7.js", "/adhan-home-app/_expo/static/js/web/organizer-4db9d0af9d1a873dbcf03b9bb6892e82.js", "/adhan-home-app/_expo/static/js/web/packing-9a56a13976419578950c7fcf0481c140.js", "/adhan-home-app/_expo/static/js/web/placement-c9d3b6ddbddfb85f917ea8567428454a.js", "/adhan-home-app/_expo/static/js/web/placement-fc6a9a55387681bd5357e4871763b0f1.js", "/adhan-home-app/_expo/static/js/web/places-de9fb4cf5440861d353cb6169afde550.js", "/adhan-home-app/_expo/static/js/web/plan-454aa480e172ef128e75966621f0caa9.js", "/adhan-home-app/_expo/static/js/web/plan-ca34b56d5e865e1ffb68fd0712e7f299.js", "/adhan-home-app/_expo/static/js/web/plans-aa2727a05ee511c00c8ea80a33295632.js", "/adhan-home-app/_expo/static/js/web/player-8bd384edf1877f25b7a6081edd65617f.js", "/adhan-home-app/_expo/static/js/web/practice-57a9e5ef2543895ab0053a8ccda921a1.js", "/adhan-home-app/_expo/static/js/web/preferences-31602154b7c21751c00854237c4a0cec.js", "/adhan-home-app/_expo/static/js/web/premium-5a7ad76ad222469d0e650da65f8a03cb.js", "/adhan-home-app/_expo/static/js/web/privacy-a398eaedc854def78756154594f5cb50.js", "/adhan-home-app/_expo/static/js/web/prophets-fc6420a3354b209bba7f955a67c32f5b.js", "/adhan-home-app/_expo/static/js/web/qibla-3252757378673f8245a9a6240a8d41af.js", "/adhan-home-app/_expo/static/js/web/quiz-db5ca06234b21477ccef99d5a49ad703.js", "/adhan-home-app/_expo/static/js/web/quran-87c0ded66ae3635153663819dbbfb42c.js", "/adhan-home-app/_expo/static/js/web/quran-downloads-b38e0f48997f680871510b7702251cd0.js", "/adhan-home-app/_expo/static/js/web/quran-history-8a0d4fd41ee63f7257fd60ca27bfd3d5.js", "/adhan-home-app/_expo/static/js/web/quran-reminders-3cf55a56c64ee4f7266fdff1dd793f64.js", "/adhan-home-app/_expo/static/js/web/quran-search-229e9a7bc612aa67f41e944f8be7dd2d.js", "/adhan-home-app/_expo/static/js/web/ramadan-c0cc6355c44f5b295f4a4f26ebd3cf4f.js", "/adhan-home-app/_expo/static/js/web/record-cdf755bdfb70c6811c8af8e2b9537b60.js", "/adhan-home-app/_expo/static/js/web/saved-795e3d4ee0aa3d320823497d8b592484.js", "/adhan-home-app/_expo/static/js/web/search-854a60b79f3c40b9d2a575619f0f3ef3.js", "/adhan-home-app/_expo/static/js/web/seerah-827a09d4f9455f88ae43aedbcf9419b1.js", "/adhan-home-app/_expo/static/js/web/selftest-9b449096ef0cc95623f8e8be92dfb0e3.js", "/adhan-home-app/_expo/static/js/web/settings-1a733d9ae31f667bc2e93ebd6c254884.js", "/adhan-home-app/_expo/static/js/web/sheikhs-44f805e34f7ff8d21aeaaeb3dfd3b741.js", "/adhan-home-app/_expo/static/js/web/sira-58257028b55bb4f45e4724a1b5511908.js", "/adhan-home-app/_expo/static/js/web/sources-9dede54578b89a5c036c54212c13e1f1.js", "/adhan-home-app/_expo/static/js/web/speakers-3f809e9d83c19820af24aefa15377e09.js", "/adhan-home-app/_expo/static/js/web/tasbih-dd798d675441e9251329719b2e91cd09.js", "/adhan-home-app/_expo/static/js/web/terms-95f2248ed890d2fe5ab36ee9bd8bed03.js", "/adhan-home-app/_expo/static/js/web/today-ad430a97c39ba083956dc20ce01a1fd4.js", "/adhan-home-app/_expo/static/js/web/tour-d7c892f0019d87cb9e3e2eefa3e154e4.js", "/adhan-home-app/_expo/static/js/web/travel-e9742c31b8f4687ec34435d38c0167ef.js", "/adhan-home-app/_expo/static/js/web/trip-ce729bbb44016ac239d6b2171a3c745e.js", "/adhan-home-app/_expo/static/js/web/tutor-cf69470377284437afbb55401e1f8a6f.js", "/adhan-home-app/_expo/static/js/web/visa-7c68c2f536fea405d4a579d822e7141c.js", "/adhan-home-app/_expo/static/js/web/voice-858de321af73855b4e048329aaff4ad8.js", "/adhan-home-app/_expo/static/js/web/wallpapers-db6357498f236f8e1da00fbff398a4b5.js", "/adhan-home-app/_expo/static/js/web/welcome-7b12f0a5b8eb58dced5df33b7661e411.js", "/adhan-home-app/_expo/static/js/web/zakat-1efcea13e8236bab32ae04dee17c89fb.js"];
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
const AUDIO_HOSTS = ['download.quranicaudio.com', 'mirrors.quranicaudio.com', 'everyayah.com', 'verses.quran.com', 'cdn.islamic.network', 'audio.qurancdn.com', 'audio.opendua.org'];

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
