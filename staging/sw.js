// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v172-rc7';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-f1d16da1f34b3b17a7a40a251b73ba52.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-55eebb1ed4cb54fa44439b243314fd43.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-a5f12775af711aca566e3d4125c83bf9.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-c382e60ecc2425fd001d3d9586e5be14.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-361fa851a06fee983eb18191fa0d7f84.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-09f416a4f2ab5b199380a26d9e4f94fa.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-1fa5ae50c767dba46adee8d3510e873b.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2c508cab94c14c4dc55433edb02573f0.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2d08f0dae2f55a43d5d56fed5ec3263c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-357579e1b69b753e52ab246b0b73943d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-371b059013918efb43db741b4e07b869.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-87184e2f08422209c5cbe2e2f649436b.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ba37be124a1d72094b38eb022dc2eddf.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c3f5d2debcb68232f91b90cec8085baa.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-edd8e514624a763ff5e5b3e6d885409f.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-f3534d955a39d389b585d69faa77c3a1.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-6fb1c6947cb0d4415a937591ec32968d.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-9008c30206c8ec149e0d2989f2e935f1.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-5281c5c384d5aa7886f4feeab3b0ef31.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-a093b39a39606efdecd217bc11136cc8.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-7e34017d7c945b29438fa940ccbaf420.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-6743b31337328d19d07e2a7705e11bf4.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-953e623ddcee5ed1d076cc73aabe6f96.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-1e0a588322115cc869c343a73cee008a.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-17fc769b6234c620bd9f58c73049ce31.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-4a6ebf4558af51bfefaecd593bc41136.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-676774e6b19e752cedefde2098b9b5a9.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-85bcd6b54386f018d17f41820796126b.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-9d1cbb3f1648bbe3ca2d22b315d37bb2.js", "/adhan-home-app/staging/_expo/static/js/web/__common-905cef352f7aca3677d29e19228303b7.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-95387a92dca6fdb13297a7733d884463.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-f7abdf7dd9a16ff7ff8df520d582ac7d.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-0c6c31c1698bf73efd965e9e34c01b3f.js", "/adhan-home-app/staging/_expo/static/js/web/account-3c3f2a005ebdd146dbff450488fa7b61.js", "/adhan-home-app/staging/_expo/static/js/web/adab-2dffbf1525e49ceb39925c3e4acd45b2.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-04368e7761fbb7bb7e96df359d8957d3.js", "/adhan-home-app/staging/_expo/static/js/web/admin-8e748f4f24f8fa11f03faec1be2f41d7.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-306e3336d2cda2a77a0d3f3ba8cb91b9.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-0f2ee72f2c71149996cc98713b39d9c5.js", "/adhan-home-app/staging/_expo/static/js/web/ask-04fed94bb8c4891356c854ca0a88a228.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-fd61fe037a5739be573f46edaf04863c.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-4da39dba9da20f43eb1429a2dd835a78.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-0c5b227506bf3e4f0a572c8630c20754.js", "/adhan-home-app/staging/_expo/static/js/web/book-f39363738a977533499b10cef8f299f4.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-a4a1f3d8aedab274844256de660cba3b.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-453a9f6176b03ab9dcb6bb2accc45b8c.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-a0011fb8a68c289b26ffa7bbe654cd30.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-40707b0807bac95d8ae59bc386b1a5b5.js", "/adhan-home-app/staging/_expo/static/js/web/chat-8d2211fb63eb0b2c1290e8ade9b2712c.js", "/adhan-home-app/staging/_expo/static/js/web/check-68b6817498dff4101bc5cac6d7b11f86.js", "/adhan-home-app/staging/_expo/static/js/web/claim-f4a1dd5567b368fc0ca1fd2eb6de1adc.js", "/adhan-home-app/staging/_expo/static/js/web/collections-1361d468d5c49b4869996d63f76d4bb9.js", "/adhan-home-app/staging/_expo/static/js/web/companions-3ed37908855a7ef07189b13a67cdc9f7.js", "/adhan-home-app/staging/_expo/static/js/web/consent-66a917519a2c4b520b9c8812ebc5e1ca.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-064f8872771e26b325e75ee542cd7385.js", "/adhan-home-app/staging/_expo/static/js/web/costs-2ab34b230982831efca2468a77a1dc7b.js", "/adhan-home-app/staging/_expo/static/js/web/counter-7e08108a02ec17bb6d636751e1365c8c.js", "/adhan-home-app/staging/_expo/static/js/web/dates-166554ae67f9df779d837e08268b56d2.js", "/adhan-home-app/staging/_expo/static/js/web/detective-bcbac36b94ceea5b5a544590739be717.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-b03672075d766e6a091734dd738022c0.js", "/adhan-home-app/staging/_expo/static/js/web/discover-98483c465e89ce9f8b023049fe40a4b6.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-c9d96d0e9ee7c464090a7db8198ef00d.js", "/adhan-home-app/staging/_expo/static/js/web/duas-23a14bb70cb3b64dd47dd24097435b21.js", "/adhan-home-app/staging/_expo/static/js/web/edit-1489a178bf9143ad8487318c7206f1d0.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-4c8e6962953b89919a3acb0eb1fe2012.js", "/adhan-home-app/staging/_expo/static/js/web/entry-fe7723f3cd90e86144412328efba5ad7.js", "/adhan-home-app/staging/_expo/static/js/web/events-e0b32bf9aa42197ef72acb2b6fb21196.js", "/adhan-home-app/staging/_expo/static/js/web/explore-4bbccde3cda391d6e604ff8ba89995df.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-498181eeeaf85b7004c97d8b90bf0def.js", "/adhan-home-app/staging/_expo/static/js/web/features-e2a2913818bd5b48959f4aa8d99cd6c0.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-e93377bbb2f3dc8783d1094c7e19e009.js", "/adhan-home-app/staging/_expo/static/js/web/flights-59867a759a287087fd7eb10a577a2147.js", "/adhan-home-app/staging/_expo/static/js/web/focus-bcf4f86f5fec90c1bd3921e085f23f80.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-9bbb25294da0d9fd19c81dbd963c4c15.js", "/adhan-home-app/staging/_expo/static/js/web/food-2c21d3018d850b1d50fc443458c786b6.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-65a8d42c1550e930e1641783205c8400.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-adba985c1737de9e8c33ec87c07e4b99.js", "/adhan-home-app/staging/_expo/static/js/web/french-f38f1939bb74c1a0ba0b0bf9b7accce9.js", "/adhan-home-app/staging/_expo/static/js/web/garden-1a4e4a2b9cbded7ebfc5c2fc0357561b.js", "/adhan-home-app/staging/_expo/static/js/web/german-47860bf20c69d7be5f6ecf13446cc6a5.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-91e8fd6fc8753bdacf6741ecf474686b.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-448f5e44fa13bdf110761e344b220c35.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-82a1d1cc7fc62b164f6f3a19b2aaf1aa.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-6b0f596668afdbe6914f0ee2370383ee.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-6dccccf7d15f0487196c2d9ed6c93439.js", "/adhan-home-app/staging/_expo/static/js/web/halal-2f2b77702e19a4559339030897f2925a.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-970f2e87d835188c6fc423667f23bc84.js", "/adhan-home-app/staging/_expo/static/js/web/heart-6bf41619fc4ae93af954a6fcfe8f3a75.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-2193286f51af5852802bf4f668423401.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-04c4233b8459b9823ab38f5ab63fda9b.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-007dfff759bb5503029c51645f4680eb.js", "/adhan-home-app/staging/_expo/static/js/web/history-c39416dcc3eff575e12e4d7dcadf5f0d.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-0b7fbbaca9ca977678fb0812997cba4d.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-7c5a34df6a3d64d72a1feb57e5c1dd27.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-c3b669b2c09e3a813142f1c8ce8c7430.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-af87c18a2fcfe82930beb2027c0f0021.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-6b04cafc3a4bc4c6176cb1098a213ffb.js", "/adhan-home-app/staging/_expo/static/js/web/index-0b7b8e6b227d8dc4c264c2c795a2fcd0.js", "/adhan-home-app/staging/_expo/static/js/web/index-121cf259af23fa16d7f1c3f9f823a038.js", "/adhan-home-app/staging/_expo/static/js/web/index-18d62dc49bb9588eeaa8f24faeae8c42.js", "/adhan-home-app/staging/_expo/static/js/web/index-1e44b14694818092876d57dbf02a3db1.js", "/adhan-home-app/staging/_expo/static/js/web/index-241664c348230aceb006e5b59c6e47ac.js", "/adhan-home-app/staging/_expo/static/js/web/index-3616b3e4e87a4734a15114b2415b5827.js", "/adhan-home-app/staging/_expo/static/js/web/index-376e61f5cd2028a03bbfec8ade23bef5.js", "/adhan-home-app/staging/_expo/static/js/web/index-48b6011fd607b066f98ee00fbf8a6f65.js", "/adhan-home-app/staging/_expo/static/js/web/index-63149c29d249add09f6aa7dac6b04e40.js", "/adhan-home-app/staging/_expo/static/js/web/index-67ff7687964994b9a6a4b8ddd593caec.js", "/adhan-home-app/staging/_expo/static/js/web/index-84b80e98a6a40c4a9053a34a926a1c6b.js", "/adhan-home-app/staging/_expo/static/js/web/index-889d36e206cd2e48f2e2ee3c8e3c1812.js", "/adhan-home-app/staging/_expo/static/js/web/index-a35f0bf81c0a817b0148051cf31836b9.js", "/adhan-home-app/staging/_expo/static/js/web/index-c1131543cbfd1be1da2a79f068d0224e.js", "/adhan-home-app/staging/_expo/static/js/web/index-c524f619e78886955c2628a0c5ddae18.js", "/adhan-home-app/staging/_expo/static/js/web/index-c94bd35c0f911bcc2079c08e648c9052.js", "/adhan-home-app/staging/_expo/static/js/web/index-cb8946b87f37eee4947497ddb6a95131.js", "/adhan-home-app/staging/_expo/static/js/web/index-cc4274014b8fd64d22b65f1f1bf39c09.js", "/adhan-home-app/staging/_expo/static/js/web/index-d721c5787bb8cdacd7d556d7b3b1b05a.js", "/adhan-home-app/staging/_expo/static/js/web/index-da87209f176d63a1655581d2c41367fa.js", "/adhan-home-app/staging/_expo/static/js/web/index-dc31a6ce7a3139b80fe620d0c694aa99.js", "/adhan-home-app/staging/_expo/static/js/web/index-e9c41b8b8bd73ce9086381f090a8353c.js", "/adhan-home-app/staging/_expo/static/js/web/index-fd34507c718d86dadcad9d948f844336.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-8bf1898ea239b3ebdde0708e64bcb21d.js", "/adhan-home-app/staging/_expo/static/js/web/ink-cac432cac2515d3e26e84d94e14f4488.js", "/adhan-home-app/staging/_expo/static/js/web/install-6e9ee828546ca52c59aaf8f97ed9583f.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-efaff542ff38be65d5bb1b9fe2bf6e8c.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-97db3c92f5d0fd690da123fa34c012a2.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-8f8fcc89ea09b3b98a90b8c10b62fa3a.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-a6ae030bc3159b08eecf466eaa7b2e28.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-6b43b9c5a9720f8747209c03a04fc65d.js", "/adhan-home-app/staging/_expo/static/js/web/journey-d18e562ca70dd96ac4a8d273b9eb781c.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-e6233ac051b18c73e8198dd5d68e4735.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-693952fa0a8e41bb16ea7f032f6a64ec.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-48a552cec6ad116108baf9f43b597075.js", "/adhan-home-app/staging/_expo/static/js/web/kids-045dbf2d399cf054438039356a0dfd4d.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-51b72d7cb3a34f0228b10d464477065d.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-474d8e9d3adb647b0842c2d6cd7c1c77.js", "/adhan-home-app/staging/_expo/static/js/web/korean-1a2a0fb84cd594a386f223d61ea1b9b7.js", "/adhan-home-app/staging/_expo/static/js/web/learn-49c3ae59e6a8ea7f0fa543c99f6f6be8.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-0f7b7bf4d94b189889c0eba460a01aa9.js", "/adhan-home-app/staging/_expo/static/js/web/library-173b56b4d5158ccd917f250d73412b7a.js", "/adhan-home-app/staging/_expo/static/js/web/live-dd36b2fc65c54fe7702f63d400723fb9.js", "/adhan-home-app/staging/_expo/static/js/web/location-92661e6b508ae84701a131b0d6856c0f.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-784c76b2da2cf65a7f01c4adfecdf6bb.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-f3fd28049472eeb2d90911c225c7462e.js", "/adhan-home-app/staging/_expo/static/js/web/me-51f02494c701c8537fb869e06ab7d38b.js", "/adhan-home-app/staging/_expo/static/js/web/method-41d0350157a5bb252bf6a4785b9da8e5.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-2f66023738a3b8a6ec37163e13be85ae.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-c815b85f29a958d6e4c8dadec034845c.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-9b5f96b6608814c54dc8ee3b80f5214c.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-f6edc2868fc4f8097051dd80ddbf2921.js", "/adhan-home-app/staging/_expo/static/js/web/names-6a8628da43c0df8b555797793f42a2d8.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-3df985696e4f365c29f4a15adeb36556.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-7b3a5426cddfbb6687b7495a67232c16.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-69e8a4c61818b2fa6730ab8dca228720.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-66c22d5e1167a0a61e9a64a7c6fccd59.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-e333126a9ac56b1964a653e303647f28.js", "/adhan-home-app/staging/_expo/static/js/web/packing-fe734ab5644bb9e5a0e41317c4b16954.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-3cd7c0f6732427d43a5f30a583a08883.js", "/adhan-home-app/staging/_expo/static/js/web/persian-199db1c242da264b70455d2d4617afac.js", "/adhan-home-app/staging/_expo/static/js/web/placement-b47409605442845380d79c5cdf7c8724.js", "/adhan-home-app/staging/_expo/static/js/web/placement-f5b697eb46a14705650e4ab4ed2eb2cf.js", "/adhan-home-app/staging/_expo/static/js/web/places-8e7786b1ee365feb186f1916dbaca182.js", "/adhan-home-app/staging/_expo/static/js/web/plan-3da5c47c3a45ba6cf0341d8e10aca564.js", "/adhan-home-app/staging/_expo/static/js/web/plan-794a2093a1dbf2dd86e5cdbba1c5aeb0.js", "/adhan-home-app/staging/_expo/static/js/web/plans-d2f8a4be0e015ab6421f979d14497bd5.js", "/adhan-home-app/staging/_expo/static/js/web/player-0121b32f2865df062be00e7b3c6e21b0.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-27a26cef4aa068484e9353ea47559196.js", "/adhan-home-app/staging/_expo/static/js/web/practice-f056b79c59770d8b93668b77400bd35f.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-8ab69feb69f32604b7d503a9c649e850.js", "/adhan-home-app/staging/_expo/static/js/web/premium-9e3103e467df2a642a948818883155b4.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-e7d161114ac73bb6ccf92bd83f157820.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-3cfde5f608b0b1a32d46114c8814bd27.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-8d9ffb02b6ae98d6ca334cb3ed5d0e36.js", "/adhan-home-app/staging/_expo/static/js/web/protection-c50e111ffff37fefcc6f2aec061799cb.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-4a6f73d9fafdd9a82825bdabfcb497ff.js", "/adhan-home-app/staging/_expo/static/js/web/qada-19fc00a6130d25a97f49e6f0d7edb766.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-5b049f80cde7feeeb6af3782958bacb2.js", "/adhan-home-app/staging/_expo/static/js/web/questions-82e6371cbab97950a3d6ad7698da1891.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-1cf99fe7fa5e39c342d12dcfa4e2691d.js", "/adhan-home-app/staging/_expo/static/js/web/quran-2ac658c3cc02a05df64f1fee24e0d467.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-ba0a4c3a41c81ba1d82ba873b99cdcaf.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-e1681e987b4425c7050ec272db7996f2.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-3d018cedf415bc6c641f927cf3526f42.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-e116d1fb3ca82121e28eb6361ef10a5a.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-0ef2016d4664c2fa04f147bcbfd9a330.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-0fa3e099b8291add86e5a06ad36d13ab.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-8d1182a1a44131edb870b09e1db83268.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-68f223e1b761bb2fe7a4064411c10f14.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-f6e74a840b896f64c540c0719ec2f5c8.js", "/adhan-home-app/staging/_expo/static/js/web/record-3147b4db6dea5bb401da17133d0b7edb.js", "/adhan-home-app/staging/_expo/static/js/web/relief-c6189fd55355d4d0bcee87d5663a1d1a.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-4b910e65aaa9a3c20c20f195dc0cb42e.js", "/adhan-home-app/staging/_expo/static/js/web/salah-f2bc1a85a21f2347d519ad6388df284f.js", "/adhan-home-app/staging/_expo/static/js/web/saved-1140b8d9ec3f786cfeb44c10b36b7d66.js", "/adhan-home-app/staging/_expo/static/js/web/search-c48d4af6f786169d62aa1170fb61e53c.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-9064a254890be7bafd797838e2291dc3.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-7e52f4fbf916b33b6973d020d3ba439b.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-cbd2cdd8c44e930196bf48acc59638c5.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-204e0a684506c9b55407196db84cfad8.js", "/adhan-home-app/staging/_expo/static/js/web/settings-e093ca8efdfcce32c13d687e0376e512.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-b31f3af39afde1092c1ab19e8419e07f.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-53877d1301983262593270eba1aa1132.js", "/adhan-home-app/staging/_expo/static/js/web/signs-4580aeb5ce96a602c55763519b8eec93.js", "/adhan-home-app/staging/_expo/static/js/web/sira-347fc4975ddb1ccd1966a04cdea6a1fa.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-1950ca8d86932ba48681c202846d6099.js", "/adhan-home-app/staging/_expo/static/js/web/sources-73090512cde79788cf771c3a9c61cab0.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-4bb12bae7171aa2dcbcb7af619e9c759.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-23052444f35573e189531b3c6fae0c2c.js", "/adhan-home-app/staging/_expo/static/js/web/spell-5e0d807b800887128cca158f9747109a.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-11349b84f604760703d11228acdc6c57.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-03e1fbf1d30df323bd994e8c66965414.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-d5f0a7e9f17a00e3eddbd7669a8baffe.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-bf112501ee216c9d1430a2f0f56ce0a1.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-905519d7782a56bad034244648043013.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-17a46280d774deaedb3eb79da39ec77a.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-068d4b42a79681367bc3a6ab2b6a568e.js", "/adhan-home-app/staging/_expo/static/js/web/ten-48fdbce7d76082f2278df97cf4480ed8.js", "/adhan-home-app/staging/_expo/static/js/web/terms-8bc8e6c2021d0dda8595787391494555.js", "/adhan-home-app/staging/_expo/static/js/web/today-746dfd6d90ea8faa63fe94e95c4be8d2.js", "/adhan-home-app/staging/_expo/static/js/web/tour-3d8d8491071ec33a556d918046fd6c9a.js", "/adhan-home-app/staging/_expo/static/js/web/travel-92eff67575318d5c7319cef9136f75dd.js", "/adhan-home-app/staging/_expo/static/js/web/trip-24be76684d87cfd1afdf6d1b87465f60.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-37ef901ef3dc65a2c2ca72d17af94281.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-1ce47861c40b8a6aeb603a046411eed0.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-05f9169708a1035f1661960b18de0048.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-70c087d5e46a1ac77a927c43cd47a200.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-98c20f1bd26aa80369657c0261c26520.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-db7c72b933fdcc651c5e4bd9f3729e4c.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-76c233e06755259669ceeae3e0d48768.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-f16324184aa0d96ef50c24820252ca6a.js", "/adhan-home-app/staging/_expo/static/js/web/visa-20e43b2e92db078d188c0aecfdd2824c.js", "/adhan-home-app/staging/_expo/static/js/web/voice-d685e53d8d326b643d6e16900605eec5.js", "/adhan-home-app/staging/_expo/static/js/web/wake-06e2b3d26062f132ac7d3fae618564ee.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-2a3d4f8f3b4eb988b96585d364673f38.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-5d84f9748ee1a66d5e5bb9f0cd91e1f7.js", "/adhan-home-app/staging/_expo/static/js/web/women-bbf109bf8f56d7a478b324d51a13b894.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-6c74195510289f50b93f8910bd9a2de0.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-f72db10674fba45fcb1cd7f15ec3ce3d.js"];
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
