// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v177-v178-rc7';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-53f34b1878e0ef9e9831112bb277eeeb.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-4e0987e98041452b5fa5d750d0011691.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-1f1735a5a438a086f1766dd2aeed01b7.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-7e3d53b54a499dc468008182b98a7c24.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-21f6d155853377a19ebf55d4c8d0cf52.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-100a209cf0d22941220c3d1d45ba2d03.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-365209b027f750d5d03743ebb142ac5e.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-6c1c7967699e47442c172663292cf6c3.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-90c4ebffb949612d16d3c62f6e298781.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-9c551304f2236fda85a6b3a43ac2d3e0.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-9ccd85cadd780aac19f63a4ee9d7dbbb.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b89ed207472efa5758fde09bf02e31f1.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b950970aa706d1efda8962dc4f86c3f7.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-cfed15b819997b28c0a675c26f81521c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-dc3dab8156c53d594de96dd951995f75.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-eb522892b9198f5ffd7a3307a0404d4f.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-3591bd3215285e00dd2661ed7c572815.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-74833882814f4c792ddfbed6868ea6c3.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-ab502c009f30151eace2f5b4aaf8161f.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-ed4fce811ce6442709e36be65a0f4c4d.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-65e9954531adc31bdaf478ed6dc182be.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-0297b53ce3a026ca24b188f76d1e4035.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-9148e443def2f92b1a119b41da8b1725.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-df3db409ef1fcfd8e515b22965d71902.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-1f72c85d065739098a00d54aeed58397.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-88df22a209f2097c84b0bf8a237782f4.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-be6cccc4a214d92fe54d1b3f40dbc566.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-d0ef915866bd09198767f82554af6766.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-feaaa8faba348b0681109414b21fda83.js", "/adhan-home-app/staging/_expo/static/js/web/__common-7c5cc8397012359bc530b686083e0e99.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-231bfbd4153ee51f5eef1868eeb673ad.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-59e8dcc71b9d6ee99bccb52555092245.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-8d70d380ce8112b5ee9f1de1b0958102.js", "/adhan-home-app/staging/_expo/static/js/web/account-f980bf928a81e4b0325e62fc5dff2eaf.js", "/adhan-home-app/staging/_expo/static/js/web/adab-2c302032dd7e72ccbf6b68b850a5488b.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-4105f7d059866cfd94cf67749592c199.js", "/adhan-home-app/staging/_expo/static/js/web/admin-f27b938bb8058ab6d658ebe8886b5797.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-51dddf1b6c9fc4f528c0e6a1e56729b2.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-c540931bda0ecd6a8d54872105fe5409.js", "/adhan-home-app/staging/_expo/static/js/web/ask-ba04b4ec6cb82117fc9aaadeb7f578f2.js", "/adhan-home-app/staging/_expo/static/js/web/audiobook-985db172547ea1579f5f21977acea9d8.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-78e4db5b526b6582636a84a6580c4ec2.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-456b2c4739ec0fb5f4cb1561e7021aac.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-7481be13f74b14f0e80307499ca6a1e0.js", "/adhan-home-app/staging/_expo/static/js/web/book-68018a9476b44028367ebaff1a7ed11b.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-0e458b7939a39b7b075afe39aaabb8cc.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-a1d1a3aa76495a339d2c27705f90b26e.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-842aec95cfb79184fe2a1ad3572aa861.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-b9b5dd5e23e86d35cbf304ae2dbed4e5.js", "/adhan-home-app/staging/_expo/static/js/web/chat-180c11d61a0cdce438b528a991d2c40c.js", "/adhan-home-app/staging/_expo/static/js/web/check-a369d18363dcd7eb51d1314ab262da67.js", "/adhan-home-app/staging/_expo/static/js/web/claim-9bb90de157829dcc960c1411c2a8249d.js", "/adhan-home-app/staging/_expo/static/js/web/collections-6dd57d00e9a2402065988748a621bf93.js", "/adhan-home-app/staging/_expo/static/js/web/companions-f68323de518d1b569debf27a73cad6de.js", "/adhan-home-app/staging/_expo/static/js/web/consent-7640417c75adf73bb4cdc090136da7c7.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-d9ea4a6b51e6f316643b3df83dfce382.js", "/adhan-home-app/staging/_expo/static/js/web/costs-813f357615dce7aa536801b87d08b008.js", "/adhan-home-app/staging/_expo/static/js/web/counter-9fc1c93e6b1371cd4cd827b3d9fb2f00.js", "/adhan-home-app/staging/_expo/static/js/web/dates-832eaf745e616ed419e67e69c0635b2d.js", "/adhan-home-app/staging/_expo/static/js/web/detective-4577aa0d581a10769620d75e48ca5958.js", "/adhan-home-app/staging/_expo/static/js/web/dialect-6eda622e5d00fc70ce24b76fda03b04b.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-d6099ba1f340cedd8c9cbc42dedb745b.js", "/adhan-home-app/staging/_expo/static/js/web/discover-4c847701d78e298634569812bec02d5c.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-f5df1294e4a6a1fd2ff4e63fbabeaa10.js", "/adhan-home-app/staging/_expo/static/js/web/duas-7a859cf80be3b674e7629451847253bd.js", "/adhan-home-app/staging/_expo/static/js/web/edit-2e2b54bcce7113a69d6ec9567f7399c2.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-405ca5102ae01bfb807b605be82098c7.js", "/adhan-home-app/staging/_expo/static/js/web/entry-0bfa7b24567bc2e382c724bee77c2f83.js", "/adhan-home-app/staging/_expo/static/js/web/events-357526c7b8ebc26ef896562c8360050b.js", "/adhan-home-app/staging/_expo/static/js/web/explore-7366149d591fc76bbfd3a4856db5c614.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-01d9d267d227d3f2e485d8dbf6629a81.js", "/adhan-home-app/staging/_expo/static/js/web/features-3179f95e14806d69685db66352010d0d.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-d5e9745e8d7ce61f4ba23f499cb50fb1.js", "/adhan-home-app/staging/_expo/static/js/web/flights-9710048f24fbcd237a30b5d87affbb8d.js", "/adhan-home-app/staging/_expo/static/js/web/focus-4f44a759f63f9c1f71e44eecf8d8f944.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-5106dfe3ac8dce3f95a51b0888c89a8a.js", "/adhan-home-app/staging/_expo/static/js/web/food-ec3368cf264d03b1254dfb7ffef666d4.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-5c9bfeb9553d38d3e3c014bac690467e.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-70b03a58f14b3317b264785c9690dc9f.js", "/adhan-home-app/staging/_expo/static/js/web/french-ba837ddcf506d8c5a2f4ad00a8d39325.js", "/adhan-home-app/staging/_expo/static/js/web/garden-823038dc58e7a0f0ba0ae2595579cac9.js", "/adhan-home-app/staging/_expo/static/js/web/german-060d1cc5e7b0ab80a77d4370ff1062a7.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-26b55db362931a04e6a2d4aadf3b8523.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-80a167e1662aa03346b5b3a58c6e4f1a.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-lists-21703ac92c0bb88d102deb565bf8e96d.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-e497c20be5b3d80eaec0badf80f02280.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-06c7537be7eeedcd6ad99bcb4a13bb5e.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-e2026a0f818e70202de458feec6b13d0.js", "/adhan-home-app/staging/_expo/static/js/web/halal-8c816276708e48b44434bdcc2fcddc08.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-257b9f5ccc977f209a3f74d0b2c5e97b.js", "/adhan-home-app/staging/_expo/static/js/web/heart-6cb09f7db59ccfc13c6091596ab8f71e.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-1c0a101ab9703d4a54129ab39e67b350.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-a22ad685dcd07246c9f7e41bae5eff98.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-27c15f1424257578ba8bbd40849adbaf.js", "/adhan-home-app/staging/_expo/static/js/web/history-b3159f01c81f1a8d484c266037b12451.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-25543302389dc1e19ccaa9b724582707.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-6ca61a94c33d91f91c398d51634103d9.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-904df850f6cfce0a1d8e814b4fc54875.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-a127f37014737c5dcfc0ff6c6eb13d97.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-c6fd24cae577dcca581836c27697ab9e.js", "/adhan-home-app/staging/_expo/static/js/web/index-0a7d6a17b3052bdb5b3079fe3a06b28a.js", "/adhan-home-app/staging/_expo/static/js/web/index-0ccd37c3405f855781cb79279352f487.js", "/adhan-home-app/staging/_expo/static/js/web/index-0f11e20452394702157291045823d98b.js", "/adhan-home-app/staging/_expo/static/js/web/index-200221d8efc6ce444b106a06c74140fa.js", "/adhan-home-app/staging/_expo/static/js/web/index-231561f605f7fa222eb735ac741155d7.js", "/adhan-home-app/staging/_expo/static/js/web/index-2c9519fa7376870a62a616d972ce6a5a.js", "/adhan-home-app/staging/_expo/static/js/web/index-328c318b50e35560f60dd09b1ce203c4.js", "/adhan-home-app/staging/_expo/static/js/web/index-36ad45736171e61eb57a99e4b366a749.js", "/adhan-home-app/staging/_expo/static/js/web/index-39d3ef3b00e8f39401d24ca4b8efe9a6.js", "/adhan-home-app/staging/_expo/static/js/web/index-3b43b360bb25e7bd0187b7be18de8b49.js", "/adhan-home-app/staging/_expo/static/js/web/index-60906895585bcfcefc0e778b2e156ed0.js", "/adhan-home-app/staging/_expo/static/js/web/index-61145b653419ae216d5f21e495a1de54.js", "/adhan-home-app/staging/_expo/static/js/web/index-6127af45efb8b54bf67f5f8ecc8c642e.js", "/adhan-home-app/staging/_expo/static/js/web/index-724584e3385fadc2860e7437c23a673f.js", "/adhan-home-app/staging/_expo/static/js/web/index-83960362d2a2849676c4558def02c81d.js", "/adhan-home-app/staging/_expo/static/js/web/index-abb842a223e1a2a7af080938b1fdd40f.js", "/adhan-home-app/staging/_expo/static/js/web/index-abf0d2d52f17b76db3d38c56e3ebf9ee.js", "/adhan-home-app/staging/_expo/static/js/web/index-c3910e51294f710e2396b07d9d92f065.js", "/adhan-home-app/staging/_expo/static/js/web/index-ced7f95493264d29a8a4b9aa9cb15247.js", "/adhan-home-app/staging/_expo/static/js/web/index-e96a42c52b3a67d02355ce7de56f80cd.js", "/adhan-home-app/staging/_expo/static/js/web/index-f1b9c383de232f871dbf9905d4f2120a.js", "/adhan-home-app/staging/_expo/static/js/web/index-f31e9215538e7434abed7d32595f81bc.js", "/adhan-home-app/staging/_expo/static/js/web/index-f52cdddf933b6b9b7015e130d48bc4bb.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-69fb2b42a092c2c644b7b7326a90052b.js", "/adhan-home-app/staging/_expo/static/js/web/ink-80ce40bcbaa867235592a5c150e84ae1.js", "/adhan-home-app/staging/_expo/static/js/web/install-665baf7eea86bd00727f260d81f89bf9.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-e158e8febbcefb3a7afe8dd88775b761.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-ce8939d7ebaacdd5cc810b72729dcdfe.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-f6421f654bf8069e985a2dc1d44e96b8.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-33e778e882957b65bff6a08687759579.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-cdbadea9024f3209bba19eab5b3868ce.js", "/adhan-home-app/staging/_expo/static/js/web/journey-7b7b0605542d54e61eead14b95662ad9.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-f3988b86cde5692613cd31c84d29dcb8.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-1a22cfa36cf39d89530e39f6b4453a70.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-082438bd3629e17a7b8000d008ffdad5.js", "/adhan-home-app/staging/_expo/static/js/web/kids-f233e726574a4875d46f6950e6c8b4d5.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-a3e8e317039de3521387addf816f8318.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-867140400fdb6a1ee5868bcc4130d4c0.js", "/adhan-home-app/staging/_expo/static/js/web/korean-a4ebc7197cdae5fc100e09002d4088a6.js", "/adhan-home-app/staging/_expo/static/js/web/learn-893e4faaf6679745a587eb890eca8a12.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-125368d9680de8717c53247c2a98d22e.js", "/adhan-home-app/staging/_expo/static/js/web/library-f4f3dac14b9288237b0c13e9a42a8bd2.js", "/adhan-home-app/staging/_expo/static/js/web/listen-e31786c907edc943b0a0a1ce7a191277.js", "/adhan-home-app/staging/_expo/static/js/web/live-1e23b4bc449b1f45b77c531a51651ed9.js", "/adhan-home-app/staging/_expo/static/js/web/location-0950ea07ecfeaaa80ff85edaaf7ba075.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-1c6f7308feb3f2dde99194e5741008f1.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-f5813aebbc431ed7809aa81466a07bbb.js", "/adhan-home-app/staging/_expo/static/js/web/me-5c3cbb0e72dd604a118d0f1a104ef024.js", "/adhan-home-app/staging/_expo/static/js/web/method-0d98b87f46280ad7decb174535a1d5c4.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-7e6d35bae9b74f52e72de86b1a4817c2.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-5b08330f9ed43a97dee95d92b75fd447.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-14b238bb98132bb32ff2345d3df02b59.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-8752a84b26e79ce41cc994b799c1976b.js", "/adhan-home-app/staging/_expo/static/js/web/names-bba2dd1067576b0bf55fbdf5c07c032d.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-54881b8c596e023ea634b28ad775e876.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-698de22acedaa195854c1e2e2d34084b.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-8eb2c22107572a4f8008c7642fc4e2c2.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-edfd9b39862b99ae6aae7776e9230521.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-e0d20e114db5c56461dda7d5925ece70.js", "/adhan-home-app/staging/_expo/static/js/web/packing-4bc76765d13cd274ea344898c688b61d.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-1cb6deb9d56f7afdb191114d982cfacf.js", "/adhan-home-app/staging/_expo/static/js/web/persian-356f2d1ee978ef15e6b89f706bd0fa3a.js", "/adhan-home-app/staging/_expo/static/js/web/placement-a2556ac89567a254314af9e7c08fca60.js", "/adhan-home-app/staging/_expo/static/js/web/placement-e320208d42203da0ec8fe7e9e7415e8a.js", "/adhan-home-app/staging/_expo/static/js/web/places-6540139887258d4b1eab160fbef68c30.js", "/adhan-home-app/staging/_expo/static/js/web/plan-242ee53054e15f50559136cb0b603aa7.js", "/adhan-home-app/staging/_expo/static/js/web/plan-582df203814f430fba7db73361a6e067.js", "/adhan-home-app/staging/_expo/static/js/web/plans-2e8e06d77c911bb53cb53de4048038de.js", "/adhan-home-app/staging/_expo/static/js/web/player-b597d1c3d8fdecfb86a4d92fe8f550f9.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-c1979c9996bfe7a194772d2199653d60.js", "/adhan-home-app/staging/_expo/static/js/web/practice-b045e561de52aabc74e06d4060c41383.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-f5ca24c3f667ded22de9cc6ff8ab95f9.js", "/adhan-home-app/staging/_expo/static/js/web/premium-f18f8a0bf858809a756477e367002f5f.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-a6362e7fc516b919b430c6aa157a5aff.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-066593e1986a2ddd0f34028f918e1c98.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-850b2fe29123f38b5bb95838b6edcd4d.js", "/adhan-home-app/staging/_expo/static/js/web/protection-615e73ab9dcaf59104bbb496c50ec9bf.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-f739bdc0d174b07688615b418633ce42.js", "/adhan-home-app/staging/_expo/static/js/web/qada-6f4b96ff9518b39b083a8c8a132bd74c.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-6cf56c22e6bf299d1b330c334459cb42.js", "/adhan-home-app/staging/_expo/static/js/web/questions-9b0d465773954448b2d97451349744e9.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-aba1166a048b0a7e4d812d9b0f228526.js", "/adhan-home-app/staging/_expo/static/js/web/quran-c1b4808479a95f9265566d7a4008d6e3.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-81d4e45f364f9f1a438ba7dcc09888e1.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-62034e928678db0c1db0a73f4c7bfa24.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-2c2a0ff7a35bafc03c5c20467547060e.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-85a1ad016898d3eb36b42e748d9d8b1c.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-1b1c7cbd19d0f60c6ae322c7f1d29d0d.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-fdf9d28b8533294162b4d79359a5f4bf.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-13c88bd6dba2e5a8918c87d7b487b566.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-944d98c3226c6cb9f0c9292b64109755.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-c4926210fb71f1d84090a43d93c9db5f.js", "/adhan-home-app/staging/_expo/static/js/web/record-c82bfab95ec4501430cdf6bed36e9fd2.js", "/adhan-home-app/staging/_expo/static/js/web/relief-3e7df3902aa89e0cbb872ee48b0d05ce.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-eb83037b35d0ccb9408a2d10f1828b7c.js", "/adhan-home-app/staging/_expo/static/js/web/review-a660185881ea5a9835f2581d7b6b12fd.js", "/adhan-home-app/staging/_expo/static/js/web/salah-48bcae343a89135adb4f7a3d70834c44.js", "/adhan-home-app/staging/_expo/static/js/web/saved-854b941ed415d8cddb1c00bca81a99b2.js", "/adhan-home-app/staging/_expo/static/js/web/search-2db7899957d51f32005ece1bae31b1e6.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-96169786a886bb53af860faa4e2e014e.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-86f3fc1673d0c375d86cdc505c309aef.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-9e474f6bdcc3bb196e82733d78a489e1.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-664d98235132c50a9d8612a99c6f8848.js", "/adhan-home-app/staging/_expo/static/js/web/settings-1be7cf8c32a474791c32a217eb569613.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-21b426e53ff0af6a537558eecfcbe925.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-369c6cbe3ddb0f9fad311d1b9e0a86ba.js", "/adhan-home-app/staging/_expo/static/js/web/signs-aa7a85f0d6408fab2fafcf09b03a41b0.js", "/adhan-home-app/staging/_expo/static/js/web/sira-5defce2430c5d4aff13c9c571efbe5f9.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-97a467645d25c76a5f7078a22d8982b7.js", "/adhan-home-app/staging/_expo/static/js/web/sources-1c96a5a93d5566359076a51032ae9d94.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-3c48a4b3bf15c55d9dcef6836b1987d8.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-b66a0fc26ef9ac0ed7ead371cae5963d.js", "/adhan-home-app/staging/_expo/static/js/web/spell-18c70e452293712586cbc56a5f82af8c.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-2f7e10f3b37a16d40ed19c10e95152ab.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-ae77299733bd9d1a1bd04e3ca822e8ee.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-89258465bc283ae3cb38c14248512713.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-357317a938ccdaa6f8c055edc795dac8.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-e7ea149beaf9715e343187aaa9a8a452.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-05acab9abd393d690f2a2e285deec549.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-1ba0f6c2f17e0b4611e52e90defce099.js", "/adhan-home-app/staging/_expo/static/js/web/ten-f2c90d303b5a75e68b30a454ec34525c.js", "/adhan-home-app/staging/_expo/static/js/web/terms-6054e722eb505db55ba11dbb73c6ed50.js", "/adhan-home-app/staging/_expo/static/js/web/today-ba81b4770e51d4782bffbb906b4979c3.js", "/adhan-home-app/staging/_expo/static/js/web/tour-4fcd414b09cad50836a2e5fcf756c105.js", "/adhan-home-app/staging/_expo/static/js/web/travel-01c20094a5c8fb83027ca39480398b56.js", "/adhan-home-app/staging/_expo/static/js/web/trip-09c322e017b73ce90f3ed36783eb4372.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-268cc205aff9d2d9e939f5209ccecba5.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-b46c51a528c295d76db836c5c5e56e05.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-9a8f8f501779b91fbd5cd2a64e63fc02.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-f784a4c2ea5ee4e59f1e09d69f75e385.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-2cbac0e8dfefdeb739813324847b6b5a.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-308c06a31fe9aa6fd986183adb86bfa4.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-801430850c880ef5e69e4c302e995b7c.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-6bd532429e721a3f9a62cb8022a48a21.js", "/adhan-home-app/staging/_expo/static/js/web/variety-40ed93c69a51345d72975fa38778d8d3.js", "/adhan-home-app/staging/_expo/static/js/web/visa-7e0b064e4c41d92af6293f5d1c3e4431.js", "/adhan-home-app/staging/_expo/static/js/web/voice-350df6783a18d021787927eb149eacde.js", "/adhan-home-app/staging/_expo/static/js/web/wake-88e54a28d081fb784393a52fbb87adcc.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-224654c187978b41906cacf050586a51.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-133341e383112a931ff3aaef9ccf2d20.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-b5abdb773b7974426baa3f9ed24ce5f9.js", "/adhan-home-app/staging/_expo/static/js/web/what-works-ded34e956ea5c4b6532532960dcb5120.js", "/adhan-home-app/staging/_expo/static/js/web/women-115fb23f1cf628332a0b4228a496a4f4.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-257d88a2716c6e903a99611b4fa46b8f.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-b15b2b3cd295eb2e13607d5484f0bcd6.js"];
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
