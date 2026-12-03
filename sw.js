// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v164';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/+not-found-a3cac16bc84efc13a16a1df24346f60d.js", "/adhan-home-app/_expo/static/js/web/LeafletMap-a971cf00d054de48015036b311c254a2.js", "/adhan-home-app/_expo/static/js/web/[ch]-2a432d874175552167974e0924bd02f6.js", "/adhan-home-app/_expo/static/js/web/[ch]-6cad029c9a32a4dc089e96c1cc1c303d.js", "/adhan-home-app/_expo/static/js/web/[code]-f4ade30b4a57bafc99c52a0132a52802.js", "/adhan-home-app/_expo/static/js/web/[id]-0ced3edead0606fac363acddb134ec8c.js", "/adhan-home-app/_expo/static/js/web/[id]-3bc0005f98a4de9c43dcf2ccc2700f78.js", "/adhan-home-app/_expo/static/js/web/[id]-7f5d82879f9d790c03f8ea25b622d733.js", "/adhan-home-app/_expo/static/js/web/[id]-8e5221a48bb0be00c83c117b0ae1bd92.js", "/adhan-home-app/_expo/static/js/web/[id]-a231741bfd7f66e29567a36228e9758b.js", "/adhan-home-app/_expo/static/js/web/[id]-acd6d0284ca7332dd9614389cdf40321.js", "/adhan-home-app/_expo/static/js/web/[id]-e7f2ef12f1b6d9b1b80a7a0a33605b74.js", "/adhan-home-app/_expo/static/js/web/[id]-f3427d0e156d1c7641f7cb9ce805ad24.js", "/adhan-home-app/_expo/static/js/web/[id]-f4b45b80f69308470475362b481739a3.js", "/adhan-home-app/_expo/static/js/web/[key]-767fd7de29d8915f0d73ce002e30bd12.js", "/adhan-home-app/_expo/static/js/web/[kind]-728fe506c07f45e7d77f8cbaf3e18b7e.js", "/adhan-home-app/_expo/static/js/web/[lesson]-6332450344636a6fa4d00c4ceef6cdb9.js", "/adhan-home-app/_expo/static/js/web/[lesson]-e0fed2ef247c372b29bf852f216c2807.js", "/adhan-home-app/_expo/static/js/web/[n]-b77b88e2b177b97535c70c5e99136916.js", "/adhan-home-app/_expo/static/js/web/[page]-0b12a48fa4476cc7b83a7c3be777c5e2.js", "/adhan-home-app/_expo/static/js/web/[page]-d1f69d32a46adee9540d126edcd16297.js", "/adhan-home-app/_expo/static/js/web/[set]-4b3450dce65b8e8233687dfb7bc3c8bb.js", "/adhan-home-app/_expo/static/js/web/[surah]-68efb4415eb5ae766a5a1ec5d9ac9efc.js", "/adhan-home-app/_expo/static/js/web/[surah]-915d30c67299fe827c6371e6e0a83ec4.js", "/adhan-home-app/_expo/static/js/web/[surah]-c56eb495950009796f338e18d39bcec0.js", "/adhan-home-app/_expo/static/js/web/[surah]-d7df282d9cea55da5f6ec4b172f43ac1.js", "/adhan-home-app/_expo/static/js/web/__common-8b187382f0a9aa156221b46523a4a0e0.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-2916421c2b58f1d8def20559cce6135b.js", "/adhan-home-app/_expo/static/js/web/_layout-d605d57c78c58856d36099cfff6d9502.js", "/adhan-home-app/_expo/static/js/web/accessibility-6ca8710905f5ba24d0dd92ce2ca714f5.js", "/adhan-home-app/_expo/static/js/web/account-420675d6c82477b4f6797d1b8038ccfd.js", "/adhan-home-app/_expo/static/js/web/admin-8c1accfc475e324c7dfc71bb00e96e39.js", "/adhan-home-app/_expo/static/js/web/ask-80032e2311858c41a04df27004e6df49.js", "/adhan-home-app/_expo/static/js/web/book-bd4eb5e9b960bcfa9f7d672972b5af75.js", "/adhan-home-app/_expo/static/js/web/calendar-024533e4e716e12b42e73306cbb7a124.js", "/adhan-home-app/_expo/static/js/web/check-a806ebb451e1549394a864cd08a26d5d.js", "/adhan-home-app/_expo/static/js/web/claim-913e03b2829ff04eb80412df5c8a2552.js", "/adhan-home-app/_expo/static/js/web/collections-62ce6fc8d85e2b493acd811f3431c699.js", "/adhan-home-app/_expo/static/js/web/costs-abc2671cba34100f07695b5cdfcbb719.js", "/adhan-home-app/_expo/static/js/web/dates-ca5c884aaf5bfdb9f82af24aad8b4fc9.js", "/adhan-home-app/_expo/static/js/web/discover-2765e8d59be48e6781d3f1ee4a6b58bb.js", "/adhan-home-app/_expo/static/js/web/duas-bfe3cc990a17f81ca4f3c504914f1099.js", "/adhan-home-app/_expo/static/js/web/edit-b77533212b7d1dc69477644a1a839f7c.js", "/adhan-home-app/_expo/static/js/web/eleven-a6e11a33dda92134a5cd4f17864cade6.js", "/adhan-home-app/_expo/static/js/web/entry-905f04ce404811c1251527b5fd9c15bc.js", "/adhan-home-app/_expo/static/js/web/events-93359ceea47a49a90639a45da4b45bf0.js", "/adhan-home-app/_expo/static/js/web/explore-7b6b062eecef6afab1d011749c88a8a4.js", "/adhan-home-app/_expo/static/js/web/features-a16633aa62b1ff212aecfa4ab5cd145d.js", "/adhan-home-app/_expo/static/js/web/feedback-2bccb0147c185c23e6392eda7204d2b8.js", "/adhan-home-app/_expo/static/js/web/free-books-4491c7b7916ef8d176f161e9d6c77cb3.js", "/adhan-home-app/_expo/static/js/web/full-908b664d48f7dacf65838cce81851041.js", "/adhan-home-app/_expo/static/js/web/glyphs-2759fd86b51363d0e2e2f746d7d25378.js", "/adhan-home-app/_expo/static/js/web/hadith-29b9ffa6a4d7ec37b7c18659be6123fa.js", "/adhan-home-app/_expo/static/js/web/hajj-36b5a57485f3193b244b722e763774b2.js", "/adhan-home-app/_expo/static/js/web/hisn-109a0e81b9470db094aa3e6568241c33.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-3ef729f9c437af08be73431426107bda.js", "/adhan-home-app/_expo/static/js/web/inbox-a233190be8d9f8b3dcbb58ae046dacca.js", "/adhan-home-app/_expo/static/js/web/index-0a783fb30c895e0f0b81900108688109.js", "/adhan-home-app/_expo/static/js/web/index-0d7700fd504bfb1a214998737e568220.js", "/adhan-home-app/_expo/static/js/web/index-10abd4ae9cfb15601cd6aeb4dd9410bd.js", "/adhan-home-app/_expo/static/js/web/index-162dc554345d3d0fdec3531e6e84b0b2.js", "/adhan-home-app/_expo/static/js/web/index-3894fa67ba4243d1e5ae2a460ff571c8.js", "/adhan-home-app/_expo/static/js/web/index-405c9596a8ec728e5d5d14d0b58ad170.js", "/adhan-home-app/_expo/static/js/web/index-4704e1d2e47ffa905e24d0d805977e9d.js", "/adhan-home-app/_expo/static/js/web/index-4ab47723e16bc9cb9d3616322bb0340e.js", "/adhan-home-app/_expo/static/js/web/index-4b3cc88227bd548197767dfa2f66465f.js", "/adhan-home-app/_expo/static/js/web/index-64ce00168fd98d94db269b5f407feb58.js", "/adhan-home-app/_expo/static/js/web/index-64e14c4db20c27002ccdd85d618455ca.js", "/adhan-home-app/_expo/static/js/web/index-65b2f82b8cbfe2c0f7011845319ec9d0.js", "/adhan-home-app/_expo/static/js/web/index-698b0fe64acef8b2a3779bceda80c2d5.js", "/adhan-home-app/_expo/static/js/web/index-81eeaaca16ae86a2d92b6b226c1c0840.js", "/adhan-home-app/_expo/static/js/web/index-af986c681bd8bce06e5bfe59e204ad60.js", "/adhan-home-app/_expo/static/js/web/index-b02cb0b8c3f52cc1b5c081325c18abcc.js", "/adhan-home-app/_expo/static/js/web/index-bc44e767302aa8847a1597f56247e1e0.js", "/adhan-home-app/_expo/static/js/web/index-ef3b5cb8ae0aebc22420e468c618e024.js", "/adhan-home-app/_expo/static/js/web/index-f174a718582b578c6ae0704eb1c8f17b.js", "/adhan-home-app/_expo/static/js/web/index-fa854037a8e39e061f95ecdf41cceb2e.js", "/adhan-home-app/_expo/static/js/web/install-e326a34ad54d1f5fa2cb6d9a8222a15d.js", "/adhan-home-app/_expo/static/js/web/integrations-bfca1146b5e12a0610dd5efb42616a1a.js", "/adhan-home-app/_expo/static/js/web/itinerary-494c347fae97b6697b68739433b99603.js", "/adhan-home-app/_expo/static/js/web/kalimas-e6e14d240b91da2c7b004287548b96d3.js", "/adhan-home-app/_expo/static/js/web/learn-1441429884fce8ca2eb4f51fd9d8aef8.js", "/adhan-home-app/_expo/static/js/web/library-8914d7a36dc9e9d7e97f0200b3410877.js", "/adhan-home-app/_expo/static/js/web/live-20c9c6b50d8bec990a3d2abd95480c7d.js", "/adhan-home-app/_expo/static/js/web/location-031dababf33c078944a104353bdb729d.js", "/adhan-home-app/_expo/static/js/web/me-2bf2e55608d5ea045d62b20e7c7da10b.js", "/adhan-home-app/_expo/static/js/web/method-de17b46a742522afc5f1c3023e3822f7.js", "/adhan-home-app/_expo/static/js/web/mictest-99a76aa8512bdd1bffcf7765b18a3236.js", "/adhan-home-app/_expo/static/js/web/mosques-027563e37956720381723dce9b650572.js", "/adhan-home-app/_expo/static/js/web/notifications-b28cffd268437b07be811bba66ad67d4.js", "/adhan-home-app/_expo/static/js/web/organizer-296eb597f1dea6d107a320d1f1191ba0.js", "/adhan-home-app/_expo/static/js/web/packing-afc3311f3aed768cfe79ae12d98abd68.js", "/adhan-home-app/_expo/static/js/web/placement-08664fa6866748bc0889f83769be9e4b.js", "/adhan-home-app/_expo/static/js/web/placement-5db0c1fce88b27ef43c48cb65774e519.js", "/adhan-home-app/_expo/static/js/web/places-d0de7230694292183f77b835402c7d9b.js", "/adhan-home-app/_expo/static/js/web/plan-5aff9dca1f4ba84019038263b08b9ed5.js", "/adhan-home-app/_expo/static/js/web/plan-6737d68603a311533eaa65fb38381682.js", "/adhan-home-app/_expo/static/js/web/plans-ae6890bfb3b510cd5d8979ba7581ad15.js", "/adhan-home-app/_expo/static/js/web/player-a1056225e9d74a496320cf5e7c2dc797.js", "/adhan-home-app/_expo/static/js/web/practice-b2104146a5f95e49a1eabc017c37d1ab.js", "/adhan-home-app/_expo/static/js/web/preferences-c1f3d52372644666d31a003c571d513f.js", "/adhan-home-app/_expo/static/js/web/premium-471f42cbeb9d437e4292d7f0e32c3aa9.js", "/adhan-home-app/_expo/static/js/web/privacy-990abe4be18ba1ff9f4f2b8cc784fec4.js", "/adhan-home-app/_expo/static/js/web/prophets-b9755444b085722943b527379fb237da.js", "/adhan-home-app/_expo/static/js/web/qibla-36af396f90b7413ce4a1867c73675322.js", "/adhan-home-app/_expo/static/js/web/quiz-f38715c7b54e5d0b1892a9178714e88d.js", "/adhan-home-app/_expo/static/js/web/quran-downloads-df3b9ac9ff17b10ebee351c93484cba1.js", "/adhan-home-app/_expo/static/js/web/quran-f6239647eac3775c760f30060d4d1cc0.js", "/adhan-home-app/_expo/static/js/web/quran-history-9d04084a50aed07ccba8e13663af1d29.js", "/adhan-home-app/_expo/static/js/web/quran-reminders-e8b8a521e5f09d73ed1270278080ad3c.js", "/adhan-home-app/_expo/static/js/web/quran-search-3074230cbfcecbe0d0c20b3c73ae70d0.js", "/adhan-home-app/_expo/static/js/web/ramadan-c6de2f90e2c6c01d6d9f9aca506d0e86.js", "/adhan-home-app/_expo/static/js/web/record-70c6b29d9fe03ce0acd05010c913fae4.js", "/adhan-home-app/_expo/static/js/web/saved-6e8654ebb5097351cbd71ecb2eac43db.js", "/adhan-home-app/_expo/static/js/web/search-0c63d26c0acbdef86ec80aa08275f81e.js", "/adhan-home-app/_expo/static/js/web/seerah-1a803d17a183529da7dd52ae9524921f.js", "/adhan-home-app/_expo/static/js/web/selftest-e3d4366a58eebc23f731cc155d24113e.js", "/adhan-home-app/_expo/static/js/web/settings-5c0d0a1da3cd65ea13b65985ff338f62.js", "/adhan-home-app/_expo/static/js/web/sheikhs-4de28f6a7f171b9c4d37786c5290d024.js", "/adhan-home-app/_expo/static/js/web/sira-b31452c33396fd4bcd616e10891c4203.js", "/adhan-home-app/_expo/static/js/web/sources-fb5745679055c58641a0cafd97e773f6.js", "/adhan-home-app/_expo/static/js/web/speakers-f9619d6167830b5270a67575ef7d20dc.js", "/adhan-home-app/_expo/static/js/web/tasbih-fd82ade70abbe385194df12269b9ee8b.js", "/adhan-home-app/_expo/static/js/web/terms-ec0dc5abade2c1e72099b114d7d02d1a.js", "/adhan-home-app/_expo/static/js/web/today-1fea144ee8997965352da779035c5f39.js", "/adhan-home-app/_expo/static/js/web/tour-27ea668da7db4ada984a5d7700a50d10.js", "/adhan-home-app/_expo/static/js/web/travel-ae7bc40c630dc9e6fbcb8012546ea6a8.js", "/adhan-home-app/_expo/static/js/web/trip-14b345dd5695f3eff4a2143a7e689b03.js", "/adhan-home-app/_expo/static/js/web/tutor-c5caa190bea66292453d117ef39af6af.js", "/adhan-home-app/_expo/static/js/web/visa-b197a8b8af164c0c54ef6407f2119593.js", "/adhan-home-app/_expo/static/js/web/voice-217832de98f81aca252ac3d346890cc0.js", "/adhan-home-app/_expo/static/js/web/wallpapers-84c158867cbf2f62f28d39097bf85b42.js", "/adhan-home-app/_expo/static/js/web/welcome-b5668454b4a384a2de0d4c58cbcfd4cf.js", "/adhan-home-app/_expo/static/js/web/zakat-09317e58e65ac4062c66a1d35844e086.js"];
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
