// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v176-rc8';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-fc42ed266f6bcae3aa721ac76ac19a63.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-61580110319a782a3c67e7b74ff93515.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-179421daa0eef1d125e8e4792a8c51a7.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-f2e7847bbd5f054efcecc71725ae1d4e.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-50698c43c727d5a370ad95e3449f24ae.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-17491a42d8bbb714edbfa452db42dc24.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-3a44cafa5dc2c41c4354d3cab6bc91ce.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-3a9c28f47285047de901f6d02428778c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-483482b2d159d0b0129590997079e873.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-619c79b1ad5bd9a6a505838e80071694.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-6b8f838f9de04b9dbb8a6570f9a5954c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-7cb54bf722ba421fcdcd682ebb32bec1.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a7ba53333517e8d00ac402830425747f.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-aabc2235f88d0912e2b19b27db623dc8.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b3b1b6af326fbae3cb21ac6eea8b083b.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ff615245d674dd80d32963033bc17807.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-504eb227ace45f69ac04df8003ea941f.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-5090673922c3c357a6629ddfac3d86c6.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-10dd0f89c30d489360cfd35a3f989ff5.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-a238b1c23e1164037b165aec5d1b2b91.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-8bd3ac497942206d1e7cb743fcb826ee.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-28b551c5465fcc1fe3f510c8f39d10ce.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-bc8fa8e6db0172ae711f3cf43b00fd98.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-7ffa18e965e3c76add685ae84fa97e42.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-21cd66ca10cad7b96ead8b7c23b0c6e2.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-27c2feb47b33e3ea3237d03c1cd70f2a.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-6b24a0273a65f6247e5f1fd565766966.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-7e948c036de1fb58cd76234db7b969fe.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-dc7aa316f2eb66225462d4e0db14e5b4.js", "/adhan-home-app/staging/_expo/static/js/web/__common-a560cd5d21a6d99b6ec3c1c7965020af.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-8cbbadb66ab07116d2fa027e1efed604.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-ac588822cd3c1c810e8e32f21e531fbf.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-84efa0626b2153cc66cc86c8c5e02294.js", "/adhan-home-app/staging/_expo/static/js/web/account-12101848e896b9ce30732aa22541f2d9.js", "/adhan-home-app/staging/_expo/static/js/web/adab-9ef40a82fb775f3860dae3cccd3f40d1.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-fbc95e532f686eb3f244e880e01f26ab.js", "/adhan-home-app/staging/_expo/static/js/web/admin-096f5f3812cfc504709aefc6d6bc758d.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-148a48ac760363634b0f8cfe07d2a777.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-a3d42ca3ed2231760f84e234e1ca2f88.js", "/adhan-home-app/staging/_expo/static/js/web/ask-5ff6d1ff1d43e602a42031123b0ebfd9.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-d33a8a9c33e159221d3c59ed704f9fa0.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-1a4267ac972e3067a8cd14edb76f1553.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-6289afe1b876a1525b3a9cdb2d062560.js", "/adhan-home-app/staging/_expo/static/js/web/book-40ba018434e9c5d2dd492c8f307638be.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-748aa3537621860b9aff1a7a25cfe18c.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-4420e48ad1fd33c975d2dc91ff89a486.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-91b5765f123ebe69e682224901b000bd.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-9d7545e4767481a252b05e06dbee7983.js", "/adhan-home-app/staging/_expo/static/js/web/chat-11c5fa5f578c994d9259dffffa53fe0f.js", "/adhan-home-app/staging/_expo/static/js/web/check-35415d60d456a51117d166d25cdf824b.js", "/adhan-home-app/staging/_expo/static/js/web/claim-40a8c70302239a1d9ce8fdecb697ae4f.js", "/adhan-home-app/staging/_expo/static/js/web/collections-c0e1af5a17a21346a27641ba40f51ef3.js", "/adhan-home-app/staging/_expo/static/js/web/companions-989c052295fae3a9be0134f4b4829b4c.js", "/adhan-home-app/staging/_expo/static/js/web/consent-fa45cd30031ee54146e36714838abedf.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-3d2287d101a906c103530752ec89f9ab.js", "/adhan-home-app/staging/_expo/static/js/web/costs-84680fd698afbb62be9049ec75edc932.js", "/adhan-home-app/staging/_expo/static/js/web/counter-b4733dde6b122cd2a2641158bfe0afa9.js", "/adhan-home-app/staging/_expo/static/js/web/dates-686188acd235f882ecaa04ffb1798fa5.js", "/adhan-home-app/staging/_expo/static/js/web/detective-9885fa3d789dea4ab45ee3093fa4a68d.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-e634a2842fe37dd2860bd74ded1ffd3a.js", "/adhan-home-app/staging/_expo/static/js/web/discover-e2f028466bd87092e6135066aef5a40f.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-ee58a4ec465a1b217b8d8354cbbec571.js", "/adhan-home-app/staging/_expo/static/js/web/duas-a9a8bcba097870cae30c2049d5eaa6e8.js", "/adhan-home-app/staging/_expo/static/js/web/edit-4dac46d2140fdec8e782fe910246a184.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-86633674c86c5f622f072232cfba1517.js", "/adhan-home-app/staging/_expo/static/js/web/entry-3ee09d2a0119b1a0919be8f88a64cda4.js", "/adhan-home-app/staging/_expo/static/js/web/events-4b58035b67ecc3ba25406e2016e8e0e7.js", "/adhan-home-app/staging/_expo/static/js/web/explore-417be8eeb8df28f59d139520a004e52a.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-85b518a8c5cfaa2217e7a3f6cbb60e90.js", "/adhan-home-app/staging/_expo/static/js/web/features-52a3aa76f7d3952837b7154b2c46b3b4.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-fa1c5910e1699b416be4163af661b0c6.js", "/adhan-home-app/staging/_expo/static/js/web/flights-c417c7b6e57d7ac59fb10511e3442403.js", "/adhan-home-app/staging/_expo/static/js/web/focus-8998305c0465c90562894aa6cf81248f.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-8748bf5dbf54a109eb8e96462dda7ef9.js", "/adhan-home-app/staging/_expo/static/js/web/food-a228de59ebf74f58a6dbc41ea6d23402.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-bac2f7889ebc78baa3271cbac8a66d1e.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-73ec124a9d06dac4a6b0af3eec62a531.js", "/adhan-home-app/staging/_expo/static/js/web/french-3dd19fcd5cfadc04692c2c2ffb05f264.js", "/adhan-home-app/staging/_expo/static/js/web/garden-16b51b3d81610dddd04c84f81acefa79.js", "/adhan-home-app/staging/_expo/static/js/web/german-e0ee37396a44f6cfb63d25460a3acf21.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-c501ad5c8a3428caeac162693c172d90.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-312032bf09fb68fc31b2a76b1bd0e565.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-6f4450c1fbb67af453dc7c4fedbfa98d.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-19c460251aa6be25ecd9b9abe6f1f027.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-f94360998d9f0b25874cd989d8cc2560.js", "/adhan-home-app/staging/_expo/static/js/web/halal-2e120726ffe3ebebbb98d0894a109cc7.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-999788f77202f8d85646e750fc806423.js", "/adhan-home-app/staging/_expo/static/js/web/heart-f7ac8162eedc40747f85fb2ad1bef939.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-68bb9699da7919fe5bc8ca83ca0b739e.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-538632da139213560c46ac4a03b0a9ee.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-1e3b89db14a9eedd04d22a2a608866dd.js", "/adhan-home-app/staging/_expo/static/js/web/history-313b7bb73c57aa917267bc0855a3b01d.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-7df227207dc7cbfc79f107e956081926.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-cdc98fefe48d23f207dc88ef67732f61.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-d2a2c78e7747b66c3450afedc83b9d12.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-ce534926b7e81e3f789c3f214d29d29b.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-91017325aeefd5eae9b42b837391c8a3.js", "/adhan-home-app/staging/_expo/static/js/web/index-02f55db72a1c1ed8cdf8f5a17088550a.js", "/adhan-home-app/staging/_expo/static/js/web/index-072441a94b25abbfda089e06f5decfc5.js", "/adhan-home-app/staging/_expo/static/js/web/index-0c68324bbee557a3eff92c67aefe8205.js", "/adhan-home-app/staging/_expo/static/js/web/index-1144b521ffd7e0a70fd4a4921dca26d5.js", "/adhan-home-app/staging/_expo/static/js/web/index-1369a096c5053fd457e6443cf56b261a.js", "/adhan-home-app/staging/_expo/static/js/web/index-1a0ca88ba7341741d1ae2bb71dbce3b0.js", "/adhan-home-app/staging/_expo/static/js/web/index-2f770882c708f960d717acd002605b00.js", "/adhan-home-app/staging/_expo/static/js/web/index-4697c43f2298569bf14fe963d80acd0b.js", "/adhan-home-app/staging/_expo/static/js/web/index-564d884a19404be069e56772a3690b7b.js", "/adhan-home-app/staging/_expo/static/js/web/index-63e41f455c13df49c2f69f1861da598a.js", "/adhan-home-app/staging/_expo/static/js/web/index-77cee9a3bcc79e665bfed9d48d895f93.js", "/adhan-home-app/staging/_expo/static/js/web/index-7d439f5ac84fae5772d32635d61ca6b2.js", "/adhan-home-app/staging/_expo/static/js/web/index-7dd44bcddf711248871c33962b4796e4.js", "/adhan-home-app/staging/_expo/static/js/web/index-7e4cf1957c82c64f57c4adbfef53011d.js", "/adhan-home-app/staging/_expo/static/js/web/index-90f75a2703fe1fd27b8e3303bb362285.js", "/adhan-home-app/staging/_expo/static/js/web/index-96d6110b83a0cdb264daf5f60228099b.js", "/adhan-home-app/staging/_expo/static/js/web/index-a09623eefa95ac9d31c0c138ead983db.js", "/adhan-home-app/staging/_expo/static/js/web/index-b50f522093c3a23e2a73d4c2e989404b.js", "/adhan-home-app/staging/_expo/static/js/web/index-b7853aa14c9d2b4ba9e6a4784a8ec3e2.js", "/adhan-home-app/staging/_expo/static/js/web/index-bd29cfbebfc5b3766c89201ee82d8ff7.js", "/adhan-home-app/staging/_expo/static/js/web/index-c450319a407a4a30608ea8d16f479238.js", "/adhan-home-app/staging/_expo/static/js/web/index-dcec123ef28515c07b4b9d5080ccb7be.js", "/adhan-home-app/staging/_expo/static/js/web/index-ebaafbac383b2ac646b5b597927cb2ef.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-4cd6d8e3526e49cdf4f4dd596ac08a84.js", "/adhan-home-app/staging/_expo/static/js/web/ink-b682a4ccd68f9e952c1f41ad2a08f000.js", "/adhan-home-app/staging/_expo/static/js/web/install-2b0e2450cd4134456e064bf205289526.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-062b6d127b263708d0fbc914ef59f92c.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-79b53d856b8a250a1b9b29824900a8c8.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-90b6a4ac6e66b385b1083922312252df.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-eb7f0d35c3e2c6f2c5d4029df42d9d9a.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-eaccf68dc4c949fa2eef732665a8516f.js", "/adhan-home-app/staging/_expo/static/js/web/journey-24a19d8c1ddf66f5f2a3e97a76e15d6c.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-430bc76bc345b0d56d197a2eb3fa0009.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-7179c0b5359b734bc02f50526df9a131.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-c2cee9f88465f07f9f7bf759f4f57803.js", "/adhan-home-app/staging/_expo/static/js/web/kids-e730aa1ad5559dca1576980ef087a58c.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-8a18c5764cab14ea5b40696bcc838138.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-262a690ccebce9c12fbcd909d3c3bad3.js", "/adhan-home-app/staging/_expo/static/js/web/korean-61f574610813f4e17c8e5ab31dbece84.js", "/adhan-home-app/staging/_expo/static/js/web/learn-ce09d3a2859be62c79a7600517bb8d0c.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-d66996d5b6bbd5b3af5d1889da311ed5.js", "/adhan-home-app/staging/_expo/static/js/web/library-968e00c04afc418eae6be4261d2b04df.js", "/adhan-home-app/staging/_expo/static/js/web/live-d98f28b10ac0915c76f198ee6b1c9fc7.js", "/adhan-home-app/staging/_expo/static/js/web/location-7a39f7d053393ed8956d37bd5c12b530.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-d2148d673fa3ed55d23198b5d4ace8ef.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-4aa2b269ebb9093960afb818422c6cc2.js", "/adhan-home-app/staging/_expo/static/js/web/me-46f1c181579d55924110606e45cd62d5.js", "/adhan-home-app/staging/_expo/static/js/web/method-6693d09d36e405ee17ac007da655b644.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-b5c0458d261ddf8ff04d0c20ad0ccb43.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-c5968f473d2795d43ba14d6a4633194d.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-de18c9c1f47a2aba3f0b74aa6bd06098.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-2a5ee80003e082f45ea6658bccc441ce.js", "/adhan-home-app/staging/_expo/static/js/web/names-0e812e37bbf283a82c1e271470d488c2.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-4c15d71d424162db2666470008bb7cbe.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-cb7203304f577204b1707c56d8e9e606.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-acf89b0e1995734527efe41d3ffa20c4.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-434781fceb1aced37ac76baa4f2dcacb.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-eef1fcab162a356dc9aa47c2064e02ef.js", "/adhan-home-app/staging/_expo/static/js/web/packing-b7d288ef8eb286bfd9cd814daa693c6d.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-5c55dac6cf142c0912c102316798c11b.js", "/adhan-home-app/staging/_expo/static/js/web/persian-15430f7d6958d84346edc4217eaf2bb2.js", "/adhan-home-app/staging/_expo/static/js/web/placement-5e50a9e62a92d443d5584e3f231cc1a6.js", "/adhan-home-app/staging/_expo/static/js/web/placement-b5631bbf39fff18a4ef1cac63b992d35.js", "/adhan-home-app/staging/_expo/static/js/web/places-d8b7ddaf90bba09e98c72c71a5375fba.js", "/adhan-home-app/staging/_expo/static/js/web/plan-2eeede59b6cef5d6acb3e076c40bd5b6.js", "/adhan-home-app/staging/_expo/static/js/web/plan-e2a35d8f7941549d7472c921a8c6752c.js", "/adhan-home-app/staging/_expo/static/js/web/plans-62e14e68dd5da6edb990e5eb28c47553.js", "/adhan-home-app/staging/_expo/static/js/web/player-48f0cf5c5cf563f71e3bb63615c29073.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-3669808b68c85a6e2d4776473ed2c445.js", "/adhan-home-app/staging/_expo/static/js/web/practice-f77f21cae7766e8d601a8cb9147366ff.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-302b9893f9a6b295036232e806dc57f7.js", "/adhan-home-app/staging/_expo/static/js/web/premium-6b91b0a3375da503ecb72ef8a827f604.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-9760bc27c8686d3e2cf1b6a9056ede22.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-18d899949077a97b255a38a737bbc6d4.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-a8d8cc224b8a0288c248679b8b8e5fb3.js", "/adhan-home-app/staging/_expo/static/js/web/protection-da5aa577b2d4cd42a0749dbc343f10ad.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-b4514e48fb365d922a32ad35ed295855.js", "/adhan-home-app/staging/_expo/static/js/web/qada-9829af41737e6c13bb395d796835d54d.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-428dbb4189d4ed924f757fb4f0e62dbe.js", "/adhan-home-app/staging/_expo/static/js/web/questions-9352a1259213dced188e0c1c4ac4f1e6.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-569dc68a12b868853cb67e5615a048f1.js", "/adhan-home-app/staging/_expo/static/js/web/quran-8784cd6cc554d9f74521183403bbc47c.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-f0f8c77a5eb026a4d6714c143f330c57.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-6872dff2e59561ae606683180bf6f673.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-88865d14a9bed91cebcc97f1cf89374e.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-22d4995c0196a14bbd9f77a1d4c823ce.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-5e0e00dbb076583f9b59de7a741951f6.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-43eccb476d6532da80e899865f92429a.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-39edaa3189c0bf36e02e340bb6ed4f52.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-23c906e93900f985100178586bd26358.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-d1918009bd425e5ae3853d5cd5e16a79.js", "/adhan-home-app/staging/_expo/static/js/web/record-9e04eb1554bb93fd37323a386e5a05fa.js", "/adhan-home-app/staging/_expo/static/js/web/relief-1d34e00be5cf5dbcfaa964fdd97d20d4.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-510f0645ffd07f94b529872d43f5d1ea.js", "/adhan-home-app/staging/_expo/static/js/web/review-911503416718a2028dcb2ac9958aaf60.js", "/adhan-home-app/staging/_expo/static/js/web/salah-2e8256cdea0db9c39cec77340cd41111.js", "/adhan-home-app/staging/_expo/static/js/web/saved-db0963fc31791410675e63c696d9ec71.js", "/adhan-home-app/staging/_expo/static/js/web/search-436aaeb97d8e5976645826e79666febf.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-8d848d268b6ed9bd9288bb3abe722dbc.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-f6c6a497b24f5f6ba3c1e997bf84e468.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-0351d26ca60d66fab0d3bf89fd4b2302.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-3510515aa4ad33313b6d3d84d5ef2c77.js", "/adhan-home-app/staging/_expo/static/js/web/settings-3e3bfd79dc996ed8a630a4e1c70d9d29.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-ffec9111b3ee0f44ffcbd43d3d8e3afc.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-3299c33cb1176b4bc08c8536a1a1efe6.js", "/adhan-home-app/staging/_expo/static/js/web/signs-ebc44cdd6af76db77b3c73f0e5f4a552.js", "/adhan-home-app/staging/_expo/static/js/web/sira-c23164abbf585161abd2ec4fe15de9e3.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-c631bff6eb05adeeeeebe3df259d4d7a.js", "/adhan-home-app/staging/_expo/static/js/web/sources-d14b403edab5908e253fd4375a838145.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-c4647ba06ce3457fe09123f940fb1032.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-b54d77168b15df3eef0ca628c6df4bd6.js", "/adhan-home-app/staging/_expo/static/js/web/spell-ec02098f2a8e4075b5957ac55109b6fa.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-9c36d7ef0a02e27609c9202799963e35.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-926695c6dcdb86d5887c6c0d68059ae0.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-6f8727859efed04c5b08cb22ddf6a917.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-6f1682e732f40e42f136e035e1b1e1ad.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-270032e515439d49079653c393169603.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-8f6c3e61ae688b499362b44a1d1184d3.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-c31d72ee7ca79295d24f07bbeacf7620.js", "/adhan-home-app/staging/_expo/static/js/web/ten-3994d980a26c9cb9141be5d20f9e5ed0.js", "/adhan-home-app/staging/_expo/static/js/web/terms-0316dcc1846b392bbe96b87e4c56ca2f.js", "/adhan-home-app/staging/_expo/static/js/web/today-ecd6967cd73c77e7db62ff35b407fd06.js", "/adhan-home-app/staging/_expo/static/js/web/tour-149fb70c1fe542090243f1822b01064b.js", "/adhan-home-app/staging/_expo/static/js/web/travel-773b04209e7811b945d3cb5b9a6a0641.js", "/adhan-home-app/staging/_expo/static/js/web/trip-acb4cea19606a0e5f136aad0d76c8a43.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-c6157cd56a6129fb947f46d98a8ca8cf.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-d3deea88b8bc565cf2d367b123e06f1f.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-391edede85c130023690448193fb0e6e.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-422de0e7386fcfa19bbba361c9f3771c.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-c7116b608198fa8b20540709f3da07a0.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-07df0143d27ab09042742f214b14a70a.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-28b495386be51ae8589e79267387af3c.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-666fff9f6a1dc6dfd5520377e4096cad.js", "/adhan-home-app/staging/_expo/static/js/web/visa-248b7ffdda51e153972bc328e817a4e8.js", "/adhan-home-app/staging/_expo/static/js/web/voice-048ef5ee534838f23d9ae58961599131.js", "/adhan-home-app/staging/_expo/static/js/web/wake-2835b696b46d9c28f1a1559d383c3274.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-b699c8abf660b1136094adb2bfabdfa1.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-48b231624c3781a59a9f201c67cc59dc.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-d16a962fcfd35c277fcdb735ba5c8492.js", "/adhan-home-app/staging/_expo/static/js/web/women-581a47cea91c1b77c36054df66dbd40c.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-284c4c5a70bcdc51920fe3d286c19641.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-56da49229897590108a44f98c9f44571.js"];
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
