// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v169-rc1';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-aa9e7c5867da0043634564ce9b1bdb1e.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-59bb1e341f7e22ff4b668f84fbe50108.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-a10e22269db82840bef438f035beea3a.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-adff77661a6d6da237c80d12a2e90333.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-4d0326f74f762744027c9c5ac26f9482.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-14677169f67f2674b92a249736c14d1a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-25cb455e83b76f0338986999ef0372e4.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2914e88484d18962582dc6dfb39fb608.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-7fa7cf2b1ff8b846f7d0423c76ca809a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-8e0cb3dfbec275f25a7f6fea2ee05e04.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-af40045fa834f33ef49f3955533e8a93.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c84f5758087fd36bf6cbcf5bc2707ef9.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-cd4dd84bf5cf3b5d81d1abfa4cb8212e.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-d27a09b9de62ac70b1a5e2e3450c7539.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-a77f7ce559ed5f7f09897ca4c913a98c.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-95569badb004eca4d9a38cb4dab6c6ec.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-0e223524cc24fbcedac41af2425345f1.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-5540fdddbebdcec7ab4fec25b4ddde53.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-bc334f584e34477b33048f5abd22d772.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-3803ee2203c37793eaddd33c7b86bbc5.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-fded5bb454d41b939efaf0da1974cbcd.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-8cfcefd8788c02ba9618cd1534ca7d7a.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-15b82af74a3ef33c01d205de3d0925cd.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-3459423b93caade67ebde311424b559a.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-3d146597d020f72ac0398a51d15f500e.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-a1b176779d9e50b711de209aa0d72396.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-b4c3cffe149e2032f1919a395d24eac8.js", "/adhan-home-app/staging/_expo/static/js/web/__common-115db0476c123e9952ffe08a2604d800.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-3aed67564baa0869ad52f604b5f179ee.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-9c18db0b49c756942e6ef0cfe44bafeb.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-8aac493af166994098b130c9a42d32ac.js", "/adhan-home-app/staging/_expo/static/js/web/account-fdfe48d56a0f94788047161f5f77f494.js", "/adhan-home-app/staging/_expo/static/js/web/adab-94b37f4b216e97a2a9482138c35f1d16.js", "/adhan-home-app/staging/_expo/static/js/web/admin-37516b2a3a37e9ba63705bdd9782cac3.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-ca55c66e57cbdd78c8fe61023f626eab.js", "/adhan-home-app/staging/_expo/static/js/web/ask-487750f5b69d732e6c05a190f12316bd.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-4a5629e3d5aea31e137ecc5a1a4d2807.js", "/adhan-home-app/staging/_expo/static/js/web/book-b612a82ebccc1da57f10a49a3640934b.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-6340e2b65c40c4e167eb702a56fb7137.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-3a07507b39be01b5c5f7162f7c74ecc0.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-6e015a81237787a77434bd2dee97bf0c.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-0761b8474de1cdddad82cd95145e090f.js", "/adhan-home-app/staging/_expo/static/js/web/check-c19e073cc796ccc2a1258ab8661b1ef3.js", "/adhan-home-app/staging/_expo/static/js/web/claim-8723ce36374f749e95f1e8019778c2a5.js", "/adhan-home-app/staging/_expo/static/js/web/collections-3e5c2cf78e72870f945f3028f1418bf5.js", "/adhan-home-app/staging/_expo/static/js/web/companions-cbe27d14d33641b0aed062d9a819e97c.js", "/adhan-home-app/staging/_expo/static/js/web/consent-98f538eb660f7647a51d94156f1967af.js", "/adhan-home-app/staging/_expo/static/js/web/costs-a6642af1ebf8226e87993796edfbb2a5.js", "/adhan-home-app/staging/_expo/static/js/web/dates-ee2be34d02dd0357a9dd9e19b457b2d2.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-be217d14aa63110c3459ed54cfd0b452.js", "/adhan-home-app/staging/_expo/static/js/web/discover-d1ffdfd7c6808d8b858ead237dca5c24.js", "/adhan-home-app/staging/_expo/static/js/web/duas-88d193ff1f867afc05bc7066d2b58858.js", "/adhan-home-app/staging/_expo/static/js/web/edit-ee14f16fb76501325d37360beb62895f.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-9926d92bbf03599a5236b489b45d830b.js", "/adhan-home-app/staging/_expo/static/js/web/entry-20e782915145e29d8086eb40efdc5127.js", "/adhan-home-app/staging/_expo/static/js/web/events-d2d326339df53c288d4fb4ee481833b7.js", "/adhan-home-app/staging/_expo/static/js/web/explore-b06eb8011fc0fb3c429683e8eddb4d02.js", "/adhan-home-app/staging/_expo/static/js/web/features-68eb192ff2507b60b3d0d73b34add2cf.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-425fd808666b8f0a185c5fd99067d9eb.js", "/adhan-home-app/staging/_expo/static/js/web/flights-61537834c529da5415b29206917d21df.js", "/adhan-home-app/staging/_expo/static/js/web/focus-4ec85cf4e50b01e1e47b4fbe33724ba3.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-79584ab120ac6bbdf5dc2140ee9aea03.js", "/adhan-home-app/staging/_expo/static/js/web/food-83287456c7fec38e9fa25a7176957cea.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-33a166e411f439a1c1f886a16479be48.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-beb3edda9ba0319aebb6188d05b5e1bd.js", "/adhan-home-app/staging/_expo/static/js/web/french-96d3bc5a915a4c3ab77f224f85510ae8.js", "/adhan-home-app/staging/_expo/static/js/web/german-fe758f4fce5577d0476dd32ff7a0788b.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-c479a1720066976b6128548218d8638b.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-51f2b6a68202f0f030960455be57f2ef.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-46d13ca67095d9d03e0aec9e0c3f7ee5.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-af8bf0896b6a3d8a3ebbbc1407500ce5.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-f4331fa6ff764588c606d2e6f1529210.js", "/adhan-home-app/staging/_expo/static/js/web/halal-10c2ed38ff9d4bf4f3673fc87929b144.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-ee67d057855799af5b741fd6b53867cf.js", "/adhan-home-app/staging/_expo/static/js/web/heart-2c628c96a3b91928960a713ea9a4d85a.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-91b5465f76e5745e074a49688c28ad66.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-40519495164f9e3049eea5b0419837d1.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-fdc4862b131955a1aacc3e9dd0c5874e.js", "/adhan-home-app/staging/_expo/static/js/web/history-a483322c7eaaa36279b827d1cc56e22a.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-cc66d4858ee24a01f1ebca74c9542a33.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-6a5bce4f7cf138f48b45ad2f0778a554.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-d56c252b4bbce6070c5526c10bfe003a.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-0f26e104ac01e100fce30291ea554f46.js", "/adhan-home-app/staging/_expo/static/js/web/index-0439831d62303faac20397f969727653.js", "/adhan-home-app/staging/_expo/static/js/web/index-0b59320d337d2f68c3400eef9f126ba2.js", "/adhan-home-app/staging/_expo/static/js/web/index-0ee6937238f64b73d9034f8159ebee40.js", "/adhan-home-app/staging/_expo/static/js/web/index-10f181677a8642094cb9d199dc99da9d.js", "/adhan-home-app/staging/_expo/static/js/web/index-14e250ddfa9aaa41d59198eee39bd177.js", "/adhan-home-app/staging/_expo/static/js/web/index-50105b0fa684188588e72f82ef3f00b3.js", "/adhan-home-app/staging/_expo/static/js/web/index-555fa69df1f8567735ddf29359cfc537.js", "/adhan-home-app/staging/_expo/static/js/web/index-698c1f5bac7f6aac388b97b5c6f79ebd.js", "/adhan-home-app/staging/_expo/static/js/web/index-6f83161157afe83111bfe37341f86cc7.js", "/adhan-home-app/staging/_expo/static/js/web/index-8324d6fb19a6a954e25e4de8e5a7d39e.js", "/adhan-home-app/staging/_expo/static/js/web/index-90b66eeb0ddb4ece254e561417440c1e.js", "/adhan-home-app/staging/_expo/static/js/web/index-a39dd8ab781c675605fab051d61da0f0.js", "/adhan-home-app/staging/_expo/static/js/web/index-a8540585deb78f083d5abec05be0edd4.js", "/adhan-home-app/staging/_expo/static/js/web/index-b2d4019d69b56cbfce0a2bb57d87385f.js", "/adhan-home-app/staging/_expo/static/js/web/index-b83d637f61f6a0ba3862d0728bb023e4.js", "/adhan-home-app/staging/_expo/static/js/web/index-bb8c635b51b6a1c1b13ba2b6139a8119.js", "/adhan-home-app/staging/_expo/static/js/web/index-c6502d20d8eb5002c208f474e0b6bf98.js", "/adhan-home-app/staging/_expo/static/js/web/index-c9dfb7bcf98e8bf31ba4411a2e72fbe5.js", "/adhan-home-app/staging/_expo/static/js/web/index-e60444a7a0f6c4ce4336b456af8a392b.js", "/adhan-home-app/staging/_expo/static/js/web/index-fff46a01f33f8565e1417fd6a0854253.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-f521dcfad6fc9e6ece2e82816f5c9270.js", "/adhan-home-app/staging/_expo/static/js/web/install-0abfd2376572425f3d0fbd5a6b14e48f.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-c7d84ccec2093a0f47babab0bc080d5a.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-1d45b29929884efb08392908942b5f47.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-a8a98eae8edbe9a2760804cce314d3c3.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-a11efb9de7adfba977bba83bc597b1ee.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-5f4e59473cff11435a9aa810d77a263b.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-a77f9bd44cd7741fb45efa18df7e93eb.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-a65fa5ec890965929cb83d758a6a36b7.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-ffdbe62faba7eb6364e1d447be3e50e6.js", "/adhan-home-app/staging/_expo/static/js/web/kids-d246efc32d6bfbf3ca4b6475daa0a831.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-6ad34b3f37486ace139bc8d0191ba053.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-951cc7eb975652e3c125a087951d65dd.js", "/adhan-home-app/staging/_expo/static/js/web/korean-ed5a4bbf4d4de0583a5bbe74ba9d49ae.js", "/adhan-home-app/staging/_expo/static/js/web/learn-2330236fb835e8a9a2edc29846f339c8.js", "/adhan-home-app/staging/_expo/static/js/web/library-b152667f385f9deba51cf3c33174e768.js", "/adhan-home-app/staging/_expo/static/js/web/live-e17de437435017f855b413dd433c8abd.js", "/adhan-home-app/staging/_expo/static/js/web/location-84d8df99f29422bc93f4632c6ce4e371.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-d834fd470332fca93e458f7a67bda607.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-d08e60cd9598ecf9e4c1c8b074ee1cd4.js", "/adhan-home-app/staging/_expo/static/js/web/me-81d91287680bdb64f7bccfc4ce259ea4.js", "/adhan-home-app/staging/_expo/static/js/web/method-736ac9849e364ffaefd4df7a4d360ce5.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-b0459ce49b2bd4f42035f3190ef30312.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-e0b15c67110cbfc5ceb36f1f46fbfd9d.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-4a6ab99968c486e552375692ed0ec6d6.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-a578e9951bae8ce8fec4149c8deb94a2.js", "/adhan-home-app/staging/_expo/static/js/web/names-170769ae02db52cdf7e96d37ee3b256b.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-bab89aba9c275a2b26ebaae7fb8c3b12.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-d54f394eb8c8b205376427f54c68d041.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-118ec224af1ef4cd596b602041096989.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-67b2b93c82c9c39fadbe52e348da9802.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-5d7cd2c42876dfe1ab381f4b5977fcb6.js", "/adhan-home-app/staging/_expo/static/js/web/packing-2cf338986b6cc8fe264964ee60d1e3dc.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-f282ed97f4e5bf4ccd898f615dbfc1a0.js", "/adhan-home-app/staging/_expo/static/js/web/persian-161a129ff31aef7227d60aa151785e33.js", "/adhan-home-app/staging/_expo/static/js/web/placement-579f2fedea40cca7d50b4e62c5a4e850.js", "/adhan-home-app/staging/_expo/static/js/web/placement-7207265da32db74012ef8c4682c39869.js", "/adhan-home-app/staging/_expo/static/js/web/places-a95f68307fc0fd347e02ce90f9212e59.js", "/adhan-home-app/staging/_expo/static/js/web/plan-27f1bd737a0e5f0494bf3aece28f2c51.js", "/adhan-home-app/staging/_expo/static/js/web/plan-d1c7943dfc32af151b8d74d49ec8259f.js", "/adhan-home-app/staging/_expo/static/js/web/plans-2d8634355794e6eae57738b9d6ebf943.js", "/adhan-home-app/staging/_expo/static/js/web/player-f2033a34a8ab13a2d703cb9b827466f6.js", "/adhan-home-app/staging/_expo/static/js/web/practice-264860de347473907489d44a528f1ccd.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-d5ef2093816d4f9719d70c28cf55d273.js", "/adhan-home-app/staging/_expo/static/js/web/premium-eb38e6a9820e844af52fd4edb3ed6bc3.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-30ee324eab152a711087cd14304bde54.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-912f769e6df34d3933092c6208c11881.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-a99922d1fca286f1a273c1ac4fbe4597.js", "/adhan-home-app/staging/_expo/static/js/web/protection-76d0928642580715fbf5af86329ac5c9.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-5316edb9933fa02eb1b6e282b8fdf616.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-97c8d3672d8fe26be7c7ed915aef54b0.js", "/adhan-home-app/staging/_expo/static/js/web/questions-4beffce2aeb9fb536e8b0d0fc8d69bda.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-0a33108bb42cf5a8a945b081f8bf6922.js", "/adhan-home-app/staging/_expo/static/js/web/quran-41cf04780e993e2eb87273af4ad6bb24.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-99d9b687616286e72e6e172e64831c70.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-62b36bd051f5a145feb76e9bc5daa11f.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-5a272ed6839d10668603b1ed423672aa.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-b0d1174be9c430201de8280ffe2849c4.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-ed077ceb4f01a616c6a9b2f4a3553aaa.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-a7e1d3f5de0bf0c45d0dfbc2bb25497b.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-4699aa83ea4ebdd3af16f1b4b4d0de1c.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-61669aa0a0d9b265d486528b92f6a6e3.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-ac786fcba3932139d04b8ee32869f77b.js", "/adhan-home-app/staging/_expo/static/js/web/record-fd05a01ac39d22659bb5d2b24b710fab.js", "/adhan-home-app/staging/_expo/static/js/web/relief-d5ccc4d0c13083f06d633c432a97d195.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-d03d447e8d2acfdb40833a4d5d5fe1d4.js", "/adhan-home-app/staging/_expo/static/js/web/salah-657aabccf73b513aad3ed670d8274425.js", "/adhan-home-app/staging/_expo/static/js/web/saved-b26596343d8f3c12892e0fd63eb5b314.js", "/adhan-home-app/staging/_expo/static/js/web/search-7948ee992bcbb90ddd203135096f81d7.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-c29997899a7cb4ff8e4cda634a6de282.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-9430589e1a0c8db68e7dbd03f836af1e.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-83d192ddb05a81d6dfc1f00d2ab6e4a2.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-cf74066d93087c4bd4dbe9da612bf8c2.js", "/adhan-home-app/staging/_expo/static/js/web/settings-cd5d5d80936485c0255ea84d81af75df.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-33201f44f33ce202d47f768a9737e1a0.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-4673c8a49ff74419b54646970a7cfb36.js", "/adhan-home-app/staging/_expo/static/js/web/signs-02bd49418186a90bd5eb440c35f7da3a.js", "/adhan-home-app/staging/_expo/static/js/web/sira-8aeb0f2608a67a7ae2f2e91183ea4350.js", "/adhan-home-app/staging/_expo/static/js/web/sources-b91199875cc9a8b2430bc92879e3d49a.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-13ac30ea6bb89190b9d235b071d1cfc0.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-0d27f42930e54c5d072f86f3e9e26c31.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-47613630b38bb3ed2af7877b3f464afa.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-ff62e20d5ec858e63ee0853c0f76d941.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-028651b0cce1261a670bcec482fd350f.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-a7a2400428375852d05fe191001162c9.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-18e8174b8e0d8d14ede17be9189d24dd.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-0d7a8bdee5b677935fcc3f48fe7d8f0b.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-be1d9acee21f57efdbc90e52f033eec0.js", "/adhan-home-app/staging/_expo/static/js/web/ten-882d05d154869a11e113501f044464ab.js", "/adhan-home-app/staging/_expo/static/js/web/terms-260facf6a3168e77afef3cf2a507fee9.js", "/adhan-home-app/staging/_expo/static/js/web/today-9e3c29ad2bb2f69f67e20b9e8c6cb712.js", "/adhan-home-app/staging/_expo/static/js/web/tour-291c083e24eed1c82928221a791661db.js", "/adhan-home-app/staging/_expo/static/js/web/travel-0ead176c50a8cb22adda73a20a41e4d0.js", "/adhan-home-app/staging/_expo/static/js/web/trip-9b7b6dd357657c23ee962af5e9abc3be.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-0e656643bf75b99750e72eb3c1623858.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-c8b4a24f1422c830df4e83f83f958438.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-b4680d9f6fe722eef8aea732ea846086.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-b695d1d7d8ce6edcb99306fa98853358.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-e77aa05ecd3878a8fe45fe3c3a4cf3d2.js", "/adhan-home-app/staging/_expo/static/js/web/visa-c137ab8c502f410d77da50bedd0ec3a9.js", "/adhan-home-app/staging/_expo/static/js/web/voice-9ef3812ba3191596e1bd5dbda39ae2b5.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-a2a877c88abc8ec251230d50ca016bcc.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-e8bb30bb77b2034d99f4d6e1a1f4a169.js", "/adhan-home-app/staging/_expo/static/js/web/women-bf04e74bf0c2731bcff988e86b19d9c1.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-10e304dd55d09c046cf8094c2d6e1850.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-b30ba209eca2e7909eaaa8429eeb45e3.js"];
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

// Alerts sent by the server (web push), so they arrive even when Wafi is closed.
self.addEventListener('push', (event) => {
  let d = {};
  try {
    d = event.data ? event.data.json() : {};
  } catch (e) {
    d = { body: event.data ? event.data.text() : '' };
  }
  const title = d.title || 'Wafi';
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
