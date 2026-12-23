// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v185-186-rc4';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-f0c131ba2d4b83e57d0d1aba7f44fad2.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-3910c27229a366bb524c23a62224f11f.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-a3f23810b864adf7d60b5514058402dc.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-d035300cafe67c250c4adbaf26af2c70.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-86758a6c18faa06e8c991a5fb00e0c64.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-1f8a32a9c3b34451c5c86e793761a810.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-32229e437840af3a13f02974038b0e80.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-36cc0363dcf475438ebe36260085706c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-475112b4b3271521d66335a7ef562929.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-4f12ec39771a02847a618fded1c20c3d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-796772fc6f894aa17c366c2f711abb08.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-81cd724a98221def46cbd40709cef23a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ab0c736e8cac9d21c5529cb249e06cce.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-e21d2d7c9dc14ef5c5272b55eb814c35.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-e89472c1649daaa33fe86af7fc0a75df.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-eba2fdfe73dd92427b2f78721cfd2207.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-fb21883511e539f5e5ff1e5cb85111de.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-fff95dde10ad2da261ac38308e41204b.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-3c496e83a07175f189c74cce294a0e12.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-0330ac89425c79c115a4226a0befb882.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-6b68262a976ab8e450af7a3bfd789e8c.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-7ee180a5f58d43807c3bb4b33fd2e7ab.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-429efaf07babaabd9179d33925fb13d0.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-0f5783a970d26ad70727b7f6425cf8c9.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-2d0b8edce438b71ec02595cbbaebd288.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-6e108473a67b36c15004ba805cd784db.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-6625352070a57a9058a2542a6cec554c.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-6df6976c4cfa8891f970be8aeea3096f.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-717308fffc1336ecd64145bfceb7ec2d.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-cb7a2720736dab4d41856bb8abc40582.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-db891635a6da724568b38ba9ef337b6b.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-f62e2b1790385c7f3e1aa621d6dd579b.js", "/adhan-home-app/staging/_expo/static/js/web/__common-0048495253ef275e5577b088076061f2.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-063564f28c30b93b26ebd2495ddce3f8.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-e6d648c88e82949646cee3992bbc94d5.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-f615b0179567d69deccf592916ee51bf.js", "/adhan-home-app/staging/_expo/static/js/web/account-13afc437db09ab65a3d81d06f265bc3f.js", "/adhan-home-app/staging/_expo/static/js/web/adab-2a45ecd273e02758cebf3ee09febf8b4.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-now-767a6994af23b3a27d64fb9d95184bac.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-c8deb3a211f7b0ec1076405516004f7e.js", "/adhan-home-app/staging/_expo/static/js/web/admin-706658af673f61842595ec24a2f4594d.js", "/adhan-home-app/staging/_expo/static/js/web/app-lock-6f66f1c7a61a8c0c5902e07463d694da.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-41238afd3b433fd8988dc72679be252b.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-c2465345515d7473f9a4d53208e8d15b.js", "/adhan-home-app/staging/_expo/static/js/web/ask-a8805011504e9807358ec62b168ecad0.js", "/adhan-home-app/staging/_expo/static/js/web/audiobook-18d85d8e30fecbe8485c8ed72510a5f8.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-f0d021b3744570fe8feac51f2563f50e.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-dd05a40e9d33f2f128bd900d471487e4.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-1704ceae2c0143655def791be366e719.js", "/adhan-home-app/staging/_expo/static/js/web/book-08536f0e1cacc411f7f27138f1e978eb.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-7e9887037b829b86a1f825438025d266.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-3b7815bd513a294e96c07fd079a28335.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-ae9286b402994c227d11ba0de63b3814.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-8e715cf0f94d642acc545d8a153d165d.js", "/adhan-home-app/staging/_expo/static/js/web/cards-01b66dcf09775e86c488239e7710d3c7.js", "/adhan-home-app/staging/_expo/static/js/web/chat-72ca98efa983382e76378badee12f7b1.js", "/adhan-home-app/staging/_expo/static/js/web/chat-adcbc94fe2b43e3ce666612bda6171f2.js", "/adhan-home-app/staging/_expo/static/js/web/check-c833bc9f0b4aab40b5c369fb0b80ba01.js", "/adhan-home-app/staging/_expo/static/js/web/claim-ab1f0249c6f685a6b3213fd24b4b805f.js", "/adhan-home-app/staging/_expo/static/js/web/collections-eecbdcd04d3295e670e5d0ab43b29558.js", "/adhan-home-app/staging/_expo/static/js/web/companions-6ca3c17cad95ee2de455b4825e15375c.js", "/adhan-home-app/staging/_expo/static/js/web/consent-34e20abba1fae19d138d31c5272a8e59.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-9bf6bcda1063f932cfb88de1d4ac0d15.js", "/adhan-home-app/staging/_expo/static/js/web/costs-cb323563972c57ff94896f9921330f48.js", "/adhan-home-app/staging/_expo/static/js/web/counter-43dd899a98c4d0e991237836fd564ed2.js", "/adhan-home-app/staging/_expo/static/js/web/dates-ee3fec9ee31f1ee837a7c5f799cf921a.js", "/adhan-home-app/staging/_expo/static/js/web/detective-c47825ec475d7ad03a06e3cae12e8f54.js", "/adhan-home-app/staging/_expo/static/js/web/device-tests-d91fdda82385bda87ede1f84abd3166d.js", "/adhan-home-app/staging/_expo/static/js/web/dialect-466fa09962f9cda4554d083c8f07eb84.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-99ef114e769213c459d664a8302a0e45.js", "/adhan-home-app/staging/_expo/static/js/web/discover-2bcede0bbd365a61e61bc35597ee871d.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-075a3870a4ebb3509a79e8acbeaf4ab7.js", "/adhan-home-app/staging/_expo/static/js/web/duas-8daa4533a143671743b3d9d542352bbe.js", "/adhan-home-app/staging/_expo/static/js/web/edit-1c33cf6a5a9822513b865551c5fb347b.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-a6e28bb5a2cbba2bbca7972a966097e1.js", "/adhan-home-app/staging/_expo/static/js/web/entry-b560152acb7ea96a4085560e334f8db5.js", "/adhan-home-app/staging/_expo/static/js/web/events-59c60a8f6fe0ee41ca3a64a38f636a72.js", "/adhan-home-app/staging/_expo/static/js/web/explore-fc226ba998a49acca8b463cb12abbf63.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-4fb9cac4eabbfe16cf5bfdc92a271a90.js", "/adhan-home-app/staging/_expo/static/js/web/features-9144ce01c3096943358b94c7bdf8f49e.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-5a0ea23806182f11051a94e5e2a54ba1.js", "/adhan-home-app/staging/_expo/static/js/web/flights-cdec3dd0691623be032464f3ed272a40.js", "/adhan-home-app/staging/_expo/static/js/web/focus-c0424c53a666cb783291844f5d5e6b8a.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-c0be19e0c21d534bf382a6a01bf8d1dd.js", "/adhan-home-app/staging/_expo/static/js/web/food-5fb52882c2d41aeae0f83f9aaad2f602.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-a8faf7ca1f6061edb7b3145f3eca65e5.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-451c59b9bce21332b7c8a9565b5afcb8.js", "/adhan-home-app/staging/_expo/static/js/web/french-17cba65d1ddf436450bb1b5c13f3c463.js", "/adhan-home-app/staging/_expo/static/js/web/garden-4764279168457d857cd489763894a351.js", "/adhan-home-app/staging/_expo/static/js/web/german-0a0c238d27dc8a9c77fcf3c481aec95d.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-25033ba8dfed1df281fc0389a0eb0f45.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-87239ba40f38c2da168ce9afa2a6feb9.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-lists-a5de29af40a204402e3e749ace270396.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-14fc80956e7d6e929d0c0382bcdda2cc.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-095f40b925fbb54bb716a20e112f2ded.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-34646556e8ac542afcf1a6b1c56863d4.js", "/adhan-home-app/staging/_expo/static/js/web/halal-1aefecf0f53353298eb5ccac4221be24.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-a6cc4157d35c8b69aaa6cc72f38ea783.js", "/adhan-home-app/staging/_expo/static/js/web/heart-4c18b33130c5ccff0872ca072406da14.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-d524fb1deca104618cc4b62e94826529.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-3b45a28cf38ef94ae9b07ac7619cc536.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-ec4160886865b2a3497f158c8dc9db7f.js", "/adhan-home-app/staging/_expo/static/js/web/history-6c5625a4e125b05ddef992d4176939a2.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-5b5570c344268f5a2d459676494fc41a.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-6f384614f9da79bb40ea2894a821e6cd.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-46758add66abe93598918d071ba908de.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-045d5e76be9253387756066871b76054.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-ec60ee955dd6aa6426029653c635e160.js", "/adhan-home-app/staging/_expo/static/js/web/index-0826d7cfb2452efc2490945bf8412228.js", "/adhan-home-app/staging/_expo/static/js/web/index-08a5a2e4aede0ab257edf0792e0959ef.js", "/adhan-home-app/staging/_expo/static/js/web/index-0dc07ec2d1fae078d26d623138b45236.js", "/adhan-home-app/staging/_expo/static/js/web/index-218b922d4a390d1ab17b193dba6f9d57.js", "/adhan-home-app/staging/_expo/static/js/web/index-2662f2aa185384186d68752e3272765a.js", "/adhan-home-app/staging/_expo/static/js/web/index-28d3bbf3b920c5cc73167d812edfaea8.js", "/adhan-home-app/staging/_expo/static/js/web/index-2eea5c0515dfe1ae0fc2187aed6f0a5f.js", "/adhan-home-app/staging/_expo/static/js/web/index-3b61a173e5e9697cd7d9bbb25d9abb9e.js", "/adhan-home-app/staging/_expo/static/js/web/index-46a86e824910f0e3e675a56f731a9b4e.js", "/adhan-home-app/staging/_expo/static/js/web/index-498db332f8aa8b15e6d9a9c700ae0f7f.js", "/adhan-home-app/staging/_expo/static/js/web/index-4c340c1b99a90c16de8d49584c116eb6.js", "/adhan-home-app/staging/_expo/static/js/web/index-4fad7ff7d4f92b5faf79a156b78aa747.js", "/adhan-home-app/staging/_expo/static/js/web/index-80de34ab1dc83835dafcf1ea72fed770.js", "/adhan-home-app/staging/_expo/static/js/web/index-8fccd1a821a76c41582aa44c240b0cec.js", "/adhan-home-app/staging/_expo/static/js/web/index-a5f0d68d0612b049e7fe3859f8850fa1.js", "/adhan-home-app/staging/_expo/static/js/web/index-c3947078ca50ba83e8918e57acb57380.js", "/adhan-home-app/staging/_expo/static/js/web/index-c93c8ff652e4ecaf29dae894e05df824.js", "/adhan-home-app/staging/_expo/static/js/web/index-cdfaa4bd9a7d2eaba4ccb876ce692e23.js", "/adhan-home-app/staging/_expo/static/js/web/index-ceb5a461ac2701c61e4c8136633f3ed9.js", "/adhan-home-app/staging/_expo/static/js/web/index-d01a3e16efba0a15d39e40bf02813c72.js", "/adhan-home-app/staging/_expo/static/js/web/index-d31707bbe98a36d9835d19f197e45c11.js", "/adhan-home-app/staging/_expo/static/js/web/index-e46085e6c4045bf4d4950ca5ebcf5fc4.js", "/adhan-home-app/staging/_expo/static/js/web/index-ee63574b3141973bc809bc8393795117.js", "/adhan-home-app/staging/_expo/static/js/web/index-f5fe2588d6596eed5043239c9aed1892.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-5d0453e53d1cd7d70f643044cc75e59c.js", "/adhan-home-app/staging/_expo/static/js/web/ink-c9eedc209c78c7be0226787c525a7e91.js", "/adhan-home-app/staging/_expo/static/js/web/install-0285de7ecd19b5c569ae250e2a19d93b.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-daa235ffcfca4c1962afd29c58c2c7a4.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-3de33a6d31043402cffd347f01c8fe80.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-ca0d3aeb48f01587dc18b544c2ad8119.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-77439b3fe976243f5d32e9a4b9cbda6a.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-da7d1d2cde3d38f1a0b83e598439af49.js", "/adhan-home-app/staging/_expo/static/js/web/journey-ed6b73568ebbb0727d9017899ff46864.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-c3167b4be5a502c277b2e29345d75f26.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-0515c7ab5b1b785f1799f8a6d48b6e28.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-4b85d64659bf5ccb352ed572d6d8c325.js", "/adhan-home-app/staging/_expo/static/js/web/kids-22f53acc8582156b6315987066c79be7.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-ed49e76bfeeac5103a290da3de241c12.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-eb0ac729a2b8a1f27ce923de23ce1353.js", "/adhan-home-app/staging/_expo/static/js/web/korean-75d298c19b6d6bf4a240d99bb4153866.js", "/adhan-home-app/staging/_expo/static/js/web/learn-ec98e9f877618f5005759705fab6d870.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-b1c42d7625607137b14ed4e17279fc18.js", "/adhan-home-app/staging/_expo/static/js/web/library-ab9fd01fbb208314d1728414d206d06f.js", "/adhan-home-app/staging/_expo/static/js/web/listen-664db579b6f5c83a8368f866081aed68.js", "/adhan-home-app/staging/_expo/static/js/web/live-e3ad98b61c18c2a0760ad99da3e29573.js", "/adhan-home-app/staging/_expo/static/js/web/location-b0c3a3d705e275d38c761cdccb27ebbf.js", "/adhan-home-app/staging/_expo/static/js/web/manage-42a4f42c8c29a805acade474f45ce522.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-8bfbf850e19bb7c363519e89396b4887.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-1e128d32506b9580a1d5e5fd640b1c5b.js", "/adhan-home-app/staging/_expo/static/js/web/me-fa92f5880bbf5f8e5a21beecf6d4c34a.js", "/adhan-home-app/staging/_expo/static/js/web/method-24681777c77e06c992059b53b4379cfd.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-f0e1ad33c4a0fa8e67b12d3380bf48aa.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-471a7cd217a20401aa2b003497b367f8.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-23549970378db8d07f6af653cee3e3a6.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-f5ae2cebc57787acc1868d2023b4d65d.js", "/adhan-home-app/staging/_expo/static/js/web/names-542b80aca1ede0326c52fe8cecd9fc9f.js", "/adhan-home-app/staging/_expo/static/js/web/names-fe844caa5ba3eb158e55ba29cd763808.js", "/adhan-home-app/staging/_expo/static/js/web/names-watch-82cff975d60c3ced470c6e1f8464991c.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-28bbddc79415993a19b6935a1550c2ba.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-23db1545f4d08ca29094ad6c5016897e.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-cadb724a80b57a687989e111fba9b6ed.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-8935eaced649a4b4c3a0992baa35f84c.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-f4b5b72e058700a5eac0ef43cc20a96d.js", "/adhan-home-app/staging/_expo/static/js/web/packing-3fea268e26b916e8a4a11e32398526c1.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-4c4f4469499eeed723856a24efb64c69.js", "/adhan-home-app/staging/_expo/static/js/web/persian-451f8615a815c57f4b485f7a05906e86.js", "/adhan-home-app/staging/_expo/static/js/web/placement-673ba48e9f5cedbbf34541403d051e02.js", "/adhan-home-app/staging/_expo/static/js/web/placement-8f9f0085de89eaee1bd406db3408e28a.js", "/adhan-home-app/staging/_expo/static/js/web/places-28c0cdc69a7f5a01c697b002c75924e7.js", "/adhan-home-app/staging/_expo/static/js/web/plan-cd0d38735deffc009fc8741224765ec0.js", "/adhan-home-app/staging/_expo/static/js/web/plan-e2c33f4b3445437cbaa1c6af7a7199f3.js", "/adhan-home-app/staging/_expo/static/js/web/plans-84068d081c79f9f3ca15a82d75cf20de.js", "/adhan-home-app/staging/_expo/static/js/web/player-d64107937ca38109bfe29d5247edc29c.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-db266bff2ed64c99f20ad90929e5355e.js", "/adhan-home-app/staging/_expo/static/js/web/practice-ed243b77a0ca580a8df0cc80be6af88f.js", "/adhan-home-app/staging/_expo/static/js/web/pray-now-f9e559dab2620ad8c1a1704e2c86cc05.js", "/adhan-home-app/staging/_expo/static/js/web/prayer-guide-0ff9a247cca4704a5a1a62fff5d62057.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-4feeaad3895b59cdeaf86c0e5cfdc631.js", "/adhan-home-app/staging/_expo/static/js/web/premium-2a51a5bd14035e132f3dc74eccc4ee8a.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-e96a100af9b823fae232f299a1da2d52.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-1a1dce6e43a1a2e9b9b70a072b5f30df.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-d1a5da22be823633b3c600cc92096216.js", "/adhan-home-app/staging/_expo/static/js/web/protection-de84e24de417c952d312cc0e2ee08a7c.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-a0ac9ce7e0d37bdc33d2b08768ba2eee.js", "/adhan-home-app/staging/_expo/static/js/web/qada-4fb65251734fc397607ecf84bb9c3d07.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-b647bdf9cfe00e57e58b2877f329b71a.js", "/adhan-home-app/staging/_expo/static/js/web/questions-008e1d42c2217a7f88c4e2addc704d08.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-a290ebd276f400c4ac727bbdde5a9b9e.js", "/adhan-home-app/staging/_expo/static/js/web/quran-41c567b603ca2a5c332128f1e15baeec.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-3dd6c028a3b31bf4c6b025352f08a4ae.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-1e519770fe83bfed6d7ffef550c3d9bb.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-21f18073138cabe3d330e7736e8ecac3.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-203f743b9ac6d7f045e02cd27f2cf865.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-bcb9bdc7f327a1738516159a82c41b00.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-62e781be95c0debfdc11fceb30f2de3d.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-5eb6aa995ee231fbb9d7fa3bb5df35d7.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-c898f55cf902a32a6d6668de806daf4b.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-d4b51208688efbebfc603a1a267b04c1.js", "/adhan-home-app/staging/_expo/static/js/web/record-e8f1bf02b1900d2df310a76f48cc0e5e.js", "/adhan-home-app/staging/_expo/static/js/web/relief-cd1ec07915a8583a9b17126e01717be4.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-78cec2184d124171d8e14818db2cf39a.js", "/adhan-home-app/staging/_expo/static/js/web/review-810d24470d12ff1c457cae9f87e74ee4.js", "/adhan-home-app/staging/_expo/static/js/web/review-9d8e2ea47338cc5dfa77d43654431e73.js", "/adhan-home-app/staging/_expo/static/js/web/salah-8bb46a9862562072733e5f9e9ffc69d7.js", "/adhan-home-app/staging/_expo/static/js/web/saved-c15609c52d328c1b817a37ac1cca8664.js", "/adhan-home-app/staging/_expo/static/js/web/schedule-545c315d5dd2f294791daf9c9a3bfd28.js", "/adhan-home-app/staging/_expo/static/js/web/search-67d0466386a821ce6d2851005de639d7.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-8a83c3cee5201b83253c755e8b1df1d1.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-f6f9754e42e78b076f896c960f848bfd.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-ecc57179753612ee66051c9397f49993.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-4ee1243a4cee3840bcb9d12b0cc7d42f.js", "/adhan-home-app/staging/_expo/static/js/web/settings-88ebaa40e9ba9e408040a3975faf87ab.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-a2ee90c3706df10e70701af35159b429.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-81f358f6fcfb5c89c3f7eb34ce3397dd.js", "/adhan-home-app/staging/_expo/static/js/web/signs-be2348d04e4b42df2d77cc8c5df1bb72.js", "/adhan-home-app/staging/_expo/static/js/web/sira-1c9dc14bc0d422b4ff350cd1fdef1480.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-3215b7423b6a921dfb2140486f1dd69b.js", "/adhan-home-app/staging/_expo/static/js/web/sources-7b58675d43cc8be9a81e07ff9d6ae852.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-20b5371fd44c96b0d84ca2af33f5c2e5.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-bd433f68880fb21d0a8fbc1ec286e505.js", "/adhan-home-app/staging/_expo/static/js/web/spell-be03fb813cb87d5025450d6b5f83e2ae.js", "/adhan-home-app/staging/_expo/static/js/web/style-0c9769977bf36e2d2da075fccbbbe1fa.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-1f0c6d47000ea66802384d8987f53298.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-ae9c36c89774f68e2ea81fa5ad66c5a1.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-81f93a10372dd92fc609c07f29b34010.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-21aa4a407be76be322ec67182a9ece42.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-f53bdfdc88ae384b109e3e665f41c781.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-178749a8c06de407cbb15e5cf672ed78.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-11c45696ddba1e9622858117fd4d383d.js", "/adhan-home-app/staging/_expo/static/js/web/ten-d67af3fb38bb0f061855e722344e3c09.js", "/adhan-home-app/staging/_expo/static/js/web/terms-6559510421d94088c4df71434208345d.js", "/adhan-home-app/staging/_expo/static/js/web/today-a0102925a83c427a532e7523cfb7fbe2.js", "/adhan-home-app/staging/_expo/static/js/web/tour-9148d5a5192e78acdaa9209ac509ad12.js", "/adhan-home-app/staging/_expo/static/js/web/travel-ef09ffafbfdd2581b599c6d77dfc5dbc.js", "/adhan-home-app/staging/_expo/static/js/web/trip-2fbc511ca258632c2fa3a1b95af00ce3.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-dfaf4ea290deae30ec5fa30a60ba9379.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-3cbfe828261884b33e3991b9bd98bad2.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-941603714cea36387b83bd3ed6b05c83.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-call-01f576941384ed0f49389f4cde01ba55.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-357ae3f612f79f2fda900499079b4d8c.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-e2d43d892546eb2604b62a23f3385845.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-efcc94357e869b75d70747d55ca76e44.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-7280a89bf59c3f534565f56ada1742ea.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-d4862f95de520ebc793d84744e2dbad2.js", "/adhan-home-app/staging/_expo/static/js/web/variety-43603e5f0c47ad346a9de4f627a33b35.js", "/adhan-home-app/staging/_expo/static/js/web/visa-197630172f21b59a988a476ee944eab1.js", "/adhan-home-app/staging/_expo/static/js/web/voice-f6bf9922561d4c2552fbf6d187fe4936.js", "/adhan-home-app/staging/_expo/static/js/web/voices-d8450123e4c320f6c2a66030b31b5fa1.js", "/adhan-home-app/staging/_expo/static/js/web/wake-9a0c11223b24a143b47b25c9b007d639.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-5e02aa579e3dea8af072080a037ee331.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-2a87323638f81936dbc0da1fdc9d69fa.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-1c07292592c1cc3c8a3bb25fc497295f.js", "/adhan-home-app/staging/_expo/static/js/web/what-works-a5b7f6c894e20eff42d91af220f5a639.js", "/adhan-home-app/staging/_expo/static/js/web/widgets-cad5b273a5651031444f9e9b0748f0d7.js", "/adhan-home-app/staging/_expo/static/js/web/women-6d38c2b2fef77d2d731445c015aa0f1d.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-3d9fe5a144d774e250e1e13ea48b76bc.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-cc679d11080ec87d787df012621cf0d0.js"];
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
