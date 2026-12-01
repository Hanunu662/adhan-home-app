// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v128';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/LeafletMap-ec3a454a3b1282c71b18799af9d84b5c.js", "/adhan-home-app/_expo/static/js/web/[ch]-50ef142ac235d27f9a6f130670177377.js", "/adhan-home-app/_expo/static/js/web/[ch]-f5d37079ca36f9852fc89b7435a57410.js", "/adhan-home-app/_expo/static/js/web/[id]-2f441dc706474e05504b24721856c8da.js", "/adhan-home-app/_expo/static/js/web/[id]-31ff215440033017d44b5e8f95ff783f.js", "/adhan-home-app/_expo/static/js/web/[id]-5741bf999dc80dc490b0557448905fec.js", "/adhan-home-app/_expo/static/js/web/[id]-8e442a5fa9352dbadd20b85ef5d1c9dd.js", "/adhan-home-app/_expo/static/js/web/[id]-95afbb3b5645e70fea0e4dc4f3226869.js", "/adhan-home-app/_expo/static/js/web/[id]-b4bd0fd7497561c3a2ee5b88864d742d.js", "/adhan-home-app/_expo/static/js/web/[key]-2e2ada179352fdb831e4591ea37599b0.js", "/adhan-home-app/_expo/static/js/web/[kind]-33a4e4a7046aff0285534332e20d4ce4.js", "/adhan-home-app/_expo/static/js/web/[lesson]-e415b83852d2be9a564d7eac5e455aef.js", "/adhan-home-app/_expo/static/js/web/[n]-935e9d540de7adad23f68448f2b49ee9.js", "/adhan-home-app/_expo/static/js/web/[page]-01dbc3d08a3970d95995196c3dbb90b4.js", "/adhan-home-app/_expo/static/js/web/[set]-4181f8cf3d63e4ca6be39b6358aceea0.js", "/adhan-home-app/_expo/static/js/web/[surah]-9fb25cf6365c0fd7db9a81681b9c9081.js", "/adhan-home-app/_expo/static/js/web/[surah]-b3345803327b896b2245d12fddff2639.js", "/adhan-home-app/_expo/static/js/web/[surah]-bb2dc8a8e0cd8d4fd454a60e698ba974.js", "/adhan-home-app/_expo/static/js/web/[surah]-eca8ad7b80356be0fc46d1bc819e9146.js", "/adhan-home-app/_expo/static/js/web/__common-f533d8ca14beb8650f37115c15eb0900.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-7cc9ab0a39ffa2a610a09d5e715ee81b.js", "/adhan-home-app/_expo/static/js/web/_layout-b6ea4c4c320574613e5e9c1d3e5b1350.js", "/adhan-home-app/_expo/static/js/web/accessibility-c5edff08bd31f6005f97f3cfac1cd8bf.js", "/adhan-home-app/_expo/static/js/web/account-a7baa7897426a635c0324118bfdc79fd.js", "/adhan-home-app/_expo/static/js/web/admin-7d16a3e69e00940370b5a2a982235a04.js", "/adhan-home-app/_expo/static/js/web/ask-f3a2d0f8eb738e3c9e3ee8f4662d4c32.js", "/adhan-home-app/_expo/static/js/web/book-6686ccc5b2469f11fed2c3c6a9220876.js", "/adhan-home-app/_expo/static/js/web/calendar-c3949d69d9c5316b004c87a10754f8fb.js", "/adhan-home-app/_expo/static/js/web/check-4f9a9fdc63e6ceb187a65475f879447f.js", "/adhan-home-app/_expo/static/js/web/claim-f224a3f1889f8fe01aef620b06e03c07.js", "/adhan-home-app/_expo/static/js/web/costs-f6ed6690c9a23b8aa0aa2e67bbe3943a.js", "/adhan-home-app/_expo/static/js/web/dates-26d92f6f1a5916b34ba6295509c634e4.js", "/adhan-home-app/_expo/static/js/web/discover-3d00627b88aded5ef2ef74580656a5f4.js", "/adhan-home-app/_expo/static/js/web/duas-27569a305d393fccad331718ca9b629c.js", "/adhan-home-app/_expo/static/js/web/edit-e0937d73c0d87dc54164f3277858b4ac.js", "/adhan-home-app/_expo/static/js/web/eleven-5cdeee3f011190eabbc6d0f179744730.js", "/adhan-home-app/_expo/static/js/web/entry-0a46f54ad41281e5cbeb763342d0dbe4.js", "/adhan-home-app/_expo/static/js/web/events-18eae93ec1409708eb309694df8340ed.js", "/adhan-home-app/_expo/static/js/web/explore-25be3c6b4c271b2ab17e73d36f3b4515.js", "/adhan-home-app/_expo/static/js/web/features-09d5babc10758d990d125c32cf6403f8.js", "/adhan-home-app/_expo/static/js/web/feedback-b65738d68d7925de68ed3075089d1c4b.js", "/adhan-home-app/_expo/static/js/web/full-fbae33499f3010ca98e66bbdf82133cb.js", "/adhan-home-app/_expo/static/js/web/glyphs-adfdefbe106ac87489f2ba6c8365c7ef.js", "/adhan-home-app/_expo/static/js/web/hadith-0b87f1494698ed27bac347a30fbac402.js", "/adhan-home-app/_expo/static/js/web/hajj-5a6e6c7d2562c70b7ba54646cdde6956.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-b8fdb8afe0891f9c14b3c6d27cb1e4ad.js", "/adhan-home-app/_expo/static/js/web/inbox-a9ba8b8c6a45dc71d862532cd43024f6.js", "/adhan-home-app/_expo/static/js/web/index-0a4b39e5d0bb9611f0b4124d04c29a11.js", "/adhan-home-app/_expo/static/js/web/index-0e1d472dc5d09333677a47842d5b77b6.js", "/adhan-home-app/_expo/static/js/web/index-15e2f1de3e581b0ff1657c330d3d7a09.js", "/adhan-home-app/_expo/static/js/web/index-24a5614f3e96828885f4616ae0125f1e.js", "/adhan-home-app/_expo/static/js/web/index-2a298715ca0540b504795b2acb561aea.js", "/adhan-home-app/_expo/static/js/web/index-3b2e1aded5f0f2997ab13c6abf52c040.js", "/adhan-home-app/_expo/static/js/web/index-3f33fcb9101bf4ea730f4bfd736dc5c1.js", "/adhan-home-app/_expo/static/js/web/index-6762c8d86477528340f2351c913d14c3.js", "/adhan-home-app/_expo/static/js/web/index-79280be0ded48560a35f0e2c5e0fad9b.js", "/adhan-home-app/_expo/static/js/web/index-8e371f0500ef76b9cefb3908b51784f7.js", "/adhan-home-app/_expo/static/js/web/index-a62e846e0638620cedd4f7ec04e7e375.js", "/adhan-home-app/_expo/static/js/web/index-b2d5ee786b9f454fa89bac39165934bb.js", "/adhan-home-app/_expo/static/js/web/index-b4c881526aceffc06a89cd92760cc09e.js", "/adhan-home-app/_expo/static/js/web/index-be06ab44b3a8a7a0d6a76bbd9fb18a99.js", "/adhan-home-app/_expo/static/js/web/index-c2a4b4a98a77ebb6f0076042a3836737.js", "/adhan-home-app/_expo/static/js/web/index-eb7ed869e685964faf98766e359e9eda.js", "/adhan-home-app/_expo/static/js/web/install-291a4b49c93fb08905322724f3942711.js", "/adhan-home-app/_expo/static/js/web/itinerary-3261d0e71175a4f0182df1d2f18f1c1f.js", "/adhan-home-app/_expo/static/js/web/kalimas-c59ac65c0621ec75874adf9959752a4d.js", "/adhan-home-app/_expo/static/js/web/learn-3cbca4807413a10f8a11ce89bbf0852a.js", "/adhan-home-app/_expo/static/js/web/library-7a99dc9ff44c73f909832b3a51288133.js", "/adhan-home-app/_expo/static/js/web/live-f69af3436eb7cba9258ac254abe65522.js", "/adhan-home-app/_expo/static/js/web/location-8275f21476237869fbd7280ad011736c.js", "/adhan-home-app/_expo/static/js/web/me-a4946be808bdc2e1b1f40afba3079717.js", "/adhan-home-app/_expo/static/js/web/method-89df588a6c88348c0076c30b3a9fbf27.js", "/adhan-home-app/_expo/static/js/web/mictest-84fe808a2c1d893641a6637b80cdadf9.js", "/adhan-home-app/_expo/static/js/web/mosques-fc44b80e0198bebab8d1b05905b3b8a1.js", "/adhan-home-app/_expo/static/js/web/notifications-64322b54d91aacd4512a910611db4365.js", "/adhan-home-app/_expo/static/js/web/organizer-ba29a31443fd8f727fc5fbccc02a0a1d.js", "/adhan-home-app/_expo/static/js/web/packing-c38f6e764c7080f3530ad7e2097e7d93.js", "/adhan-home-app/_expo/static/js/web/places-a128496911fbb5e28c3f52523ad7566b.js", "/adhan-home-app/_expo/static/js/web/plan-a892bb5de491750e568c35ff8c1933ce.js", "/adhan-home-app/_expo/static/js/web/plan-ebd4d273ca03d605c348b6856606fe0b.js", "/adhan-home-app/_expo/static/js/web/plans-e01820a49a0cda780b64945ecf7eaf06.js", "/adhan-home-app/_expo/static/js/web/preferences-577a2fc0386698e18b67f70904461ce3.js", "/adhan-home-app/_expo/static/js/web/premium-93e7080426196ba84f7f900715829607.js", "/adhan-home-app/_expo/static/js/web/privacy-bc5fa96d184a6954fa2d9ee3e35c574e.js", "/adhan-home-app/_expo/static/js/web/prophets-771b7d8d68faafa5890422357d30757a.js", "/adhan-home-app/_expo/static/js/web/qibla-07d7826ae992b437c17db4af9755dbb0.js", "/adhan-home-app/_expo/static/js/web/quiz-80620942b7be7cc8b969b7e492374479.js", "/adhan-home-app/_expo/static/js/web/quran-183288f492827e54c5c96392df11a75f.js", "/adhan-home-app/_expo/static/js/web/quran-search-f93d405f1b956b1e61b2d383030bdbca.js", "/adhan-home-app/_expo/static/js/web/ramadan-0bd78fca398f194ed7a27c91b1487944.js", "/adhan-home-app/_expo/static/js/web/record-efef1f3c2eb619b6dc678a2228bf532a.js", "/adhan-home-app/_expo/static/js/web/saved-433cbf46a60d3f12acf6a028d566c989.js", "/adhan-home-app/_expo/static/js/web/search-2f0d9e41c900991767e2767eec2485be.js", "/adhan-home-app/_expo/static/js/web/seerah-9226b58ce689ea913c9e4130d33f5d56.js", "/adhan-home-app/_expo/static/js/web/selftest-b9f7d6d5190eeb4a9f1eeb11f22a8fe0.js", "/adhan-home-app/_expo/static/js/web/settings-129d81b3ff35440d21cdcfeffeb5fc63.js", "/adhan-home-app/_expo/static/js/web/sheikhs-9d2630a1e51d444b71ac398262dc2fb1.js", "/adhan-home-app/_expo/static/js/web/sira-7cfe61d2861d0b279deb132ec2f165f9.js", "/adhan-home-app/_expo/static/js/web/sources-995098fa1b016f7baf39f07c834ca267.js", "/adhan-home-app/_expo/static/js/web/speakers-132c803153c40ee027742d54f29a2535.js", "/adhan-home-app/_expo/static/js/web/terms-386e87a2cb2abddbbfd6bc4c71429565.js", "/adhan-home-app/_expo/static/js/web/today-00eee3fae12d216d16be994dffa99dc5.js", "/adhan-home-app/_expo/static/js/web/tour-ec8704872c96a3ea07cd47800114dbde.js", "/adhan-home-app/_expo/static/js/web/travel-acd1628d63a04fe7d296745eff24732d.js", "/adhan-home-app/_expo/static/js/web/trip-4419609f7194b9a17efe833509e9d1b4.js", "/adhan-home-app/_expo/static/js/web/visa-dd4fefaf69e744230472b717df53515d.js", "/adhan-home-app/_expo/static/js/web/voice-29052c6bbdae7e5421656eee506141d8.js", "/adhan-home-app/_expo/static/js/web/wallpapers-87dc5d039c1f7076782c66ab1a7d4ee9.js", "/adhan-home-app/_expo/static/js/web/welcome-3747067626fd5cbc4a8bf8d29ab3d70b.js", "/adhan-home-app/_expo/static/js/web/zakat-0130c35b0bc18b224419866af80c0fdf.js"];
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
