// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v176-rc7';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-fc42ed266f6bcae3aa721ac76ac19a63.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-c94ae6bf20c30e2fe51832ceb91b9a4c.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-434e4097433d9360a75984f728b2b0c1.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-d35f04ee81d4c2f8ec212aae86e021b0.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-8211b23543e5740875b6cc4473a58693.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-192044868ace76c51e21ebb6be4510ed.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-219163e14ca16d1faf097231a980003c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-23b2ce2fe7387d8695390d33f21b5298.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-3cb5a36340a2cc23808ae6ed8f2693f9.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-7a6474d16e4c1676aea0779d46e8fccb.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-865c28c86a77c8d817f6e0fba83d15ff.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-9218a71e4b4c0395f74fd12de4e4443a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a49902be9d1046004731cb7484ce9d85.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c892de046631daae8b43329fed0df111.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-d8685cf42871e605b75b1978593094b9.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-fce5f5abe9a309038d883b11c27db93b.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-3f7ceaaebce260941d5310cdfe16c18a.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-a305cda91a2107c0b909d456c0a7a614.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-45fc3a1413c79eebc75929dba34d10c4.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-c322ca9e5a7a1cbfc6b30d93c2025e2d.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-ff4b2ca5d41837b5cef2b1322d0c82d4.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-1ab4f7d5b2cc0849edecd5ba8c3f9824.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-a494c2f135cc906ed3fdfa5b3dc84c0d.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-f3ec137d65553fc767e1b66176b8f363.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-1a05dd5b86aecccb7537b4574ad04b80.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-34750d37fe5e91363e5a9b7739698bd7.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-442c45becab49e1a7131e805097c71eb.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-53e43bcbaaa712895d80ed3d29b7d53e.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-59ba47d227918613bd001c8b51342587.js", "/adhan-home-app/staging/_expo/static/js/web/__common-7f05d1f4adf3aad25c14316b4af6624f.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-8cbbadb66ab07116d2fa027e1efed604.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-dd77c9c948f64ec125bcbe4f9e1e8553.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-bde339e61488cb17a9a7cfd4f2024eaf.js", "/adhan-home-app/staging/_expo/static/js/web/account-a4479cc9e81bbe92bfd4694a408a033c.js", "/adhan-home-app/staging/_expo/static/js/web/adab-5f2c4968ebae56599f1fdd462f9dd3f0.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-5f6a2ba85ec01e5334f6bd4c64a7de97.js", "/adhan-home-app/staging/_expo/static/js/web/admin-b2f587cba11d397d99d86da816b01aae.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-20157681f174d996bb2f299d0dfcb57b.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-7000372d70ee20ec581c10954b73b1ff.js", "/adhan-home-app/staging/_expo/static/js/web/ask-159dc6ad210416478566b7c2ce584eed.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-7d1f57f3110c7e778ca4172f3bec749d.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-fe414831d8374d73f442694391cd7229.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-30f07c05e92407113e0eee9f4d0c5227.js", "/adhan-home-app/staging/_expo/static/js/web/book-40ba018434e9c5d2dd492c8f307638be.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-4110b9ae224cde0b363c05e5747a6923.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-af55bd5dade743ec62512e671a2ca963.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-f15af94fc82d90277af908cdc386cec1.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-efef8264b714897fabd507f35523a566.js", "/adhan-home-app/staging/_expo/static/js/web/chat-334c1218245cac05df637db90926c658.js", "/adhan-home-app/staging/_expo/static/js/web/check-1266e218cdcacb92d532b18f80afaeb1.js", "/adhan-home-app/staging/_expo/static/js/web/claim-1e918fc01037a47f50285d607bca13d8.js", "/adhan-home-app/staging/_expo/static/js/web/collections-d0ed91e2c5cec32d4e55ea7e1b95fb7b.js", "/adhan-home-app/staging/_expo/static/js/web/companions-42d8246f81a12ee67f46ad5615e1c140.js", "/adhan-home-app/staging/_expo/static/js/web/consent-51414b21250304d8b53f1b9d0c58ae0f.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-1641fd79d8279949b5f362297c3f453f.js", "/adhan-home-app/staging/_expo/static/js/web/costs-631fef5559edab7e36d1b08542979641.js", "/adhan-home-app/staging/_expo/static/js/web/counter-610d7c996ec70e44ec1698913660c3c4.js", "/adhan-home-app/staging/_expo/static/js/web/dates-686188acd235f882ecaa04ffb1798fa5.js", "/adhan-home-app/staging/_expo/static/js/web/detective-c50ec9341ea9f51ae9951faba738d8f3.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-99b016defa327b5a60d363e197c7351e.js", "/adhan-home-app/staging/_expo/static/js/web/discover-e2f028466bd87092e6135066aef5a40f.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-304acf809512378b96c1d3c46baa0cb0.js", "/adhan-home-app/staging/_expo/static/js/web/duas-1cd5985354814095c6d60fad66ea3256.js", "/adhan-home-app/staging/_expo/static/js/web/edit-8761da6def415e18086cf66f5d7afe1d.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-a0430eb5e631b6ffe0a1929d1bf5a150.js", "/adhan-home-app/staging/_expo/static/js/web/entry-79dfd4c9b4ffc5b44c2868280c302671.js", "/adhan-home-app/staging/_expo/static/js/web/events-b58787f962daaa766edf07b9ebb8fa78.js", "/adhan-home-app/staging/_expo/static/js/web/explore-417be8eeb8df28f59d139520a004e52a.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-9fd8c40d04d0abb8707976338ba169ed.js", "/adhan-home-app/staging/_expo/static/js/web/features-52a3aa76f7d3952837b7154b2c46b3b4.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-5c3439f424214ff1d43952dd375e5803.js", "/adhan-home-app/staging/_expo/static/js/web/flights-a1276c5f7c46066b72938122dec59c9a.js", "/adhan-home-app/staging/_expo/static/js/web/focus-5f1d19c5cec6626320ef455eeacacf67.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-9d915f5f0806ea4dbf07117a4f927d2e.js", "/adhan-home-app/staging/_expo/static/js/web/food-652df2b3215906a1cfd6585faa3b5479.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-9d4ead0bc6eb36b22e6081237079a209.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-0a77fc6fc7b7e6c68ae8f70aa4281f71.js", "/adhan-home-app/staging/_expo/static/js/web/french-37e8c696631a7a2da6beb61d58c6efe6.js", "/adhan-home-app/staging/_expo/static/js/web/garden-57a414e18e172f3430239d707fc2bd54.js", "/adhan-home-app/staging/_expo/static/js/web/german-a48340087b2b4cc03686c382618f8905.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-bc087a64bce2151355c267e6eef53eeb.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-8627fccaec0822f896bbae00a8e6ed8f.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-95c6d5878a255e81de0af528017c82a1.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-4dd47d938ae06619a7066e7b49265722.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-dd2773948b62ec6c22d35926f30f2406.js", "/adhan-home-app/staging/_expo/static/js/web/halal-2e120726ffe3ebebbb98d0894a109cc7.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-093bd5f2d3d4e824deffc2077238aaad.js", "/adhan-home-app/staging/_expo/static/js/web/heart-76ae37a80538e1efca8dd06901e418d4.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-2fb93b2271722f0558bbeaf3ab9922c2.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-88585bb36b21814204b11c792a5860a2.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-7aedd82ba137ff023e550b7e0a453788.js", "/adhan-home-app/staging/_expo/static/js/web/history-313c566274aa5f3d06df9ef559128d96.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-d96388ccdc19e4de286190b911aea621.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-38d340d27d71c2b4ff77efb0a75d0719.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-019f7e1257aee7095119c7013b2fc5fa.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-8c5b1ab493effe7ff04504762ce259fa.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-91017325aeefd5eae9b42b837391c8a3.js", "/adhan-home-app/staging/_expo/static/js/web/index-097c5d398a875e26131d324e84b9808f.js", "/adhan-home-app/staging/_expo/static/js/web/index-12c523a55c8e1fb3c3cab3bbbb7b0347.js", "/adhan-home-app/staging/_expo/static/js/web/index-13745e8c5c75bdeff806658238edeab1.js", "/adhan-home-app/staging/_expo/static/js/web/index-15b10708b02db38aacf867d40f3927f9.js", "/adhan-home-app/staging/_expo/static/js/web/index-16219cbc36e514e8b45dd84a0c903454.js", "/adhan-home-app/staging/_expo/static/js/web/index-286d9c3ad644643567f2bdbb55c40017.js", "/adhan-home-app/staging/_expo/static/js/web/index-2f21e2689168a693a5c649f06bf1dc24.js", "/adhan-home-app/staging/_expo/static/js/web/index-32f97e887bb8ed35dd4bd935c91e4fc2.js", "/adhan-home-app/staging/_expo/static/js/web/index-4ef9648fc5d3a5d256dcf400d09847a8.js", "/adhan-home-app/staging/_expo/static/js/web/index-50c64df1e425c23fafd9cead9047c952.js", "/adhan-home-app/staging/_expo/static/js/web/index-7dd44bcddf711248871c33962b4796e4.js", "/adhan-home-app/staging/_expo/static/js/web/index-810e35f51803963a60379908461df180.js", "/adhan-home-app/staging/_expo/static/js/web/index-88b3fa19b625d85698f5e12622ea9e5e.js", "/adhan-home-app/staging/_expo/static/js/web/index-89ad1c3f14b7a90dd63b5666aec7174a.js", "/adhan-home-app/staging/_expo/static/js/web/index-9ff5599597675237d42c433d4275899c.js", "/adhan-home-app/staging/_expo/static/js/web/index-a5226e22d61dda1a4ddcfc4f2a682323.js", "/adhan-home-app/staging/_expo/static/js/web/index-b23b92e9c3b50b3a4b693c73f82be3c0.js", "/adhan-home-app/staging/_expo/static/js/web/index-ba477b41400ece03415865df3a227e0a.js", "/adhan-home-app/staging/_expo/static/js/web/index-e17fe73883d31e2d77435f8dcef16eb3.js", "/adhan-home-app/staging/_expo/static/js/web/index-e82aaef469964e513394533d2f99884b.js", "/adhan-home-app/staging/_expo/static/js/web/index-ed6ddb693dc7728a79d14b2e1ad29db3.js", "/adhan-home-app/staging/_expo/static/js/web/index-edda89b809522c7f1abe41bfff9ba1ff.js", "/adhan-home-app/staging/_expo/static/js/web/index-ef4bddb98238548dd0100c1395e2ed9d.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-0a3f5158b08674cffb83aa9ae5530044.js", "/adhan-home-app/staging/_expo/static/js/web/ink-fd47aaa432043e48681581b863e2a70a.js", "/adhan-home-app/staging/_expo/static/js/web/install-1208ce2e3c2fb8ac5c246ad6a00f9099.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-d637834e0732541713b421d4d858ab4b.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-e7afa26ccaacd37beba2da86cdb43261.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-bc82068ff8525f7d48dafeedf6917cf5.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-05a03b23fb679fb5e38cf19d12ef958e.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-aa1bf65c9010baf8c6f179574c0c810d.js", "/adhan-home-app/staging/_expo/static/js/web/journey-403effd7ce2c80334bee2ff7c6f68c0a.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-c966ec359d80ff62f3c824e705e9e91c.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-9964a699ce503449a1edf289e9f502fc.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-cccb3315f670def8b53775c26d166035.js", "/adhan-home-app/staging/_expo/static/js/web/kids-816a85a9d41fe536ffd702950b541d63.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-b0b367b3c6369c3c0d49e14ad4476b8f.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-a9c7be50d6d14c7af2f0718c4f704a1b.js", "/adhan-home-app/staging/_expo/static/js/web/korean-c1e59038d8315c9309a3a8546c6352d0.js", "/adhan-home-app/staging/_expo/static/js/web/learn-84bdb8d047b0ba630c14af451ddb4a34.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-ed2f85fcc42155e213b8868d3b9f0067.js", "/adhan-home-app/staging/_expo/static/js/web/library-7bca918752bd11b3c60a6488ff5f999f.js", "/adhan-home-app/staging/_expo/static/js/web/live-ae40d76be198a9e3e9a697f22ce77d7b.js", "/adhan-home-app/staging/_expo/static/js/web/location-3cf5852a741a3392ee94fbb53bdfdb78.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-40f5151b2f01d2d1a56929d54fa9e574.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-7ae9e1daca66c7bc0d17d91e8e1b3df1.js", "/adhan-home-app/staging/_expo/static/js/web/me-db1cb4653d8a9499c7db33fe39bada54.js", "/adhan-home-app/staging/_expo/static/js/web/method-6693d09d36e405ee17ac007da655b644.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-ee3f8737aa5eeddffd161500cf930fd2.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-9bb1b0f985d952b0ee678d09bb7b6f1e.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-fc665a64ef4c11d11d9002f88e7e4df5.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-919c4fa717054b4dfd004ec105c3e414.js", "/adhan-home-app/staging/_expo/static/js/web/names-0a762df78522a0cc9be4bb1200e3c0ed.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-7931159ae892e4e21cd6269072b565d0.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-7a8b5ce8f085e44b129dabe96d093019.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-a504686f47741735b041f91b5108b823.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-d291fa8fccca23036b89de00957f04c8.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-b1b479b15a3c4be9af2d6378c712826d.js", "/adhan-home-app/staging/_expo/static/js/web/packing-dbeccc06f7fbe88ee3250873117bd8af.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-ebf189d6c657478f3d5b2abab4c60616.js", "/adhan-home-app/staging/_expo/static/js/web/persian-e1723c32f34e33ae5b7875296e4d1015.js", "/adhan-home-app/staging/_expo/static/js/web/placement-0d468f9b826badf439dcd8c871082f1a.js", "/adhan-home-app/staging/_expo/static/js/web/placement-b02ac4080664218de390a36fd5300cd6.js", "/adhan-home-app/staging/_expo/static/js/web/places-55a058316e52be38a2b29b93ecfce01e.js", "/adhan-home-app/staging/_expo/static/js/web/plan-035b792d07894381dc66260b740a6b52.js", "/adhan-home-app/staging/_expo/static/js/web/plan-1f4bb631081310e686ed663540f7c206.js", "/adhan-home-app/staging/_expo/static/js/web/plans-308af44234f73520796381cb8d7f6011.js", "/adhan-home-app/staging/_expo/static/js/web/player-c5bf33479f488bd64c6f0b718c20e2a1.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-5e35b18ab0c0b19b64f99eec494afe91.js", "/adhan-home-app/staging/_expo/static/js/web/practice-7b6cb91501d98d8a6003cafc085d5da9.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-554c4a1d6490485d6b295c26a307af30.js", "/adhan-home-app/staging/_expo/static/js/web/premium-214573b6d9e198a82449a28ef2a8a3e5.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-9760bc27c8686d3e2cf1b6a9056ede22.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-a4eb9b30c61ab994a4ac1b4633204f6d.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-cc99b2a8830e211c221c3329cc96065b.js", "/adhan-home-app/staging/_expo/static/js/web/protection-2d66ba4752fef754b5c56c4d4c3770f7.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-04ce5390a34080ed53ad21789cf99575.js", "/adhan-home-app/staging/_expo/static/js/web/qada-9829af41737e6c13bb395d796835d54d.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-3bdb2c7efcfc6986877443ca1acd946a.js", "/adhan-home-app/staging/_expo/static/js/web/questions-89d0a988fc9abe91a7058e793373090b.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-bfd5e8861c00da1d8c9a914ac9a51654.js", "/adhan-home-app/staging/_expo/static/js/web/quran-d4abd810ec30e7a0daba0573f913b75c.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-f006db77b47e5482ea8dba1396082dea.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-05abaf8952d97189d663fe35686b673a.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-da49afaf5413b7d0fc6517750cafa99b.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-67dfdbd9bd09fdbdb0c0b8413f7ddea2.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-7a82affde88e4be3044ff2008c43e8c6.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-58a5afa5236f9ed9bc848e2fdb461c37.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-c96e033761956bafb7a1acdb9e7f311c.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-2f766d237c70bfc3ea0d0ee9730df402.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-77ca038cc169fce66c9d43e2a5494bb8.js", "/adhan-home-app/staging/_expo/static/js/web/record-966bc4bc95186a737994a8eda7303bb8.js", "/adhan-home-app/staging/_expo/static/js/web/relief-02412431574b6f1a9247b116bda4b33e.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-10dd8a486413a2a1c9a44d3f88702713.js", "/adhan-home-app/staging/_expo/static/js/web/review-45cca0da7c7c20bac4491121aab3c7ac.js", "/adhan-home-app/staging/_expo/static/js/web/salah-30a76dbe16e6db4885e6f0dbf887d6c4.js", "/adhan-home-app/staging/_expo/static/js/web/saved-e5382ff4c7a76b2ce36d7b4de5633a7a.js", "/adhan-home-app/staging/_expo/static/js/web/search-e3b4b1adf3fb9b24cc244ae932b1aa07.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-6461ef92cf166b287141d27db1598448.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-6a95d2d0d0f9184a968350d33d9b91a1.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-1d256128b7b760f4ba917ceb586bdebb.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-b1638905712e21b9d467e8ed56cb6b09.js", "/adhan-home-app/staging/_expo/static/js/web/settings-2303e7c8cd6c201cae70763d0c19656d.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-89f5aab0e5405f80e790051b07f95a77.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-d4896bac11186e03754ddf7b5bdeada1.js", "/adhan-home-app/staging/_expo/static/js/web/signs-9b9378fce1cb8d6cbc866b16826c03de.js", "/adhan-home-app/staging/_expo/static/js/web/sira-9f7761bf634dd07a1d960a891aae3b13.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-0f6b8febf1007d38e1f491186033e5f9.js", "/adhan-home-app/staging/_expo/static/js/web/sources-ef95e595584679864b5efc3a73f4cd7d.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-4ac5444ea42e1cef3dc3ff330ab6f205.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-f0c5759c0003aeae0918f5b5a88a1ddb.js", "/adhan-home-app/staging/_expo/static/js/web/spell-ebcf0699bdf7d4bf803d6ea97c1a154c.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-5a93866483c85ed108d80eeaa57cf086.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-131290c85bfb2135fbe38438a11ed92c.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-013784de0346295112394a2bd27df597.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-f748d80cbcacf569eebdf6c7fa05fd5d.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-a27e715457b0f9ae6b725534a8a88a97.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-14a8a8d0a344faa6f44683b42f2fbed9.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-e949988df5231241f810ca714172e599.js", "/adhan-home-app/staging/_expo/static/js/web/ten-27b27ef5b25fae42530c8670d2efc325.js", "/adhan-home-app/staging/_expo/static/js/web/terms-0316dcc1846b392bbe96b87e4c56ca2f.js", "/adhan-home-app/staging/_expo/static/js/web/today-ecd6967cd73c77e7db62ff35b407fd06.js", "/adhan-home-app/staging/_expo/static/js/web/tour-0c9cd95dd98ba6208af005cdbb0fc1f7.js", "/adhan-home-app/staging/_expo/static/js/web/travel-f1763e24ae9e373e97862e0eff1f6e61.js", "/adhan-home-app/staging/_expo/static/js/web/trip-9aa92805c7448edf528eb2550f32f5a5.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-c25491e16201214e92e05509a6d530fd.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-9d294f69d6e92ce473bf1c98091b5a42.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-5eed3c6a32e6de0c3efd74bcf1137d65.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-ca91427497204b9aafb36270a3dfde27.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-806215d2f57285be1342ad6e9b124549.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-2145d508ff4efb1c281dcb4da67e6a5b.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-3ef57c3a92e80798381380e88eb899ed.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-dc1209ba755a02cab1be9093907ed7d4.js", "/adhan-home-app/staging/_expo/static/js/web/visa-68fdcbc4b0e0eda99440d8f75160a0b4.js", "/adhan-home-app/staging/_expo/static/js/web/voice-d1e852833de73b50347034c80fdc07d2.js", "/adhan-home-app/staging/_expo/static/js/web/wake-2e7bbcfa62907a135641c82e2643a8fb.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-9d5ec355e326a3e6ba75728cab56f1ba.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-2a2f5cf8a9f988163868baefb4f00e49.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-e778176393fb7125a92e5a198936e7e8.js", "/adhan-home-app/staging/_expo/static/js/web/women-dda69ab9fd666af7f5b6d287632b1fda.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-25f15774a534520ad50cb54d49a6b237.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-284c4c5a70bcdc51920fe3d286c19641.js"];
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
