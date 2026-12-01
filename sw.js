// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v124';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/LeafletMap-ca3df5138ad9dcb50691b7a36b15a4a1.js", "/adhan-home-app/_expo/static/js/web/[ch]-871fdac58bdf5b191f7eb033a38a1412.js", "/adhan-home-app/_expo/static/js/web/[ch]-b2808136fbdf975c58e3d0f913e2ddee.js", "/adhan-home-app/_expo/static/js/web/[id]-00ef1e90f01f1ff98533309d5b10f286.js", "/adhan-home-app/_expo/static/js/web/[id]-2218ae47bfd1de06ad1aa1663c48654a.js", "/adhan-home-app/_expo/static/js/web/[id]-3c7578f222c3d2feae3e0159704ede69.js", "/adhan-home-app/_expo/static/js/web/[id]-95afbb3b5645e70fea0e4dc4f3226869.js", "/adhan-home-app/_expo/static/js/web/[id]-e544dcefa846bd0e897ecd5b4c8cef4d.js", "/adhan-home-app/_expo/static/js/web/[id]-fde9cb289c60a404ee2c46f229d857be.js", "/adhan-home-app/_expo/static/js/web/[key]-3d42c9a53dc49fd7ce872d8cbf0fb5d7.js", "/adhan-home-app/_expo/static/js/web/[kind]-f175e20b03757377cff256e31192ecfe.js", "/adhan-home-app/_expo/static/js/web/[lesson]-6f5348a9abc2f1457a3712d9c644e5ed.js", "/adhan-home-app/_expo/static/js/web/[n]-98a599b97373a924bde2216ed1dd90ea.js", "/adhan-home-app/_expo/static/js/web/[page]-65c5cf3402a30b7118fad43acc45d17a.js", "/adhan-home-app/_expo/static/js/web/[set]-4181f8cf3d63e4ca6be39b6358aceea0.js", "/adhan-home-app/_expo/static/js/web/[surah]-260c4daed2e4d2d917e48c5c51312af6.js", "/adhan-home-app/_expo/static/js/web/[surah]-b23485d86046266b62d2d53d8dd5cacc.js", "/adhan-home-app/_expo/static/js/web/[surah]-ed3f2eb49d4ceef410979641229e43c6.js", "/adhan-home-app/_expo/static/js/web/[surah]-f98d15d8d79b18e27717c9c845cdad26.js", "/adhan-home-app/_expo/static/js/web/__common-be67a429211032890711fede0d8df82e.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-7cc9ab0a39ffa2a610a09d5e715ee81b.js", "/adhan-home-app/_expo/static/js/web/_layout-b6ea4c4c320574613e5e9c1d3e5b1350.js", "/adhan-home-app/_expo/static/js/web/accessibility-c5edff08bd31f6005f97f3cfac1cd8bf.js", "/adhan-home-app/_expo/static/js/web/account-a7baa7897426a635c0324118bfdc79fd.js", "/adhan-home-app/_expo/static/js/web/admin-7d16a3e69e00940370b5a2a982235a04.js", "/adhan-home-app/_expo/static/js/web/ask-9f7491f37cf5df838765b5c6b20f3683.js", "/adhan-home-app/_expo/static/js/web/book-6686ccc5b2469f11fed2c3c6a9220876.js", "/adhan-home-app/_expo/static/js/web/calendar-1ca4b3fa171a8320791ce840b88a7031.js", "/adhan-home-app/_expo/static/js/web/check-2d5d399a3e6b61a280d1c42de96eecfe.js", "/adhan-home-app/_expo/static/js/web/claim-1d92b1be5953ce91414bc80574004533.js", "/adhan-home-app/_expo/static/js/web/costs-d36caf87bcc4421649921310866fc569.js", "/adhan-home-app/_expo/static/js/web/dates-26d92f6f1a5916b34ba6295509c634e4.js", "/adhan-home-app/_expo/static/js/web/discover-3d00627b88aded5ef2ef74580656a5f4.js", "/adhan-home-app/_expo/static/js/web/duas-e62c0cb2f299e9b29b51e105c88e045b.js", "/adhan-home-app/_expo/static/js/web/edit-7194dc2cdefcae46cfe2c2b76c633b70.js", "/adhan-home-app/_expo/static/js/web/eleven-5cdeee3f011190eabbc6d0f179744730.js", "/adhan-home-app/_expo/static/js/web/entry-3e6cccee7e0820a6ddfc05fba5bc0f0a.js", "/adhan-home-app/_expo/static/js/web/events-f500dc1d49b7a56fda7680d3b3916759.js", "/adhan-home-app/_expo/static/js/web/explore-25be3c6b4c271b2ab17e73d36f3b4515.js", "/adhan-home-app/_expo/static/js/web/features-683523f2c9be5267e086d50ea66841e2.js", "/adhan-home-app/_expo/static/js/web/feedback-b65738d68d7925de68ed3075089d1c4b.js", "/adhan-home-app/_expo/static/js/web/full-957b492dd6b8e8bdd46713c659433915.js", "/adhan-home-app/_expo/static/js/web/glyphs-6160876a626d3b3f15aaae3343a4fbaf.js", "/adhan-home-app/_expo/static/js/web/hadith-f45486460b31097dea09e317e9008e24.js", "/adhan-home-app/_expo/static/js/web/hajj-ab2fe6d8e50777b0db591f88fd34ac2d.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-111e73bcc7a7bfccbc5ba3686fd02aca.js", "/adhan-home-app/_expo/static/js/web/inbox-a9ba8b8c6a45dc71d862532cd43024f6.js", "/adhan-home-app/_expo/static/js/web/index-11c03cebe0c4db6b9a6b574159d5fd31.js", "/adhan-home-app/_expo/static/js/web/index-213ef7405d3940af9cd3a4831bfedbe2.js", "/adhan-home-app/_expo/static/js/web/index-37b499f202333865489f7dad7cbc57b4.js", "/adhan-home-app/_expo/static/js/web/index-3f33fcb9101bf4ea730f4bfd736dc5c1.js", "/adhan-home-app/_expo/static/js/web/index-42f11aba09811a07aa895aa230639701.js", "/adhan-home-app/_expo/static/js/web/index-5d361dd6ee07ed2d08ff814953d15c89.js", "/adhan-home-app/_expo/static/js/web/index-6bb95e3aa70563b7e03dc18d428bd5a7.js", "/adhan-home-app/_expo/static/js/web/index-8e371f0500ef76b9cefb3908b51784f7.js", "/adhan-home-app/_expo/static/js/web/index-903b5570add1e5fb7ca1d735e687ae3a.js", "/adhan-home-app/_expo/static/js/web/index-9e1f7a93dd15208317ba9fd3f78dc574.js", "/adhan-home-app/_expo/static/js/web/index-9ec880d9b46ed7ac9142aea9cbbc9b6d.js", "/adhan-home-app/_expo/static/js/web/index-be06ab44b3a8a7a0d6a76bbd9fb18a99.js", "/adhan-home-app/_expo/static/js/web/index-c2a4b4a98a77ebb6f0076042a3836737.js", "/adhan-home-app/_expo/static/js/web/index-c7cee09e6c428c1ef21c870857a5b27c.js", "/adhan-home-app/_expo/static/js/web/index-db1a9b2b16aa036c15ef2966378fdeee.js", "/adhan-home-app/_expo/static/js/web/index-fa2d953597d08b1d19c692966a74367e.js", "/adhan-home-app/_expo/static/js/web/install-1e4eebc5179a48ecc92883934b7b264c.js", "/adhan-home-app/_expo/static/js/web/itinerary-51e83acf7abb9c0fa4642deb59c11c34.js", "/adhan-home-app/_expo/static/js/web/kalimas-cab159c3131d8f0c78f74d0cf23829c2.js", "/adhan-home-app/_expo/static/js/web/learn-3cbca4807413a10f8a11ce89bbf0852a.js", "/adhan-home-app/_expo/static/js/web/library-10d6c3c2f082da1b7222c6e547339b3c.js", "/adhan-home-app/_expo/static/js/web/live-488e75f3dbd11327328ac840882fb077.js", "/adhan-home-app/_expo/static/js/web/location-08cbb76e8533df57425ba3e848082fe7.js", "/adhan-home-app/_expo/static/js/web/me-a4946be808bdc2e1b1f40afba3079717.js", "/adhan-home-app/_expo/static/js/web/method-89df588a6c88348c0076c30b3a9fbf27.js", "/adhan-home-app/_expo/static/js/web/mictest-3aeb44f78c083f76020e2c2a4c6d0cb8.js", "/adhan-home-app/_expo/static/js/web/mosques-0a0990709a2d0419684e31c0b0c2358d.js", "/adhan-home-app/_expo/static/js/web/notifications-b36ad6cabb1e52e752233a2e99375529.js", "/adhan-home-app/_expo/static/js/web/organizer-ba29a31443fd8f727fc5fbccc02a0a1d.js", "/adhan-home-app/_expo/static/js/web/packing-8c7192d3d5717b8771b8bce6e4745fd0.js", "/adhan-home-app/_expo/static/js/web/places-515c3d80c7bbef763c160ffba78f8a85.js", "/adhan-home-app/_expo/static/js/web/plan-0474dc7ed19713a4fcd5fbcf09540c36.js", "/adhan-home-app/_expo/static/js/web/plan-124e6824bca58c08fb3e067a33113267.js", "/adhan-home-app/_expo/static/js/web/plans-bb13f7d02ae3bacbafbd8aa57820f04e.js", "/adhan-home-app/_expo/static/js/web/preferences-9437d56d6b6dea4f2b5c86b3648a23ab.js", "/adhan-home-app/_expo/static/js/web/premium-93e7080426196ba84f7f900715829607.js", "/adhan-home-app/_expo/static/js/web/privacy-bc5fa96d184a6954fa2d9ee3e35c574e.js", "/adhan-home-app/_expo/static/js/web/prophets-3d59037c6c7680af9f8e3d939b636e81.js", "/adhan-home-app/_expo/static/js/web/qibla-f7159b78d344f419b5ad245c7f197124.js", "/adhan-home-app/_expo/static/js/web/quiz-543f1f1e72815898aa33f9a604eac6b0.js", "/adhan-home-app/_expo/static/js/web/quran-183288f492827e54c5c96392df11a75f.js", "/adhan-home-app/_expo/static/js/web/quran-search-c9cf17138de62972346b8b6a1f8cdcf8.js", "/adhan-home-app/_expo/static/js/web/ramadan-5c6730f7e21506dbebdab653bab4bd7d.js", "/adhan-home-app/_expo/static/js/web/record-3317da292628d804b756e06ece6d6efb.js", "/adhan-home-app/_expo/static/js/web/saved-a195daff4c0242d3b9337b0443e1883e.js", "/adhan-home-app/_expo/static/js/web/search-5d1e6a95836ac05c937bd396609d88a6.js", "/adhan-home-app/_expo/static/js/web/seerah-b5f89e95a36a3fa1fa3a8e682489547c.js", "/adhan-home-app/_expo/static/js/web/selftest-7173a325b19161fa9b6daa562e7b1e77.js", "/adhan-home-app/_expo/static/js/web/settings-810fa0df275733758c602b5ebd185fec.js", "/adhan-home-app/_expo/static/js/web/sheikhs-9d2630a1e51d444b71ac398262dc2fb1.js", "/adhan-home-app/_expo/static/js/web/sira-da1890083c4fc90da9e9264c04306d2c.js", "/adhan-home-app/_expo/static/js/web/sources-f83896a20edfb04ac5eed3a8f4a31ef6.js", "/adhan-home-app/_expo/static/js/web/speakers-7a722ef32dcd057aa78f511693e2b04c.js", "/adhan-home-app/_expo/static/js/web/terms-386e87a2cb2abddbbfd6bc4c71429565.js", "/adhan-home-app/_expo/static/js/web/today-00eee3fae12d216d16be994dffa99dc5.js", "/adhan-home-app/_expo/static/js/web/tour-1082fff3a10d397d74a5cac14b1d8d49.js", "/adhan-home-app/_expo/static/js/web/travel-64f5e0c8308819d40b4195616e0de616.js", "/adhan-home-app/_expo/static/js/web/trip-687ebdb6c491ba40f8bc21177d668fd0.js", "/adhan-home-app/_expo/static/js/web/visa-c69e7a8f4f2a8bb40ab9b4a9d211fb07.js", "/adhan-home-app/_expo/static/js/web/voice-29052c6bbdae7e5421656eee506141d8.js", "/adhan-home-app/_expo/static/js/web/wallpapers-12cff172b742ea4393e1ad476459f43a.js", "/adhan-home-app/_expo/static/js/web/welcome-5930b85fcbfda3efdcb4ef1687b3206a.js", "/adhan-home-app/_expo/static/js/web/zakat-0130c35b0bc18b224419866af80c0fdf.js"];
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
