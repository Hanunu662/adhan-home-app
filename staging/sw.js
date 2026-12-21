// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v184-184-rc1';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-73f3a1e310f6047642e6702b90441573.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-bc539cbd9a8f2ac50f0cfc407e36d1f5.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-148c1f9c2bb8c809abe7029bfdb3a1e2.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-da99647812504fe91f4953956409b6c3.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-5c5822ba74d64e57a56bd3cdeda632ce.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-160a47a608f7c9e0d280130a0cc99841.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2b4960fc715b4524836d628717fe68ad.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2dc7665b3c1efe64c43f66cf0f72b29f.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2e145561921ee9045c7a00b599e9540c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-3a2270362a4f93cc04042e8256b22fdb.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-718dc7c97dd83513a5a6f69504b0a723.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-7328d8e6f56e030546a768cba4150b38.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-8e300dd89662ea8007a8d87e2a3d3444.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b0d17aabb6001c47384149df0c9d9106.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-bffdbc46d062f32efae70ac7741dcc63.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-e963384870a7ee6fe96aecaf6f1d09f9.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-f67bc9eeb923b4b7aebed522dcce0770.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-f926d6ab1e4e2614b336baee06b6dbcb.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-0465544f924f3c1c61f931b6e1835908.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-e9eb9b387bdea1f8fba3fbc60e1fdc20.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-6c775ad3a46f3e47e6dc63a2151070d3.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-9e8ff08ec4efe67145d5907e01723a1b.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-84d2045a8c3882602959cee974af17f9.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-0b603c8a4a114bea26f70d631e90a5d9.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-31ceec5d11275ec2e51e3b64033f3ba2.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-e0465ef47acdac76d512d6db876fc52c.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-124b88109148f3651db11dc66d1f4037.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-1ffbf1b08b73601e042ebfdb3d41abce.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-401dbda5efbc13bd0c96bdd2b0d0d981.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-76fa4de3af49745af86af9a7303faf31.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-de3ad6f3388a0bf07584d510601728db.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-ed8df5d3c9e4dc739e0b41320c0752eb.js", "/adhan-home-app/staging/_expo/static/js/web/__common-abbb49c573a817cd7b94808fe1778486.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-6ada347d3d10af492a4616709b25edab.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-95c90f60ad0526ce99f781abfe3b3b02.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-0743eda3845579cd63b732986b51d27a.js", "/adhan-home-app/staging/_expo/static/js/web/account-cba855de01bd5b07fca907df8542e8a8.js", "/adhan-home-app/staging/_expo/static/js/web/adab-48c52f32878f4dd84d6fd2e12477142c.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-now-58ced01c9f167205359eb4c175eb491d.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-20cc18736e3171c47f00689dfe2e958d.js", "/adhan-home-app/staging/_expo/static/js/web/admin-9bd16b31dccb99222bfbb47175910d2b.js", "/adhan-home-app/staging/_expo/static/js/web/app-lock-358de6cebc66fab0f89f93e855bdd3b0.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-e354389b590c0b049150a2b7bcf4679b.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-de7d5dd24d205eec8c4d37252ae8c612.js", "/adhan-home-app/staging/_expo/static/js/web/ask-62c006378cdc9021f636ae935b07ef0d.js", "/adhan-home-app/staging/_expo/static/js/web/audiobook-0ac70e670e5b329d188fb59525c56928.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-9677c6951d3170d53904ff1f1c283f4d.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-70da5a591ec939f7d45937eb24684595.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-d9aed1a9dfdc946a59b3b3e26b971b9d.js", "/adhan-home-app/staging/_expo/static/js/web/book-26aa0757347d3c5b6871847343eeae74.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-85b99f30c03a49e8c4d7b569eccd41ed.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-5f732627a919eae6151c15a7e46f049b.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-49485144f39aebce9b8da75723e74a78.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-887bead55c651b88b0848d3ffbe08d47.js", "/adhan-home-app/staging/_expo/static/js/web/cards-26249903dccfaab8db357e383fda9805.js", "/adhan-home-app/staging/_expo/static/js/web/chat-7f126ea6bc02558e257f68da87297912.js", "/adhan-home-app/staging/_expo/static/js/web/chat-851c8d7ed7a6cff91f287d81188d9c93.js", "/adhan-home-app/staging/_expo/static/js/web/check-b37284ad79371f20797a444f0ed97536.js", "/adhan-home-app/staging/_expo/static/js/web/claim-2c5808a033c66b49c5842c811d110150.js", "/adhan-home-app/staging/_expo/static/js/web/collections-2970b4bc757799dc3a0bfd3b13bc95aa.js", "/adhan-home-app/staging/_expo/static/js/web/companions-f873677ca6b1ed34eee9a8c1386da035.js", "/adhan-home-app/staging/_expo/static/js/web/consent-279b185818ccd65f4b6171789f2a9dd9.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-4b81a968df0a1d7872b93d6050e4d743.js", "/adhan-home-app/staging/_expo/static/js/web/costs-33f5798cb4c713413884993bb999279e.js", "/adhan-home-app/staging/_expo/static/js/web/counter-2204b760f2b01c14fa20ca975d5b050b.js", "/adhan-home-app/staging/_expo/static/js/web/dates-a88033e01a1812d1cdd987c5a8f38bf0.js", "/adhan-home-app/staging/_expo/static/js/web/detective-3e2d87ca9e7f2c3e5e8093fb7c6a9712.js", "/adhan-home-app/staging/_expo/static/js/web/device-tests-7b4732bbbb6358e48ac376837a93a744.js", "/adhan-home-app/staging/_expo/static/js/web/dialect-0d8cd79c667ddb8c9e856f1a1780aa2b.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-502a02934bc89d209485cdefc4e4a803.js", "/adhan-home-app/staging/_expo/static/js/web/discover-097b3220ecc33e762f93814b4ca9395c.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-8169ca6d0cb5c449db749e669720eecc.js", "/adhan-home-app/staging/_expo/static/js/web/duas-593f063d3cc6b3419d73ffbfc8ad2ae3.js", "/adhan-home-app/staging/_expo/static/js/web/edit-b6d2c18b732a0032b9a446cbc7811e29.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-5f35862aa0cd7fed6ecad6aefbfbeab0.js", "/adhan-home-app/staging/_expo/static/js/web/entry-f5d85052e649ecae9379d7bc1ff90f7e.js", "/adhan-home-app/staging/_expo/static/js/web/events-a1d206f695012d5cef09ed40814fc94c.js", "/adhan-home-app/staging/_expo/static/js/web/explore-3491a5d1c67e6080deaa4bb6a12009f6.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-67648bd4ead6c9977a1067cc1c39227a.js", "/adhan-home-app/staging/_expo/static/js/web/features-a8e36cd617500ad4ae1d6c07d667ce97.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-6f5277f2d1b05bb8ff521bd7f39b4b48.js", "/adhan-home-app/staging/_expo/static/js/web/flights-e5b07582f9644c82dc9a2e21f22a381b.js", "/adhan-home-app/staging/_expo/static/js/web/focus-1cdc9331540a44c4b9422df1acfd4a0a.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-8fb59dc9ca6fa50931f9a55bc3180f4f.js", "/adhan-home-app/staging/_expo/static/js/web/food-197dc5b48100a2bbfa237fe2f9c0cc56.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-55107c8f9d905f3cf5cc7c16c1e52c94.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-526cc5b6f0f39420bb04f863f5e5726e.js", "/adhan-home-app/staging/_expo/static/js/web/french-0db0fdf3b01092483fad0a414a072ffe.js", "/adhan-home-app/staging/_expo/static/js/web/garden-9f697c66a25b08560d4f0dd26f26f6f6.js", "/adhan-home-app/staging/_expo/static/js/web/german-5ff78144da917cc06f7879a5802bb4bf.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-63ae1a5e614221c6836933fd0dd4f3d2.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-ad8d9d2293545a069ef6f7267b3925da.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-lists-af205037a8faaf4df42b194319527cfa.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-f6ff08b94dc7a19540e4e87862a91526.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-31eb9ce48113576d31a0fe0c6bc87764.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-b423e3205575d8234292679ddc0cafca.js", "/adhan-home-app/staging/_expo/static/js/web/halal-48ce457a6c631ea3c379135b4cc13125.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-9d154945c92df1e212775e323001e39f.js", "/adhan-home-app/staging/_expo/static/js/web/heart-a0eb804e443ea74020235615ba30aa0f.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-78a6762ccbdd07408956eb233e7de3fd.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-26f287cb9ac3d3f14ffb87a21dafa535.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-f80b12aa07ae1665ac10204b3d834d2c.js", "/adhan-home-app/staging/_expo/static/js/web/history-324d108f17f8e97944e03cbabd62d4e3.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-38226b8adbed0a79f84e5d187b896115.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-89b66f3505220772bb26b11f026b506e.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-cfa10209584e8cec69a565daff27c80c.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-6bf1c26ed33e646ba83486c277a7c594.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-2eb9ac3f60d0a18aa9314f9efa885d8a.js", "/adhan-home-app/staging/_expo/static/js/web/index-1950c415e19f16dce1c224fb7a7ad0d8.js", "/adhan-home-app/staging/_expo/static/js/web/index-1b484ba3f5f417fb2b45f2260ebfb5f6.js", "/adhan-home-app/staging/_expo/static/js/web/index-238816a7a2aeb1170f28d821e4966584.js", "/adhan-home-app/staging/_expo/static/js/web/index-27f7326d15f81b86d87d6d72c6869e03.js", "/adhan-home-app/staging/_expo/static/js/web/index-318e803c23ff48f1cce20ed0255d1861.js", "/adhan-home-app/staging/_expo/static/js/web/index-38b2d66cd7404a2a90fbf66ba5064c8d.js", "/adhan-home-app/staging/_expo/static/js/web/index-3b343c1aa5caaaaaf70bcf05e4b502e2.js", "/adhan-home-app/staging/_expo/static/js/web/index-3bdf953aaac1fa03ec9d6b4041f65063.js", "/adhan-home-app/staging/_expo/static/js/web/index-3c60bb31c9541e7482e7fb66a637686f.js", "/adhan-home-app/staging/_expo/static/js/web/index-41113e94eeb6b725e1bb3b8c7eb3a690.js", "/adhan-home-app/staging/_expo/static/js/web/index-4e0f283ee9d20bb6f4bbc77256af4f78.js", "/adhan-home-app/staging/_expo/static/js/web/index-5e15991901fd223f1ff37e4abccfc05e.js", "/adhan-home-app/staging/_expo/static/js/web/index-6695e0b1a72ef53860fe7aa7305915ed.js", "/adhan-home-app/staging/_expo/static/js/web/index-6ddca01635d2f673d3ea161bd0852509.js", "/adhan-home-app/staging/_expo/static/js/web/index-7de337302945a5fdc8f0b995fa8e9c27.js", "/adhan-home-app/staging/_expo/static/js/web/index-96bd1667cd46a0867fc7f2d84ed1b9cb.js", "/adhan-home-app/staging/_expo/static/js/web/index-9dccfe5db751fd72c7f9e7dc1eb94189.js", "/adhan-home-app/staging/_expo/static/js/web/index-9f0cd5b3f87e3d9185ceefd86222fadf.js", "/adhan-home-app/staging/_expo/static/js/web/index-b417f30b1cf1d311faf89dce44786fa0.js", "/adhan-home-app/staging/_expo/static/js/web/index-d2fcb3be34f27432675d231f9f00d8bd.js", "/adhan-home-app/staging/_expo/static/js/web/index-dd31a00bc925bac4933e2e5db67149db.js", "/adhan-home-app/staging/_expo/static/js/web/index-e023bb6d0c57d9cf58b3bcc78f91f4b8.js", "/adhan-home-app/staging/_expo/static/js/web/index-f39106265f96d4914eae5e17723b1a6c.js", "/adhan-home-app/staging/_expo/static/js/web/index-f3aa798d62355599bcdd60f30420d29d.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-c277fc6bbd3c626472159fc0fb923114.js", "/adhan-home-app/staging/_expo/static/js/web/ink-21c5888cab95601cff897c9170652fa4.js", "/adhan-home-app/staging/_expo/static/js/web/install-9b9ac9b16d8dc6072ecb7b5ca4e7739a.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-91a10ddc0467c51cf130f3b441b88f42.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-e5d20299cc21414864e1f9a13007527f.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-238ce8cae441c913ba154ac017abef64.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-28dca72a50c2a2d152ce68f1f611750a.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-b49e0ac17403d7619581df8d1dda61a4.js", "/adhan-home-app/staging/_expo/static/js/web/journey-e534acaab130091e9db83cc80435c1f4.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-cc99a8631495ddda1ef3361af355486e.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-6216697f75b0a59aa30d57d8a6908ca5.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-a3f685cb87c1692af44a3007201af91f.js", "/adhan-home-app/staging/_expo/static/js/web/kids-5281084bc0a730e2453d4085385e639d.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-d46420814c1d5f61cde5394933720dd6.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-42f36c507edb1e9ce466fa341f324edc.js", "/adhan-home-app/staging/_expo/static/js/web/korean-defe593a033a7f439e790729429c42ad.js", "/adhan-home-app/staging/_expo/static/js/web/learn-2e994dee730c846cdda4f31aa2b59a9a.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-29eb4c3b112b69b9a8357ae28f4efec0.js", "/adhan-home-app/staging/_expo/static/js/web/library-600cb032cc76725766175889f9b1b9b2.js", "/adhan-home-app/staging/_expo/static/js/web/listen-cbf1d8fb6122210d111bba68b4be35ee.js", "/adhan-home-app/staging/_expo/static/js/web/live-5fe4694006ae19688c33950463d285d2.js", "/adhan-home-app/staging/_expo/static/js/web/location-52c358289754931ad1acc74fe9bf3ee7.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-c756d2101e51a85ccfd0baad05a5c923.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-bc98aaf8e5d615971b89aba2df1f8e10.js", "/adhan-home-app/staging/_expo/static/js/web/me-c45531dcbb8648b1b42c42252a84cf3a.js", "/adhan-home-app/staging/_expo/static/js/web/method-c04aefaac5f3af2a572db581b36cfcf5.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-a1c695bbe29e767f13e87aa86380b5a8.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-79a9ac0568fcdcdc08e5d7906ec10564.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-3d9e85c3e66d00eb754fb11dad415d07.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-d36d1d83291f0a9e10bccc922cd4d6a9.js", "/adhan-home-app/staging/_expo/static/js/web/names-029ef696660dd9be8581f34954bc7f4d.js", "/adhan-home-app/staging/_expo/static/js/web/names-eba76c0265e28f7194904bcb7571ae17.js", "/adhan-home-app/staging/_expo/static/js/web/names-watch-5f5f2d896f3ebd2ef46cb90617771fde.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-05391dbb39570d1c02b882d7695bb888.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-b9eee057da593dab78b35d0197180a07.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-38df1eeb71d445a21403029dbd06b0df.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-14590394f2eab9de84bcdc14a0168e8c.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-69503530a700aefb0e1c2259f83b2bd6.js", "/adhan-home-app/staging/_expo/static/js/web/packing-147aaf93c707d64140d5d7da954c52ad.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-f878829d1b738106239f05948d99ec62.js", "/adhan-home-app/staging/_expo/static/js/web/persian-e7148cf3cf535a6d5e52c8ced3959c49.js", "/adhan-home-app/staging/_expo/static/js/web/placement-37efa0cf13790246302edfa066ab1822.js", "/adhan-home-app/staging/_expo/static/js/web/placement-e86d8f09ff24901a4c03437b2e23cea5.js", "/adhan-home-app/staging/_expo/static/js/web/places-3dfdc91addc29d489badbc7916e509c2.js", "/adhan-home-app/staging/_expo/static/js/web/plan-7ec04e163ddf405670c80687f68a4ca8.js", "/adhan-home-app/staging/_expo/static/js/web/plan-d4ecd42c37d42e7f1f7b41a4acec8664.js", "/adhan-home-app/staging/_expo/static/js/web/plans-f59077713e83f7444cbe77160a068cea.js", "/adhan-home-app/staging/_expo/static/js/web/player-71fd137c98aa43b3d3cc013f8b64dbf9.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-b3ebe0e8fb667354f6e7e998f2da7caf.js", "/adhan-home-app/staging/_expo/static/js/web/practice-308a21629c25aa8f2418ed8b76958fad.js", "/adhan-home-app/staging/_expo/static/js/web/pray-now-e9e01ffe05afb509348c01a27e68f4a1.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-6e1c9bf5a36b3e4cf708253e4a7e7fbf.js", "/adhan-home-app/staging/_expo/static/js/web/premium-8edd55e9219f0d439609678ba5fb21da.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-0b9501d55a309b231802748f4c6309ee.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-9b13ee63d8b736909ebf76cbcd956c7f.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-cd9b0a44b2b68a07dd1aa1b55f7acff1.js", "/adhan-home-app/staging/_expo/static/js/web/protection-9e706bb9caddfe87e2cb7242691c5613.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-bff192203307746f7db4688ec4e3499a.js", "/adhan-home-app/staging/_expo/static/js/web/qada-76f1f72cb524c8b3270f338544e2b9e8.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-7799ff68a41d996a2b1a7d8f154dccc0.js", "/adhan-home-app/staging/_expo/static/js/web/questions-4d04ceafdf06055c0f276a35c3f3614d.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-391e08644eed0d1dbb09d5d5bfa07493.js", "/adhan-home-app/staging/_expo/static/js/web/quran-3a4cf91345da9e0a4b52d36f3f992c46.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-7e8b982cc5c928c90ecfb8d77c05a450.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-0973bfd2cc9e9715b36f854e25ecb760.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-22d3efc1924e195afb0ea0f309b96771.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-582f79944582eca9793526d54af7365d.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-0469c6f0dd2a211464853a44127751be.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-3d53ff02d98d3c54efb6017da932d0da.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-00ff5135443955ec6ed158d81a37bb53.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-c19b518d462492a24357cb4eced9dfe0.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-e5eeba67d420ba97baf4fd5acc955ef5.js", "/adhan-home-app/staging/_expo/static/js/web/record-ea20fcb5de0fb520d2c30b28fc65c830.js", "/adhan-home-app/staging/_expo/static/js/web/relief-a218a6b74a58782c806e24c115251b50.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-c62c623bfb95908bc81f9bc3150f2d68.js", "/adhan-home-app/staging/_expo/static/js/web/review-b0c4932dfbdb880751c9df3df78d4afd.js", "/adhan-home-app/staging/_expo/static/js/web/review-f4db3fe23afb476196790107af07907c.js", "/adhan-home-app/staging/_expo/static/js/web/salah-7c433dd152c59b242484a317995bb860.js", "/adhan-home-app/staging/_expo/static/js/web/saved-77564ed36146cb53f93932e27eb2e051.js", "/adhan-home-app/staging/_expo/static/js/web/schedule-9bed86a261b4800349f231de6a63b06f.js", "/adhan-home-app/staging/_expo/static/js/web/search-f8f494ae7deaca6942c8ede2f98ef652.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-330b7147c4d683fcbc472a90be221306.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-4bc586ae3166de4e2f571dfcfe548a6e.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-a8a6c00238576e2725eddad46e920ba4.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-26533d3583db109c14d76cfe9ccd5b8e.js", "/adhan-home-app/staging/_expo/static/js/web/settings-a7fa200471bf4c27f47fcb9ec9d538c3.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-77e824d4c099fc90d3b7c9e6c88b53f3.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-d7cf05588cd69002c43759b9b8c5b198.js", "/adhan-home-app/staging/_expo/static/js/web/signs-406795530266a4729db6fd8f63d4c232.js", "/adhan-home-app/staging/_expo/static/js/web/sira-5252223d2590b3a1b493cc892fcbaa70.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-e4c3247565de97498aee4d9bf3e41ebb.js", "/adhan-home-app/staging/_expo/static/js/web/sources-b8ca9b7ac663934520e871c393af43f5.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-caab920292da0e7054089cefbef019a8.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-bb0bf06bdd51d8b87d20477893aba5cc.js", "/adhan-home-app/staging/_expo/static/js/web/spell-aec04b93ecf656c9ff00628e2a71757f.js", "/adhan-home-app/staging/_expo/static/js/web/style-e1fad8ceabe2c9280f9b1e52a64f07a6.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-0cc496c52c9ebfd20a315a30cb83e1e5.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-f6ed48be460baa68127a1e9235a3984a.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-e00b79c2d5e92e02b1181dc7752a730c.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-d931eab221803d891e95d64e72c612b2.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-c4063617f02f4a5e0aa41d97eef763c1.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-0c3c8dcc333ee6ec4748571586ee2f8c.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-8153d16f774a15ce9ff21e71fb034b2e.js", "/adhan-home-app/staging/_expo/static/js/web/ten-a115314f05b979fdd083ce91a3d26ec9.js", "/adhan-home-app/staging/_expo/static/js/web/terms-3911cb76dbecf8427e65ebe1159f2eae.js", "/adhan-home-app/staging/_expo/static/js/web/today-530d5da599177eb06f8e30122a383013.js", "/adhan-home-app/staging/_expo/static/js/web/tour-66ae14a430284d930975c4c895d29f72.js", "/adhan-home-app/staging/_expo/static/js/web/travel-6217abd6014991032e9367e68d7263ad.js", "/adhan-home-app/staging/_expo/static/js/web/trip-e3001fcd001808734a7b8529c13270ca.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-7ba898f64113b37252e7cd0b96d84ad7.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-63f838254860040dbf325e0f59c7bfea.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-c2d38e9f3045262b5caeb721c6aa66a4.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-call-7ed94e59448fcd8d43f2b8d69dda3ac9.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-bad6eeceeaa11e3cf940781eb5e1442e.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-f951af9981fc8d207e470c48e10784bb.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-6e263a6a4d9659744e073a96f570bc53.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-0f6bd35283cb504ab4170f100b722e4e.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-4d6a7aa8c458ae3b6ac5a8a81929b0a8.js", "/adhan-home-app/staging/_expo/static/js/web/variety-a96c7701480d02f0c78633a7dc52e21c.js", "/adhan-home-app/staging/_expo/static/js/web/visa-a3133e9e923f46eff457b2c027a24893.js", "/adhan-home-app/staging/_expo/static/js/web/voice-84a680d264b4ed833131b8c17dd55dbb.js", "/adhan-home-app/staging/_expo/static/js/web/voices-c881ad6afec04db4841957b00618dfed.js", "/adhan-home-app/staging/_expo/static/js/web/wake-893682b5d52b9255a56cb64c5507f627.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-638c18974f656b0426a766cbdbe895db.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-8813b6284f0ba5510abb613a6b881b5c.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-0f91a06d513672068bebd222cfb70f83.js", "/adhan-home-app/staging/_expo/static/js/web/what-works-99a729cae10500d9435f5fa69b4f55bf.js", "/adhan-home-app/staging/_expo/static/js/web/widgets-6eaa3b96a26df52a58a90b7253076651.js", "/adhan-home-app/staging/_expo/static/js/web/women-e4dd77e00b69d5f6aa72da1497ec539b.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-6eaf2612b4ddcb2ebea81625092c447f.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-cfab1d668d81aa8ea9b95427ae2ac11b.js"];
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
