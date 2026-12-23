// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-mosques-v185';
const BASE = '/adhan-home-app/staging-mosques';
const SHELL = [BASE + '/', BASE + '/manifest.webmanifest', BASE + '/icons/icon-192.png', BASE + '/icons/icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

// Hashed app files and fonts never change, so they live in their own cache that survives updates:
// after a new version only the files that actually changed are downloaded again.
const ASSETS = 'adhan-home-staging-mosques-assets';
const KEEP_ASSETS = 300;

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      // Only old app shells. Saved books, voices and audio live in their own caches and must survive updates.
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('adhan-home-staging-mosques-v') && k !== VERSION).map((k) => caches.delete(k))))
      // Old versions' files pile up; keep the newest few hundred.
      .then(() => caches.open(ASSETS))
      .then((c) => c.keys().then((reqs) => Promise.all(reqs.slice(0, Math.max(0, reqs.length - KEEP_ASSETS)).map((r) => c.delete(r)))))
      .then(() => self.clients.claim()),
  );
});

// Every screen's code, listed by the build. After the page asks (see index.html), the files not yet
// saved are fetched one at a time, so screens never opened still work offline later.
const CHUNKS = ["/adhan-home-app/staging-mosques/_expo/static/js/web/+not-found-1fb3c96b8fbd370c164622b6093d5773.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/GoogleMap-d16df083b7a002dbb3289117a6fd6b28.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[ch]-a2321fda42e3a0d67aed10951601219e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[ch]-bd8dca85e2c6dadfcba7fe4d8bc4f458.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[code]-896fe8c92ecf9975d8dfa91d2b9a5592.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-0c0524eac0b3222ab30ebcfe3b04d4fb.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-17c670adcc4ecda7cb631e9e07c7ce50.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-1b0638f791f5b03b78bd9cff0c6d1602.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-31e0d76b2cf35cba7efec73dddde89bb.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-527ae314f44bca4b99ed46879643f4b1.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-59adb3de7b040a7f44d77d266d888977.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-5fa97d9535fa6377b5838afc65765c83.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-6d7c73ff0e83699c23700890e1934903.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-9dbb4e6fb318989152879526fa9a1880.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-b077f3c0dec8e0d2cc27d3e87914804a.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-ba0d1c91549b3387bf38323c3cd1a1dc.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-bbf9edd0078f2c6e04dc772e6c6b5354.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-c7f0d575424b3f85bb6e605c994cbe2d.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-ee68cdd6af2981c4f37ac5c710fea5fa.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[key]-f98151917b9d4bb73852b4ab2ebf3717.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[kind]-0672752b321a84a02deab4f3f3a8439f.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[lesson]-2b4cfe8a0f15cf4801ddfe9871eabd43.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[lesson]-d4ee843904aee9ef3cf43d2d2da9ca0e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[n]-050c0250ed259264f282da42ca8f2dd1.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[page]-b735a28b7b37ba14c9c3eebcebde8273.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[page]-db026b09d18ec62c57eb26c6a503e6b3.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[set]-5bbda1c994bda663c7f0910c8a872ca4.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[surah]-0b17c5a9bd2325fe3ea0e4cce06060db.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[surah]-0b2b0efa676ece9e45f8ddcff10f5e64.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[surah]-6006db8bf02a5a2cd3910c0242c48709.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[surah]-871a42f603c3db6e2e2f34c15c4a7aa3.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[surah]-b1b03cf5744d6db59722ccbc8b867e89.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[surah]-edcbfde40c06229a6f827ec2306c0d27.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[surah]-ffb0c6e4ecb3db59a42d5bbb1d107ef0.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[track]-91b4acde6168529b7eca5c324e2a93b2.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/__common-adc5ddbdb63d3b96e38832420277718d.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/_layout-1148b1810f412b1b11e71fbe2d4c0430.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/_layout-740619a4816af1199c4aee3670f5efbf.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/_layout-a94e06d58ce3a9ca6f6e193509d3dc89.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/accessibility-b295fb61b42508108ca0eda939734a1d.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/account-ef2e214412b8bbc38fc65df1b6e54f10.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/adab-a2f5c942c755caabe59bda29f7c1dc12.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/adhan-now-4ef083f3027e188cb521b83b2a7248ba.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/adhan-review-aca5c1a56f250499896721bf254cc473.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/admin-4df9154abf1e1f9510ffc46ba5997769.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/app-lock-0f722823fe7494c6f0987c7f50438455.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/aqidah-3ac83a49fb0cda0bd56f02dfa027c837.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/arabic-word-d8ae247124be19fdde9e57115af83f94.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/ask-ff4bae2fecc8107a075e1892bd8b8c5a.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/audiobook-f0fabc6a7cd92a3748071fe24920df4b.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/ayah-gate-6c3daa6f70e57960a0e6094cad09c4c2.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/ayah-lock-d46671d2f5a6b4e50f0310f2f64357f4.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/bengali-8554353799c504ea885b0ab6e30ec332.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/book-2ad397d9e10fb1c8d66b2aacfe3507c0.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/bukhari-14650f5721a8f0b1e16d145c8c2807b0.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/calendar-a0e95cf24bfec6e0bc0a91eb44320258.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/caliphs-c72fbe7c64ebec0b55ab317847ec77f9.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/caliphs2-c77aa2175167694118517395584c4382.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/cards-7f25bea0c5c00fc9c62a52790895612b.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/character-d6cf716be0ce65083aba2861a7f5cc03.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/chat-a678a3d89c72f3e720c52639ae7d98ff.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/chat-e58de8bcb729ebb79b4a3edbd45c4e59.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/check-18da0dc35952f4fed9b24b30c196cf5d.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/claim-897a43d038d82b0e7a4909f3eeb86b43.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/collections-92924b134aae4bf63f5b82a1c5b15ec0.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/companions-5cfad9d5035e2ff4c9f13ecba3b4c110.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/consent-f53166264b5ffbc8ed14f446cffe9e1f.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/constellations-87f4bc4a3409f7d7b7fe455719f502c8.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/costs-cb5ec1b9f56ab1d05ecee594ff185b10.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/counter-437901c99cf95ecc42686e3a627ce32f.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/dates-c9c553b984cad15b2597ecf6ac911c71.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/detective-07c65b95c5b947e3067c5c11c3bacf16.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/device-tests-04b2a45176f2f7639a20c7f2452458dd.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/dialect-435c235ff365baf9a8c3c0226216e251.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/dialects-235aa6afbf7ef00a2623b82f4c2006e3.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/discover-95b7f9f838004e177885f1acaef52132.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/dreams-8ec3780c629e07f860a60ef786d131f0.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/duas-d3a46742fd7252b574cd6fd2095fb6eb.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/edit-76dfb2fdb41dc0387d06b38545b6d983.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/eleven-dea9edd5acd10a68459200cbbe6aedc5.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/entry-2ecf36f60ed4d74165c4fddcd3266bba.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/events-cb274dcfa084e21737d80c4bfb6d303b.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/explore-3968f7cc1fce510fa4a2d5946c912e13.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/fajr-alarm-2fbf904834d6e067eea3a86a00dd244d.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/features-5fccc36ebde3a06112d2f7c3c8adaf39.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/feedback-393986bf5d873cf9af94bbc9f21512fd.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/flights-60469595239ecef0589eef470884d19d.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/focus-b93f08a82f87501216e8a2d38c0012e4.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/focus-guide-98be3a9417a1300516ad5c57ac8fccd3.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/food-17c8840af371e5e3737857537a9d5460.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/for-mosques-433155aca3721558b0192923b781a5a3.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/fourimams-fb0e3cc509b6d18d0f25ff703a1447f8.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/free-books-d7410b56de48796a8c884bbb337f159e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/french-379c5610134f36527e009514d0bc101e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/garden-43623dc68e96f22a7ee3e043f3d7458e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/german-22e582fda421f4ab542f9e7d1fc9f826.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/glyphs-b9f378971039a6115131d386590d88f5.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/hadith-4c9792f72ee85662eeb1fbc5a404412f.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/hadith-lists-8bd8b68065bf1cfb0e96b405eb383331.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/hadithbooks-20a8635a6508f3ff7c16491b9f36bb28.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/hajj-7fc725afec988d3df20cfe10295e5567.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/hajj-bde98c4cfadf66dc1ee6e66fabec33aa.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/halal-6116eac2566072afc3d24d33d28358e3.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/halalmoney-af96bc872c6ff441a7b1282402404ed8.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/heart-68cdbc9e87f6ae05ccadc7aa7cc2fdfa.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/hereafter-08f8fd39954a98903628303655f348f9.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/hindi-19d4226f9ea3b62918c12b52b6468348.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/hisn-73d7cda030db6e93691e0b97f212cb26.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/history-ac45db4163aef89c1b8479766c27806a.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/holymasjids-148e94070f264056e8dee00a00dac7d4.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/html2canvas-pro-63ec1f2a16341d94ae3a2fe074a95dff.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/icon-set-7180f7d0f26c5f010e649a49a83948d1.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/idioms-a45e9817943ca6072f5704764606dad8.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/inbox-a239fcf91f499a112ff233c4b13665ad.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-062db1364589e10087c07e5d3e65b946.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-1997dbd7d0d44d2ad52b9f0013a1e5ec.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-27474b8afd98a858d766833247c4e1ac.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-2772aa6b6ad64b6efca66289d13c28c6.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-28db5810b6b0576a3530317c5a344b38.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-3f01d13f7f28c100736ea1c8980c7075.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-4684dffd128f7e846c457f6621c5855d.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-4da679de02f69f8be5a014d24ecad07d.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-5567f7de987a25136cad5026e7cbf223.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-6fb0b7b5fbd1b84708655ce35a658f97.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-6ff2e5655e0a98cda03a11fb3f614c80.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-72c3c200542bd3ba8282992e6b89a49f.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-7342b20fc45d586a34c93a81bbbce494.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-75845973c9dd822218876b5ffa37d491.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-8903af37c713667d5fe06419cd1beee8.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-9182086b9196dc96222b6532058a01b0.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-b37e51c4b8619ba4efb8f110f0cb07b1.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-b7866d858cf8d502a9d77146d6f6e81f.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-c5b92115a16100fee373c499fe1fb5d2.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-d00038075332d7e984751c99338231c1.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-e6904361df406f8e67a87d204e566f37.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-ed06fdd85834132f499ec770d641e026.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-f516676d4b1e953316ae2ad133236469.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-f8626ea06b7356ed7f3310b0db57441a.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-fd7bdbb8d19deecc7aec038c1e66eb2e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/indonesian-f2f486aa66286f818cc69975ee5093f7.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/ink-b2888754e6f99f014b1b79dbbcf4d3ac.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/install-550fb24c688333822cea39aa97b94e91.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/integrations-eea43b4b0674884b2c1748a3f1b5626d.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/islamicyear-c6e906381968fb9159784590eb08e93f.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/itinerary-198bd47dc6ec44c77bbefc81c7181503.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/janazah-85fc815c3feaf0fcfd53dd36628211aa.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/japanese-0c340f22b1924493bbbf4f35833ec807.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/journey-3fbb3c264ca78bbb33339232697ede15.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/kalimas-3d676de69f78d5c9082c4221423297e3.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/khutbahs-4b8e6dfb9764cbc651921a4bb091cc39.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/khutbahs2-b0a6ac605345aa2bb93b3cfc7c66f876.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/kids-024839dc17d5a03151219c58f584c2e4.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/kids-parent-2bb8e4538cc3dda9016286c093a50761.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/kidscompanions-18a5dc94e3d74fffaf1c2003ec9a8438.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/kidsprophets-12bcfc2c3ac3d7b770e2143e4e88a529.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/korean-9d9ba22a9af5b583f5d477dc4ae7827e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/learn-cda4cc7d244054aaaea51a5630a75706.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/learn-style-45510cf51668ae4b815224c53a5057b8.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/lesson-fc3cb59b6ff29e91c63dce9e06cd9177.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/library-f074699a5ad2bdec9a9bc21172ee1645.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/listen-ab86431fd21e496f0dd20ecea52f8f97.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/live-596cbb97eaa27a4e0169dd4646ba1068.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/location-6166af1d16fa59f2d2f3279d10c16ff0.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/manage-7f938364e6e2a877ce4c8ba243cefb16.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/mandarin-199619ca1b8f751e72381dafdde16b0a.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/marriage-79a296b16b0ac56bb46fea49bf454b4e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/me-091105535e1a2d806efe7c166ccb6c8d.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/method-df8419716a03f0e5b37031a884350afe.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/mictest-586fac65067190e1dec1414b65efa5ea.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/mosques-c6b903cc9d6f05b7a63cb0d62b81690d.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/mothers-4f642aa5691cb17e9e21cdde31c60a53.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/muslim-e5198198163a8f70e338a3703dfc9275.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/names-0c7ab4838bc47a3265785397418e75d3.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/names-72d24dd459d0067c183e7cb46559dfac.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/names-watch-3559867b757dcfded51d687e4e63e5da.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/narrators-0e53f036831ed6c43cea13c8f546a7e8.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/nawawi-9dff28359c84481a79c4dda3cc256303.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/newmuslim-7b6e9d50868df312908ae6520022b956.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/notifications-1f3f3c5f7ee55d4f63de1dd472479cc4.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/organizer-c54a785bddaf11cb0f25c20ce7c77288.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/packing-4e0f2786c542d7c34c351e57714dbab4.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/parent-edf8850a3d4f88b4c61ea4932d17b8b0.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/parenting-da2b0983d57b59e4d0648da6331c8fc6.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/persian-96af52f7c0c5d7138df4e380b1fb0b8e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/placement-047f1aba255ee746585f7d96bd5ed082.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/placement-fe040a50efb5798d756e8c7fc145d374.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/places-37b95b14da0559862c20e09e57bdf904.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/plan-0ed0472dbeb23fdae5e642692dff1d2b.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/plan-ae6bc1fba9cc5d9c661fb664db38e2a4.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/plans-7b2ef301c17ebea3ffbddb03aceeaf77.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/player-acfa98cc069c1b73682382548cd3a494.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/poetry-6744be6f9b21714261b9a220e2196218.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/practice-c098a0be0b5c8ffc49afd0932e9e3a0e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/pray-475f0416a265fe577035d25c029871be.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/pray-now-d6c5251fbadca312aac909620bd7f5fc.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/prayer-guide-fc97febbb8b758156c9767431642b127.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/preferences-eb28b0e060c806e1d1f4fff9ac004bb7.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/premium-386f602912c9a75d1a121c3a83b7b0a9.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/privacy-154692619ea56f95e2315ca7bd57a843.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/prophets-7af32b77881207552eeec3aadf3d2ccd.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/prophets-a5e63ebf3ee507c9803e090c4feed7b5.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/protection-23ee17cc5dab380b3362fbfdd9ce50a7.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/punjabi-322e3a949da8b9febb2340bbead05666.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/qada-e4675578a1fa15158abf3415c26ea714.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/qibla-31fd2767286ee0ae9ab61c1ced9880ae.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/questions-d812fc7cd23b71ab6849d8569e22e285.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/quiz-0d409690073f2573d8783fb2c5367bb0.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/quran-690ad34fcdbd174da8814429478ff487.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/quran-b729d55b6e95d3de29b9770662500d0d.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/quran-downloads-2bc5950e713f9af1b8c710ea61acf311.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/quran-history-148fcb9197e49ad1a16ce05eb1a5f252.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/quran-reminders-e5ba244215c0fa83e0718c72cd43b1e8.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/quran-search-aa85c21adb27b7c752bfb3cedf606e93.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/quranduas-588016e1a227416eabf4c50789f257b1.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/quranhistory-d2356339d41325df3de5da8c7ccbe960.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/quranstories-91df852342c3a151530acbf1f9ebbc3f.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/ramadan-87e31fda8c3337b2890f613954c61d5d.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/ramadan-d3647196c6f0d87df3276388c910f733.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/record-5353c02564a98e3c9031e52c552ac432.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/relief-bf9f50c9041ee214a4ec26a3725de4ca.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/repentance-f6fdd25d67c538016b0a610190974d48.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/review-586a05fc1ea5e673f5ea204228d931a3.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/review-f422c84b291fd4dbea2cf625cc8b6665.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/salah-ed2a5c438dd3b2d4dfcfc4bd5994a596.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/saved-b4aa95ae63801a111dde13ff5c5114c7.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/schedule-43d5d86f243c71600fd376df8721f3a0.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/search-3d1263dbf4a785ccab927c97d257c16b.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/seerah-60f78f974590ed83b30cc909716e2bce.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/seerah1-d353364816fa9f8450ddf1ccb20669d0.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/seerah2-60685eeaac19dfac9e9ca91dfb07b05a.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/selftest-3f536909014ac9a3c5fe15334d915afc.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/settings-e0848dc078bed392c3ef59eccbc5d9eb.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/setup-7113dae325622b95f2b3219a918f01c4.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/sheetScenes-868acb0e7763f15d8a89255d23198ea5.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/sheikhs-623b4a91a82a87ec9a5b20699366a62d.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/signs-1a81d30e2cbbc619b36400d0a2a514b9.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/sira-6f161a4e2129dbcc4920f4835be3b8b2.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/sleep-e4313ccc4d702e3b18ad1547b07db4f3.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/sources-921c1a955716f17ab31b9da1641e5170.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/spanish-14dcedd6daccafb685b0ca876cc933b4.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/speakers-3d4a4a4036c8ea82f1d0affd035ba484.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/spell-5ece6d6a0ed2e8582f25b1cddc2ecde4.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/stars-ffb0ccc592a8c0881357d44262850056.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/start-3fcc49e2329492f668b7e56ca5a53cd5.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/stories-425be2df4ea0312bc77d7d03c3999150.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/style-59c29031e8a806e2bd717690bec2e7f0.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/sunnahday-e36ac6aa0755885ed87bfc8acdf06775.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/surahs-65346520d1fc1fbe6ef9fd19b778ea71.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/tabiin-9c15d9762b51a3e78625843655fc9575.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/tafsir-bb99cf46097e8ee80ba8320c2d98e7ca.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/tafsir2-b533eda93b1658084b66fb98d41d791a.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/tajweed-43ded23a859ee1c419f018527670478e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/tasbih-899d39281361be2429784998a70f068f.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/ten-20c466f1a4badffa885b487c9796f97f.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/terms-b4ef75dd87769ebe044dab78de40a1d6.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/today-e28a68ea20523f825a34fc67a0bbd989.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/tour-a181cdcfae0942262afacaf68e9d9d51.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/travel-9fefa98102b49a8ae5095a6b3aae8b6f.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/trip-f5c498ae43f602555558d126afca0998.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/trip-planner-b1c86a4d96deac9abf2cb36c99502197.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/turkish-e0efaf8990cc1ad1649c52f872e54648.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/tutor-127f0efaae1c9878e99e73d23cf8d6ea.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/tutor-call-848285ca293436980809a86764726621.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/tutorials-4b614bcaab9a3d1cdf5292fb2a67353a.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/tv-bba933fcb632e513a1de2a6581a5fdad.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/unseen-424066c820f6b4dd6da6b8a9d90378fc.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/urdu-4be672a9bb39cc5a0cffd31a71213417.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/urdu-evening-ac2bc8926b7bf8c4be84c3820e73f44e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/urdu-game-cdc0154181440784bb2f4ecb34345205.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/variety-0b84fa9b0a81e55cb169646a4e477722.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/visa-d2c455295f70a0e0bb507840e38fcd6c.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/voice-361290d866007085cce99e6cd6026f30.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/voices-198adea53b942e432c68426f031811a1.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/wake-db0b0d19530cc25fb0f2e4f10d0371c8.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/wallpapers-693b6058f2200299827df69816f44758.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/welcome-ed465db0710bdbd7eb36df3d723c0416.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/wellbeing-884a1d26df65b862811d5de730c92ecf.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/what-works-6e53d21bbfcc0e3757ef28f5e2837eda.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/widgets-2ac9fbe68c60fd5255bcadf2e34a43b5.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/widgets-5c3b5397b3ddce2fadc0be98e553df0c.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/women-a781c4f86cb7030fe77373f7e3ccafd1.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/wudu-guide-220888b3f7b52de08e5d08a6d920442f.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/zakat-15fc29e5510ba58dfd19be3d7531703e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/zakat-f02dbea81ef443098a6a6e9dd1abd4b0.js"];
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
