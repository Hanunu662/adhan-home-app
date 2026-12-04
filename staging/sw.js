// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v168-rc1';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-6710fcd818da6ed3fa6f61ba07318ca7.js", "/adhan-home-app/staging/_expo/static/js/web/LeafletMap-fbaca4535eb497d0595f623ef2e6b713.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-8b945188aae8ccee26ecfb3ae3babc76.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-a88fd26f3151b0cf949c66d6fe40e939.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-96d30f78b772607281ba6ffc8d030550.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-31474195aecffe5435033842d3ac14b7.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-61b7b7f4f69c4da0df0e8887d2be8db3.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a514ef4bbf9300745627374cc93ec158.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-bd411b96d0e6305a1afd80cb5da3e6b3.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-de36bae4d16ba2776276f89980fccc0b.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-e16429856526ae535c23de74d667f8cb.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ef537c9881dd660dfc9b3b751e0968f9.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-f2d1d0a80e548fbfa4ea45a499442642.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-f56b80a7c9efc2067009b7c4b7a429ce.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-a3f224e617bd05645a9ec15e95ce7007.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-6ec683279a9273af59e3204e3000b0f2.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-1063792e456709e05ea3b421c9160eb1.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-7e9ec13c7c7879ae7507e36b9da7bbf1.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-b51a7586ca5d8f692a28b2d694debcd8.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-16fc87f7323ea798e6b5e3dcf1f749d8.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-44776c9d0d826a80b06066baa9882958.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-9b09177c55195787ff4860569cdd66ed.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-37befd7cee955dc296e95941078e551a.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-551078be0829eb59b3c0b551d12af437.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-aba628e72e1d1d807f36ae9639c1a7e1.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-bad3dd3b13d260f371acf58fc88137b3.js", "/adhan-home-app/staging/_expo/static/js/web/__common-c1a26865770f966bff93cacd4c75fa12.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-1649f67ba99748c14b93450ade658d6c.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-4c4c7f6a75b3ffbd58bb6a32a4db7015.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-2ebc5206ad93db4664a29810468da4f3.js", "/adhan-home-app/staging/_expo/static/js/web/account-6772f1d6cf13d36c5e34a9924270366c.js", "/adhan-home-app/staging/_expo/static/js/web/adab-7d9007ff53277840d40a5fd474456b5d.js", "/adhan-home-app/staging/_expo/static/js/web/admin-dd276cae7c18245c70dfe3c4070d6ee2.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-d9691721b8ba21c992faef5c480891ee.js", "/adhan-home-app/staging/_expo/static/js/web/ask-0508e5b09415e24192495af110c6246f.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-f0c6203735956258a976efcdd728c87e.js", "/adhan-home-app/staging/_expo/static/js/web/book-2eecd00240aec1b0983a6223acb3b32f.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-6a5c993150f615eed66cb17371cb7458.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-379695a0c68f279d90abcb402b741e65.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-61b0f752969b93ec80321f3ad62b23f9.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-c3d119da5da21b560db3397aae7229d7.js", "/adhan-home-app/staging/_expo/static/js/web/check-2d0530cf4c83c356ebd9e22cf28d8dc1.js", "/adhan-home-app/staging/_expo/static/js/web/claim-28ca88c8d05bd70776bc18ce3d94221f.js", "/adhan-home-app/staging/_expo/static/js/web/collections-493682e4344d12544adb9a1182bfd599.js", "/adhan-home-app/staging/_expo/static/js/web/companions-c3e9a6f1921865fd3cbf65c0529d7b4d.js", "/adhan-home-app/staging/_expo/static/js/web/costs-7ef2c02dacde7773f824b2849eabea87.js", "/adhan-home-app/staging/_expo/static/js/web/dates-b545b50701ce0b81581a8919c35884ce.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-07dc13d0666f0d21e141987e8b91cdcf.js", "/adhan-home-app/staging/_expo/static/js/web/discover-28e2be4c3f0b1bdcd13898722657f913.js", "/adhan-home-app/staging/_expo/static/js/web/duas-5501372482dd65d3bb562ff62d2f170a.js", "/adhan-home-app/staging/_expo/static/js/web/edit-0ba4e9cd72134d2427eda412a9863957.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-2c8f7e7b6ba541ffb048754fccf379e6.js", "/adhan-home-app/staging/_expo/static/js/web/entry-b03c0e374abb0604c13fbdca3354926d.js", "/adhan-home-app/staging/_expo/static/js/web/events-5b4bfd52d737d5f3ca62bc146e32dd6a.js", "/adhan-home-app/staging/_expo/static/js/web/explore-3289dd2b1387cf49807d5447e9028ceb.js", "/adhan-home-app/staging/_expo/static/js/web/features-dc2b78d9e74a678fd8b62d553d359212.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-7c5b693f8187d7b7baba043e52ee8392.js", "/adhan-home-app/staging/_expo/static/js/web/flights-8c7c795e7095f342fd3a34c31192509d.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-79083c58827b3c10c45cde0d50431cab.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-66634a27d182b2679d0526bab0200161.js", "/adhan-home-app/staging/_expo/static/js/web/french-c35c64359cc2a1d04011ac89b13d2224.js", "/adhan-home-app/staging/_expo/static/js/web/german-8a4efdd00f0a72f26618a580c92f1387.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-2cb20466ec25f99457b2de5f6bd0370e.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-3c1a438222f7e07662bc2de4b5cb7666.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-340042c28f28a9ed640a627b16110d3e.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-d98bad219eecc4e768a375b0bee7004d.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-fac9f785262309c1e061883caf6c1f6e.js", "/adhan-home-app/staging/_expo/static/js/web/halal-d08d3816c82b4595afc4750c0992897e.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-0a89fb9d4126638ccbc58020f9a1f872.js", "/adhan-home-app/staging/_expo/static/js/web/heart-41a8f823f82963f47d7235c351c7118c.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-c3eef57433ed9e9107f417b7b0d28b7b.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-5a58c6238fe1c9bd26d97b75ac3646ec.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-500a2a5c7e549f4664ff973b33454947.js", "/adhan-home-app/staging/_expo/static/js/web/history-0192160dd46289018d5a0fcccf1730c0.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-51b8e755f0c0769e1d2afa4b2f2804fd.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-6a7d75626c3dbb6274296cfa4f853b36.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-3865cdd9ef3864ccd7b8b00fb2c38a29.js", "/adhan-home-app/staging/_expo/static/js/web/index-08798c0c0e0cb5c7c4164d186bff5132.js", "/adhan-home-app/staging/_expo/static/js/web/index-1a4b0e00b141b5ffc4d67855525ac894.js", "/adhan-home-app/staging/_expo/static/js/web/index-257a12a78a7dde7895ec6f87fcf1be60.js", "/adhan-home-app/staging/_expo/static/js/web/index-34c6010af3b4986d56c96e9ff19daa57.js", "/adhan-home-app/staging/_expo/static/js/web/index-3fef00f55a3baed5d9c1623d810348a5.js", "/adhan-home-app/staging/_expo/static/js/web/index-4f31c438e6e4d9344d0c67d1df4e8636.js", "/adhan-home-app/staging/_expo/static/js/web/index-4f7d355ee60dc45e83eb8f36a13578c0.js", "/adhan-home-app/staging/_expo/static/js/web/index-6ea082826684fa931a8989d9b369e643.js", "/adhan-home-app/staging/_expo/static/js/web/index-717b4c0cf233670139e2380c5f5fe3d2.js", "/adhan-home-app/staging/_expo/static/js/web/index-77196bc1c1b77a562d1f5e7d97764a5c.js", "/adhan-home-app/staging/_expo/static/js/web/index-813ffaaab67960f11853805a1e7e3bef.js", "/adhan-home-app/staging/_expo/static/js/web/index-823201bb8789abe18ca62c9d4748c4bf.js", "/adhan-home-app/staging/_expo/static/js/web/index-8ff622ee476d839c76399b51291ce9ce.js", "/adhan-home-app/staging/_expo/static/js/web/index-94268eac3dab93163d91960d18cd10b0.js", "/adhan-home-app/staging/_expo/static/js/web/index-aefbd45b1657d817ac73ced1fdbae883.js", "/adhan-home-app/staging/_expo/static/js/web/index-c0607121b9462d4b4552bcc3e485567f.js", "/adhan-home-app/staging/_expo/static/js/web/index-dee87a189150f86a312b31b8664c9c66.js", "/adhan-home-app/staging/_expo/static/js/web/index-e792848d9219d16f05eac6a6915414fb.js", "/adhan-home-app/staging/_expo/static/js/web/index-f16664c1ad76a958889c85354e409a5b.js", "/adhan-home-app/staging/_expo/static/js/web/index-f1b51ee34b3dc0929973ab3b612d77df.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-e8006f0dd12afd08ef992a777b047210.js", "/adhan-home-app/staging/_expo/static/js/web/install-a282b88f6b05ae4d923fe9836304d3fc.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-4e2fd67b29204f4c2ebd9d04569956bb.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-7995c15d5b52acfc5468d5899ba7adcb.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-7133444bc92c143eee53dbddd12e02af.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-5b704f5bccebed8fffcb45a86b5b3807.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-b8b5f4501037d1976883fa641f4b731d.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-30d904f33f75bedcaa0e726578074f9a.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-6176db2a4a2c2a457853a321e449f6ce.js", "/adhan-home-app/staging/_expo/static/js/web/kids-cb5d6b2c00321e95461174270d022f1b.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-a2c7d77f3daa10a67e6ecb854316c253.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-f67a5195806e41cacb8da12d35695768.js", "/adhan-home-app/staging/_expo/static/js/web/learn-f822cc378f4ff12a25a9935ae24f2252.js", "/adhan-home-app/staging/_expo/static/js/web/library-51c9da36612c02c95b18be0a45a65088.js", "/adhan-home-app/staging/_expo/static/js/web/live-32653da7b3b0cf23001bc49c3fc37868.js", "/adhan-home-app/staging/_expo/static/js/web/location-9dba727c434543a8d2e669325568e0fc.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-49d1dce33d5b22e184b3b638f4748fe0.js", "/adhan-home-app/staging/_expo/static/js/web/me-a8a81b41a82675e6788c431a3612d27b.js", "/adhan-home-app/staging/_expo/static/js/web/method-38aca05f2393a8412399610adda2c5bf.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-0beb94655dd7c319f645e778c75c76ed.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-bd8584fe960fd59cfe717a4a963c4d5a.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-a35c15e5206a087e3ef7d9ce13619bea.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-6cd63c00798a04a8300db550d6bf1f07.js", "/adhan-home-app/staging/_expo/static/js/web/names-9553f84f102716fc2eb49da50c8266f8.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-6197653572af057bdebebb28838cb9b1.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-307f415587591f3748787975280a4fe0.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-2f685b155b0c9ae23a4cc325eefe62d1.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-145382d736595ebce919febbbdbb4beb.js", "/adhan-home-app/staging/_expo/static/js/web/packing-22694c468452e77587b9a32bb56cb763.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-53b6751e7d01e8a87ddbba94c81e976f.js", "/adhan-home-app/staging/_expo/static/js/web/persian-46b0dfd7ff4709b7f3079a26eb25ad62.js", "/adhan-home-app/staging/_expo/static/js/web/placement-baa7fa42fe0ca27f0c0aa426c18bd270.js", "/adhan-home-app/staging/_expo/static/js/web/placement-f83cb6c9c74e9f9ac0048c0225470215.js", "/adhan-home-app/staging/_expo/static/js/web/places-9fd9b01ba2bebf50e3cf6c2b8beb472e.js", "/adhan-home-app/staging/_expo/static/js/web/plan-280a3d008169b35789b82a0370d9011b.js", "/adhan-home-app/staging/_expo/static/js/web/plan-b4d9f6f3c57a7747b4e4d5dff33ad4ff.js", "/adhan-home-app/staging/_expo/static/js/web/plans-dd8763fa0d60fe1480fdf95961f6d817.js", "/adhan-home-app/staging/_expo/static/js/web/player-808da949e5d1140104e1d0f6bb34c950.js", "/adhan-home-app/staging/_expo/static/js/web/practice-7f0ce6b5c6770d55a33a1b1b257e6d68.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-676a94943fe98c94413605b3f340aa7a.js", "/adhan-home-app/staging/_expo/static/js/web/premium-5cdcd5602fa8e118a8ec8d8f7a9701ff.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-a42d425e26edd439d4693cb6fea70aa7.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-40bbf8ff417f492abb495422b146ccc7.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-caeffba8746c84807228c68f6ca6d563.js", "/adhan-home-app/staging/_expo/static/js/web/protection-514fbf1169c9ebd6bb7136afe299eee3.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-66db2398a15dd1656340be1da7a9e395.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-4d99f64b6926b291ac3f0b95f507c96a.js", "/adhan-home-app/staging/_expo/static/js/web/questions-cbe99a41a2d567710c50dc0ebe5f12d3.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-d64fc8734722cf4aff5167147336be71.js", "/adhan-home-app/staging/_expo/static/js/web/quran-1e07733d59311612476621cfd4b34c31.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-b107cfc98113676a89d4536de150c01a.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-89dab62a499c5e23cf7a438a535c5242.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-70657a26f0bf1f33452baa08490ca0f1.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-48e887abeb851b1b4bba64ab10ed11e1.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-8d72c8a9a5dc2fbd821b18da375a1b0c.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-615b909ad58f32811032019742b67051.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-67bfb2b496151742f2a7e43339672c53.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-b17f73fe201b0ed05898deccfa682a45.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-c3fb6d6cabaf205ec56b360e0958c99f.js", "/adhan-home-app/staging/_expo/static/js/web/record-4db8c5259577da4b3b29f07a5e9480fc.js", "/adhan-home-app/staging/_expo/static/js/web/relief-68c094528a1152cfabeb1193ab3ceabc.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-761bb7b723e24f284d54aff863081424.js", "/adhan-home-app/staging/_expo/static/js/web/salah-a14ee150ac1ef9b5b67ee20e2890c264.js", "/adhan-home-app/staging/_expo/static/js/web/saved-3937172a5dfc7fc6800f8e2239957cc1.js", "/adhan-home-app/staging/_expo/static/js/web/search-894142fdf955db45b4006d94c2a4354a.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-eba15aeb365c8f9b8f42e35ee3635b29.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-204853f35c811e2de3b180d2cc4abd03.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-548a1701d2130bfe22285df9d578963c.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-f634efd2b26fa5873ada4a371a06f432.js", "/adhan-home-app/staging/_expo/static/js/web/settings-b7ddb2689435d4bb34d8278ac295a2fc.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-6fbd854b8921f50eb3d29501ce48fe6b.js", "/adhan-home-app/staging/_expo/static/js/web/signs-3b3d1af520a21a1c892d3d723226ead8.js", "/adhan-home-app/staging/_expo/static/js/web/sira-6936f25668890b06b7d8d04a22c49c7d.js", "/adhan-home-app/staging/_expo/static/js/web/sources-c25857706ee920b9849f08bd6aa196dc.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-c6893193043f583ef6e2b54300a29f22.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-b77697458e8b1689af6e35f6f153033e.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-3eb7464e9b17663f6fcaa903b8fd8370.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-87faf1785951e0095ca7cee5bd256bbd.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-a4e2c7a48b2c10f39da351b6e4779826.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-ae13bd58c306ebfc8fac4864e75cad6f.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-cbbfe830fd787f945f4680d71e1d7d54.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-76dcb17a3a60f7df108a091528e266f4.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-d2aa3a5cfece94055aa3f06b65c574df.js", "/adhan-home-app/staging/_expo/static/js/web/ten-7f56209ee20e7c1abec665277bbaefac.js", "/adhan-home-app/staging/_expo/static/js/web/terms-4feda559274528377d2781fc85a3d9f4.js", "/adhan-home-app/staging/_expo/static/js/web/today-d35a08b98ccf5545e7a1de4f6ed30638.js", "/adhan-home-app/staging/_expo/static/js/web/tour-3bc961b905d00589b671beafbed9e5c5.js", "/adhan-home-app/staging/_expo/static/js/web/travel-b215a0291780f0be6bd7bf4cd81b7442.js", "/adhan-home-app/staging/_expo/static/js/web/trip-b2954fad038dd98290532447f281876d.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-e1cdf1a6973d1e23d1b87173024a3456.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-80026d51c676087913c8a5fd7f5a5f51.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-ec1f2441c5ae904f1482ceb7fc3f32b6.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-5a1fe5ff1d86a4eed45d1bb82b65124b.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-dbbe04789d2c80a361816831de552401.js", "/adhan-home-app/staging/_expo/static/js/web/visa-d39383d7908ba14fa6404e4a8514e380.js", "/adhan-home-app/staging/_expo/static/js/web/voice-90d06abbeaecb83c3754d4bf3705c866.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-4825f65a4435a4648c6943761244c215.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-13ea0d766b1d494e080ccf9a3c1a978b.js", "/adhan-home-app/staging/_expo/static/js/web/women-4027f8946c609a850677135236e818d8.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-3a9cb478edd0007921c8525ac1cbd757.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-4db551710a453b1c5003f16be4d4e773.js"];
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

async function savedAudio(req) {
  const cache = await caches.open(AUDIO_CACHE);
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

// Alerts sent by the server (web push), so they arrive even when Adhan Home is closed.
self.addEventListener('push', (event) => {
  let d = {};
  try {
    d = event.data ? event.data.json() : {};
  } catch (e) {
    d = { body: event.data ? event.data.text() : '' };
  }
  const title = d.title || 'Adhan Home';
  const icon = new URL('icons/icon-192.png', self.registration.scope).href;
  event.waitUntil(
    self.registration.showNotification(title, {
      body: d.body || '',
      icon,
      badge: icon,
      // The same tag as the alert the open app shows, so the two never double up.
      tag: d.tag || title,
      data: { url: d.url || '/' },
    }),
  );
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
