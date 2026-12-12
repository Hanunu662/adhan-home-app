// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v172-rc3';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-a294d8ae269a85a444ee8798fea7e210.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-2f428fa6bb54d09e3d4a9f1330b1e9f8.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-049ca5b2f9a016993a26e79706a0dc3d.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-848c8d90d9d23a3d8f9a9c79e3b2a16f.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-6829f2502e98f4a18d820ee1f7aae467.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-0507620b36a03e71577abe2ea617f12c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-20187dc4ad363369b4ecb6edc68c50df.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2689adaecc524171e9072b1df0762202.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2b87fe9acc556cc39a7dadf2d287ec61.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-759c4158f0dad4218bbbf97ce3b31b04.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-9f1c46739baa90e26cac326f2798f5d4.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a15a916b6fe8156c962f78c9f0c7105e.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b855c4bd6538a8d4e4c8532da7e3a066.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-cfc350ad757f8d403fbf992867e8e861.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-e04c479662312195fe6b4e89d1527ed8.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-f363517da39008bb1db56ae0c04fe4ee.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-1dced21da490e7a933bca334f67781b7.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-36fd14d848ba37e3f6a839e375df3d59.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-6a0682ac5a6cfeba3c7e405e5676d4f8.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-c6c7dccb592c6ef9265b1f17413925c7.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-89781c18321e4180afd765c7ab008984.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-4f7938d7a93f1837976a312cd7a52f9d.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-8e8c367c82babe44692e7b3cfd176330.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-f7e3e5a528461e073a3192ae19f9159f.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-4eb82d7f33be7b5c56e40f0228ac2b01.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-65d793b42d436ff649abdf26b9350b08.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-b7a03143e004fc41a9520148413e4cef.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-cc2906cf440841cd3c32f58f67fecd8a.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-e57c648863d9e83f113bca31e917b840.js", "/adhan-home-app/staging/_expo/static/js/web/__common-9bdbcc943a926c8baceb068c35351d5b.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-30aacdcfc3c7ddbdab370165f4d78425.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-e1e45e34f18332fde88747c2cac769e6.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-3c6abf5556b2c1c130bc5916159841b6.js", "/adhan-home-app/staging/_expo/static/js/web/account-f4b94a1c0a9d2d9e16c42002a50738f7.js", "/adhan-home-app/staging/_expo/static/js/web/adab-2c44e6bb400c3e6ec84577f222bdd8e7.js", "/adhan-home-app/staging/_expo/static/js/web/admin-d4a716da1b85bbc1b7ca1ef5eb50496b.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-12dcd218ee7551bdccf806a8a852191e.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-df2b64143d2c616bb5ac7a411d9e316e.js", "/adhan-home-app/staging/_expo/static/js/web/ask-167b545449476a09511bc82b9d1d2d9a.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-55c128878005572227cc6d6cdf008bee.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-e385fe176e347edf6ca478babb736ab6.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-0ee0ae61dc87189c601a2dc1bdd8c103.js", "/adhan-home-app/staging/_expo/static/js/web/book-e1376e192531bb8320ba6c759928f081.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-0a2540fa28980f1a3cdd587853138aad.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-a1567be98500258e9fd99003485f0d8b.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-5d10ad979ef26d99622802453714dfb7.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-33103cdb83a80f4adce0936aa25663cd.js", "/adhan-home-app/staging/_expo/static/js/web/chat-1f7aca2739e706dc563957fb623a2e01.js", "/adhan-home-app/staging/_expo/static/js/web/check-98f54944d35bdf191dcc19b91dd689be.js", "/adhan-home-app/staging/_expo/static/js/web/claim-6b294a8b55166df5f430c6b51b7916e2.js", "/adhan-home-app/staging/_expo/static/js/web/collections-1f9ff955eeaa75d4029bc06f89841068.js", "/adhan-home-app/staging/_expo/static/js/web/companions-c5afbe7fddf1bfba9e322bfcb9528e30.js", "/adhan-home-app/staging/_expo/static/js/web/consent-f1cecc937b8ec51c7cc410e3fd6af9da.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-db5d9b74a1206f5d0d5a0553251e84d8.js", "/adhan-home-app/staging/_expo/static/js/web/costs-74e1bfb80f61b8537a0eeea21840a3a1.js", "/adhan-home-app/staging/_expo/static/js/web/counter-67b5b4965e270c9cdd0a0d92457ae5de.js", "/adhan-home-app/staging/_expo/static/js/web/dates-0928496f0d9b9abceabaad91136639b6.js", "/adhan-home-app/staging/_expo/static/js/web/detective-22dd262f2c2259a7aa07f4b95defe24b.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-360ea7ead382729ffac2f7a8637711f1.js", "/adhan-home-app/staging/_expo/static/js/web/discover-bce25737ceaf9f84834b124c352b5187.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-20bd4ffef9c9092ac55d292a0688c982.js", "/adhan-home-app/staging/_expo/static/js/web/duas-867a22788d6d70486474cf219b0170af.js", "/adhan-home-app/staging/_expo/static/js/web/edit-d592a46d23bdd784420cd3de15e5c2b3.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-58e8e485f40be927080fade9f70ae5df.js", "/adhan-home-app/staging/_expo/static/js/web/entry-5385348371716d65cd2d0c1c5348fbea.js", "/adhan-home-app/staging/_expo/static/js/web/events-e1f3527f25ed6137e627452fac774a11.js", "/adhan-home-app/staging/_expo/static/js/web/explore-edd3018ca226141e719a808135c71584.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-e091d607e277e321b95ec00cf906ca59.js", "/adhan-home-app/staging/_expo/static/js/web/features-ba033ae905964040f63146bc9a6c8998.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-0da4ab77c481afb8b0f28949215b0250.js", "/adhan-home-app/staging/_expo/static/js/web/flights-a91993ec3d763e2e0680dc777d7659d1.js", "/adhan-home-app/staging/_expo/static/js/web/focus-7291ef1fee9e96cc5ac11a16b9304fb7.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-26df020aebba54459bf936339eb3e7bc.js", "/adhan-home-app/staging/_expo/static/js/web/food-80c113a3ee2fe0e8600b5c92f2d97801.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-74787ac02e03a4296e127dad5eb2ccc5.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-437926393214e05e9aaa8714613295df.js", "/adhan-home-app/staging/_expo/static/js/web/french-e2c225abc011118daea70dbc44e5eb3f.js", "/adhan-home-app/staging/_expo/static/js/web/garden-11b66fbcffb122f1fa5aaa5da4b5bfb6.js", "/adhan-home-app/staging/_expo/static/js/web/german-e3b283cd67a0917e039eedc72f3b83fb.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-1ee68d24558562b31891000ad8e13f12.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-b509d3f08d9b4fb6f067653c138eedfb.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-6c906db7f0f84499dde4e6608266aea5.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-799153fb1a10f68ba4488fdaabffdd94.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-b85eaf64828c060ade26bdcdd097f3b2.js", "/adhan-home-app/staging/_expo/static/js/web/halal-2e3e286c1baf899f65d63239314807dc.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-85a33c7b9a937c5917ac59c63a03e943.js", "/adhan-home-app/staging/_expo/static/js/web/heart-fa746320b2fd5f6b49c63d8b663fdb99.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-7042db4a0a3feffa6254194d3b45664f.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-1fd12c625467f4e902638e68f51af99e.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-141570370494fd889e0eaf4e378f19dc.js", "/adhan-home-app/staging/_expo/static/js/web/history-ac8ec003739865f80bb8fa665eee53fb.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-583ec56ee2061fe5435903db2d91edae.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-9cf42d8ecc2cd7037df7f18cb1442bdd.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-d1e5db6ef1b8645258892e1233963ec4.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-fc0d71cda720348ed0b17a04c07268b7.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-d3acb450176dc274fc25646a11dd4200.js", "/adhan-home-app/staging/_expo/static/js/web/index-1383af4cb0233fa3daa462da6289e8df.js", "/adhan-home-app/staging/_expo/static/js/web/index-1d841d53343cdc0300554ae4c94d248a.js", "/adhan-home-app/staging/_expo/static/js/web/index-1d8ddc45a3b96c64844edf635317dcc2.js", "/adhan-home-app/staging/_expo/static/js/web/index-206712802dd05278abd54d431030566d.js", "/adhan-home-app/staging/_expo/static/js/web/index-23cdb2dad37e65556579396eb4ce02bb.js", "/adhan-home-app/staging/_expo/static/js/web/index-249f428f8b6f170fc0a20ccb0d75138c.js", "/adhan-home-app/staging/_expo/static/js/web/index-29c532c9a84ac668583dd68e15679e02.js", "/adhan-home-app/staging/_expo/static/js/web/index-3083a7eee7a4e575e556728109f650ed.js", "/adhan-home-app/staging/_expo/static/js/web/index-4e404ac1d24eb1defd0d9afe5d6d517d.js", "/adhan-home-app/staging/_expo/static/js/web/index-505b2151dda1ba4dc4d98509f13e4783.js", "/adhan-home-app/staging/_expo/static/js/web/index-571ec083d1735ade7fcebc4a0f1ab5af.js", "/adhan-home-app/staging/_expo/static/js/web/index-61ed1923fdcf7f039326f06ddef94a97.js", "/adhan-home-app/staging/_expo/static/js/web/index-6279d096f5001c93c51b5910a372b86e.js", "/adhan-home-app/staging/_expo/static/js/web/index-8955c50382b1838b2c9072cbe402814d.js", "/adhan-home-app/staging/_expo/static/js/web/index-8cc80d5c5aa6686261a42023dfaddfb5.js", "/adhan-home-app/staging/_expo/static/js/web/index-994f8e79ea00c26c9f5cdaedb24e77ef.js", "/adhan-home-app/staging/_expo/static/js/web/index-a043df64675e2e9fb02148ee3357327d.js", "/adhan-home-app/staging/_expo/static/js/web/index-a22af6bceed7eb3e4c825d3c28cdeccc.js", "/adhan-home-app/staging/_expo/static/js/web/index-a59c30b1aa41d4bccc25d7b079d9c46a.js", "/adhan-home-app/staging/_expo/static/js/web/index-b56a34c500720b20ba467faf8aa688c2.js", "/adhan-home-app/staging/_expo/static/js/web/index-c2edf0971b4a8697e9dfa0ae5bb8ca2e.js", "/adhan-home-app/staging/_expo/static/js/web/index-c6435891a1d58c135a78df97cae2f7f4.js", "/adhan-home-app/staging/_expo/static/js/web/index-ec4dc3fa776d7aa54cbf633848c0e26f.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-22bf878fe8d628b067737fc63b46c4af.js", "/adhan-home-app/staging/_expo/static/js/web/ink-49af77fcbd7a9254acbe437ed3617cf4.js", "/adhan-home-app/staging/_expo/static/js/web/install-804a2526fd38efa92d42dce247a87387.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-5a1c23027e5e339eb19c48ff6dd900bc.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-635423191e975bbfb46a37d143e6733e.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-7f3cd3acb82880518726f2990e2171b0.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-2f46c284ba3f5cc72d23db3fcdf24fb2.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-565bd1cce3aa2a91b6d03c4de7240277.js", "/adhan-home-app/staging/_expo/static/js/web/journey-58de96cef5db1210f992026d04631944.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-47d9d4a197523064bb21ef3c1b356256.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-73a95249c9ecf94e6698a929a4fb4759.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-e9239ff651862fe1da43f5b48caa5615.js", "/adhan-home-app/staging/_expo/static/js/web/kids-d750786602be6d070d2003459e3aa36c.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-3d40ad81aff7b9d3fc2497c1caf435c0.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-c188dacd35ddc80929956ecb604bfe94.js", "/adhan-home-app/staging/_expo/static/js/web/korean-86d978a7822e0a1b8dd2865c12d6267a.js", "/adhan-home-app/staging/_expo/static/js/web/learn-7fecd9dbd19b0586cbf0dfa324f5bb74.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-696b2ba4418eff4a29370eb4b3a4d15d.js", "/adhan-home-app/staging/_expo/static/js/web/library-fad94e1224369ac4ecf3b568b11166dc.js", "/adhan-home-app/staging/_expo/static/js/web/live-efdeddff5705fdbcd83dc5cf2fba7eba.js", "/adhan-home-app/staging/_expo/static/js/web/location-451a2a3e75cf2168672dbb28d5c165ff.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-f5d082b0fc9426b11d5221d3e1243b48.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-3fd4f972b2d4d528b03739a4679d4d69.js", "/adhan-home-app/staging/_expo/static/js/web/me-2c3b1abefded6a57cb72dc56f3c95252.js", "/adhan-home-app/staging/_expo/static/js/web/method-3851cf9fac70cfa91786049facc8743c.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-d9630a35d4f573d644b7ad0ab7b7a379.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-1e2300fd8c19eaeeb789651c2c1fdd7c.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-727d3dfb3982b962d5f73e29b6e828f7.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-15c84c6144a0359ab3017b88290a56f1.js", "/adhan-home-app/staging/_expo/static/js/web/names-7b57915861ba6a94fdec0a3a17d96a9c.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-bcf53451c23238c97cb0f5aa2ec7f2ec.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-c3e04f2a0c8cede6191391a8ef109afc.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-6a84a403d1cb15d0446788e2290449f5.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-4b7c45e3d53dbc0019bafe7dd67f8c0e.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-aa90b53adbdb3f98e7761b6362f51c13.js", "/adhan-home-app/staging/_expo/static/js/web/packing-43488c6e86331236d018f81b4a811b4d.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-f1924c9997a07b171427f9cb333b7939.js", "/adhan-home-app/staging/_expo/static/js/web/persian-6bc57bdcd3eb47181f0cee877d54fd25.js", "/adhan-home-app/staging/_expo/static/js/web/placement-1cba9f896f7e109ed890e626338a4c73.js", "/adhan-home-app/staging/_expo/static/js/web/placement-ae49e531a63ce78501f0174b94ee5f7b.js", "/adhan-home-app/staging/_expo/static/js/web/places-3a1eb1be463fe40f33b1ea9cd9b77021.js", "/adhan-home-app/staging/_expo/static/js/web/plan-71c8d76164731f775e16190934f42f0b.js", "/adhan-home-app/staging/_expo/static/js/web/plan-c14bf6ddd1b0223053274500da2c7339.js", "/adhan-home-app/staging/_expo/static/js/web/plans-69b06d0c0ed041d8e7c50cf2d2d0c7e6.js", "/adhan-home-app/staging/_expo/static/js/web/player-18333b7fe7f62c3b79a185a4367e8c8f.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-dcaed0ec8523c719abf9215fad046e8b.js", "/adhan-home-app/staging/_expo/static/js/web/practice-dfa6dda054ffea6e448544b04ddca012.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-56ea9cd75ea94c41474c28b28d30a3a3.js", "/adhan-home-app/staging/_expo/static/js/web/premium-4c9b53608b455da969267194e18fde8a.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-beda7ed5cb7280fe92b83c648d1d6d42.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-12f5398627d1bdcca23ac2411f2cf160.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-a841a9451258c2c10d217f0426e7c5ac.js", "/adhan-home-app/staging/_expo/static/js/web/protection-56fce0335380341accd07836996518d7.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-fab3b101927c4ab7ca0463826fb15edd.js", "/adhan-home-app/staging/_expo/static/js/web/qada-64d5c6e29a198d0a5e6793d2f85176e2.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-205dc7ad4139b9def84aba2ed54a8ced.js", "/adhan-home-app/staging/_expo/static/js/web/questions-e61b8bb6057be1b9bff368eae94c6793.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-7efe9497d84ffc446397b35b49fc8993.js", "/adhan-home-app/staging/_expo/static/js/web/quran-8f3b632025936d980da6f68076130b39.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-1d0ab68e6bb790a38fff77152101c47e.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-d18c538ec767e7e8a16a0c6ecc961ba3.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-55d2f223c1fc89a22a0580a188669dd5.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-8467e7d49c0b53c1ac2bbb49c12d0990.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-28fbef5c91caf1f3e6725322eb7da83d.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-e5e22cbd36eb6c94c3822d20efaf9657.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-c84b0f9e151b16f92aa172f742a4a0e8.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-b1e9ca6e6ae65ed215ceb95bc71fa068.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-cce1b7f466f9422f273d78ff18d298a8.js", "/adhan-home-app/staging/_expo/static/js/web/record-ab14ccb53a23b42a63bb1b792f38df7e.js", "/adhan-home-app/staging/_expo/static/js/web/relief-7fc99fc0a567ae7039f60704dd0d18f4.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-2b3258d6e60e51ba3b1390c0742c179b.js", "/adhan-home-app/staging/_expo/static/js/web/salah-9ccedbb368e385f37914c1efb4b80968.js", "/adhan-home-app/staging/_expo/static/js/web/saved-dbae0ba6d2d3f3afeeafcd38db86649e.js", "/adhan-home-app/staging/_expo/static/js/web/search-42cb0d10d8d30c8a83c908f70379fe58.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-2d07cb9f81143a178479fc86fa7753a8.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-3a9ce95816fd8e45112861bfcbeccb56.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-2d9532fda629ff15e3c69d8684352261.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-89e403b402fba444ff1d6dcc1205ebfb.js", "/adhan-home-app/staging/_expo/static/js/web/settings-bc97bf9773cc081614a9d45529468976.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-732383dc610dda2588c242e694593f27.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-8fea5ef66f972ad285c8d1488fddbadd.js", "/adhan-home-app/staging/_expo/static/js/web/signs-1fb9fbd4b7bf057e90646b4fc84188f7.js", "/adhan-home-app/staging/_expo/static/js/web/sira-a57d31cda0d8373eb0ebe1191f4e9bc8.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-b7ab7de82f674cdd05f8db44fc6961e3.js", "/adhan-home-app/staging/_expo/static/js/web/sources-c81ca641ec0082547245232b177fc925.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-ea0efc4626647315de26f931fb0f79c8.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-db4c5fd573a5b5b3fd1280628773ce71.js", "/adhan-home-app/staging/_expo/static/js/web/spell-0187e6416d89a864bc93122871e911b4.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-48e749a3f810fbb8872ae27cdf0c667f.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-8e983b9be330c4db4a748ab2fdffc465.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-94dc0065508b58eeb14cf111f063c998.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-938eae63722287ca39711e1c63d7cdea.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-6f186aae752cdf201d7fe0b9ea2e7018.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-52b7289ea5baf9b12da60e9084ec26c1.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-ab2bbc8b8e479172cc7b006e7dbf4d58.js", "/adhan-home-app/staging/_expo/static/js/web/ten-fbc2a69aab27f3187e62db39167599dc.js", "/adhan-home-app/staging/_expo/static/js/web/terms-5d10ca89c0d96edbd69aca667b4c8805.js", "/adhan-home-app/staging/_expo/static/js/web/today-96531e99a2daf7654623b180362610bc.js", "/adhan-home-app/staging/_expo/static/js/web/tour-bb8a101d36ab434afc28672811247bda.js", "/adhan-home-app/staging/_expo/static/js/web/travel-4e3fcde66b560c6caebdc70bd7ec546e.js", "/adhan-home-app/staging/_expo/static/js/web/trip-5baba6eea976a636cfb39e61b2805006.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-4c5fa1eabe6aeb9b1b2aefe631984cb7.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-b0aedf19fcda11542630a50636ba9137.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-d06034929679d853543a0501a407ab25.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-5fea7fbd19de4d3618e77af754d6c586.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-e3ddeb5e20ef698c8bb3fcb030a5df02.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-e1e25517e0cfe2f4289c6364644834fb.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-f09213c77c7ce030fa9d17368adcd73b.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-b4512060a7361ca2275edfbedd051bad.js", "/adhan-home-app/staging/_expo/static/js/web/visa-7c3ee7a5766694d78231083caafea841.js", "/adhan-home-app/staging/_expo/static/js/web/voice-acddd850fa3183631170d6016e48c3cd.js", "/adhan-home-app/staging/_expo/static/js/web/wake-fff2dcf8b7022a8bef11aaf2e5b35b83.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-1baea24686f699ed3f356fa629e2bb61.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-0f46a5b18c7f18624ec4c1bd13edb576.js", "/adhan-home-app/staging/_expo/static/js/web/women-84fa54436c71bd888b955a2e116a753d.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-23aec38af374f4368cc2d6fe62fbe30c.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-3a3813f91daba6356a4a181ea1603fde.js"];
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
