// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v172-rc10';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-f1d16da1f34b3b17a7a40a251b73ba52.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-f3b0969cb113f9ce11b54a247bc8e4ad.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-a5f12775af711aca566e3d4125c83bf9.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-c382e60ecc2425fd001d3d9586e5be14.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-361fa851a06fee983eb18191fa0d7f84.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-09f416a4f2ab5b199380a26d9e4f94fa.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-1fa5ae50c767dba46adee8d3510e873b.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2c508cab94c14c4dc55433edb02573f0.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2d08f0dae2f55a43d5d56fed5ec3263c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-357579e1b69b753e52ab246b0b73943d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-371b059013918efb43db741b4e07b869.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-87184e2f08422209c5cbe2e2f649436b.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ba37be124a1d72094b38eb022dc2eddf.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c3f5d2debcb68232f91b90cec8085baa.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-edd8e514624a763ff5e5b3e6d885409f.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-f3534d955a39d389b585d69faa77c3a1.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-49605a24823978fccea946ac33781ff7.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-9008c30206c8ec149e0d2989f2e935f1.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-5281c5c384d5aa7886f4feeab3b0ef31.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-a093b39a39606efdecd217bc11136cc8.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-7e34017d7c945b29438fa940ccbaf420.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-6743b31337328d19d07e2a7705e11bf4.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-953e623ddcee5ed1d076cc73aabe6f96.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-1e0a588322115cc869c343a73cee008a.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-17fc769b6234c620bd9f58c73049ce31.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-4a6ebf4558af51bfefaecd593bc41136.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-676774e6b19e752cedefde2098b9b5a9.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-85bcd6b54386f018d17f41820796126b.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-9d1cbb3f1648bbe3ca2d22b315d37bb2.js", "/adhan-home-app/staging/_expo/static/js/web/__common-aa9ccc92be75a626297541cdc79987e4.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-95387a92dca6fdb13297a7733d884463.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-f7abdf7dd9a16ff7ff8df520d582ac7d.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-0c6c31c1698bf73efd965e9e34c01b3f.js", "/adhan-home-app/staging/_expo/static/js/web/account-3c3f2a005ebdd146dbff450488fa7b61.js", "/adhan-home-app/staging/_expo/static/js/web/adab-a81a5900e93615da930965735c327fb0.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-04368e7761fbb7bb7e96df359d8957d3.js", "/adhan-home-app/staging/_expo/static/js/web/admin-8e748f4f24f8fa11f03faec1be2f41d7.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-29122ab57f68c087efa9ee27faf4b00f.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-0f2ee72f2c71149996cc98713b39d9c5.js", "/adhan-home-app/staging/_expo/static/js/web/ask-04fed94bb8c4891356c854ca0a88a228.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-5e66141d986a674025643b05857c1a8b.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-8876605d2f5949e6c8586d290fde93f4.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-f44d3ba4c593356d4944e6e66a0b2202.js", "/adhan-home-app/staging/_expo/static/js/web/book-f39363738a977533499b10cef8f299f4.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-3db6d927bb24cefe01b34b0938a01a11.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-453a9f6176b03ab9dcb6bb2accc45b8c.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-7c674fb7b4825771ca0248dc04a29130.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-f53d1535c1a70befabaece7a586d89a6.js", "/adhan-home-app/staging/_expo/static/js/web/chat-8d2211fb63eb0b2c1290e8ade9b2712c.js", "/adhan-home-app/staging/_expo/static/js/web/check-68b6817498dff4101bc5cac6d7b11f86.js", "/adhan-home-app/staging/_expo/static/js/web/claim-f4a1dd5567b368fc0ca1fd2eb6de1adc.js", "/adhan-home-app/staging/_expo/static/js/web/collections-1361d468d5c49b4869996d63f76d4bb9.js", "/adhan-home-app/staging/_expo/static/js/web/companions-41dec47b225825af32341aa82e7a6d33.js", "/adhan-home-app/staging/_expo/static/js/web/consent-66a917519a2c4b520b9c8812ebc5e1ca.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-14e8625e46694d8129db5bebb1b88b0c.js", "/adhan-home-app/staging/_expo/static/js/web/costs-2ab34b230982831efca2468a77a1dc7b.js", "/adhan-home-app/staging/_expo/static/js/web/counter-7e08108a02ec17bb6d636751e1365c8c.js", "/adhan-home-app/staging/_expo/static/js/web/dates-166554ae67f9df779d837e08268b56d2.js", "/adhan-home-app/staging/_expo/static/js/web/detective-bcbac36b94ceea5b5a544590739be717.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-b03672075d766e6a091734dd738022c0.js", "/adhan-home-app/staging/_expo/static/js/web/discover-98483c465e89ce9f8b023049fe40a4b6.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-c9d96d0e9ee7c464090a7db8198ef00d.js", "/adhan-home-app/staging/_expo/static/js/web/duas-23a14bb70cb3b64dd47dd24097435b21.js", "/adhan-home-app/staging/_expo/static/js/web/edit-1489a178bf9143ad8487318c7206f1d0.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-4c8e6962953b89919a3acb0eb1fe2012.js", "/adhan-home-app/staging/_expo/static/js/web/entry-be7b009acfaabd49909123a051a0c571.js", "/adhan-home-app/staging/_expo/static/js/web/events-e0b32bf9aa42197ef72acb2b6fb21196.js", "/adhan-home-app/staging/_expo/static/js/web/explore-4bbccde3cda391d6e604ff8ba89995df.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-498181eeeaf85b7004c97d8b90bf0def.js", "/adhan-home-app/staging/_expo/static/js/web/features-e2a2913818bd5b48959f4aa8d99cd6c0.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-e93377bbb2f3dc8783d1094c7e19e009.js", "/adhan-home-app/staging/_expo/static/js/web/flights-59867a759a287087fd7eb10a577a2147.js", "/adhan-home-app/staging/_expo/static/js/web/focus-bcf4f86f5fec90c1bd3921e085f23f80.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-9bbb25294da0d9fd19c81dbd963c4c15.js", "/adhan-home-app/staging/_expo/static/js/web/food-2c21d3018d850b1d50fc443458c786b6.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-fcebf461d10811ca013961bf739475b1.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-adba985c1737de9e8c33ec87c07e4b99.js", "/adhan-home-app/staging/_expo/static/js/web/french-cc5276b87cfdc344294fbaef4db077a5.js", "/adhan-home-app/staging/_expo/static/js/web/garden-1a4e4a2b9cbded7ebfc5c2fc0357561b.js", "/adhan-home-app/staging/_expo/static/js/web/german-c3fc455a40ddee52495862c8be773a01.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-84a315c27829c65914f4a6ec5cc4c269.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-448f5e44fa13bdf110761e344b220c35.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-9991c33ad9519676e990487e8e768285.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-4a54810e4157bac9d579a73c5a2cf483.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-6dccccf7d15f0487196c2d9ed6c93439.js", "/adhan-home-app/staging/_expo/static/js/web/halal-2f2b77702e19a4559339030897f2925a.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-8412c59319255dd86f4b113b5857df26.js", "/adhan-home-app/staging/_expo/static/js/web/heart-9cc081804060b272310f978f7a1e7a67.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-d7f41201e9284a02e920e6d3e434fc19.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-f13f6cad21ec4d2c988c386ab7f4fe30.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-007dfff759bb5503029c51645f4680eb.js", "/adhan-home-app/staging/_expo/static/js/web/history-afa8a0847ddf5856dc20969ba9fe015a.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-77e76d2b23429bd6aa133557cb39a489.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-aa4c5100f20588d32f5ea45ad2f588cb.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-c3b669b2c09e3a813142f1c8ce8c7430.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-af87c18a2fcfe82930beb2027c0f0021.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-6b04cafc3a4bc4c6176cb1098a213ffb.js", "/adhan-home-app/staging/_expo/static/js/web/index-0b7b8e6b227d8dc4c264c2c795a2fcd0.js", "/adhan-home-app/staging/_expo/static/js/web/index-121cf259af23fa16d7f1c3f9f823a038.js", "/adhan-home-app/staging/_expo/static/js/web/index-18d62dc49bb9588eeaa8f24faeae8c42.js", "/adhan-home-app/staging/_expo/static/js/web/index-1e44b14694818092876d57dbf02a3db1.js", "/adhan-home-app/staging/_expo/static/js/web/index-241664c348230aceb006e5b59c6e47ac.js", "/adhan-home-app/staging/_expo/static/js/web/index-2fab3ad0ef7c93a8361052e74be8d9b9.js", "/adhan-home-app/staging/_expo/static/js/web/index-34694fddee5b062bd440dc7bb284808b.js", "/adhan-home-app/staging/_expo/static/js/web/index-376e61f5cd2028a03bbfec8ade23bef5.js", "/adhan-home-app/staging/_expo/static/js/web/index-48b6011fd607b066f98ee00fbf8a6f65.js", "/adhan-home-app/staging/_expo/static/js/web/index-63149c29d249add09f6aa7dac6b04e40.js", "/adhan-home-app/staging/_expo/static/js/web/index-67ff7687964994b9a6a4b8ddd593caec.js", "/adhan-home-app/staging/_expo/static/js/web/index-84b80e98a6a40c4a9053a34a926a1c6b.js", "/adhan-home-app/staging/_expo/static/js/web/index-889d36e206cd2e48f2e2ee3c8e3c1812.js", "/adhan-home-app/staging/_expo/static/js/web/index-a35f0bf81c0a817b0148051cf31836b9.js", "/adhan-home-app/staging/_expo/static/js/web/index-c1131543cbfd1be1da2a79f068d0224e.js", "/adhan-home-app/staging/_expo/static/js/web/index-c524f619e78886955c2628a0c5ddae18.js", "/adhan-home-app/staging/_expo/static/js/web/index-c94bd35c0f911bcc2079c08e648c9052.js", "/adhan-home-app/staging/_expo/static/js/web/index-cc4274014b8fd64d22b65f1f1bf39c09.js", "/adhan-home-app/staging/_expo/static/js/web/index-d721c5787bb8cdacd7d556d7b3b1b05a.js", "/adhan-home-app/staging/_expo/static/js/web/index-da87209f176d63a1655581d2c41367fa.js", "/adhan-home-app/staging/_expo/static/js/web/index-dc31a6ce7a3139b80fe620d0c694aa99.js", "/adhan-home-app/staging/_expo/static/js/web/index-e9c41b8b8bd73ce9086381f090a8353c.js", "/adhan-home-app/staging/_expo/static/js/web/index-fd34507c718d86dadcad9d948f844336.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-5b215c7b5c78d28fece71fdd837c202a.js", "/adhan-home-app/staging/_expo/static/js/web/ink-cac432cac2515d3e26e84d94e14f4488.js", "/adhan-home-app/staging/_expo/static/js/web/install-6e9ee828546ca52c59aaf8f97ed9583f.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-efaff542ff38be65d5bb1b9fe2bf6e8c.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-6e046c02718d972935c67841ad63528e.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-8f8fcc89ea09b3b98a90b8c10b62fa3a.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-3f0450829342b6f88442ad5dc32e3790.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-e04bb114e01bd49138d0998106fb4195.js", "/adhan-home-app/staging/_expo/static/js/web/journey-d18e562ca70dd96ac4a8d273b9eb781c.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-e6233ac051b18c73e8198dd5d68e4735.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-5f306d25e57b0455d882a9dcb22e48be.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-9df356a4203722ee738147f43d8019ee.js", "/adhan-home-app/staging/_expo/static/js/web/kids-86ed977c2c19b96f4c39c421495f5fdc.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-f50d099bec9291c58aec94a33c8c1ffa.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-9ed77504c1409a595ad1c0f5a949f18f.js", "/adhan-home-app/staging/_expo/static/js/web/korean-6e40f8b8cbe0b91717511838ee0ea06c.js", "/adhan-home-app/staging/_expo/static/js/web/learn-49c3ae59e6a8ea7f0fa543c99f6f6be8.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-e69e5675a7427e05953ff0a7decc4596.js", "/adhan-home-app/staging/_expo/static/js/web/library-173b56b4d5158ccd917f250d73412b7a.js", "/adhan-home-app/staging/_expo/static/js/web/live-dd36b2fc65c54fe7702f63d400723fb9.js", "/adhan-home-app/staging/_expo/static/js/web/location-92661e6b508ae84701a131b0d6856c0f.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-dde700e62e32a18867900dc3f92ebb8c.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-d3e38df2719e5bf2b19e66e3b9ee3091.js", "/adhan-home-app/staging/_expo/static/js/web/me-51f02494c701c8537fb869e06ab7d38b.js", "/adhan-home-app/staging/_expo/static/js/web/method-41d0350157a5bb252bf6a4785b9da8e5.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-2f66023738a3b8a6ec37163e13be85ae.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-c815b85f29a958d6e4c8dadec034845c.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-5373fcfdef1952b36ff881f01e2bfb4d.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-cabb0bc9b2a3bfad35d0b555c9e1123a.js", "/adhan-home-app/staging/_expo/static/js/web/names-d24f8ec7f465b00ff1c95e2cd3a945f3.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-3df985696e4f365c29f4a15adeb36556.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-33a40f9e93bc0d6b20b6c6139f8a9801.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-189ca3c6031ac87ff14a0408115bc708.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-66c22d5e1167a0a61e9a64a7c6fccd59.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-e333126a9ac56b1964a653e303647f28.js", "/adhan-home-app/staging/_expo/static/js/web/packing-fe734ab5644bb9e5a0e41317c4b16954.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-cd073a57007a9ae9ad7226cb814d348d.js", "/adhan-home-app/staging/_expo/static/js/web/persian-30f4f711571d9766f6bc3fa4e9ffa8b9.js", "/adhan-home-app/staging/_expo/static/js/web/placement-b47409605442845380d79c5cdf7c8724.js", "/adhan-home-app/staging/_expo/static/js/web/placement-f5b697eb46a14705650e4ab4ed2eb2cf.js", "/adhan-home-app/staging/_expo/static/js/web/places-8e7786b1ee365feb186f1916dbaca182.js", "/adhan-home-app/staging/_expo/static/js/web/plan-3da5c47c3a45ba6cf0341d8e10aca564.js", "/adhan-home-app/staging/_expo/static/js/web/plan-794a2093a1dbf2dd86e5cdbba1c5aeb0.js", "/adhan-home-app/staging/_expo/static/js/web/plans-d2f8a4be0e015ab6421f979d14497bd5.js", "/adhan-home-app/staging/_expo/static/js/web/player-0121b32f2865df062be00e7b3c6e21b0.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-27a26cef4aa068484e9353ea47559196.js", "/adhan-home-app/staging/_expo/static/js/web/practice-f056b79c59770d8b93668b77400bd35f.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-8ab69feb69f32604b7d503a9c649e850.js", "/adhan-home-app/staging/_expo/static/js/web/premium-9e3103e467df2a642a948818883155b4.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-e7d161114ac73bb6ccf92bd83f157820.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-11f857d95957b5f9cd06e7b228bed2fc.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-8d9ffb02b6ae98d6ca334cb3ed5d0e36.js", "/adhan-home-app/staging/_expo/static/js/web/protection-5a44efe4351837c03dca63128fa80416.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-4bbed84377bff2aaf3011adb17635409.js", "/adhan-home-app/staging/_expo/static/js/web/qada-19fc00a6130d25a97f49e6f0d7edb766.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-5b049f80cde7feeeb6af3782958bacb2.js", "/adhan-home-app/staging/_expo/static/js/web/questions-444acffc4b17870f7b30ca61c3b6a460.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-1cf99fe7fa5e39c342d12dcfa4e2691d.js", "/adhan-home-app/staging/_expo/static/js/web/quran-2ac658c3cc02a05df64f1fee24e0d467.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-ba0a4c3a41c81ba1d82ba873b99cdcaf.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-e1681e987b4425c7050ec272db7996f2.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-3d018cedf415bc6c641f927cf3526f42.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-e116d1fb3ca82121e28eb6361ef10a5a.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-e0486d192595224f5cac33c4d20d64eb.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-0004ac5e6c22d946e365322b60d79a81.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-b193ee8008776f4be005e8bee50ec1c1.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-68f223e1b761bb2fe7a4064411c10f14.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-7ec4d85da5f9b285123bbd7390675204.js", "/adhan-home-app/staging/_expo/static/js/web/record-3147b4db6dea5bb401da17133d0b7edb.js", "/adhan-home-app/staging/_expo/static/js/web/relief-6c3b7ec5c3e24c419d79dae68d15fc59.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-fa6224e4655e469cb96fd48294ca2acd.js", "/adhan-home-app/staging/_expo/static/js/web/salah-107a14fe6e1a34dbb61c545afcca5f1a.js", "/adhan-home-app/staging/_expo/static/js/web/saved-1140b8d9ec3f786cfeb44c10b36b7d66.js", "/adhan-home-app/staging/_expo/static/js/web/search-c48d4af6f786169d62aa1170fb61e53c.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-9064a254890be7bafd797838e2291dc3.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-d9164c72e580dfaf3a1209b540b8f749.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-21eb4339457e31c6455c9e3d9201d9e9.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-204e0a684506c9b55407196db84cfad8.js", "/adhan-home-app/staging/_expo/static/js/web/settings-a1a96dc38f0644d9c4c8df96ae0a81ee.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-9d51c30569691f63844e2022f38bc371.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-53877d1301983262593270eba1aa1132.js", "/adhan-home-app/staging/_expo/static/js/web/signs-68b9b4d974b0299dbcf4860779d2329b.js", "/adhan-home-app/staging/_expo/static/js/web/sira-347fc4975ddb1ccd1966a04cdea6a1fa.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-ec41debc34b6ab3897905f322c7e68ea.js", "/adhan-home-app/staging/_expo/static/js/web/sources-73090512cde79788cf771c3a9c61cab0.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-fdad732a95977a213b1a11425b2fb5dc.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-23052444f35573e189531b3c6fae0c2c.js", "/adhan-home-app/staging/_expo/static/js/web/spell-5e0d807b800887128cca158f9747109a.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-babfdffc729fbc7ffb81b2f0285874a2.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-99d64b72013cdbf8f6c96b2162c5feb6.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-49485224a61838e43e36ba0de494e281.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-71670c4ac3856624abe9f093d4262275.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-5045bb9639bc272a93aaef3546049c99.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-928534c2c8ccfc8b5afbfed4e6fba8fc.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-068d4b42a79681367bc3a6ab2b6a568e.js", "/adhan-home-app/staging/_expo/static/js/web/ten-5169c1d984576a93243a42f8af09aa26.js", "/adhan-home-app/staging/_expo/static/js/web/terms-8bc8e6c2021d0dda8595787391494555.js", "/adhan-home-app/staging/_expo/static/js/web/today-746dfd6d90ea8faa63fe94e95c4be8d2.js", "/adhan-home-app/staging/_expo/static/js/web/tour-3d8d8491071ec33a556d918046fd6c9a.js", "/adhan-home-app/staging/_expo/static/js/web/travel-92eff67575318d5c7319cef9136f75dd.js", "/adhan-home-app/staging/_expo/static/js/web/trip-24be76684d87cfd1afdf6d1b87465f60.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-37ef901ef3dc65a2c2ca72d17af94281.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-0523cb6b7c15bf1d0431eb622dfa2378.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-05f9169708a1035f1661960b18de0048.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-70c087d5e46a1ac77a927c43cd47a200.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-81f640752452e7643dca0f95eaa5ba9b.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-282fcbf40b8ba891a31d70bb7e81d897.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-76c233e06755259669ceeae3e0d48768.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-f16324184aa0d96ef50c24820252ca6a.js", "/adhan-home-app/staging/_expo/static/js/web/visa-20e43b2e92db078d188c0aecfdd2824c.js", "/adhan-home-app/staging/_expo/static/js/web/voice-d685e53d8d326b643d6e16900605eec5.js", "/adhan-home-app/staging/_expo/static/js/web/wake-bd0386363e9306e545c3e4c1a665bcd0.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-2a3d4f8f3b4eb988b96585d364673f38.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-5d84f9748ee1a66d5e5bb9f0cd91e1f7.js", "/adhan-home-app/staging/_expo/static/js/web/women-73fb6b8683d4c427fb38eed035b769a7.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-74e6c0c96e04a673c9f8e033fe9973aa.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-f72db10674fba45fcb1cd7f15ec3ce3d.js"];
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
