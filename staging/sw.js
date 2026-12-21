// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v185-185-rc2';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-1e5d136e13d0acbe95ddb71874cbad31.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-c6ebf1758032048dc3b537c8e8151a61.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-7f219b73bca8083d74e68ece04654937.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-e6d79157293e421a9d43a372068625e3.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-c3e7828f5080a886ecf589ce238717be.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-32a6f063953179e8de3fb02aeafdc6f2.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-578ee16e3b001b0e5bd564f5380d6621.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-5b5908eaab14f44adc0bdfa5358bce42.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-77d4dac25654fc90be7169d155d91605.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-903a8d0d3bfa49d08664a40493bac13b.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-90811ab7850cc1ba1bc9f1cb3579be13.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-9ae15b6c7e0f5a94dbf114eca6dea0ca.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-9be7d3ea44bb424cd724608de25a6358.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-aac866d17b173f44a3ecc46448c9a84b.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-cfdc8fb8eb623abb5421c737c0632e0e.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-dd51dac08e111e24982e3e74fac48f2d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-e2d0f5424298e7fa33c81eae8dee201b.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-f01b555d80f2d05421e32dfb6fccd4f0.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-c5247a5b48131a2f8b7e539acaf36bd9.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-9889a817497b2ee3d32a76493c34275a.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-0b890deae13893c83e3f0763158f8080.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-1b505ecd75f320e52d08d2ed18fcda50.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-cc6895b1147c09ad002a8f31c4f88c6f.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-047b11973ca9f5fc5a3867f36e24402b.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-50ef42a763f9b0f4df456da84d942cfb.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-102368a889d9b7659de40a250e9e2bd4.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-0f446838333280fd235b3cf1a81bc260.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-170d2731b781cc7691e1ac8eba9b1520.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-6b742e549c7b61dfc2da9ba9a6f7a6d5.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-a1a3fb2cde798c3abb03b25cd3e9f3a2.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-b11ff791c906e45c34c7b97651826fef.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-c01c424f07268405cbbb0ca52d9a651f.js", "/adhan-home-app/staging/_expo/static/js/web/__common-e73ab0ef28b18c4dfb288741e91ca77a.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-6d8f22e2774f0f749303c19590002f63.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-f609b84ed8e3eb3a0aa33a4f8ad5d921.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-f29dd911f451e88329f07f243d05fefc.js", "/adhan-home-app/staging/_expo/static/js/web/account-36f0fd0c4916c19061fe523566c819bc.js", "/adhan-home-app/staging/_expo/static/js/web/adab-f819f3aa5d44ac41a4f342b5c3d17dda.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-now-86dc28b3d9863203f32bdda131dd451d.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-5686e106e6c5ac65a02a849f436193c5.js", "/adhan-home-app/staging/_expo/static/js/web/admin-591ad8f019b1f7cf431817870875fa5d.js", "/adhan-home-app/staging/_expo/static/js/web/app-lock-0ff04a884013a019005f9ef7ced651c0.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-4a1befd2f886159f404d1a8db9e7b34e.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-4f0f3882e2d1261d88ff4aa51bedb64e.js", "/adhan-home-app/staging/_expo/static/js/web/ask-d816ad12aa1a0945ddd261db922fb92e.js", "/adhan-home-app/staging/_expo/static/js/web/audiobook-37d4c9dfe670ad2f9e47da77997f75bc.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-edab496651d906d1583bcb7d9397ec34.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-836110e2005d1f83bf2b208bd6a2a0cf.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-7886d4db075bd36798c3fa1930a36b54.js", "/adhan-home-app/staging/_expo/static/js/web/book-b4b39cb22559651208d5a6b829327ac9.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-7b029a490b39cd3112874541290afca8.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-0b8606071838961151e606c242fcbbcd.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-3260503763f30c3df92b5de268b6ebea.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-d503d88fcdaf1745fd9d0691c39e1241.js", "/adhan-home-app/staging/_expo/static/js/web/cards-4b9e5bdc5592f4b470a99911bb998b99.js", "/adhan-home-app/staging/_expo/static/js/web/chat-687677b8a1de541ab15029de936f9dcb.js", "/adhan-home-app/staging/_expo/static/js/web/chat-aff20571fd6c42abc70dfe4f180fec25.js", "/adhan-home-app/staging/_expo/static/js/web/check-4e38940817206c4d17dd956c966dd18e.js", "/adhan-home-app/staging/_expo/static/js/web/claim-3d94b43259366d8ff56c05995c4c82a1.js", "/adhan-home-app/staging/_expo/static/js/web/collections-d624cbba4da86fceabebb9ca057a7302.js", "/adhan-home-app/staging/_expo/static/js/web/companions-2ddf3110738bdec4c60ac2f88e9988f8.js", "/adhan-home-app/staging/_expo/static/js/web/consent-3c3109346efc06f850334ac76e311d7f.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-2cb5417a126a5c81932864583d15cc90.js", "/adhan-home-app/staging/_expo/static/js/web/costs-0f40980445258cef448c8e53dc6a5a33.js", "/adhan-home-app/staging/_expo/static/js/web/counter-b1a54fb4c711df0106a6b71c6084e233.js", "/adhan-home-app/staging/_expo/static/js/web/dates-579b95d74be7facb462a56a05eef1050.js", "/adhan-home-app/staging/_expo/static/js/web/detective-33db989e51bc264ddffed30a30369253.js", "/adhan-home-app/staging/_expo/static/js/web/device-tests-ad8835a7519f218ff89233f6c380c5ac.js", "/adhan-home-app/staging/_expo/static/js/web/dialect-46cb620e365db4c672dff7cf116a7b54.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-08a3dc76f879c03b427762a2712c77b2.js", "/adhan-home-app/staging/_expo/static/js/web/discover-b6d972c77c62ba138dc2074fabd222a7.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-2d3c67461282d5b15cf3ccc29575f424.js", "/adhan-home-app/staging/_expo/static/js/web/duas-29bf40178d6649601468a068a2c0cd89.js", "/adhan-home-app/staging/_expo/static/js/web/edit-6a8962f08bf657334e5876b250220075.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-252bcea518e98aec7cba65fefba864d0.js", "/adhan-home-app/staging/_expo/static/js/web/entry-808728564733e965bba82105d9d76852.js", "/adhan-home-app/staging/_expo/static/js/web/events-68e6437f08ec31f1acb7466eb4ffa858.js", "/adhan-home-app/staging/_expo/static/js/web/explore-408e602875eb82ddfde8fcc45b89a749.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-9d8c168e6f3abff30e7a769be822dc34.js", "/adhan-home-app/staging/_expo/static/js/web/features-baead97597366589706db0b3f99240db.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-d713aaca4c9cdac0a8d8c15efc8929e2.js", "/adhan-home-app/staging/_expo/static/js/web/flights-eb5581485c2bbe08a20ab4f7ac199981.js", "/adhan-home-app/staging/_expo/static/js/web/focus-d06abfe5d4c62be6362950f8443ed425.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-224873a5172f4fd0443dd93ad997c6d5.js", "/adhan-home-app/staging/_expo/static/js/web/food-d6df5e2a896509645914aff4b03ebfab.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-029a7dfaf27bff048502c311cc70814e.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-38344f0e5d4e30abd84e2ee80d630922.js", "/adhan-home-app/staging/_expo/static/js/web/french-30c110e29f1cb1c41aae2cfe8ce8891e.js", "/adhan-home-app/staging/_expo/static/js/web/garden-3325c9a255ec2f739c19205a599d813f.js", "/adhan-home-app/staging/_expo/static/js/web/german-462d2070b5232638d4d1cb46fb586d0c.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-68434878d90478d7b578a01d00995d4b.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-17b978156f4430c17455028e0bd30a54.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-lists-a22913dde1b3602853aadd0384dd519d.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-14ad0808e4b677cc784278c28e4b52b6.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-4cbe9b9c7a4844fcad505bfa26be6779.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-d198a49f1b1a5db1200111e00d9eac7e.js", "/adhan-home-app/staging/_expo/static/js/web/halal-4c4b0c4d5b0e5e203958f674bf5f0a8b.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-d188b502d7b50f9ed86fcdd06ac752c2.js", "/adhan-home-app/staging/_expo/static/js/web/heart-62addb675b334731faf30a324e4f2ccb.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-ff58f4105d16daca06473355da9dfffa.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-7a56faecb4f6bad5e71b34a421760569.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-c6ced12f8d716d798807f7660a445bc4.js", "/adhan-home-app/staging/_expo/static/js/web/history-4acd67ce96e505695c0af6a488035123.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-5f690550cdf7fa0a7dbbd191c5292c14.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-4755bf5863e754fc9ff1d31dd66b5aff.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-bc228999573cf57c5e2b6fb4897250a2.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-9cae787119e291498c72256477db81a1.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-b4ebc65582557e3537ed00b7917e7f4c.js", "/adhan-home-app/staging/_expo/static/js/web/index-165ec9495f6e864008b21b67a4c3fd9b.js", "/adhan-home-app/staging/_expo/static/js/web/index-1915a8ff06057eb70a4127a84326c398.js", "/adhan-home-app/staging/_expo/static/js/web/index-1925482b2d0706464fd3a9b4ec501532.js", "/adhan-home-app/staging/_expo/static/js/web/index-1a56febdd226cce61e260f8e97b4c8a4.js", "/adhan-home-app/staging/_expo/static/js/web/index-1e120bd32d8dfa099fac4ec846aef018.js", "/adhan-home-app/staging/_expo/static/js/web/index-220bd4a328b9a0de6f29d61340456e98.js", "/adhan-home-app/staging/_expo/static/js/web/index-23b697f97abe6594cc081f0f49d08efe.js", "/adhan-home-app/staging/_expo/static/js/web/index-26ef35a91c2b82fb1ef1f22db6bc77d0.js", "/adhan-home-app/staging/_expo/static/js/web/index-2e6c0f403c34a938f2d46d5dcac37009.js", "/adhan-home-app/staging/_expo/static/js/web/index-49c57304f14f3dcc8c3ea01f56e053ef.js", "/adhan-home-app/staging/_expo/static/js/web/index-62107b351ea856f296b41aba833b7c2a.js", "/adhan-home-app/staging/_expo/static/js/web/index-69e1aadcd65da9bb71a71d1ac02e4317.js", "/adhan-home-app/staging/_expo/static/js/web/index-6a2c0e8a10d7cbdfbd6518a873df4985.js", "/adhan-home-app/staging/_expo/static/js/web/index-7271b16c80ea877a55c4836ea6458d0c.js", "/adhan-home-app/staging/_expo/static/js/web/index-75b143533fd94d787e6945eaa5fb51d1.js", "/adhan-home-app/staging/_expo/static/js/web/index-953a625fa8aa3f69482a6f15f94d8756.js", "/adhan-home-app/staging/_expo/static/js/web/index-9d7a6e4475ddec766c010dd2f43af9e8.js", "/adhan-home-app/staging/_expo/static/js/web/index-b6b244a0464f7027b67b8093774698e6.js", "/adhan-home-app/staging/_expo/static/js/web/index-c1e6b1656af4e46c94165b6c8a0a5d70.js", "/adhan-home-app/staging/_expo/static/js/web/index-e25959b1fbfbb57a9b2ecd6d7fa15427.js", "/adhan-home-app/staging/_expo/static/js/web/index-f87dafbfca246f3a2bf314697bc5dead.js", "/adhan-home-app/staging/_expo/static/js/web/index-f8c14b35f2340243f68546ffea07fdc6.js", "/adhan-home-app/staging/_expo/static/js/web/index-fbc9c8067fe33daae9a140877f9224ce.js", "/adhan-home-app/staging/_expo/static/js/web/index-ff1281d156af750094122d7978ecc764.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-b7450bf68c9739defc8e0680a69c21b6.js", "/adhan-home-app/staging/_expo/static/js/web/ink-6ba9459878b4c7290ab832719ef51fbf.js", "/adhan-home-app/staging/_expo/static/js/web/install-55971ba0dbb5151944fecda48d27c8f9.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-c7880d24128fe3528307c1824f110b8f.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-4bc81fd603adee99d13ae32a1fcf464c.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-589a63b58db47734e2356c7486f05ded.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-22a8f7028b5aaa2d0d5c4a321c9e9c33.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-d48385a16bfb6df0b5cde3342782655c.js", "/adhan-home-app/staging/_expo/static/js/web/journey-d4ae07a1f004e762f46801965b4058e0.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-e1d8a109107c0fc89c7b2a1be540a0c6.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-d3a428fd745154b590e1288ecdcd7535.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-60c49c0a48b49b8c802a512446ab5269.js", "/adhan-home-app/staging/_expo/static/js/web/kids-8e19e4d42aab806cf75073082b40a467.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-37ead3cd8a720b620556532bc60788e3.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-b7d0d50638147bae1d178983071b115b.js", "/adhan-home-app/staging/_expo/static/js/web/korean-de38c21b0fab85dced233a7fd8973fe6.js", "/adhan-home-app/staging/_expo/static/js/web/learn-a10a9371669d8c529a84324e57b34317.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-23c8a6e268a254ec81a8b6e93bdc8ae1.js", "/adhan-home-app/staging/_expo/static/js/web/library-519a7a30c5e3c56c1a7b725e31bf7b2d.js", "/adhan-home-app/staging/_expo/static/js/web/listen-76a2c9925436a32aac240aae24f7449e.js", "/adhan-home-app/staging/_expo/static/js/web/live-b436e7b5d18910a6aefcac84c60fb28b.js", "/adhan-home-app/staging/_expo/static/js/web/location-1c8b4cd8c467f558a234dbadd5b0c189.js", "/adhan-home-app/staging/_expo/static/js/web/manage-52c1a8e6170272d2822ff65cd438c6c3.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-241c1611f1671a600ecc77694e4add5f.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-983484c4f7ddaf0387348f5377452936.js", "/adhan-home-app/staging/_expo/static/js/web/me-99c1a87254c2770fd94f929ddf2f4dd1.js", "/adhan-home-app/staging/_expo/static/js/web/method-b33c6d27e6321e53d6b6a792ccf1af0e.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-0c8426b326aeb2fdf1078217d590182c.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-b36ae549317606f240a4da2367033d77.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-a1185a7fbf9ba8b498692460395a6cb5.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-53527ab831eddbe3db9b231e53a615e1.js", "/adhan-home-app/staging/_expo/static/js/web/names-8827ca4e8d2732ae997c3023552d9acf.js", "/adhan-home-app/staging/_expo/static/js/web/names-dc4e995ceb8819cd48b37d1ea2d47036.js", "/adhan-home-app/staging/_expo/static/js/web/names-watch-92110557a3c41e4d14187490404988f6.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-b4dbf1ba8c173cc83e59ab0c35f35872.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-4cf000413be62d97868dee2de9fd4d07.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-f1d79a4853dc5c61d2a96ca8212701ae.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-f4be42b8e7c2a6f3d0211480e1c77f48.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-7f66ced7329fd9d9f6fe725a631faa2a.js", "/adhan-home-app/staging/_expo/static/js/web/packing-88747a4f94e1bc7c45affac96946c966.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-9d76345f6c09fda7d686f80a61655dc3.js", "/adhan-home-app/staging/_expo/static/js/web/persian-5106e37e2d28094707fc5154c083babd.js", "/adhan-home-app/staging/_expo/static/js/web/placement-09f887abf2d26f54b872601570a36356.js", "/adhan-home-app/staging/_expo/static/js/web/placement-75370d2387a06fefa3c32f35beae42ff.js", "/adhan-home-app/staging/_expo/static/js/web/places-40876c106e3b126ffe6a490414ba8d4e.js", "/adhan-home-app/staging/_expo/static/js/web/plan-0b03a51e546e01efdffbbd8ee3787c17.js", "/adhan-home-app/staging/_expo/static/js/web/plan-ef89a4a53e4d8f53bca7b4fa9c5bbcc2.js", "/adhan-home-app/staging/_expo/static/js/web/plans-95e1a9cefa6675d58d17dd103c2799e8.js", "/adhan-home-app/staging/_expo/static/js/web/player-189a0741243e48d2d33b509a0536d982.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-2cd5319e65778cbc7fad2fe5c85b1987.js", "/adhan-home-app/staging/_expo/static/js/web/practice-82aabb9bdd5b6384c4b77ddb1edfa667.js", "/adhan-home-app/staging/_expo/static/js/web/pray-now-257152e0b02bc9ed6f31b0b93a2c1bb0.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-17bbbfbcb51789be594e792060ee6184.js", "/adhan-home-app/staging/_expo/static/js/web/premium-1428fbe83f0eb39955e83135e95948e2.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-0cf9f317e9a8403ff9e7f27b38dd7d5c.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-27cf9ab46d35cfc7941f456c704ef1d5.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-dc429834b55b671be09018810a4eb001.js", "/adhan-home-app/staging/_expo/static/js/web/protection-0334b2929e5de966d22b5d38c75f3b28.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-f0da3494ccc435f476d42f2f9791c546.js", "/adhan-home-app/staging/_expo/static/js/web/qada-75db94c7cef08accb48deba95d884e79.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-b04d673b063e55db4fd7eaae9356d155.js", "/adhan-home-app/staging/_expo/static/js/web/questions-85004af1101e4b087152402fb07928dd.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-534e658075a2ea6edc7ed7aa056f23af.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-2fb4d024826709d95dfd4b820a4281ff.js", "/adhan-home-app/staging/_expo/static/js/web/quran-efdf07cdd779dec11402ae9a23e845ba.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-9a721ec1f9d3319293ad4c52c05b102e.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-fdc5f1868650ac6fbf52152de759ecf1.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-9bc028d5d318197361f5db36c57946a3.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-3bb3b07bdf4c3e3c1d9b2190310fd55e.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-07a62606d2938a165435b36151da3e04.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-60d99bc9f7c30f8f592ce28b3488817d.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-2504113c3b704dde56a8b09d975dbeed.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-63787fae06d7449d005ffdb05991dd22.js", "/adhan-home-app/staging/_expo/static/js/web/record-8da1d2b38551c9531e28d62be97dd42e.js", "/adhan-home-app/staging/_expo/static/js/web/relief-5366c5fbe02a2bb07d8b457f63eb72ed.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-c3d5d39289da00d43e36c1767b1b7810.js", "/adhan-home-app/staging/_expo/static/js/web/review-694fbd7e7bb6f5f53e93526521107573.js", "/adhan-home-app/staging/_expo/static/js/web/review-9bcb90aa7cc553b44ac5fc2fb3e75010.js", "/adhan-home-app/staging/_expo/static/js/web/salah-aba616ef85d6161bc2407c1e53d2e6cd.js", "/adhan-home-app/staging/_expo/static/js/web/saved-f64b6985046d84b570191bd397e70a56.js", "/adhan-home-app/staging/_expo/static/js/web/schedule-f40d7168ff86ee98d3a9978c61b923e0.js", "/adhan-home-app/staging/_expo/static/js/web/search-2f865ec8b8b1ed5788dbd2015bde7adb.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-8cf4f079d1a26be70f83c918d2c6531b.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-9c7d4bb4852d02a130b939a0f74003d2.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-cacf2b04851a8eedd1852aa0f01703ed.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-0c81f2c43c1de91d4fe6cf9906413c95.js", "/adhan-home-app/staging/_expo/static/js/web/settings-a77c33d7efecf4345f9e165464a7179f.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-cda965453a46c25651f1be57e4dd0fb0.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-a3fad9ea006003850c2354524c1e63ad.js", "/adhan-home-app/staging/_expo/static/js/web/signs-593c393aed6d9422e0fdce8a260638d0.js", "/adhan-home-app/staging/_expo/static/js/web/sira-92bb66c757bd6fe02dc20db2ed722bd2.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-d37eb6c0e26510a1f938a6daf7237df8.js", "/adhan-home-app/staging/_expo/static/js/web/sources-d7a825e43f35d5d1715d513332c305e6.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-a1b27fc5465036da5fec152dbdbbf9e2.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-1ae9b1d798a0fd642760192ef87a4e9c.js", "/adhan-home-app/staging/_expo/static/js/web/spell-7cf14364659012727d7fa4a0acb41a8e.js", "/adhan-home-app/staging/_expo/static/js/web/style-6730349be736cd3d6cf45c8790896110.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-85c0ddec18f1c1d871dc374a03458413.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-f1cf3ef9f3e9002fe0fb60ca028f2076.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-031f244806255b0044dc9522efb87a90.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-ca60a0a7683f796bd3c159a638d66c0e.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-24aaed393691ef463ebfdbb68e9f7c58.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-86a71b6d6d89d56b74012da5445e56ce.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-125bff46686eef6fe1eda0ed8b0599de.js", "/adhan-home-app/staging/_expo/static/js/web/ten-3072678d869dae81c0faa2a7bde09a80.js", "/adhan-home-app/staging/_expo/static/js/web/terms-759cc71c292c59b29b8c943537e0313f.js", "/adhan-home-app/staging/_expo/static/js/web/today-8dba434b3a92b0165d8cd88e085623ac.js", "/adhan-home-app/staging/_expo/static/js/web/tour-028e995f74d50478b5799510537fd893.js", "/adhan-home-app/staging/_expo/static/js/web/travel-3c47409058b065fee46bde4cbb377606.js", "/adhan-home-app/staging/_expo/static/js/web/trip-a42cdbe7e48accaab6f9da22405ef7b5.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-58e42de76bc7d28beb7f628a84c5d741.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-3c9764610b2dc095b804ab32dd74d870.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-23450deb37de0d56ef8e63b0a05f0f5c.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-call-78f6864fbf391124538aead34c6a9e83.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-3e6ba74042fef04fa8c59dcb8843c1f0.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-4bcd142a25f2ee053dc173aed65905da.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-126610e6f00a1a4f3bdbb7fbd6258ff3.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-d3b50af6218af5d953dae2b4bcdb3985.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-eb20754e9e3092f63d7e28d4ee7882f2.js", "/adhan-home-app/staging/_expo/static/js/web/variety-e026ecf0b96468b097823888514f73d4.js", "/adhan-home-app/staging/_expo/static/js/web/visa-8fcb6402a2fde05eb0be203f0f382cc7.js", "/adhan-home-app/staging/_expo/static/js/web/voice-04f66d109c00bd3976df3471b0106070.js", "/adhan-home-app/staging/_expo/static/js/web/voices-e8146b4e3e8b31462d06248ae337dbf4.js", "/adhan-home-app/staging/_expo/static/js/web/wake-9b5a27c9c625752875f10374d7f6c1f9.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-aca94ed589c3cb348ac808f59a1e57e8.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-8c5253c0bbe4a403ad5c77e8a42e99c1.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-e4e2bb128b0519f02c243f9a8f18ee75.js", "/adhan-home-app/staging/_expo/static/js/web/what-works-7950498ea03512ac57c6cac567e0dba2.js", "/adhan-home-app/staging/_expo/static/js/web/widgets-d2ace2c62670a9ef0f3627831b1f6b6d.js", "/adhan-home-app/staging/_expo/static/js/web/women-4341affbe0e086877d0cf24852054029.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-3b5778366b46de83c2f359ed1e64949c.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-fe9576ac485ffd79517a3139b0ef7731.js"];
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
