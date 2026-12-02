// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v150';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/+not-found-9d242d3e97ac15a80bb533e648ed5052.js", "/adhan-home-app/_expo/static/js/web/LeafletMap-566a11ca4bbcf998bd1815695f23a0c3.js", "/adhan-home-app/_expo/static/js/web/[ch]-4cc3fb160e2fff747081dda70adbd474.js", "/adhan-home-app/_expo/static/js/web/[ch]-7e65ac6597fad55c860a84d7ca4fafa1.js", "/adhan-home-app/_expo/static/js/web/[id]-089ca2221947e43a4b5d5436668ce314.js", "/adhan-home-app/_expo/static/js/web/[id]-20c44bccaacb77452f7ea71406f96984.js", "/adhan-home-app/_expo/static/js/web/[id]-4d3bb4ad1839bd8b4c45e66eca1c6ddd.js", "/adhan-home-app/_expo/static/js/web/[id]-778533ad39fd46507ec2fe506e93cbf8.js", "/adhan-home-app/_expo/static/js/web/[id]-81f81ef380e709470b3fffcc9cab746b.js", "/adhan-home-app/_expo/static/js/web/[key]-799687d17d29573211bf7e010da36fbf.js", "/adhan-home-app/_expo/static/js/web/[kind]-9064fcb04da4f2537439103f7c20f885.js", "/adhan-home-app/_expo/static/js/web/[lesson]-518d71be6ed61cd2c349e4f0766dfe54.js", "/adhan-home-app/_expo/static/js/web/[lesson]-591a46be47ad4562af353179f52c944b.js", "/adhan-home-app/_expo/static/js/web/[n]-8db4f6b09666ea2a9f6f085accd5c65e.js", "/adhan-home-app/_expo/static/js/web/[page]-9fbde80d5fe346a8b41318b129d771fc.js", "/adhan-home-app/_expo/static/js/web/[set]-7587cf2c8b3dbbe4d05f39c4ec01bc8b.js", "/adhan-home-app/_expo/static/js/web/[surah]-548bf4d0e80f901e59f3f9316446fc6a.js", "/adhan-home-app/_expo/static/js/web/[surah]-593ec6e162398ae32c7743a35f466cea.js", "/adhan-home-app/_expo/static/js/web/[surah]-c27cabfc983820282393add3305c2fd1.js", "/adhan-home-app/_expo/static/js/web/[surah]-dfcd692cdd1dbcd777e9a17a6ff51c55.js", "/adhan-home-app/_expo/static/js/web/__common-7acfbe454feb272876cef6d4aa8976e1.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-52b7c9599e868658e09b5d4dbd6a6ffd.js", "/adhan-home-app/_expo/static/js/web/_layout-933bbbc961c27f30409744c3817ad50f.js", "/adhan-home-app/_expo/static/js/web/accessibility-0a6625dee275ea216ac7dfe9f2bc2280.js", "/adhan-home-app/_expo/static/js/web/account-feaf151af5c2a614f13ce7e7f7655e6f.js", "/adhan-home-app/_expo/static/js/web/admin-ea5d8b6625f6732f4c51a0cd9a957896.js", "/adhan-home-app/_expo/static/js/web/ask-c9c3e41caffd2880e69247f92cfafe62.js", "/adhan-home-app/_expo/static/js/web/book-08450541f84204bdfad76108c7b5c357.js", "/adhan-home-app/_expo/static/js/web/calendar-738741860d7759375b9e5d8584e3b8df.js", "/adhan-home-app/_expo/static/js/web/check-845269542cf95341bf4356be21973643.js", "/adhan-home-app/_expo/static/js/web/claim-ec231132d56fe80938fedf9224f29ee2.js", "/adhan-home-app/_expo/static/js/web/costs-d72224ef8dabcec63058dc2abb83b1d2.js", "/adhan-home-app/_expo/static/js/web/dates-54605bf137b0124f975b4774ceb3d348.js", "/adhan-home-app/_expo/static/js/web/discover-51a33c8ce1c93b74a214af700efbea1d.js", "/adhan-home-app/_expo/static/js/web/duas-191e69b7cb4cb0da08615f590985b54d.js", "/adhan-home-app/_expo/static/js/web/edit-176d2e007bef992093de9c3107284022.js", "/adhan-home-app/_expo/static/js/web/eleven-342db040ebe5408152e334bc92db6ec8.js", "/adhan-home-app/_expo/static/js/web/entry-ebd5298aeff2e9f862486929f46816a9.js", "/adhan-home-app/_expo/static/js/web/events-dd293de5fd7f18c23fa0ad1c4a54c6c8.js", "/adhan-home-app/_expo/static/js/web/explore-19ff0ceda93a77dddca9511c675cf1bf.js", "/adhan-home-app/_expo/static/js/web/features-6fc825579d8221a3fb1f379177a63fc8.js", "/adhan-home-app/_expo/static/js/web/feedback-4a489df7e9e413062d98784b85fba77e.js", "/adhan-home-app/_expo/static/js/web/full-d901055705a37d2e6c0df1eabd741e7a.js", "/adhan-home-app/_expo/static/js/web/glyphs-59bb96d32c8143eb0f47b061507f2260.js", "/adhan-home-app/_expo/static/js/web/hadith-603b7ef54830b5b028ce492bcbfa972b.js", "/adhan-home-app/_expo/static/js/web/hajj-8740e64d51a47f1c238e88ace9e93175.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-44ef8b4b3e855339c83d5be7687275cd.js", "/adhan-home-app/_expo/static/js/web/inbox-99a08d3dd706c39d961206bc498531b9.js", "/adhan-home-app/_expo/static/js/web/index-067f597c8171cee34759d226868ddef5.js", "/adhan-home-app/_expo/static/js/web/index-0925133f1ac9f0ebff0fcc63bb3958af.js", "/adhan-home-app/_expo/static/js/web/index-0dbfa4434d3c3e10ab9d277db1175167.js", "/adhan-home-app/_expo/static/js/web/index-0e232166ed43c7f26ee4bf73b0433df9.js", "/adhan-home-app/_expo/static/js/web/index-15b202193ea9376823fad162bbb63752.js", "/adhan-home-app/_expo/static/js/web/index-3844b1a5557339598750a56410b314db.js", "/adhan-home-app/_expo/static/js/web/index-7e2f4920ecbbe2c1fa0b4f86ffe86a7c.js", "/adhan-home-app/_expo/static/js/web/index-9bcd4c3cebe175b2c19cc7b8f1c60a2d.js", "/adhan-home-app/_expo/static/js/web/index-b7dca456daf8e0239ebb1572625741e4.js", "/adhan-home-app/_expo/static/js/web/index-c18b3b20bebb283c075fdbb91d0d4183.js", "/adhan-home-app/_expo/static/js/web/index-c8cf876ce5278fe7852da36bf9475a1a.js", "/adhan-home-app/_expo/static/js/web/index-d4caa8a97376726d0fe7cb42d7795452.js", "/adhan-home-app/_expo/static/js/web/index-dce0f28e0fb23a10ff201316f7b1d787.js", "/adhan-home-app/_expo/static/js/web/index-df019c3c1e09452dbef893b628961749.js", "/adhan-home-app/_expo/static/js/web/index-ed155339048e714902ddca09fb82caa3.js", "/adhan-home-app/_expo/static/js/web/index-f0a108b7e052e5b6701cd0e3dc4b8eaa.js", "/adhan-home-app/_expo/static/js/web/index-fe2871ce8f59b7b9f361fd412ce49629.js", "/adhan-home-app/_expo/static/js/web/install-29a176dd875141c9b9355719564110df.js", "/adhan-home-app/_expo/static/js/web/itinerary-bea5140681937e1e2df86cbcc863367a.js", "/adhan-home-app/_expo/static/js/web/kalimas-ca5a0f039af7efe3ffb0421e23c1db78.js", "/adhan-home-app/_expo/static/js/web/learn-a609d18d1402f5ca2be087e619662693.js", "/adhan-home-app/_expo/static/js/web/library-5a6a2212ca47b062fbc6880b02bbd7d0.js", "/adhan-home-app/_expo/static/js/web/live-b8a82d8cff39928166445e096cf0ac4a.js", "/adhan-home-app/_expo/static/js/web/location-e9cf2b3d1140e564e38448e610918cde.js", "/adhan-home-app/_expo/static/js/web/me-d6b43e5150e06b11594c8240aa0a77a0.js", "/adhan-home-app/_expo/static/js/web/method-4c8f5a3d3fcc2c4cdc665db7c79a3993.js", "/adhan-home-app/_expo/static/js/web/mictest-e0ac59a727bc6457860df95ae11ee3dd.js", "/adhan-home-app/_expo/static/js/web/mosques-bf5a2272f2d7f1cca9f26cf680493183.js", "/adhan-home-app/_expo/static/js/web/notifications-f4bfcbaa88191b30caa3eae047ca313b.js", "/adhan-home-app/_expo/static/js/web/organizer-0f994c5f48c24b8907084a51ae4680ad.js", "/adhan-home-app/_expo/static/js/web/packing-0dfd7a7193889e5f8bfd32d32b237f81.js", "/adhan-home-app/_expo/static/js/web/placement-ef73cbe5622f352e3844fa8812805a02.js", "/adhan-home-app/_expo/static/js/web/places-922609a7284c5495df0094e02acc0ff5.js", "/adhan-home-app/_expo/static/js/web/plan-2fd87b6135647248b2194d9d092c62dd.js", "/adhan-home-app/_expo/static/js/web/plan-7179336cee6e27098286a76392b394be.js", "/adhan-home-app/_expo/static/js/web/plans-d862efe38f41ba0e8a147c56f9128ed4.js", "/adhan-home-app/_expo/static/js/web/preferences-12297a7757285fa65c9151ceba104a7d.js", "/adhan-home-app/_expo/static/js/web/premium-e4afbd5aa912c552cb22af45cc4a83d5.js", "/adhan-home-app/_expo/static/js/web/privacy-42c99b897a7f58a0cb799b3ab05e1ead.js", "/adhan-home-app/_expo/static/js/web/prophets-efc32fb13363727885126b4a5122f4dd.js", "/adhan-home-app/_expo/static/js/web/qibla-044373de21771dd393913e30448dac5b.js", "/adhan-home-app/_expo/static/js/web/quiz-480d4ea2a5dc8a2b22c1e5815858d547.js", "/adhan-home-app/_expo/static/js/web/quran-13476aad0437bdbe3cab3b40c7c4fa9a.js", "/adhan-home-app/_expo/static/js/web/quran-downloads-f1f24b750b334b5b9402e1a4a558b847.js", "/adhan-home-app/_expo/static/js/web/quran-history-e07a354208374561262538772408b668.js", "/adhan-home-app/_expo/static/js/web/quran-search-435b4ddc8bb1aed5801433643ef74f68.js", "/adhan-home-app/_expo/static/js/web/ramadan-5e5905b6d8a860d887fbc74104ebd06e.js", "/adhan-home-app/_expo/static/js/web/record-088988a1f180f8ab81fe978e571c70f3.js", "/adhan-home-app/_expo/static/js/web/saved-6dca472727719cf17f8062e9e548a438.js", "/adhan-home-app/_expo/static/js/web/search-06ddfb1abfdc20131b4da1743655c003.js", "/adhan-home-app/_expo/static/js/web/seerah-dc7f9214d870e89c3ce29f700c81d98c.js", "/adhan-home-app/_expo/static/js/web/selftest-e3a89d0d6e7311c5adef8d7363e4ad61.js", "/adhan-home-app/_expo/static/js/web/settings-5d83074efbe469f3f862eb3c38e97294.js", "/adhan-home-app/_expo/static/js/web/sheikhs-0dbee3b75f960ec311515b5369688d83.js", "/adhan-home-app/_expo/static/js/web/sira-5ce4734cc911eeda064ced008f07d10b.js", "/adhan-home-app/_expo/static/js/web/sources-6a9abb76b3221e5ca5a8f582f5991e4f.js", "/adhan-home-app/_expo/static/js/web/speakers-5d240ebcbf8b793cdfe4e589ad2972b1.js", "/adhan-home-app/_expo/static/js/web/tasbih-c36340cf8b0ca0731cc166aeefe1f35d.js", "/adhan-home-app/_expo/static/js/web/terms-ceae51623099690d98e21a9c0d47eab6.js", "/adhan-home-app/_expo/static/js/web/today-12508aaf3813447f8379d84974e47854.js", "/adhan-home-app/_expo/static/js/web/tour-07765bda5a65a764a4a6b0ad9827242e.js", "/adhan-home-app/_expo/static/js/web/travel-d9c3b0c152715955805d0936e747a058.js", "/adhan-home-app/_expo/static/js/web/trip-2a882284cff29be00a12418501fd9e2e.js", "/adhan-home-app/_expo/static/js/web/visa-9b93b8e92ea9abd9623237db0e85c4eb.js", "/adhan-home-app/_expo/static/js/web/voice-90003609aa05170854a7890c0c4603f0.js", "/adhan-home-app/_expo/static/js/web/wallpapers-542f2b29e1643797100c40c82ea8f889.js", "/adhan-home-app/_expo/static/js/web/welcome-cd10f4c44442ad3e3de465cedc79e389.js", "/adhan-home-app/_expo/static/js/web/zakat-a5ecde245942b3c1aa57362733cc581b.js"];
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
