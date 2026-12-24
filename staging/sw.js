// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v185-13';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-128f80499fc7ac5b6fb6508f8a0df9ba.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-8df6a24d597fd68c636e1dcfae7b720d.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-105aaaf8e8e5372f997a4d1a383412e5.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-e82a022ffa7626f15664bc695e437451.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-2566d0cb9675fb23262ed80f2f48d7ab.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-17455579d1e447a9e32410785e7310f2.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-1a8d0a83ca188306fd226f03fd10e146.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-322f19e38688163e5d9c80e13da03783.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-35cb156412bffebb5504d32973fa7268.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-41a7fb37c308b31290cafd8e638ab2cc.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-51850b13c96a087b43063958435d3c6d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-724ad1bec5c8f07a641cbec25895f563.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-7bc19b613dd10a19248efbf100aa6c99.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-85a6271e9faad5fe7263fe172f4a8f93.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-95d30dcd0abb39113088d1c856b9bfb7.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ba1c635ba6cc3be4dc477ec7ec8503bc.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-d563160bb002be69d4f5cc8f65479e41.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-f08d2b2a08e1b80697169347404120c9.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-fec958fb5ae9b63cc350a21ef6f097e9.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-662ac95cafefce0c846380a4be9a8b82.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-cf18363cb4d3a22247ba6f8b48243805.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-87b498865bed583f65e2c34fd5acf620.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-88ab6d0e19c0ff551111b562d3c78f40.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-df869ef9e47716af723003d9ebc6f636.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-7823780f781cd3e6be3aeb4db285600e.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-ef5fa7084e9bdd5165cc2eb6f329f8c5.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-d7b05107e25b993dc237b24feaed72c3.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-34d91a03cdd472baa3ea73759d3724ec.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-5a4e1f5493840281458cb89cd42da751.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-94da25f38c58650960a3f407c4d7394c.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-ae3a7257763f2b7fbac74088ecb61613.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-bb45a9fe261e330737b60c29bcf68a9e.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-c042ee59f612cda500757910cefa9008.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-c6fdb759648b3b8d6893f3ca310dbf88.js", "/adhan-home-app/staging/_expo/static/js/web/[track]-15f424c166695c82c0dfe9d86afbdaed.js", "/adhan-home-app/staging/_expo/static/js/web/__common-c416d3c98fc33041ab419b767491ef2e.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-4c4cd9dea6b1360f90b2420172a69f55.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-575c8a3d6957742906c04291fa8ec997.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-754fe731f6cd1a8bd5aaf3f39e08cbae.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-7d967d3e7a7ec28ea914cf9bbce5441e.js", "/adhan-home-app/staging/_expo/static/js/web/account-a6253f727987b14428a62e056598c73a.js", "/adhan-home-app/staging/_expo/static/js/web/adab-ad41350b02180a9e271021943aae2a82.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-now-cc147402bfec52a5276df079c9b3c986.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-4d4dcd230b2ea3633b2cd28dd300ebc3.js", "/adhan-home-app/staging/_expo/static/js/web/admin-856db118cc7eb161ea458cf929278e3c.js", "/adhan-home-app/staging/_expo/static/js/web/app-lock-b665987a180956f0ddc4bb6391762797.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-6a4cd3ca2114e48ffdde95a18e61aa59.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-85aa4256b7b93e5081dac0696e529c82.js", "/adhan-home-app/staging/_expo/static/js/web/around-e98958cf16f2b7352780b264466716c7.js", "/adhan-home-app/staging/_expo/static/js/web/ask-dbbc7343d5bf68391364466425b1a56d.js", "/adhan-home-app/staging/_expo/static/js/web/audiobook-56b02b521f066f2576174ddd728ab8e2.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-d32e11857d9f4b6b286bdc1f25ec0910.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-2d16e7e5c97d1c9fca630ac69ea59c08.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-55f7e7d1b7c6c37258d9679bc36fb9fe.js", "/adhan-home-app/staging/_expo/static/js/web/book-f7c3826a095d7b426fe0e919d17bce77.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-261267d801004f37ffd3f6e1de09457c.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-3ac2af52c00ce1ad222374c0c0caf334.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-d481ff19f1191fa552347ae3d663a412.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-140b44b9d3b93579c0595e6ede0d77ab.js", "/adhan-home-app/staging/_expo/static/js/web/cards-9bdbb1e66ee8f60de3e8ca9d3a17c586.js", "/adhan-home-app/staging/_expo/static/js/web/character-ffbd40e0ea9cf237ea3694fb5176a685.js", "/adhan-home-app/staging/_expo/static/js/web/chat-0e13b7db3d5b56690d53a43cd6fc7370.js", "/adhan-home-app/staging/_expo/static/js/web/chat-490b1fc4f51873e6c4484d50ca85be76.js", "/adhan-home-app/staging/_expo/static/js/web/check-3a41e452d0c7b6bbdf51e3ed83b50cd9.js", "/adhan-home-app/staging/_expo/static/js/web/checklists-55dd37277ec6f53c83b65394c2bdf66f.js", "/adhan-home-app/staging/_expo/static/js/web/claim-5c835464b645478afaf4d5fce7eb8d0d.js", "/adhan-home-app/staging/_expo/static/js/web/collections-67487efd5f29e163ba31af5d3a38388d.js", "/adhan-home-app/staging/_expo/static/js/web/companions-1d3041440dcd60d1abd80fe211fa00a6.js", "/adhan-home-app/staging/_expo/static/js/web/consent-f2c8fac6f77ef79baa9ff1513bbb535e.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-a87d8a129085f96cd11da89d52bc363d.js", "/adhan-home-app/staging/_expo/static/js/web/costs-02f3bc4bc8d110cc00343c0c66cd7007.js", "/adhan-home-app/staging/_expo/static/js/web/counter-95aaf25427a16aad9d2d9a95f052e6bf.js", "/adhan-home-app/staging/_expo/static/js/web/dates-5fcc395ea1b7a1a3d2f0e068d736ef8d.js", "/adhan-home-app/staging/_expo/static/js/web/detective-b6a4c30d264174a7b53d07c3693ab206.js", "/adhan-home-app/staging/_expo/static/js/web/device-tests-6873d1ccf4b41c005029f14d9561cc47.js", "/adhan-home-app/staging/_expo/static/js/web/dialect-d29c823062a0c3e0179523d7597e6cb1.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-b17073e01fba75203ccd29742fff5192.js", "/adhan-home-app/staging/_expo/static/js/web/discover-3b9000c60cbc778b7e3650049200f241.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-4fe9e616805ac325a87adb788f7924a6.js", "/adhan-home-app/staging/_expo/static/js/web/duas-d4e8f544957606c9d01e863083bae10d.js", "/adhan-home-app/staging/_expo/static/js/web/edit-4e0faa47c192711ba8b49a5d79e246d1.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-91c886400b994674a60f1a1d19ecf018.js", "/adhan-home-app/staging/_expo/static/js/web/entry-970c3469a962d23fa49fcce8d8bfa836.js", "/adhan-home-app/staging/_expo/static/js/web/events-c41e62222cb5b0561bd8356f19f08db2.js", "/adhan-home-app/staging/_expo/static/js/web/explore-8d9c018da901f572ea443feb8bf5ae69.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-5ecd7d4a1b1dbf094eacf2371bdb57d6.js", "/adhan-home-app/staging/_expo/static/js/web/features-aaf4a92d3337963ae1c90f5c32b89829.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-18c9edd9a119579638007f69c540ad03.js", "/adhan-home-app/staging/_expo/static/js/web/flights-0c96749b311e653e533612e50f165f57.js", "/adhan-home-app/staging/_expo/static/js/web/focus-5a2b10885153e188541ee9333ba92298.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-1fa5fa6e05e8e6367b5fc189242aea1c.js", "/adhan-home-app/staging/_expo/static/js/web/food-f74fa281abeb6574558a1795e52e7b18.js", "/adhan-home-app/staging/_expo/static/js/web/for-mosques-9040faa1228a0c437ca566e6743ba85c.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-a21952c859247ffd560211b9f7ad2ea6.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-3e9d1a6e7b4d908446091297e3cd55a3.js", "/adhan-home-app/staging/_expo/static/js/web/french-b18e04a6256083f1c6874dd95b33fd82.js", "/adhan-home-app/staging/_expo/static/js/web/garden-73985a5de9283177edfbbf810c4b6327.js", "/adhan-home-app/staging/_expo/static/js/web/german-c4ec217cd5d5ee74bc39231782ab926f.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-fa9c6124045bc36a61c81f578d95c3cc.js", "/adhan-home-app/staging/_expo/static/js/web/guide-6a21ee1386842235cb01b109201eb520.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-ddc30597c2097e0316c541894b35203e.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-lists-54f438f7b786efa2bd0601e6aa0cba53.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-c0d5296c9a76ffa23bb568137388193e.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-6793a94ca292921eedeeb4ed9a536524.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-bd3c7a96489bad1f19a6aca0799415e0.js", "/adhan-home-app/staging/_expo/static/js/web/halal-3655589a546d00ee11fb6b4f4249fc51.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-e358757b10c88176404bcbeb14221c81.js", "/adhan-home-app/staging/_expo/static/js/web/heart-8bfeb441b7bfeec540d96604aecda992.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-bc52e7c249e78291bef47874ab3f2847.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-9338779c23238161ea6682abd48e34fe.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-77c77d4659c2a21d47c76ae8cac6af87.js", "/adhan-home-app/staging/_expo/static/js/web/history-89d10288d558421da455b100a8df35a3.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-818733a196f2ceb5a594b904f8651767.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-564947892aabaa024d673923a2dce367.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-18a6339f34b8b59657e30f5e92934e32.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-0b05dd92c666ed5bd4a2f18306e5bd01.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-4cfe434b1a9cf04596b03728cd6a826c.js", "/adhan-home-app/staging/_expo/static/js/web/index-073be4b8c7512c0dfcb3ac67686582f5.js", "/adhan-home-app/staging/_expo/static/js/web/index-0cb6ff8cdf9e839f46e7a5e0ee1a73d4.js", "/adhan-home-app/staging/_expo/static/js/web/index-0debd54cbbcf7ee465c93d5b2c17f582.js", "/adhan-home-app/staging/_expo/static/js/web/index-11159304adc3c886249bc8265f5e2e74.js", "/adhan-home-app/staging/_expo/static/js/web/index-13a31df1b256d86b9894773b10efa9eb.js", "/adhan-home-app/staging/_expo/static/js/web/index-21c0c982cbe53502e193390963a36f0e.js", "/adhan-home-app/staging/_expo/static/js/web/index-334a554169b7cfd160ebbf9a851679cb.js", "/adhan-home-app/staging/_expo/static/js/web/index-3cb6c788077a3209a106439cb81fe21e.js", "/adhan-home-app/staging/_expo/static/js/web/index-4225a70542ae0ba9eb28571ebf7cb6b6.js", "/adhan-home-app/staging/_expo/static/js/web/index-4fce7bd7cf9efd023c31b2ddd16b45bf.js", "/adhan-home-app/staging/_expo/static/js/web/index-5fd7a50e2a8d6acc5047f0273ce09705.js", "/adhan-home-app/staging/_expo/static/js/web/index-82bf3007dc885acd260cbb272844db0d.js", "/adhan-home-app/staging/_expo/static/js/web/index-8f01a0bf6a93cd81beec5e4cddbb239e.js", "/adhan-home-app/staging/_expo/static/js/web/index-931be1a82d3e3a5c20a4e3f8e8261901.js", "/adhan-home-app/staging/_expo/static/js/web/index-acf5055be1d260575fc6a112ed96b191.js", "/adhan-home-app/staging/_expo/static/js/web/index-b58bbd47964fd6f3fdad76d48d149ce7.js", "/adhan-home-app/staging/_expo/static/js/web/index-bc360ad9946762650f1767721ddc44ef.js", "/adhan-home-app/staging/_expo/static/js/web/index-bf6ce6e8041175eaec1afedc5d6c5b0d.js", "/adhan-home-app/staging/_expo/static/js/web/index-c277825c6552803affbd56e9e98a7603.js", "/adhan-home-app/staging/_expo/static/js/web/index-d62b1aa8ac6c1f155d2c27842eb16987.js", "/adhan-home-app/staging/_expo/static/js/web/index-e28a96dd58b9505d6b60c47b39327c06.js", "/adhan-home-app/staging/_expo/static/js/web/index-ec8f06e34409b97d3475fb4b1601a0a5.js", "/adhan-home-app/staging/_expo/static/js/web/index-f2bc186c0451829274d17fab76c24571.js", "/adhan-home-app/staging/_expo/static/js/web/index-f5b889088455d072a449daffa2cac274.js", "/adhan-home-app/staging/_expo/static/js/web/index-f7188244f7abf914aa06182bb4c5d760.js", "/adhan-home-app/staging/_expo/static/js/web/index-f728d6c8e02575dabbfba62369a536a9.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-a70fc1a6557d6f9a6fa2e257a101fd45.js", "/adhan-home-app/staging/_expo/static/js/web/ink-85956f655478a1c75d5a60eaa80e6f61.js", "/adhan-home-app/staging/_expo/static/js/web/install-726b7b427f756ef07ae9fd61aaf85381.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-9828a8e8597a0a17afa4e8b76cc0e967.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-db7f84a4ec46e74341dc75f4ff903c9e.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-39db6b665cf81d812613d00ba9f3198e.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-e985aa3594afb43da19fc26f2f051e00.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-7e9860745cdc3fd43fe7fe907a721597.js", "/adhan-home-app/staging/_expo/static/js/web/journey-694a8139d4ba2659d38f821fd1c3313f.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-fb6b0b27aa879df83399478107e38dcf.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-163c832558d7d9f38613f447b44c5301.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-1e3fae152c74d508d90b1ef8b0d945e6.js", "/adhan-home-app/staging/_expo/static/js/web/kids-b603cff8a29be370cac47d748f1c31d8.js", "/adhan-home-app/staging/_expo/static/js/web/kids-parent-e132913fa4624b6996849b9c01ef29db.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-e93221ff96d5d04d7e66c55d47795640.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-466ff6ad28a2889d467b361cb8ee0359.js", "/adhan-home-app/staging/_expo/static/js/web/korean-805704c42186f1801ff0abb8715ec72d.js", "/adhan-home-app/staging/_expo/static/js/web/learn-5141edb40ca1eb83987415f4466ebbf7.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-2e8a731da5c0c94f39f83a37acfc0581.js", "/adhan-home-app/staging/_expo/static/js/web/lesson-7543d03325cbcaff7e70725d7f1a76f1.js", "/adhan-home-app/staging/_expo/static/js/web/library-cb3644401ba81d431b433a6822f7772c.js", "/adhan-home-app/staging/_expo/static/js/web/listen-de6033d7e23573645a4e8bc281a1c76d.js", "/adhan-home-app/staging/_expo/static/js/web/live-2470a6a4e055a032ea3440632a117681.js", "/adhan-home-app/staging/_expo/static/js/web/location-98af9830472406bc9247c692b5e34388.js", "/adhan-home-app/staging/_expo/static/js/web/madinah-6a173400aa4bb2678c867f3dd5cc96ea.js", "/adhan-home-app/staging/_expo/static/js/web/manage-c8ffb9df873b4b5351cfb2921cdee391.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-ca6d4d4b284235c209d0a99aefe493fe.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-6473d51d8b059116dbf5909743f8dd15.js", "/adhan-home-app/staging/_expo/static/js/web/me-b34b30b77708f9b9635b3f7b6c913ff2.js", "/adhan-home-app/staging/_expo/static/js/web/memory-8a086e9bbbfd3fa01001dd067e927319.js", "/adhan-home-app/staging/_expo/static/js/web/method-b124fe7ab080058b284fa9e5255acbb8.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-90e588996a2ac302f5187f48277b39ec.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-a189451a3aa97e0d434fbceb1dbbce66.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-bf2c5bfc6e5d4a252d88767494b8d4c2.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-5ff102aa52a220240726cc1387822fa9.js", "/adhan-home-app/staging/_expo/static/js/web/names-9e86892341f21de3fc4562598cd0de9e.js", "/adhan-home-app/staging/_expo/static/js/web/names-bd89582cb7691e01a0b1c8eb0efe62e7.js", "/adhan-home-app/staging/_expo/static/js/web/names-watch-2e94a771cc746c001411339c0520ecd1.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-ce7591a5c2b30dff4942b5ef57758736.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-ac0fc8c81a9088d384e0c32032380daa.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-4a05674c6df1b7634f3e01bac8d4ef82.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-dddcb7b0d4c0ae48a515bf423e80e715.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-c0233312f9cdb7d795b79fe85f0239f1.js", "/adhan-home-app/staging/_expo/static/js/web/packing-ac12420b8598733761f64b54e6c61dbe.js", "/adhan-home-app/staging/_expo/static/js/web/parent-776a3edccdd4aa5ed674e9e7479939c3.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-6f52ac767c6d1eaea03939b214a2f78c.js", "/adhan-home-app/staging/_expo/static/js/web/persian-eb368b132987ddabfc40a9c1046cecc4.js", "/adhan-home-app/staging/_expo/static/js/web/placement-0b174873d6c849b97e52c3f30abba4d1.js", "/adhan-home-app/staging/_expo/static/js/web/placement-fe540bbdab62665775f7fd8c8b1219d4.js", "/adhan-home-app/staging/_expo/static/js/web/places-6d3933e2d9f5f6b0ff1d3126851d22f5.js", "/adhan-home-app/staging/_expo/static/js/web/plan-64b0d069838a44b173adb722eb8c39fe.js", "/adhan-home-app/staging/_expo/static/js/web/plan-c9d130a34fc7f5224da0789b4f42c4bc.js", "/adhan-home-app/staging/_expo/static/js/web/plans-4e20428e12ca3424365c565663d12cba.js", "/adhan-home-app/staging/_expo/static/js/web/player-9eb079d61d2b7a2d5653f47650e6b28c.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-87903b2e99fe10f864dc8976ee093374.js", "/adhan-home-app/staging/_expo/static/js/web/positions-d511116127c95bf7bf24a5cf73d70ebb.js", "/adhan-home-app/staging/_expo/static/js/web/practice-55abb75d3b79a17b6a5c8d215d591b7b.js", "/adhan-home-app/staging/_expo/static/js/web/pray-41e1633f1802386d8390a44e1f6e6fdb.js", "/adhan-home-app/staging/_expo/static/js/web/pray-now-e0a28be5891b5f79b294c70409880334.js", "/adhan-home-app/staging/_expo/static/js/web/prayer-guide-9a76fe96b56b4709d525dd182cf6f5b2.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-d64922eee3da2a9eb078cd081dbda6b3.js", "/adhan-home-app/staging/_expo/static/js/web/premium-fa24fb5fe41fffc261d75cd1533e9f12.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-c0f0b1eaacc4700f698627ae604d1f79.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-05bd3bb325b09b754bfb76418d54e529.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-b0ef646eba6f29f52955230e8556b38a.js", "/adhan-home-app/staging/_expo/static/js/web/protection-9e0d2f83cbe8022f07e15fb90dde85d2.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-971105016a253d88f80f97c546d1acb0.js", "/adhan-home-app/staging/_expo/static/js/web/qada-3e979877b44dd5721ebef2592ca899d8.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-3765f55f0fa9bf97dbdede121838793d.js", "/adhan-home-app/staging/_expo/static/js/web/questions-426507c08247154c1e4dcc8b537c967d.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-a7953be9354cdfed58b0f4f916c07916.js", "/adhan-home-app/staging/_expo/static/js/web/quran-0d61cf714bef9c52f2af0bb77609ff2a.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-2d734e79d6e0b8824b97975e387b33cd.js", "/adhan-home-app/staging/_expo/static/js/web/quran-f5a4388ad63c2894f5748e6133edc707.js", "/adhan-home-app/staging/_expo/static/js/web/quran-garden-92464baf777318543c9704117751b03d.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-908e5af6a3cbb811bcb75c90e2a42f60.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-e1b58f5082ad077d1ef4f78acd2d4402.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-2540bdce7d0f0e0f3536ac67bd86eaaa.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-260e2daeb716c9a0fff1993b7f546245.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-5b8a1ced73b49e72494f0db7b5e441aa.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-33a054027c9ad31518319ac79de86fff.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-59f807ed586058b9b9badbfdc100f30c.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-916969212deb4a7311522670d9916dc4.js", "/adhan-home-app/staging/_expo/static/js/web/record-e806c9e13e9a2ef4e4741c723b52cee4.js", "/adhan-home-app/staging/_expo/static/js/web/relief-d7abed3e9b092ff31b367f65693767cc.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-14db7b8afc0d6d72b593789cb54b6ccc.js", "/adhan-home-app/staging/_expo/static/js/web/review-1f96425752afb227e16bafbf17e6223d.js", "/adhan-home-app/staging/_expo/static/js/web/review-e37d73f39c85b0b7db4c2a90a97d98f1.js", "/adhan-home-app/staging/_expo/static/js/web/rules-973109b6b62dcf5d80b82ea4562f196e.js", "/adhan-home-app/staging/_expo/static/js/web/salah-75ecf194be95fa5a4c5a973232499014.js", "/adhan-home-app/staging/_expo/static/js/web/saved-8d06a8779697583131fe4c488fcf45be.js", "/adhan-home-app/staging/_expo/static/js/web/schedule-d8f61335033823cd1b5e776ec8e8cdc9.js", "/adhan-home-app/staging/_expo/static/js/web/search-da06af6491d9225cb2cf2f0e65991d90.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-739f51903bed67dd2d3e9526820dd3d2.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-d11e14d8165926c8776e146269725d44.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-4e39e6ef6ce1f7d5693932b79093410f.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-67eb4d5d7707bbb770d24d5022de41af.js", "/adhan-home-app/staging/_expo/static/js/web/settings-10ef5da3c9075b1baf59b75164287505.js", "/adhan-home-app/staging/_expo/static/js/web/setup-89593b731a5be038a52cd2c6dbdde4d1.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-d16e2e7bbcb49c55d538b4a0003cf633.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-1bf2cd4247c177a40d5847d869777632.js", "/adhan-home-app/staging/_expo/static/js/web/signs-8a8ff98bb6580199ad6951d0e22418c9.js", "/adhan-home-app/staging/_expo/static/js/web/sira-09150e5d8d5a9b3bcfee495aee1ebe05.js", "/adhan-home-app/staging/_expo/static/js/web/sky-3c81c84bb51330460d0892a210c8987b.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-8d5bdb9d8ab8747e34cf429604590dfc.js", "/adhan-home-app/staging/_expo/static/js/web/sources-b1aa9c0c7659a2ef86fa140fd92fe849.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-fa11f110fd0b3bc4e72bb49fa7872d64.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-d25a92b7f89985e49a90d166e5f32481.js", "/adhan-home-app/staging/_expo/static/js/web/spell-129d12d635fc859c6dfeac9ca05cd13d.js", "/adhan-home-app/staging/_expo/static/js/web/stars-6f67aaabf055230a5de10715dddc3706.js", "/adhan-home-app/staging/_expo/static/js/web/start-0daebe6729829516cd12ce87cee04846.js", "/adhan-home-app/staging/_expo/static/js/web/stories-4a913f1a8a8cdad7e027d62f83ed995e.js", "/adhan-home-app/staging/_expo/static/js/web/style-e2971f79f62d5d383aa507ffb07e9e8e.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-8931f78bd2684473ea01f36d96646349.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-47aa1fcbe04a47d1a71fa9ed5949b7e5.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-b163192320be88b1bac2b077244dc050.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-d00f28b97da69956b0295880c9a2889d.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-ecbb2ba8bcced1359e641bb73dd71870.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-52354ad41fcb456c80c7a44d5031262a.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-320e2d1d67c1df22d7e492ef34a3172b.js", "/adhan-home-app/staging/_expo/static/js/web/ten-4e2f3cfefda52430ab9e6b09578e9b31.js", "/adhan-home-app/staging/_expo/static/js/web/terms-84211c9bb1776da6091ecb6395ccff35.js", "/adhan-home-app/staging/_expo/static/js/web/today-185dd6e0e00ce20bc52036fb442d55a3.js", "/adhan-home-app/staging/_expo/static/js/web/tour-4fdd2fcbf9c21b78869d89f86dc5f539.js", "/adhan-home-app/staging/_expo/static/js/web/trace-bbec307c0e3fc099fcb34e66f4e80276.js", "/adhan-home-app/staging/_expo/static/js/web/travel-5b6ae3e126cfd8af65090acd2d010ccf.js", "/adhan-home-app/staging/_expo/static/js/web/trip-659039f6c7ec29fd6bb6330d82baeae2.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-cf7b3f264ccaf9125012ff94e9f44515.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-1f498ec6eaeef1433c1237f01e3269ba.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-0baeec5da8c2453f77e09d559faffff5.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-call-3c52e872ba75df1e5231d5f49b346c45.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-427b4a0d28c9e320bd4aa1cadc787004.js", "/adhan-home-app/staging/_expo/static/js/web/tv-28a051ff4ab2c6f9ab51280cd85b1ded.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-dab0caa04aab9ef8c999c604bcf376bf.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-3abb1cbb2733cfe628f8932d4b3a96de.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-a476743b60435b3f8c023cfc23b55b91.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-1209574053832dce40b02fd06216370c.js", "/adhan-home-app/staging/_expo/static/js/web/variety-c89625f7c06174bc28aff0da6b5beb6a.js", "/adhan-home-app/staging/_expo/static/js/web/view-3d-ea33d18a1f9175698a72f981d705daf0.js", "/adhan-home-app/staging/_expo/static/js/web/visa-cb3fdd5b34e739bb143a3e0c3da0fe8e.js", "/adhan-home-app/staging/_expo/static/js/web/voice-b39a7adc6db55cbcc5e79d51f831de1c.js", "/adhan-home-app/staging/_expo/static/js/web/voices-b93664e89931e77178cbbe127a2b6163.js", "/adhan-home-app/staging/_expo/static/js/web/wake-1925ead82dee23a8cf28c35af4b84279.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-b799623a75636150f5460d3db24e0258.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-49a3021d1536915633c7dd8cf630d9f6.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-c947cf99f33ad6d9ae5665a7167d2268.js", "/adhan-home-app/staging/_expo/static/js/web/what-works-d83a9214efd7af2942feead0b881120e.js", "/adhan-home-app/staging/_expo/static/js/web/widgets-0a55e7532369ffc34f1cecf51f8cd8c9.js", "/adhan-home-app/staging/_expo/static/js/web/widgets-28373c9a089dc1031aba937f713ad98f.js", "/adhan-home-app/staging/_expo/static/js/web/with-me-1273834c50133e9603ed2a2781e2b8dd.js", "/adhan-home-app/staging/_expo/static/js/web/women-c32176f7d69aa7a2bd6791501ced94fa.js", "/adhan-home-app/staging/_expo/static/js/web/wudu-eaa8c0ba592753bef76bddfe30cf3b72.js", "/adhan-home-app/staging/_expo/static/js/web/wudu-guide-f5abc8962a182603fbf73e2c2690fce4.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-a8805c1c1a399065beecc34eb032a049.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-ca0fcfbb4672d988e7534773979396e2.js"];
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
