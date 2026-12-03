// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v162';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/+not-found-e2962070dabf98c268461d4650302f4d.js", "/adhan-home-app/_expo/static/js/web/LeafletMap-4efbeeb391e203ddf807d532b68c46f1.js", "/adhan-home-app/_expo/static/js/web/[ch]-aa0490456d0853c0f5ea700a5c65e1f0.js", "/adhan-home-app/_expo/static/js/web/[ch]-fafb6caccfab927f172010193134898b.js", "/adhan-home-app/_expo/static/js/web/[code]-0444da515ed8228d564205267f57d7b0.js", "/adhan-home-app/_expo/static/js/web/[id]-03f97e23919afc37da6222c08c024b37.js", "/adhan-home-app/_expo/static/js/web/[id]-1c57526682d344f048c587167eecd961.js", "/adhan-home-app/_expo/static/js/web/[id]-20075f188a74b1c93bbd1d2648dccc10.js", "/adhan-home-app/_expo/static/js/web/[id]-3c9b63345da697f2ead63d73b877399b.js", "/adhan-home-app/_expo/static/js/web/[id]-44a4020a8c08cc95e7973ea29d93d478.js", "/adhan-home-app/_expo/static/js/web/[id]-58ae26ce53fe4bef2a93185e4b45e990.js", "/adhan-home-app/_expo/static/js/web/[id]-7672038939308d6ff9a59eefbdb4b8eb.js", "/adhan-home-app/_expo/static/js/web/[id]-8da52dae8565ab9c31bde181a568a08b.js", "/adhan-home-app/_expo/static/js/web/[id]-cfecfc24c93243b323e8ec8bb234b271.js", "/adhan-home-app/_expo/static/js/web/[key]-65a3f161bb5b44c39664fd16602e0dc0.js", "/adhan-home-app/_expo/static/js/web/[kind]-f320d66501560f74951d11816e32c5c1.js", "/adhan-home-app/_expo/static/js/web/[lesson]-11b5117eee878eb4d5b5d70a15c62a8c.js", "/adhan-home-app/_expo/static/js/web/[lesson]-1853aea04152f4d1959b98eaada1b83a.js", "/adhan-home-app/_expo/static/js/web/[n]-cf462533d7d3f292aa55635b32dccd11.js", "/adhan-home-app/_expo/static/js/web/[page]-5e3b5c6e6361c8b521bea80225b62d2c.js", "/adhan-home-app/_expo/static/js/web/[page]-eff0627aa1257f9f0470e9c8c8f2e87d.js", "/adhan-home-app/_expo/static/js/web/[set]-4486c63c1d0748621f02fec36eb15600.js", "/adhan-home-app/_expo/static/js/web/[surah]-29acd77fb15964be8521c522ab90b302.js", "/adhan-home-app/_expo/static/js/web/[surah]-308727dce5dfc41f255ff3f150f544b4.js", "/adhan-home-app/_expo/static/js/web/[surah]-61fd429cfa611d0c09c68ef963d9a5ae.js", "/adhan-home-app/_expo/static/js/web/[surah]-64646ea0410f898005917e51a2401153.js", "/adhan-home-app/_expo/static/js/web/__common-d9e1c5880a2b0dd8bf0ecee105d3411c.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-284fa624bc8e65e65a6c10c90061b571.js", "/adhan-home-app/_expo/static/js/web/_layout-66615d854fc154da85921aa56403e300.js", "/adhan-home-app/_expo/static/js/web/accessibility-3192b34ee72f76b030b627c6cdad87b1.js", "/adhan-home-app/_expo/static/js/web/account-fef1600a3515a6ae2217e85a81750f6c.js", "/adhan-home-app/_expo/static/js/web/admin-dee6d85721700e2329adfb7aa10d2acc.js", "/adhan-home-app/_expo/static/js/web/ask-7694042e845f4b146e191cec87906fb7.js", "/adhan-home-app/_expo/static/js/web/book-abfadb69781a6550e5470156cbeed44a.js", "/adhan-home-app/_expo/static/js/web/calendar-6fa2c8aa2e4eeeeca3e6c53ffd513e5f.js", "/adhan-home-app/_expo/static/js/web/check-854eeecb99ed2c2d657d4d617768bd34.js", "/adhan-home-app/_expo/static/js/web/claim-39ac87c0c2508593f51a9f81ebc9b236.js", "/adhan-home-app/_expo/static/js/web/collections-471fba5a2c4ca27f74a3e3fdd91b4fd9.js", "/adhan-home-app/_expo/static/js/web/costs-7444c6d3c20cfba145928f144971e679.js", "/adhan-home-app/_expo/static/js/web/dates-fe1a8e5b3d8dda911f03a5f4f0e77d90.js", "/adhan-home-app/_expo/static/js/web/discover-015aa19186f8b067dcb11b35fe653228.js", "/adhan-home-app/_expo/static/js/web/duas-f1457d0988bbeeb0b50b48521488ade2.js", "/adhan-home-app/_expo/static/js/web/edit-f6809f0a7469a685939ce7ba222b16cf.js", "/adhan-home-app/_expo/static/js/web/eleven-74fc6d6cd919ebd8b23cae1ac8b9bbfe.js", "/adhan-home-app/_expo/static/js/web/entry-1b11f79bf08dda4475ba166922d8469d.js", "/adhan-home-app/_expo/static/js/web/events-3707611cd55749d6d8900754fdfbaf2c.js", "/adhan-home-app/_expo/static/js/web/explore-e4fc3afd708593c14be7b43f5d9e0f0e.js", "/adhan-home-app/_expo/static/js/web/features-a89bd238feaded9257f7d7b0fbb7cbee.js", "/adhan-home-app/_expo/static/js/web/feedback-c5e8a9c257084f81d5a4f76a2810c878.js", "/adhan-home-app/_expo/static/js/web/full-bf9ffaaf699447fea4572602799877c9.js", "/adhan-home-app/_expo/static/js/web/glyphs-5c0200116c04314eb03667dea94f9eab.js", "/adhan-home-app/_expo/static/js/web/hadith-782e4fd0b2abb3de43132fb72c404e46.js", "/adhan-home-app/_expo/static/js/web/hajj-8553ec47aaa4bf898d23ee05af7411ca.js", "/adhan-home-app/_expo/static/js/web/hisn-b70a5d66ad0e4c33d6d9677639726192.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-cf922f34a5d795a9e1d6e8e06e112b64.js", "/adhan-home-app/_expo/static/js/web/inbox-de26113d86594bc50c1448ecc100d6bc.js", "/adhan-home-app/_expo/static/js/web/index-0456681cd00b4888d5dd4cd9df5060ec.js", "/adhan-home-app/_expo/static/js/web/index-07b65b3ef90f585079c46efc331d1f1a.js", "/adhan-home-app/_expo/static/js/web/index-2b53d2a97b2343ca32b65ce1816fa829.js", "/adhan-home-app/_expo/static/js/web/index-590d64062c9075200c2530292c64db26.js", "/adhan-home-app/_expo/static/js/web/index-6141ed5c19170b74725dd5c5c5e8bda4.js", "/adhan-home-app/_expo/static/js/web/index-71bf1b0bae197b816020110398176e54.js", "/adhan-home-app/_expo/static/js/web/index-77df58a88fd7f08b93d364d67c4ce76f.js", "/adhan-home-app/_expo/static/js/web/index-80cd1f46625a37c532721572f0b50fad.js", "/adhan-home-app/_expo/static/js/web/index-8a3565e2b49677ed1b7eae6c975136f2.js", "/adhan-home-app/_expo/static/js/web/index-94022166ede7107cfabf084a868effea.js", "/adhan-home-app/_expo/static/js/web/index-9487396bf5365fb8bb9aed9f0ec6c082.js", "/adhan-home-app/_expo/static/js/web/index-989afce057943bf088f34260ad642b3a.js", "/adhan-home-app/_expo/static/js/web/index-98d5f7cba9a3044109131ad7cde7f534.js", "/adhan-home-app/_expo/static/js/web/index-9ed0f81e5fc4b0065de7d740b9230b12.js", "/adhan-home-app/_expo/static/js/web/index-a4239a43e4464ee30804da6fba1aedf6.js", "/adhan-home-app/_expo/static/js/web/index-b4cf47edf4a1656f7831f4bc763cefea.js", "/adhan-home-app/_expo/static/js/web/index-d0f61ddf6e3a38d4a2d305cc2e45ea59.js", "/adhan-home-app/_expo/static/js/web/index-d54687763239c9346b95a2166ffa8032.js", "/adhan-home-app/_expo/static/js/web/index-eeff95c531c11dec7b8fe4b9d2c6ec3d.js", "/adhan-home-app/_expo/static/js/web/index-f43942a0d37bf6184bbcf27a69bae5d9.js", "/adhan-home-app/_expo/static/js/web/install-c5e2a947910b45811b628ac64cb532db.js", "/adhan-home-app/_expo/static/js/web/integrations-d9a453ae6b1bfde0f2c56342dfaf6b6a.js", "/adhan-home-app/_expo/static/js/web/itinerary-92defc9e3ffe5706bd3714527d237ba9.js", "/adhan-home-app/_expo/static/js/web/kalimas-928f4728886b14da0b9b787b13e029e5.js", "/adhan-home-app/_expo/static/js/web/learn-851f1c3713987d6ff414fcc6935522e2.js", "/adhan-home-app/_expo/static/js/web/library-58546702cfdbed81de2ff3a7cf09ee12.js", "/adhan-home-app/_expo/static/js/web/live-b5a75904d8d2ccba6c7025ae9ff23b3d.js", "/adhan-home-app/_expo/static/js/web/location-ece4d2898f8915693d7b64b448a19018.js", "/adhan-home-app/_expo/static/js/web/me-e1924658e95744b213d23f17de47fbe8.js", "/adhan-home-app/_expo/static/js/web/method-ca8f75eae11833e93b52fe78e93c87a8.js", "/adhan-home-app/_expo/static/js/web/mictest-4497f941e500ca40e437b3c2138f6fe4.js", "/adhan-home-app/_expo/static/js/web/mosques-d6130502dfc8d6546c227eeb8c0a67aa.js", "/adhan-home-app/_expo/static/js/web/notifications-e491deb106804cda7a92b72b17d5a0b9.js", "/adhan-home-app/_expo/static/js/web/organizer-4db9d0af9d1a873dbcf03b9bb6892e82.js", "/adhan-home-app/_expo/static/js/web/packing-92b55d337c221c5fb6d030dfeb2cca22.js", "/adhan-home-app/_expo/static/js/web/placement-8899132e0ade9006a974f033a71d71cb.js", "/adhan-home-app/_expo/static/js/web/placement-c9d3b6ddbddfb85f917ea8567428454a.js", "/adhan-home-app/_expo/static/js/web/places-734727e50fad05ab0c0821bd078a7733.js", "/adhan-home-app/_expo/static/js/web/plan-149c2ab3785f887f77c46b76b2069ba2.js", "/adhan-home-app/_expo/static/js/web/plan-ba727ec4fc93e691dc10ff47179fe21b.js", "/adhan-home-app/_expo/static/js/web/plans-d6462d1970510330af2526244f6934b0.js", "/adhan-home-app/_expo/static/js/web/player-64870d2d787718938e3b7c771212c32b.js", "/adhan-home-app/_expo/static/js/web/practice-27d7b8098d87d2780b806943d990f7a7.js", "/adhan-home-app/_expo/static/js/web/preferences-3446c3abe972fe48c9d2a625e748a1f6.js", "/adhan-home-app/_expo/static/js/web/premium-5a7ad76ad222469d0e650da65f8a03cb.js", "/adhan-home-app/_expo/static/js/web/privacy-a398eaedc854def78756154594f5cb50.js", "/adhan-home-app/_expo/static/js/web/prophets-a78c323beef17b83e63085d024ba4394.js", "/adhan-home-app/_expo/static/js/web/qibla-bc0bb3ea616eb19e6d782dda7f8d61e3.js", "/adhan-home-app/_expo/static/js/web/quiz-f4cda3ee02f20de88ee00dfecdcc31ce.js", "/adhan-home-app/_expo/static/js/web/quran-87c0ded66ae3635153663819dbbfb42c.js", "/adhan-home-app/_expo/static/js/web/quran-downloads-df01085505309f4c54ccf71e83770e6f.js", "/adhan-home-app/_expo/static/js/web/quran-history-8a0d4fd41ee63f7257fd60ca27bfd3d5.js", "/adhan-home-app/_expo/static/js/web/quran-reminders-3cf55a56c64ee4f7266fdff1dd793f64.js", "/adhan-home-app/_expo/static/js/web/quran-search-758d325a73c8507c649fe6f77ac5f623.js", "/adhan-home-app/_expo/static/js/web/ramadan-91daed5367e0e16cfec8740ab780cbf9.js", "/adhan-home-app/_expo/static/js/web/record-1015828a47c1d05d59703bdc27badc82.js", "/adhan-home-app/_expo/static/js/web/saved-6437fe3864a675c1e0d88e112d079b0f.js", "/adhan-home-app/_expo/static/js/web/search-27fd7369fab748c69d4526fe8c517e97.js", "/adhan-home-app/_expo/static/js/web/seerah-26480c04c85f42ab548e6fdfab661360.js", "/adhan-home-app/_expo/static/js/web/selftest-e881ef24908a7b8bac6826dd0933a17a.js", "/adhan-home-app/_expo/static/js/web/settings-94ac6a88c770ef994dcc0ec19952bc15.js", "/adhan-home-app/_expo/static/js/web/sheikhs-44f805e34f7ff8d21aeaaeb3dfd3b741.js", "/adhan-home-app/_expo/static/js/web/sira-f00325845e8fdb15e305ed03e90ee571.js", "/adhan-home-app/_expo/static/js/web/sources-51436d29d8af6ce9bb4e25ebc517b1df.js", "/adhan-home-app/_expo/static/js/web/speakers-13a50512416585330edcb24ff732c8fd.js", "/adhan-home-app/_expo/static/js/web/tasbih-dd798d675441e9251329719b2e91cd09.js", "/adhan-home-app/_expo/static/js/web/terms-95f2248ed890d2fe5ab36ee9bd8bed03.js", "/adhan-home-app/_expo/static/js/web/today-ad430a97c39ba083956dc20ce01a1fd4.js", "/adhan-home-app/_expo/static/js/web/tour-b2c78eeeadf6f5bfbdbb7882b9d9d5da.js", "/adhan-home-app/_expo/static/js/web/travel-dcfb99387caf41d7df2993b961a9dbd1.js", "/adhan-home-app/_expo/static/js/web/trip-90a908cb0c4b1627267fe5b6e530a177.js", "/adhan-home-app/_expo/static/js/web/tutor-dd03cd6f2e4ada2d688260e700a1d104.js", "/adhan-home-app/_expo/static/js/web/visa-9120655b3c4f1dfc61a9966694ee327a.js", "/adhan-home-app/_expo/static/js/web/voice-858de321af73855b4e048329aaff4ad8.js", "/adhan-home-app/_expo/static/js/web/wallpapers-4c1eaf90901c7baca2120ec100c85c73.js", "/adhan-home-app/_expo/static/js/web/welcome-4640cde0b37e91e84b7c97a9d91cf0e2.js", "/adhan-home-app/_expo/static/js/web/zakat-1efcea13e8236bab32ae04dee17c89fb.js"];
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
