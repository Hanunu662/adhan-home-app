// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-food-v185';
const BASE = '/adhan-home-app/staging-food';
const SHELL = [BASE + '/', BASE + '/manifest.webmanifest', BASE + '/icons/icon-192.png', BASE + '/icons/icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

// Hashed app files and fonts never change, so they live in their own cache that survives updates:
// after a new version only the files that actually changed are downloaded again.
const ASSETS = 'adhan-home-staging-food-assets';
const KEEP_ASSETS = 300;

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      // Only old app shells. Saved books, voices and audio live in their own caches and must survive updates.
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('adhan-home-staging-food-v') && k !== VERSION).map((k) => caches.delete(k))))
      // Old versions' files pile up; keep the newest few hundred.
      .then(() => caches.open(ASSETS))
      .then((c) => c.keys().then((reqs) => Promise.all(reqs.slice(0, Math.max(0, reqs.length - KEEP_ASSETS)).map((r) => c.delete(r)))))
      .then(() => self.clients.claim()),
  );
});

// Every screen's code, listed by the build. After the page asks (see index.html), the files not yet
// saved are fetched one at a time, so screens never opened still work offline later.
const CHUNKS = ["/adhan-home-app/staging-food/_expo/static/js/web/+not-found-1fb3c96b8fbd370c164622b6093d5773.js", "/adhan-home-app/staging-food/_expo/static/js/web/GoogleMap-cde79a742191e4f61d1174a0a44d9bcf.js", "/adhan-home-app/staging-food/_expo/static/js/web/[ch]-a2321fda42e3a0d67aed10951601219e.js", "/adhan-home-app/staging-food/_expo/static/js/web/[ch]-bd8dca85e2c6dadfcba7fe4d8bc4f458.js", "/adhan-home-app/staging-food/_expo/static/js/web/[code]-e996a8f661845976caf17d9c93ec6905.js", "/adhan-home-app/staging-food/_expo/static/js/web/[id]-21fd9d4564747a0512bc6e9495b03444.js", "/adhan-home-app/staging-food/_expo/static/js/web/[id]-2ed31cbf74d197f682c5b044ec7703b2.js", "/adhan-home-app/staging-food/_expo/static/js/web/[id]-32298d656cafa0629a2678d5a5894d92.js", "/adhan-home-app/staging-food/_expo/static/js/web/[id]-3302663b129937f440f490a42f667c95.js", "/adhan-home-app/staging-food/_expo/static/js/web/[id]-3773afd52ec30f3428d8c3b890d3d4ff.js", "/adhan-home-app/staging-food/_expo/static/js/web/[id]-5fa97d9535fa6377b5838afc65765c83.js", "/adhan-home-app/staging-food/_expo/static/js/web/[id]-60846ac08be2796e9c8800366a6b382c.js", "/adhan-home-app/staging-food/_expo/static/js/web/[id]-65364e1c84b1d9fc2ddc75fdf40177c1.js", "/adhan-home-app/staging-food/_expo/static/js/web/[id]-8f2a56b194f9e645a0380f17b5ac6214.js", "/adhan-home-app/staging-food/_expo/static/js/web/[id]-9ee4aa7086617468bcc050e6c83e6574.js", "/adhan-home-app/staging-food/_expo/static/js/web/[id]-b077f3c0dec8e0d2cc27d3e87914804a.js", "/adhan-home-app/staging-food/_expo/static/js/web/[id]-e5e7dcdee1e09749320601efe5ade884.js", "/adhan-home-app/staging-food/_expo/static/js/web/[id]-efd9a83d27d3da73e245903287efb75d.js", "/adhan-home-app/staging-food/_expo/static/js/web/[id]-fcd8612967a81993779cca31735de43d.js", "/adhan-home-app/staging-food/_expo/static/js/web/[key]-19fb95d52fa64c055f7a784248bb1091.js", "/adhan-home-app/staging-food/_expo/static/js/web/[kind]-0672752b321a84a02deab4f3f3a8439f.js", "/adhan-home-app/staging-food/_expo/static/js/web/[lesson]-8212dd1ae91beb99983f3696280d0a4b.js", "/adhan-home-app/staging-food/_expo/static/js/web/[lesson]-d4ee843904aee9ef3cf43d2d2da9ca0e.js", "/adhan-home-app/staging-food/_expo/static/js/web/[n]-1b80b3d0a0c78d5db39fbb150b593eae.js", "/adhan-home-app/staging-food/_expo/static/js/web/[page]-bc3db1ada3f947e9151b44334cf03ec9.js", "/adhan-home-app/staging-food/_expo/static/js/web/[page]-c9aa9ca9e4eeda687fd82fb5f232ea58.js", "/adhan-home-app/staging-food/_expo/static/js/web/[set]-5bbda1c994bda663c7f0910c8a872ca4.js", "/adhan-home-app/staging-food/_expo/static/js/web/[surah]-0b17c5a9bd2325fe3ea0e4cce06060db.js", "/adhan-home-app/staging-food/_expo/static/js/web/[surah]-0b2b0efa676ece9e45f8ddcff10f5e64.js", "/adhan-home-app/staging-food/_expo/static/js/web/[surah]-105150f1077b88312fb20e732f3b3ade.js", "/adhan-home-app/staging-food/_expo/static/js/web/[surah]-8db3baf6d8ee34081452259702183d13.js", "/adhan-home-app/staging-food/_expo/static/js/web/[surah]-c1f839a42ea341c453c39b4be6945299.js", "/adhan-home-app/staging-food/_expo/static/js/web/[surah]-edcbfde40c06229a6f827ec2306c0d27.js", "/adhan-home-app/staging-food/_expo/static/js/web/[surah]-fa86a3fc6650bd47e5753c9da56591a6.js", "/adhan-home-app/staging-food/_expo/static/js/web/[track]-66b36d23c9d9c0ad52b3fee7b1785cd1.js", "/adhan-home-app/staging-food/_expo/static/js/web/__common-ad55cc3fe8b74e0d7e63f680e57690e1.js", "/adhan-home-app/staging-food/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging-food/_expo/static/js/web/_layout-1148b1810f412b1b11e71fbe2d4c0430.js", "/adhan-home-app/staging-food/_expo/static/js/web/_layout-488e2c8573e0d63a44cd3c989ce2c412.js", "/adhan-home-app/staging-food/_expo/static/js/web/_layout-a94e06d58ce3a9ca6f6e193509d3dc89.js", "/adhan-home-app/staging-food/_expo/static/js/web/accessibility-b295fb61b42508108ca0eda939734a1d.js", "/adhan-home-app/staging-food/_expo/static/js/web/account-ef2e214412b8bbc38fc65df1b6e54f10.js", "/adhan-home-app/staging-food/_expo/static/js/web/adab-a74736b192702a0055f5581861302c5b.js", "/adhan-home-app/staging-food/_expo/static/js/web/adhan-now-4ef083f3027e188cb521b83b2a7248ba.js", "/adhan-home-app/staging-food/_expo/static/js/web/adhan-review-aca5c1a56f250499896721bf254cc473.js", "/adhan-home-app/staging-food/_expo/static/js/web/admin-4df9154abf1e1f9510ffc46ba5997769.js", "/adhan-home-app/staging-food/_expo/static/js/web/app-lock-0f722823fe7494c6f0987c7f50438455.js", "/adhan-home-app/staging-food/_expo/static/js/web/aqidah-19d7c3a809dc31ee5fcaddb61562bdbc.js", "/adhan-home-app/staging-food/_expo/static/js/web/arabic-word-d8ae247124be19fdde9e57115af83f94.js", "/adhan-home-app/staging-food/_expo/static/js/web/ask-ff4bae2fecc8107a075e1892bd8b8c5a.js", "/adhan-home-app/staging-food/_expo/static/js/web/audiobook-f0fabc6a7cd92a3748071fe24920df4b.js", "/adhan-home-app/staging-food/_expo/static/js/web/ayah-gate-6c3daa6f70e57960a0e6094cad09c4c2.js", "/adhan-home-app/staging-food/_expo/static/js/web/ayah-lock-d46671d2f5a6b4e50f0310f2f64357f4.js", "/adhan-home-app/staging-food/_expo/static/js/web/bengali-3d23988a31082f6fd7675bb14580acc1.js", "/adhan-home-app/staging-food/_expo/static/js/web/book-2ad397d9e10fb1c8d66b2aacfe3507c0.js", "/adhan-home-app/staging-food/_expo/static/js/web/bukhari-b543591ac46d7dd3f6f2f26c8c9cf18f.js", "/adhan-home-app/staging-food/_expo/static/js/web/calendar-a0e95cf24bfec6e0bc0a91eb44320258.js", "/adhan-home-app/staging-food/_expo/static/js/web/caliphs-c439485e02492ef4626dfc476279c2c4.js", "/adhan-home-app/staging-food/_expo/static/js/web/caliphs2-a0b44e373a3a15dea905b2f5a3f2a8d7.js", "/adhan-home-app/staging-food/_expo/static/js/web/cards-7f25bea0c5c00fc9c62a52790895612b.js", "/adhan-home-app/staging-food/_expo/static/js/web/character-c2b39173f574f0832d446652595ecf93.js", "/adhan-home-app/staging-food/_expo/static/js/web/chat-9d79f6079abb2f9897facc3dd0025106.js", "/adhan-home-app/staging-food/_expo/static/js/web/chat-a8bbf80eb313e217e3391be25d99e470.js", "/adhan-home-app/staging-food/_expo/static/js/web/check-18da0dc35952f4fed9b24b30c196cf5d.js", "/adhan-home-app/staging-food/_expo/static/js/web/claim-897a43d038d82b0e7a4909f3eeb86b43.js", "/adhan-home-app/staging-food/_expo/static/js/web/collections-92924b134aae4bf63f5b82a1c5b15ec0.js", "/adhan-home-app/staging-food/_expo/static/js/web/companions-911c04a6ca1bafd07deda9a45b4d31ff.js", "/adhan-home-app/staging-food/_expo/static/js/web/consent-f53166264b5ffbc8ed14f446cffe9e1f.js", "/adhan-home-app/staging-food/_expo/static/js/web/constellations-87f4bc4a3409f7d7b7fe455719f502c8.js", "/adhan-home-app/staging-food/_expo/static/js/web/costs-9391caba53776dbd6c53f9cd511c0f48.js", "/adhan-home-app/staging-food/_expo/static/js/web/counter-437901c99cf95ecc42686e3a627ce32f.js", "/adhan-home-app/staging-food/_expo/static/js/web/dates-c9c553b984cad15b2597ecf6ac911c71.js", "/adhan-home-app/staging-food/_expo/static/js/web/detective-07c65b95c5b947e3067c5c11c3bacf16.js", "/adhan-home-app/staging-food/_expo/static/js/web/device-tests-04b2a45176f2f7639a20c7f2452458dd.js", "/adhan-home-app/staging-food/_expo/static/js/web/dialect-435c235ff365baf9a8c3c0226216e251.js", "/adhan-home-app/staging-food/_expo/static/js/web/dialects-235aa6afbf7ef00a2623b82f4c2006e3.js", "/adhan-home-app/staging-food/_expo/static/js/web/discover-95b7f9f838004e177885f1acaef52132.js", "/adhan-home-app/staging-food/_expo/static/js/web/dreams-8ec3780c629e07f860a60ef786d131f0.js", "/adhan-home-app/staging-food/_expo/static/js/web/duas-d3a46742fd7252b574cd6fd2095fb6eb.js", "/adhan-home-app/staging-food/_expo/static/js/web/edit-76dfb2fdb41dc0387d06b38545b6d983.js", "/adhan-home-app/staging-food/_expo/static/js/web/eleven-dea9edd5acd10a68459200cbbe6aedc5.js", "/adhan-home-app/staging-food/_expo/static/js/web/entry-d70f655126abea6e7b777e66cd233675.js", "/adhan-home-app/staging-food/_expo/static/js/web/events-cb274dcfa084e21737d80c4bfb6d303b.js", "/adhan-home-app/staging-food/_expo/static/js/web/explore-3968f7cc1fce510fa4a2d5946c912e13.js", "/adhan-home-app/staging-food/_expo/static/js/web/fajr-alarm-2fbf904834d6e067eea3a86a00dd244d.js", "/adhan-home-app/staging-food/_expo/static/js/web/features-5fccc36ebde3a06112d2f7c3c8adaf39.js", "/adhan-home-app/staging-food/_expo/static/js/web/feedback-393986bf5d873cf9af94bbc9f21512fd.js", "/adhan-home-app/staging-food/_expo/static/js/web/flights-60469595239ecef0589eef470884d19d.js", "/adhan-home-app/staging-food/_expo/static/js/web/focus-b93f08a82f87501216e8a2d38c0012e4.js", "/adhan-home-app/staging-food/_expo/static/js/web/focus-guide-98be3a9417a1300516ad5c57ac8fccd3.js", "/adhan-home-app/staging-food/_expo/static/js/web/food-413262d48dce7a3ac85842c94937a1a5.js", "/adhan-home-app/staging-food/_expo/static/js/web/for-mosques-433155aca3721558b0192923b781a5a3.js", "/adhan-home-app/staging-food/_expo/static/js/web/fourimams-b7d259b4156b67f7972d3c6c538719d7.js", "/adhan-home-app/staging-food/_expo/static/js/web/free-books-df966a44637ba35580fdec2492a40752.js", "/adhan-home-app/staging-food/_expo/static/js/web/french-b9d3755049df51fb8630d560d66250e9.js", "/adhan-home-app/staging-food/_expo/static/js/web/garden-43623dc68e96f22a7ee3e043f3d7458e.js", "/adhan-home-app/staging-food/_expo/static/js/web/german-c269930e53e2da84e0ce78503cb0c1b8.js", "/adhan-home-app/staging-food/_expo/static/js/web/glyphs-cd21898e2ca3ee588194ec39f55d7020.js", "/adhan-home-app/staging-food/_expo/static/js/web/hadith-4c9792f72ee85662eeb1fbc5a404412f.js", "/adhan-home-app/staging-food/_expo/static/js/web/hadith-lists-8bd8b68065bf1cfb0e96b405eb383331.js", "/adhan-home-app/staging-food/_expo/static/js/web/hadithbooks-3ff6b2fcd9cf455a77b09725c4d55f5c.js", "/adhan-home-app/staging-food/_expo/static/js/web/hajj-56c7c7c3f67b138ac8acf0353a0fa0e8.js", "/adhan-home-app/staging-food/_expo/static/js/web/hajj-700350f6d8d73d87b50fca6a0a902ad8.js", "/adhan-home-app/staging-food/_expo/static/js/web/halal-6116eac2566072afc3d24d33d28358e3.js", "/adhan-home-app/staging-food/_expo/static/js/web/halalmoney-81a7372f35ac7fe8134ab977030ff164.js", "/adhan-home-app/staging-food/_expo/static/js/web/heart-4961b6b7e2941b61b5e5bf64a7e92cd0.js", "/adhan-home-app/staging-food/_expo/static/js/web/hereafter-474cc1891ef1fea56394e39bf4bccb39.js", "/adhan-home-app/staging-food/_expo/static/js/web/hindi-0ea0689c5d2e748b746c190d45bd4771.js", "/adhan-home-app/staging-food/_expo/static/js/web/hisn-73d7cda030db6e93691e0b97f212cb26.js", "/adhan-home-app/staging-food/_expo/static/js/web/history-974c2c2fb2755f9b0e5098c6807de9ca.js", "/adhan-home-app/staging-food/_expo/static/js/web/holymasjids-7cf5aedd66c432b7237d9a56dfaea9b8.js", "/adhan-home-app/staging-food/_expo/static/js/web/html2canvas-pro-0795f136befa15d54f5391268b439667.js", "/adhan-home-app/staging-food/_expo/static/js/web/icon-set-6d35b22e11a73c480a0eebbae1f29966.js", "/adhan-home-app/staging-food/_expo/static/js/web/idioms-228b472e3208edb11ece76cf75b29c7d.js", "/adhan-home-app/staging-food/_expo/static/js/web/inbox-a239fcf91f499a112ff233c4b13665ad.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-0a0fd246395d153c8678fc39a7c66a94.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-27474b8afd98a858d766833247c4e1ac.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-27f00932c7ba9afcf18505bb23d9dc87.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-327cff23e0a1b09391a8322cd875c717.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-33679a88e60cd6336a47a33089e1fde1.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-3dfd2867139de71d7ed8edfe9daaa084.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-3f01d13f7f28c100736ea1c8980c7075.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-4684dffd128f7e846c457f6621c5855d.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-46d0c1f39b0a68cb0022b94b19d2bea0.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-4da679de02f69f8be5a014d24ecad07d.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-5b9ed672d892f007e997ee75d7cc764d.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-70687e42e7188f5635d3e719b647f4d6.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-7342b20fc45d586a34c93a81bbbce494.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-75845973c9dd822218876b5ffa37d491.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-768b316448a69c55e0bc80723d095eb4.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-8903af37c713667d5fe06419cd1beee8.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-983e2ba940ada04c85ac145e863cd335.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-b19efb6b14d345a1d2166b5519282dff.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-b7866d858cf8d502a9d77146d6f6e81f.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-b8fd7de9125e4af455aae3a4f7ce7b6f.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-b95cb5c36cd9a80f4bad1991a1ace95b.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-c5b92115a16100fee373c499fe1fb5d2.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-cbcb16e2251bc77f2a49dd3f42301685.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-d00038075332d7e984751c99338231c1.js", "/adhan-home-app/staging-food/_expo/static/js/web/index-f516676d4b1e953316ae2ad133236469.js", "/adhan-home-app/staging-food/_expo/static/js/web/indonesian-b576f594c83e72ef5853d101aa9e64d6.js", "/adhan-home-app/staging-food/_expo/static/js/web/ink-b2888754e6f99f014b1b79dbbcf4d3ac.js", "/adhan-home-app/staging-food/_expo/static/js/web/install-acb14288b33bc57f45872a817e385440.js", "/adhan-home-app/staging-food/_expo/static/js/web/integrations-eea43b4b0674884b2c1748a3f1b5626d.js", "/adhan-home-app/staging-food/_expo/static/js/web/islamicyear-5bba5852f00d47452215c61bd3585a52.js", "/adhan-home-app/staging-food/_expo/static/js/web/itinerary-05e3054aa50f32f2c06a9f7eaca27aae.js", "/adhan-home-app/staging-food/_expo/static/js/web/janazah-5db725d1e2741af234e2393bb0fa1239.js", "/adhan-home-app/staging-food/_expo/static/js/web/japanese-9db46b01e56608530e8efdac2819e193.js", "/adhan-home-app/staging-food/_expo/static/js/web/journey-13298b601e4160a3a4c77baeea17c3bb.js", "/adhan-home-app/staging-food/_expo/static/js/web/kalimas-12a8b15dba9c93f4b4e737ee2f6fea24.js", "/adhan-home-app/staging-food/_expo/static/js/web/khutbahs-749bcefb4b1597e373b5340a65b0c0b3.js", "/adhan-home-app/staging-food/_expo/static/js/web/khutbahs2-ef4eefbc7efed9982ae3c8f2cc815766.js", "/adhan-home-app/staging-food/_expo/static/js/web/kids-7769a44151d7072646a1c84c8910538a.js", "/adhan-home-app/staging-food/_expo/static/js/web/kids-parent-4d5769b6d6df6048e169b5f94082a8ab.js", "/adhan-home-app/staging-food/_expo/static/js/web/kidscompanions-340a46bf1805f73fb95bcc2e418e663d.js", "/adhan-home-app/staging-food/_expo/static/js/web/kidsprophets-b9b0634cb6b7b5591f9c751cc376267a.js", "/adhan-home-app/staging-food/_expo/static/js/web/korean-2ff6297d44d843f3eb0c44980c87ea82.js", "/adhan-home-app/staging-food/_expo/static/js/web/learn-cda4cc7d244054aaaea51a5630a75706.js", "/adhan-home-app/staging-food/_expo/static/js/web/learn-style-ada61a9170e3f7cf7778200b1d075363.js", "/adhan-home-app/staging-food/_expo/static/js/web/lesson-bbd30bdbb3352650606c1ee2331a7dfc.js", "/adhan-home-app/staging-food/_expo/static/js/web/library-071e1a324edc9237d400e46fac6a9e97.js", "/adhan-home-app/staging-food/_expo/static/js/web/listen-ab86431fd21e496f0dd20ecea52f8f97.js", "/adhan-home-app/staging-food/_expo/static/js/web/live-583ccc14e9b957fdcabf9807172e04e1.js", "/adhan-home-app/staging-food/_expo/static/js/web/location-6166af1d16fa59f2d2f3279d10c16ff0.js", "/adhan-home-app/staging-food/_expo/static/js/web/manage-3d53f9b9958354a07b55a5c56e6a6052.js", "/adhan-home-app/staging-food/_expo/static/js/web/mandarin-28b6246208c6265d1c03ba9cf084bf27.js", "/adhan-home-app/staging-food/_expo/static/js/web/marriage-3cb74442638db55a39e2ba84303d141f.js", "/adhan-home-app/staging-food/_expo/static/js/web/me-091105535e1a2d806efe7c166ccb6c8d.js", "/adhan-home-app/staging-food/_expo/static/js/web/method-df8419716a03f0e5b37031a884350afe.js", "/adhan-home-app/staging-food/_expo/static/js/web/mictest-6cd2d7ef2efa945b168eb23cbb27801f.js", "/adhan-home-app/staging-food/_expo/static/js/web/mosques-c6b903cc9d6f05b7a63cb0d62b81690d.js", "/adhan-home-app/staging-food/_expo/static/js/web/mothers-4a7217bcad03204c3ce8687a865fad89.js", "/adhan-home-app/staging-food/_expo/static/js/web/muslim-5ccc1e42452e9df427adbbe5b50a7097.js", "/adhan-home-app/staging-food/_expo/static/js/web/names-01d8ef8e079b91eb63736f14480ede0d.js", "/adhan-home-app/staging-food/_expo/static/js/web/names-31993013cc490b5cebb349a65a9e4791.js", "/adhan-home-app/staging-food/_expo/static/js/web/names-watch-e94f75ed23cb73d059601207d94a17c9.js", "/adhan-home-app/staging-food/_expo/static/js/web/narrators-74df805e82c3b7b0383dd84fd03cb559.js", "/adhan-home-app/staging-food/_expo/static/js/web/nawawi-b0f79e8edb9eacfdf1eec7623bca16d6.js", "/adhan-home-app/staging-food/_expo/static/js/web/newmuslim-9fce12c47fda31ce1da242f73cbb7b33.js", "/adhan-home-app/staging-food/_expo/static/js/web/notifications-592bc1fa518ba78ef92a96afeec4e6bd.js", "/adhan-home-app/staging-food/_expo/static/js/web/organizer-c54a785bddaf11cb0f25c20ce7c77288.js", "/adhan-home-app/staging-food/_expo/static/js/web/packing-dfc4327d3e72154e8c5d847338e2c0ef.js", "/adhan-home-app/staging-food/_expo/static/js/web/parent-b9f8681227e2db39a918f5c21d0844e8.js", "/adhan-home-app/staging-food/_expo/static/js/web/parenting-e21a251ab8d717acc436921cce96d14f.js", "/adhan-home-app/staging-food/_expo/static/js/web/persian-cd061830de493a1099058aed924b1302.js", "/adhan-home-app/staging-food/_expo/static/js/web/placement-f561feda5f017e1df4c47f12910d57e2.js", "/adhan-home-app/staging-food/_expo/static/js/web/placement-fe040a50efb5798d756e8c7fc145d374.js", "/adhan-home-app/staging-food/_expo/static/js/web/places-6216ceb94972949ba2dbd4b5910d1739.js", "/adhan-home-app/staging-food/_expo/static/js/web/plan-718cf7bd9b93c74f6730657676cbddb2.js", "/adhan-home-app/staging-food/_expo/static/js/web/plan-ae6bc1fba9cc5d9c661fb664db38e2a4.js", "/adhan-home-app/staging-food/_expo/static/js/web/plans-f95af24745e2c7c7c003566299fcaeef.js", "/adhan-home-app/staging-food/_expo/static/js/web/player-520526b233cb721077c2c552203c397d.js", "/adhan-home-app/staging-food/_expo/static/js/web/poetry-91b9a9f31f0ccdc592cf01469c8efb88.js", "/adhan-home-app/staging-food/_expo/static/js/web/practice-e95ba0a38a0d93eb6125bd0d136f3717.js", "/adhan-home-app/staging-food/_expo/static/js/web/pray-5cfa6b59cc129273d5fc10a7e853bddb.js", "/adhan-home-app/staging-food/_expo/static/js/web/pray-now-d6c5251fbadca312aac909620bd7f5fc.js", "/adhan-home-app/staging-food/_expo/static/js/web/prayer-guide-d49e33e8336ae6dd83708e3de8b2e863.js", "/adhan-home-app/staging-food/_expo/static/js/web/preferences-f5ec9c1fb41ca593e8748ac5ff5420c4.js", "/adhan-home-app/staging-food/_expo/static/js/web/premium-386f602912c9a75d1a121c3a83b7b0a9.js", "/adhan-home-app/staging-food/_expo/static/js/web/privacy-154692619ea56f95e2315ca7bd57a843.js", "/adhan-home-app/staging-food/_expo/static/js/web/prophets-1abf794c8dc8c05dffd05f2e61aa693a.js", "/adhan-home-app/staging-food/_expo/static/js/web/prophets-5b611e6135dc911b8c5472cc96d27c40.js", "/adhan-home-app/staging-food/_expo/static/js/web/protection-c45b219efed67cb01813059a19bb0920.js", "/adhan-home-app/staging-food/_expo/static/js/web/punjabi-ff28ab0b8f1fd9be3b27d3109f5c650b.js", "/adhan-home-app/staging-food/_expo/static/js/web/qada-e4675578a1fa15158abf3415c26ea714.js", "/adhan-home-app/staging-food/_expo/static/js/web/qibla-1811d4d490d6d3aa9e932724eb89ca14.js", "/adhan-home-app/staging-food/_expo/static/js/web/questions-6da06648f9319543b8286ed49516a8b2.js", "/adhan-home-app/staging-food/_expo/static/js/web/quiz-3b34815f8eeab9db3bf2410d9466e069.js", "/adhan-home-app/staging-food/_expo/static/js/web/quran-690ad34fcdbd174da8814429478ff487.js", "/adhan-home-app/staging-food/_expo/static/js/web/quran-a09fa097e7e52adce6a1df636d5ebb6b.js", "/adhan-home-app/staging-food/_expo/static/js/web/quran-downloads-f80295228c1169ea86fee94ebbdd29b2.js", "/adhan-home-app/staging-food/_expo/static/js/web/quran-history-148fcb9197e49ad1a16ce05eb1a5f252.js", "/adhan-home-app/staging-food/_expo/static/js/web/quran-reminders-e5ba244215c0fa83e0718c72cd43b1e8.js", "/adhan-home-app/staging-food/_expo/static/js/web/quran-search-aa85c21adb27b7c752bfb3cedf606e93.js", "/adhan-home-app/staging-food/_expo/static/js/web/quranduas-441ce5d2e9c5dd8ceaedb5dbfeb755b9.js", "/adhan-home-app/staging-food/_expo/static/js/web/quranhistory-4d0afbd3ba9c72a83da9a0a7e7060917.js", "/adhan-home-app/staging-food/_expo/static/js/web/quranstories-b986fe316f276906ab116a1447a8485e.js", "/adhan-home-app/staging-food/_expo/static/js/web/ramadan-43725530937c8045de5eee368074c7ec.js", "/adhan-home-app/staging-food/_expo/static/js/web/ramadan-a895902ff6b58f8233a76b48eb17cf80.js", "/adhan-home-app/staging-food/_expo/static/js/web/record-a83d22855a1c745e66dcec9d07c6367a.js", "/adhan-home-app/staging-food/_expo/static/js/web/relief-cb52c2b1d54a6bc872b431a8a735e97a.js", "/adhan-home-app/staging-food/_expo/static/js/web/repentance-a20ae144970e050eb074778703dde501.js", "/adhan-home-app/staging-food/_expo/static/js/web/review-13005c95134a2afe7f3b408b21ebfe19.js", "/adhan-home-app/staging-food/_expo/static/js/web/review-d9f9f628a9a0861e4ac90939538a7827.js", "/adhan-home-app/staging-food/_expo/static/js/web/salah-1d26513d9dda7216371986aa5dc63807.js", "/adhan-home-app/staging-food/_expo/static/js/web/saved-b4aa95ae63801a111dde13ff5c5114c7.js", "/adhan-home-app/staging-food/_expo/static/js/web/schedule-59d3ee9bf5ed51b2da7209d9499f43dd.js", "/adhan-home-app/staging-food/_expo/static/js/web/search-525bd113d8abb1ead87fdb110366d24e.js", "/adhan-home-app/staging-food/_expo/static/js/web/seerah-5ebd78fb064c5be6a5279cb8801374ac.js", "/adhan-home-app/staging-food/_expo/static/js/web/seerah1-25b2c7f68d4b0689f3e9ef0c60dd0678.js", "/adhan-home-app/staging-food/_expo/static/js/web/seerah2-b8d7b1b365a411f8c736e03d6c247869.js", "/adhan-home-app/staging-food/_expo/static/js/web/selftest-866b5f0437cf38485a6aaac0f6406350.js", "/adhan-home-app/staging-food/_expo/static/js/web/settings-40b0d4a11b2f915e08f95b54bc995ed1.js", "/adhan-home-app/staging-food/_expo/static/js/web/setup-6881a674664ec6b26b4e5ee321995902.js", "/adhan-home-app/staging-food/_expo/static/js/web/sheetScenes-729bfe8f70765707d1b7c56e9a4dc116.js", "/adhan-home-app/staging-food/_expo/static/js/web/sheikhs-623b4a91a82a87ec9a5b20699366a62d.js", "/adhan-home-app/staging-food/_expo/static/js/web/signs-c59282a3f7dab91c9541cbcf578f4d4b.js", "/adhan-home-app/staging-food/_expo/static/js/web/sira-cc568f904d36daa90dc320063a15340f.js", "/adhan-home-app/staging-food/_expo/static/js/web/sleep-b047b2e40a5b6e923a85d38e9a85a541.js", "/adhan-home-app/staging-food/_expo/static/js/web/sources-f2337eabc2b8492abc1e1efb0ec6753d.js", "/adhan-home-app/staging-food/_expo/static/js/web/spanish-27a6ad4246d959d5c54e4fba5ddead48.js", "/adhan-home-app/staging-food/_expo/static/js/web/speakers-7478ceae197a8fd6d76283a0035859a2.js", "/adhan-home-app/staging-food/_expo/static/js/web/spell-9a7fefa8f6c244fcbb32a219c42c4e82.js", "/adhan-home-app/staging-food/_expo/static/js/web/stars-debae81269067eb1442febf90bdcbd9e.js", "/adhan-home-app/staging-food/_expo/static/js/web/start-8d3d42d5a06b75696f8cf98a745303f8.js", "/adhan-home-app/staging-food/_expo/static/js/web/stories-9679c180019b1ff4c6398d0b341fe2b8.js", "/adhan-home-app/staging-food/_expo/static/js/web/style-59c29031e8a806e2bd717690bec2e7f0.js", "/adhan-home-app/staging-food/_expo/static/js/web/sunnahday-2cf07d513e53d8b75e568c93af8829c6.js", "/adhan-home-app/staging-food/_expo/static/js/web/surahs-feda92eee3f9faea557daf0e715fc9e0.js", "/adhan-home-app/staging-food/_expo/static/js/web/tabiin-22bcbe2aeb890a7fcf624dcff7a03e1d.js", "/adhan-home-app/staging-food/_expo/static/js/web/tafsir-82b8d3346631b00be6cb43e6f7539414.js", "/adhan-home-app/staging-food/_expo/static/js/web/tafsir2-71b1e3c1fe43f1e5611a069eeb409ddf.js", "/adhan-home-app/staging-food/_expo/static/js/web/tajweed-c63bac40de652a74acb5dffb91874081.js", "/adhan-home-app/staging-food/_expo/static/js/web/tasbih-f5e52cb0aa306e0a909d8e4265437fb2.js", "/adhan-home-app/staging-food/_expo/static/js/web/ten-5c45eb2c7be4688db1c25854e8c7385e.js", "/adhan-home-app/staging-food/_expo/static/js/web/terms-b4ef75dd87769ebe044dab78de40a1d6.js", "/adhan-home-app/staging-food/_expo/static/js/web/today-e28a68ea20523f825a34fc67a0bbd989.js", "/adhan-home-app/staging-food/_expo/static/js/web/tour-f8d7acb66e07074aa7e1f0629277bc19.js", "/adhan-home-app/staging-food/_expo/static/js/web/travel-9e0defc0ac5a005d170c4428e564094e.js", "/adhan-home-app/staging-food/_expo/static/js/web/trip-67d992e5698bc170ede54486569458bb.js", "/adhan-home-app/staging-food/_expo/static/js/web/trip-planner-42c13ef743a6e9d773112a15e491fa63.js", "/adhan-home-app/staging-food/_expo/static/js/web/turkish-60e307bbcc9fb6e955bc50a2d81e85a9.js", "/adhan-home-app/staging-food/_expo/static/js/web/tutor-call-9b7589e6a4155a598206a6cf460e7896.js", "/adhan-home-app/staging-food/_expo/static/js/web/tutor-dc5a6b830ae2ce29e9aaad7470620653.js", "/adhan-home-app/staging-food/_expo/static/js/web/tutorials-e802c3c5e3f1ece43ef6dca330730d85.js", "/adhan-home-app/staging-food/_expo/static/js/web/tv-809c8f7a6d4cf43a4a0d6c463ab441b7.js", "/adhan-home-app/staging-food/_expo/static/js/web/unseen-e1a934ae0d7a1120fdcaf7b469730fb4.js", "/adhan-home-app/staging-food/_expo/static/js/web/urdu-a7ed87cc931eb7bc40fa41d38ee52c05.js", "/adhan-home-app/staging-food/_expo/static/js/web/urdu-evening-ccfd8f1ca25e9b7be7f4e839d6a4dc43.js", "/adhan-home-app/staging-food/_expo/static/js/web/urdu-game-3d2f1650669a419345112a9323b7602d.js", "/adhan-home-app/staging-food/_expo/static/js/web/variety-0b84fa9b0a81e55cb169646a4e477722.js", "/adhan-home-app/staging-food/_expo/static/js/web/visa-d254a3d98cc821c50cf692165146677e.js", "/adhan-home-app/staging-food/_expo/static/js/web/voice-55127d46b3afcc2f3aab0019b735efc0.js", "/adhan-home-app/staging-food/_expo/static/js/web/voices-03814ccdaa23516c8e40ac9e4a696122.js", "/adhan-home-app/staging-food/_expo/static/js/web/wake-c1f4c66a51d616ba94a2af64033234ce.js", "/adhan-home-app/staging-food/_expo/static/js/web/wallpapers-eee29393d5b04a2e5937409ad7eb61eb.js", "/adhan-home-app/staging-food/_expo/static/js/web/welcome-1b27ee363de54bfafe66509bc333cbd0.js", "/adhan-home-app/staging-food/_expo/static/js/web/wellbeing-884a1d26df65b862811d5de730c92ecf.js", "/adhan-home-app/staging-food/_expo/static/js/web/what-works-6e53d21bbfcc0e3757ef28f5e2837eda.js", "/adhan-home-app/staging-food/_expo/static/js/web/widgets-7331b3c8149fd7baaf60073f34eb263e.js", "/adhan-home-app/staging-food/_expo/static/js/web/widgets-c316e8adc3d966884f27f212778b942f.js", "/adhan-home-app/staging-food/_expo/static/js/web/women-a63fd8b3eeea23d7ab5a94cf1d00c706.js", "/adhan-home-app/staging-food/_expo/static/js/web/wudu-guide-3684242191ccaafdad4d010bcb14bed7.js", "/adhan-home-app/staging-food/_expo/static/js/web/zakat-031babc80508dd9c3e006b6c5e087e60.js", "/adhan-home-app/staging-food/_expo/static/js/web/zakat-15fc29e5510ba58dfd19be3d7531703e.js"];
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
