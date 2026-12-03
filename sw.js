// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v156';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/+not-found-9339a45ed08a1cf051af5feb6913ad8c.js", "/adhan-home-app/_expo/static/js/web/LeafletMap-305b1f445a66c8b57ddc063f3ccf6542.js", "/adhan-home-app/_expo/static/js/web/[ch]-2628db76f84bdebd834facc48488c8f2.js", "/adhan-home-app/_expo/static/js/web/[ch]-2fe3545f8bc70a61f76ec15c32720358.js", "/adhan-home-app/_expo/static/js/web/[code]-0884374b7bb1fae48d3aa070ce79c6b0.js", "/adhan-home-app/_expo/static/js/web/[id]-00799613fec4a461ace9dad03d61baf3.js", "/adhan-home-app/_expo/static/js/web/[id]-4cc3c8d19e7b9b8f93392b0678202aa4.js", "/adhan-home-app/_expo/static/js/web/[id]-6f4d6a0326cc82e570a8694fbdb10856.js", "/adhan-home-app/_expo/static/js/web/[id]-9f96e7f29a79a4e0c299434c028c453e.js", "/adhan-home-app/_expo/static/js/web/[id]-ac8618a0bdc1b3dce858fe5fe47dc3b7.js", "/adhan-home-app/_expo/static/js/web/[id]-ba1031281f6cbf3f315163af9c0301dd.js", "/adhan-home-app/_expo/static/js/web/[id]-c0eed03091d6844924e7f3522df0db63.js", "/adhan-home-app/_expo/static/js/web/[id]-c8c6e5c381e1f3f2021361ab38b3763a.js", "/adhan-home-app/_expo/static/js/web/[key]-e96a4e9b73380aabdb579630203f2567.js", "/adhan-home-app/_expo/static/js/web/[kind]-0f9d037953244604900658887372fac2.js", "/adhan-home-app/_expo/static/js/web/[lesson]-165022e91f5b62d1b6d09e552167bea6.js", "/adhan-home-app/_expo/static/js/web/[lesson]-c60f8511611a1620130a64c7e161d643.js", "/adhan-home-app/_expo/static/js/web/[n]-033be4e3ae53f029cc6c52236a779ea0.js", "/adhan-home-app/_expo/static/js/web/[page]-52112cdb84d97863c37a77e9441603c8.js", "/adhan-home-app/_expo/static/js/web/[page]-a2559396ce247daaedad7ccb8c9ce0ed.js", "/adhan-home-app/_expo/static/js/web/[set]-1e2b31f6f2fd5f08ffa4e8c2b3940201.js", "/adhan-home-app/_expo/static/js/web/[surah]-5a8698446a54cdf1e19481c5a0182209.js", "/adhan-home-app/_expo/static/js/web/[surah]-a667b2312f645986dc9a30409c960c0f.js", "/adhan-home-app/_expo/static/js/web/[surah]-b89299431970adc61d31b2e328da68e4.js", "/adhan-home-app/_expo/static/js/web/[surah]-fdae8652ff8ef3ab79e4024ea5b22276.js", "/adhan-home-app/_expo/static/js/web/__common-70309b871ef48895f75e0eba8ffeeee8.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-43a37331a53ad99e2ba1f8e3385039b0.js", "/adhan-home-app/_expo/static/js/web/_layout-e42ebfd7448c9a0441d3e61d63396549.js", "/adhan-home-app/_expo/static/js/web/accessibility-041d2d5726d6270639dad9354fc063b3.js", "/adhan-home-app/_expo/static/js/web/account-6583ea9fae8aac56cb9c27dc2eef328b.js", "/adhan-home-app/_expo/static/js/web/admin-f9482e9ae7d2dbd0d6d5dcf0950f93a5.js", "/adhan-home-app/_expo/static/js/web/ask-6281c0be620c9ec270c0541b5c6e45f7.js", "/adhan-home-app/_expo/static/js/web/book-cf0b1df6fc8f877d6bb0427adafe046b.js", "/adhan-home-app/_expo/static/js/web/calendar-53e9b81a2795822f2b503d6f3e29322b.js", "/adhan-home-app/_expo/static/js/web/check-05dc494271fd1ce2920e0d69d58cf744.js", "/adhan-home-app/_expo/static/js/web/claim-51c848649406bb04b39de062768e6fe5.js", "/adhan-home-app/_expo/static/js/web/collections-6a29580e595c8bfb1cb10eba303fd6bc.js", "/adhan-home-app/_expo/static/js/web/costs-8df1566e7e6bbde458f94840705db57e.js", "/adhan-home-app/_expo/static/js/web/dates-52944f140de66f36b590417aa4ef4c81.js", "/adhan-home-app/_expo/static/js/web/discover-21dc3802b0c1edc47c4ae47f85a12b3b.js", "/adhan-home-app/_expo/static/js/web/duas-3a0eb22252a6d75f03c84dfbeba1fbeb.js", "/adhan-home-app/_expo/static/js/web/edit-4fe0e6c55da51b37775694b7dcd0f892.js", "/adhan-home-app/_expo/static/js/web/eleven-8fcb744d16102285b80fbfa3694cdf05.js", "/adhan-home-app/_expo/static/js/web/entry-455be7b4830e4ffa3409b142a0bf1563.js", "/adhan-home-app/_expo/static/js/web/events-9028725241112d78ea4d2501a8a40f91.js", "/adhan-home-app/_expo/static/js/web/explore-152b1622c5bc3404d2f8d2a3f3e91198.js", "/adhan-home-app/_expo/static/js/web/features-7bf2da212ede7a2043f3390407d803da.js", "/adhan-home-app/_expo/static/js/web/feedback-ff63486f4a34ec348e81370edb6118bd.js", "/adhan-home-app/_expo/static/js/web/full-ba8bdd315f428eed756a9498620bed01.js", "/adhan-home-app/_expo/static/js/web/glyphs-12a474f5d6dd2c21dd07aa16ed16f188.js", "/adhan-home-app/_expo/static/js/web/hadith-93e28c449460a7ee5783a6d57de17aeb.js", "/adhan-home-app/_expo/static/js/web/hajj-b30807e2102ef95f64500545e97e91f4.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-f498dfb6beb89b0d0e292897bb109ae1.js", "/adhan-home-app/_expo/static/js/web/inbox-2b2985097bb87d90c848f454eb377d46.js", "/adhan-home-app/_expo/static/js/web/index-0174d7c7ec8ee6d5b6ddf5b58f3f5ac3.js", "/adhan-home-app/_expo/static/js/web/index-03047808ec47a1ca23c028ed50fa3217.js", "/adhan-home-app/_expo/static/js/web/index-2e687a417c726794c5fabfd4fbf4889b.js", "/adhan-home-app/_expo/static/js/web/index-2fe8c28a115c6c0f8313e28436511e64.js", "/adhan-home-app/_expo/static/js/web/index-2feb3a7bf6e7ba709e159b4795a274d4.js", "/adhan-home-app/_expo/static/js/web/index-41acc6ccf225ad9368644f7a33e0fb8e.js", "/adhan-home-app/_expo/static/js/web/index-52707f628c64fa0169cf50a5693d2fb6.js", "/adhan-home-app/_expo/static/js/web/index-66dc8a8a055b836a5412fe3f42cbc18c.js", "/adhan-home-app/_expo/static/js/web/index-6b65f7d825739a548c60d19d3d6d8130.js", "/adhan-home-app/_expo/static/js/web/index-a20457d3c85f21b327c40fd7c99eddb4.js", "/adhan-home-app/_expo/static/js/web/index-aab788ff44655a7f38b08043ee0bf641.js", "/adhan-home-app/_expo/static/js/web/index-c595fe2485904314ce6f23d632aedfdc.js", "/adhan-home-app/_expo/static/js/web/index-df79db9e423da4c755f9f8c143e7eb79.js", "/adhan-home-app/_expo/static/js/web/index-e5492ffe82ff34de2f84d8bd01f8274b.js", "/adhan-home-app/_expo/static/js/web/index-e91de90c0376ea0df6be8bbf973cdb89.js", "/adhan-home-app/_expo/static/js/web/index-f4f1169d7cc0399a9e6fc89afcebbdc6.js", "/adhan-home-app/_expo/static/js/web/index-f68578fe6000c3b0f6fb418ff137f093.js", "/adhan-home-app/_expo/static/js/web/index-ffa45404aad03d695bb5d4a6d6a9979a.js", "/adhan-home-app/_expo/static/js/web/install-052c826c01db41584a385cdd6c3351cc.js", "/adhan-home-app/_expo/static/js/web/integrations-706118829e992b0ba2d9ea74dc98de2c.js", "/adhan-home-app/_expo/static/js/web/itinerary-86a6acc0d1657ac5922ddc7cb2161976.js", "/adhan-home-app/_expo/static/js/web/kalimas-1bba350da69d730bbdfdc61bffc5dc51.js", "/adhan-home-app/_expo/static/js/web/learn-64b15a9849e22ad44bbe6bb543d4b104.js", "/adhan-home-app/_expo/static/js/web/library-302d194ecc4b8c02aa5f94020f4c942a.js", "/adhan-home-app/_expo/static/js/web/live-fdc485b844c6427bbfa61da74124ac6b.js", "/adhan-home-app/_expo/static/js/web/location-2c265d4d27a0a5957f855f37c3cc7ffb.js", "/adhan-home-app/_expo/static/js/web/me-d369d765362cd68cf937f04a8455abef.js", "/adhan-home-app/_expo/static/js/web/method-c2c1e4ec5ec7cd10fd18bdc5a8064a2e.js", "/adhan-home-app/_expo/static/js/web/mictest-1d01e2f244464f92201bbc9682415471.js", "/adhan-home-app/_expo/static/js/web/mosques-58dd5c0941903d6200f5680577a0c83e.js", "/adhan-home-app/_expo/static/js/web/notifications-b6ab7e67e6aaeb1660af4e63f9610760.js", "/adhan-home-app/_expo/static/js/web/organizer-d5fb5c1871f3f435626c12bbdaea311c.js", "/adhan-home-app/_expo/static/js/web/packing-0bf854eeef4959d0db1e9bb41b604cae.js", "/adhan-home-app/_expo/static/js/web/placement-15513399f1f0232ae10c484a76c8e0cc.js", "/adhan-home-app/_expo/static/js/web/places-f8706422dc6c11699c42caf5831ef806.js", "/adhan-home-app/_expo/static/js/web/plan-c4605544f55d48430d013208be6bb89f.js", "/adhan-home-app/_expo/static/js/web/plan-cc820d97cb7c60ed57cb6b0b49d78595.js", "/adhan-home-app/_expo/static/js/web/plans-3e25904a10243df61c1ce20b93d720c7.js", "/adhan-home-app/_expo/static/js/web/player-c8feefbed05bf387c934f750439b3437.js", "/adhan-home-app/_expo/static/js/web/preferences-38959395a39680779f9e6e4fc461ae0a.js", "/adhan-home-app/_expo/static/js/web/premium-d21922c79c13fc1418513ec5e7de75dd.js", "/adhan-home-app/_expo/static/js/web/privacy-8457a095b695e28c244c67caf5909831.js", "/adhan-home-app/_expo/static/js/web/prophets-1d27e9788e2762495bbbdf015d229c97.js", "/adhan-home-app/_expo/static/js/web/qibla-28e267cb3e27d7aedd32692b47e16524.js", "/adhan-home-app/_expo/static/js/web/quiz-2b8d49121bfd5c3e55636da994b609b9.js", "/adhan-home-app/_expo/static/js/web/quran-a8d0de6edde5397a027172f4874cef37.js", "/adhan-home-app/_expo/static/js/web/quran-downloads-a2dc6ddfe26a282010206e63709b5632.js", "/adhan-home-app/_expo/static/js/web/quran-history-7ac1e2de652d318ce4e788e784164cd2.js", "/adhan-home-app/_expo/static/js/web/quran-reminders-d68a234e30575201aa3ca8b2c7ef419a.js", "/adhan-home-app/_expo/static/js/web/quran-search-b9fcb125cd1957c354a36d8d3338abdb.js", "/adhan-home-app/_expo/static/js/web/ramadan-63a7c177e8017444f6e937f650bd8bbf.js", "/adhan-home-app/_expo/static/js/web/record-b3c5accf9f347de100d2671b7cafa163.js", "/adhan-home-app/_expo/static/js/web/saved-5defbd6097c5922b5c6e813752b385af.js", "/adhan-home-app/_expo/static/js/web/search-f6c07fc2847e529aa3fa894b8738c945.js", "/adhan-home-app/_expo/static/js/web/seerah-aa065400deb20d5deb1a2eba07d32365.js", "/adhan-home-app/_expo/static/js/web/selftest-ad755e620be429c6c8ccc1ade1ee2f1b.js", "/adhan-home-app/_expo/static/js/web/settings-c75fba801901313b0ebea6d184cdc05d.js", "/adhan-home-app/_expo/static/js/web/sheikhs-df5577269c6093362482cae042acdec0.js", "/adhan-home-app/_expo/static/js/web/sira-412928c965cecb4626efe346bc493fb1.js", "/adhan-home-app/_expo/static/js/web/sources-789cf71ece665bde9bf0690c200ff8a7.js", "/adhan-home-app/_expo/static/js/web/speakers-6a8ab124840c0936f12e0511ec6ff4aa.js", "/adhan-home-app/_expo/static/js/web/tasbih-3164c8f28201a03ec058755b443a5d90.js", "/adhan-home-app/_expo/static/js/web/terms-fad7fc4d851dce493c7b6652a89f8267.js", "/adhan-home-app/_expo/static/js/web/today-a45f2c809b8c1c145069b53a490fd8c4.js", "/adhan-home-app/_expo/static/js/web/tour-be6a4b586d9393eaf331a76d492b7ff8.js", "/adhan-home-app/_expo/static/js/web/travel-ac99977cb12b3835508911004ea46bfc.js", "/adhan-home-app/_expo/static/js/web/trip-1c841e8e54c8a3d70e96ed27c4a3817c.js", "/adhan-home-app/_expo/static/js/web/visa-d554a367b9354472b6c676da40dab809.js", "/adhan-home-app/_expo/static/js/web/voice-085e3a8c45fbbe83b4fa04b9bdf202d9.js", "/adhan-home-app/_expo/static/js/web/wallpapers-21f51937938dfeec3f5ade765731cab8.js", "/adhan-home-app/_expo/static/js/web/welcome-fd0b235372dbf9ff861e7c67f9ff5e4b.js", "/adhan-home-app/_expo/static/js/web/zakat-fab3b167d2f8405e3646cd7d04e3422b.js"];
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
