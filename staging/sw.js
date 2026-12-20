// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v178-v178-rc17';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-0e2defca6892346d914da33d092a8fbb.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-13cf2cd09cd44ab7aa63828305bb95df.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-3101e5fc5ba31de18b000018cd8786b8.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-5781fba8ae1d9c5cd84a4a3d3ff8b412.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-ca2bfd73777212894f97d70694d775de.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-10c41b4727ced52d3ae9878da8a3923f.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2cb9e9b607f4faeb0ac9fd50bdc477a7.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-4064c992172422a6c9ce7da6cffdcd2a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-4bb4ac1229ab0da606db9e09e274572a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-60abc38090e9a5ceaec2bf75885eda4d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-704395e68024f6dc055e9d8b0efdbc09.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-852c099592d5ef6ada5e10c794bcdad6.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-8e985de389f06ae5da3db5a258d031ff.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-92386b5ed922a373c0d2d98891103eda.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c15a8ee39746585bcce1f05f872441a3.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-fd32aed08672bc254ef675636c670249.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-0f63bcb4f17016c5fdb55b65a99fc253.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-a769a8c7ab8b6f9bb88dc7b769cacfbd.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-2a21305ebbd15e411806e3b754ad1804.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-d91414d8a00387ecd4c103f3f8d2212f.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-e34e51232a504e5b24ff31fa8648d38c.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-0363a288b7b027071a2fd61be1cc1813.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-a8bce3b8ba3812b5fe0bef2aa0eaecc5.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-7a21430c7fec29a96c9bb82d384fdb3b.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-64d6abc59a0222db37ad3c1ecfc063a3.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-6ba1202915de73baba56d13abff9cc45.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-72508f167147ba47a228c081810bb9e3.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-82f6e8577c678d172b05dbae5031ad37.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-cd20ca342491d6c4319f3f6661bf28df.js", "/adhan-home-app/staging/_expo/static/js/web/__common-ce401bc497d9bd7d148491b0df94b9b8.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-141fc545456696548a23d9d05adae545.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-5d9971d12ba21903ded379ea9419c66f.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-de456a2d99b2c28d92696a46032894f8.js", "/adhan-home-app/staging/_expo/static/js/web/account-15f448c731851af7122a3c532838d997.js", "/adhan-home-app/staging/_expo/static/js/web/adab-5ec862d8bfed487a700ae0c7f7a5ce1b.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-3168fc57d3a707c62f8617860b435ddc.js", "/adhan-home-app/staging/_expo/static/js/web/admin-9085c1f423f574d5ec84c0c93f9fb07d.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-547cb2e5fee4ca21fb45d70e10bb91b1.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-98bba2e8e81bdd518516fb5adc525cca.js", "/adhan-home-app/staging/_expo/static/js/web/ask-7fe58b579aeef3086baeab87c9ca9a03.js", "/adhan-home-app/staging/_expo/static/js/web/audiobook-765fe1d0b280086072d010b0fc0af155.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-6ccfa796d339a67a27ed0ac7ea3d619d.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-9fac1234fae8dd076e8af7290eb61fe7.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-04908796872f39ce2c265bb5e318df28.js", "/adhan-home-app/staging/_expo/static/js/web/book-c96185c07ea260b5a408f749ef60cc85.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-b853e4ae56a82e18dd0179242a2acaec.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-dd2f7bac6c86505c9befa93a92366448.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-eaa7b3b55ba5142dfafe2dbe40e5c4bf.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-db3bf9058d107f92ff925c9f16e8a164.js", "/adhan-home-app/staging/_expo/static/js/web/chat-08b92657cc682a226ef88acf0cd9dd57.js", "/adhan-home-app/staging/_expo/static/js/web/check-76da9f94692c8ee4493c4ba3c9dd1324.js", "/adhan-home-app/staging/_expo/static/js/web/claim-1fa125be2d7f43ad67f1c452fb874ebd.js", "/adhan-home-app/staging/_expo/static/js/web/collections-3b685955b5979cc0cb99c83c7573ff5e.js", "/adhan-home-app/staging/_expo/static/js/web/companions-3662711bf1289bd5cb46d69216dd7276.js", "/adhan-home-app/staging/_expo/static/js/web/consent-ab9af82cd8e6a72df491dd62dac838d1.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-9d73e50efb6b4eb0f19d2845eaee0691.js", "/adhan-home-app/staging/_expo/static/js/web/costs-8cc3403b728fe2caa2e5cc09bee56ce3.js", "/adhan-home-app/staging/_expo/static/js/web/counter-2ec429c43508ef0b4a32783796f21773.js", "/adhan-home-app/staging/_expo/static/js/web/dates-97b47c7016bc782692a4fa49e003a8ff.js", "/adhan-home-app/staging/_expo/static/js/web/detective-fcbd27bead28e7dbf12f885841528664.js", "/adhan-home-app/staging/_expo/static/js/web/device-tests-fe9cdbe26934485455d740e6e3b8395f.js", "/adhan-home-app/staging/_expo/static/js/web/dialect-6978e1334c2add171819a7706782f449.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-458e890d23397e55ffabcd3bb4ed3a56.js", "/adhan-home-app/staging/_expo/static/js/web/discover-0aa48f6ac841f57ff9b7180fd816538a.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-61906ca723694dbc69ab08532772e2fa.js", "/adhan-home-app/staging/_expo/static/js/web/duas-2d78137e9cfb8fe0d6a4c149fe8b20fe.js", "/adhan-home-app/staging/_expo/static/js/web/edit-9d0d793b9f5abbfdb03741ee55598926.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-50c89d1094b5adf1a26776af7d5a943b.js", "/adhan-home-app/staging/_expo/static/js/web/entry-193b64ef283e593b64bb1d180e1cb14a.js", "/adhan-home-app/staging/_expo/static/js/web/events-e8157a47453231c69bd0fb96d11c1e97.js", "/adhan-home-app/staging/_expo/static/js/web/explore-188cddb27ceb71366dbf39146272a27e.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-9224a3d4cf3d0d2c6cf40c9bc698de33.js", "/adhan-home-app/staging/_expo/static/js/web/features-5c193eff323c9acb3e563de12723fee2.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-062525fbe2f575da84950e427bac9718.js", "/adhan-home-app/staging/_expo/static/js/web/flights-c5fd73fcf49da4c2e07f8f5a414a1b13.js", "/adhan-home-app/staging/_expo/static/js/web/focus-fba416e796ede2fa0f9fb4116423cdb3.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-fa275b121713c17b3896365d4686efc0.js", "/adhan-home-app/staging/_expo/static/js/web/food-0f13112f1237c550f005f005d4f66752.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-d21a16c6bd99540048119475ba32ef56.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-e8d9074110eecfec2696015cdc500306.js", "/adhan-home-app/staging/_expo/static/js/web/french-ee26842f4b7119ba8ff6c230a634a83e.js", "/adhan-home-app/staging/_expo/static/js/web/garden-127092be1fc65df565db33e60de4dea0.js", "/adhan-home-app/staging/_expo/static/js/web/german-ca8d4b6a1efa2a1de71c5e158a2571b6.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-a702492d7c0f7b777f31b7f5152787f5.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-b003e087f02c09cc3883760faf2c577f.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-lists-ac0042a8e8f8898def32a45742f51e8d.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-b8c8ddd45f0d5dfaf09732c1960d096d.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-4ec4a8c29c62bf8ad89f236f693935a5.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-d552a7fdcbe4882d6613c195327bfc82.js", "/adhan-home-app/staging/_expo/static/js/web/halal-96d8e0113d0422875e1eb72fe7a1b080.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-4b1b0c8e5d51262174a7e85f81458bb2.js", "/adhan-home-app/staging/_expo/static/js/web/heart-6a44bd3157b1cd717d5bbb731fcf743e.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-98e7cd2da3f16ec2ab1e717343897612.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-57a24d1cbb97d6d1d7150c3f6a31afa4.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-e4cf7353be6ddf941e28f188eebb4123.js", "/adhan-home-app/staging/_expo/static/js/web/history-ca7287b3fc379522a2cbd063a29dc3e0.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-c5d6bc6d2983316ea6dcf32cac220432.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-c83dd18bfc6c0768f077ae7421dbe958.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-d527c70b872bc57247f813ea043e278f.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-0c92a8dddd70b0d6f662d96d65800789.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-3bae952285417c442bc04c91ab256c5a.js", "/adhan-home-app/staging/_expo/static/js/web/index-005c11ebeef01c0cfb2a7c6a3fdbbfd6.js", "/adhan-home-app/staging/_expo/static/js/web/index-0d1c48801dd26a0ffe37bcc184f7102a.js", "/adhan-home-app/staging/_expo/static/js/web/index-13c449e6d9ca89548d8407845a1e9c20.js", "/adhan-home-app/staging/_expo/static/js/web/index-22c0e1d2ed2668da0b5cc24a3e9d103b.js", "/adhan-home-app/staging/_expo/static/js/web/index-48919b6ce0dbfb8cbece9e797cf03650.js", "/adhan-home-app/staging/_expo/static/js/web/index-49b74bc2badc871bfb538446dc66c4f7.js", "/adhan-home-app/staging/_expo/static/js/web/index-4d7daad1419be2580b2f3b0c7da1f1fa.js", "/adhan-home-app/staging/_expo/static/js/web/index-5097953bb5e3866d921f61033eb0d389.js", "/adhan-home-app/staging/_expo/static/js/web/index-56c3926ede5b5a7ee8217d31accf8a1b.js", "/adhan-home-app/staging/_expo/static/js/web/index-584dc567e1ab1bd38e240048d2870e2c.js", "/adhan-home-app/staging/_expo/static/js/web/index-6129eca50ecee9e5f080ab10820d173c.js", "/adhan-home-app/staging/_expo/static/js/web/index-77f90f011ae9edec3e8ba42c2440dbc4.js", "/adhan-home-app/staging/_expo/static/js/web/index-7f395b83e71e57f6d992565c200e2537.js", "/adhan-home-app/staging/_expo/static/js/web/index-81fff1862c664a0e223c2dfc5a22b2d7.js", "/adhan-home-app/staging/_expo/static/js/web/index-93dec3f20a6807220eb5f8a1f3d525a7.js", "/adhan-home-app/staging/_expo/static/js/web/index-9e710e41a7ac84ffc688bb21b27a7523.js", "/adhan-home-app/staging/_expo/static/js/web/index-a70e2ba25e116bb55abbb31b748b2732.js", "/adhan-home-app/staging/_expo/static/js/web/index-a761f4723b47a362ec43420d83624ee6.js", "/adhan-home-app/staging/_expo/static/js/web/index-af1946993a1177c17b0ae014cd248105.js", "/adhan-home-app/staging/_expo/static/js/web/index-ca5f8548435da84aee46a10b84ea7b99.js", "/adhan-home-app/staging/_expo/static/js/web/index-d248f7451355bbc01c0d6938161f04c2.js", "/adhan-home-app/staging/_expo/static/js/web/index-dbe074fd1ead007a6e28ebff6518b936.js", "/adhan-home-app/staging/_expo/static/js/web/index-f6a828d458d5718fd81beac1594d7185.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-66628f98e2ecaf6047b833655055a993.js", "/adhan-home-app/staging/_expo/static/js/web/ink-d769b2207c5c16588edb74ed74e6dd1c.js", "/adhan-home-app/staging/_expo/static/js/web/install-935a148c8efcf56c1dbe49cdb8f9e25c.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-df924fe3da5909d856a486a3e85ee746.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-6d9c409c25888c1fe87694e3006fe8db.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-a463dd5c5d4367828e8edb7b1dbb7066.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-912cccd302ac05dd198de6d392120e37.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-92e5fca40d7a0ab3045e3eb1ee06e21c.js", "/adhan-home-app/staging/_expo/static/js/web/journey-2c58ea07560cca84d6d18e8e6c7c2e97.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-cc863d25c776819372db6d5100793dab.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-1d2f13941f0f5a618f4c5a6f676d2e1e.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-aa5d8f8b341a4ba232440aef3dafc1af.js", "/adhan-home-app/staging/_expo/static/js/web/kids-25cd62f0797bfea17076898239140c90.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-c1b86f0b50ec90205d83037250f2cd64.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-ae39f72d0c7dc1b9d842f088d5c5c2b4.js", "/adhan-home-app/staging/_expo/static/js/web/korean-eae6b52fba19b36851f19bf1de02c482.js", "/adhan-home-app/staging/_expo/static/js/web/learn-0b46c5715d7366cfad9f4f8d1c65865c.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-a486c237f0143c96b3b8d039255d0893.js", "/adhan-home-app/staging/_expo/static/js/web/library-045598bb19e5a49e8c482d8658b5aa93.js", "/adhan-home-app/staging/_expo/static/js/web/listen-1c8559881d3110acbf9e394dc042c5ac.js", "/adhan-home-app/staging/_expo/static/js/web/live-4c5965049766a659fbb6503688bfd269.js", "/adhan-home-app/staging/_expo/static/js/web/location-dc236709d8610b3782539d8326e2f1b4.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-9d890f82341cfce1b9b5546cb18d5db5.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-ced3283d13c057688c8504880633eef5.js", "/adhan-home-app/staging/_expo/static/js/web/me-b6962bef355c0e302cce2732c3271a51.js", "/adhan-home-app/staging/_expo/static/js/web/method-0b12697438c66809892cb741c7681598.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-409523c8220ae8afaab1dec57de8b70c.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-85fee735a8dea735c29535709d01a192.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-842b214a75ebc086a0bad67ffe893ac8.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-21c3c4f5da470047e141e9d712d9a496.js", "/adhan-home-app/staging/_expo/static/js/web/names-9a13cd062041543424b4f7d19e2d1ff3.js", "/adhan-home-app/staging/_expo/static/js/web/names-9fc3cbfcea2f44f7a22455b94871ddb8.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-4db11014a4926e3b7bae18bd69d0095a.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-f5eb2a4c30790e5b160f4be2aebc7620.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-f2433d0afd2715e5d5e7bc8f48ca5c0d.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-ccd0c8ef6685cb21131324ac35681f25.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-6f11e7641639c93bc7564beb7cbbbf9c.js", "/adhan-home-app/staging/_expo/static/js/web/packing-0ce45eb3c90e51dbe8a4a55525a0aef5.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-255f11d170e4c9058f0a221a942b5cd1.js", "/adhan-home-app/staging/_expo/static/js/web/persian-82679c8c7ca82ea04985c828394a67a1.js", "/adhan-home-app/staging/_expo/static/js/web/placement-3bc34d0c128f5e4b847b3deb4a10fa64.js", "/adhan-home-app/staging/_expo/static/js/web/placement-dc017412eaff1242a7dc5d1a4aec98df.js", "/adhan-home-app/staging/_expo/static/js/web/places-9d9ab75dfe1161bd274adc4a5afa2b17.js", "/adhan-home-app/staging/_expo/static/js/web/plan-c5d66f7c0bc921b3dfddf9fa2e1efc1e.js", "/adhan-home-app/staging/_expo/static/js/web/plan-e0c49c9d44b93ac5b174c808b5c1b6e0.js", "/adhan-home-app/staging/_expo/static/js/web/plans-31461f82c802ad1ddd67ca9e1b28ae90.js", "/adhan-home-app/staging/_expo/static/js/web/player-5504619e5502afe2ee46247f614e0087.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-c88c0ffd65638ba3193cc304dd7064af.js", "/adhan-home-app/staging/_expo/static/js/web/practice-ef2d78e238dce6fd24dd9908622c81f5.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-93d111364ef7f7e46825256361678923.js", "/adhan-home-app/staging/_expo/static/js/web/premium-b8a96017e8134398635d73649bddd28a.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-52782727762acaf17c16041f8939f6af.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-3c59b8ace9aed3d6a3385b240a6504e5.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-8aaf8a21abbb861c4ec56b026bcdcd53.js", "/adhan-home-app/staging/_expo/static/js/web/protection-5c0f5056951a9a29730662b297ef1daa.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-7e8492f2090b90246f30ea5d9d3a11bb.js", "/adhan-home-app/staging/_expo/static/js/web/qada-cdc662ea7c66230dfc837c8a4828d077.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-14a0a73590605e8d922a5d8fdd0b0017.js", "/adhan-home-app/staging/_expo/static/js/web/questions-db45e98301ef454a83fb9366a242ab14.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-b9272a01e7e0120531be0deb24683e36.js", "/adhan-home-app/staging/_expo/static/js/web/quran-a9ec63211cc17978e5ccaa28b57a9812.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-0b47dd57148961d852e8dc33327cb61c.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-b39aa11a539c087b493cca60a1c0776f.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-323311ea7ece57c91911380f14baeaf5.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-def7d3fb64aae59d3600089eb97834d3.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-2ef36567cb2cc59528a03789dd4e7257.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-b3168997ac7452ae1f7d8a64c8d2cbe6.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-78ecda24ced4eea62d85b2f6e72eb2df.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-424c151a33d1d20be82eb767834fbea4.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-86825b375883804d2000c0e28bf2912a.js", "/adhan-home-app/staging/_expo/static/js/web/record-983f5a9ae0395198ae157db3d7d73f5e.js", "/adhan-home-app/staging/_expo/static/js/web/relief-d00e1580d6c0e081f16b137815ec294c.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-e3f8334febeee07d9df9b36a3344494d.js", "/adhan-home-app/staging/_expo/static/js/web/review-6cb62dcbf960425899b1b8f668131274.js", "/adhan-home-app/staging/_expo/static/js/web/review-f0f3079fe52a13a6d4c1a8572ca5140e.js", "/adhan-home-app/staging/_expo/static/js/web/salah-86cc14c5737b4bf32be9c10c100be765.js", "/adhan-home-app/staging/_expo/static/js/web/saved-4030a62e2f726217671a4004f84e5870.js", "/adhan-home-app/staging/_expo/static/js/web/schedule-79db18dc1eaa93027d791392a70d1cab.js", "/adhan-home-app/staging/_expo/static/js/web/search-dcd77e815d589650b724c59dff3d4714.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-52d47e4dae9949f60745a3a36d2cfe09.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-d34c7fcdc4dbe5099d2deb60d3f49e6f.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-1bdb729ec16f7905dd086b9463a835ce.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-85758f953f6a42be5920be4c57302ab9.js", "/adhan-home-app/staging/_expo/static/js/web/settings-aee22b7599637e4f8f0cc0507d4f648c.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-e0959329b60ab8a85606440e526c714f.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-163115374919e02e80e6ca94f963e1e7.js", "/adhan-home-app/staging/_expo/static/js/web/signs-5ea1fb04d707cd438e2fda5f9369fafa.js", "/adhan-home-app/staging/_expo/static/js/web/sira-253a702181f731c39242a1e63e4ce846.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-f563bc407d8fdf4c4e2a8763633db764.js", "/adhan-home-app/staging/_expo/static/js/web/sources-c8ff557bf6dbfc8bb60b5b7bdb673221.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-30932f505716c67856e3f67b0462c530.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-463fc1ae5e4b4304e41b1885e2f1e698.js", "/adhan-home-app/staging/_expo/static/js/web/spell-6f0ec90fc864da6d348fb886f0811ead.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-cc55458b22d9629643d3e626620fa5cf.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-2843c6c0ff2ac6bde342cfa1577b7b2c.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-11485193e91bedf46fcfaae945ea0c29.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-49f8615c0e0a3b20b20073a98801002b.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-06401787a7062bdf433221d9ca3eebe9.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-7f304f71ff7b1320c8da0d42efc24519.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-fa4e1405396ce682ff2ddadb2953c40a.js", "/adhan-home-app/staging/_expo/static/js/web/ten-9c24b49c2a1c9d0e9d8026a5af1fb428.js", "/adhan-home-app/staging/_expo/static/js/web/terms-684b544d3bb30191aafddc946b0f219e.js", "/adhan-home-app/staging/_expo/static/js/web/today-db00f82d1c6ffabb2185d05859b65790.js", "/adhan-home-app/staging/_expo/static/js/web/tour-33d0858c615c18a61e2adecae64eec88.js", "/adhan-home-app/staging/_expo/static/js/web/travel-a64902a8b01d9a2388930154f516eb67.js", "/adhan-home-app/staging/_expo/static/js/web/trip-0929c80a7bd3cc0258a08aef479b8dd2.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-37b73e107f56e130676d9ba998fe9432.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-6e6c3323c549d41cd1edad3229749a33.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-42a471e818645a6a450e4754bd5e801a.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-call-3406a66a398913e77380275f47aaa789.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-f47f5765bd686bc71a851293f4e8614a.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-c10f78476b26a16d1346aaa1a32bbfa8.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-2c5efc1848671d0b71f5c95f8c868da8.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-3ce194c044ab02de30062557fcbeb2d1.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-4fba003546f44ae310618746c697188b.js", "/adhan-home-app/staging/_expo/static/js/web/variety-49d94d8b3de5534dbc69d86cff4c59a4.js", "/adhan-home-app/staging/_expo/static/js/web/visa-bab4ca1f33ea91b881f7b76273d05e59.js", "/adhan-home-app/staging/_expo/static/js/web/voice-53b66e774159b2d863ea0c11397e1b41.js", "/adhan-home-app/staging/_expo/static/js/web/voices-efb69d61c2150714f18894acdc8b86dd.js", "/adhan-home-app/staging/_expo/static/js/web/wake-81140518da2910962579f5a0f6b1ee40.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-6f046f2e23581bfce665ddf3fdcd97c4.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-14cab2a09d527ed149e5f7aa6205a26f.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-dee53da51de1a191f762b5f3217b2369.js", "/adhan-home-app/staging/_expo/static/js/web/what-works-bf3e43bc36a345197b8f022e1c9fae61.js", "/adhan-home-app/staging/_expo/static/js/web/widgets-0eb9b4f6a25ab93a40cc016a99006f91.js", "/adhan-home-app/staging/_expo/static/js/web/women-64b2afdc14e95877c5cfdb2a76511f40.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-7571aecd96013fc0675fa9441e46fd91.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-ac32a06e198036b11b5a2a0a1b49a952.js"];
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
