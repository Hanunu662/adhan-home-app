// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v177-v178-rc2';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-fc42ed266f6bcae3aa721ac76ac19a63.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-e373e33787e2ecf152aca464ecedb485.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-e783a152194606dab55a5dbb146e78d7.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-e793ebf88efab076ada39bd352ac208c.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-8ca77199518e43912b994e09de43909a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-436d7086bfec38bfddcf1364bf6dbbbd.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-441559bf9e5eea49973e786f9d507b5a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-50d68b5587aca2dd3ade4c570f79e0ae.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-5edbfa15abe5fe3e7a5b659853b17e11.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-9bba79a7646d5470a97fdd47c6c6400e.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ab5405159e90654c8eefece1374dd609.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-d7e1a31a1b77854e6a39b645594ed40b.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-da2106e12bfbb0c35e179c91fae4890e.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-db1cc758ef3f1b6ce8cb99eb5f450196.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-e1071b904de2804284a1f7ace349c0ae.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-fd329e20ac692d77802d18f04fac7527.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-b23b930bf4969b489a39575b2ae4e011.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-1366543be2d795db6cc4647c4bcaf3c1.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-547d413d0677a4dcd5c2bce90735aa57.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-5dc93ab7db09d64ac4dbb54030c37065.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-e1eb40d7887751012161fde7dbc376ea.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-bfe637fd3e9644249befcbd20b073ee0.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-e9142a21fedb4f937977dd6fe672baaf.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-23f81b6dea247d855e4d8de47aee1a8d.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-14adb1e208d1b1b1b7bac94432b731ed.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-397ed9794961022f70c0d32568e9b658.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-dc171f6233a13c63d92247090e3fd7ef.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-e27b8008586bbad65a41b582cf57e26a.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-e684493591c9417d1fbe837a5c770d4e.js", "/adhan-home-app/staging/_expo/static/js/web/__common-9fce68ba546f676509e0a560d127e2b0.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-2fe0986d9d942412ac9d33dd470c33b8.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-8cbbadb66ab07116d2fa027e1efed604.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-d9be726ebc47d234492d9fb937c4a469.js", "/adhan-home-app/staging/_expo/static/js/web/account-9071891ebe53fc91bad94f8dfb4f7a63.js", "/adhan-home-app/staging/_expo/static/js/web/adab-3d80aeade0b979b213c1a5325b79dc34.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-c3a0890265ee35b31931ba432c66be38.js", "/adhan-home-app/staging/_expo/static/js/web/admin-0e2425990cef85f96423c77aa62b8f8a.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-7bc4c19bd221c2a7f959353d13503b6e.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-a3d42ca3ed2231760f84e234e1ca2f88.js", "/adhan-home-app/staging/_expo/static/js/web/ask-da1518519a048853b6c3d9992b7a743f.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-9a7cd06e33dc4427e3bcc554da28dd1a.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-f7ecd8ca4d93174a05190f1c69055e03.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-d814e401293c58f4d388ba372428b376.js", "/adhan-home-app/staging/_expo/static/js/web/book-40ba018434e9c5d2dd492c8f307638be.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-fd2eee83dd89954bb07084ba4b10883b.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-ad2735a9e30da583c334ecad3f97469e.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-e072d07648cff0d9111271a989ff088a.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-0f3848ded29675789d2792a27527f0df.js", "/adhan-home-app/staging/_expo/static/js/web/chat-5ab4b4fc7394f22f25b8d930d84e7e8a.js", "/adhan-home-app/staging/_expo/static/js/web/check-5493060017200d25a72d9955ccf0ad16.js", "/adhan-home-app/staging/_expo/static/js/web/claim-b998c7b216930ad090eda6e2b93c7deb.js", "/adhan-home-app/staging/_expo/static/js/web/collections-eeb98ce82b2f4a954c1a754306e59bfc.js", "/adhan-home-app/staging/_expo/static/js/web/companions-ebe1c99e6e69298dd54da424ae9b18a9.js", "/adhan-home-app/staging/_expo/static/js/web/consent-fa45cd30031ee54146e36714838abedf.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-762d078b473ac4af855b52cf49be5f94.js", "/adhan-home-app/staging/_expo/static/js/web/costs-31b3c514b8919648f2175338467cd7f1.js", "/adhan-home-app/staging/_expo/static/js/web/counter-8e8bfd233ae859a6d2fecb6cbf86ca52.js", "/adhan-home-app/staging/_expo/static/js/web/dates-686188acd235f882ecaa04ffb1798fa5.js", "/adhan-home-app/staging/_expo/static/js/web/detective-563a017fb74570459de953d662fd6099.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-c9bd7f9c9d2422e549d9ee4e29575999.js", "/adhan-home-app/staging/_expo/static/js/web/discover-e2f028466bd87092e6135066aef5a40f.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-8853516d7a1d63c9880f3d6380e3591b.js", "/adhan-home-app/staging/_expo/static/js/web/duas-95eaf50f6d1f6fc9d90e09b8c67af038.js", "/adhan-home-app/staging/_expo/static/js/web/edit-7889181c10154e2f34341e628d8c48ad.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-86633674c86c5f622f072232cfba1517.js", "/adhan-home-app/staging/_expo/static/js/web/entry-1bdafdcdd5863d71c7f8b3b4ca8fe050.js", "/adhan-home-app/staging/_expo/static/js/web/events-87c73d22ae19c500dd76af1a2b84a335.js", "/adhan-home-app/staging/_expo/static/js/web/explore-417be8eeb8df28f59d139520a004e52a.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-22dd0e073b4186e311606ec7088fe941.js", "/adhan-home-app/staging/_expo/static/js/web/features-52a3aa76f7d3952837b7154b2c46b3b4.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-fa1c5910e1699b416be4163af661b0c6.js", "/adhan-home-app/staging/_expo/static/js/web/flights-b401be1602bed1cfb8eb9a4a347bfdd0.js", "/adhan-home-app/staging/_expo/static/js/web/focus-8646dc8900e18c446c57e5c24d41fda6.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-8748bf5dbf54a109eb8e96462dda7ef9.js", "/adhan-home-app/staging/_expo/static/js/web/food-a230c36c825a31881b0cc56ae47f495d.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-702431b70952af0e5b155e1f744911f7.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-3f6b1aa5db0a7410ae9dc3429212f8fd.js", "/adhan-home-app/staging/_expo/static/js/web/french-f86d8a3d19d35f524d0faf9873696f6f.js", "/adhan-home-app/staging/_expo/static/js/web/garden-289715cc8e94675b35b7fe93b80eca5c.js", "/adhan-home-app/staging/_expo/static/js/web/german-e437a4e5a45c91018eda57337a04d780.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-bd50c6b1eabe4947b9867dd57f56d88d.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-d12ed5f7bf86d3a8848458b3a7d31de8.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-3ca2308db30093dfd2cff4af99e6bfd0.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-5f293c2058e40e791b0677093582c3d1.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-e1ab5a4e9e952799508b57de8275ece9.js", "/adhan-home-app/staging/_expo/static/js/web/halal-2e120726ffe3ebebbb98d0894a109cc7.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-f90c1c6f852eaca3df7ddc6f024a8003.js", "/adhan-home-app/staging/_expo/static/js/web/heart-fee3a88b6ae251e1ae603af7972d7dde.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-ead755a51e5110d6a7e6ff3e813d22a9.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-53395ab4291ae7a6819d61a67e12cd0d.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-0f8acd2a77e9dc312e501132b58604ed.js", "/adhan-home-app/staging/_expo/static/js/web/history-61ab5357e07468745406411892c9494f.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-c3010737166b24c04c27ba929eb75b9f.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-39385d01805ab372d44be7abe8194e5e.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-918b6b5d18e88bfb4cf919d1e9b6f39c.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-125f67496601b8622d20616597336190.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-91017325aeefd5eae9b42b837391c8a3.js", "/adhan-home-app/staging/_expo/static/js/web/index-0c68324bbee557a3eff92c67aefe8205.js", "/adhan-home-app/staging/_expo/static/js/web/index-0dee3eebc3d88197b8983c41912524e2.js", "/adhan-home-app/staging/_expo/static/js/web/index-2dab6664fafc486faa717248514d32c1.js", "/adhan-home-app/staging/_expo/static/js/web/index-37c0c95701d093e64e6aceed5c1f53d3.js", "/adhan-home-app/staging/_expo/static/js/web/index-4a3a28d9c24d3a5b1d7fa526ae570b2c.js", "/adhan-home-app/staging/_expo/static/js/web/index-4e661e0ad58014fc80d9488ba26bda8a.js", "/adhan-home-app/staging/_expo/static/js/web/index-62c1ca6062b6b3480ef4f62a03bfdfd4.js", "/adhan-home-app/staging/_expo/static/js/web/index-65340a93a61b25068b9d708573943447.js", "/adhan-home-app/staging/_expo/static/js/web/index-71d0635cf057d395f9a0698df3a7d4b1.js", "/adhan-home-app/staging/_expo/static/js/web/index-7dd44bcddf711248871c33962b4796e4.js", "/adhan-home-app/staging/_expo/static/js/web/index-859fe063331282b7e8ef4babde9e3b64.js", "/adhan-home-app/staging/_expo/static/js/web/index-8780bd4ddb3468e03ada9cdef79b6ec7.js", "/adhan-home-app/staging/_expo/static/js/web/index-9b007f3d823af85afb20d26cbb231106.js", "/adhan-home-app/staging/_expo/static/js/web/index-ab6fb026c1cec252ae9e385462587d72.js", "/adhan-home-app/staging/_expo/static/js/web/index-b7853aa14c9d2b4ba9e6a4784a8ec3e2.js", "/adhan-home-app/staging/_expo/static/js/web/index-b81908ee9a17a49c7db79c4c2d06ebbe.js", "/adhan-home-app/staging/_expo/static/js/web/index-c2f003b161700eff682fbbd0900afe42.js", "/adhan-home-app/staging/_expo/static/js/web/index-d7f6a478a2f68f6ade8165214fc38622.js", "/adhan-home-app/staging/_expo/static/js/web/index-eb2a87dee63921aafab178e5115ac01d.js", "/adhan-home-app/staging/_expo/static/js/web/index-f0d705f635b3fd69f7f83b0d5ca6506c.js", "/adhan-home-app/staging/_expo/static/js/web/index-f8dec923a690c573e059e6276f4700a2.js", "/adhan-home-app/staging/_expo/static/js/web/index-ff70435f4dedd89724a9d335e659dc43.js", "/adhan-home-app/staging/_expo/static/js/web/index-ff7fdba299b4aec3e6d1cf6eb55fb6b2.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-c84efb38e26823fb75913dc6f59df1ca.js", "/adhan-home-app/staging/_expo/static/js/web/ink-a601500ee911591db333aa362d84fb40.js", "/adhan-home-app/staging/_expo/static/js/web/install-330c033a657170e2c1d5b4c693266efd.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-19d66050da790e93363f68ec8237a14b.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-9b09370d361c697061eb05ad7a47797e.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-f9965a7a13c85c8cb1f0395f96ba68a7.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-40536247a5b0e0819cf833444c728f4c.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-51cdcf28b8ea770b5396daf036ce16fe.js", "/adhan-home-app/staging/_expo/static/js/web/journey-04d89312578dde9a0042423906ab7261.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-47a1bfd5e5d5ae0d78d5b6166ab840eb.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-133184539bc732c47b804c81f7763474.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-2a552fdb4e7e3ca2251a9f243c638501.js", "/adhan-home-app/staging/_expo/static/js/web/kids-b3b573c650fa992e697a3f8f2478c229.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-644bc4ac4f5e8cd1fda2a148fb936e7e.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-f14f209dc428d221b92654cddb099551.js", "/adhan-home-app/staging/_expo/static/js/web/korean-5a01521f4ecdf3111b09257c06caa17f.js", "/adhan-home-app/staging/_expo/static/js/web/learn-ce09d3a2859be62c79a7600517bb8d0c.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-5df1f55a9dac19e6e351ccb779742e70.js", "/adhan-home-app/staging/_expo/static/js/web/library-19673baf73e2422b3982c42d2c0c3c38.js", "/adhan-home-app/staging/_expo/static/js/web/live-803b148c066e5a758be77760a773ea93.js", "/adhan-home-app/staging/_expo/static/js/web/location-7a39f7d053393ed8956d37bd5c12b530.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-99d4ed4d43b7c1131e618b5c49899bc7.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-2215966fd5ae7043e24dc31c9e445bbf.js", "/adhan-home-app/staging/_expo/static/js/web/me-46f1c181579d55924110606e45cd62d5.js", "/adhan-home-app/staging/_expo/static/js/web/method-6693d09d36e405ee17ac007da655b644.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-c0f44fa818435e0f95e8f8d85ce97998.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-7ff4cbf80f5e9d58b3cbed08a4d9bb9d.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-0c453226743248e3ee23046d66cd2902.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-867b8abaff6ffd10a17dbeb39f2b0e58.js", "/adhan-home-app/staging/_expo/static/js/web/names-5dffe166709efdbbd6a0a245bc573e18.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-3b5ea7d5cedce0f4fce0ff275b49743a.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-ca140a6bd7c062204f3742c97ea4facc.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-f8453daad4ea173fa5244cd5fce4aae5.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-61679a5666d4fa777d4d6102ebb886ad.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-eef1fcab162a356dc9aa47c2064e02ef.js", "/adhan-home-app/staging/_expo/static/js/web/packing-dd2c4c7e8c533a624257481c2aa5c3f0.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-139185abd6e6f62c28c2387872a50292.js", "/adhan-home-app/staging/_expo/static/js/web/persian-10d06303fd51babf9b60ebf81ea4c6cf.js", "/adhan-home-app/staging/_expo/static/js/web/placement-5bdf8d1d559dc3bdb8f98c9fafb14da7.js", "/adhan-home-app/staging/_expo/static/js/web/placement-b5631bbf39fff18a4ef1cac63b992d35.js", "/adhan-home-app/staging/_expo/static/js/web/places-47140b1a2a9f17403c47f77a53d907d9.js", "/adhan-home-app/staging/_expo/static/js/web/plan-1822708ca6668f7b661715d034cadb1e.js", "/adhan-home-app/staging/_expo/static/js/web/plan-db56b1dedf536c118a70ca0852c653c8.js", "/adhan-home-app/staging/_expo/static/js/web/plans-cbfa5a22273553acdb99ba0445a54caa.js", "/adhan-home-app/staging/_expo/static/js/web/player-1aa25f25bd639daf1d03ac1220546879.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-e4c14cbe805b52ba7eed3d8e7396193b.js", "/adhan-home-app/staging/_expo/static/js/web/practice-b31595115da84c79ddb99db75db21b1b.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-5b455e513c2b5c130071f3dd608121b7.js", "/adhan-home-app/staging/_expo/static/js/web/premium-6b91b0a3375da503ecb72ef8a827f604.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-9760bc27c8686d3e2cf1b6a9056ede22.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-57272468b71f5be54f6818660ebb2e49.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-aa36499d55507c217bbf5e6d3e978993.js", "/adhan-home-app/staging/_expo/static/js/web/protection-1caceb8e78030d47616fdee2429ecede.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-1c9238ee1d7c3eaf136ec95c418449c2.js", "/adhan-home-app/staging/_expo/static/js/web/qada-9829af41737e6c13bb395d796835d54d.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-c10ca147eabec48dd8aeef7d5d6c3c08.js", "/adhan-home-app/staging/_expo/static/js/web/questions-0f7d82b24cd001d2e78759bacdcb98fe.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-8db1be9d2a932c54b2799f52c172a005.js", "/adhan-home-app/staging/_expo/static/js/web/quran-8784cd6cc554d9f74521183403bbc47c.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-9ef2bf75b32fa394811288065b092896.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-6872dff2e59561ae606683180bf6f673.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-88865d14a9bed91cebcc97f1cf89374e.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-bdf0d3bda68e3912fba238a0fe355b52.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-4ea640e02bbce5e4de0afad9e9770eda.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-c4e687e6810020b109db892d2294cbc4.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-6fbb8d580d05876de211d71c1022e7e5.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-2e8b0b149a71daa03708c7a1f5c1adb1.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-418ef4e11b38ac9c245e59cc9cd5d1ae.js", "/adhan-home-app/staging/_expo/static/js/web/record-16e32696307f4aee3fd16fe3ab6a3563.js", "/adhan-home-app/staging/_expo/static/js/web/relief-f03fc40da08c1f8bbab1a1dc260eaa81.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-63e89f56c67a0273ea7cc68c1cb8ca05.js", "/adhan-home-app/staging/_expo/static/js/web/review-1466125f3a946b509e9cdcb9978a986d.js", "/adhan-home-app/staging/_expo/static/js/web/salah-fa82f42c8fd0ab14868748fb8fcef459.js", "/adhan-home-app/staging/_expo/static/js/web/saved-ac8233282c89c740ffe403c624b2261b.js", "/adhan-home-app/staging/_expo/static/js/web/search-b4b25cc06f937df46e9a754290f47171.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-3dcecda37216b8ef584688b7d9490ed8.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-33b035fccb5c19b3e2843fbef131a027.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-2571529d975e050bbdf75e6281bf16f8.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-219acc18a939b854214e4ddd88842ada.js", "/adhan-home-app/staging/_expo/static/js/web/settings-d34ff6f1eda3ffc42ed0d28485d19165.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-72478e82f68845dd2a079ce906863653.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-3299c33cb1176b4bc08c8536a1a1efe6.js", "/adhan-home-app/staging/_expo/static/js/web/signs-3a0715f51d6662f80ee177f1b3372be7.js", "/adhan-home-app/staging/_expo/static/js/web/sira-a408ab6eabbde15e22a8c40b22911bf7.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-c36560aa2363c7356517b1c674758d7c.js", "/adhan-home-app/staging/_expo/static/js/web/sources-a14b93f89f8baca86242885097a3767b.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-4f5cc011a913264e1808e4d2d4e88c23.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-317cbe7535629d7c1377b38b66ae1035.js", "/adhan-home-app/staging/_expo/static/js/web/spell-8d0611219f352eb39c8fdc74e4e62c7f.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-5f90c02bb31e2504898f69177566790d.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-a8392a1c9b0771494fb4fb7500fce044.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-62dbe1fbe11b09aa53145c5c771cb7e0.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-10f6ed253dda70328d598d05015380e8.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-149372f689b4321acd732b5a8595fbfa.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-dbffb00a66abbfdb784ef73200e3902e.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-c31d72ee7ca79295d24f07bbeacf7620.js", "/adhan-home-app/staging/_expo/static/js/web/ten-604ee9291684f1a98e49aed950970115.js", "/adhan-home-app/staging/_expo/static/js/web/terms-0316dcc1846b392bbe96b87e4c56ca2f.js", "/adhan-home-app/staging/_expo/static/js/web/today-ecd6967cd73c77e7db62ff35b407fd06.js", "/adhan-home-app/staging/_expo/static/js/web/tour-eff9f7f35d8d9c902cbef7db05a8d65d.js", "/adhan-home-app/staging/_expo/static/js/web/travel-ede592a242927f8a1e95ba1f407e2ab5.js", "/adhan-home-app/staging/_expo/static/js/web/trip-0773032e9ac047551bdca12a9065eaa8.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-345612fec06042f16b1c25bc6c1c8142.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-094995197cfc5c41c4999edc60b94b8f.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-3e9a2fd265a46986d19a14529ab3f897.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-3cf5cce9b97321c5404c14cf40318ef7.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-25e31c87cb8b7919b36f011a3e58e002.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-6371f746823de9bbd81cf0c00b6b3008.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-6586469eea0c059f2643eb265145c8a2.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-37bc1a20d20cbdf1ecd3266afccf37e3.js", "/adhan-home-app/staging/_expo/static/js/web/visa-39a8a6f8495b8c2d4f4357abaec54844.js", "/adhan-home-app/staging/_expo/static/js/web/voice-1b9dce58e9202cc54d013f1fd0413987.js", "/adhan-home-app/staging/_expo/static/js/web/wake-215e78754e8cbadac64abecbce136f2e.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-3cdff155e00c917825a80bf737e4c72d.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-9a51a0f8e8592242e925001936c3dcb0.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-89e828c86da0599ff436d7160374610a.js", "/adhan-home-app/staging/_expo/static/js/web/women-8ff577d130605384eb478fe5a40f75f5.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-284c4c5a70bcdc51920fe3d286c19641.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-e9a15709810d8961b2972436e1c50a92.js"];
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
