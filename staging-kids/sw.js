// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-kids-v185';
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
const CHUNKS = ["/adhan-home-app/staging-kids/_expo/static/js/web/+not-found-260ff746da5bc09b5c4be08d0ad6ae17.js", "/adhan-home-app/staging-kids/_expo/static/js/web/GoogleMap-98af3bb4fb296c72c3492b5ad46c5b10.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[ch]-39ffaa32bf42259b1021b3d6df962ea9.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[ch]-8e9e40eb0924dd3e1630cfb323381401.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[code]-bcf91601b80c388c0fabbe3d13f19585.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-1df1a192089b311b68795951dc42e95f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-3531669779e4b500ceca7f505ed2815a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-3b6b67f26148e65cc261b19c0bcc6205.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-3cadba71961d5c4372a488442e1fb1f5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-50736d836ed302846fb3f80e5ae357a9.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-864f89de4fc2560a30c4906ec215b307.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-ac524a26af4747c9c8890495ed45d3a4.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-b2edf7944c4b939a3e27fd10f8ae82ad.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-c3eb653fecffd9009c5d9e30a87d8f26.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-c5daf153f24601459120a7765e709838.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-dc24036b4deff410c02d02a15bbfeb84.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-e12ef24ef0263067b152a5dcdf1a76b5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-f4cd788378699b7447f81653809606e6.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-fe843e8ccf6c956986ed0b45ea43608a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[key]-048bc349cd8b5b0bd91046d5a142a177.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[kind]-423c2f098953681317e70a1f74f036fe.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[lesson]-1d46a70c60cdf2c31c0fb188598a2ecb.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[lesson]-79265e0e21f449772805e223fa5d5152.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[n]-e5a43fadb0aa442624263bc7f51ce750.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[page]-3e442224823c83a7bb8aee5fb0813d57.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[page]-6b9fa414abac7b0a73f6620a12a4fb12.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[set]-c7137987a20d0fff037b3999fa5afc93.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[surah]-2cf1b0f77049fdf4db64300f40da015a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[surah]-77adc5d713c1cd8a8419462a0da014d5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[surah]-77fd33dde7ffe997d35bc7991cfcc1b1.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[surah]-839e41ddd051226cf7c72bd370c88e5f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[surah]-95d67cfd420710d13ff7a47ff64d91a2.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[surah]-ca2be7bbc6f388d9d88da3847ee349ee.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[surah]-d35567495947b8cfc64c107ad529a860.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[track]-c46eb029c19a731c7f6d883d6aea2e43.js", "/adhan-home-app/staging-kids/_expo/static/js/web/__common-aaef15ec9a73eb58e1ef91f107ecc433.js", "/adhan-home-app/staging-kids/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging-kids/_expo/static/js/web/_layout-327d0ae5a5a02872cbdf011431f1617b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/_layout-dca587e79253bfb8245031f38895fb3a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/_layout-f82bc6f51375dd096f5842178b2743be.js", "/adhan-home-app/staging-kids/_expo/static/js/web/accessibility-e9f44d91ae756075d7a2c112502b982b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/account-fd50d3f6bf3e0a6005c38ac03abaf625.js", "/adhan-home-app/staging-kids/_expo/static/js/web/adab-9f8389776ef3792166fb20cba88e92c6.js", "/adhan-home-app/staging-kids/_expo/static/js/web/adhan-now-61684760e722cf3b1088b4b0f858bd53.js", "/adhan-home-app/staging-kids/_expo/static/js/web/adhan-review-6ce8e6e554dfc227d56ef027827de3a9.js", "/adhan-home-app/staging-kids/_expo/static/js/web/admin-5ed64fa46d69a2d09a9ba44ec3b0be56.js", "/adhan-home-app/staging-kids/_expo/static/js/web/app-lock-0d8ca7a86f7eded9a6a725b8a1fc36e5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/aqidah-c3e8b83773a97875d5753372872f2786.js", "/adhan-home-app/staging-kids/_expo/static/js/web/arabic-word-a4ee65e3cac74deb93b9a383b9f30005.js", "/adhan-home-app/staging-kids/_expo/static/js/web/around-d772476a1b40d0485a73715dec467366.js", "/adhan-home-app/staging-kids/_expo/static/js/web/ask-075542a7db95bad3bbeb32a2234a531c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/audiobook-13c55a0d421d41c32e9ed810fa38fb80.js", "/adhan-home-app/staging-kids/_expo/static/js/web/ayah-gate-221bd53f4496543a6bde6b4ee68c2e4f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/ayah-lock-79b61edb7f195f7e2de4f5bd7d3af315.js", "/adhan-home-app/staging-kids/_expo/static/js/web/bengali-1648898352ade8ec4487ffb0a8f59f63.js", "/adhan-home-app/staging-kids/_expo/static/js/web/book-9b00fef1985ce7a3260d8c23f06ccc5b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/bukhari-570188839616806a052a21acb7fe80a4.js", "/adhan-home-app/staging-kids/_expo/static/js/web/calendar-5f823aaadb59187c4caf22119b569784.js", "/adhan-home-app/staging-kids/_expo/static/js/web/caliphs-3c1b0958f50edce22ab60afa674ff487.js", "/adhan-home-app/staging-kids/_expo/static/js/web/caliphs2-ac5e5dac0bd96e54316f42b19dc1844a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/cards-f9e2898c7b0661db848a425947a53fdd.js", "/adhan-home-app/staging-kids/_expo/static/js/web/character-145f74516c31342b831ffd509644a86a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/chat-22d9c29a2e99773b4bb1b36f4517bcdb.js", "/adhan-home-app/staging-kids/_expo/static/js/web/chat-c49ef4e8b73cf6d94d6b7d7cc1c04146.js", "/adhan-home-app/staging-kids/_expo/static/js/web/check-275d5c705c10c20c83090336c7a8b150.js", "/adhan-home-app/staging-kids/_expo/static/js/web/checklists-43d1f141f96a2db17ae88dcdac3f427c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/claim-576a30a36905b4468eea458eda05f69d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/collections-3535a552d9a18e62f9f86a36a7c66d79.js", "/adhan-home-app/staging-kids/_expo/static/js/web/companions-513c12b59288330fb03594b8557a6dc0.js", "/adhan-home-app/staging-kids/_expo/static/js/web/consent-3858c8c7369a3d67ada773a1dd1ee880.js", "/adhan-home-app/staging-kids/_expo/static/js/web/constellations-3ecc92809f7616443689444d3c91a93a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/costs-29c2689f14d7670c41c9bf5c60ff3290.js", "/adhan-home-app/staging-kids/_expo/static/js/web/counter-8a24497d254dbf5f81b31a3c9b3eae68.js", "/adhan-home-app/staging-kids/_expo/static/js/web/dates-b286667a9fce1ee2f180ca724716c947.js", "/adhan-home-app/staging-kids/_expo/static/js/web/detective-f79be87d2992456aa88778bb63f61297.js", "/adhan-home-app/staging-kids/_expo/static/js/web/device-tests-9e5a67617804179b043c93d8020abc3c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/dialect-dd72f1c971e287a5755d3a0b286b5869.js", "/adhan-home-app/staging-kids/_expo/static/js/web/dialects-6c8e9109b9e7edea4c6b0a5c934f8b97.js", "/adhan-home-app/staging-kids/_expo/static/js/web/discover-83a01ce83f4ec2c05319858e434c472e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/dreams-8854a5cd65e41ac77f35b5b5192fbb91.js", "/adhan-home-app/staging-kids/_expo/static/js/web/duas-cf856837b7138c0c30af9baa5d6f87c5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/edit-7ee34aa90c3f449b13b74ff50aaf4fc0.js", "/adhan-home-app/staging-kids/_expo/static/js/web/eleven-0e0fd7897c446d836811f4f7f9b134b8.js", "/adhan-home-app/staging-kids/_expo/static/js/web/entry-c62eab74ab9ffd89e899f9fa476929dd.js", "/adhan-home-app/staging-kids/_expo/static/js/web/events-44ebe61aa863e050f9ecab92b1cee1cb.js", "/adhan-home-app/staging-kids/_expo/static/js/web/explore-adf9ad2cef8bc5a9041ff8ca837d448a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/fajr-alarm-55d7922335e2da136cc42ba560e1a5f8.js", "/adhan-home-app/staging-kids/_expo/static/js/web/features-5d01deb66c153c0dfebf95c9a00ec801.js", "/adhan-home-app/staging-kids/_expo/static/js/web/feedback-343b9ef90606ae5475c86c8c950ea60e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/flights-93ac5faf3a5430fc90ad49792ebcf925.js", "/adhan-home-app/staging-kids/_expo/static/js/web/focus-25a17a2081359ce3df413ce3dc074761.js", "/adhan-home-app/staging-kids/_expo/static/js/web/focus-guide-f236ae5e8190dae49fc3f645304be4a8.js", "/adhan-home-app/staging-kids/_expo/static/js/web/food-2cfdcb8f3e6ea453b0ad0cf61d4ebe29.js", "/adhan-home-app/staging-kids/_expo/static/js/web/for-mosques-5e99ae08886f617e865c7b88cd0a99b3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/fourimams-8b2e9f707353cc861a8d45a174cb53db.js", "/adhan-home-app/staging-kids/_expo/static/js/web/free-books-f1cb610d573ce2ac56cc76a4d8a7b044.js", "/adhan-home-app/staging-kids/_expo/static/js/web/french-59b64a82719919e30a5e680a3d64003f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/garden-b017dde2e4ebd8f4e7843aa3c3d19d99.js", "/adhan-home-app/staging-kids/_expo/static/js/web/german-b755b393543c59f59214b7c94de46c41.js", "/adhan-home-app/staging-kids/_expo/static/js/web/glyphs-cf37073ee1dc467b97d83c34fc42de06.js", "/adhan-home-app/staging-kids/_expo/static/js/web/guide-6b45f21d0b0375f5c869a5dcf4e75465.js", "/adhan-home-app/staging-kids/_expo/static/js/web/hadith-7bb24461486718f74c733bd52cd04946.js", "/adhan-home-app/staging-kids/_expo/static/js/web/hadith-lists-45a049762d6e4bb327902daecf073bd9.js", "/adhan-home-app/staging-kids/_expo/static/js/web/hadithbooks-4e29a791ccbf1bb1971dc67c8465c89e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/hajj-4ac51c7f99925151b56bcc3021805bce.js", "/adhan-home-app/staging-kids/_expo/static/js/web/hajj-6d36df3cda7b1105a25fb3d90e2c1a37.js", "/adhan-home-app/staging-kids/_expo/static/js/web/halal-bad19c97d6b58817040e0728e825186b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/halalmoney-a2ea72ac6816932e4338e28522365aa0.js", "/adhan-home-app/staging-kids/_expo/static/js/web/heart-9084a93d7936a3c0bec10f259c326f17.js", "/adhan-home-app/staging-kids/_expo/static/js/web/hereafter-adff4d8b5d0e91594f1cfd5306b6f12e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/hindi-444ca799c0a87acf120f1579b0d2648e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/hisn-513b91af7695d60b22bc19effa4d6d7a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/history-ce11286b1a2166257777df02dceee4a4.js", "/adhan-home-app/staging-kids/_expo/static/js/web/holymasjids-7f28f05b51e9d5c3f0b18440ca651ddb.js", "/adhan-home-app/staging-kids/_expo/static/js/web/html2canvas-pro-b51d52cea5cf13ac0901a1c3b017f994.js", "/adhan-home-app/staging-kids/_expo/static/js/web/icon-set-15bcaffaf678987e9caab7175c31c596.js", "/adhan-home-app/staging-kids/_expo/static/js/web/idioms-e5c821f1ef85412771e0aed92fd3bfc7.js", "/adhan-home-app/staging-kids/_expo/static/js/web/inbox-300a19fe6ccdb9861fe27ed16943d8d7.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-08e5c8fe3dc7bdad66da8b7a869a405e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-1a3d1bbe882955f293ee3f88669f6d79.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-1a40d99519eaa8f69a7a1fb3d6614831.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-20735d28b7c44a6cfba2de6bca71ef09.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-262a0207edac93ec30e0f1bec61b603a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-317babf888853720dccbcbdcec1af25e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-3491fd91a4125776b0d787e6210eeacc.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-3b76f9f4c5e5750c9e7fc0f62b938164.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-3d643ec685f27ee92eda04d738138227.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-54337ac93fd6129ef84a27b754edaa97.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-55e39bed3d8f78bd0741dc19a781ecf5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-56981bbdf76385c279689cefbb0b565f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-5868c3f1b54bdb770909beff12f4790b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-59195eb830efc8c692c827494b1a5536.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-787f84a0d16fdc1a94b46d930a7ba55b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-80601ed4f1c43351f1fcfcc4c4d71b64.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-9f6f15291c39c01f30de913b1a31ea3b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-af524fd90dc1b9faa79711451e9f3c30.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-b35f7c7284bc3809ec75c79088c86eaa.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-b620834c830658e60218ad8ee7afe95c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-c5b19643ed1bdf9be0d7a2c6e94a67d6.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-c7e4f4f689c18d4a93b3025d3c2c27e3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-cf817e8cd913a7da561d20701536e9f3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-de27fca90bb6bd4814dfe0bfa355a18f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-f312b09a6f504fe177d11e2b90945fdf.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-fc9f5a62c506ff7be9c556264011b8bf.js", "/adhan-home-app/staging-kids/_expo/static/js/web/indonesian-2529f04223b27f93392221663ce177f4.js", "/adhan-home-app/staging-kids/_expo/static/js/web/ink-71ad4ac06e8ec8a25ec807ecaaa1a287.js", "/adhan-home-app/staging-kids/_expo/static/js/web/install-5aa8473cb60dd33eae69f81efb61a674.js", "/adhan-home-app/staging-kids/_expo/static/js/web/integrations-99246952fb75495e81d4ef1c687d7a36.js", "/adhan-home-app/staging-kids/_expo/static/js/web/islamicyear-9e65f9fdadc7ca24d4a39fd535e08b7a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/itinerary-300eb4f802fbf1289aeac760d8a1f5f0.js", "/adhan-home-app/staging-kids/_expo/static/js/web/janazah-ed0362176a7821ccb12bf0a1573e7ad5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/japanese-977e37aa393d33af037b6c360709433c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/journey-2e1a57d8152ed612ed046904cbec542d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/kalimas-4894442c9f8825c59fb68fac10250f10.js", "/adhan-home-app/staging-kids/_expo/static/js/web/khutbahs-b587e3b51da6ee87d67464cc73e7d747.js", "/adhan-home-app/staging-kids/_expo/static/js/web/khutbahs2-d3a7ca0dd1a4366f0f985dd4f1858368.js", "/adhan-home-app/staging-kids/_expo/static/js/web/kids-104cc7742c9500551ca7e5c1d9aa9573.js", "/adhan-home-app/staging-kids/_expo/static/js/web/kids-parent-02635caff53abaa9f2012db462cbfe7b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/kidscompanions-725e0dfdbb38ec0b891bf55a62949e8b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/kidsprophets-af3eb122bf49dd5b259fe7993445412c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/korean-752d2661545a041aa312e86d0e0e05ca.js", "/adhan-home-app/staging-kids/_expo/static/js/web/learn-9fcf6c7afc1932f63b38ab7cfbfca44a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/learn-style-5be6ffe61e999ec8a5ed1ba4da515c6a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/lesson-1f1ff92b54e79cd04c57c1e06b18fdaa.js", "/adhan-home-app/staging-kids/_expo/static/js/web/library-53cc5fedc71881e61d25ddcd9c08e458.js", "/adhan-home-app/staging-kids/_expo/static/js/web/listen-a81099786d4eb125e25359236a13764c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/live-bdb1169038c6e75d7e0d50468ddb251e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/location-9b1162bc086d794d4d1101c543ec8456.js", "/adhan-home-app/staging-kids/_expo/static/js/web/madinah-1ec6699b8e4801cbb5df0aa2a0857c4b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/manage-248d98041e1751ae8f789433a5718471.js", "/adhan-home-app/staging-kids/_expo/static/js/web/mandarin-df7b270787bd6110f87425ddd3ea455a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/marriage-42d0ce0c6731427e51012769c58edd3a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/me-873279a1f3a4c90ef5a433da5928a799.js", "/adhan-home-app/staging-kids/_expo/static/js/web/memory-469cc67f3e0d2ebae7c976a8d9be1ef7.js", "/adhan-home-app/staging-kids/_expo/static/js/web/method-223c25b67217b2c8e81b0a74a6a8404c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/mictest-e8797a89bbe956635f5be2a4fab4d8e8.js", "/adhan-home-app/staging-kids/_expo/static/js/web/mosques-e478febb55d3fe8187eb9734073f62eb.js", "/adhan-home-app/staging-kids/_expo/static/js/web/mothers-86193940aabbbdfdae17527fd7d1e0b5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/muslim-4c3fdf187e3ab680f5c52d4da89cb70c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/names-9f86e51839245dd5397e32917dae7b9a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/names-a641eb4e406c5baf00c7a8213a999ec4.js", "/adhan-home-app/staging-kids/_expo/static/js/web/names-watch-e7dcbcb3684587ae8db22303dd426568.js", "/adhan-home-app/staging-kids/_expo/static/js/web/narrators-02700f28ca46d8fc87234ea803668678.js", "/adhan-home-app/staging-kids/_expo/static/js/web/nawawi-fd04cf83fb7e8b86262fdc17741b5a12.js", "/adhan-home-app/staging-kids/_expo/static/js/web/newmuslim-d1b416fdf199ad1c4af85f40be08b5a8.js", "/adhan-home-app/staging-kids/_expo/static/js/web/notifications-77983e653673ae0f3e0abc2abf5f8431.js", "/adhan-home-app/staging-kids/_expo/static/js/web/organizer-02b449aff2e8feb055a3b890e8d025c9.js", "/adhan-home-app/staging-kids/_expo/static/js/web/packing-203821c8fa9b5ed8091eb2565a669408.js", "/adhan-home-app/staging-kids/_expo/static/js/web/parent-eafc71a1b933d732d91c1d1798da1741.js", "/adhan-home-app/staging-kids/_expo/static/js/web/parenting-0060d6bac09b6e5f8b4c310ed7b64447.js", "/adhan-home-app/staging-kids/_expo/static/js/web/persian-9f6ef4e3880ab6fe750cac74a1725099.js", "/adhan-home-app/staging-kids/_expo/static/js/web/placement-15a2104b7a219ecc225d7db7555e1000.js", "/adhan-home-app/staging-kids/_expo/static/js/web/placement-4b16a4cd3671b809a9fdd2ae14b8464f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/places-fa66507aad187a72412dab19d1c3db6b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/plan-1893c68422fee44c672f1f65732c676e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/plan-6cc43cb1fb1193a2d5af07efbf17683b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/plans-96abfe9ff2909f4324335dc2e29cd23d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/player-879ca190f163588956716836a7c490dd.js", "/adhan-home-app/staging-kids/_expo/static/js/web/poetry-a6d970eccd2f12c7c44eefd6c5a21d81.js", "/adhan-home-app/staging-kids/_expo/static/js/web/positions-f6d92fbec62df2158f97af38704752c3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/practice-2ba55c4ee6f8fca6c9d03e1f08efe5bb.js", "/adhan-home-app/staging-kids/_expo/static/js/web/pray-c14e77bad8f4c0904964b1fd38a8f1b9.js", "/adhan-home-app/staging-kids/_expo/static/js/web/pray-now-82c2248d017daeee285c1f18537ea8d0.js", "/adhan-home-app/staging-kids/_expo/static/js/web/prayer-guide-2129247963a248ae0b222060acceb93a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/preferences-5ee3f23cdd43ef9fd03903836075552d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/premium-fbf4521bd6bb1179f1bb290d07c3fa31.js", "/adhan-home-app/staging-kids/_expo/static/js/web/privacy-582c7a70e51445c06941fa32d6d27c23.js", "/adhan-home-app/staging-kids/_expo/static/js/web/prophets-6b15673a9cb484bdfc5faa94d13f9f97.js", "/adhan-home-app/staging-kids/_expo/static/js/web/prophets-ff7953676963ed4bac2f2735ffa10132.js", "/adhan-home-app/staging-kids/_expo/static/js/web/protection-43df6b7480a5e53796fd7c934569c5b3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/punjabi-03526c176c7451cbce93e0c693757d90.js", "/adhan-home-app/staging-kids/_expo/static/js/web/qada-a3b301d4b99d553794a51687548f1a2c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/qibla-c3ecf530316f9f7ad81612d22c8f5789.js", "/adhan-home-app/staging-kids/_expo/static/js/web/questions-f005ae5bcda445da6be6fe279dd0564b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quiz-e4c9ac1a4cd06845d6816f622455b8d5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quran-39a3fc2cc1971f3793f044e04c784045.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quran-a12f203ea364ba585eb50ea2a46452d5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quran-downloads-ab9cfe75ca3d764df7ec073414ab3bca.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quran-history-317ab84b8970fe09924917106f9161df.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quran-reminders-3726e26874e5c189be1c59c9aac6e00b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quran-search-6c168fcf823a8bb4326f92eddd17ee98.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quranduas-5941682bf63dd8382889881643c6b927.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quranhistory-53785e7d1447b9a3d078cffed639d2c3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quranstories-5aeb1f0feaa6b73c4dbd7616d640fbc4.js", "/adhan-home-app/staging-kids/_expo/static/js/web/ramadan-2119b5b1c981322d7b43a25697b3a5f1.js", "/adhan-home-app/staging-kids/_expo/static/js/web/ramadan-9031ede7a9dc4f231b88c38eb870798a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/record-a5807f6e705c91447c49907d433ff3c8.js", "/adhan-home-app/staging-kids/_expo/static/js/web/relief-a25344bb8a0385e1ad8bebd142432a5a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/repentance-59eeb0c1b1c022db4bc5a17633ca9175.js", "/adhan-home-app/staging-kids/_expo/static/js/web/review-10c26b9427c160c2ceff40faacb498da.js", "/adhan-home-app/staging-kids/_expo/static/js/web/review-13bd0f1f7f0b8264eb53fa2371de3496.js", "/adhan-home-app/staging-kids/_expo/static/js/web/rules-517b5a850662dfb0e82a90fbb70980a0.js", "/adhan-home-app/staging-kids/_expo/static/js/web/salah-20d262d1544d18ffcaab31887916fc94.js", "/adhan-home-app/staging-kids/_expo/static/js/web/saved-ae8f6a6f6f1c237e83ea3e407fbeb8d4.js", "/adhan-home-app/staging-kids/_expo/static/js/web/schedule-b8dea2cb924504d8041e60789e839d5e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/search-b1fb07881397883a7bbbbfa07bb8e8d5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/seerah-7fb0631a0d6d3f66d696e136e62dd60c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/seerah1-e3a67645c0caf8cfab1cb67b4c625f61.js", "/adhan-home-app/staging-kids/_expo/static/js/web/seerah2-dfb108c767e232568ae76900a56a525d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/selftest-ee77f8e946ae8f126f2112fcb0f597d0.js", "/adhan-home-app/staging-kids/_expo/static/js/web/settings-f37212fe44b6b2a21f2a7e4d5172e966.js", "/adhan-home-app/staging-kids/_expo/static/js/web/setup-12537b5de657ec3af0018fb978a89f06.js", "/adhan-home-app/staging-kids/_expo/static/js/web/sheetScenes-eca356d89821e0493cf9f7e466c5a959.js", "/adhan-home-app/staging-kids/_expo/static/js/web/sheikhs-a202b5cfc8028798876a8d904dcf5a2d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/signs-27c6b90efa8b7ec148531af13512a4c7.js", "/adhan-home-app/staging-kids/_expo/static/js/web/sira-f9152433761cff84ff578ade37ff2fe3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/sky-8a704fdb426923f77acbc94fb0524ba8.js", "/adhan-home-app/staging-kids/_expo/static/js/web/sleep-fe4521ec51c139993e7cca41d7571d2e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/sources-030cd21587d51f60186d9621499660e3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/spanish-cf8e2fd5c4cacde37009772bdf80da06.js", "/adhan-home-app/staging-kids/_expo/static/js/web/speakers-52fe7de029596fe1f2230fad8c9c94ba.js", "/adhan-home-app/staging-kids/_expo/static/js/web/spell-565aa458377a9c561ac13585ef26adfd.js", "/adhan-home-app/staging-kids/_expo/static/js/web/stars-cedfe6c451d4af5a65d6187d7e49dd01.js", "/adhan-home-app/staging-kids/_expo/static/js/web/start-f92d7449021d7a6af0f4adfc85ef417f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/stories-2a239e5e6c2f05e69a7c122771b599d4.js", "/adhan-home-app/staging-kids/_expo/static/js/web/style-75374f4fd84b9de422e87aec025b553e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/sunnahday-2f817c39dd62017e5a1008060bb4c95b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/surahs-3f8bf70c22f9c36f9b5a609e5ccc2a36.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tabiin-b6320070669e06109b19868d1a2c6386.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tafsir-110ec55ebe3e0a832454fddc606acd09.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tafsir2-1b5c5b0b10af7e46eccb9ea08e164441.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tajweed-d4d552ccbda490707f9fd958e8a4ec34.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tasbih-6e6f8a4cbffa64b0726ad408eaee8c4d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/ten-08415e1fa8d9b74677bc453e7b643042.js", "/adhan-home-app/staging-kids/_expo/static/js/web/terms-efbcf4f588ec4081fa81053d4a4fce3c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/today-74db2628f7268f4440041cf2603f7b29.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tour-2dc4644f550637cf3d699d99cedc17ec.js", "/adhan-home-app/staging-kids/_expo/static/js/web/trace-ac76ee605e6046b764e397e391c4225d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/travel-971bd9e0318420a3b6cfa23750333b56.js", "/adhan-home-app/staging-kids/_expo/static/js/web/trip-c8047efd70923ddf9c2d078efcce8f1c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/trip-planner-a72ec1a46215aadf6b382850eab2f475.js", "/adhan-home-app/staging-kids/_expo/static/js/web/turkish-89f43d1649e3792c01cad279c8da6d47.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tutor-7f5a8869fd9eb86b5feba96a7ddce403.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tutor-call-34be664d9b77a4006db5cbf3c15210bc.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tutorials-cc33724890f11f1a9be1b524b528e340.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tv-be091434edd41779ae1aa45066f2e4e8.js", "/adhan-home-app/staging-kids/_expo/static/js/web/unseen-5945c60644881febe76a24b82327de91.js", "/adhan-home-app/staging-kids/_expo/static/js/web/urdu-a05f10a39fd46e56024d910cf7d3f7f0.js", "/adhan-home-app/staging-kids/_expo/static/js/web/urdu-evening-78488a3bbc684c31dfceca0a0637d6d8.js", "/adhan-home-app/staging-kids/_expo/static/js/web/urdu-game-a412b8fd29f2e0ee188f960cb6e4aafa.js", "/adhan-home-app/staging-kids/_expo/static/js/web/variety-8ceafdd565bab04b67e6982462eaa30c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/view-3d-5b5c50e85bd6f9bb3a8ff8b55993642e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/visa-1fc6a21a5ea3be6492aa0c6fbd72c575.js", "/adhan-home-app/staging-kids/_expo/static/js/web/voice-39d42df4c387aa48bbeb3645329d2c60.js", "/adhan-home-app/staging-kids/_expo/static/js/web/voices-498c8d6566ed3b17f15aef8fdc4d1614.js", "/adhan-home-app/staging-kids/_expo/static/js/web/wake-484583bdc119c25e492163c4eba1685a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/wallpapers-85b53cc4c5d62922802bc35aeb7d0ff6.js", "/adhan-home-app/staging-kids/_expo/static/js/web/welcome-e32800e215a2b66d1ade698dab5155f9.js", "/adhan-home-app/staging-kids/_expo/static/js/web/wellbeing-13fc013b4dbfe9fdaac9ce1c9391a4be.js", "/adhan-home-app/staging-kids/_expo/static/js/web/what-works-4f345e76f0ad50be24cb7024a7e7f4f1.js", "/adhan-home-app/staging-kids/_expo/static/js/web/widgets-5b219a0c06a4f69d615046f1187af6e9.js", "/adhan-home-app/staging-kids/_expo/static/js/web/widgets-8befd5804e7fe870555849f19b3735e3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/with-me-ad78d7fcf21d94e011a6a8f93b982bd7.js", "/adhan-home-app/staging-kids/_expo/static/js/web/women-fbd2eb2849f981d338031f0ee81aed7b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/wudu-d8524562e0adb65f35ed3559361d45de.js", "/adhan-home-app/staging-kids/_expo/static/js/web/wudu-guide-efa9998b6e10b22186822222f05ac2de.js", "/adhan-home-app/staging-kids/_expo/static/js/web/zakat-5a88a64ee73f4a20d2a99bde9922686a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/zakat-a63f8d47fa6b7fb40cce9cb651f0b8d4.js"];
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
