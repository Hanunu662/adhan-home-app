// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v168-rc12';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-ba550a5d2240f9198d61f267a6508357.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-cc71757e730dddd2bd7d76ac25063bc1.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-7df69442c3c907057c94dc352e0abbdc.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-eb0913f2addc881f4cd913aec12eda2b.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-d1831afb77624b68107f0c2c3957c116.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-25391b98cf0fc38b83d57680a4e838d4.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2a88805914bcaf16bf9f0e33f97229e1.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-3b949b61133dd17d2bbcb25c6fdea6fa.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-65a83947ba3d0f6576599e1f1c6258ef.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-8589eea59ea20ebf4d1c844db2f527cc.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-94d1c9a4807b15ef73fcd32acb258a3d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-9c9ed24b87325d136882b84511212b20.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a00342ae358f54a3538810f8effa62bd.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c9c9e1452ec2be32dd7bd892463adce2.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-f3e4cac7b9cfffcda9005d10c33f08d7.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-aecdb3b9b99ede2347072d9c3f5377e5.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-0ef13349576df2fc791482927ed1a8b3.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-b54706b2b4f5080d2dfe7a1b7e931b34.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-466065e68fda00ae30652b0dd4c77833.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-0dcd8754c90eeee24d057e595a4fa163.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-a6dd75ddcd12049f6c4eeb697668ce6c.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-0b5441d003661fda344a268815659698.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-03269d8442954e34908c1fd2d93a60e3.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-18d58bf21bdabfbba7a9d2d444d22f80.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-68af23c1cfad3a693ce7aac7b41ebfce.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-7e75f92d25b80e86b1f490b1ba0c163d.js", "/adhan-home-app/staging/_expo/static/js/web/__common-ae82d66f17da16a593519457bfccac8c.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-147a39494e60b0200380c94d65360328.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-442c7d4962402738c7648ab4e479455b.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-fd2e610388e56f2f414259417d35b425.js", "/adhan-home-app/staging/_expo/static/js/web/account-9aa604fcd230f42600d94a71bdd7202e.js", "/adhan-home-app/staging/_expo/static/js/web/adab-ece79387b8698badb13da7bf04f52478.js", "/adhan-home-app/staging/_expo/static/js/web/admin-705a51d0f5a66f3333a1d2579170f918.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-4c80e6117b431050c58ce666e74de21e.js", "/adhan-home-app/staging/_expo/static/js/web/ask-0c6a8f132960ab828120c4664a40e94f.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-03bf42e0957ea799608ebfa5202d3364.js", "/adhan-home-app/staging/_expo/static/js/web/book-5cf4b04652c487cd9e5fcfdbf3397f54.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-c81abe1c9916ea57ac48f6d93f2d402e.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-e318e0da868e1ec754dd6f88747d5b3e.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-03d19f88fcb13f1c5938e64853b22803.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-3bba87c97153c739bf2dd2b8dae62dde.js", "/adhan-home-app/staging/_expo/static/js/web/check-59d7654888db7778625c886732dfb184.js", "/adhan-home-app/staging/_expo/static/js/web/claim-fbb5ba76ee0d0a208c4c424b74338a93.js", "/adhan-home-app/staging/_expo/static/js/web/collections-354859c4ff92ba98fc2655ae2afdedac.js", "/adhan-home-app/staging/_expo/static/js/web/companions-5fda309650306ecb71fadc04900dc7fd.js", "/adhan-home-app/staging/_expo/static/js/web/consent-a86da2e276d9280ce21d11d078350e9d.js", "/adhan-home-app/staging/_expo/static/js/web/costs-02e308e76ef6e06281f8a1bacd6e1552.js", "/adhan-home-app/staging/_expo/static/js/web/dates-d50e2fe36385f584477717ac557f2ecd.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-0d8dfba81506c2622911fda4d1c56ed0.js", "/adhan-home-app/staging/_expo/static/js/web/discover-756b1d5ab0da8981745cf88b07916f8a.js", "/adhan-home-app/staging/_expo/static/js/web/duas-f05e6dcc34f030378bf215a2c45b617e.js", "/adhan-home-app/staging/_expo/static/js/web/edit-9bdfbda02e8acfbf5566ca9224d14667.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-a7d6f397af2ddb2c8a458e3d5d18167d.js", "/adhan-home-app/staging/_expo/static/js/web/entry-e18103cfd4a033c877a6a56b7957b88f.js", "/adhan-home-app/staging/_expo/static/js/web/events-bfe1f1bdfd32c7038ed121111a5e5c27.js", "/adhan-home-app/staging/_expo/static/js/web/explore-a8fcd495e35686cce096605c94f6d1a7.js", "/adhan-home-app/staging/_expo/static/js/web/features-28a83121b4421d74c936b637a0d84ae0.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-52c56b56cc1e5d66935c41ea72d4286e.js", "/adhan-home-app/staging/_expo/static/js/web/flights-b808e6603b4efe88597d323ee027a918.js", "/adhan-home-app/staging/_expo/static/js/web/food-a54957338ae4b39a976d1c006cc61d36.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-9d8bf0efae0328b75ede455fa1b4b978.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-f91547be7065e15e1336fb219d605234.js", "/adhan-home-app/staging/_expo/static/js/web/french-8bdc920d6af1c82a6974ebe6b690ed85.js", "/adhan-home-app/staging/_expo/static/js/web/german-3f91bc3c6343918baae45f43d3fc5da6.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-14dfc23b27284d674e2211de46c014b3.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-27adfdb7a03d80fbb09a4985a8aa485f.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-c1d0ba3db8802af6cc6a448701bac9a8.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-e71a3d0dcc8d4da0eb3125a0effcffae.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-f40a6d8b0f8d1637071b40a637514161.js", "/adhan-home-app/staging/_expo/static/js/web/halal-b2d161040998f3c5a6aa289d99f9cb62.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-2d6bb91c4b6fb72687201e758b95b2f8.js", "/adhan-home-app/staging/_expo/static/js/web/heart-5ada5329917619bdae457da17f6822d7.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-3865cbde18e31296fe9ac80121a70d6b.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-bc4023a45f71bf0ea39420c542e025d1.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-1431bf885ba2d8ae37565a51e690bc47.js", "/adhan-home-app/staging/_expo/static/js/web/history-c48ab999ce8808f541699e5bef7d86aa.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-38840d3e11b6cfd2a8e368fce03d4b97.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-604e30730ea433d5ddfa4ac4308d12db.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-fa3a489716edacbf47b3164330419809.js", "/adhan-home-app/staging/_expo/static/js/web/index-1018bda563b48f130a6d77caeb8903b0.js", "/adhan-home-app/staging/_expo/static/js/web/index-22a96a9bbb67cb55fe221030e7ecd3af.js", "/adhan-home-app/staging/_expo/static/js/web/index-310c2e26d1b081a6ea238bd7c90f6897.js", "/adhan-home-app/staging/_expo/static/js/web/index-3ba5c4bdf88313bd6108b83fa2cfa98a.js", "/adhan-home-app/staging/_expo/static/js/web/index-3e084afc0657a7dae238d07239e111a7.js", "/adhan-home-app/staging/_expo/static/js/web/index-47eb319babdd4d39ea3718b13a60f540.js", "/adhan-home-app/staging/_expo/static/js/web/index-4ad598908fa4ac370ed726687d8930e4.js", "/adhan-home-app/staging/_expo/static/js/web/index-579e607a06e4d7308ccce94523fac3ca.js", "/adhan-home-app/staging/_expo/static/js/web/index-5ef9b33e9e4064b867931fff1b9bf942.js", "/adhan-home-app/staging/_expo/static/js/web/index-73dfe16825bfecb5b6a1b8769d411073.js", "/adhan-home-app/staging/_expo/static/js/web/index-771b70c27eb85aa4a5fa77e90d79c237.js", "/adhan-home-app/staging/_expo/static/js/web/index-7a6087eb96caf3ed1d23375b967d5127.js", "/adhan-home-app/staging/_expo/static/js/web/index-9940460af8fb8aff71a7d59dad2aebd2.js", "/adhan-home-app/staging/_expo/static/js/web/index-99a99942ce1bc2b251c677d5a6bd7945.js", "/adhan-home-app/staging/_expo/static/js/web/index-a5fde34dd708681249f238e2bb0b1425.js", "/adhan-home-app/staging/_expo/static/js/web/index-a7f058aa189895532eec6b08ad1956c9.js", "/adhan-home-app/staging/_expo/static/js/web/index-b2d2e47bdecee31d4798cdfed6a24878.js", "/adhan-home-app/staging/_expo/static/js/web/index-ca499db1174d079f1ae7fedfd0cd5549.js", "/adhan-home-app/staging/_expo/static/js/web/index-eed89661edd2e2b1abd1a4d2c645d3eb.js", "/adhan-home-app/staging/_expo/static/js/web/index-f3eff4ec8e004b6b020049d37a2dc43f.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-2562b6384fc1304204e37d05303ca319.js", "/adhan-home-app/staging/_expo/static/js/web/install-bfac2bace3a3968769cdf0296b2efb83.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-4638853ad7c9b5d512b5f51fc99075ff.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-72a2fd12cb96f1d6abafaff242cb13a2.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-941f2b894dd747bfefd40015a752fc9b.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-b2bc15a6fd8fd9fafaeffcb943d6c47c.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-aa0fae275eb0a7eb8f2b6810157abb9e.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-7cdf4b82d75d5dd18592d1fc291cc869.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-40da2e4e7d4207880e975624d349a6dc.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-36a4ab512297f3c2d7e81e0ebfb4a7a1.js", "/adhan-home-app/staging/_expo/static/js/web/kids-431ad22af63bc5d027f5ea51063a9d4a.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-42322b9eb54cc494a321c8d2f1f3f206.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-dcd68e2c6705e0ecc81d5cb5010e6cbf.js", "/adhan-home-app/staging/_expo/static/js/web/korean-a0dcec2296a0c87dd7b05b2e73a536e1.js", "/adhan-home-app/staging/_expo/static/js/web/learn-a7036d0ed2e32ccdffb4d7e989abb283.js", "/adhan-home-app/staging/_expo/static/js/web/library-08f5056c9535aa4dbe174b4274be4231.js", "/adhan-home-app/staging/_expo/static/js/web/live-ea46929fb69e9821d820e4d64fd628be.js", "/adhan-home-app/staging/_expo/static/js/web/location-acee7fb23c900e9346097b580473de0c.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-3595b76ba7c16177562930d786031a52.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-e016380604be479692cdf615f06a97d7.js", "/adhan-home-app/staging/_expo/static/js/web/me-cb5254fa334686e6ffe00e7e6a46761c.js", "/adhan-home-app/staging/_expo/static/js/web/method-cb5efe398c34491dc719a30a9e67b06c.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-d4dddeea92844cba6470f3c0b590ecee.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-8b3c2021eeccc1c6ead36ec6352d84e9.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-dc34021d1a75e05d3208a8493e364a3a.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-61cde6401a93afa1cc8b49a64d5eb387.js", "/adhan-home-app/staging/_expo/static/js/web/names-8f5a4d9c9f7f72b0f6083d97efd7555d.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-44cdffc18b0509bf1ce9d17ad9232a54.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-081966ce036f3334c6f6cd4fc2664487.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-c197b9a9674bb5650491931edbc7be52.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-cd9ff2bdd9133bc8be8f42ca596c7b57.js", "/adhan-home-app/staging/_expo/static/js/web/packing-4eb854000b9a29073a150ed582282e9d.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-550042de6ac19951a3788e9e6280c70f.js", "/adhan-home-app/staging/_expo/static/js/web/persian-08711ab862ca61329a5de2f1b693bbdf.js", "/adhan-home-app/staging/_expo/static/js/web/placement-464120a27fd91a8e1cd5c18fd32606f8.js", "/adhan-home-app/staging/_expo/static/js/web/placement-a449d36fcdfa6390799a340b1bc0afb2.js", "/adhan-home-app/staging/_expo/static/js/web/places-2291bbb9225afe0f9de94a36ff1b0c85.js", "/adhan-home-app/staging/_expo/static/js/web/plan-55a6d7c881b093c387a90dbd85141faf.js", "/adhan-home-app/staging/_expo/static/js/web/plan-c72b2ea2380cde7b993b960fa17b05e6.js", "/adhan-home-app/staging/_expo/static/js/web/plans-45eb49c6e31da5c8e6f3e61be89bfe6e.js", "/adhan-home-app/staging/_expo/static/js/web/player-af0c291d1c4df1a01bf341e9d79339d0.js", "/adhan-home-app/staging/_expo/static/js/web/practice-b1be1992ff8ea92f4337c953f5685499.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-5d72539ea81159e9ccffdfbaa2d61e50.js", "/adhan-home-app/staging/_expo/static/js/web/premium-34091a01fd659280e43095871db1e4b1.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-87fc95734d06950e96c4cb118f6d4c2c.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-8119369ffac09a7f4a744f9ea406d59d.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-c3ea545cfee80bf63bdfab66aa03738c.js", "/adhan-home-app/staging/_expo/static/js/web/protection-b4a0ba7ed7826526332a036bb3f12074.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-bb8fda93bcaa1a82051a5ca177f54b6c.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-577a5f3a8ff2ced5f554e284f001d950.js", "/adhan-home-app/staging/_expo/static/js/web/questions-a0d87bde86bc89b61a0bdeccf640d5b2.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-fea7793428b10958787e433fbe663669.js", "/adhan-home-app/staging/_expo/static/js/web/quran-2de8a9ddaad9d9edac7df24b172f1d0c.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-449dc967c07a129ad236628df4d88c6f.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-9925a5ee8f33d3bb050b5b9ee709ed11.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-b0d23c0921e6249cecb7201a2b053eed.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-c1578c5dcd6075579b2887c58c216d04.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-2cfb64979d80ce12f6f57212f980b04c.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-3709d5abbf7dd4ec6f0f81f16ad2dba1.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-50225dfda2c65a296a30aae513b47780.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-353fb9bfe0b6c556a7f25bc9e56c5a1e.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-fdb363ea47db203c3f7384b110caf0b3.js", "/adhan-home-app/staging/_expo/static/js/web/record-9dae996701f8ef39c8577b5be6ba9cbe.js", "/adhan-home-app/staging/_expo/static/js/web/relief-02238afd12fb657c4b3c8dee96b2d2ca.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-6eef67c05f16e372fa331f62d56d018c.js", "/adhan-home-app/staging/_expo/static/js/web/salah-7bd1b6ea4e41ea80a0398449d4e4753a.js", "/adhan-home-app/staging/_expo/static/js/web/saved-b6bc11981fc82f0ee52111f78f3f9044.js", "/adhan-home-app/staging/_expo/static/js/web/search-ed5ee4ca0803de129296d8e330dfca5e.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-9ecac7d88590f40db7a4ca59ce80f195.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-aed36f387b453ad18b8b548c0d575d91.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-afeca1e6f7433cce6328703080e972b0.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-f74c9c0c45ed34eeed76d592a480e330.js", "/adhan-home-app/staging/_expo/static/js/web/settings-1e193aaa45ef51c2c811b13f921764f9.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-c89fd0f669c937b149e666c966ffa64a.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-d44c7350df2ac60de165cd1ecab28cec.js", "/adhan-home-app/staging/_expo/static/js/web/signs-6f84659e756b3f120f9ad1c4739c04ef.js", "/adhan-home-app/staging/_expo/static/js/web/sira-917b80e80f2ac628b7110c62ca23e165.js", "/adhan-home-app/staging/_expo/static/js/web/sources-d95a33c431d0dd7f476e12417cb6609f.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-0b108c170a7e82ae0e0d45f9727a21e9.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-2e50122a3c246875197c02e745e0ba03.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-5295a224ef8d85dedc27f0f975b731b6.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-839b9660605ffa4655dc68ccdc471688.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-7c4d952ee6d599a669480e5a5ace00e6.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-834c23ce6df6dfc260c688a9a3bb6a55.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-47f8cfa21c6bfbbc41c758cfc4b15989.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-78dd83798c0ca881f74aed01b24d2730.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-1d74d3c8ebfe32e921e6fa49541d43dc.js", "/adhan-home-app/staging/_expo/static/js/web/ten-24c694f4837d871e90f506263846a0cd.js", "/adhan-home-app/staging/_expo/static/js/web/terms-086f4a775610a2db15bbd02f330ec9a5.js", "/adhan-home-app/staging/_expo/static/js/web/today-4dd8d8d3455a873e6612aee9645d4a95.js", "/adhan-home-app/staging/_expo/static/js/web/tour-2e42cf85fbd22a02ef78aaa9a8095d88.js", "/adhan-home-app/staging/_expo/static/js/web/travel-41fd76f22529dac589a74887cd200c11.js", "/adhan-home-app/staging/_expo/static/js/web/trip-0a8644aba9884dfbdacdc2eb1f9c76e7.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-4e658a05400754a48bbac9c87e7ca1db.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-059221ec635133aba712b70c42f65fb1.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-9a46c5d3306ac58b8cea44659cb31d8c.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-1bbc5f85527ee0a9899a733048ee6ddb.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-8c1d7a9c6d0cf26fc4e1ae9cbccdbc7d.js", "/adhan-home-app/staging/_expo/static/js/web/visa-0adf5d96a79bcc8b285f4eb9a92122fa.js", "/adhan-home-app/staging/_expo/static/js/web/voice-92cc0fbb82b109812e82b6835dda3a99.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-2c82a55e9313542623ef6ff6942a57d1.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-2696ac8d82b474fcfdb13290a1854a1c.js", "/adhan-home-app/staging/_expo/static/js/web/women-f81d7c56ae53fc7e3efc6c74e7acf4fd.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-07d911f9e1126e7831c35ec7ba6a7dec.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-7dc18e34a2f855c3fa90fae88ed15485.js"];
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
