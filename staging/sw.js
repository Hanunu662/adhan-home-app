// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v176-rc5';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-6fa89ba1754d9486c0853dc8cea36410.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-947874dc76129cb930be064ee8730531.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-8fc9049dda5f68be89cc8b4ac7ab88fa.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-e18aa15a88ecbc3bb6960339f1a0d328.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-6ad1252e6c702a895b82ba72d600bee0.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-34fd1d7a1bb7fe8eb661e6c252f95f98.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-3ca3d57f0acf4ebf18278129832e5ffd.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-51174add53ba5787dd71bb44f774d457.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-5335e296239986e83617c8a84f682586.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-687a47e1ad06a86fefcd1334e21d890c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-7c9249990cc0c23ad0e98ef10ff5fbf8.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a3eaeb447bfbed0abe31c4558d40939e.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a7e003089e728423ebb9695e31ac5c59.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-d9bbf83514df51b28fbe5b5a62e863df.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-e21bef3a8d6c7d8c61f18c81f8133ae7.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-f8d7d941c1be4d236c3139e48b10ace7.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-9f4f50b8b258f5f0db700633f5e5b6a6.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-fbe2df5b49c205c46167152a1a1bc532.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-7786d5fd476e1cb4e46c64b5b7eb5960.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-981fd4503ae2f44ce74ac28d70dda2cd.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-e972eed644ff80374eaaf17fa419925f.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-0bef5b5b09b7d522846d627ea2a67cd9.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-d21fed5635a75a65b43bf76a96f61a4a.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-b89cc3e3170bdc3293a01896416165b6.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-25a9b68831fa74351cb6c7c82230820d.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-7b498c6553865f129eb2bfab9a10c7dc.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-a9d035965172f41a8a4634e7347ac79b.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-b02666c9c7686b4bf98527ea5e8f6cf4.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-e2ff78c3663c1df30e07bc71f5721373.js", "/adhan-home-app/staging/_expo/static/js/web/__common-bd0aec3f3f06757169d47f2626b8ca65.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-a57af766d1b97b3805a7194762d88840.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-c13ba5113fb60481da0cdcf41ece8a90.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-a5938d32ba94758d61ced72607558799.js", "/adhan-home-app/staging/_expo/static/js/web/account-a7594365af9775ca9d1b83a7ae018b2b.js", "/adhan-home-app/staging/_expo/static/js/web/adab-335ca58045ed02f6739b3748dc7d6600.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-693d31792359be11edeb50230957e0f2.js", "/adhan-home-app/staging/_expo/static/js/web/admin-893657f3e5ebdf98240288c916ccbd78.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-34e062b28fe666cbb1ce94a2d1b9abd8.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-76423837a49a4f0d0fddc32f0ed95426.js", "/adhan-home-app/staging/_expo/static/js/web/ask-7e0cc40a61efe4c059e8129684b458d6.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-0bea543ae75025bd63f36adac35e4a31.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-412c87e0663e83e6c6f9741722615486.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-e1839311b6db4266f1967a6fdc7037d2.js", "/adhan-home-app/staging/_expo/static/js/web/book-c7cdc93aa15ba5405da1bea29645aac6.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-5100b0b3b1dabc85a1bbd47e39c53177.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-3952e689f5cc5b70e5ec0ea1bbb79d75.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-f7ab17950d971ead9acacaedfab0939d.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-7ba9a7260d2252dba3d80a8e65dccfe5.js", "/adhan-home-app/staging/_expo/static/js/web/chat-56fc0dc3e2597de23d6882256b83a7c4.js", "/adhan-home-app/staging/_expo/static/js/web/check-dbdf0b62e04f16289f8224e44fdecc50.js", "/adhan-home-app/staging/_expo/static/js/web/claim-8762f451ea7e176df68ed51cf0cf06ba.js", "/adhan-home-app/staging/_expo/static/js/web/collections-8688a6bffa9ff24a5bedd6edfa185382.js", "/adhan-home-app/staging/_expo/static/js/web/companions-274259851e302c2635c944c82f9f3065.js", "/adhan-home-app/staging/_expo/static/js/web/consent-137c314abb87888db8c24abdc000678c.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-776d67b515e708e82edcbd9fd3825b40.js", "/adhan-home-app/staging/_expo/static/js/web/costs-c7c9757f0bd89d7c6046a4767b425a99.js", "/adhan-home-app/staging/_expo/static/js/web/counter-7a5a9e992d96155565b0992ba0e8b095.js", "/adhan-home-app/staging/_expo/static/js/web/dates-0eccc4d43ec1a84d638a9ec951a19194.js", "/adhan-home-app/staging/_expo/static/js/web/detective-82a97d5cb7c54c4af1c544af6ee07052.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-70c290af75e4af8db56c5367676771f1.js", "/adhan-home-app/staging/_expo/static/js/web/discover-a5f29fe6ceff7c0438c57d8d2a70f92c.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-dae0375da7a741fa961ee118c48a754f.js", "/adhan-home-app/staging/_expo/static/js/web/duas-47f248518959582a5c6b0afaa1ee822e.js", "/adhan-home-app/staging/_expo/static/js/web/edit-589439c6c325a4a427d893b6e87de6c1.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-14bc1330df2057389dc4a98cb06abf1f.js", "/adhan-home-app/staging/_expo/static/js/web/entry-96b60880aed57e4c1e4a1e7a8963ea93.js", "/adhan-home-app/staging/_expo/static/js/web/events-584abc617599b50a5340a23349abf45b.js", "/adhan-home-app/staging/_expo/static/js/web/explore-40b9026b23becfc3eb8768de9b4be295.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-da6e0cdb8e85f1f0f54c2fc44e268a37.js", "/adhan-home-app/staging/_expo/static/js/web/features-852f01a26bd3a5809dc73a9a430aef0a.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-8b707756a96c67c4daaef5229affd625.js", "/adhan-home-app/staging/_expo/static/js/web/flights-f765c477d93bdc91269cfc74f4c861c4.js", "/adhan-home-app/staging/_expo/static/js/web/focus-93b3d67bedd8b5b1918f94ef35a3f7da.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-1bc7e8d1e6f212fd720c12b3afaeb29c.js", "/adhan-home-app/staging/_expo/static/js/web/food-6e5017f643b8bb6d2796e239a0feb6be.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-fa4ae4e6dba2d2838321d2d311128d15.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-0a3323fb59ba7bff1429b590daf1649e.js", "/adhan-home-app/staging/_expo/static/js/web/french-901b0e3ee8a9e380309eab9ede07686d.js", "/adhan-home-app/staging/_expo/static/js/web/garden-fa42273910e942dbdc3fcf86513a570e.js", "/adhan-home-app/staging/_expo/static/js/web/german-909e2257d49b0e85644720a81328c3e7.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-f9ce12b341d04096f82300b883114264.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-2f2de9090362e4c80df1e5e76eae575b.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-92bffb4e8bba7e1252a90a548ce97d2d.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-8467d56585ada3176fc95fb4caea2aa4.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-b8f6d8611fe64b6b41d3279225a37a0b.js", "/adhan-home-app/staging/_expo/static/js/web/halal-25e477651628a7f7c38aec1acf0dfaf8.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-23cd45c436064ef33170feb8940bd555.js", "/adhan-home-app/staging/_expo/static/js/web/heart-da15c9373505f58f902427aff26104f8.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-c58e8f95d831322268dd673416537270.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-658c49bbc139052c0c17f5b09ca079ea.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-d1dbf81ce52d698f33dd29020cd83628.js", "/adhan-home-app/staging/_expo/static/js/web/history-d1bd9e1e07e7c0abf4da80fca0f3f670.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-9bd96c499aaf09a0591ab5ab4541e169.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-c7abaf11cbe5d0c4ee3835859e089de0.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-5df5e37cb7b9cf5ff4eb0d02e5c86d55.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-d4fe9358f51dc4014667790b85c9187b.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-3a5382225e3c6c7c85d46610d366b437.js", "/adhan-home-app/staging/_expo/static/js/web/index-0f900842ab43671d5341c8e098ad575a.js", "/adhan-home-app/staging/_expo/static/js/web/index-18012824c72aadeee1184caed8bc04ad.js", "/adhan-home-app/staging/_expo/static/js/web/index-228962e7c3c643110a9482e82cb20cd9.js", "/adhan-home-app/staging/_expo/static/js/web/index-2fe3dfe3dc5daf4d59f981720182c8d9.js", "/adhan-home-app/staging/_expo/static/js/web/index-329c740ac82893c3a88954adfb07a963.js", "/adhan-home-app/staging/_expo/static/js/web/index-3df6ad349661617efde980a8434e7c60.js", "/adhan-home-app/staging/_expo/static/js/web/index-437491cc355988f9d19a786cdbead553.js", "/adhan-home-app/staging/_expo/static/js/web/index-4398a15a1367cf5d8d9d4a25b245039a.js", "/adhan-home-app/staging/_expo/static/js/web/index-49e234cd18eb66769953c2c8c19e0d09.js", "/adhan-home-app/staging/_expo/static/js/web/index-55e6675594696fc90049303918027d71.js", "/adhan-home-app/staging/_expo/static/js/web/index-58501cb789f64b2158b47c808f956a67.js", "/adhan-home-app/staging/_expo/static/js/web/index-6874f1614a4303b643571c44bc3fba04.js", "/adhan-home-app/staging/_expo/static/js/web/index-68c065554476700d4df2f638e95f6214.js", "/adhan-home-app/staging/_expo/static/js/web/index-84baf5d3c7b243da08d6507d18d9f9fa.js", "/adhan-home-app/staging/_expo/static/js/web/index-8e13167c4594d94f2b3d40467614b19e.js", "/adhan-home-app/staging/_expo/static/js/web/index-9453a5b49db54b4ba6965b51bc57f350.js", "/adhan-home-app/staging/_expo/static/js/web/index-ad8174956b13f229f759ea1a649e028f.js", "/adhan-home-app/staging/_expo/static/js/web/index-b32927734dcc68cf2d30d8491b1c69d5.js", "/adhan-home-app/staging/_expo/static/js/web/index-b4a92e922739adeeb31c784b8c246ce1.js", "/adhan-home-app/staging/_expo/static/js/web/index-c5adfe78c31a095547d700037567f4e8.js", "/adhan-home-app/staging/_expo/static/js/web/index-e1dd78dbbff5b5b83598b91ba5caf2f5.js", "/adhan-home-app/staging/_expo/static/js/web/index-e71c811fdb9d025ed7fd625b621baf51.js", "/adhan-home-app/staging/_expo/static/js/web/index-fc5bbb3d54c485b17a1f4168ec96cd06.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-11199fcbb2a481fa3168c1c420f4210c.js", "/adhan-home-app/staging/_expo/static/js/web/ink-4e8896b226df301a87d549e0dac5eb57.js", "/adhan-home-app/staging/_expo/static/js/web/install-39b1cb518ec91e33788f695c1f905109.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-68b28eab3ee5e70b416930c1e42b7b20.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-1a9f31a074938c27c32eb73597d625a6.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-00b90f1d72d19eae737b792f1b588b21.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-51544021ea2b92350999edf0da4b8df9.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-d32ecc5420a4e34f809e7ed49060319b.js", "/adhan-home-app/staging/_expo/static/js/web/journey-d92f493490f6e1d249b94d7d2f450f6f.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-540190fa01659baf549ad2ecef1f3ee7.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-834238834e69a16e7468470994e75049.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-3f2731542f35ea63b16394ed932c291a.js", "/adhan-home-app/staging/_expo/static/js/web/kids-bb71b4eaf57e030c171639711a521903.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-f3a9b9d96e8ee993a1943b71b87b3cdb.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-381ab74831ba21e8297e1486124c74b9.js", "/adhan-home-app/staging/_expo/static/js/web/korean-c2ed9f1da733f66a6f49510e4bf912ad.js", "/adhan-home-app/staging/_expo/static/js/web/learn-538db99854499dab1f49354404b7d12c.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-7264778f7a500890977b0cc9e489b931.js", "/adhan-home-app/staging/_expo/static/js/web/library-af72dc537f9ed96e75ff2177b2145eb9.js", "/adhan-home-app/staging/_expo/static/js/web/live-088143021714626ee1315bbc7bfee4a8.js", "/adhan-home-app/staging/_expo/static/js/web/location-250cd5b314b4e96417271156a8484542.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-a12d9c58649f563db8cc9e24f0f624d7.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-75c47a43c6fa32526ca3cc9087c868da.js", "/adhan-home-app/staging/_expo/static/js/web/me-f0214558a16f4e3df86fa57cedcd427a.js", "/adhan-home-app/staging/_expo/static/js/web/method-989b6a6f21e5cca6e53fddbc0a165017.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-6e679ead007a76d962017f3670ad4764.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-572751893187d92a4f36934225c258be.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-16f695c978a155cd6ffbecf95c4e8315.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-5992309b5e1d35a829fc3b78d06d2987.js", "/adhan-home-app/staging/_expo/static/js/web/names-a02ffd8c37506e2455c577d74a4ad00b.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-9976043ce1cdca6e191d5436a95f0cbc.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-ee4a92a95da8644858dd02dad2bf53c5.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-1666bb12c3d5232ca1d3250dc130fb57.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-2b661e65a180925937d62d8d6e168073.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-e8e61e7e64f725cee0158f23c3ef4145.js", "/adhan-home-app/staging/_expo/static/js/web/packing-4f590fa60624b65f0ed6c0ecf2b656ed.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-c96e60355d5faedf60963a8d8eb6e858.js", "/adhan-home-app/staging/_expo/static/js/web/persian-43ed2030666f1df77d938ce162bb6af2.js", "/adhan-home-app/staging/_expo/static/js/web/placement-9746ff913fe29a110431d0f1bf2ebb71.js", "/adhan-home-app/staging/_expo/static/js/web/placement-ff2ee8a1cc5ead94858e85d671f9cd24.js", "/adhan-home-app/staging/_expo/static/js/web/places-511547aebc9370008e481317da390e4e.js", "/adhan-home-app/staging/_expo/static/js/web/plan-98d7a0926fded4fc462ed7c7567bb199.js", "/adhan-home-app/staging/_expo/static/js/web/plan-abef469eaca45e72831fc39c986f2b22.js", "/adhan-home-app/staging/_expo/static/js/web/plans-d65658a4bd76316eaa7d59215076ab34.js", "/adhan-home-app/staging/_expo/static/js/web/player-62b01fba0303e979fb66f1f1edc27127.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-d10fdfc98bae218cad4d9dd24520d7b3.js", "/adhan-home-app/staging/_expo/static/js/web/practice-cfe58e2334f7161472211719a2e683c6.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-998fb1f6e37802395f962ea30692c2ce.js", "/adhan-home-app/staging/_expo/static/js/web/premium-ac3a2f87dff0bd3a4673a2a6bb01fa6b.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-dc677178a1b05272a2a879c4050d900a.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-11216052f88cfbad03b5e4f19684df2a.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-cf91852693c9eda02ea762c7e3d7430b.js", "/adhan-home-app/staging/_expo/static/js/web/protection-23f1abefa29b6f6c0d939e4a179a6598.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-825dba7df160520a87ba35a469fa2171.js", "/adhan-home-app/staging/_expo/static/js/web/qada-47d9630043e2db0e2b8a9a5f1cbb7a9e.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-226a1c96d953c8dd65ad6fba3655aed8.js", "/adhan-home-app/staging/_expo/static/js/web/questions-a259e631e64dac3c40a2cc5cb1ae72f6.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-12cb4f4f001b785817178d59a1f59347.js", "/adhan-home-app/staging/_expo/static/js/web/quran-61f37e9ae196621c5d97c680d62a8651.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-96735e89aec3c0db70d96e1a9e723917.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-817590e7bd2a581ee511efcc20e1de05.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-8ab7e681d2cec9146a3017787952a6eb.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-8c2d3a4d333b86edf4ed27a9171363af.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-99821cbbfd5ff0b1d9392a1831e12f1f.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-354216303f09e53b8d12e9f2c9a0faa2.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-9eb490570949ad92428a89880f209dc7.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-309422670a4e6a9dfeb1545cde1c9c5c.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-52168e52ca48a5f8b95dc378bc865be1.js", "/adhan-home-app/staging/_expo/static/js/web/record-6398cd30bad9e534c7c2ec6f967b0359.js", "/adhan-home-app/staging/_expo/static/js/web/relief-069ae51345d8191440f5cc29cea79c2f.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-ad601a3107e05ce1046db4c6c89ae3ef.js", "/adhan-home-app/staging/_expo/static/js/web/review-b3bd6c3664ed3d16252516eab798f146.js", "/adhan-home-app/staging/_expo/static/js/web/salah-eb89372022129b777a7aa39461f42de0.js", "/adhan-home-app/staging/_expo/static/js/web/saved-8388111917628a70023e2816102e06ac.js", "/adhan-home-app/staging/_expo/static/js/web/search-433dc6e16490202d46e660cc46d0ecb0.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-8af1cc3436cd0c482316c62660510cb3.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-28863488b7f9a4d5c092306b3d524b31.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-e2acf106f6e3fed94966d93bae248261.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-7cecf3f304409729c885846a141ef6ec.js", "/adhan-home-app/staging/_expo/static/js/web/settings-f18e0a97b03dad9f8f9da9e9ee499d66.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-099b2c44aedae12db4030244f5a34320.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-36191d0217423b3965db1cdd3173b9e1.js", "/adhan-home-app/staging/_expo/static/js/web/signs-58fc971fd61f23fa6770b92d83911691.js", "/adhan-home-app/staging/_expo/static/js/web/sira-38323607c4024c30ca1d3f3f7f73d880.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-a5982c5f53612f0fa7ac692bbbff5995.js", "/adhan-home-app/staging/_expo/static/js/web/sources-5cc87d8d4b0d09408b28d1a703122644.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-a5a410324bac86f129959aca018330bf.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-3fac93c05062837b063f6e5689aaa0ce.js", "/adhan-home-app/staging/_expo/static/js/web/spell-71eda6cc4743367eedaab937cee171ae.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-d0008693d01fdc76db1f5c3ff3d01daf.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-a4935b54974e2845a59d17bf1bc9932b.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-2a6ccf329cf6935714b6a9614ef09850.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-decf57273bf221d668caa61b939233f7.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-2a84504ab79605f18d5e199cccc30067.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-42d4cb659b8f4026e6f77f3a045b35a5.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-4ef0d4708edbe428bcdcc5cd6757b30b.js", "/adhan-home-app/staging/_expo/static/js/web/ten-352ec18f5190d9925b6f0c4b310a7c42.js", "/adhan-home-app/staging/_expo/static/js/web/terms-cfe85f83ce11e838b76f7b0722c221be.js", "/adhan-home-app/staging/_expo/static/js/web/today-df119dd5bda880ba98cd238af3aa6e8f.js", "/adhan-home-app/staging/_expo/static/js/web/tour-0efd4df921d08533340ed7c8c773b2d1.js", "/adhan-home-app/staging/_expo/static/js/web/travel-fa3753098ee6297778cdc18fa0e71421.js", "/adhan-home-app/staging/_expo/static/js/web/trip-537e65a66abf75a30ec6c370e5778a5b.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-2f4680573848da4c8a2ca4b862be99f8.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-f285005cf63aa31f47c07680814da937.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-28ef4065857f44547cff152f85108a2e.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-7d673b054c04bbe0e9faa955cad33e2d.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-a056dd8aaeab61e5da5958599fba1c43.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-40954c4954bb6298501c8cf2f30c56b1.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-c51105d4a7cb10b5888f349efa538951.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-a203025ce06dbc5b4b9874bb544821f1.js", "/adhan-home-app/staging/_expo/static/js/web/visa-d6caa999bcbee43e2e8cebf625ba7fc3.js", "/adhan-home-app/staging/_expo/static/js/web/voice-bd3851a276f217fcc60b93efd455fe2f.js", "/adhan-home-app/staging/_expo/static/js/web/wake-e63e316d7b29e905f73a063992e751e4.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-adf3c11dca87ac0a4c23cc786061d05d.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-b1612b0a3c99d1fa8edac96f41e7f15b.js", "/adhan-home-app/staging/_expo/static/js/web/women-9487bd0be636bae7896adb298254f236.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-7b6d756b7d454d4d9a9a21c1c3192287.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-bd124aa04aca82fddc08fd556b5a3330.js"];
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
