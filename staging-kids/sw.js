// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-kids-v185-18';
const BASE = '/adhan-home-app/staging-kids';
const SHELL = [BASE + '/', BASE + '/manifest.webmanifest', BASE + '/icons/icon-192.png', BASE + '/icons/icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

// Hashed app files and fonts never change, so they live in their own cache that survives updates:
// after a new version only the files that actually changed are downloaded again.
const ASSETS = 'adhan-home-staging-kids-assets';
const KEEP_ASSETS = 300;

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      // Only old app shells. Saved books, voices and audio live in their own caches and must survive updates.
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('adhan-home-staging-kids-v') && k !== VERSION).map((k) => caches.delete(k))))
      // Old versions' files pile up; keep the newest few hundred.
      .then(() => caches.open(ASSETS))
      .then((c) => c.keys().then((reqs) => Promise.all(reqs.slice(0, Math.max(0, reqs.length - KEEP_ASSETS)).map((r) => c.delete(r)))))
      .then(() => self.clients.claim()),
  );
});

// Every screen's code, listed by the build. After the page asks (see index.html), the files not yet
// saved are fetched one at a time, so screens never opened still work offline later.
const CHUNKS = ["/adhan-home-app/staging-kids/_expo/static/js/web/+not-found-93f9a3bf7da7b084074e14de7c19ac82.js", "/adhan-home-app/staging-kids/_expo/static/js/web/GoogleMap-d422f49c1bda65247aa5012e5885ed8b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[ch]-8d0decdc1b7e604a825023656c71acad.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[ch]-dc6dbc4c32244fea39c51ff871e50de3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[code]-8bc28274ff5d424f6f0be8be9a4dad41.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-00994c7cdaf6cee1626edb8bb6af3e61.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-0704018ca4fe6ab4c2a37c4875a431ed.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-08ef79ccd23a247bd28c4a36c7f0a074.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-18331e82098ced8ce515df5c54476c19.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-29ee30acaff01924d908b91ced01e2be.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-29fc7ae3001afae038bb4528e11e9144.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-64ce051de3500b03f25cb41755a45ec7.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-663d01127293ef47a0a8664bd002098a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-77b5330dd4c86d894fe5a10bdd97349f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-7ed72309b9ed7c64a92067e4cfe62bf2.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-9dd33cd65073ef2ab42dbe003e22ab70.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-c05fe00c2f7c8e4ef41e3197be72937c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-cec7b20bdbbbf392f03cf120c030f318.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-f90ec0fd0ae321e2d0de20f526b043b1.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[key]-9c61a4e25677903221c226813a404e9b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[kind]-11df15ee06505802c6d94137f08112ee.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[lesson]-2ab3cf31f9e958d8def976f221890c38.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[lesson]-9f2d8dd39ad58f99da591e5b865ac45e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[n]-049c1eccce30266f64a910fbaa38d189.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[page]-d02f13c84bb28cd9bccb4997d23f870c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[page]-f1380459d542a0af9fb51665ddd20976.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[set]-54492753ef8041f474cbedf872e6f35e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[surah]-058cd11f0929337f448b2f4384b50cc3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[surah]-09664e9c84b88ae29cd5a6125c210579.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[surah]-0f739f3e6512b669f899472b26f2084f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[surah]-473556fa32b6f3dc4183817ff41404d8.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[surah]-6aaaeaf2eb023173574d0670d2a64af3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[surah]-bb9b32025d21f9ffa98a300c07ce7576.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[surah]-ead033e88388243fdfdb988e2b2a7839.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[track]-bdfb8c090553652d90c70ce671129717.js", "/adhan-home-app/staging-kids/_expo/static/js/web/__common-ad0f250f19a658255b24688b5409c515.js", "/adhan-home-app/staging-kids/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging-kids/_expo/static/js/web/_layout-0737f080f520a7fee57659ff4f5811e4.js", "/adhan-home-app/staging-kids/_expo/static/js/web/_layout-7fd317ab9c30df4d318fb532f5d9678f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/_layout-c4e6bdfbee6f012916aa155dce2a4c9f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/accessibility-6ff62878b1640fa0b78a337cc2aff264.js", "/adhan-home-app/staging-kids/_expo/static/js/web/account-59b329d399664460b3297f981dad3c3c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/adab-ab5587e952284982b81c15ff1c284abb.js", "/adhan-home-app/staging-kids/_expo/static/js/web/adhan-now-7f0d205558ac743f7e0064b897cbcb84.js", "/adhan-home-app/staging-kids/_expo/static/js/web/adhan-review-8de8696f10ce6627891dc19547f7c49d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/admin-5b9a08d6a23479b7b1bb891c5ef5ea4b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/app-lock-0ea2225170db51217707fddc84a8bce7.js", "/adhan-home-app/staging-kids/_expo/static/js/web/aqidah-6f34eec62958e73392092876fbd49f9d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/arabic-word-a24dc4e25b7c8d6bfaf220454c551018.js", "/adhan-home-app/staging-kids/_expo/static/js/web/around-66e22cdd7d599ba2c77a63634fb4fb2a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/ask-4e5b3d8a28297493039d88d23e96a790.js", "/adhan-home-app/staging-kids/_expo/static/js/web/audiobook-ce9dc5e9a5d359fd3ab37a9fa1cd38be.js", "/adhan-home-app/staging-kids/_expo/static/js/web/ayah-gate-070e0ae6f100eba384b539297e01a69c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/ayah-lock-3d5322f0728d2464025dae09615d7ad9.js", "/adhan-home-app/staging-kids/_expo/static/js/web/bengali-35dfe7b08e514ade42d16329ca417359.js", "/adhan-home-app/staging-kids/_expo/static/js/web/book-2090d4c82e3045fd90e61cf556090367.js", "/adhan-home-app/staging-kids/_expo/static/js/web/bukhari-e717d75ed706d549ace610cc15fbe71e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/calendar-cf5708c5f6bf54d7d99117c478caaf22.js", "/adhan-home-app/staging-kids/_expo/static/js/web/caliphs-abcbd5bd4bb202c291cc1582a35faba3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/caliphs2-8f63f658c0f713cc16778040d6772adb.js", "/adhan-home-app/staging-kids/_expo/static/js/web/cards-084798d11ed64c45995dadf72342ecba.js", "/adhan-home-app/staging-kids/_expo/static/js/web/character-5b436312373780ecb683df0eb6ed0bb3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/chat-0dfcd7cc0d6700b62d86a8532d782f12.js", "/adhan-home-app/staging-kids/_expo/static/js/web/chat-d91d2dae9b3137bb15cc5c1dc103173e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/check-482fcdc2b77995713eaa8fa128c2c87e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/checklists-d7915a34fd9f7c9ff93ad1829f7a8078.js", "/adhan-home-app/staging-kids/_expo/static/js/web/claim-09deadd22868e5a3f8b376673f5cbbf9.js", "/adhan-home-app/staging-kids/_expo/static/js/web/collections-9aa24957c5127105e3ac07b38e121b51.js", "/adhan-home-app/staging-kids/_expo/static/js/web/companions-e9339e6ba772912bb674645433452292.js", "/adhan-home-app/staging-kids/_expo/static/js/web/consent-0f7c811c2d82a85fee777a5709484bc4.js", "/adhan-home-app/staging-kids/_expo/static/js/web/constellations-fde6c23de52ede386d741897a31b25ff.js", "/adhan-home-app/staging-kids/_expo/static/js/web/costs-2257faa58e43d27da9dfd5f273af58a5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/counter-fa21ecccc5b6f7b980823161c3a6121d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/dates-9735175932afacd14bdaf8279d913f70.js", "/adhan-home-app/staging-kids/_expo/static/js/web/detective-c5e56fc5d1bb2aec0b1e8007382b054d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/device-tests-64b99249eaec43791a5e57501b8efb19.js", "/adhan-home-app/staging-kids/_expo/static/js/web/dialect-a2b4381fadfcf65562f118aa5fcf03d1.js", "/adhan-home-app/staging-kids/_expo/static/js/web/dialects-03a2d3009da434df3af4c87033430cb7.js", "/adhan-home-app/staging-kids/_expo/static/js/web/discover-e22d8c34fa31e5fa95c6124a83a6b97e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/dreams-ee8de75d3e4efdb2f3918a94efb15658.js", "/adhan-home-app/staging-kids/_expo/static/js/web/duas-c5a26bfae448155639c0c544b83079b5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/edit-d8d6d980f492ad1b56479a9110ffc28a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/eleven-37de30f9bfd0a3f9c66cd40eb5182dc9.js", "/adhan-home-app/staging-kids/_expo/static/js/web/entry-67f2859c1a62048008cf3fb3d54865f4.js", "/adhan-home-app/staging-kids/_expo/static/js/web/events-6e1cd0224a13cb47fb61c734e7336912.js", "/adhan-home-app/staging-kids/_expo/static/js/web/explore-1819aa30599679124d46dfd23f5f6246.js", "/adhan-home-app/staging-kids/_expo/static/js/web/fajr-alarm-0995cb37db53ebcd4ffccc17e642d40c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/features-3b03da458f5e1d5164f2e9cbe5765d15.js", "/adhan-home-app/staging-kids/_expo/static/js/web/feedback-2d693f815aa45e66e2c403b6e7316bab.js", "/adhan-home-app/staging-kids/_expo/static/js/web/flights-83159cc9cfc4f0775b3f00e4a2909686.js", "/adhan-home-app/staging-kids/_expo/static/js/web/focus-39a56039f869be40740bf5ead2139ba3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/focus-guide-a2b9f6f4dd839e8d6988c0c92ffc1fd2.js", "/adhan-home-app/staging-kids/_expo/static/js/web/food-58edeec0fab2f48a01149a199a701ef2.js", "/adhan-home-app/staging-kids/_expo/static/js/web/for-mosques-6b87a3f0e48d9a8df65c90ccfb895e85.js", "/adhan-home-app/staging-kids/_expo/static/js/web/fourimams-886a15af3e207cbd6715055fa757f9e0.js", "/adhan-home-app/staging-kids/_expo/static/js/web/free-books-d94879274473b0a5d2fd36caa5e0b660.js", "/adhan-home-app/staging-kids/_expo/static/js/web/french-36224104dd545f85bbe695dde96b64d4.js", "/adhan-home-app/staging-kids/_expo/static/js/web/garden-05e54594a37845a68999b4f9d77615a8.js", "/adhan-home-app/staging-kids/_expo/static/js/web/german-e3adbfd1bc1cd3a5ee7b5f69bccf571d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/glyphs-2b9abe8d94c645866b3d7393eb255c2b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/guide-de157eae9512067e5668920ff5b04b47.js", "/adhan-home-app/staging-kids/_expo/static/js/web/hadith-c86fc31e5780dfee646b4421017fb4b4.js", "/adhan-home-app/staging-kids/_expo/static/js/web/hadith-lists-161df912aeb836b7c3c8be2a42a20a9e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/hadithbooks-2b984709c58a407190d3447e8675542c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/hajj-49cf2df0e9516f77e08979d88e7ac705.js", "/adhan-home-app/staging-kids/_expo/static/js/web/hajj-bf142ae0fe68d173945e76ffbd1a3d7e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/halal-f3e88f974dc12ff5c2a90105e8c8526c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/halalmoney-02192d659b88c44cdc6398f883b7ae03.js", "/adhan-home-app/staging-kids/_expo/static/js/web/heart-1efa589f1e8d0cb55b8b4ada7a659c3c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/hereafter-7a0751b3984e85f80ecb3224abd5d128.js", "/adhan-home-app/staging-kids/_expo/static/js/web/hindi-a437b3061d1060aa0b3c1faf79d31ae4.js", "/adhan-home-app/staging-kids/_expo/static/js/web/hisn-3b1a4a70d4e941136f3cc924379988e8.js", "/adhan-home-app/staging-kids/_expo/static/js/web/history-96352751e7b6ea19df30514b8201d4ab.js", "/adhan-home-app/staging-kids/_expo/static/js/web/holymasjids-cc2d401602fdde5f8b8cbb42a93f14f4.js", "/adhan-home-app/staging-kids/_expo/static/js/web/html2canvas-pro-e0ad3e71baad0d56ebab5347a578b0ca.js", "/adhan-home-app/staging-kids/_expo/static/js/web/icon-set-0c60b4d022927aac9cd3f7620722b808.js", "/adhan-home-app/staging-kids/_expo/static/js/web/idioms-3b12dc8e084902bcbefc11130128bd36.js", "/adhan-home-app/staging-kids/_expo/static/js/web/inbox-ebbebb509f522d4d0c7ba204a9dbce3b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-06f744abe9014ed8b30d3ad8ec725003.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-0b49e88120809593970bb82a96b163a6.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-0bfdd01d2e926477f2cb1d8a77e85b5b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-1a074101084e4010e97db0a84dd94610.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-27969fe956b633d2c7294805fad1ee2f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-3668231a2747fc874a89d1066c46f979.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-46a5599cd6043be7f57fcf35b0925044.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-51d41c6deecff464bbd159dcc9f1846c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-675468476378d7cc65c611f8f7205dc3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-8128f03f99445b15932f95f6e4442b5d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-835d55e3ff0010147f35e2a104f071f2.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-85913c5f2390f9ca944fdd59eecff7fb.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-86e50ada69fa8cdd49213f53e9bd3bc8.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-95cef3be20a2dc89db653467a54a7a91.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-97bbc8b57b9a4ea3474a66fbfe2c3e34.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-ac68c1b7d14a491444c2aa21f9e07472.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-b09c9073b4a0ec279dd47c59ade978d1.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-b25ddc32653936bbc42196fd9732f7bd.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-b67133a84050bcd3b498ec459fda7421.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-bde69772d445fd16bb1082ce55a9cf7c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-bdfa444354a5ad8ba12843c905a44514.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-bff412a249c9b557e02b95b6ca74109e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-cd93731a25b0bb28a4e936abff87c8c0.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-e3acc44d7d8e335de7aa8bdacb821d94.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-eff45cbb5b77b57d04de5b6f0c11ff5c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-f53f5024e3927fbb1e12bba9bed9eb74.js", "/adhan-home-app/staging-kids/_expo/static/js/web/indonesian-7feb0b18179ab02b906748f0e7d5264a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/ink-ca7e8baea353c9b963a3a5224402361e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/install-915c3132a5786720775c95409d539b01.js", "/adhan-home-app/staging-kids/_expo/static/js/web/integrations-e2ca51d37b1166eb521b380e549a6fdf.js", "/adhan-home-app/staging-kids/_expo/static/js/web/islamicyear-46394e4098cd5efa8139034f70b470de.js", "/adhan-home-app/staging-kids/_expo/static/js/web/itinerary-f88904195b588265f21b958b6ed2cfe3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/janazah-c559a3a890ea124ed707c3da7e3e21aa.js", "/adhan-home-app/staging-kids/_expo/static/js/web/japanese-6a517e19e2c5ff0da17b06fac86c04d1.js", "/adhan-home-app/staging-kids/_expo/static/js/web/journey-82d6f314bcdcea56c954825b14684ce8.js", "/adhan-home-app/staging-kids/_expo/static/js/web/kalimas-b03d887167c7c28158b675695da30660.js", "/adhan-home-app/staging-kids/_expo/static/js/web/khutbahs-e3cb1f04268a68137f07109ce61d2fe2.js", "/adhan-home-app/staging-kids/_expo/static/js/web/khutbahs2-5438093de6ccddd5f8f3568d6c9ea52c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/kids-1dad56e90bcfef23e21e666da92e4776.js", "/adhan-home-app/staging-kids/_expo/static/js/web/kids-parent-8f72edb24b8770f61559d1ef75f68326.js", "/adhan-home-app/staging-kids/_expo/static/js/web/kidscompanions-42120d3afdaeeb5023f9c3ead0bfee91.js", "/adhan-home-app/staging-kids/_expo/static/js/web/kidsprophets-41184644375ed7d6a50dd8da4f4a953b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/korean-b920d570b749ecff75927a2a4d22f107.js", "/adhan-home-app/staging-kids/_expo/static/js/web/learn-55a82ac39b14cc63448ee2ca0d70f2f4.js", "/adhan-home-app/staging-kids/_expo/static/js/web/learn-style-9b52d658201c51c18a1c3b1ddffc80d2.js", "/adhan-home-app/staging-kids/_expo/static/js/web/lesson-9baccc119a00230776d02a249e2cc507.js", "/adhan-home-app/staging-kids/_expo/static/js/web/library-2be5dc59e79df3030b74306943cf7e7c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/listen-31dd2b33cf5e87050c816e46ffa3d282.js", "/adhan-home-app/staging-kids/_expo/static/js/web/live-03a640bd69bafa4d2e54a28a16c670d9.js", "/adhan-home-app/staging-kids/_expo/static/js/web/location-c813efdc1874ad913e2d53bb573399ff.js", "/adhan-home-app/staging-kids/_expo/static/js/web/madinah-fb3ec83745fb29d3dfed508a8f07a725.js", "/adhan-home-app/staging-kids/_expo/static/js/web/manage-f1b4cd8e4e7a33863d7132af37985fd1.js", "/adhan-home-app/staging-kids/_expo/static/js/web/mandarin-c9b1a9a367f13c0514e5c74622a437f5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/marriage-2f444b9cfcf883c26f70b770f747143b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/me-549fcf7c5200b386bd794a2b916fdc82.js", "/adhan-home-app/staging-kids/_expo/static/js/web/memory-7c615e242b93fce691b3cabf3e171289.js", "/adhan-home-app/staging-kids/_expo/static/js/web/method-89fe1b424e00909003c8e824df2522da.js", "/adhan-home-app/staging-kids/_expo/static/js/web/mictest-d93addb4ee1aa3f23ad85852fe38de2d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/mosques-439d527c51528be71a2d4984c696a288.js", "/adhan-home-app/staging-kids/_expo/static/js/web/mothers-567e857dbc9edc7899c2a3aae787dfac.js", "/adhan-home-app/staging-kids/_expo/static/js/web/muslim-f4bd20f607b3d475a0ca96900b9f85e6.js", "/adhan-home-app/staging-kids/_expo/static/js/web/names-5977e7b9b38ec747a7c8ad7924be013e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/names-cb18b392d69ae5c2a1886d34e9473149.js", "/adhan-home-app/staging-kids/_expo/static/js/web/names-watch-2b0a66a629aa6da2c7462e8bce6f399a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/narrators-314a6a87517b80d319513ea05dac35db.js", "/adhan-home-app/staging-kids/_expo/static/js/web/nawawi-0939a3f907ccf4ab1afd5f8bb2a25e1c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/newmuslim-5729cc2ff929939bf3571cf520195844.js", "/adhan-home-app/staging-kids/_expo/static/js/web/notifications-35d11091edaf2808b30641ff48624298.js", "/adhan-home-app/staging-kids/_expo/static/js/web/organizer-572b18ea86fc759d1ea168ba2a07fece.js", "/adhan-home-app/staging-kids/_expo/static/js/web/packing-2730912ecdc4538e7bc57cb473d863d7.js", "/adhan-home-app/staging-kids/_expo/static/js/web/parent-2ad981f94b4d29b11f820d76529f34bc.js", "/adhan-home-app/staging-kids/_expo/static/js/web/parenting-564de452c55ec514acb89eb258aefd0c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/persian-27d82a9e08e8556bb2da3ae05ccee643.js", "/adhan-home-app/staging-kids/_expo/static/js/web/placement-21244faab447b609eea839cd2efb6d24.js", "/adhan-home-app/staging-kids/_expo/static/js/web/placement-cd864dd6f637fd8b80450d088895680c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/places-5db1242350632b237481d10f54ccd0ef.js", "/adhan-home-app/staging-kids/_expo/static/js/web/plan-5f575ae91a122c59e65fe41b957f699c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/plan-ba48f1c31f9d5887dc98cf835f6d70e0.js", "/adhan-home-app/staging-kids/_expo/static/js/web/plans-a7fa9f7b522e46396f5a2aca923481e9.js", "/adhan-home-app/staging-kids/_expo/static/js/web/player-7d9e915819706599b10d129333a1f603.js", "/adhan-home-app/staging-kids/_expo/static/js/web/poetry-3aa81da6e8d56c1efe2addcf71feadbd.js", "/adhan-home-app/staging-kids/_expo/static/js/web/positions-c1913fded46a330a01a991348bb6e46e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/practice-19bc2321dafec2959973992ec4fc78a1.js", "/adhan-home-app/staging-kids/_expo/static/js/web/pray-a0cbc6706b3af2b3aa87b71fb25c5322.js", "/adhan-home-app/staging-kids/_expo/static/js/web/pray-now-071bdb1dc878021dbbbc07838cfe56c8.js", "/adhan-home-app/staging-kids/_expo/static/js/web/prayer-guide-3fc4bb900fa59a95332e735d78b7334d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/preferences-d01c740acbda173cd229d80ca24842a3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/premium-5ec20a543c7d1f450b50ef927e89d5e7.js", "/adhan-home-app/staging-kids/_expo/static/js/web/privacy-425c4f838521bd46ede44461cdb717db.js", "/adhan-home-app/staging-kids/_expo/static/js/web/prophets-1684a6bae0756231e33ba00cfd7d12a5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/prophets-cdfc5b479876e40a8a44c869abe17512.js", "/adhan-home-app/staging-kids/_expo/static/js/web/protection-60e7d32db5ce87308eae5806bbe4d2e3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/punjabi-1d2768d734d727e5733704fcd66d7571.js", "/adhan-home-app/staging-kids/_expo/static/js/web/qada-15d1dff4149b2204c846ab6dfcae13da.js", "/adhan-home-app/staging-kids/_expo/static/js/web/qibla-add56af9aeacba6f27a2a960c43f921c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/questions-b4e3f6bfc771038d3792c2967c6030ef.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quiz-852fa7ced742757710715147af25758d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quran-146094fb35b9847f10d4eab2b5fb1328.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quran-2fbb76410ef1ec95ba6692aaf3d8e307.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quran-downloads-efeb0d9b5979c79243c93cfb926c6298.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quran-garden-e0af3e40670941590764bbf21b68c31f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quran-history-864f798aaed52d34aa87eed9166f2328.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quran-reminders-62af344c4bd4fe999d05d09a2793955a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quran-search-e7d88c473144121113dba60d001fa07e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quranduas-88d11127f7b7d7047cd9a1fd91fcebc9.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quranhistory-09e20476aec1dc29621cf4685e30207f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quranstories-4d08e7ba311ced805674509a387a56f2.js", "/adhan-home-app/staging-kids/_expo/static/js/web/ramadan-99407a2c2a4c1ce5950c59395a836231.js", "/adhan-home-app/staging-kids/_expo/static/js/web/ramadan-b0c49ab5f735bfe864054c5f04132a1f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/record-e76a50d8e1c442715a323efe9d120037.js", "/adhan-home-app/staging-kids/_expo/static/js/web/relief-88976ad2fc78bc7f60a82b1cebf7a53f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/repentance-74bf0675d60870efd56c2a6697ef0c22.js", "/adhan-home-app/staging-kids/_expo/static/js/web/review-709d039956ffb1db0449cdea1bea2da6.js", "/adhan-home-app/staging-kids/_expo/static/js/web/review-94ed17453a11357747e12e5c2187ae8d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/rules-3a2d5aca79e58fc730b28d05a98744ad.js", "/adhan-home-app/staging-kids/_expo/static/js/web/salah-2eb0b95055786fe8cee9c5e88c895c84.js", "/adhan-home-app/staging-kids/_expo/static/js/web/saved-778f18b437c96bc843fe21f635036e73.js", "/adhan-home-app/staging-kids/_expo/static/js/web/schedule-a9e651f2b6cb2013d5cd0dcc95f6eb71.js", "/adhan-home-app/staging-kids/_expo/static/js/web/search-a24f565a7ac0db5112bc62c15421f636.js", "/adhan-home-app/staging-kids/_expo/static/js/web/seerah-bf17fd412f08820130037edc4da65f6f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/seerah1-8d96039fc88edd3b1f1046062491ecda.js", "/adhan-home-app/staging-kids/_expo/static/js/web/seerah2-4b4319092f9cd679f3f02b1ce81cba94.js", "/adhan-home-app/staging-kids/_expo/static/js/web/selftest-fabf3f0169185447ba3800e653ee19f9.js", "/adhan-home-app/staging-kids/_expo/static/js/web/settings-07e6758c0c1f85b986db81fc8ec62423.js", "/adhan-home-app/staging-kids/_expo/static/js/web/setup-552f1cbbc4b9f403c475655bc724d9a9.js", "/adhan-home-app/staging-kids/_expo/static/js/web/sheetScenes-34c3a25a18908675db73ac1dd554b919.js", "/adhan-home-app/staging-kids/_expo/static/js/web/sheikhs-862d73145f7ddaf9ce1f7d0ab163f893.js", "/adhan-home-app/staging-kids/_expo/static/js/web/signs-41c64eca8338a38829161b50a829e0fa.js", "/adhan-home-app/staging-kids/_expo/static/js/web/sira-3d85e5837406450d56f6b1819674e08c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/sky-7f54ea091b440caaebd438b6f2c6b8d8.js", "/adhan-home-app/staging-kids/_expo/static/js/web/sleep-2a1db38e7d174197e52fdc03cf59e7d9.js", "/adhan-home-app/staging-kids/_expo/static/js/web/sources-994d69ae772b7bfe87e44ea00eaef8a4.js", "/adhan-home-app/staging-kids/_expo/static/js/web/spanish-cd29b7b2dfb8fcfae30e9f7482928430.js", "/adhan-home-app/staging-kids/_expo/static/js/web/speakers-0f86edff71d22eb62335c04efafb8c72.js", "/adhan-home-app/staging-kids/_expo/static/js/web/spell-6ec4f3169449b9a72942d413146b955a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/stars-7bef5feb5c249c3e70e748c3a1963a86.js", "/adhan-home-app/staging-kids/_expo/static/js/web/start-7a68a8a9e4679a3e230ee465e93208c8.js", "/adhan-home-app/staging-kids/_expo/static/js/web/stories-0974cefd82fd489484c009b9c919eabc.js", "/adhan-home-app/staging-kids/_expo/static/js/web/study-1fdd56a1ae03d72e6663e5598d6b495c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/style-d24325bb99a033901e023b0e6c725791.js", "/adhan-home-app/staging-kids/_expo/static/js/web/sunnahday-c7be9cce87e8f34cc5d00388f2eff02f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/surahs-6b265ba87a984319fde9ace1c6e88c2b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tabiin-3960040c50a92f3450630f644e8264d4.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tafsir-2079ee8c8f115d4a10b061943df6af30.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tafsir2-a3df7720bb674ced5f136f5025cd053e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tajweed-4e307753c25357cbfa0636c1d51302e8.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tasbih-2510b0ebac0b698f09cce27b677fc99b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/ten-679d09f8fc62254dc06d5c2e67dff042.js", "/adhan-home-app/staging-kids/_expo/static/js/web/terms-812cfa6494218af825581a8f12818594.js", "/adhan-home-app/staging-kids/_expo/static/js/web/today-c0767f0621a07f580e41428d0950d213.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tour-e0792800ba984acd96d3bfac09ae4050.js", "/adhan-home-app/staging-kids/_expo/static/js/web/trace-84147d29ad67cb0cdfae56fc4ff5197a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/travel-8b6440815441b1ca7753814b0d6fe69b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/trip-6b3afe2eb69f6a28d998bedb7d69661b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/trip-planner-641c5efc5326dd1e041a32c4c7df0abc.js", "/adhan-home-app/staging-kids/_expo/static/js/web/turkish-b5eb8b35061ea934c8aa2c72a5573c6f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tutor-call-a476a3ee48e33eb2125a6c72062e5d94.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tutor-d295cd44d77dfa339fdd3afc17f2c8b3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tutorials-401671f0c9ec273dbe23f252533ca7ec.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tv-3e3994f81d9dc6a050ef8663db4610bd.js", "/adhan-home-app/staging-kids/_expo/static/js/web/unseen-43b127568fe63a872047e2c7476dabb4.js", "/adhan-home-app/staging-kids/_expo/static/js/web/urdu-5c540555cf9f663c1825f3604f2e1977.js", "/adhan-home-app/staging-kids/_expo/static/js/web/urdu-evening-5749a2a6bd065636ca77959a7d03a22a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/urdu-game-2169501cee643533c6be2d12b7475b37.js", "/adhan-home-app/staging-kids/_expo/static/js/web/variety-24ce94f2afb219821e50a61074f65b98.js", "/adhan-home-app/staging-kids/_expo/static/js/web/view-3d-04bc871ddc511c9b309a138c1bc9a32a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/visa-419e563701776dcc28ccb4291bc038d6.js", "/adhan-home-app/staging-kids/_expo/static/js/web/voice-4bc6028b3aa33e3ecc5e87b5ed7121ee.js", "/adhan-home-app/staging-kids/_expo/static/js/web/voices-29b2e41ccb78c25e19396b6bd6d8c201.js", "/adhan-home-app/staging-kids/_expo/static/js/web/wake-abfae620a01b7c3745040f3a0372af95.js", "/adhan-home-app/staging-kids/_expo/static/js/web/wallpapers-2915200848fff2aaf26da2c5151d1c9e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/welcome-8eccbc92a1f4d6443efc6a8380a4984c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/wellbeing-84ca8bb826a1a8c54ed3b471ab19b93f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/what-works-a0a1e526d4b9e05480c3900d086cf8a3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/widgets-1e1598fafe0e8bdc6751669ae7203fd5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/widgets-709e45f3d7681af711b50cd00251fd63.js", "/adhan-home-app/staging-kids/_expo/static/js/web/with-me-281e5c4426a98d53cc1a17fe000ea1f9.js", "/adhan-home-app/staging-kids/_expo/static/js/web/women-0df9314aa200205865fe1dd91d6c4f8b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/wudu-8eb15bd4cf318bc7e26c980debdd817e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/wudu-guide-74ee4592dd7fcafd53e90d57ae25227b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/zakat-14826c9d863b36fb1f801cab07beda06.js", "/adhan-home-app/staging-kids/_expo/static/js/web/zakat-6b058abf8a66a7a6bb1ccfb4256db3c1.js"];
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
