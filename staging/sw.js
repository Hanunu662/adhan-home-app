// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v178-v178-rc14';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-4554b51bffe479c6aaa63650cc17fddb.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-b5cb8b960b12cc38c4934ed1edb39e51.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-04e3edc676a86c29acf4820468caf8eb.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-9367508c39c41ddc4418d3f938d2360a.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-f931e89712f7b12463877d30c0c1c891.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-08d9e36b24839d63d3e13fce1767d96a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-348242060f3a058cb815254bc6a9bdb3.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-3f990e8129e710351e3a93eba5502a5d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-6373a78430f33e89f84de29b32e37b50.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-6af7a14f3936dfd4edd89c5b7ffed4d5.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-73a25c1374902160b04260af3e01c33c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-9a2adb03b55cb59c188895e960905f86.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ad96eaa5a5160af7b350ce636fde7f32.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-d0dc6114d234e51b079742ef04e7d938.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-e6bd9f4b6746fdb8cf317f03af5090d3.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ef8f540712a2534f37f3a0ff9b13729d.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-c2d5e71584d5988e6be9f713099f2dd0.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-01b0d476c690f8b9d3e9565280cb3c5e.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-a6e94cb0e0e84723150bdfee646ddc4a.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-d11661ddaab7135cfe950225f9b3f1db.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-d1fbee75fd2096dd74b22632bdcc3538.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-175341bc229055fbe78cc76d44aef70c.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-62d7bd8824f5d82575f963d987da76f7.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-ec86289787338f1812dbbe5c797d5568.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-37cbba0c3a05b5e68f9c11d8ba87c00d.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-5d4f08951b8dca26f7eb2ff645d4c7d9.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-619637e30116678a4d2f3c405fb8370d.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-79548262c20640b20670cf275d460d67.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-efa5c096f62757477a7e5ad172ddf479.js", "/adhan-home-app/staging/_expo/static/js/web/__common-31194303e356050fb8d6efb4cde469d0.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-0d9ab1c9e216b19340cc65cacb608b4f.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-141fc545456696548a23d9d05adae545.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-cb1e5f3e80bff034756579b0e5f498be.js", "/adhan-home-app/staging/_expo/static/js/web/account-56a8a6dd6d52f1a7855e5775b8d735df.js", "/adhan-home-app/staging/_expo/static/js/web/adab-54d795e6efb45eb6d786f6faafb3b283.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-b20e0a1d5e3d57d43d51ef853a30c7c0.js", "/adhan-home-app/staging/_expo/static/js/web/admin-c7d027f59456bf27a0b5d22204130d3d.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-356808be2bd27ee7438baf75a023918a.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-ee6dcabc5a91e29022a52893a4828250.js", "/adhan-home-app/staging/_expo/static/js/web/ask-398a22875c44856f5e62b37d6b29add8.js", "/adhan-home-app/staging/_expo/static/js/web/audiobook-a4a39f365fbf41229a5b965ac1a6a834.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-7ea980dfdf2b5a4169e1554429b35d8f.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-0a9d2cec36f3778d2f3b3522199697ea.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-7643af90f8c44ca4058873a1189788f8.js", "/adhan-home-app/staging/_expo/static/js/web/book-c96185c07ea260b5a408f749ef60cc85.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-92abfd94d6a1353e8a6a9c6d6b9fc8a2.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-b08b34ab8caf625f304115d149ed65db.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-432f4a0fc8694e9bb406f43542db5a74.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-8286b7256cf3958ffff0e93c3d55fbfb.js", "/adhan-home-app/staging/_expo/static/js/web/chat-00a78c4bb8bcf9dbb08df34892432ea7.js", "/adhan-home-app/staging/_expo/static/js/web/check-d69bb5d09b4df5e6492649f526e7cade.js", "/adhan-home-app/staging/_expo/static/js/web/claim-5565f6a8789a501a11a84dfcfed28133.js", "/adhan-home-app/staging/_expo/static/js/web/collections-9f3da8e236a37607ec912c45d43db4e0.js", "/adhan-home-app/staging/_expo/static/js/web/companions-f1fb358626061ce383511b94783c467d.js", "/adhan-home-app/staging/_expo/static/js/web/consent-41159470d527530a52ddf26929ab2b7b.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-d8dd277597bd4c9731862d294eeff1c9.js", "/adhan-home-app/staging/_expo/static/js/web/costs-64d897c9d51f4f91ff10ec978542b33f.js", "/adhan-home-app/staging/_expo/static/js/web/counter-60559a5cf7f2422748fa51159b23b8ee.js", "/adhan-home-app/staging/_expo/static/js/web/dates-97b47c7016bc782692a4fa49e003a8ff.js", "/adhan-home-app/staging/_expo/static/js/web/detective-bb0ad3c9c0aff730b14f6c58d283a97c.js", "/adhan-home-app/staging/_expo/static/js/web/device-tests-e5d10565891e5a2657e9ea469ab365d8.js", "/adhan-home-app/staging/_expo/static/js/web/dialect-f28d36be164251d032ee4f2c23c67649.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-3e4573b36f20d2a09e0d1f8c08138170.js", "/adhan-home-app/staging/_expo/static/js/web/discover-0aa48f6ac841f57ff9b7180fd816538a.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-a6f2b30161ea1ab301ffd23cb7cec257.js", "/adhan-home-app/staging/_expo/static/js/web/duas-8528ce54487501ad5a4284fc5f83db2c.js", "/adhan-home-app/staging/_expo/static/js/web/edit-3398426c6b1ed3412de337dcf6e6087f.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-d08c746c6e3ebdfac39d475c24188414.js", "/adhan-home-app/staging/_expo/static/js/web/entry-fcc15375120890a19f7a6c26edc52e59.js", "/adhan-home-app/staging/_expo/static/js/web/events-b126e9712c48b694c3d47ca25833f074.js", "/adhan-home-app/staging/_expo/static/js/web/explore-188cddb27ceb71366dbf39146272a27e.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-f697499c0058a65c3a994add2ad2b46d.js", "/adhan-home-app/staging/_expo/static/js/web/features-6cb25e42616152f72f7f8a61fc2fe761.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-e4387f9a1a2647a8089561b3ecfe34c8.js", "/adhan-home-app/staging/_expo/static/js/web/flights-603b0091671a4f115561541a91d550fb.js", "/adhan-home-app/staging/_expo/static/js/web/focus-0833c15d45fea0ca27bb637f6796d52a.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-fe72b365ade28a45c1033b9a3364661b.js", "/adhan-home-app/staging/_expo/static/js/web/food-597a1a34d6a6f82683990df46e94a5a5.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-05a0408391f3cf40ebdb13b136c75e9f.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-51112512b7cb9867ad3cef8b92ebcd24.js", "/adhan-home-app/staging/_expo/static/js/web/french-11333c6a402d551207b4904bc07161e7.js", "/adhan-home-app/staging/_expo/static/js/web/garden-343efec09e68353ec4d223c65c1c0188.js", "/adhan-home-app/staging/_expo/static/js/web/german-7985cb58b88d61b3e0e868c5aca4b9f5.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-dccda2ab51fa721acd5ba8011384b6dc.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-6e3d86abecbfc86fe6b937dc14033d59.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-lists-f684c1d6e50c5eb04afc5a05dd964e8a.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-92adf7f9bbaa6bdcf513bdeb196cf69f.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-8c685aff7196df0b236e69e0fe1abd86.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-f84332e585c0e6b6ef3cde725744e024.js", "/adhan-home-app/staging/_expo/static/js/web/halal-96d8e0113d0422875e1eb72fe7a1b080.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-4687f15dd4d387af6c945ff235708184.js", "/adhan-home-app/staging/_expo/static/js/web/heart-5180b4522a79e7c2123c6c7d63e1b638.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-3c10bad73c7bbbbffafb23ac36a918e6.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-8b4940585abb421a54086532e9896ce5.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-c26120e8a1fac983ea7ed6d0ee6b387a.js", "/adhan-home-app/staging/_expo/static/js/web/history-1689e4b8798b2ea44256352725e392d5.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-25bfda6d11996f53a8f0382e1f0c9659.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-9fd84315fcd848e37ad5c776e2f90391.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-8b75a3e8e03532bf62431529d560cb4a.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-129d11471aa4726beb5165f1d71be517.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-c2c38a0d9ba57d0678517d1574a513c4.js", "/adhan-home-app/staging/_expo/static/js/web/index-03b48a01ed0e1931daa2b4140089bcae.js", "/adhan-home-app/staging/_expo/static/js/web/index-11620e7d98893ead53b2d21a2ecb967f.js", "/adhan-home-app/staging/_expo/static/js/web/index-147178c1b12a236b4cc27aa251647956.js", "/adhan-home-app/staging/_expo/static/js/web/index-2046d758970fbfcd7a6dec23e1b9d022.js", "/adhan-home-app/staging/_expo/static/js/web/index-269f3c0bc9f0974e4d440a3cfc534436.js", "/adhan-home-app/staging/_expo/static/js/web/index-2c2a4d2b231c8d8042dda3b707aba2f8.js", "/adhan-home-app/staging/_expo/static/js/web/index-30a88bab2ab3a42db0b8f758a0d9b9e4.js", "/adhan-home-app/staging/_expo/static/js/web/index-315b8619e8b0c73d1e92a19c92668844.js", "/adhan-home-app/staging/_expo/static/js/web/index-50555d95f3f12051f004995ebcebedd5.js", "/adhan-home-app/staging/_expo/static/js/web/index-789de4e472595e25e7e81d4b6c1329e1.js", "/adhan-home-app/staging/_expo/static/js/web/index-885ec3e8e0c0b75b2b40443009950a4c.js", "/adhan-home-app/staging/_expo/static/js/web/index-8884802ebca681ea2d222f98c67b7561.js", "/adhan-home-app/staging/_expo/static/js/web/index-9047c20cd268d78ff1547cf5897f1511.js", "/adhan-home-app/staging/_expo/static/js/web/index-9d388c111dbb223e13a4437770505abd.js", "/adhan-home-app/staging/_expo/static/js/web/index-a7ef2914f53ac32fb8eff45ee12e0049.js", "/adhan-home-app/staging/_expo/static/js/web/index-a856f0e0ec13b67b62be1ec4e0d5d767.js", "/adhan-home-app/staging/_expo/static/js/web/index-ace7c4dce394612542fb9e3fd7f5489d.js", "/adhan-home-app/staging/_expo/static/js/web/index-b84ae5aac55cb29c215968cb279d517b.js", "/adhan-home-app/staging/_expo/static/js/web/index-bca8496252c5b777ac70d5b1b0a5e80f.js", "/adhan-home-app/staging/_expo/static/js/web/index-c27cdf35e741560885e635fc1148d4d7.js", "/adhan-home-app/staging/_expo/static/js/web/index-c6ba0844fd72df38a581341ea919974b.js", "/adhan-home-app/staging/_expo/static/js/web/index-ce77d8fbe01344db4234f2414a346dcf.js", "/adhan-home-app/staging/_expo/static/js/web/index-f5eedc2c4756fee6f374a313c6b2e24c.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-f01e1ef07ada654466ce54d42c82d5ef.js", "/adhan-home-app/staging/_expo/static/js/web/ink-cbd419d08ef0345d1e4145b4190252b0.js", "/adhan-home-app/staging/_expo/static/js/web/install-0d5683165cee9dd3c112082ad5ad081d.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-9bffc977ec8c4a9f55432fdf65c95cf0.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-743aeec7af681f920bef72d2c17ba010.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-db3f60b4629f52a9fd23e8ef7b83b71d.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-27e932db42eb350d4c64a3db0f8c278e.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-d3af90cc602ae7c7ceb118ba95ec0b51.js", "/adhan-home-app/staging/_expo/static/js/web/journey-97eb16dab6757ab7b399d74ebdc594bd.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-1eb74a33a99fb0d390125bc6c16abd71.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-d9a559f46495bb9d127a8a1f903bc7d5.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-86d8b31d7afe5ecd58dd1311e1d1b5d7.js", "/adhan-home-app/staging/_expo/static/js/web/kids-60e55ed1b725267ffadce05123c5f7be.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-117d257d740c0d6673a1590d581f6aba.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-d52b8cc8ac69e21858a5fbeb6c494fd7.js", "/adhan-home-app/staging/_expo/static/js/web/korean-4ade0665d869f0e019a6597e5add88b9.js", "/adhan-home-app/staging/_expo/static/js/web/learn-0aa7610e34360c1a6c711610b26a41b0.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-bc70ab0b12a516cf37b2027defc9cbc2.js", "/adhan-home-app/staging/_expo/static/js/web/library-31cad56553eea7663acfd747dc5e015a.js", "/adhan-home-app/staging/_expo/static/js/web/listen-3bfcc2ac5f28306942a892823795902b.js", "/adhan-home-app/staging/_expo/static/js/web/live-8d911b08572c7cbfe0440eaa93778316.js", "/adhan-home-app/staging/_expo/static/js/web/location-eb44231dab1c420c32fbcad4ce1ace0a.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-059f0ba35158b6b366064547c0897a88.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-0d9be2fa3359d7a3d12d1dddc776ef4e.js", "/adhan-home-app/staging/_expo/static/js/web/me-a64e286d4652d0832b31dc5444f991b7.js", "/adhan-home-app/staging/_expo/static/js/web/method-203e0fb03cd055c85afd2dc5cdf0a875.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-65fd74ac403af5f8dbd4df1363bd3cd5.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-b79ecdcae9efbac27b2309e21fcb0eb8.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-fb0f7749c49a4df4dd28e9e384b5271a.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-f9abfdaf627581d8fbe4aea118289739.js", "/adhan-home-app/staging/_expo/static/js/web/names-06a4ed1c554ea4a20104549b36891c0a.js", "/adhan-home-app/staging/_expo/static/js/web/names-7c86bfe69a9f2d5df27bd76c6acf9da5.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-f20c3dd3d3724a67409be40538d02d16.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-3115e630122e0a40047695626142458c.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-4fb0395fecfdee4fb913e3ac653f570c.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-58e14a43d5c4f29e4ad9949ad8e8758b.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-24bc5d3b981e4e7d72f4f81a7b7e0b5c.js", "/adhan-home-app/staging/_expo/static/js/web/packing-9cae232466c45bfd94f589d71c23eae4.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-26a7e6926efb28b1aa5b6f9db641bac5.js", "/adhan-home-app/staging/_expo/static/js/web/persian-278e7c07647cc5be3c7c23f2c39085ba.js", "/adhan-home-app/staging/_expo/static/js/web/placement-ba25a850e155b3a9b2e7b6e8ed27f611.js", "/adhan-home-app/staging/_expo/static/js/web/placement-f1d3039c996bad388e88227c86fb902d.js", "/adhan-home-app/staging/_expo/static/js/web/places-2434895857a1ea9dbc8da0892b8da955.js", "/adhan-home-app/staging/_expo/static/js/web/plan-5a20a796c7cc946790e7c317baa73b13.js", "/adhan-home-app/staging/_expo/static/js/web/plan-96ec4652bbae5793b67b46a1a79d6756.js", "/adhan-home-app/staging/_expo/static/js/web/plans-b511bd391a4270ac39973d06df94ed5c.js", "/adhan-home-app/staging/_expo/static/js/web/player-f251b10ca65add0e3bfc5c58a198f110.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-2c23f06f4dff54d664096a128b9ad030.js", "/adhan-home-app/staging/_expo/static/js/web/practice-19b41cac2b3e0e6d665b97185715a157.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-6485c7e24d28f9bebc9b6479192e5299.js", "/adhan-home-app/staging/_expo/static/js/web/premium-d157df6f72dfeddd5a2b054263210cd6.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-52782727762acaf17c16041f8939f6af.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-a8bbfc42a270b0ae4765d1193f900a82.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-e8411f05ee8fb62b9d11bb963269e09d.js", "/adhan-home-app/staging/_expo/static/js/web/protection-c8d080749b8365e38e63de0581221d71.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-b1eb449cb5aa5376675d2fa8cc961c9a.js", "/adhan-home-app/staging/_expo/static/js/web/qada-e6bfe25276a92e144fedd947f743320e.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-4de6876c822f0f7198ea37fc9fbeb34a.js", "/adhan-home-app/staging/_expo/static/js/web/questions-fc0c86fe7c76e568c2c7059481e48a5f.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-c521d9a86e0eaf290284845e057b0e3a.js", "/adhan-home-app/staging/_expo/static/js/web/quran-b03a1c05704067bdef830cf7b32eaf64.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-027aed2bb57f65a9ae209b17ba4dae96.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-b4cf7a36fa19214e2c483770e4b06cf3.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-2aa65bff52e1a4e0dbcc1ae155f6ec26.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-2e926dd11c4417cd4e2756f06d4328ca.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-4b916ae17118d1f784ffbd30325699b5.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-9503a56e593be1252e8cfb5e2f2f9b18.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-57ebe6aea605e90c0cf82d0468daf9fe.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-438e64b3255789d939aa2e877b3e4607.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-acaaf08066c76beab92df1213b288792.js", "/adhan-home-app/staging/_expo/static/js/web/record-aa5d4db0c3f958996ff150be01f45ae6.js", "/adhan-home-app/staging/_expo/static/js/web/relief-5933c7e702ce179a162d8eca48acfe11.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-1246b36d2050de00169d1370a7659731.js", "/adhan-home-app/staging/_expo/static/js/web/review-79af9a2c38ef3aa348d192b239905d28.js", "/adhan-home-app/staging/_expo/static/js/web/review-f3e0a70f4ea610fdd7ca7c3313632d65.js", "/adhan-home-app/staging/_expo/static/js/web/salah-79c77dae0394e05f40226db627d295fa.js", "/adhan-home-app/staging/_expo/static/js/web/saved-e8801d7add1d2b916e47efbfe18ebbd0.js", "/adhan-home-app/staging/_expo/static/js/web/schedule-518661eafc83534fc898db1172461ac2.js", "/adhan-home-app/staging/_expo/static/js/web/search-d5515c92817c80e3825ea69f8146d282.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-0a8c1108fc6b082e293503505e3100d6.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-9a8374b48db8fd272c5d4228ca362fc2.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-68462cee16ea2ac0a9cf97f344de7ed8.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-5f9b67d6804edebb1d6e118345a53220.js", "/adhan-home-app/staging/_expo/static/js/web/settings-61ee4352e12ed3454cec971e72f5ff02.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-a04ade5006d94e52fac8d1f7ffc41de1.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-d44f05a93b6611293c016907dea50720.js", "/adhan-home-app/staging/_expo/static/js/web/signs-980031ea3711c2f2c0baf4bf6cdd7738.js", "/adhan-home-app/staging/_expo/static/js/web/sira-2ffa2d14791dc63f8a3ac22633d48b76.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-f07bd9235da9b74560ae4528fbfb2c69.js", "/adhan-home-app/staging/_expo/static/js/web/sources-c3860e872d342c1ed980d184770f5ab9.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-ea6eb9e779d482c250a3cfc8e22dc62b.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-fc4844d3064547c3cc67058f706c7e2a.js", "/adhan-home-app/staging/_expo/static/js/web/spell-635461473340a266bc654f36795aafd2.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-a6e1e00ceb4378249029f63de2b35bd3.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-b2fb96f5782ef824c7bda14fa155820e.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-fd6fa10a48fd322068ca47ef5202469e.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-71aef6044f046fbcb2da1613de14f870.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-452cda9cb02c878ead89198ccf7c9b1a.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-23da502cb3a006225e404b283ba5cdd8.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-77e661ca24e9c918ba8fd0c54ea98c50.js", "/adhan-home-app/staging/_expo/static/js/web/ten-4756868648c843a612db35d9bfc59e7a.js", "/adhan-home-app/staging/_expo/static/js/web/terms-684b544d3bb30191aafddc946b0f219e.js", "/adhan-home-app/staging/_expo/static/js/web/today-7b28dac3389f4959880e3068ae341b2d.js", "/adhan-home-app/staging/_expo/static/js/web/tour-493e2619e9b3ebc06d7c38b598066584.js", "/adhan-home-app/staging/_expo/static/js/web/travel-ec38ac026d46729631f3d769f6e3ba91.js", "/adhan-home-app/staging/_expo/static/js/web/trip-41be87af7addfc46c067c48f23e07702.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-f046b6925be2365edcdaf252e49518c3.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-077de0e82680cd3962ea7e68ba922244.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-56a55fd470d8638fa588a2379094cb93.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-call-a4797129d152902306071bb73f91aa3e.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-4a53ba454fa348be076742c843b8fccf.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-02ceb8b7db4441c967f02e51f6d841b9.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-20c9d951b9db8c692c29987eaffb9300.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-8285fed1af726a732a85eb301f8eceaa.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-2b5fe2cff1917bdf5cccda5d98e773b4.js", "/adhan-home-app/staging/_expo/static/js/web/variety-d31af895ce9280e7b5f07f7aa5cba8d6.js", "/adhan-home-app/staging/_expo/static/js/web/visa-45babbf6c0011dd04793ec3c02df712d.js", "/adhan-home-app/staging/_expo/static/js/web/voice-545857e62d811e071c6b38233de0426b.js", "/adhan-home-app/staging/_expo/static/js/web/voices-5b518782e7f5dcee9e94bceb44b35fdf.js", "/adhan-home-app/staging/_expo/static/js/web/wake-ae0abfa824b1dd4bf2e0f5d99b7019fb.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-04736020b0224528e9e8563dd9f452d9.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-1f447249b4aab8b3ded726c2f2982d35.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-7384dea096134402bab48792eef6a33d.js", "/adhan-home-app/staging/_expo/static/js/web/what-works-7ab6b3ee71475dec53252d9b3a56162d.js", "/adhan-home-app/staging/_expo/static/js/web/widgets-c6abb6d48a247c58d626f23f73f01910.js", "/adhan-home-app/staging/_expo/static/js/web/women-a3bb396365023fa0cd5e1fcc98ce73cb.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-1dd37ccbc2b8140ae14111b8033ded62.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-76e265baab22887b9fe87d7f10dece6e.js"];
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
