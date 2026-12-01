// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v127';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/LeafletMap-ca3df5138ad9dcb50691b7a36b15a4a1.js", "/adhan-home-app/_expo/static/js/web/[ch]-50ef142ac235d27f9a6f130670177377.js", "/adhan-home-app/_expo/static/js/web/[ch]-f5d37079ca36f9852fc89b7435a57410.js", "/adhan-home-app/_expo/static/js/web/[id]-2218ae47bfd1de06ad1aa1663c48654a.js", "/adhan-home-app/_expo/static/js/web/[id]-8e442a5fa9352dbadd20b85ef5d1c9dd.js", "/adhan-home-app/_expo/static/js/web/[id]-95afbb3b5645e70fea0e4dc4f3226869.js", "/adhan-home-app/_expo/static/js/web/[id]-a3fd79122007448802e99705e54984cf.js", "/adhan-home-app/_expo/static/js/web/[id]-b14ce790af6b8555d62e95172edaa6ac.js", "/adhan-home-app/_expo/static/js/web/[id]-ff6b2893121ea8d874d738bf86738592.js", "/adhan-home-app/_expo/static/js/web/[key]-1445b71653d7c22b99106f2aa8d70cba.js", "/adhan-home-app/_expo/static/js/web/[kind]-33a4e4a7046aff0285534332e20d4ce4.js", "/adhan-home-app/_expo/static/js/web/[lesson]-e415b83852d2be9a564d7eac5e455aef.js", "/adhan-home-app/_expo/static/js/web/[n]-7833d105635b9257b40d2cadf6ee04f1.js", "/adhan-home-app/_expo/static/js/web/[page]-7f3b12c4dea089e13f0e5843211c5337.js", "/adhan-home-app/_expo/static/js/web/[set]-4181f8cf3d63e4ca6be39b6358aceea0.js", "/adhan-home-app/_expo/static/js/web/[surah]-8dd1041821c2f5881941a6334da07f73.js", "/adhan-home-app/_expo/static/js/web/[surah]-b3345803327b896b2245d12fddff2639.js", "/adhan-home-app/_expo/static/js/web/[surah]-c83a1c627d8cb71a8a67dc5caf891e05.js", "/adhan-home-app/_expo/static/js/web/[surah]-e4624f6b50330faa5015dd4136e5725a.js", "/adhan-home-app/_expo/static/js/web/__common-5207aab031d1e22e244ac2cf70685785.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-7cc9ab0a39ffa2a610a09d5e715ee81b.js", "/adhan-home-app/_expo/static/js/web/_layout-b6ea4c4c320574613e5e9c1d3e5b1350.js", "/adhan-home-app/_expo/static/js/web/accessibility-c5edff08bd31f6005f97f3cfac1cd8bf.js", "/adhan-home-app/_expo/static/js/web/account-a7baa7897426a635c0324118bfdc79fd.js", "/adhan-home-app/_expo/static/js/web/admin-7d16a3e69e00940370b5a2a982235a04.js", "/adhan-home-app/_expo/static/js/web/ask-f3a2d0f8eb738e3c9e3ee8f4662d4c32.js", "/adhan-home-app/_expo/static/js/web/book-6686ccc5b2469f11fed2c3c6a9220876.js", "/adhan-home-app/_expo/static/js/web/calendar-c3949d69d9c5316b004c87a10754f8fb.js", "/adhan-home-app/_expo/static/js/web/check-4f9a9fdc63e6ceb187a65475f879447f.js", "/adhan-home-app/_expo/static/js/web/claim-1c07dd5f5c8e2928f35664a0da3b2790.js", "/adhan-home-app/_expo/static/js/web/costs-d31dd7534c0fc889617b407f3e9fc444.js", "/adhan-home-app/_expo/static/js/web/dates-26d92f6f1a5916b34ba6295509c634e4.js", "/adhan-home-app/_expo/static/js/web/discover-3d00627b88aded5ef2ef74580656a5f4.js", "/adhan-home-app/_expo/static/js/web/duas-27569a305d393fccad331718ca9b629c.js", "/adhan-home-app/_expo/static/js/web/edit-e0937d73c0d87dc54164f3277858b4ac.js", "/adhan-home-app/_expo/static/js/web/eleven-5cdeee3f011190eabbc6d0f179744730.js", "/adhan-home-app/_expo/static/js/web/entry-b567bdd71b0e81c008262ceff6946034.js", "/adhan-home-app/_expo/static/js/web/events-18eae93ec1409708eb309694df8340ed.js", "/adhan-home-app/_expo/static/js/web/explore-25be3c6b4c271b2ab17e73d36f3b4515.js", "/adhan-home-app/_expo/static/js/web/features-09d5babc10758d990d125c32cf6403f8.js", "/adhan-home-app/_expo/static/js/web/feedback-b65738d68d7925de68ed3075089d1c4b.js", "/adhan-home-app/_expo/static/js/web/full-3c8244d2cda51bdc9df3402f89e319c6.js", "/adhan-home-app/_expo/static/js/web/glyphs-6160876a626d3b3f15aaae3343a4fbaf.js", "/adhan-home-app/_expo/static/js/web/hadith-0b87f1494698ed27bac347a30fbac402.js", "/adhan-home-app/_expo/static/js/web/hajj-5a6e6c7d2562c70b7ba54646cdde6956.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-111e73bcc7a7bfccbc5ba3686fd02aca.js", "/adhan-home-app/_expo/static/js/web/inbox-a9ba8b8c6a45dc71d862532cd43024f6.js", "/adhan-home-app/_expo/static/js/web/index-0a4b39e5d0bb9611f0b4124d04c29a11.js", "/adhan-home-app/_expo/static/js/web/index-15e2f1de3e581b0ff1657c330d3d7a09.js", "/adhan-home-app/_expo/static/js/web/index-198d40ac5900dca86285a833f287d033.js", "/adhan-home-app/_expo/static/js/web/index-24a5614f3e96828885f4616ae0125f1e.js", "/adhan-home-app/_expo/static/js/web/index-31c4e7b7ab62453a3b505f0089dbab93.js", "/adhan-home-app/_expo/static/js/web/index-3f33fcb9101bf4ea730f4bfd736dc5c1.js", "/adhan-home-app/_expo/static/js/web/index-4e84dfc6e59164b9f38f8a4340164ae9.js", "/adhan-home-app/_expo/static/js/web/index-6c49421da8509c72318171445bf0cab5.js", "/adhan-home-app/_expo/static/js/web/index-8e371f0500ef76b9cefb3908b51784f7.js", "/adhan-home-app/_expo/static/js/web/index-9d18437b5a179f05a77bd1e63578a7ef.js", "/adhan-home-app/_expo/static/js/web/index-a62e846e0638620cedd4f7ec04e7e375.js", "/adhan-home-app/_expo/static/js/web/index-b4c881526aceffc06a89cd92760cc09e.js", "/adhan-home-app/_expo/static/js/web/index-be06ab44b3a8a7a0d6a76bbd9fb18a99.js", "/adhan-home-app/_expo/static/js/web/index-c2a4b4a98a77ebb6f0076042a3836737.js", "/adhan-home-app/_expo/static/js/web/index-d2292f545c09aa5c7d41ddc314e00eea.js", "/adhan-home-app/_expo/static/js/web/index-eb7ed869e685964faf98766e359e9eda.js", "/adhan-home-app/_expo/static/js/web/install-291a4b49c93fb08905322724f3942711.js", "/adhan-home-app/_expo/static/js/web/itinerary-841bb356f80dc559ae474633960b4221.js", "/adhan-home-app/_expo/static/js/web/kalimas-c59ac65c0621ec75874adf9959752a4d.js", "/adhan-home-app/_expo/static/js/web/learn-3cbca4807413a10f8a11ce89bbf0852a.js", "/adhan-home-app/_expo/static/js/web/library-f93dae78d682004222f94b362ffc3b05.js", "/adhan-home-app/_expo/static/js/web/live-fe45b928b0c6e0b67f6f6bdb54026e23.js", "/adhan-home-app/_expo/static/js/web/location-3fb2f277fd43176f7d80aa77a7da7a13.js", "/adhan-home-app/_expo/static/js/web/me-a4946be808bdc2e1b1f40afba3079717.js", "/adhan-home-app/_expo/static/js/web/method-89df588a6c88348c0076c30b3a9fbf27.js", "/adhan-home-app/_expo/static/js/web/mictest-7bb968a99ca0c4b6ecc913e9df511a55.js", "/adhan-home-app/_expo/static/js/web/mosques-518f2be042f6567f69cbbb9f38aa8b65.js", "/adhan-home-app/_expo/static/js/web/notifications-cdea842782ebd6b5b6cb67688a35437d.js", "/adhan-home-app/_expo/static/js/web/organizer-ba29a31443fd8f727fc5fbccc02a0a1d.js", "/adhan-home-app/_expo/static/js/web/packing-9c52197e75be788b887156c7fbfb4c15.js", "/adhan-home-app/_expo/static/js/web/places-9457f67c5a675f2f32dc35ff7f0df420.js", "/adhan-home-app/_expo/static/js/web/plan-a892bb5de491750e568c35ff8c1933ce.js", "/adhan-home-app/_expo/static/js/web/plan-fde4fb9e429b172755a1b5d5086487f8.js", "/adhan-home-app/_expo/static/js/web/plans-1ff3afedaeb7600382ca0110b1d8a9d0.js", "/adhan-home-app/_expo/static/js/web/preferences-1fb4f7bf717a06352ed5e4723aa9d2c5.js", "/adhan-home-app/_expo/static/js/web/premium-93e7080426196ba84f7f900715829607.js", "/adhan-home-app/_expo/static/js/web/privacy-bc5fa96d184a6954fa2d9ee3e35c574e.js", "/adhan-home-app/_expo/static/js/web/prophets-29bb15609bb02ba180b31e9cef8f5fde.js", "/adhan-home-app/_expo/static/js/web/qibla-69a6382eedd8ef2449682f760273413b.js", "/adhan-home-app/_expo/static/js/web/quiz-b79589039d0540dadaafea527ca3cd78.js", "/adhan-home-app/_expo/static/js/web/quran-183288f492827e54c5c96392df11a75f.js", "/adhan-home-app/_expo/static/js/web/quran-search-f93d405f1b956b1e61b2d383030bdbca.js", "/adhan-home-app/_expo/static/js/web/ramadan-e2c3a28dc3fc5811eef296194011bb6a.js", "/adhan-home-app/_expo/static/js/web/record-a0f3bf6b2f1f0c2c570855e30d85f791.js", "/adhan-home-app/_expo/static/js/web/saved-433cbf46a60d3f12acf6a028d566c989.js", "/adhan-home-app/_expo/static/js/web/search-6cc09f7f2c59b5a214cdf00794bcf169.js", "/adhan-home-app/_expo/static/js/web/seerah-9226b58ce689ea913c9e4130d33f5d56.js", "/adhan-home-app/_expo/static/js/web/selftest-32e27854cfa2e1db14e7bf375b604f94.js", "/adhan-home-app/_expo/static/js/web/settings-e2b5d9e6d084d251a37773021711a800.js", "/adhan-home-app/_expo/static/js/web/sheikhs-9d2630a1e51d444b71ac398262dc2fb1.js", "/adhan-home-app/_expo/static/js/web/sira-7cfe61d2861d0b279deb132ec2f165f9.js", "/adhan-home-app/_expo/static/js/web/sources-5321baf2183513dad843f51ff48b663c.js", "/adhan-home-app/_expo/static/js/web/speakers-faf1fecc076e9ded37c204b369a28578.js", "/adhan-home-app/_expo/static/js/web/terms-386e87a2cb2abddbbfd6bc4c71429565.js", "/adhan-home-app/_expo/static/js/web/today-00eee3fae12d216d16be994dffa99dc5.js", "/adhan-home-app/_expo/static/js/web/tour-e35160105eaf89fd97f6f0d1b24052b8.js", "/adhan-home-app/_expo/static/js/web/travel-78d8b789189adde8b179d8e788106a58.js", "/adhan-home-app/_expo/static/js/web/trip-3a2e376b630792044bf032bda4b974af.js", "/adhan-home-app/_expo/static/js/web/visa-bdc6a7addeac0311d38fd12a1da26a06.js", "/adhan-home-app/_expo/static/js/web/voice-29052c6bbdae7e5421656eee506141d8.js", "/adhan-home-app/_expo/static/js/web/wallpapers-87dc5d039c1f7076782c66ab1a7d4ee9.js", "/adhan-home-app/_expo/static/js/web/welcome-08242ddc8ba283e21f41d4ce604f0403.js", "/adhan-home-app/_expo/static/js/web/zakat-0130c35b0bc18b224419866af80c0fdf.js"];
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
