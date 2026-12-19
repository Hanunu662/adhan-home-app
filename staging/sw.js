// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v178-v178-rc16';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-0e2defca6892346d914da33d092a8fbb.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-81edd1897aa96d10b86222f08faa2155.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-3101e5fc5ba31de18b000018cd8786b8.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-5781fba8ae1d9c5cd84a4a3d3ff8b412.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-722b7bf8c5505959551c36b041a56b10.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-1a69bf1aae2b322c87fdabf3242f73a1.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2e693336d60f92c716d2adbc56ace98b.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-4064c992172422a6c9ce7da6cffdcd2a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-4bb4ac1229ab0da606db9e09e274572a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-60abc38090e9a5ceaec2bf75885eda4d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-6dd58d0931fc3d916894028c3652d2f7.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-704395e68024f6dc055e9d8b0efdbc09.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-722972d67ccbf1a8ded31dd066e0a6dd.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-d8707c7e173981d22172019ab16d3547.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-faed6805fff5b23f6c2b1084da541a39.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-fd32aed08672bc254ef675636c670249.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-c9c74bd7911ad16a1224fd7b940b85ee.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-a769a8c7ab8b6f9bb88dc7b769cacfbd.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-2a21305ebbd15e411806e3b754ad1804.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-d91414d8a00387ecd4c103f3f8d2212f.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-e34e51232a504e5b24ff31fa8648d38c.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-0363a288b7b027071a2fd61be1cc1813.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-a8bce3b8ba3812b5fe0bef2aa0eaecc5.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-7a21430c7fec29a96c9bb82d384fdb3b.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-085fad9c11fd42553f50bdc879b150cc.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-40dc0380b2c1430109e6aeeabceee8ed.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-51cc699ede2fd2791654c28263c23236.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-6ba1202915de73baba56d13abff9cc45.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-cd20ca342491d6c4319f3f6661bf28df.js", "/adhan-home-app/staging/_expo/static/js/web/__common-e58e220bc7e6d51461ee69f9a95820d8.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-141fc545456696548a23d9d05adae545.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-1b7895d8a825371857201587cf91cb03.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-de456a2d99b2c28d92696a46032894f8.js", "/adhan-home-app/staging/_expo/static/js/web/account-15f448c731851af7122a3c532838d997.js", "/adhan-home-app/staging/_expo/static/js/web/adab-d13e6d9484257bc003986c2cfd5f4ec8.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-3168fc57d3a707c62f8617860b435ddc.js", "/adhan-home-app/staging/_expo/static/js/web/admin-9085c1f423f574d5ec84c0c93f9fb07d.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-d492769ab861fec1f01a86ef4ee45037.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-98bba2e8e81bdd518516fb5adc525cca.js", "/adhan-home-app/staging/_expo/static/js/web/ask-7fe58b579aeef3086baeab87c9ca9a03.js", "/adhan-home-app/staging/_expo/static/js/web/audiobook-765fe1d0b280086072d010b0fc0af155.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-6ccfa796d339a67a27ed0ac7ea3d619d.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-9fac1234fae8dd076e8af7290eb61fe7.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-298db798b853d7f74b9cc8d045f82260.js", "/adhan-home-app/staging/_expo/static/js/web/book-c96185c07ea260b5a408f749ef60cc85.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-740c84ec50baebaf2728642cda5fad9f.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-dd2f7bac6c86505c9befa93a92366448.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-45544a87891c2251f2e0a3c69833695a.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-56961355f117bce3c0bae7c528d56688.js", "/adhan-home-app/staging/_expo/static/js/web/chat-e5b9e299a19c432f3c91fc99c3a5ee90.js", "/adhan-home-app/staging/_expo/static/js/web/check-76da9f94692c8ee4493c4ba3c9dd1324.js", "/adhan-home-app/staging/_expo/static/js/web/claim-1fa125be2d7f43ad67f1c452fb874ebd.js", "/adhan-home-app/staging/_expo/static/js/web/collections-3b685955b5979cc0cb99c83c7573ff5e.js", "/adhan-home-app/staging/_expo/static/js/web/companions-4b3ba74360c210990b1cd24783e42f68.js", "/adhan-home-app/staging/_expo/static/js/web/consent-ab9af82cd8e6a72df491dd62dac838d1.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-9d73e50efb6b4eb0f19d2845eaee0691.js", "/adhan-home-app/staging/_expo/static/js/web/costs-7672d9e5b0e062fdfa9a8535c538a50a.js", "/adhan-home-app/staging/_expo/static/js/web/counter-2ec429c43508ef0b4a32783796f21773.js", "/adhan-home-app/staging/_expo/static/js/web/dates-97b47c7016bc782692a4fa49e003a8ff.js", "/adhan-home-app/staging/_expo/static/js/web/detective-fcbd27bead28e7dbf12f885841528664.js", "/adhan-home-app/staging/_expo/static/js/web/device-tests-fe9cdbe26934485455d740e6e3b8395f.js", "/adhan-home-app/staging/_expo/static/js/web/dialect-6978e1334c2add171819a7706782f449.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-458e890d23397e55ffabcd3bb4ed3a56.js", "/adhan-home-app/staging/_expo/static/js/web/discover-0aa48f6ac841f57ff9b7180fd816538a.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-61906ca723694dbc69ab08532772e2fa.js", "/adhan-home-app/staging/_expo/static/js/web/duas-2d78137e9cfb8fe0d6a4c149fe8b20fe.js", "/adhan-home-app/staging/_expo/static/js/web/edit-9d0d793b9f5abbfdb03741ee55598926.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-50c89d1094b5adf1a26776af7d5a943b.js", "/adhan-home-app/staging/_expo/static/js/web/entry-16a9cb154a92ad0d2966e9af1b2b015e.js", "/adhan-home-app/staging/_expo/static/js/web/events-e8157a47453231c69bd0fb96d11c1e97.js", "/adhan-home-app/staging/_expo/static/js/web/explore-188cddb27ceb71366dbf39146272a27e.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-9224a3d4cf3d0d2c6cf40c9bc698de33.js", "/adhan-home-app/staging/_expo/static/js/web/features-5c193eff323c9acb3e563de12723fee2.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-062525fbe2f575da84950e427bac9718.js", "/adhan-home-app/staging/_expo/static/js/web/flights-c5fd73fcf49da4c2e07f8f5a414a1b13.js", "/adhan-home-app/staging/_expo/static/js/web/focus-fba416e796ede2fa0f9fb4116423cdb3.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-fa275b121713c17b3896365d4686efc0.js", "/adhan-home-app/staging/_expo/static/js/web/food-0f13112f1237c550f005f005d4f66752.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-c35001b8e022281cb607dd6665baa0b0.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-e8d9074110eecfec2696015cdc500306.js", "/adhan-home-app/staging/_expo/static/js/web/french-4b1ad26dc43a12c91b9f9c2762903634.js", "/adhan-home-app/staging/_expo/static/js/web/garden-127092be1fc65df565db33e60de4dea0.js", "/adhan-home-app/staging/_expo/static/js/web/german-b0aef86253207ee23b8a99f67ee11ae2.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-5516f02f2ec6bbd42f824067fd00b6bd.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-b003e087f02c09cc3883760faf2c577f.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-lists-ac0042a8e8f8898def32a45742f51e8d.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-47147419d92c913a65e5cd2daa1602f6.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-a353e55568de6e6b3dc229bdb0eb8534.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-d552a7fdcbe4882d6613c195327bfc82.js", "/adhan-home-app/staging/_expo/static/js/web/halal-96d8e0113d0422875e1eb72fe7a1b080.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-377ffc3c101610c2a06b37ec4576df91.js", "/adhan-home-app/staging/_expo/static/js/web/heart-1f69d1149b69887f171fc7714979e00f.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-cf095b501bab5df0a34121c5484f8302.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-901a4a7d81839f4e056d62a438f11824.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-e4cf7353be6ddf941e28f188eebb4123.js", "/adhan-home-app/staging/_expo/static/js/web/history-e9e21e83f146b7dece890b8a62c7b8de.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-7f1c47002cdecc820237cf126b1908df.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-5e3cc85ef7c9d625337767452a37a8fb.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-d527c70b872bc57247f813ea043e278f.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-fd44ae7cb6d8814f414e9e55c17a795a.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-3bae952285417c442bc04c91ab256c5a.js", "/adhan-home-app/staging/_expo/static/js/web/index-005c11ebeef01c0cfb2a7c6a3fdbbfd6.js", "/adhan-home-app/staging/_expo/static/js/web/index-13bbe6ca93e324f6d5e3840e61400640.js", "/adhan-home-app/staging/_expo/static/js/web/index-22c0e1d2ed2668da0b5cc24a3e9d103b.js", "/adhan-home-app/staging/_expo/static/js/web/index-41afa6ca2eade9542e2c7ca5f6c09962.js", "/adhan-home-app/staging/_expo/static/js/web/index-435d1337cf228b779635b834fc39638d.js", "/adhan-home-app/staging/_expo/static/js/web/index-48919b6ce0dbfb8cbece9e797cf03650.js", "/adhan-home-app/staging/_expo/static/js/web/index-49b74bc2badc871bfb538446dc66c4f7.js", "/adhan-home-app/staging/_expo/static/js/web/index-4d7daad1419be2580b2f3b0c7da1f1fa.js", "/adhan-home-app/staging/_expo/static/js/web/index-56c3926ede5b5a7ee8217d31accf8a1b.js", "/adhan-home-app/staging/_expo/static/js/web/index-584dc567e1ab1bd38e240048d2870e2c.js", "/adhan-home-app/staging/_expo/static/js/web/index-60763bac939b50052e3cd5d9afaf9785.js", "/adhan-home-app/staging/_expo/static/js/web/index-77f90f011ae9edec3e8ba42c2440dbc4.js", "/adhan-home-app/staging/_expo/static/js/web/index-7f395b83e71e57f6d992565c200e2537.js", "/adhan-home-app/staging/_expo/static/js/web/index-93dec3f20a6807220eb5f8a1f3d525a7.js", "/adhan-home-app/staging/_expo/static/js/web/index-9e710e41a7ac84ffc688bb21b27a7523.js", "/adhan-home-app/staging/_expo/static/js/web/index-a70e2ba25e116bb55abbb31b748b2732.js", "/adhan-home-app/staging/_expo/static/js/web/index-af1946993a1177c17b0ae014cd248105.js", "/adhan-home-app/staging/_expo/static/js/web/index-bcc29110eda47e683add21e6bb397943.js", "/adhan-home-app/staging/_expo/static/js/web/index-c743096d29bfeee14a9dfbaa2e283c1a.js", "/adhan-home-app/staging/_expo/static/js/web/index-ca5f8548435da84aee46a10b84ea7b99.js", "/adhan-home-app/staging/_expo/static/js/web/index-d248f7451355bbc01c0d6938161f04c2.js", "/adhan-home-app/staging/_expo/static/js/web/index-f6a828d458d5718fd81beac1594d7185.js", "/adhan-home-app/staging/_expo/static/js/web/index-fc5013cc62ddeda6539ff074f9b1b7a7.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-9e28bc3751e728cfe40134730c990740.js", "/adhan-home-app/staging/_expo/static/js/web/ink-d769b2207c5c16588edb74ed74e6dd1c.js", "/adhan-home-app/staging/_expo/static/js/web/install-935a148c8efcf56c1dbe49cdb8f9e25c.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-df924fe3da5909d856a486a3e85ee746.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-04dbe3467b781a4b340f4a42353092b5.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-a463dd5c5d4367828e8edb7b1dbb7066.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-eb7959a4b76ee8107a0710e6ad183a8c.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-940928fe033aaf4a7f8a9fb75e198766.js", "/adhan-home-app/staging/_expo/static/js/web/journey-2c58ea07560cca84d6d18e8e6c7c2e97.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-cc863d25c776819372db6d5100793dab.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-b9630cc1cf67fe69f1c4400cec8524e3.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-0baca430aa406ad0ff8db8bfec546483.js", "/adhan-home-app/staging/_expo/static/js/web/kids-ca5ad6e6ec1a9b6d65c423b4e52b8e95.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-41415cdeecdc4c51e4eef2740bdaccc7.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-a1c23016c0df1f6c91f1ef6e57f85cc2.js", "/adhan-home-app/staging/_expo/static/js/web/korean-cfac3a252f19cea076ee0659e266464a.js", "/adhan-home-app/staging/_expo/static/js/web/learn-0b46c5715d7366cfad9f4f8d1c65865c.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-a486c237f0143c96b3b8d039255d0893.js", "/adhan-home-app/staging/_expo/static/js/web/library-045598bb19e5a49e8c482d8658b5aa93.js", "/adhan-home-app/staging/_expo/static/js/web/listen-1c8559881d3110acbf9e394dc042c5ac.js", "/adhan-home-app/staging/_expo/static/js/web/live-4c5965049766a659fbb6503688bfd269.js", "/adhan-home-app/staging/_expo/static/js/web/location-dc236709d8610b3782539d8326e2f1b4.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-f8b84d4e0b98634a8f0e93f1b9dcf264.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-a655f8e46e0d3c0e17f6b37bcd1579c2.js", "/adhan-home-app/staging/_expo/static/js/web/me-b6962bef355c0e302cce2732c3271a51.js", "/adhan-home-app/staging/_expo/static/js/web/method-0b12697438c66809892cb741c7681598.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-409523c8220ae8afaab1dec57de8b70c.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-85fee735a8dea735c29535709d01a192.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-c1565d7b350afbd83f5b951d5b9ae052.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-e2707b723dbff3a93d1d32386c1a4b9f.js", "/adhan-home-app/staging/_expo/static/js/web/names-9a13cd062041543424b4f7d19e2d1ff3.js", "/adhan-home-app/staging/_expo/static/js/web/names-d86804c1df01b49913885cc06bd45821.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-4db11014a4926e3b7bae18bd69d0095a.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-75bb66734d896d34ab452bfeabda30c0.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-5c351e4709861b04272033a52b8d1577.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-ccd0c8ef6685cb21131324ac35681f25.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-6f11e7641639c93bc7564beb7cbbbf9c.js", "/adhan-home-app/staging/_expo/static/js/web/packing-0ce45eb3c90e51dbe8a4a55525a0aef5.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-1bdb84ad3a1213e7da5124660c5ba4b5.js", "/adhan-home-app/staging/_expo/static/js/web/persian-0f1ecca92abf355d967ab80afd0f8574.js", "/adhan-home-app/staging/_expo/static/js/web/placement-3bc34d0c128f5e4b847b3deb4a10fa64.js", "/adhan-home-app/staging/_expo/static/js/web/placement-dc017412eaff1242a7dc5d1a4aec98df.js", "/adhan-home-app/staging/_expo/static/js/web/places-9d9ab75dfe1161bd274adc4a5afa2b17.js", "/adhan-home-app/staging/_expo/static/js/web/plan-e0c49c9d44b93ac5b174c808b5c1b6e0.js", "/adhan-home-app/staging/_expo/static/js/web/plan-e299c178ff4df8075a1d570bc11823ec.js", "/adhan-home-app/staging/_expo/static/js/web/plans-31461f82c802ad1ddd67ca9e1b28ae90.js", "/adhan-home-app/staging/_expo/static/js/web/player-590d671d257049b6db6e2a9706b16774.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-b48d7c4be63d029784e5a09dac230f6a.js", "/adhan-home-app/staging/_expo/static/js/web/practice-714eb88c1d08a5c06bc0c3a04006add3.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-1398980828f877a904104700ca27add7.js", "/adhan-home-app/staging/_expo/static/js/web/premium-b8a96017e8134398635d73649bddd28a.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-52782727762acaf17c16041f8939f6af.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-c20ff13a4a2fac940fc8323b85b14493.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-e5435e8641053c3c0777c3a161e66769.js", "/adhan-home-app/staging/_expo/static/js/web/protection-b40d73feb057129c1fee6f157fd18794.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-bb4f4ac661c1540cece251b4afca30aa.js", "/adhan-home-app/staging/_expo/static/js/web/qada-cdc662ea7c66230dfc837c8a4828d077.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-e9281612fa3351d8965890c4cae073d3.js", "/adhan-home-app/staging/_expo/static/js/web/questions-2f0d71e7f42a882a9220c770ba8959de.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-b9272a01e7e0120531be0deb24683e36.js", "/adhan-home-app/staging/_expo/static/js/web/quran-b57a0fe9fd4b064cdd3fb3d7744f33d1.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-cc84885f937110b481910a8243859aad.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-b39aa11a539c087b493cca60a1c0776f.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-323311ea7ece57c91911380f14baeaf5.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-def7d3fb64aae59d3600089eb97834d3.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-f84853e9691f557397b17273336b43c8.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-5e8326d6bbf3ab00231bf0fa709053eb.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-ec80b76d16cd636ca1eed08b8c174799.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-424c151a33d1d20be82eb767834fbea4.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-54790e2e503d8ccd346d453dfc8af539.js", "/adhan-home-app/staging/_expo/static/js/web/record-6045d150ab1625f16c12f9b4bc83f291.js", "/adhan-home-app/staging/_expo/static/js/web/relief-f61eece3ef75adc1f0db5f3d240b5d02.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-ad4429c131950b87fd54c90a9acb7bcf.js", "/adhan-home-app/staging/_expo/static/js/web/review-6cb62dcbf960425899b1b8f668131274.js", "/adhan-home-app/staging/_expo/static/js/web/review-d96b064743d95dc577c19adbf2741254.js", "/adhan-home-app/staging/_expo/static/js/web/salah-64355d66ae55cad1b265571f949706f7.js", "/adhan-home-app/staging/_expo/static/js/web/saved-4030a62e2f726217671a4004f84e5870.js", "/adhan-home-app/staging/_expo/static/js/web/schedule-d53b8d1485a870bd65ea997f79e8281a.js", "/adhan-home-app/staging/_expo/static/js/web/search-a81a50a36a3a97e22da4cd411d0e3c25.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-2f3287e46e4a02c01b7722c82447863d.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-9b6d26d433ffa628054fa4e15287948d.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-d563c918a56bd46adfa588e2c9a88fc6.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-b2d7db6c9115d6935d2abc7add2470d6.js", "/adhan-home-app/staging/_expo/static/js/web/settings-1119a0e1182029162285d44aa0448356.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-15a0dde7bd1c5dba2acd669edafec8bb.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-163115374919e02e80e6ca94f963e1e7.js", "/adhan-home-app/staging/_expo/static/js/web/signs-15a97414cb9a7af591355fa04aa22fc8.js", "/adhan-home-app/staging/_expo/static/js/web/sira-253a702181f731c39242a1e63e4ce846.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-4f39deec95d8b9eac1a8d8d4fb62b512.js", "/adhan-home-app/staging/_expo/static/js/web/sources-04f21783bcc4a9fadcb7232ab78905ad.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-2878c9ca4bc939e25f68fc3a5a6859d3.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-1b9d4db8aef8fa6329404feeb60838a9.js", "/adhan-home-app/staging/_expo/static/js/web/spell-64da567dee92622a5a95c74e3df00495.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-fbc2623aae45f6fc6e357fab2740d34f.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-19901cd8dc834406d8e116382eef5156.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-90268386903ef56b0a6b32079b81c1fe.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-20dc4094c2ee10969ea9d2c20e7acb7f.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-cdbcf62a24dd502d41e8183eee22c9ad.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-d696fa7a7490a161fd3eb4f2df9497c4.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-0eced7765e18e6d970578de82f5e3b3c.js", "/adhan-home-app/staging/_expo/static/js/web/ten-256c16498821c794e310e990862cf5a7.js", "/adhan-home-app/staging/_expo/static/js/web/terms-684b544d3bb30191aafddc946b0f219e.js", "/adhan-home-app/staging/_expo/static/js/web/today-db00f82d1c6ffabb2185d05859b65790.js", "/adhan-home-app/staging/_expo/static/js/web/tour-4bc53cb3ad98c2852eb06cea28a89f7e.js", "/adhan-home-app/staging/_expo/static/js/web/travel-665b4fe1f6307dee2ebc812ed052fb9c.js", "/adhan-home-app/staging/_expo/static/js/web/trip-17fc411cb013ce557a12ffdffa104537.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-37b73e107f56e130676d9ba998fe9432.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-d7a4f1c68e8c4de0bd05bff06f8d9d7c.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-call-4aeba8fb330dbbe11dcd4093f1082a5d.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-e07f51c7803af1b21468728dd7bd1a61.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-08bb12a742c961200f6eb91db9e751d3.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-fc31926bdf62ba27f8a589a0b02eee37.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-9aab16e77dd6895d0128f5dc6595b265.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-6b5e3d92939b735659f8de94ee4da790.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-84edcddb1c1bc926f19e471e1607a9f4.js", "/adhan-home-app/staging/_expo/static/js/web/variety-49d94d8b3de5534dbc69d86cff4c59a4.js", "/adhan-home-app/staging/_expo/static/js/web/visa-2bb4686bbd0330a5db64305d1a865846.js", "/adhan-home-app/staging/_expo/static/js/web/voice-0be32e5d64ad9e8a1dc86aa5dbb62519.js", "/adhan-home-app/staging/_expo/static/js/web/voices-96264abb81f5800a4577faca6bcd314e.js", "/adhan-home-app/staging/_expo/static/js/web/wake-2d9740a56e5437621b1c2d504ef99d2a.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-6f046f2e23581bfce665ddf3fdcd97c4.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-7ae6b4926a0a7101d4ca3710cbd39b24.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-dee53da51de1a191f762b5f3217b2369.js", "/adhan-home-app/staging/_expo/static/js/web/what-works-bf3e43bc36a345197b8f022e1c9fae61.js", "/adhan-home-app/staging/_expo/static/js/web/widgets-06eca8b7e763a26163d87ed405b55ca3.js", "/adhan-home-app/staging/_expo/static/js/web/women-0452fd1642b1609cbcb687d2f4bc0c2b.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-ac32a06e198036b11b5a2a0a1b49a952.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-f4412b5d0771358b0409b0368467df39.js"];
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
