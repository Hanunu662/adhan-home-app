// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v180-v180-rc1';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-8431c003af76d51d962c7371e117d083.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-8ac12f965d282fd105b25801392234df.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-0a568d2d3cbdcca5c473d498502c3ef0.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-89ff6e0c2e41d3c70bb2809a7ea0b736.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-99009fdb9d0aa36b7ed6b08dccf1af30.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-272435e3313ecd979befc8812c901cf5.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2ad0d1395cb81121706587471356a279.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2f6a22aa45b02bb45e3444f51f4a61cd.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2fc753d1fcdcfd4a4fc4ed2d825ba968.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-37ad5fb92ed53798cbd73669c4765ae9.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-489dd65ff70dcd4023bd4b79a5cea2ee.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a016a35b4531c231a9b11c8378d329ad.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a524892c1168d59ef96bf771f4a1c558.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c88a4aed0d3a259451d44dc812c1a6aa.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c91aa369c35b9f7ff6d95fda19a1730f.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-d51d227ea1f6cb7ce6fc4cb8181b16ed.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-e091782137b5645efeec656a84804e0f.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-b877dabf6225df62a75274d5a54a659f.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-167119c606bacb92e5be20a7f82059f5.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-1d2018cd8b42029a3a33e61f74e07e97.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-e44087ca75d413a62a1badeb7c5c40db.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-ba498c9f0b34d492e0db08d46ba7e79a.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-a238c9720c382e51b1f9208bc7ec5e39.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-d996e537413b94147e50ec99f51f4fb0.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-8ee455be21e0cdc07b7b4fba395e4dba.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-2746e45a9bd40b3b76ce58bdba6768df.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-5939380d7736ba2b31bfb0e97de43eae.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-833fed9a80c3d45004829c5ebae9c7fb.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-a63ccf4b71aadc8401d946be9edc380a.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-b5389fc96a50e80277020fd2067e7fb1.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-e099c596999fd2ec1aa131fc5ae5a669.js", "/adhan-home-app/staging/_expo/static/js/web/__common-d5795d3721b74234178ad2793a60fd13.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-9caeb499d4f6dc2dc6967faedd5b3472.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-bd7bd11a3c8383a8cee9a53f6e8f85a3.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-eccf44ff294e58e9e351ef65162b593d.js", "/adhan-home-app/staging/_expo/static/js/web/account-3744e6684dba3587eb1a7164e0e6eea7.js", "/adhan-home-app/staging/_expo/static/js/web/adab-1db3670a317f395ae8b55b43d11d2b5e.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-now-9688fdf4701931fc29f56c7d782e17e3.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-90da9d133dd05633d2e50739ce6c6c4b.js", "/adhan-home-app/staging/_expo/static/js/web/admin-c0d2c0f768315a98ddbf2eb593876ffa.js", "/adhan-home-app/staging/_expo/static/js/web/app-lock-483a6ec1d3dbed8ae4382c26ca33e07a.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-d4465080aba01af88457629933d4a5ed.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-8a65f36a8483a59e4d145a92ca5aabc8.js", "/adhan-home-app/staging/_expo/static/js/web/ask-6e8158c62832feb16b9aab5fa564353a.js", "/adhan-home-app/staging/_expo/static/js/web/audiobook-d9d73bef4393bff9e084d837654fdfd2.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-2f53cecde83ddea3b59dd86f3a8fc588.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-4ad12593f3a4f4dc1a3a657fdeee9c58.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-b57ae9c4a4fcfd8a819770304e9849dc.js", "/adhan-home-app/staging/_expo/static/js/web/book-20a226790977fdd32d4518184e7eadbf.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-a946a3b30a79eac63da9892cdef12310.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-362277da7571140a69ce95cd79edadee.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-0f35886bd5f7272e49637af9d2d2c6ef.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-72a7607871b8e6e46133258316350961.js", "/adhan-home-app/staging/_expo/static/js/web/cards-e523f9762423d9e2e7087205272f5a2d.js", "/adhan-home-app/staging/_expo/static/js/web/chat-79315a3c3c8bcda68b059551509141aa.js", "/adhan-home-app/staging/_expo/static/js/web/chat-c6e0ec3f264d257a6e2aecc42ef00ea8.js", "/adhan-home-app/staging/_expo/static/js/web/check-e5d5cac2fda0c8ea3c10a5acd65e12cd.js", "/adhan-home-app/staging/_expo/static/js/web/claim-db489e7be2e7da979af1178ae20a1b72.js", "/adhan-home-app/staging/_expo/static/js/web/collections-f27de8a429335e58969dbd676e78e63e.js", "/adhan-home-app/staging/_expo/static/js/web/companions-dd69f87c44e393c69855ece661871de5.js", "/adhan-home-app/staging/_expo/static/js/web/consent-89c1679c961d59ae5965d486fe4e1c4d.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-5076cdfbe0bc0ea962323f2bb36acc81.js", "/adhan-home-app/staging/_expo/static/js/web/costs-01f025274a6400e149daaac8dfd2a87a.js", "/adhan-home-app/staging/_expo/static/js/web/counter-48db87834b618b5dce877af16c0f9307.js", "/adhan-home-app/staging/_expo/static/js/web/dates-ad41f9cd25170b79360b5792349f06c3.js", "/adhan-home-app/staging/_expo/static/js/web/detective-26e6710273f54504fc26ef48649bdb77.js", "/adhan-home-app/staging/_expo/static/js/web/device-tests-0c84d84f3ffc4107cfdc2b70b1a26b5a.js", "/adhan-home-app/staging/_expo/static/js/web/dialect-ae4f71150c04714923b1af836c6b2d11.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-e4babb2de8f549872e11c6d847e5dce6.js", "/adhan-home-app/staging/_expo/static/js/web/discover-02ea9808e61e78ddb74c8391e0a3f7f2.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-166da745718c728771795cfd7db9d5c0.js", "/adhan-home-app/staging/_expo/static/js/web/duas-2b71036657f8c62bb2ef8c0c9c60c46c.js", "/adhan-home-app/staging/_expo/static/js/web/edit-d854cf196d921be7a93194a6e1348678.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-6290d2b47ed90f0faf824d812506460b.js", "/adhan-home-app/staging/_expo/static/js/web/entry-9eee0a9e9b21bff29760420273fcde99.js", "/adhan-home-app/staging/_expo/static/js/web/events-f8c75b1a49f9595494cc172046d0ff5d.js", "/adhan-home-app/staging/_expo/static/js/web/explore-141728f25275d3dd18da959183667860.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-16ad982335ea1c87448669f10cf6a8b6.js", "/adhan-home-app/staging/_expo/static/js/web/features-03a765da53c14bd03210a01c04fb4230.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-158d97dc3b2b1e9fe9aba141d0b20fbd.js", "/adhan-home-app/staging/_expo/static/js/web/flights-f7861ad81526ce63e24fa5c6f3207589.js", "/adhan-home-app/staging/_expo/static/js/web/focus-b65c43cec0be9062955c22dbdd51e871.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-02934ff8d9c39049dbee226d7d59445b.js", "/adhan-home-app/staging/_expo/static/js/web/food-a685a106bfbef2bbe26f6f5a7e23e59b.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-fa665afa7cbbbc5b0566c3fb4bb93674.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-a7af8b522149a579e55d1cb924fab70d.js", "/adhan-home-app/staging/_expo/static/js/web/french-67a9f3d57ffe252e8428a82cadcda9db.js", "/adhan-home-app/staging/_expo/static/js/web/garden-b5d58dffd89a02cc82c2112bd9cfe199.js", "/adhan-home-app/staging/_expo/static/js/web/german-047a6e0096de0fe9e56605b259f1b296.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-745e0bbd45e11d71e3b8efac7050b530.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-1af96a70d86052bf50e5c4f295b4c278.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-lists-88d1eeeda34cb3635bfec54595c4fa63.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-2b7d9d72fe504bac2bd62935246d827b.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-11dfe64cfc4fc248f7511ac7f8d093e5.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-39ebc8805602496513f9abdac54a758b.js", "/adhan-home-app/staging/_expo/static/js/web/halal-e8e6a33233ad6b17af978aca02215396.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-2a83c3f64ed1c2ee479305bd26e37819.js", "/adhan-home-app/staging/_expo/static/js/web/heart-713adcdb5b26e0d7ced34fc6e84164ca.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-cf187c6d5d037f597c434c596350693e.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-f2d5492fbeb5c0a57bd2ca018b25e4c4.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-48f2c65da048b8bc4c6e1d2119b54586.js", "/adhan-home-app/staging/_expo/static/js/web/history-2e2f4d9cbbab119f4b27c428a45fb94e.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-1e8e996b65a2bfc50a46b08664fde906.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-5200f1e789c6c802ce727b5f4bbcc733.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-fca3541d13fa3f9d63fd729ee141d14b.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-3db42dbe7bae88e43ecc4cfbc6d8cddd.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-d115d690fa5c96c8f6719671a9ada7b8.js", "/adhan-home-app/staging/_expo/static/js/web/index-01fee4d17a105e8357fff887d6b433ae.js", "/adhan-home-app/staging/_expo/static/js/web/index-0475f27f8732652217cf058932eab293.js", "/adhan-home-app/staging/_expo/static/js/web/index-0753f0e964207cd689cac4ad1bb6e704.js", "/adhan-home-app/staging/_expo/static/js/web/index-1426a096692b5dc0bffada2d2517d37d.js", "/adhan-home-app/staging/_expo/static/js/web/index-2a27286cb195765d852d9d8a137d0409.js", "/adhan-home-app/staging/_expo/static/js/web/index-2e316787b44b16e6b6174f7d0a2518e2.js", "/adhan-home-app/staging/_expo/static/js/web/index-3d297cbd12e9fd013e666982c761b5cd.js", "/adhan-home-app/staging/_expo/static/js/web/index-3d7764b024c222287d96b74e1cc4e725.js", "/adhan-home-app/staging/_expo/static/js/web/index-43c1618d98a8703392fa37c14cf36f8c.js", "/adhan-home-app/staging/_expo/static/js/web/index-4bdfbb1f69e645ab38f91499b84d2368.js", "/adhan-home-app/staging/_expo/static/js/web/index-5807194e70ab64a1a5904b5a72c9f46b.js", "/adhan-home-app/staging/_expo/static/js/web/index-59ec6eca929e71cc27580497d1649ceb.js", "/adhan-home-app/staging/_expo/static/js/web/index-5d46bf80e7a0657765f1a4adb4420ea1.js", "/adhan-home-app/staging/_expo/static/js/web/index-6d4c7ed81ed40e6ae1ba98350ad0e7ca.js", "/adhan-home-app/staging/_expo/static/js/web/index-6ec4bbfb8c3aafa73655bc1f5a0c6109.js", "/adhan-home-app/staging/_expo/static/js/web/index-8ef24ae659689f85ef5c46a25a835765.js", "/adhan-home-app/staging/_expo/static/js/web/index-9347f44ce28815b1f5c2e0b17eeb50f6.js", "/adhan-home-app/staging/_expo/static/js/web/index-93ba3305be9319c12136163e58f7ddb2.js", "/adhan-home-app/staging/_expo/static/js/web/index-9c65c4565a150df4ae0f51e0fef5ab9c.js", "/adhan-home-app/staging/_expo/static/js/web/index-9e1ffe6e28ed06210071e44f9be59b70.js", "/adhan-home-app/staging/_expo/static/js/web/index-ab449d965398f73f162453685c809182.js", "/adhan-home-app/staging/_expo/static/js/web/index-be990605b41b0c1ff8777126b42e60d7.js", "/adhan-home-app/staging/_expo/static/js/web/index-cf4ca1ee1dc4eaafc3275eef4eeb42fa.js", "/adhan-home-app/staging/_expo/static/js/web/index-cfc10ca8d40a90f42818f0ecdea9b2c4.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-78e430cac5371f068c41d42c9e25bdaf.js", "/adhan-home-app/staging/_expo/static/js/web/ink-299ef24a014b70007977cc4c5fc60e8a.js", "/adhan-home-app/staging/_expo/static/js/web/install-b4513533905689038fe2242244597571.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-5686a6f8fa91bbf35637bee8e65347c5.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-ebce35ec75bc7833bf09e65c3cf92b3a.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-43c2e175f03e66b5e3509175122759e3.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-833c1d41062f6efcf54fd36767eaba12.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-f72a88c034780bd438a8c753ebb1faed.js", "/adhan-home-app/staging/_expo/static/js/web/journey-af2413848c5e115e20fde7772ade083f.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-22827589907f3386fa7468df170a3cdf.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-727873f53ded6b9c83548b08a62633f0.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-4a8bc606f52e8a190607d8e81513a24e.js", "/adhan-home-app/staging/_expo/static/js/web/kids-d103d6be55ffe76bd2885df799546c94.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-71d83c9ff74572aeda8f84e10af141c7.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-85e7e380516bc581bc47077b36869023.js", "/adhan-home-app/staging/_expo/static/js/web/korean-5816257418a7ff482ec6b324aa6f6b82.js", "/adhan-home-app/staging/_expo/static/js/web/learn-fec6766840dc44546224b91983f7ee54.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-c9f9e838f5f85fea0b8f40bdb6252aed.js", "/adhan-home-app/staging/_expo/static/js/web/library-97c904c0a93ad78cfeece048948333fd.js", "/adhan-home-app/staging/_expo/static/js/web/listen-2ea6db7041e2ccd95a5a23193c2defea.js", "/adhan-home-app/staging/_expo/static/js/web/live-144974ba7c9fdf0bff52166058dab4d6.js", "/adhan-home-app/staging/_expo/static/js/web/location-1062bd8bd583198128e8592087aa7f54.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-c8b3ebb8d00f6edbb5506c62b6a1e09d.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-d5ed134f83716fb367a678de8ba47a26.js", "/adhan-home-app/staging/_expo/static/js/web/me-51b28628604ba2708e21b5795c806cbe.js", "/adhan-home-app/staging/_expo/static/js/web/method-a0aa28d5d38fe37671330beb491a0b23.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-645d5799e85ed712f7886412e7d8563c.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-3d1bd2880902f0d925c34d502b985127.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-fdef1917338f46bd3723b27a8cc7cc1e.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-474bfbf292a96b309a07eeda01090ee5.js", "/adhan-home-app/staging/_expo/static/js/web/names-70aca94f37695005203bba93187aef52.js", "/adhan-home-app/staging/_expo/static/js/web/names-f0073d440547ad9b01797e641ce99e76.js", "/adhan-home-app/staging/_expo/static/js/web/names-watch-9d6ceaa25ee8b4828ff9976289246913.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-bb282faa296cf0e0c4bc7b58dc943962.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-2fa7cfb33c7b585d83927248665688c5.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-7b3f02c000c1297c3f51a7fcb58d3b7e.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-eb5751818405ca429e75e7988e3f2778.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-3a99636b1408bb88d29b6d16e739d0ec.js", "/adhan-home-app/staging/_expo/static/js/web/packing-4f25e1b0077f7903f391235c3913aa31.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-445516f118ddead252fb4b493ca3575f.js", "/adhan-home-app/staging/_expo/static/js/web/persian-1fa9530b2506f45888b4c2b099aed991.js", "/adhan-home-app/staging/_expo/static/js/web/placement-15f88947c830897236a3eb92cc10e50a.js", "/adhan-home-app/staging/_expo/static/js/web/placement-542b5fb5252ae8ed36af828ba7ec6e5b.js", "/adhan-home-app/staging/_expo/static/js/web/places-4aaa53b3132182c3b61354f53694d66b.js", "/adhan-home-app/staging/_expo/static/js/web/plan-6e7dd1160699def769f5ecd922191366.js", "/adhan-home-app/staging/_expo/static/js/web/plan-dbcd666da027229041b7989642d35404.js", "/adhan-home-app/staging/_expo/static/js/web/plans-3df63a0609a144b793103e440d5eec36.js", "/adhan-home-app/staging/_expo/static/js/web/player-36fb4a2b4242180037c20a0c51e09c49.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-cfa9623d14528558407a75d643f3c4cd.js", "/adhan-home-app/staging/_expo/static/js/web/practice-525aa3e9e8a2deb67dddc7c4a86cd386.js", "/adhan-home-app/staging/_expo/static/js/web/pray-now-fbbd5f3af4115d6be402083f341e6a1d.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-7266521d3c4a4dcc4f162634b482983f.js", "/adhan-home-app/staging/_expo/static/js/web/premium-3f4e6ae42e7364a7918e6341ec9a69db.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-96d39bccd6486faead4068f96233ebd2.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-92b131574feaf91ce7c17093eb6de0a8.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-dc3c87492bf46a12bcebf95745a7b188.js", "/adhan-home-app/staging/_expo/static/js/web/protection-4ee5f07c50cc588acef721af1f5ad566.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-5252afa4003f323e26780f0c1d3fc78e.js", "/adhan-home-app/staging/_expo/static/js/web/qada-fb1b7763e0bda4ae1b65b8b6ae71337e.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-ebdec9c243a9199215ac7d094996ae4a.js", "/adhan-home-app/staging/_expo/static/js/web/questions-611660336089adeeccc1cbcf6c06d5f3.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-68f76dc9171d98f5a51679cd218944da.js", "/adhan-home-app/staging/_expo/static/js/web/quran-1171944dda36d617c4dacc5b5a261029.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-54d88ea9c461b14b0c52f8adb29c70af.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-307eb88f54cb24b0809118220fadc9cc.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-98037804d9bd1879b64c221dace41aee.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-248a98a9ebc75808686ef41d68681a99.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-938af6f3c4617b9c2153076e67fba556.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-90c4e1649c1e5e365a49599806b96c9e.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-c2abe21e7d0293fbc80e4fb42c1ea673.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-06dc56c071a40609a884de06637328d3.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-08fe94807b63c53b67a2ceb4829782ea.js", "/adhan-home-app/staging/_expo/static/js/web/record-4ff722af105301d9f1d3919c0d2fc746.js", "/adhan-home-app/staging/_expo/static/js/web/relief-d21b6571756b41ef9392de6e74adb89b.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-8b502385eea5e66febea4900ac6f61ca.js", "/adhan-home-app/staging/_expo/static/js/web/review-866a4eec0fe966de262e204e38c68ff7.js", "/adhan-home-app/staging/_expo/static/js/web/review-e34603d10459b7f202acc227601574b0.js", "/adhan-home-app/staging/_expo/static/js/web/salah-2607f259e39d3b3c048db9ffe1b98fa4.js", "/adhan-home-app/staging/_expo/static/js/web/saved-b3cd4fba5c5da87768a3ad46b168dc5e.js", "/adhan-home-app/staging/_expo/static/js/web/schedule-09893add8ec7849fbdce65546aa02c5c.js", "/adhan-home-app/staging/_expo/static/js/web/search-5a718dc8806bf3e0b2578d8706082a74.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-6e29a4754a44dc9fc76f30ec2eb44573.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-bbd97135d45da8298cac250282ce5054.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-c104ccc7779a20806882e7eee97612d8.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-4bca3996fb76c0c42e24f5a55a8b0f74.js", "/adhan-home-app/staging/_expo/static/js/web/settings-c80a6f6602dfb879316ca7928ccd48cf.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-c3b7991acf6f222a0178366a253a6cdf.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-739a02fc5d4b546d6ca9f6f800c2ad87.js", "/adhan-home-app/staging/_expo/static/js/web/signs-176f76638faa6f34dcfa43bada6ace16.js", "/adhan-home-app/staging/_expo/static/js/web/sira-bdc61c4173e2e57cff682c6335d5350f.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-eab74980d1b98d7a4ac08400e2729d0d.js", "/adhan-home-app/staging/_expo/static/js/web/sources-c8980c85404606f5baa83594fc51241a.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-905f0f2001cf5529d9827f6bd6e20f7a.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-b55635d5227e2dcade3423bd8b907f3e.js", "/adhan-home-app/staging/_expo/static/js/web/spell-93260dd8ddf435f5f8610a937d1d4f55.js", "/adhan-home-app/staging/_expo/static/js/web/style-94aa864dcc27d73db7b588aaccc8df76.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-9557e39b6426dd8d70bed84d198caf21.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-c0d4e73fe96ced262b437d6fd751c176.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-ebea593277faad15f32052e7d44851af.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-fd7d4b7b531e36cdf81a7224662626d4.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-f234c39890f63588ce095d84ba0c88b8.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-3995c61a373de1672ce4a73da07002b7.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-45673ada1725fd9e0aba85d4f3b407a5.js", "/adhan-home-app/staging/_expo/static/js/web/ten-6ddaf42c0868865012848e1958d79e4d.js", "/adhan-home-app/staging/_expo/static/js/web/terms-f265f7613e44e574a46ab208115bed58.js", "/adhan-home-app/staging/_expo/static/js/web/today-e33f1285f69cae84987293a5ac633ca3.js", "/adhan-home-app/staging/_expo/static/js/web/tour-305cb02d7987d6a4c17b664cd54f8b19.js", "/adhan-home-app/staging/_expo/static/js/web/travel-a78caa807ad514e9b23d97984b7b8eff.js", "/adhan-home-app/staging/_expo/static/js/web/trip-a3dc121245f7aed28ff72f95f7153a8e.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-e76e492a4ff9ddde833d140fd062eda7.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-9a5c90538461d1f72991bb5c5b0bf394.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-call-1fa0863cc0e41cb2066831554e7ece77.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-ee12b771b7bcc89970f768134bf8a55b.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-3acac6b24cb96dc706a5a3345df25828.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-074c4faee04558ab5ab64aba1e00b0e3.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-2524b28318808b3e147d34289ac1afb5.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-a355218c3a78439d5619de5b5a39d3e4.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-8e00dd701c6cd45fe4163706c252a827.js", "/adhan-home-app/staging/_expo/static/js/web/variety-ea9d487ea68c615d7d0b5f449c33f5c1.js", "/adhan-home-app/staging/_expo/static/js/web/visa-fc07a39b9630412b7d500dc38201bde4.js", "/adhan-home-app/staging/_expo/static/js/web/voice-285c0164df9eb1735bce4e3511a534ee.js", "/adhan-home-app/staging/_expo/static/js/web/voices-34a34bff06134a47dc5c06ccbfc45a04.js", "/adhan-home-app/staging/_expo/static/js/web/wake-49520a94ff083e12c49f3d9cc7ae544e.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-3b7bcc18e5e468c6c346a9ca1942edac.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-f8cf8235f2bf97b9490520f4b30c0b07.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-814798d4968cf49cc8c867004ace27cf.js", "/adhan-home-app/staging/_expo/static/js/web/what-works-e7343f250c8a2a35344a4a213caad08a.js", "/adhan-home-app/staging/_expo/static/js/web/widgets-3030bed58880069b70e8de069bbb0ac8.js", "/adhan-home-app/staging/_expo/static/js/web/women-974b4810f814fdf0ce1946372eff7197.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-28b9b307a02a81d4dfc3451b121e44e0.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-edb976b2f9c2527eb27eeea65807fb6f.js"];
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
