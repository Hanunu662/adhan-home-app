// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v125';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/LeafletMap-ca3df5138ad9dcb50691b7a36b15a4a1.js", "/adhan-home-app/_expo/static/js/web/[ch]-871fdac58bdf5b191f7eb033a38a1412.js", "/adhan-home-app/_expo/static/js/web/[ch]-cc63ce4c6eeb8c72988389d85da586b4.js", "/adhan-home-app/_expo/static/js/web/[id]-2218ae47bfd1de06ad1aa1663c48654a.js", "/adhan-home-app/_expo/static/js/web/[id]-30b5eba681689a489158a5a9a59708cc.js", "/adhan-home-app/_expo/static/js/web/[id]-3c9c87862cb87549450e2c226cdad107.js", "/adhan-home-app/_expo/static/js/web/[id]-571ffc38605b3677286190a1c03e29d6.js", "/adhan-home-app/_expo/static/js/web/[id]-95afbb3b5645e70fea0e4dc4f3226869.js", "/adhan-home-app/_expo/static/js/web/[id]-dd53866177ce99fd7efbb256077c4a3a.js", "/adhan-home-app/_expo/static/js/web/[key]-2a5f6e54ca014e8bf6d22d5f4bd05121.js", "/adhan-home-app/_expo/static/js/web/[kind]-dea323deb0c92d19a478277699c47bfb.js", "/adhan-home-app/_expo/static/js/web/[lesson]-bac34bfcf66c8ec2aa58007d2f30522f.js", "/adhan-home-app/_expo/static/js/web/[n]-d78bf08a9fab3b56fe119255b600fef8.js", "/adhan-home-app/_expo/static/js/web/[page]-dc4c1b290df26cc4e3cb116fbb9689d9.js", "/adhan-home-app/_expo/static/js/web/[set]-4181f8cf3d63e4ca6be39b6358aceea0.js", "/adhan-home-app/_expo/static/js/web/[surah]-2f5bf596aa9709bc63e2d3986e93db20.js", "/adhan-home-app/_expo/static/js/web/[surah]-35ad8fe5fa4a7415738fe8b1fcf65160.js", "/adhan-home-app/_expo/static/js/web/[surah]-b380bc0a16f83e744e3316878ad8197a.js", "/adhan-home-app/_expo/static/js/web/[surah]-b3be199ac541705b16b9d0a2fa2961c8.js", "/adhan-home-app/_expo/static/js/web/__common-279740765d174aa92ef30e642e19ba05.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-7cc9ab0a39ffa2a610a09d5e715ee81b.js", "/adhan-home-app/_expo/static/js/web/_layout-b6ea4c4c320574613e5e9c1d3e5b1350.js", "/adhan-home-app/_expo/static/js/web/accessibility-c5edff08bd31f6005f97f3cfac1cd8bf.js", "/adhan-home-app/_expo/static/js/web/account-a7baa7897426a635c0324118bfdc79fd.js", "/adhan-home-app/_expo/static/js/web/admin-7d16a3e69e00940370b5a2a982235a04.js", "/adhan-home-app/_expo/static/js/web/ask-9f7491f37cf5df838765b5c6b20f3683.js", "/adhan-home-app/_expo/static/js/web/book-6686ccc5b2469f11fed2c3c6a9220876.js", "/adhan-home-app/_expo/static/js/web/calendar-4e52e4ec99b54d358579b7164b787df3.js", "/adhan-home-app/_expo/static/js/web/check-28de4dbbca1807d96d0c092ab959a961.js", "/adhan-home-app/_expo/static/js/web/claim-a59272e2124a4212dd57963aca838c2f.js", "/adhan-home-app/_expo/static/js/web/costs-12f3e3ff0a3d3649289a616f483c772e.js", "/adhan-home-app/_expo/static/js/web/dates-26d92f6f1a5916b34ba6295509c634e4.js", "/adhan-home-app/_expo/static/js/web/discover-3d00627b88aded5ef2ef74580656a5f4.js", "/adhan-home-app/_expo/static/js/web/duas-6762a082b1e609e1741daa71b38bb174.js", "/adhan-home-app/_expo/static/js/web/edit-5e343ab4c6d90cf81de30234c8a4ea9e.js", "/adhan-home-app/_expo/static/js/web/eleven-5cdeee3f011190eabbc6d0f179744730.js", "/adhan-home-app/_expo/static/js/web/entry-abc50d9c768cdb9db4f4eec6d401b28a.js", "/adhan-home-app/_expo/static/js/web/events-353faa67e169b625234fee5fd29eaa42.js", "/adhan-home-app/_expo/static/js/web/explore-25be3c6b4c271b2ab17e73d36f3b4515.js", "/adhan-home-app/_expo/static/js/web/features-dcd2e8a6095e5e4d215112a76dfa3e3b.js", "/adhan-home-app/_expo/static/js/web/feedback-b65738d68d7925de68ed3075089d1c4b.js", "/adhan-home-app/_expo/static/js/web/full-a0f6cfae0cd7ecf06ea5ff5d0c1cbab1.js", "/adhan-home-app/_expo/static/js/web/glyphs-6160876a626d3b3f15aaae3343a4fbaf.js", "/adhan-home-app/_expo/static/js/web/hadith-6028c549c0b8c3208e70f924c0432823.js", "/adhan-home-app/_expo/static/js/web/hajj-f8fbc03a7efa1cb4d8230d2524cb05b6.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-111e73bcc7a7bfccbc5ba3686fd02aca.js", "/adhan-home-app/_expo/static/js/web/inbox-a9ba8b8c6a45dc71d862532cd43024f6.js", "/adhan-home-app/_expo/static/js/web/index-213ef7405d3940af9cd3a4831bfedbe2.js", "/adhan-home-app/_expo/static/js/web/index-37b499f202333865489f7dad7cbc57b4.js", "/adhan-home-app/_expo/static/js/web/index-3f33fcb9101bf4ea730f4bfd736dc5c1.js", "/adhan-home-app/_expo/static/js/web/index-501de82483eeac06e635d71955f9b28f.js", "/adhan-home-app/_expo/static/js/web/index-54460055e626af7df17747931d6c6de0.js", "/adhan-home-app/_expo/static/js/web/index-598b0f4be32821bec083c0e0e4f02074.js", "/adhan-home-app/_expo/static/js/web/index-62ad3f1ad1c5c4cd8482913bba59f8e3.js", "/adhan-home-app/_expo/static/js/web/index-6a057802ff1b0627a18125069b9a9b17.js", "/adhan-home-app/_expo/static/js/web/index-8a27ce4c5654fb255783b06f3e858ad5.js", "/adhan-home-app/_expo/static/js/web/index-8e371f0500ef76b9cefb3908b51784f7.js", "/adhan-home-app/_expo/static/js/web/index-94d5e394a5894e4afb9994693693cd5e.js", "/adhan-home-app/_expo/static/js/web/index-a321d8ed49d1362a400350cd8029d36f.js", "/adhan-home-app/_expo/static/js/web/index-be06ab44b3a8a7a0d6a76bbd9fb18a99.js", "/adhan-home-app/_expo/static/js/web/index-c2a4b4a98a77ebb6f0076042a3836737.js", "/adhan-home-app/_expo/static/js/web/index-d1500d7123858c0922e974ec7a8e8672.js", "/adhan-home-app/_expo/static/js/web/index-f016e4d1c27d1c6a2934047605785f6a.js", "/adhan-home-app/_expo/static/js/web/install-700f86e13582d4d4487f98d306203060.js", "/adhan-home-app/_expo/static/js/web/itinerary-2c5bd6baff2b31b79d0a725ac4ae7ff2.js", "/adhan-home-app/_expo/static/js/web/kalimas-6494d0931e182b284c647ab625de50b2.js", "/adhan-home-app/_expo/static/js/web/learn-3cbca4807413a10f8a11ce89bbf0852a.js", "/adhan-home-app/_expo/static/js/web/library-0d76fa592de26a636cbabdde13b71521.js", "/adhan-home-app/_expo/static/js/web/live-25a3793c6097eceb7d430be389fa807e.js", "/adhan-home-app/_expo/static/js/web/location-4dfc4ac0d9328d3d317c5501f531046f.js", "/adhan-home-app/_expo/static/js/web/me-a4946be808bdc2e1b1f40afba3079717.js", "/adhan-home-app/_expo/static/js/web/method-89df588a6c88348c0076c30b3a9fbf27.js", "/adhan-home-app/_expo/static/js/web/mictest-c60edd66b141246f45e3be99ca8d8917.js", "/adhan-home-app/_expo/static/js/web/mosques-7bd97d72e692cb635771dd452e493ab9.js", "/adhan-home-app/_expo/static/js/web/notifications-19a31c0be9b51619832f227123812172.js", "/adhan-home-app/_expo/static/js/web/organizer-ba29a31443fd8f727fc5fbccc02a0a1d.js", "/adhan-home-app/_expo/static/js/web/packing-2bfb7441cfef82330aac2aa03efebb22.js", "/adhan-home-app/_expo/static/js/web/places-515c3d80c7bbef763c160ffba78f8a85.js", "/adhan-home-app/_expo/static/js/web/plan-124e6824bca58c08fb3e067a33113267.js", "/adhan-home-app/_expo/static/js/web/plan-4316a5bf208dc063de7a9e0b62a9dd83.js", "/adhan-home-app/_expo/static/js/web/plans-ecc7d2481b82d75571763a93d1ab814d.js", "/adhan-home-app/_expo/static/js/web/preferences-e6eadafb9593b3c12aec13346f1a1e3f.js", "/adhan-home-app/_expo/static/js/web/premium-93e7080426196ba84f7f900715829607.js", "/adhan-home-app/_expo/static/js/web/privacy-bc5fa96d184a6954fa2d9ee3e35c574e.js", "/adhan-home-app/_expo/static/js/web/prophets-3ebdd1bd7e9ea4e4b9584d08bd9ebb12.js", "/adhan-home-app/_expo/static/js/web/qibla-c2682b33343c8db78ad8eb294e394564.js", "/adhan-home-app/_expo/static/js/web/quiz-1eafd2194226d424dbb2d51f796e1a73.js", "/adhan-home-app/_expo/static/js/web/quran-183288f492827e54c5c96392df11a75f.js", "/adhan-home-app/_expo/static/js/web/quran-search-c9cf17138de62972346b8b6a1f8cdcf8.js", "/adhan-home-app/_expo/static/js/web/ramadan-ed0e2cd579c7b814bc57611186e3f46c.js", "/adhan-home-app/_expo/static/js/web/record-9150f411c2ca21127c0844c279b5696b.js", "/adhan-home-app/_expo/static/js/web/saved-b526f75edcb64e6a726e8246b512d6e3.js", "/adhan-home-app/_expo/static/js/web/search-1712968b0385cd8d8c3eced9e6228bac.js", "/adhan-home-app/_expo/static/js/web/seerah-b5f89e95a36a3fa1fa3a8e682489547c.js", "/adhan-home-app/_expo/static/js/web/selftest-e3ae431b52d3bccf170a60a5e582a5e2.js", "/adhan-home-app/_expo/static/js/web/settings-4fbd6ffbd667bfb8dc49037ee9825693.js", "/adhan-home-app/_expo/static/js/web/sheikhs-9d2630a1e51d444b71ac398262dc2fb1.js", "/adhan-home-app/_expo/static/js/web/sira-da1890083c4fc90da9e9264c04306d2c.js", "/adhan-home-app/_expo/static/js/web/sources-fe78e3600b058569cd1ff81072bfdce9.js", "/adhan-home-app/_expo/static/js/web/speakers-2cfaec3a5155d4c3de60e94c958fda59.js", "/adhan-home-app/_expo/static/js/web/terms-386e87a2cb2abddbbfd6bc4c71429565.js", "/adhan-home-app/_expo/static/js/web/today-00eee3fae12d216d16be994dffa99dc5.js", "/adhan-home-app/_expo/static/js/web/tour-52b9f5d9db5ef11cbfb7c5c02bcaf5ba.js", "/adhan-home-app/_expo/static/js/web/travel-f20106b00d607be70838ff7adc0d9134.js", "/adhan-home-app/_expo/static/js/web/trip-0d3fcb47942a566bbe9134bb770a2c0c.js", "/adhan-home-app/_expo/static/js/web/visa-8eb69fc7aaab63b8e9c2096088a2a80a.js", "/adhan-home-app/_expo/static/js/web/voice-29052c6bbdae7e5421656eee506141d8.js", "/adhan-home-app/_expo/static/js/web/wallpapers-8db42a9285c859f2396dddd9b18bed7f.js", "/adhan-home-app/_expo/static/js/web/welcome-3613b215fb2113893b2cec210d723352.js", "/adhan-home-app/_expo/static/js/web/zakat-0130c35b0bc18b224419866af80c0fdf.js"];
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
