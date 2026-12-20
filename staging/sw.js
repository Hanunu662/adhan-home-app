// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v178-v178-rc18';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-9c783241c862ac8c3911c0a3b1ab7fc2.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-9c9047d49cebf7dc603780eb73a97989.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-4c4c1282c3935d718aaae927691d0ec3.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-ca1adf2f55769062b8fa373ccd9a0f78.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-3b0b86c33d73fd3dee594ffcbe6c1d74.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-12c76671a4f1fbca668fbf62137f94df.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-6683f56f688239473443c8e94f965443.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-703c39b006cb09ebe331af06e74cc2d6.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-710168788dfb39faba683cbe0658a2e0.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-7d168ffa73eac59d8ea90362cdfe7c43.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-8746328f3131d7a1da1d44b511905ddb.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-88b74185264896bd8d651c682fd44032.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-8e75b7bb661a03ca408e9fbde2b42638.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-d7fcb2bac631ca8d751f73fea8b50fbc.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-d895f94b234436ca4a67740dd8a2f6c2.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ff9a35b968aa56ff2f657ddb85973ac2.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-bb6e2e8e317db9d03c08a4a50b7d1550.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-403e0a8383aff84b9834726a3375d6cc.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-4fcf10f852c1b5de8ee7de5307e096a6.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-8c319077257dc9e222a7ccbb94620814.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-318c6b61d9b81a200636a0f32dbc6db8.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-a9d297228cae9099b200e1ade0f5a5cc.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-ddde03799b6a7e690b751a09223067b9.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-f7a02996c37c9ea2a2c58aa07b6dc845.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-09b183876eb32330624f07f254aa4d8d.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-5bc3a19981196915dfa1218eeb86e42e.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-c7d07926a0a061de1411298cdf6474d6.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-db8009d4ec6f4f5a9818ded8fe7f2fa0.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-f4f9f4ac7e6b81e713c62feef9b01239.js", "/adhan-home-app/staging/_expo/static/js/web/__common-fa718c445da6d066323f4e181a7b636d.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-4a8717eea5ce3076b4db8913f157a2d3.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-9fd5545f4a50cbc4a0b893d513dcc71f.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-aec018405d739570657f1b0387b18db2.js", "/adhan-home-app/staging/_expo/static/js/web/account-40364c22b4dfc355bd459ddbb333c205.js", "/adhan-home-app/staging/_expo/static/js/web/adab-f0d8180fada01d00db985b54278c3349.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-18451188de4a0d56fa56097820f19c69.js", "/adhan-home-app/staging/_expo/static/js/web/admin-6222e851ebf8eb61fb8b71ad04a3a553.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-770b0a5c88ac83c84e9c832ef65b2392.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-e354612bfac409f9f823ea7759db5425.js", "/adhan-home-app/staging/_expo/static/js/web/ask-8f54cbcb7f894ee71bbfab64bdfbdce0.js", "/adhan-home-app/staging/_expo/static/js/web/audiobook-8956e612003697b7580553947c2414ea.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-54701939ab1f21aa3bc46cd3ba675bf7.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-c7e207d493c980ebc8280ff38bb6b094.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-11e2d1a46ce356b47b15aab98fb8e096.js", "/adhan-home-app/staging/_expo/static/js/web/book-51638b65bd1846b0d596b962e7868012.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-d57bdbe2799cc00700552f30a1197d68.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-79ce5b399f75b7a450fdb84de6a56036.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-25f7c412e5f255114f831442bd7dea26.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-463c5d7dbd5f9a5bf0cdc138a99c305f.js", "/adhan-home-app/staging/_expo/static/js/web/chat-4d186be504d53b2f2cc23ac6549e73d3.js", "/adhan-home-app/staging/_expo/static/js/web/check-b61d31765c84177913f0070948e8abdc.js", "/adhan-home-app/staging/_expo/static/js/web/claim-7aec829adbaebc3b42f41b0a3ba81db5.js", "/adhan-home-app/staging/_expo/static/js/web/collections-e64e0aa41ad797805d52968ef67450a0.js", "/adhan-home-app/staging/_expo/static/js/web/companions-eea2a3606a7c5c3472fd407ce32b3e77.js", "/adhan-home-app/staging/_expo/static/js/web/consent-e099b14f35133f8944f62dcbf9798bd7.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-26c0d1e12165d8c68dd58cec53595044.js", "/adhan-home-app/staging/_expo/static/js/web/costs-d41d5f3af35e60633409eb88dad55703.js", "/adhan-home-app/staging/_expo/static/js/web/counter-e1d1ca0bfa7634053275148e3afabc39.js", "/adhan-home-app/staging/_expo/static/js/web/dates-7262667cc5ed5af970a16d14ce7d9362.js", "/adhan-home-app/staging/_expo/static/js/web/detective-cc557cc66e01b8af8ef02eadc79cf11a.js", "/adhan-home-app/staging/_expo/static/js/web/device-tests-c05f50581990391f0efb2ef163b5fb56.js", "/adhan-home-app/staging/_expo/static/js/web/dialect-8ad6a5a1e67db3725bcc9769f34a5c58.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-8bdff574e1c95b918eb05ddea92c1b05.js", "/adhan-home-app/staging/_expo/static/js/web/discover-3b84d78ef3342389a8e129af512eec9b.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-7d30ad03807e13322804d5ffa918311c.js", "/adhan-home-app/staging/_expo/static/js/web/duas-8a5b059032be77abb75d8cdd8660ef65.js", "/adhan-home-app/staging/_expo/static/js/web/edit-a8b7db0cf559bee26b60dbfb65a30e14.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-1ac6d2220399004e805159358e4365c4.js", "/adhan-home-app/staging/_expo/static/js/web/entry-df056ecbc3046fd9ecd36548be8fb2b6.js", "/adhan-home-app/staging/_expo/static/js/web/events-bb7ec60b368a19a8d4aff5499fb46173.js", "/adhan-home-app/staging/_expo/static/js/web/explore-cbf00702ae1f402510d83f225bf51622.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-4afff18fc60d2251599b41e5f1275b7c.js", "/adhan-home-app/staging/_expo/static/js/web/features-e0221701fdc074f4a17aead14f7b5b2d.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-1452e30f836e177604a3a90df9dd82a3.js", "/adhan-home-app/staging/_expo/static/js/web/flights-883c26f91cc53fe7d2998feae952e957.js", "/adhan-home-app/staging/_expo/static/js/web/focus-18b112657855bb1b8fa270883cd7bf46.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-681ad4d1642085a0e64352539b1535c6.js", "/adhan-home-app/staging/_expo/static/js/web/food-5ee29ca04591d4f309d8be98039efaa7.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-423db5a752d08db6f5fba24f143bdd33.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-9d6f3a5ffcb219fbddedefe9919be24b.js", "/adhan-home-app/staging/_expo/static/js/web/french-c4b5e9bad9b8f9ec24ff6fc04a9a52a5.js", "/adhan-home-app/staging/_expo/static/js/web/garden-474ad3afd9190ea3dec4569bc787d08d.js", "/adhan-home-app/staging/_expo/static/js/web/german-c86692680b7bde585c3fa9fd9f5abec8.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-3f8908b5824d64bfa3890b977092e277.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-30764e75040b64ffe174f7b64d0d1969.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-lists-211a71a53903cc26d75994bc5a5d2f32.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-ffcfafd6fd5014ec6e71e51a776e0e15.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-48b0a4f8ab8a450157374ac9c6717506.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-6f78f9b3cb9f5c19599d8a7cbd8982ad.js", "/adhan-home-app/staging/_expo/static/js/web/halal-9ea2b716094a059727d529b3ffe27c66.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-091f8b26bec0a34408bebb1216d03ca5.js", "/adhan-home-app/staging/_expo/static/js/web/heart-19dafafde0f3acdb8d7aacd399fc2ba3.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-10a5f0ff172a44b5557e8e2984976312.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-858fb21e667e11029849da637d45fd6c.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-cb4351ee148e8f71c19399edcdd0ba47.js", "/adhan-home-app/staging/_expo/static/js/web/history-a75dd81ed486d30bff54ebf648542f41.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-987bec7ec9fe31f20891c84395aaf25a.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-7729f225df99c5cab6a2763fb2d50323.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-63a7ba528042f958f7d255f823ba0368.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-2daf24c55e7b1224f73bcc89e044b408.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-a346afae19e974526de932be11726010.js", "/adhan-home-app/staging/_expo/static/js/web/index-070b042b1ea5c8c38c7aed03ba6cc41f.js", "/adhan-home-app/staging/_expo/static/js/web/index-18ce69383a0eb1d3a6d9170a486ef57e.js", "/adhan-home-app/staging/_expo/static/js/web/index-396e85d2ca54d32f0e1b1d679c135c71.js", "/adhan-home-app/staging/_expo/static/js/web/index-3c31e481135dd1cded8fd6ea00fadbb0.js", "/adhan-home-app/staging/_expo/static/js/web/index-5143eeb47399b4abf62569bd5ce0f850.js", "/adhan-home-app/staging/_expo/static/js/web/index-53ceb3d0f3567ce3d07128080758f511.js", "/adhan-home-app/staging/_expo/static/js/web/index-5769a6e62c9209beba879fdcead80215.js", "/adhan-home-app/staging/_expo/static/js/web/index-581bea0956182791b9ad00bafc286dac.js", "/adhan-home-app/staging/_expo/static/js/web/index-599b19193bb399d6e84f24f740c0f76d.js", "/adhan-home-app/staging/_expo/static/js/web/index-5ea15d5994334c176a919135b6ad53fd.js", "/adhan-home-app/staging/_expo/static/js/web/index-829d772c7aa7dbf9294851153c9714ec.js", "/adhan-home-app/staging/_expo/static/js/web/index-8e8f641ca7faf401119e46a86e926dc9.js", "/adhan-home-app/staging/_expo/static/js/web/index-9e7c2584d9fee92121585ac737d46e1d.js", "/adhan-home-app/staging/_expo/static/js/web/index-a1f854f1156ccdd041c2e2da17d86df6.js", "/adhan-home-app/staging/_expo/static/js/web/index-a220e2c847a3750da2a43430d3dc7f33.js", "/adhan-home-app/staging/_expo/static/js/web/index-b1419c89ece39b86304bcce5ea5b55cd.js", "/adhan-home-app/staging/_expo/static/js/web/index-b6a7c4207d30b740b62579f917c4120b.js", "/adhan-home-app/staging/_expo/static/js/web/index-b9dd18bf2426a4342fe89632300de013.js", "/adhan-home-app/staging/_expo/static/js/web/index-d437e39aaa3b3e776dfaeb2d86c514d5.js", "/adhan-home-app/staging/_expo/static/js/web/index-d8dbec4898019bc9456f65cbbfe4c46e.js", "/adhan-home-app/staging/_expo/static/js/web/index-ebc9a0bcbde81405cb2ad264c8096b6b.js", "/adhan-home-app/staging/_expo/static/js/web/index-f2cd3fb6181fb2fbff406ec9c22156d0.js", "/adhan-home-app/staging/_expo/static/js/web/index-f900faefa68d9b33227c9378f28438ff.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-3a3e9352b68313c0c9a6e05abc532258.js", "/adhan-home-app/staging/_expo/static/js/web/ink-fbff66440788f542f70f03c4e89469bf.js", "/adhan-home-app/staging/_expo/static/js/web/install-c2c59e126c65f04e3af2bf05c02986a7.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-77f7e6e8d934ae55a9c91213f227fef2.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-f522e94c3d8fb0c68fd2cd6da48761b0.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-4ba31cd3e3774c4a7c3f30339d05ac76.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-594f4eac6aa1ac1162702cfdddfb6fdd.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-f4c9d7b2d7001c4d81f4928e6646c33a.js", "/adhan-home-app/staging/_expo/static/js/web/journey-72306594b5f330abfef11de9be9306f8.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-f325a3e4a0f29c1f6828d3249aa99f63.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-f600e781055b74d793d9adb12805a3fe.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-e365d9aac1c4226c3d11f7e134c0514d.js", "/adhan-home-app/staging/_expo/static/js/web/kids-d3ddaa2b319ae51f994435ebaadbe04b.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-d6e20a4f9cad264d9d0302bb52aab2be.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-a95e411a8860213e9d597fd0f8317c83.js", "/adhan-home-app/staging/_expo/static/js/web/korean-7f31ba22e18528a3514e8d94c4b89aab.js", "/adhan-home-app/staging/_expo/static/js/web/learn-f30ffffb0111abd7c75fa4b49d2e5abe.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-99f05509ac56443fa932d5457ee99cbc.js", "/adhan-home-app/staging/_expo/static/js/web/library-e244675f4feb1c97c0b2fc3abac778d1.js", "/adhan-home-app/staging/_expo/static/js/web/listen-e23aa19f93e32f24ad6d517ade08b746.js", "/adhan-home-app/staging/_expo/static/js/web/live-edb12d3a35bbae91051b9c8eadd97ca6.js", "/adhan-home-app/staging/_expo/static/js/web/location-9a659fb2c1a86a93851bd401304612a2.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-ad04011f51decef0c2fbed9f18ef2c77.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-f038ecbe95e738fdd48c433baf8b4d96.js", "/adhan-home-app/staging/_expo/static/js/web/me-7df7cb2f2992be91276feda5a84e436a.js", "/adhan-home-app/staging/_expo/static/js/web/method-63910cccc67b85c0f7e6955898c654fc.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-b62abbe0ebe3e691bb535dbe3e9921f6.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-7a1beba38ae86bd7997ecaab57ae740a.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-ae00b852e3cc082f9409448dc8561555.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-3e7e8048191a1edddfb0246407fa6316.js", "/adhan-home-app/staging/_expo/static/js/web/names-0d72e586c80b0c1d448394fddf3a28b3.js", "/adhan-home-app/staging/_expo/static/js/web/names-90b9438565455ad3a56f4b5104f02497.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-e742d20a8e4f4fd12316893be6809cf4.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-c1b56a35e7856fa02562419706b45bda.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-79c2b378f9aa66cd022cac39fc3fbe36.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-96b44888a7847134b71cbff5aa94b1f6.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-df2468ad9224860f49951be81b0e5397.js", "/adhan-home-app/staging/_expo/static/js/web/packing-beafedac549768b1c3cfbd5d7715ea1d.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-b7e39e2f63bf1b920d9e3e9481e71088.js", "/adhan-home-app/staging/_expo/static/js/web/persian-510325706817f125b1d5dc0af47d81a2.js", "/adhan-home-app/staging/_expo/static/js/web/placement-da5a7fbe2a7eac92465c1c2885d4a41c.js", "/adhan-home-app/staging/_expo/static/js/web/placement-fb4263b30b5938bc1e9cab8fa75fc9be.js", "/adhan-home-app/staging/_expo/static/js/web/places-3cd3a8ee0568c9d27fae32fa20e065eb.js", "/adhan-home-app/staging/_expo/static/js/web/plan-724044a15e5aed0a72f3e31af04e3936.js", "/adhan-home-app/staging/_expo/static/js/web/plan-ee610da1c61c7ec5dc83bca1c109ff43.js", "/adhan-home-app/staging/_expo/static/js/web/plans-03d236e4c6e3110eca6707b966267664.js", "/adhan-home-app/staging/_expo/static/js/web/player-792ebe482d26334c185a75dc631d1992.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-0200e2a9ef5789af2095e2c91e412a3c.js", "/adhan-home-app/staging/_expo/static/js/web/practice-caa5e54d5a555ea0f562d6bd0fdbfafe.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-c7fd18cc0faaf75d3fc431b53c59546a.js", "/adhan-home-app/staging/_expo/static/js/web/premium-3bfeec847271aa97add9e1e9c3432677.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-7adbd0fd1cb1e0099b250b2d4f02e1a4.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-2c1c2dbb900fa5b459a3811ff3e807cf.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-7dbe179f8ac6e61aeceadf8d9f8d99dc.js", "/adhan-home-app/staging/_expo/static/js/web/protection-3a39469ddb47d0bea1e1133d8b0ba3e4.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-f55e8167d753a3018170087948dd6cce.js", "/adhan-home-app/staging/_expo/static/js/web/qada-d9c49dc39fde9b7aba350ca27fda6fca.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-0a38676fd4d82e5a4a5c1d7872239169.js", "/adhan-home-app/staging/_expo/static/js/web/questions-dc09b79c1dc9d883d77dd4193621fb32.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-4c776f72507a054600be5cd5b28406f9.js", "/adhan-home-app/staging/_expo/static/js/web/quran-905857c8bc8a2672a0351359b12ce133.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-84309e756b08342d4fac45944a25e485.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-c5f5432133617f79e5ca1db6e4df1c82.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-bfa289f7f4ccf6dc899d90eba58bfe33.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-606a99de9ae2fd17d48dff2b29a6a82b.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-153ba1fe846609008ede55040495d3b8.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-bc24a32ac034e9c3adeeba3fa955b4e2.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-89b12b1016cead34bba0c7d4df7eb6bf.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-62e616ea2a2b11f9aaa9ee5f9548df53.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-a37e9bebbf21d8886536828b89565fe5.js", "/adhan-home-app/staging/_expo/static/js/web/record-20b0c89e8151505abc52fc5ca295a552.js", "/adhan-home-app/staging/_expo/static/js/web/relief-c8ded1f80dd38cac3c722575b1325365.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-cc5a51033d59cb16c1d02e99c983c0c2.js", "/adhan-home-app/staging/_expo/static/js/web/review-1332c964626ed7aaa5aaf840117f69ff.js", "/adhan-home-app/staging/_expo/static/js/web/review-ae410a3fcfb3845ed07eee2ccc7a47c2.js", "/adhan-home-app/staging/_expo/static/js/web/salah-6096a8df85e32dbf518951907215b8f5.js", "/adhan-home-app/staging/_expo/static/js/web/saved-7fe22be81beb2604f75731c789c9a411.js", "/adhan-home-app/staging/_expo/static/js/web/schedule-956131798df842419004f6d58c83b479.js", "/adhan-home-app/staging/_expo/static/js/web/search-095148484d612ed044534d0557765ccf.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-5f19ffbfb005fbaad23a72aaaf776c40.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-5a16d827ab5803aeb1cc1ea695fbdf68.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-0f1be90e8a23394064d002dcfb600c81.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-da15cf1c6c17605995880f13a8bb9d86.js", "/adhan-home-app/staging/_expo/static/js/web/settings-bb0e2cfd9d797ae7a3be04e1799bebfe.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-527fe8d88c77b91337ae8c5f7762e5a2.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-6ce73c04c1e69f718108a80affaf0015.js", "/adhan-home-app/staging/_expo/static/js/web/signs-f417b9db92c46c94fba6868e10b6aa63.js", "/adhan-home-app/staging/_expo/static/js/web/sira-5f06812106feb172afeb0ec97a0d1944.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-a24632837411d4ca3f8bf8eb90ae26c7.js", "/adhan-home-app/staging/_expo/static/js/web/sources-e393c44b69558fe9a4f43bd9a8b0fbf5.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-f61f30c4ea983082a4d8cf43c798fd3d.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-1dd3daedf52cf24edd044430a40ef216.js", "/adhan-home-app/staging/_expo/static/js/web/spell-6c724c5166af5e496a3e8faa2e324304.js", "/adhan-home-app/staging/_expo/static/js/web/style-feb14f55faee2d51bef0b4c6597486d4.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-7d656b0e1631f20d8a2ca06490c25ecf.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-fc95964695e30ab62c61de52dedfc232.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-e3707ed72f3f72c5c593777d9d1cbd7a.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-8f331b770e6b8e0a1adb220683f7c7d0.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-14404967abf8d45255ff414d6775ea6c.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-5f40951ea05cd32a3d9bb2d6a8bc2d54.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-335931389446c0e826a8620caa1f7b91.js", "/adhan-home-app/staging/_expo/static/js/web/ten-81466935566452b0afc68be36c05bf34.js", "/adhan-home-app/staging/_expo/static/js/web/terms-8441bb5869e81824aa487b7746f0c878.js", "/adhan-home-app/staging/_expo/static/js/web/today-30b053358bdcabbd44323ff4ad5b27a7.js", "/adhan-home-app/staging/_expo/static/js/web/tour-921457f3cb00135cf3b614237da003b8.js", "/adhan-home-app/staging/_expo/static/js/web/travel-e23d49b862f00bf651269f92ebbac897.js", "/adhan-home-app/staging/_expo/static/js/web/trip-832ac03f5996259a0191546ea249a354.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-6f4ab6877b91c035f3e7748a0f48d16c.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-6ae402cbfe064439ae0717f870e99f71.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-call-948dd431a9f4044e5ecc014b51c880be.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-e33164eee826ec6831152013408d017a.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-302e3f1e1e2c4bbbc4eaedd60a3232fe.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-b87e38da9ec1ab03e3190d21c0bda669.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-a530fa49d8636f30d28af6c3d1fdd974.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-25268667d530607f26ab378a6ecfc494.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-605bc1367385268e89849e5f695db50e.js", "/adhan-home-app/staging/_expo/static/js/web/variety-b25a249c23c9957675f3d606d5dd3295.js", "/adhan-home-app/staging/_expo/static/js/web/visa-baed3f0cd8f3e550b47751db55fc25ce.js", "/adhan-home-app/staging/_expo/static/js/web/voice-5b4ab0596c363148710d0db74e883e23.js", "/adhan-home-app/staging/_expo/static/js/web/voices-18090a9aac977da6517b9892ef568c3e.js", "/adhan-home-app/staging/_expo/static/js/web/wake-b990fea4e63c01a1034f94d76a4ed438.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-34eca500743525fad4f024b60ea4e1c2.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-314c47d48aacb123eaca274ef17e3b45.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-a86181064cd8bd3d31ad25499ddb7212.js", "/adhan-home-app/staging/_expo/static/js/web/what-works-2261066205e159df6b75fed8c9ea797d.js", "/adhan-home-app/staging/_expo/static/js/web/widgets-f2d2f4933f67a7c88e060f37eabe0e7e.js", "/adhan-home-app/staging/_expo/static/js/web/women-1132c160336a5a04a2cd9446f8a73447.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-0f52adbd96ac80fc116b2cae4d754874.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-a2863a5c6dfbfeda68a663502fbc2ad2.js"];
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
