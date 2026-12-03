// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-v158';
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
const CHUNKS = ["/adhan-home-app/_expo/static/js/web/+not-found-bc5b2d0fc8e6a4c41a2ff7594fadd9f1.js", "/adhan-home-app/_expo/static/js/web/LeafletMap-2d068c7a43bbcea759b58bdea987cb54.js", "/adhan-home-app/_expo/static/js/web/[ch]-e518541e438300a8c90ccb9e85335b39.js", "/adhan-home-app/_expo/static/js/web/[ch]-f57fa7cdf38bf1b4fd548061e3e9cd17.js", "/adhan-home-app/_expo/static/js/web/[code]-e96a4dd222c179fbb9a1b4599c110cf5.js", "/adhan-home-app/_expo/static/js/web/[id]-35ff4f84b29404cb30f8700ea0b73150.js", "/adhan-home-app/_expo/static/js/web/[id]-6444face3a47c8c59865339d99c7a269.js", "/adhan-home-app/_expo/static/js/web/[id]-6e9375298d07cdb717f6ae5a44e13f71.js", "/adhan-home-app/_expo/static/js/web/[id]-8b27c5ca66ddad6322fe4a5b9ef27eaa.js", "/adhan-home-app/_expo/static/js/web/[id]-c329b3a7fe02cc48c179534f0b5c6b05.js", "/adhan-home-app/_expo/static/js/web/[id]-db84f6b840b805ce291272a28d76b920.js", "/adhan-home-app/_expo/static/js/web/[id]-e6d9c50a62354a92a1f3f5e41abc4639.js", "/adhan-home-app/_expo/static/js/web/[id]-f30ea12b976a28e69556028fef20f561.js", "/adhan-home-app/_expo/static/js/web/[key]-c617681435606507c06ce7658f81abb9.js", "/adhan-home-app/_expo/static/js/web/[kind]-cceed2cb8e61d99f98db6582058bc037.js", "/adhan-home-app/_expo/static/js/web/[lesson]-618476f1ae98fcb12bca4be3a29e1b0c.js", "/adhan-home-app/_expo/static/js/web/[lesson]-86e84e839c1ee67ca87027d2c42ccd3f.js", "/adhan-home-app/_expo/static/js/web/[n]-ca8c07c522d123466c9ce3344015e03d.js", "/adhan-home-app/_expo/static/js/web/[page]-032da8d78450a868485dd0109b4ebb56.js", "/adhan-home-app/_expo/static/js/web/[page]-72f3ef198b31da74d4bb342d558ddca3.js", "/adhan-home-app/_expo/static/js/web/[set]-d816d7a23615dda34b2ff07b247d389c.js", "/adhan-home-app/_expo/static/js/web/[surah]-386551f5422a420cb152e583cc1e38b2.js", "/adhan-home-app/_expo/static/js/web/[surah]-7071287445c95f4b119e9f45a4aa5609.js", "/adhan-home-app/_expo/static/js/web/[surah]-88d272f551866cc09a13545bd01957ee.js", "/adhan-home-app/_expo/static/js/web/[surah]-d732d542fa9443354a4796d078245285.js", "/adhan-home-app/_expo/static/js/web/__common-27ba0de3dda29e375be79eac3192f812.js", "/adhan-home-app/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/_expo/static/js/web/_layout-1c0044b82c109b34794865871cd90599.js", "/adhan-home-app/_expo/static/js/web/_layout-bdf6300fc5985d1e7b84bb363d2ddf2a.js", "/adhan-home-app/_expo/static/js/web/accessibility-9c7bb3fb9a56e54a66ca25da1127f8b9.js", "/adhan-home-app/_expo/static/js/web/account-13047cda79fabb61d4c735bdbe9aa347.js", "/adhan-home-app/_expo/static/js/web/admin-30a46fdadd6e8650fb0aba8e704bb737.js", "/adhan-home-app/_expo/static/js/web/ask-2c5d34e05f12deffb8dd6293cbfa1263.js", "/adhan-home-app/_expo/static/js/web/book-401901b6d074f0f7f57a7fdec32ceb06.js", "/adhan-home-app/_expo/static/js/web/calendar-3c3eedf23fe9fdd880ff4e235b33257a.js", "/adhan-home-app/_expo/static/js/web/check-f4865a81575a93af277f49fe8d8cac02.js", "/adhan-home-app/_expo/static/js/web/claim-5151257a76b526cab74b3a7d5a357457.js", "/adhan-home-app/_expo/static/js/web/collections-d50aaac2f6ab191541d6cfc73ac41efb.js", "/adhan-home-app/_expo/static/js/web/costs-fe87a9cc4844cfa09a52dc2166e6b5d0.js", "/adhan-home-app/_expo/static/js/web/dates-a170705b8c90891b7221a5eac8e305b4.js", "/adhan-home-app/_expo/static/js/web/discover-fb0f94dde71f8632b0b6179e793caec9.js", "/adhan-home-app/_expo/static/js/web/duas-03af1ad08afb684a23d58ac0fad34025.js", "/adhan-home-app/_expo/static/js/web/edit-3ad8105cedc412484e5e1a9e1ded4c7c.js", "/adhan-home-app/_expo/static/js/web/eleven-b8443ae56bd06bf9413478664d3236e6.js", "/adhan-home-app/_expo/static/js/web/entry-8d3986349b74bb6407cc89d09e046bda.js", "/adhan-home-app/_expo/static/js/web/events-63505ec0a06830e7748cb728dfa1a017.js", "/adhan-home-app/_expo/static/js/web/explore-ce2e2eb71db5ef4075fa7fb31638cf30.js", "/adhan-home-app/_expo/static/js/web/features-25376abc060168765b56ee1effcfbbb8.js", "/adhan-home-app/_expo/static/js/web/feedback-d1ce558a94caf6884c502caf98d8491c.js", "/adhan-home-app/_expo/static/js/web/full-346a577a6fba397fd3b115978b3707f0.js", "/adhan-home-app/_expo/static/js/web/glyphs-32907aafe4da4788e92f8aefbb3a151b.js", "/adhan-home-app/_expo/static/js/web/hadith-884884f1acefe7f0bc50fdae464049ff.js", "/adhan-home-app/_expo/static/js/web/hajj-d9bad629fa35d509f1dedc8c7d9e1355.js", "/adhan-home-app/_expo/static/js/web/html2canvas-pro-0d4e376254a2db89c3905f2a292da986.js", "/adhan-home-app/_expo/static/js/web/inbox-0637b93b31bd051f77da5f069adf1c5a.js", "/adhan-home-app/_expo/static/js/web/index-1412a03a95ac0fae4197f2d06ebbd1e3.js", "/adhan-home-app/_expo/static/js/web/index-15f3393842b95f34350cc97f5a3f715f.js", "/adhan-home-app/_expo/static/js/web/index-1fecacc94726a5f4335add8f144b895c.js", "/adhan-home-app/_expo/static/js/web/index-246ddeecdfdcafaf6841292b5ebae52c.js", "/adhan-home-app/_expo/static/js/web/index-41c4f32e1627d95d5249133a5ddbcedf.js", "/adhan-home-app/_expo/static/js/web/index-459060c256b051d9925f905d567ed640.js", "/adhan-home-app/_expo/static/js/web/index-4b1801db4d093507698554a5e83a00a4.js", "/adhan-home-app/_expo/static/js/web/index-61fcc0143f6d4ab9134b7a0d21a385c2.js", "/adhan-home-app/_expo/static/js/web/index-8f6e9245fcbdc1dd1f03f4ff566696fb.js", "/adhan-home-app/_expo/static/js/web/index-a2c786052e0c463734409a3821abd097.js", "/adhan-home-app/_expo/static/js/web/index-b783894ccd393242f3814c5813f8be28.js", "/adhan-home-app/_expo/static/js/web/index-bfa71262b7c96dc70439870f0666244e.js", "/adhan-home-app/_expo/static/js/web/index-c9e84838aebe378000ef339b96282b2c.js", "/adhan-home-app/_expo/static/js/web/index-e00312906c6dfd93671d93f86d0e5aa3.js", "/adhan-home-app/_expo/static/js/web/index-e4170a3420ef20aee2fa60b74c9d3879.js", "/adhan-home-app/_expo/static/js/web/index-e78973349b53505b0ed075a62b11944a.js", "/adhan-home-app/_expo/static/js/web/index-e9f2db1473d9625e92aac4ef1686a67a.js", "/adhan-home-app/_expo/static/js/web/index-f0646f08efe5917a9f421443eae55893.js", "/adhan-home-app/_expo/static/js/web/index-fb598744c293a0c1e0010a767973b262.js", "/adhan-home-app/_expo/static/js/web/install-4c48f07ef205707635d4b07bcffbc8f6.js", "/adhan-home-app/_expo/static/js/web/integrations-955b4d6f2d774abd08a8f56deee16f55.js", "/adhan-home-app/_expo/static/js/web/itinerary-181401ce4730525d76871db3988e00fd.js", "/adhan-home-app/_expo/static/js/web/kalimas-d934a017d82667b11f020f0d5879d040.js", "/adhan-home-app/_expo/static/js/web/learn-04d355747ff4af641526db320878e56c.js", "/adhan-home-app/_expo/static/js/web/library-9659a16602df71dd866e23ace83d2882.js", "/adhan-home-app/_expo/static/js/web/live-ffc0948fe1f7265fc57870be1341fef0.js", "/adhan-home-app/_expo/static/js/web/location-37993d0f225971be777ab1fad4702368.js", "/adhan-home-app/_expo/static/js/web/me-199110691e9ac2d435f3a45042191ce8.js", "/adhan-home-app/_expo/static/js/web/method-435721efc0a8a4ee37ddb86850474491.js", "/adhan-home-app/_expo/static/js/web/mictest-c8282e51f6f226484d29eac7ed0ef834.js", "/adhan-home-app/_expo/static/js/web/mosques-17924bfb761abfb2378164423e188234.js", "/adhan-home-app/_expo/static/js/web/notifications-0e740cc21d1efe9b1e77ae74c073a8fb.js", "/adhan-home-app/_expo/static/js/web/organizer-d3806308c1aa13ee31c55e5d9f312470.js", "/adhan-home-app/_expo/static/js/web/packing-dc3c32d392739bd762f27e6010e3809a.js", "/adhan-home-app/_expo/static/js/web/placement-1d80c94eb36ca11883ba084853018773.js", "/adhan-home-app/_expo/static/js/web/placement-df58164faf1e92cd9a5fe1e94351e04e.js", "/adhan-home-app/_expo/static/js/web/places-bcf78229f6c7af2488460447355a8f2d.js", "/adhan-home-app/_expo/static/js/web/plan-aa7002ef46d2b4636a0f923e5016018f.js", "/adhan-home-app/_expo/static/js/web/plan-d96fa8a79ea401f45905872a60bf7ab8.js", "/adhan-home-app/_expo/static/js/web/plans-3a3b0aa97b7448db37fc9b7f04aa009c.js", "/adhan-home-app/_expo/static/js/web/player-5be76006991198c7b24a99a0e3f50b67.js", "/adhan-home-app/_expo/static/js/web/practice-d3d46021259589cd32a56c2cf4024f5f.js", "/adhan-home-app/_expo/static/js/web/preferences-11aec4436da61e10f7b3649b96a22070.js", "/adhan-home-app/_expo/static/js/web/premium-6acf269724003766e3c215ea3857721d.js", "/adhan-home-app/_expo/static/js/web/privacy-d4d2fe92e8aa2391d0a71cda6d666b47.js", "/adhan-home-app/_expo/static/js/web/prophets-d525383084f61e848cdecf3bd8efd71e.js", "/adhan-home-app/_expo/static/js/web/qibla-5484601da85aef17c19ca63ae25d1e9a.js", "/adhan-home-app/_expo/static/js/web/quiz-2a81f19271e4b41ddd85f91ff012d239.js", "/adhan-home-app/_expo/static/js/web/quran-2204b08caa5d81b80c8f49a564e6b09c.js", "/adhan-home-app/_expo/static/js/web/quran-downloads-f37d2306aba1742a44ee977e41f58174.js", "/adhan-home-app/_expo/static/js/web/quran-history-c859ebd63fb05789035afe0193f55976.js", "/adhan-home-app/_expo/static/js/web/quran-reminders-e982906c7318b1b3e3158e19d93b9fba.js", "/adhan-home-app/_expo/static/js/web/quran-search-9d1bc7a7a0b46b5dc6912a33251535d4.js", "/adhan-home-app/_expo/static/js/web/ramadan-49fa5b8c99314bc334922991d1428027.js", "/adhan-home-app/_expo/static/js/web/record-b467c3ede7f853e1098fa0fdea101504.js", "/adhan-home-app/_expo/static/js/web/saved-f75a70866f939ecb2592f787e24dc975.js", "/adhan-home-app/_expo/static/js/web/search-f450cbbadb9468390c2c28cf44273a0d.js", "/adhan-home-app/_expo/static/js/web/seerah-2be95f5c59bc42eee73adb149664b0ed.js", "/adhan-home-app/_expo/static/js/web/selftest-1c55e74860047e1ce3707c8128a018a1.js", "/adhan-home-app/_expo/static/js/web/settings-277fd80c882ea2323d306172204651e0.js", "/adhan-home-app/_expo/static/js/web/sheikhs-69b253bc0b90aa4cccb28242f41bbaf0.js", "/adhan-home-app/_expo/static/js/web/sira-302e137b81a366d0d5f5b0dcf5b03d0f.js", "/adhan-home-app/_expo/static/js/web/sources-5c7421fcc3612c1b0c75dbf3f99f8430.js", "/adhan-home-app/_expo/static/js/web/speakers-80ab466e9a9f14e2ecf7521582c02ba5.js", "/adhan-home-app/_expo/static/js/web/tasbih-26bbc80d4560b56ceacf1ea34d0ecd8d.js", "/adhan-home-app/_expo/static/js/web/terms-c50258d01e5c25d239828e1e5ea9fca2.js", "/adhan-home-app/_expo/static/js/web/today-52a5612b64db4f406be0663cfbcb764a.js", "/adhan-home-app/_expo/static/js/web/tour-e4a81ec954dd4ccd129ed04356349a77.js", "/adhan-home-app/_expo/static/js/web/travel-226e6ebb99859a89b756bb40304b03b6.js", "/adhan-home-app/_expo/static/js/web/trip-6863de3e7fa4341b984920d3ae6b70de.js", "/adhan-home-app/_expo/static/js/web/tutor-9818704442eed28c54af5c5fe95d2ecb.js", "/adhan-home-app/_expo/static/js/web/visa-098c3fdf6e424f6bf6d10b998ce050a0.js", "/adhan-home-app/_expo/static/js/web/voice-319a991cc4aa4a8bfdbc020b222d80ea.js", "/adhan-home-app/_expo/static/js/web/wallpapers-2023cbf594ed02d831ee1789506fe718.js", "/adhan-home-app/_expo/static/js/web/welcome-e331cb0109c16a7656112f581d9eb254.js", "/adhan-home-app/_expo/static/js/web/zakat-fbabe2c3e16efea062f4a275646fe6f0.js"];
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
