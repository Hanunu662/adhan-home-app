// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-mosques-v185-mosques1';
const BASE = '/adhan-home-app/staging-mosques';
const SHELL = [BASE + '/', BASE + '/manifest.webmanifest', BASE + '/icons/icon-192.png', BASE + '/icons/icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

// Hashed app files and fonts never change, so they live in their own cache that survives updates:
// after a new version only the files that actually changed are downloaded again.
const ASSETS = 'adhan-home-staging-mosques-assets';
const KEEP_ASSETS = 300;

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      // Only old app shells. Saved books, voices and audio live in their own caches and must survive updates.
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('adhan-home-staging-mosques-v') && k !== VERSION).map((k) => caches.delete(k))))
      // Old versions' files pile up; keep the newest few hundred.
      .then(() => caches.open(ASSETS))
      .then((c) => c.keys().then((reqs) => Promise.all(reqs.slice(0, Math.max(0, reqs.length - KEEP_ASSETS)).map((r) => c.delete(r)))))
      .then(() => self.clients.claim()),
  );
});

// Every screen's code, listed by the build. After the page asks (see index.html), the files not yet
// saved are fetched one at a time, so screens never opened still work offline later.
const CHUNKS = ["/adhan-home-app/staging-mosques/_expo/static/js/web/+not-found-054c76f0793a4323c36e3a20b0ec8abb.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/GoogleMap-fa42217dc2febc7430142ae530a6ea9e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[ch]-182c1ebec35f572b1129c09ceb11787e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[ch]-a23caa48e5f1e6c4e9686ad19ffd16db.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[code]-52210d1f01d7ae8b1efaef2f29c8d84e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-1487357203706371f43d385dd7697c61.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-2c1ef3aa8b840be19809f7b52e3f7890.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-44dcb81d75c115f94e8354329e91b119.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-4c10cec4303e59a9c7364292136dbf32.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-5558f0fd1473a2aafb91615e561f922b.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-5afb8c48e19496b10ea9f45fa3b5e9a9.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-66f5b8f4ee826273ca77ec8f5f9e2cff.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-6942820fc102c087514525434e59f183.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-8a5142ebb4645fb418ebd8e44ecf0265.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-c63dcbaec1a8ee9d93cf53b35b17bbb7.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-c642651fd4d2aca727131f5510c0e08a.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-da64d3bb9ca0a7fc99da8b0486416e78.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[id]-ec384f17d694857e3aedeab1d2779511.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[key]-e5412d6f285cdb34f7765fd2602e2281.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[kind]-bfedafcd607e8d6eb1bc100ff98bd07e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[lesson]-66b1ba662b866db70920d12f0733633a.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[lesson]-8c6632299aee24a87034eab5c4e6a16e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[n]-30aaccc683bb687806697e51e3bf87a8.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[page]-4143bcc3a5a91b2b8f23283fddc731d6.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[page]-51f9bc6c4b4f3e894532ceb1121a569e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[set]-eb1e7487bdb333b49eeae4f12f1ed926.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[surah]-21479e4e895538bdeb330afd20898dbb.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[surah]-298d1be92cb8342e5a7655474de16f4b.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[surah]-ae25d7e5d0f6953ed1ceba4bc605cef6.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[surah]-af2e3ffdcad932a4beb4e664c32818d8.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[surah]-bfd45318d5a28529ee4f025f78eed5b4.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[surah]-c3814f7d9133bd1f6f0ba4368fae66da.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[surah]-ce519e5d2bfab74f98f906142139e6b8.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/[track]-da7c7ffb862e3d0ce06d46ca87e25c2f.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/__common-48126b18c806162e956f3a4686e1eefd.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/_layout-2c7d02e4ff55a8bdab82ba3821199f02.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/_layout-726a14094f5dbebb164ebb2e30b59d61.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/_layout-ed93f85532878799318aca93210b5490.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/accessibility-520f36dfd4e8d829e8185a49806913e2.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/account-4007d5d45863c7c8c2de05a39472e6ec.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/adab-56bccf30111aa2aed8320505405e63fc.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/adhan-now-20834862fa9d4c63649376ca5e9a9c06.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/adhan-review-c6a74a47a8afbb4dbc7aaa2dc2354a42.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/admin-b51aed8c6bc0f5e36772b1ae746eb39d.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/app-lock-f5fc3b296b39384f5274c5f6a2961058.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/aqidah-77e18ec76b47f461576503bc39e10fe9.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/arabic-word-f83bda37a4b2cdc106ce3d8fcc2adcc8.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/ask-85c024a801c97f5397c9c5afa2995dd4.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/audiobook-7e6b51bfa4791a2a1e25c50f314b5e8c.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/ayah-gate-d0e3d1bbdc467e75fdc1a1b4f4baca3f.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/ayah-lock-1f6278670ff80326702145631ae7f63d.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/bengali-2c5f82231f16dcb837b107dfecd42339.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/book-75c846ca06d9ab187dd6063ec4d1d0c0.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/bukhari-babd19bafb7e36c6dcdcd81f3a7df11d.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/calendar-5941e71fbbfd13242de2a2c12556ab96.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/caliphs-3967ecca43387db6b5b7093814c347e4.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/caliphs2-e12c2a1de279c06e0ae5bebd80128d36.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/cards-ae05fb238d40c71e5a86333fd3550791.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/character-d08ffb783684178969ff4ae195f68fe8.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/chat-9555c07cc3fb849a5b809f0f9d671f95.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/chat-c261560643c95ee4eb8c6dbc3afcf31c.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/check-556a93dd5cb229d24b2d3a58b91055ab.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/claim-dcc6fa00c40ed7bffcba8f42c0a0ed36.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/collections-ae42f9fd7dab1121cf81e1525be8cf9e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/companions-308330fae03736bb41bec8a6e04d8e6a.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/consent-6fd733147c5ef3f78dc94752eb72c060.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/constellations-2c68deb2c60c8edf85bee91e536846c4.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/costs-be9e3893225957c47916997d1601b490.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/counter-3752a026a4cf3d6ff540dcfba69b9eba.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/dates-77de829916caec95141653990d50e55c.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/detective-5d6c70a52553ae8ecf796d114fee46df.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/device-tests-c9068a28ed6469fffd94abd1893f3907.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/dialect-776106a7038fcadbcdbb2d6d2ce4253d.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/dialects-2b51a8f84a455889fe4801c4faa9e53d.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/discover-3f5233229539246d3627e6e19cdbf7e5.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/dreams-693f012ecc431b71411aacc2734e9208.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/duas-01e012d268094b3691171e63b81e5d5a.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/edit-8c5b7b199175c8262d7819a3efd3b55e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/eleven-e7237ca6e5a30c40f30231455f24144a.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/entry-b1f23284fad27292ba8d1b107e984fa3.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/events-7059f497aa8e1798eef8e1d3aeb23218.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/explore-dd38a3a00f7f97c3400d510006729229.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/fajr-alarm-e80bdccc5d5e1498e22adfae05f25868.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/features-d4dee9aaac8793ee366e3a67cfc6ee4e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/feedback-0d1664c636b96c9fb6137ea598a4db94.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/flights-6c81ca0f57715ce462d3fc5c02ae4e8f.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/focus-be86ad12fae939cc69986dc9f6687dfa.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/focus-guide-25effd689f3d522dfc0e2e3c9099af1c.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/food-0e4894815b7683b835aff745c161e79f.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/for-mosques-7b4b53671baa29f01a0ca023e00ca1b4.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/fourimams-1fba209a0ced07916c69647f364a8cfe.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/free-books-719a21688f5e3a65ea5cba9c61d09289.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/french-2170b07748747317fcb702236f42cd80.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/garden-e4d96a77857e23df087af9820119ccc8.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/german-10bbfbd90b7e27a8a1be9861a96336de.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/glyphs-d2578cb65a3c36962453e659f1cdf274.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/hadith-fc956a4cc68d2cda0afbb37f072dd264.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/hadith-lists-b5bbdb5ce8dbbaa2f91e0dbe49b37c4e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/hadithbooks-6c21baa0a4e7570920e57d8e3f765a97.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/hajj-31698a8abf55eb33c4d3c1ffb7a158b8.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/hajj-786520fe58af066ec8fccc96dbc5d3af.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/halal-1766c32a417dbb03e09166f43c82830f.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/halalmoney-a48d601790c48f82029545b90e14dae1.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/heart-990104cffd8184fccfcc88fed96f5cf7.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/hereafter-cc49bf93076d358e4011ed8ddf4c46f8.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/hindi-35cab5efa8a86646fd0f5db29f9a82bf.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/hisn-a9b044c844e67f7e99890451ae380bf5.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/history-2ef4cf21942950e905bf210bf310226f.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/holymasjids-82e9344a697d165cac23171e85563317.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/html2canvas-pro-87d82cb1e160ea1606e1c8f026cc875c.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/icon-set-81bd23ec50f9e0fa9800e041ac9a33fb.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/idioms-54a02def9bb50012c471cbfe9b9b1a07.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/inbox-d332bc9e855d4108784d4c794e27b0aa.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-07a0eb0ae0f7ec93cd62f8bff15712bd.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-2703fe381b740fcfd9946c36150cee0e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-3ff664382ef5743f3b9017a854985c93.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-447eec10af213259922ee73ecfaf246b.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-4660c08b7bc4a352e82ad18951895186.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-49ffd17d71499ffa46dd2769a8c0f128.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-597c1e820ed7f3f19c46f27b0c7dbc43.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-6970b49ede4123a11ef98463a578d43a.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-6ad513887cd0b54c0a80a00423302e8b.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-7103e226c6f94e72108022bee63b2681.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-780c7c57ebee39047dc4d0f8f7ac14bc.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-7a76fd8fde1c7f84177359983dbcba73.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-80f4e32d2cda1f9d38bce41110a3f178.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-892947f3884ee37267689ecc9a8fa117.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-8cb61507666d704508fc8c0fb88b76fa.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-8ee120be66605fc0cda24af3c65862e4.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-ad723a24d2c00b5fecd5b2b0d381f569.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-adfe3c25f9589471ae7f47460b182c47.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-b82a3c891d403bf15a2f0dc36a882b8a.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-bfa72c7e60fe2ad74ccdc0cabb4d662e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-c25e5fad5193a8c0782d99d4f53ff627.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-d0456dcec40e9d5c0414eedfa79ddfc6.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-d7a98e27d02d1fb69d4c262b1ae65992.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-dfbba7ab3a51c4a657d3a36fc9d0c7fa.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/index-f973101e45a04c3572129089ec5df8e9.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/indonesian-154bda6afdcabf9e58ce8cb33aae2cca.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/ink-f0196557c3204f26a347456e0fdcbd82.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/install-1f76ca5690a81f2001f6c8ec6e5452bc.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/integrations-7842c5e0aae6a61d95455287248c942a.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/islamicyear-e5ac6b454141cf235db8b9c8d2b86bd6.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/itinerary-02c4b0113946d48990bf894acb100122.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/janazah-df28716cf59f46bbe12a849cac40f320.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/japanese-cb944d36fd919681e3a1c3d277faeb0b.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/journey-83c9e25e39dcaeb509e74052a2c011d2.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/kalimas-6ae5c9d9528c885cc0a01811d5bf5421.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/khutbahs-4424545ac3eb8dcb403fe105556d1dd0.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/khutbahs2-5b6b649835406349c4711270e4c18553.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/kids-af5917e1b86c789f6001ab4a8138f7f2.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/kids-parent-78f9c8551e03f504cf8a88a91adf5452.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/kidscompanions-6cda7d6cae79370bfde295a552c09904.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/kidsprophets-2146751765c294cb3c80be39e38f07e9.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/korean-bbe10f18778594647f9a168d0e0f73c2.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/learn-b539f7563546ab536d3650c08aa25de1.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/learn-style-05b236d48f838ea812c832402ed90c3e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/lesson-ff6b8bfcf263104da5d2656e89608de2.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/library-8410fd7c21f57fbc35c8a57a0301c3f3.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/listen-76c9b9f56cc36d67fbdfefdf039f5b92.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/live-7f4f89bc02ffb3d535d9b8b9daf4203d.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/location-94b18ac736089c3e87200c623f1f7aeb.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/manage-f184c36ce9cb85a0d0c1a6627b7208e0.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/mandarin-471605aed1676abbf9dbfbda3b2e367a.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/marriage-8d1638a2a76b95d0af89b301bd22c1c0.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/me-3676fcac6a3861fa88057a4572ce0e23.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/method-96ac53f5461b9f97efc86842e765bbad.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/mictest-822f2f0061514164d51656e5112417b9.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/mosques-0cda49d9831d0ebf0f6b6150a7ef5817.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/mothers-95026eebae171b7da96db686c074a44c.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/muslim-f18b6fd776a96b3aa06867ff6081ddfa.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/names-6e1e8ba6e8e10f0ecef935e027ae10aa.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/names-858ca0479493be55225060f6dfb472e8.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/names-watch-6846b6e2a33d576d24341c37e637fb8b.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/narrators-c8072f15c904b070ceb4ddc62de1215b.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/nawawi-2982b24fc437e2117c1448a00b2edaca.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/newmuslim-e2d27775a1f1fcf6df57543906713cc3.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/notifications-70afb0ca257bf06c56aff27a8b983591.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/organizer-78dc80ef1274788fc896cf5df34acaf5.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/packing-1cac74c54a76e3553d45b0bb36b28afb.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/parent-e7bd8f3a76f4f6c8f42e164ca9a3600f.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/parenting-66c633b7615210f0746f60a9d37fd825.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/persian-125afb634da7185bd01737ea683b06be.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/placement-31e48706567fb87625f5f7cfe1af5127.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/placement-48461141631a2a08679161a38ef282de.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/places-4af4c98c3cbf064f7815e2f41cf36a54.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/plan-a380dcc8495ea0bac0888d120582e68e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/plan-f01aa1056788e62fcc43bf144fed917f.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/plans-fcb2c41ad4afc6198b6d5f27847aff60.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/player-785ebd9ba1826b699d2c103b15032079.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/poetry-29a2d05336f523851ba49239c167d42c.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/practice-6cc32fc39e921e238a0ed69e64149603.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/pray-now-4293d892970b3bd468f9ac83991a2442.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/prayer-guide-87be8254dabec73a6c5fb227cd46ce07.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/preferences-04f56385917fbd40a313b5e690a6644c.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/premium-ab0ac1b62a07b188de773a3e55843693.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/privacy-6753509dd8e1997c99d5bb11c7ed4bbc.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/prophets-ab68ee3a3aeef17aaea80e8b0231706a.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/prophets-c8cc33063520829633cd54f1048bed56.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/protection-eec03300a86c98263e3ddd3570d16c3a.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/punjabi-3e2db1af6478a231eaa787d1e643861b.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/qada-b685d605145b121bf8ec3ea8427776d3.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/qibla-0361455712eef881474a692bd1185609.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/questions-47cffe0733015af0d5e4dd74e7d938d5.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/quiz-3d5523c4f826c7bfec6cc49f888a3660.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/quran-7cb2bd64674249462be2fe9dede19b53.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/quran-8af0e210d51ab8f8de13da547a171eb8.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/quran-downloads-730f1cf7a77c710be2e903339ef521eb.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/quran-history-f02e35e2f5a151b3e909cf102dce8f48.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/quran-reminders-f7dabb2ac2764fd32293b6a8c663caab.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/quran-search-3bae13f90749c75d5f83d56173cd6d0b.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/quranduas-c24a0f80e4d9acee259fd4c9869acc27.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/quranhistory-bd6a4aa08243d83ced48ed58e6f84f72.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/quranstories-4aff28779112e194cffbcc2f910fcc19.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/ramadan-4cb7c922ad96fd9d95f228308abc6fde.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/ramadan-9bb46a919fe76d173d46b588ad3a225a.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/record-3ca87f5daa3188fd3e78260d75161fa3.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/relief-9366b992e565b06d017d4ed523bf3d0f.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/repentance-ba70d6984482a6fa1b9d6013722fd0d0.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/review-419e8a82ca454937d38f4e7e88beddbf.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/review-481536e318482bca6e192d2d510223a8.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/salah-18da7e6cd188389586f5678111a7045e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/saved-7c637661ebf21aa85ea400f88c94dc80.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/schedule-5c049ba2d9e11e9d50501509f951c549.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/search-1bfc20ef397cdfe5c88f957fc0b6db6c.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/seerah-eb38a617d0f1ee4e5036dc63604a58ec.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/seerah1-f5bc6a7cc2113dfa8c2f9df073158db0.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/seerah2-2fc8d4604b75b84a274be1632d6ca03e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/selftest-13ae3c384bdacec4a00da763434a5bb0.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/settings-83a6f5e781e223ed1977f4094c87ca91.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/setup-23e86929c8b00c0d8b487656956b9ca0.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/sheetScenes-1d7bdb296642f76542f5a42245d1e17f.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/sheikhs-1347bd815eda759ab6d81a67492be8e6.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/signs-4cf56cc7641745ea572aabfd698331d6.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/sira-ff9273d419a1b7d5d243eb38f85883a3.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/sleep-f98f6549ac23b6863e8f708a766b977e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/sources-7dcbae65fd05c454fef2760fd7ba16f9.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/spanish-9b64bf49e9537b446e092b1d76f772a1.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/speakers-665c0fa7474b54f4255d52890643f92c.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/spell-6f0ef6716d4a9459a61b6af3598897de.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/stars-00f3e3a2c09a2c5092b1dddbcb6e0705.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/start-9915d929e091ca902aaf72b355268279.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/style-c4f6ce9622bb176fe8ced7a9222f0250.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/sunnahday-20c3da0cdf60aa2b8f9a034c29950bbd.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/surahs-623303a427d23dd4caa28cc911bb45ca.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/tabiin-1c7b520280be472688eb71b862a397e4.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/tafsir-d96493e5eb7d613643e0f34b983f4219.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/tafsir2-c87007e2d16db816b407c438ab8569f1.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/tajweed-d50c8f7d04c28ef4257caef67bfbad28.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/tasbih-04d3f51f81650d2339341cb1615e14bc.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/ten-1f62182c9731e646bb9e8c160151a0a6.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/terms-2e079699acab79812b4e45f295a38288.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/today-ccd47ccc198a0183f7e661475c995b9d.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/tour-16be445781b2ec3b78da430d23a8ef03.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/travel-9dfc99df19f00eef873abbaf22f7d8ea.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/trip-93d231143fe50c2e18c7f48baf2cc24c.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/trip-planner-e46d875078161d28e3e999f2111a08db.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/turkish-57d2b84a9c34b73c27cbb27ce3d3e3bd.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/tutor-6dd78cd126f6d706ccd9c09fc1c088eb.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/tutor-call-8aad8128c22605532631e9248a54afed.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/tutorials-1b1860b687095be2cd7ca14a9d6a6933.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/tv-68d5e5e942698d325dc9662de4db2575.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/unseen-b74bc0e51aeac5d78a798856706f83ef.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/urdu-4747ad584842d59ab3d74bf512ae18e1.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/urdu-evening-e348924dc2fb069dd0ffe5d9efd60f38.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/urdu-game-c12fc430fd57d7747339fad22befe5b8.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/variety-92a39f1a4f5eff16b92f98685068dcb1.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/visa-93e518d4dba531f323010f623b1acfe3.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/voice-e7ebcd7181aaa39b1d3c1dd6ef47e08e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/voices-3c6120e184451763fd3aa67c2613119a.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/wake-7d1f0a04b40a5ddc2d518f8e328aba6e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/wallpapers-ac6c9479349046444a5c8ea10cd12d14.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/welcome-04243442527204bd8a178e5beaa90e75.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/wellbeing-6fdf977e30b44f2dc84c2e19a5fb687e.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/what-works-7057fa688182dfc2e31795484910d8dd.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/widgets-1cba3fb7179ef9c81e4fbdda5ed16cc5.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/widgets-d6f7faf5a563e1648584bcf3ce4d0471.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/women-f4772b01e487cafd36346c091be367f0.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/wudu-guide-11a54db0c7544ebef03a89bdae0bebfe.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/zakat-1ac5ce292891a21f9d1bb93e07d0ca04.js", "/adhan-home-app/staging-mosques/_expo/static/js/web/zakat-d6631687018e5db907b1fc47e39f1300.js"];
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
