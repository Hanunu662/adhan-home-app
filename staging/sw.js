// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v168-rc20';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-ba550a5d2240f9198d61f267a6508357.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-251bf097efbe2195c014747d995c0677.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-408c5c472605145c82f437c7346d3567.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-a7d8d33d3cfbfaba2981484f283f202d.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-2cb0ec239bd0a6d82cd30fea5501d9fe.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-015aa48c1fd687c45689e7af3465ee56.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-17e81d5e587c764698a5af3b55523c1c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-1c1bdedea8b5b4eb7312cd6177149fb0.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-3cb0e6a72f6c642f9a1f897f01a0b08c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-3f5d2b5d97bbbd2fe214bcd0013cf52e.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-4c3d1261b55a20b31e900db71cf76577.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-7a8066b8b62d7ec4054838f5ebb341a2.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c03bb8df59f07d9ba232449207a57d2c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ec8379d425a28f129d9981b9ae6211b7.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-9dfbeef02371606808642342462b4465.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-6552d155b8a806b0267fb8fcdb0826e1.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-07d457663ee9d8c36d6489dd4e22dd9f.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-f6a44a033ae6afc10081d0f33dd7432a.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-c4d9be0a0aa2d051962eda671b625800.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-2c23616141ddd0f53b38c2481163b541.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-a6dd75ddcd12049f6c4eeb697668ce6c.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-4d4973b34bf2624b9fcf3d02c9600505.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-22c4775f25b0d7b3f1cdaeb18ce14cf4.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-4223d5790b2c18a79ac9d6fb9003397e.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-6b3506bd46441b3c68f673c7ab084e16.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-aeea33c289da4435eb486b601510fa9b.js", "/adhan-home-app/staging/_expo/static/js/web/__common-82fccf85b3b97b66ee3912ff1cc465b5.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-442c7d4962402738c7648ab4e479455b.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-71f4efbc67ac6a4772928052008f7aa9.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-12257741d7940267d5de270d0ff6df37.js", "/adhan-home-app/staging/_expo/static/js/web/account-ba32da71a06d51d9e73698072fdbdc07.js", "/adhan-home-app/staging/_expo/static/js/web/adab-ac5513e7491f8b72d211f23e3214ca02.js", "/adhan-home-app/staging/_expo/static/js/web/admin-9b18ae7583d46280a28f1bcdcf11e2a8.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-0bcab10d243c3b5548e1f11502de799e.js", "/adhan-home-app/staging/_expo/static/js/web/ask-4a099bbae77d836421f8a294145a76f9.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-64f6268e06b837c599f19139d5e65f57.js", "/adhan-home-app/staging/_expo/static/js/web/book-5cf4b04652c487cd9e5fcfdbf3397f54.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-8ffd847683a3b0b18ec284b75908c45e.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-15df9a0706dc29cdbadf49475c4ae735.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-6825481e3e35073d17da351e987a39a5.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-bfa3ae3490287eb7bcc6ad3e10d1120d.js", "/adhan-home-app/staging/_expo/static/js/web/check-b0e9009c1411e006d294a47384c6170c.js", "/adhan-home-app/staging/_expo/static/js/web/claim-6c8964d4a50bd2ceeb92b0653e2fa25f.js", "/adhan-home-app/staging/_expo/static/js/web/collections-2feb90e8224b49e29eada31ff5784901.js", "/adhan-home-app/staging/_expo/static/js/web/companions-3d042014ee8a5044265194d7bfd6fa3a.js", "/adhan-home-app/staging/_expo/static/js/web/consent-a86da2e276d9280ce21d11d078350e9d.js", "/adhan-home-app/staging/_expo/static/js/web/costs-f4192261cff5d696bb3912e05728f50c.js", "/adhan-home-app/staging/_expo/static/js/web/dates-d50e2fe36385f584477717ac557f2ecd.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-88b01e5f4716763e32859ceac1e9b28b.js", "/adhan-home-app/staging/_expo/static/js/web/discover-756b1d5ab0da8981745cf88b07916f8a.js", "/adhan-home-app/staging/_expo/static/js/web/duas-7cff007c572b3e101a0c325dbc5fa722.js", "/adhan-home-app/staging/_expo/static/js/web/edit-a3c295d165165e94ed8993beb83c544b.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-a7d6f397af2ddb2c8a458e3d5d18167d.js", "/adhan-home-app/staging/_expo/static/js/web/entry-68b6c050d1aa14948a7c9a28fff44d9e.js", "/adhan-home-app/staging/_expo/static/js/web/events-54a589a5a6943512407cfa5effbf8068.js", "/adhan-home-app/staging/_expo/static/js/web/explore-a8fcd495e35686cce096605c94f6d1a7.js", "/adhan-home-app/staging/_expo/static/js/web/features-28a83121b4421d74c936b637a0d84ae0.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-4ba3696a9158d1ee83fedb6fda02ad9d.js", "/adhan-home-app/staging/_expo/static/js/web/flights-f96cd280a05b4a05c0cde617d044cdd8.js", "/adhan-home-app/staging/_expo/static/js/web/food-af4d989e14413ae1d72aba92a700d85c.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-e2ce0619b4919e18a4903c7a62006f57.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-87284d81e84f811f64bf07a095393b85.js", "/adhan-home-app/staging/_expo/static/js/web/french-887419aed7a6e6095f4d4429bae361e3.js", "/adhan-home-app/staging/_expo/static/js/web/german-ae55b4cb81f745948a10361f596f6916.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-d1032e2320d74b3e36f5258b73d239a5.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-dd0b7b7a59ca7a2da3f28de3404d14ea.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-bb96acdaf179fb008ab3537b6936ea49.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-0493f6473c466a071d29d76bdc72cf16.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-8fe440164c4cfc607ada02e70aec4c8a.js", "/adhan-home-app/staging/_expo/static/js/web/halal-b2d161040998f3c5a6aa289d99f9cb62.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-2b932d0dbb21f217f1e70ee2100421aa.js", "/adhan-home-app/staging/_expo/static/js/web/heart-33c2affd0d17ab2abe77baa43abcc0c7.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-b5b2539da06459a22eb076bcabff1a6a.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-e8796531e6067df6ad7074af869ada70.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-066a2f461b41e19e1a1ba96144aa3050.js", "/adhan-home-app/staging/_expo/static/js/web/history-e8d1ab3519eff40bee80f3f281aeab62.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-db59eefd2e827ebee481468564276dfd.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-29a35909b651d7385808b7bf9a99a236.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-fa3a489716edacbf47b3164330419809.js", "/adhan-home-app/staging/_expo/static/js/web/index-07b48abe5eade6a48564f84d8974353a.js", "/adhan-home-app/staging/_expo/static/js/web/index-310c2e26d1b081a6ea238bd7c90f6897.js", "/adhan-home-app/staging/_expo/static/js/web/index-402b9e368a96b8c5a06ac7225d1aeaed.js", "/adhan-home-app/staging/_expo/static/js/web/index-47eb319babdd4d39ea3718b13a60f540.js", "/adhan-home-app/staging/_expo/static/js/web/index-579e607a06e4d7308ccce94523fac3ca.js", "/adhan-home-app/staging/_expo/static/js/web/index-5ef9b33e9e4064b867931fff1b9bf942.js", "/adhan-home-app/staging/_expo/static/js/web/index-609255456ede8813c4fb119cef01d25c.js", "/adhan-home-app/staging/_expo/static/js/web/index-6750040e7ad494d4786a7fdf7f4908cb.js", "/adhan-home-app/staging/_expo/static/js/web/index-7a6087eb96caf3ed1d23375b967d5127.js", "/adhan-home-app/staging/_expo/static/js/web/index-85d58076b241a357870708826ed793a4.js", "/adhan-home-app/staging/_expo/static/js/web/index-94aea5e00ae57f39dce445f740daead9.js", "/adhan-home-app/staging/_expo/static/js/web/index-98b6d8cd61f7b94bef4ff94f68653715.js", "/adhan-home-app/staging/_expo/static/js/web/index-9c792dac592d75cd5b720ea88b70adbe.js", "/adhan-home-app/staging/_expo/static/js/web/index-b2d2e47bdecee31d4798cdfed6a24878.js", "/adhan-home-app/staging/_expo/static/js/web/index-dec99af6e35cd44be97df5fa6df7556c.js", "/adhan-home-app/staging/_expo/static/js/web/index-e01779b71240213bb356cb4d849b9833.js", "/adhan-home-app/staging/_expo/static/js/web/index-e4feb451f4b3db5a5408026824a8ed2f.js", "/adhan-home-app/staging/_expo/static/js/web/index-e7508dd5e712d7eaa660a844590d2524.js", "/adhan-home-app/staging/_expo/static/js/web/index-eae781e3dd53f4b0a36b7beb8886d411.js", "/adhan-home-app/staging/_expo/static/js/web/index-f3eff4ec8e004b6b020049d37a2dc43f.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-fda4f5ddd07342c5cf705e17651f479f.js", "/adhan-home-app/staging/_expo/static/js/web/install-bfac2bace3a3968769cdf0296b2efb83.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-8f4959ab63f0bca17828769cf35b4fa4.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-a50e43d2d480c66dd2330b39e43359d8.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-2e7cace2df7ca2f427e9200764ca57f5.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-29b4f1495ffc49d24f9d13695a977371.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-81d5e7e6218e159b0223e84a13b4f864.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-aac4c732dc4d9a52834a176296efc1f2.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-aab067d8493baaa2359520a1f87ce646.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-d93eb0f3713bc346b97950afb3d66ef6.js", "/adhan-home-app/staging/_expo/static/js/web/kids-1d7edc0748a68e1c3219c8aa363c92c4.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-693120da4a47c4d0cabea8f4f32bbcdf.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-aac45f4a767b04726b0aceccd3a8feec.js", "/adhan-home-app/staging/_expo/static/js/web/korean-13cbab922fd330c82d20814ed8ec9607.js", "/adhan-home-app/staging/_expo/static/js/web/learn-a7036d0ed2e32ccdffb4d7e989abb283.js", "/adhan-home-app/staging/_expo/static/js/web/library-59573011d0e0d38c8afe5bd515c450f3.js", "/adhan-home-app/staging/_expo/static/js/web/live-ea46929fb69e9821d820e4d64fd628be.js", "/adhan-home-app/staging/_expo/static/js/web/location-8f7ca15103c1c46851ab542e132e480f.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-0f98895c38bd88d2b26b7d3cf4f1ac72.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-4b78326308e56e913806878ecf00363c.js", "/adhan-home-app/staging/_expo/static/js/web/me-cb5254fa334686e6ffe00e7e6a46761c.js", "/adhan-home-app/staging/_expo/static/js/web/method-cb5efe398c34491dc719a30a9e67b06c.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-1d1e3b11fcd0d6a07ea1a8175ba9d7dc.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-8b3c2021eeccc1c6ead36ec6352d84e9.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-6159281bbfe98b11352679875979e628.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-adad1795d24e1db58d8e1569518b17e4.js", "/adhan-home-app/staging/_expo/static/js/web/names-b76078f5318fd81a4d746b019e07f6c4.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-4a0de9a80ddb98c1b70f6e176241a929.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-218d3589b331e6e7c277b1040b684e94.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-988db7af1d04f125cf581910b165f929.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-cd9ff2bdd9133bc8be8f42ca596c7b57.js", "/adhan-home-app/staging/_expo/static/js/web/packing-12b4e322d59f9ed1d591b1df5f5ff6e6.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-e10b7e8f78956c1629697e0f713d5ca9.js", "/adhan-home-app/staging/_expo/static/js/web/persian-c3ae3405e04fbed0db1b222babbe6306.js", "/adhan-home-app/staging/_expo/static/js/web/placement-464120a27fd91a8e1cd5c18fd32606f8.js", "/adhan-home-app/staging/_expo/static/js/web/placement-a449d36fcdfa6390799a340b1bc0afb2.js", "/adhan-home-app/staging/_expo/static/js/web/places-0d2efc2747ba1bfa100247aaec041722.js", "/adhan-home-app/staging/_expo/static/js/web/plan-48a1aa4c458911b61b55441af43ab49b.js", "/adhan-home-app/staging/_expo/static/js/web/plan-e0366f40632e26c12ff9069eecc4d7b0.js", "/adhan-home-app/staging/_expo/static/js/web/plans-0a3f45a9927358a0a136435af29ee670.js", "/adhan-home-app/staging/_expo/static/js/web/player-7d8526b0eaff27ce93e91601fd3c5162.js", "/adhan-home-app/staging/_expo/static/js/web/practice-2a9a8489be88eea021afefe497a30c4e.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-cb7578b93a6e79a41291188d27410eba.js", "/adhan-home-app/staging/_expo/static/js/web/premium-34091a01fd659280e43095871db1e4b1.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-87fc95734d06950e96c4cb118f6d4c2c.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-ba7af11b2b3a63245cad1867cb37525f.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-ca24b45f9599f7d2e0c08b0a91e95d73.js", "/adhan-home-app/staging/_expo/static/js/web/protection-c86b44d6617daf9764d20f6342f57172.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-3eb6fd5ac10f7d0edcea9fcf53fbbd49.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-ca6f94388dad613c2ec3b61b027115a1.js", "/adhan-home-app/staging/_expo/static/js/web/questions-3abb24e2ddb1dd44d3bf707f63f94942.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-fbdf93a8c1ac2fae5551e50d3800369e.js", "/adhan-home-app/staging/_expo/static/js/web/quran-2de8a9ddaad9d9edac7df24b172f1d0c.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-b9ddfa5ed044bead5563986dda5846b0.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-9925a5ee8f33d3bb050b5b9ee709ed11.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-fb912cc79383b32d7fc0d690d69cb5af.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-19ce1df8e7b2e3a8eff10af7235894e0.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-b01787b75ff245d35f3dc8f200d12b57.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-ac528ad2398d9c119bef71ef947b5cd5.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-b7e31043bef8cd2ac22f29e22dcf8c4c.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-1c109968b120392d75f8f5a9cfb127e2.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-3f227165e7e21a965b1e8a9393196ea5.js", "/adhan-home-app/staging/_expo/static/js/web/record-a12a46e02eb9173b663fd7b5ba30c2cc.js", "/adhan-home-app/staging/_expo/static/js/web/relief-546327925f88906027e9108b9dadbc27.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-6f1c2b72d0b0448fd6695ce14d7187c1.js", "/adhan-home-app/staging/_expo/static/js/web/salah-2ec6450beb08970ac3c78a99f74d826c.js", "/adhan-home-app/staging/_expo/static/js/web/saved-a88a8a4e10c0a7650f3849fd071c0ff1.js", "/adhan-home-app/staging/_expo/static/js/web/search-c07110f2b1054799ce305780ab11d195.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-df1c5d949e9d9a4baa250e7ba3c894a4.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-add94db51415e29b56201f914fb88f5d.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-efd833aad689638934881c1479fbf785.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-51de56f477ac77ab4b55530022429745.js", "/adhan-home-app/staging/_expo/static/js/web/settings-cf829246c6c99cc944129ad62822a2b1.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-1d083e176044c2dfe27510cd321ded1f.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-03686fb959eec44a2329e048e05c35f0.js", "/adhan-home-app/staging/_expo/static/js/web/signs-e3ba0bcc627428fb3e54a6c8867b9b30.js", "/adhan-home-app/staging/_expo/static/js/web/sira-1a6f4fb8cf31b2b55d8abd19844b689d.js", "/adhan-home-app/staging/_expo/static/js/web/sources-ec74ec7b9951cf1e9b52f7013e72ba9b.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-c92d2b1273800da37ed95c41ec6c1651.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-f3f77decdc4b6435caec27c46ee1c0c9.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-18b1dc3e5c1d741df15d3f0d47ca6edf.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-1b2f5c31fa809c4d90c1e34b026719f7.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-ee1957b76e4223ed8abd98a9cc23dc9d.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-b7975af9c1c01c2e7993d2b2059f9c5c.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-48bc5791c08edab899b6de5217e07653.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-e6f007752c0cc47860bc82ffa4a8edaf.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-1d74d3c8ebfe32e921e6fa49541d43dc.js", "/adhan-home-app/staging/_expo/static/js/web/ten-d8cff220cb793c1d43045e880a246a8d.js", "/adhan-home-app/staging/_expo/static/js/web/terms-086f4a775610a2db15bbd02f330ec9a5.js", "/adhan-home-app/staging/_expo/static/js/web/today-4dd8d8d3455a873e6612aee9645d4a95.js", "/adhan-home-app/staging/_expo/static/js/web/tour-c3b90839b6371c2905906dd20df84ce8.js", "/adhan-home-app/staging/_expo/static/js/web/travel-e430bb2fb2017ed61c403a012a25287e.js", "/adhan-home-app/staging/_expo/static/js/web/trip-ff1d6e8e3e09970b327d89c71c5d4d92.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-fc5d810aa742624bf098d8394516c91e.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-d89bec88e48bdc23c1e459e7cbf90df0.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-dad472bf3d7ef63473a59033aa991d71.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-b053fb9f78014075198edb4ace9afb51.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-d7e71d080b32c8db764f5aff2c13fdd1.js", "/adhan-home-app/staging/_expo/static/js/web/visa-d61b89fb8bc7181dcc9603d163d204bb.js", "/adhan-home-app/staging/_expo/static/js/web/voice-92cc0fbb82b109812e82b6835dda3a99.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-2c82a55e9313542623ef6ff6942a57d1.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-fcc25a478d84d7c4f4cdd6898c1712c7.js", "/adhan-home-app/staging/_expo/static/js/web/women-97451a0618ca8a498faf145aeded78eb.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-3929c5924e2a51946fb408ae8e3256af.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-7dc18e34a2f855c3fa90fae88ed15485.js"];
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
