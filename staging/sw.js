// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v179-v179-rc2';
const BASE = '/adhan-home-app/staging';
const SHELL = [BASE + '/', BASE + '/manifest.webmanifest', BASE + '/icons/icon-192.png', BASE + '/icons/icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

// Hashed app files and fonts never change, so they live in their own cache that survives updates:
// after a new version only the files that actually changed are downloaded again.
const ASSETS = 'adhan-home-staging-assets';
const KEEP_ASSETS = 300;

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      // Only old app shells. Saved books, voices and audio live in their own caches and must survive updates.
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('adhan-home-staging-v') && k !== VERSION).map((k) => caches.delete(k))))
      // Old versions' files pile up; keep the newest few hundred.
      .then(() => caches.open(ASSETS))
      .then((c) => c.keys().then((reqs) => Promise.all(reqs.slice(0, Math.max(0, reqs.length - KEEP_ASSETS)).map((r) => c.delete(r)))))
      .then(() => self.clients.claim()),
  );
});

// Every screen's code, listed by the build. After the page asks (see index.html), the files not yet
// saved are fetched one at a time, so screens never opened still work offline later.
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-8431c003af76d51d962c7371e117d083.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-06cc6eb5e0f632b8bae348ff93e6d6f5.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-0a568d2d3cbdcca5c473d498502c3ef0.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-89ff6e0c2e41d3c70bb2809a7ea0b736.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-4eadef796eb7f2a9f66ddb044a880d37.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-1de5b60644a19f1f038eb4c89ff05c21.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-272435e3313ecd979befc8812c901cf5.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2ad0d1395cb81121706587471356a279.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-37ad5fb92ed53798cbd73669c4765ae9.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-53b0ad77a9178db6d15eb2b6eec73a98.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-593db11473e8e02c575af4f785b3f19f.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-aebb30d29d4cecd182ef316916d0e561.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b4ea7b2508a097ba7fb417635c536a35.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c658514b6e511c292e128ff1bf464040.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c91aa369c35b9f7ff6d95fda19a1730f.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-da8b66b76ea2dc0e303461161255b01f.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-e169c03e03953ed56b597a0661db2736.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-00042507dfa1261736f7469fd0f6958b.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-167119c606bacb92e5be20a7f82059f5.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-1d2018cd8b42029a3a33e61f74e07e97.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-e44087ca75d413a62a1badeb7c5c40db.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-ba498c9f0b34d492e0db08d46ba7e79a.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-a238c9720c382e51b1f9208bc7ec5e39.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-d996e537413b94147e50ec99f51f4fb0.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-8ee455be21e0cdc07b7b4fba395e4dba.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-5939380d7736ba2b31bfb0e97de43eae.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-833fed9a80c3d45004829c5ebae9c7fb.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-9bc57415c222bd9024539abc815569a6.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-a63ccf4b71aadc8401d946be9edc380a.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-b5389fc96a50e80277020fd2067e7fb1.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-e099c596999fd2ec1aa131fc5ae5a669.js", "/adhan-home-app/staging/_expo/static/js/web/__common-1752880088476266fa809cc1045eb63a.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-9caeb499d4f6dc2dc6967faedd5b3472.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-bd7bd11a3c8383a8cee9a53f6e8f85a3.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-eccf44ff294e58e9e351ef65162b593d.js", "/adhan-home-app/staging/_expo/static/js/web/account-3744e6684dba3587eb1a7164e0e6eea7.js", "/adhan-home-app/staging/_expo/static/js/web/adab-87de3644688042a3f52e15f6c9980cae.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-now-8f231d433bdf374951b95eccfc295369.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-90da9d133dd05633d2e50739ce6c6c4b.js", "/adhan-home-app/staging/_expo/static/js/web/admin-c0d2c0f768315a98ddbf2eb593876ffa.js", "/adhan-home-app/staging/_expo/static/js/web/app-lock-483a6ec1d3dbed8ae4382c26ca33e07a.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-1e0849ee3003d146bf02bd582d80fa8d.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-8a65f36a8483a59e4d145a92ca5aabc8.js", "/adhan-home-app/staging/_expo/static/js/web/ask-6e8158c62832feb16b9aab5fa564353a.js", "/adhan-home-app/staging/_expo/static/js/web/audiobook-d9d73bef4393bff9e084d837654fdfd2.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-2f53cecde83ddea3b59dd86f3a8fc588.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-4ad12593f3a4f4dc1a3a657fdeee9c58.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-8bbea52c7780e4150faf745e14d4adb4.js", "/adhan-home-app/staging/_expo/static/js/web/book-20a226790977fdd32d4518184e7eadbf.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-3f8b1d4982154a2ee96c4f061fc9a3e3.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-362277da7571140a69ce95cd79edadee.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-6b0080c605af7eef52250226dc3d83a0.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-d1ae98790fc756813b340351845b9447.js", "/adhan-home-app/staging/_expo/static/js/web/cards-e523f9762423d9e2e7087205272f5a2d.js", "/adhan-home-app/staging/_expo/static/js/web/chat-ebe2a84d1c3de0efa553316fe6a4497a.js", "/adhan-home-app/staging/_expo/static/js/web/chat-f43599957d7200217594a77dddbe4eba.js", "/adhan-home-app/staging/_expo/static/js/web/check-e5d5cac2fda0c8ea3c10a5acd65e12cd.js", "/adhan-home-app/staging/_expo/static/js/web/claim-db489e7be2e7da979af1178ae20a1b72.js", "/adhan-home-app/staging/_expo/static/js/web/collections-f27de8a429335e58969dbd676e78e63e.js", "/adhan-home-app/staging/_expo/static/js/web/companions-43245ee45b9ee7bb4e6a7f62a5ddb9e5.js", "/adhan-home-app/staging/_expo/static/js/web/consent-89c1679c961d59ae5965d486fe4e1c4d.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-5076cdfbe0bc0ea962323f2bb36acc81.js", "/adhan-home-app/staging/_expo/static/js/web/costs-6a11e80f06b82c2791e89267f254081a.js", "/adhan-home-app/staging/_expo/static/js/web/counter-48db87834b618b5dce877af16c0f9307.js", "/adhan-home-app/staging/_expo/static/js/web/dates-ad41f9cd25170b79360b5792349f06c3.js", "/adhan-home-app/staging/_expo/static/js/web/detective-26e6710273f54504fc26ef48649bdb77.js", "/adhan-home-app/staging/_expo/static/js/web/device-tests-0c84d84f3ffc4107cfdc2b70b1a26b5a.js", "/adhan-home-app/staging/_expo/static/js/web/dialect-ae4f71150c04714923b1af836c6b2d11.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-e4babb2de8f549872e11c6d847e5dce6.js", "/adhan-home-app/staging/_expo/static/js/web/discover-02ea9808e61e78ddb74c8391e0a3f7f2.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-166da745718c728771795cfd7db9d5c0.js", "/adhan-home-app/staging/_expo/static/js/web/duas-2b71036657f8c62bb2ef8c0c9c60c46c.js", "/adhan-home-app/staging/_expo/static/js/web/edit-d854cf196d921be7a93194a6e1348678.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-6290d2b47ed90f0faf824d812506460b.js", "/adhan-home-app/staging/_expo/static/js/web/entry-658c27f2523ffa61922afbea2b232770.js", "/adhan-home-app/staging/_expo/static/js/web/events-f8c75b1a49f9595494cc172046d0ff5d.js", "/adhan-home-app/staging/_expo/static/js/web/explore-141728f25275d3dd18da959183667860.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-16ad982335ea1c87448669f10cf6a8b6.js", "/adhan-home-app/staging/_expo/static/js/web/features-03a765da53c14bd03210a01c04fb4230.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-158d97dc3b2b1e9fe9aba141d0b20fbd.js", "/adhan-home-app/staging/_expo/static/js/web/flights-f7861ad81526ce63e24fa5c6f3207589.js", "/adhan-home-app/staging/_expo/static/js/web/focus-b65c43cec0be9062955c22dbdd51e871.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-02934ff8d9c39049dbee226d7d59445b.js", "/adhan-home-app/staging/_expo/static/js/web/food-a685a106bfbef2bbe26f6f5a7e23e59b.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-85da201bded51562620bc28bfe33c9b5.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-a7af8b522149a579e55d1cb924fab70d.js", "/adhan-home-app/staging/_expo/static/js/web/french-e4f5a950e031d1ef014a1c10872cd7bd.js", "/adhan-home-app/staging/_expo/static/js/web/garden-b5d58dffd89a02cc82c2112bd9cfe199.js", "/adhan-home-app/staging/_expo/static/js/web/german-626159af9fd570bf2a12299bb299f7d3.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-6e6efe6b45779b0924d8a12865eb4612.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-1af96a70d86052bf50e5c4f295b4c278.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-lists-88d1eeeda34cb3635bfec54595c4fa63.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-edf1b3d705cb86929994e36dfac2a511.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-39ebc8805602496513f9abdac54a758b.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-e40532aeb315c8bfb4ac0b666c2b4128.js", "/adhan-home-app/staging/_expo/static/js/web/halal-e8e6a33233ad6b17af978aca02215396.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-76eaf58f448c997f7583acb395078cdf.js", "/adhan-home-app/staging/_expo/static/js/web/heart-19708e31336be71f1fc70b2f07bbb9c9.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-e768bb6434934c91156ef333c6a59bb4.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-23d63fde0c93c95b8b9c09484c090f5f.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-48f2c65da048b8bc4c6e1d2119b54586.js", "/adhan-home-app/staging/_expo/static/js/web/history-a4f32a978ac2bc0ddd0836990be78814.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-1fcdac11b442b1b584d06d48198d8a30.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-a5f30f1d1f13618b56ae7bc3b9e8da3f.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-fca3541d13fa3f9d63fd729ee141d14b.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-a0799460a6e5c4612e7ee1daf9a34886.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-d115d690fa5c96c8f6719671a9ada7b8.js", "/adhan-home-app/staging/_expo/static/js/web/index-01fee4d17a105e8357fff887d6b433ae.js", "/adhan-home-app/staging/_expo/static/js/web/index-0475f27f8732652217cf058932eab293.js", "/adhan-home-app/staging/_expo/static/js/web/index-0753f0e964207cd689cac4ad1bb6e704.js", "/adhan-home-app/staging/_expo/static/js/web/index-0e4524f61746c2a79d3125b6e1ef4df9.js", "/adhan-home-app/staging/_expo/static/js/web/index-1426a096692b5dc0bffada2d2517d37d.js", "/adhan-home-app/staging/_expo/static/js/web/index-309a5d7f16be924a34ebcbed094ffe1a.js", "/adhan-home-app/staging/_expo/static/js/web/index-3afbc1328a3484d83ed415cfb52e3a06.js", "/adhan-home-app/staging/_expo/static/js/web/index-3d297cbd12e9fd013e666982c761b5cd.js", "/adhan-home-app/staging/_expo/static/js/web/index-3d7764b024c222287d96b74e1cc4e725.js", "/adhan-home-app/staging/_expo/static/js/web/index-43c1618d98a8703392fa37c14cf36f8c.js", "/adhan-home-app/staging/_expo/static/js/web/index-4b61639f6a193f93ecec535b8c6f23bb.js", "/adhan-home-app/staging/_expo/static/js/web/index-4bdfbb1f69e645ab38f91499b84d2368.js", "/adhan-home-app/staging/_expo/static/js/web/index-5d46bf80e7a0657765f1a4adb4420ea1.js", "/adhan-home-app/staging/_expo/static/js/web/index-6d4c7ed81ed40e6ae1ba98350ad0e7ca.js", "/adhan-home-app/staging/_expo/static/js/web/index-8ef24ae659689f85ef5c46a25a835765.js", "/adhan-home-app/staging/_expo/static/js/web/index-9347f44ce28815b1f5c2e0b17eeb50f6.js", "/adhan-home-app/staging/_expo/static/js/web/index-93ba3305be9319c12136163e58f7ddb2.js", "/adhan-home-app/staging/_expo/static/js/web/index-be990605b41b0c1ff8777126b42e60d7.js", "/adhan-home-app/staging/_expo/static/js/web/index-cce36c30df261f276ccbbd20316c6af6.js", "/adhan-home-app/staging/_expo/static/js/web/index-cf4ca1ee1dc4eaafc3275eef4eeb42fa.js", "/adhan-home-app/staging/_expo/static/js/web/index-cfc10ca8d40a90f42818f0ecdea9b2c4.js", "/adhan-home-app/staging/_expo/static/js/web/index-d54653225d0a239707c0c7ff3180ccce.js", "/adhan-home-app/staging/_expo/static/js/web/index-e7e93b733587084023b20de46cf6ee38.js", "/adhan-home-app/staging/_expo/static/js/web/index-f0ef10a8b9a3227168abb61e01c97f9f.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-bb6ed677ea5a2b8e4513c5d697f23db0.js", "/adhan-home-app/staging/_expo/static/js/web/ink-299ef24a014b70007977cc4c5fc60e8a.js", "/adhan-home-app/staging/_expo/static/js/web/install-b4513533905689038fe2242244597571.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-5686a6f8fa91bbf35637bee8e65347c5.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-d236d084578c4b6f46ad900c0fd103eb.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-43c2e175f03e66b5e3509175122759e3.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-bc3949b339fcd6a134d16c7044c7f95a.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-f0a275fdfa8893d94e90e44a5788d6f6.js", "/adhan-home-app/staging/_expo/static/js/web/journey-af2413848c5e115e20fde7772ade083f.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-22827589907f3386fa7468df170a3cdf.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-fc080efc1e77b8a6d5703c3d44192ff5.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-7d423d65c66fbb3a31915c0085098331.js", "/adhan-home-app/staging/_expo/static/js/web/kids-344aea853b0681217ffdb2f11a915a56.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-ff22b4c6002224f19c23f445a1dd0569.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-4bfe0bfc5fcd183f833052f68add5c05.js", "/adhan-home-app/staging/_expo/static/js/web/korean-d2e5463b140823e8fab4dbebdda5158f.js", "/adhan-home-app/staging/_expo/static/js/web/learn-fec6766840dc44546224b91983f7ee54.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-c9f9e838f5f85fea0b8f40bdb6252aed.js", "/adhan-home-app/staging/_expo/static/js/web/library-97c904c0a93ad78cfeece048948333fd.js", "/adhan-home-app/staging/_expo/static/js/web/listen-2ea6db7041e2ccd95a5a23193c2defea.js", "/adhan-home-app/staging/_expo/static/js/web/live-144974ba7c9fdf0bff52166058dab4d6.js", "/adhan-home-app/staging/_expo/static/js/web/location-1062bd8bd583198128e8592087aa7f54.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-529b37e04a358de0048d64c91f358389.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-23db94449d6a9b7c0a5df847db9b448c.js", "/adhan-home-app/staging/_expo/static/js/web/me-51b28628604ba2708e21b5795c806cbe.js", "/adhan-home-app/staging/_expo/static/js/web/method-a0aa28d5d38fe37671330beb491a0b23.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-645d5799e85ed712f7886412e7d8563c.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-3d1bd2880902f0d925c34d502b985127.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-036e0ea6376ab7dad8acdb1525c67c67.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-289bcc380775e0c8ce6308d5b185b3da.js", "/adhan-home-app/staging/_expo/static/js/web/names-3a5274bf1e5a96e68474a1f7667778cb.js", "/adhan-home-app/staging/_expo/static/js/web/names-f0073d440547ad9b01797e641ce99e76.js", "/adhan-home-app/staging/_expo/static/js/web/names-watch-9d6ceaa25ee8b4828ff9976289246913.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-bb282faa296cf0e0c4bc7b58dc943962.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-a7edf8de0154f33bc62588cd60b5455a.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-5a60ebf56e802d088fef562184a6d624.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-dce3bbbcbfb2a36f08f475e59d2c8b82.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-3a99636b1408bb88d29b6d16e739d0ec.js", "/adhan-home-app/staging/_expo/static/js/web/packing-4f25e1b0077f7903f391235c3913aa31.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-9293abff0490247a61f762eadb2ac7cb.js", "/adhan-home-app/staging/_expo/static/js/web/persian-77229befecd34a94b12339802661598d.js", "/adhan-home-app/staging/_expo/static/js/web/placement-15f88947c830897236a3eb92cc10e50a.js", "/adhan-home-app/staging/_expo/static/js/web/placement-542b5fb5252ae8ed36af828ba7ec6e5b.js", "/adhan-home-app/staging/_expo/static/js/web/places-4aaa53b3132182c3b61354f53694d66b.js", "/adhan-home-app/staging/_expo/static/js/web/plan-5f0b532ce5f2d518ca6fc76df293ade2.js", "/adhan-home-app/staging/_expo/static/js/web/plan-6e7dd1160699def769f5ecd922191366.js", "/adhan-home-app/staging/_expo/static/js/web/plans-7125125d8c3fbe797711cfbdc8a19882.js", "/adhan-home-app/staging/_expo/static/js/web/player-6d7c83248c73ad4fa1c842543b4aaee2.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-b4e2ebc4eb759751480b775d0fded13d.js", "/adhan-home-app/staging/_expo/static/js/web/practice-e725f311d887e695f5e9ecabeac9ba20.js", "/adhan-home-app/staging/_expo/static/js/web/pray-now-fbbd5f3af4115d6be402083f341e6a1d.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-043d10f0112d6e5602cd9f258b01311c.js", "/adhan-home-app/staging/_expo/static/js/web/premium-3f4e6ae42e7364a7918e6341ec9a69db.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-96d39bccd6486faead4068f96233ebd2.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-5e73eda05837ba91deb789f0e91c2960.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-69c97029b24f5f041be1925664a8bea9.js", "/adhan-home-app/staging/_expo/static/js/web/protection-48dd30ae655423db9410a1d023eb06bd.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-3a83ce5f658187afc1f0f82b59b32c3e.js", "/adhan-home-app/staging/_expo/static/js/web/qada-fb1b7763e0bda4ae1b65b8b6ae71337e.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-67f59cbff65dc0eff4814ed5ab08cd70.js", "/adhan-home-app/staging/_expo/static/js/web/questions-c190b1c417aa9825406d507e03f94b1d.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-68f76dc9171d98f5a51679cd218944da.js", "/adhan-home-app/staging/_expo/static/js/web/quran-1171944dda36d617c4dacc5b5a261029.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-2839da7e9425210fcab15c6ef1c36085.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-307eb88f54cb24b0809118220fadc9cc.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-98037804d9bd1879b64c221dace41aee.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-248a98a9ebc75808686ef41d68681a99.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-bb59ae1c9fef12771d1799eb8a7d1d95.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-4d6193f845ff429061f0c9d9a23259a1.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-e216924d0cb1d84eb3593df216a8bc50.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-830b02daace8f609f157b6141fd9c414.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-eef319f7c9c3e00f746134fedbfcec24.js", "/adhan-home-app/staging/_expo/static/js/web/record-16a09c1278e781df18f5c7c2738db047.js", "/adhan-home-app/staging/_expo/static/js/web/relief-0fa2961d2454812990e1bb60c829fe73.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-150983134bb87b814326b1bcbb230bc0.js", "/adhan-home-app/staging/_expo/static/js/web/review-866a4eec0fe966de262e204e38c68ff7.js", "/adhan-home-app/staging/_expo/static/js/web/review-e53e701dd05ebfd05e7b7014ef62a6a9.js", "/adhan-home-app/staging/_expo/static/js/web/salah-bceebd8aa70de50c3f2792b764314bfc.js", "/adhan-home-app/staging/_expo/static/js/web/saved-b3cd4fba5c5da87768a3ad46b168dc5e.js", "/adhan-home-app/staging/_expo/static/js/web/schedule-60e137e02ddf8f6c68e3c89330f7d8a3.js", "/adhan-home-app/staging/_expo/static/js/web/search-24e82a84827c30de138b21a575eb0b6f.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-d2de17bca5980bdfcc6faa3e356bf992.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-cbd5e94b076391514fd8b11f8d73d1b1.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-c287f447ed825c640a13416e49305741.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-811b4e25b784b675ba5e8a2056c8c456.js", "/adhan-home-app/staging/_expo/static/js/web/settings-a4cbd1e211e1b5842146bf3629cf25b9.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-4067c25cda04d29df11b91e470f89e9e.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-739a02fc5d4b546d6ca9f6f800c2ad87.js", "/adhan-home-app/staging/_expo/static/js/web/signs-9a46bbb866f91c7fd4502701532bc744.js", "/adhan-home-app/staging/_expo/static/js/web/sira-bdc61c4173e2e57cff682c6335d5350f.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-f4994ddd6c916bcd05f9c2fc79693090.js", "/adhan-home-app/staging/_expo/static/js/web/sources-a68ec81b1d533fc23ce1f0ffd492b36e.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-0a57635d945960251f3f7fe6e5378141.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-91bd593876beddce44ccb0c0c82af6a9.js", "/adhan-home-app/staging/_expo/static/js/web/spell-541e39d91f174491b9113d41b0507ab2.js", "/adhan-home-app/staging/_expo/static/js/web/style-94aa864dcc27d73db7b588aaccc8df76.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-916391aff78b2533ce73eae99d0afef5.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-5947675998989a6dd75f3e2cb024ed09.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-02286814b5c6f2ddbe47f79a50834e34.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-8ebb24492430c3908b057bb6fc36a31e.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-5957354e3953ad8a939f4a0419eea257.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-6f1c5e8ffb585f17151f2231e058bd7f.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-e3c272eedbc27a6b386c0e1c1d863efe.js", "/adhan-home-app/staging/_expo/static/js/web/ten-469ee9fbbc7c3573340e1ca18e886a39.js", "/adhan-home-app/staging/_expo/static/js/web/terms-f265f7613e44e574a46ab208115bed58.js", "/adhan-home-app/staging/_expo/static/js/web/today-e33f1285f69cae84987293a5ac633ca3.js", "/adhan-home-app/staging/_expo/static/js/web/tour-5be8bd3cea829f771b09fbddea687223.js", "/adhan-home-app/staging/_expo/static/js/web/travel-583a20909058d3ea2330d222bfa7825c.js", "/adhan-home-app/staging/_expo/static/js/web/trip-d115cc1f691bbd994cc3b6d2eb4d277c.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-e76e492a4ff9ddde833d140fd062eda7.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-8ac63e7a96a969b8b5202e7c1c813282.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-6bbaf770f4a8c344b6c054926f977159.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-call-93aba17594c4a31d0fe0f4b03d3e5459.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-78f760157704b969617fdb6e6d915d47.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-17219bcff6db35432a9a8632c7316f37.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-ee2ff5700ad276cb841255b914bf9b10.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-8caf1ec287401f1f4e31aec2b59d894c.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-e961658fc4ad47952cb1732aed72329b.js", "/adhan-home-app/staging/_expo/static/js/web/variety-ea9d487ea68c615d7d0b5f449c33f5c1.js", "/adhan-home-app/staging/_expo/static/js/web/visa-6d06df8f99165da3e389dc07add1e3bf.js", "/adhan-home-app/staging/_expo/static/js/web/voice-c90b30fcff28d11648a3b00260ee803d.js", "/adhan-home-app/staging/_expo/static/js/web/voices-29b9492fafb04994fd4cdbe4dd1b1d2a.js", "/adhan-home-app/staging/_expo/static/js/web/wake-871f5ff7fa422422ab38d59226a5987c.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-3b7bcc18e5e468c6c346a9ca1942edac.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-0931ba10ef8fac9f0cb5ec5207a83723.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-814798d4968cf49cc8c867004ace27cf.js", "/adhan-home-app/staging/_expo/static/js/web/what-works-e7343f250c8a2a35344a4a213caad08a.js", "/adhan-home-app/staging/_expo/static/js/web/widgets-56f2dfd3e7c58a6922b55e986e39cbc8.js", "/adhan-home-app/staging/_expo/static/js/web/women-1e01b8d957e85f02edd580826f2e47d2.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-08d401c67acab4f236ddf8fa9b1b73ca.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-28b9b307a02a81d4dfc3451b121e44e0.js"];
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

// Adhans from the library the person saved for offline (src/lib/adhanOffline.web.ts): the app's own storage.
const ADHAN_CACHE = 'adhan-home-adhans';
const ADHAN_PATH = '/storage/v1/object/public/adhans/';

async function savedAudio(req, cacheName) {
  const cache = await caches.open(cacheName || AUDIO_CACHE);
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
  if (url.host.endsWith('.supabase.co') && url.pathname.startsWith(ADHAN_PATH)) {
    event.respondWith(savedAudio(req, ADHAN_CACHE).catch(() => fetch(req)));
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

// Alerts sent by the server (web push), so they arrive even when Adhanest is closed.
self.addEventListener('push', (event) => {
  let d = {};
  try {
    d = event.data ? event.data.json() : {};
  } catch (e) {
    d = { body: event.data ? event.data.text() : '' };
  }
  const title = d.title || 'Adhanest';
  const icon = new URL('icons/icon-192.png', self.registration.scope).href;
  // Prayer alerts set to Vibrate or Silent say so in their link (see src/lib/push.web.ts).
  const how = /[?&]alert=(vibrate|quiet)\b/.exec(d.url || '');
  const opts = {
    body: d.body || '',
    icon,
    badge: icon,
    // The same tag as the alert the open app shows, so the two never double up.
    tag: d.tag || title,
    data: { url: d.url || '/' },
  };
  // A notification can't be both silent and vibrating (browsers reject it), so Vibrate only sets the pattern.
  if (how && how[1] === 'quiet') opts.silent = true;
  if (how && how[1] === 'vibrate') opts.vibrate = [300, 150, 300, 150, 300];
  // Wake for Fajr: stays on screen until it's tapped (where the browser allows), with a long buzz.
  if (/[?&]alert=alarm\b/.test(d.url || '')) {
    opts.requireInteraction = true;
    opts.renotify = true;
    opts.vibrate = [600, 300, 600, 300, 600, 300, 600, 300, 600];
  }
  event.waitUntil(self.registration.showNotification(title, opts));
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
