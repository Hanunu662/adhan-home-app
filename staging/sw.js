// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v178-v178-rc11';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-9f55d0e141aeea1155da9c2119bb8478.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-4686884173738f0a68df3b2b756bd3ef.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-b001a9503c73acf5d52cc17942ca9bc6.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-bf9cc083689cd1b7019f2b7f7e8524a4.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-54b18ca686264c970e012c451402ed0a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-1c517127008caec4ae862dced320c743.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-497ad22ed5b4dcf7c66ff3a1fc17f9e9.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-5785f6471d841a1a9378b74425c043a6.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-57c7fdeac41c38b6fa016b16c8d59587.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-59aab0d77929db866eeacbdc773d2b7c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-621ef586874e8f6f248c1037dc950eb9.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-8355fa13a930f6874384ebb15c90ca01.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-85e34f28981a677208b6f420f5ba05b0.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-89731ebd5a4270aba44c5dfca806aafe.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-cc243da0b3ebb73129e32cccf4afdb3c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-f7df0ae0793102adc5631fc3d5eca2fe.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-613e433acbdaacd527c640883b3ce267.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-b881a98dc92d50bab2eedf18280b632d.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-b732db98aebe700de33d613d4a4c430e.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-d202c3b148b8d39a391040171b9c013f.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-e9aca97dedb4f37466638b3e036da9a7.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-b157c82c4dee58487d4b18b17eec0e95.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-f0b11ce4fa68264a44b0a21d18ead166.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-12d4e0b5cca440613e324ee9c3de401f.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-7965619e22f27ee8fcdc8dd1ce6d9740.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-7f929534ec03d702b9db4e62eb7df4aa.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-be5376146f953b343ad1ec12127d8e40.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-d2d6de5fe441a7dc269081e62b8b6bc5.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-f04d0e69b8bca128b599102af1e37cfb.js", "/adhan-home-app/staging/_expo/static/js/web/__common-7d01b3d9d7f4b31fa22d47d021166d6c.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-50c59eb24f4cff89a034db72f7a5ee02.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-cd4c0b3c9fbb404d76eb34475af10953.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-ab8f7b229c4e2236c007719a6cdbeb19.js", "/adhan-home-app/staging/_expo/static/js/web/account-ed72e029c7ee770a8a38705bb8d15b09.js", "/adhan-home-app/staging/_expo/static/js/web/adab-6cb027412893f61493e7d87ad84a460c.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-186ed40a540dfca9edaa55acd5ce875d.js", "/adhan-home-app/staging/_expo/static/js/web/admin-b4d1b377e0f7d4804ae1add48f5462da.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-8da8775c019c037823d4a906429869da.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-2e4d37c66a313b775c750054b3913cf9.js", "/adhan-home-app/staging/_expo/static/js/web/ask-9f2244460c0d637cd9d911513e0a419a.js", "/adhan-home-app/staging/_expo/static/js/web/audiobook-3b6c3a6e6a005913e2bc51fd06972602.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-df1c2a89408b965957d66f6840dda944.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-cb225489eef1f0f7ad5b5194d11f388e.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-4f661cc24e2df9127e8cdd41cd03975a.js", "/adhan-home-app/staging/_expo/static/js/web/book-95688be3fa72a0c1ad5d9468337fbcf7.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-eb0cf4fab4f607d5c2be105bc11f01cd.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-38bf46e43f8c1e13a5ba03804ed493b4.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-345cbd2ed7b9857e576316127fee3d52.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-92affbbf3a1220bf5b3ad0e6ecc97dc0.js", "/adhan-home-app/staging/_expo/static/js/web/chat-6d12859c7fb9b6cdf3c0b301e9011ca0.js", "/adhan-home-app/staging/_expo/static/js/web/check-ef8d3fd1684f2d87a8248a8682766498.js", "/adhan-home-app/staging/_expo/static/js/web/claim-e8381feead11b5b4f45049d58c6984a2.js", "/adhan-home-app/staging/_expo/static/js/web/collections-c8360262fcb430f90a5ce6e6b2896cb8.js", "/adhan-home-app/staging/_expo/static/js/web/companions-485a7de13db2fccbfa5cb4823e06a282.js", "/adhan-home-app/staging/_expo/static/js/web/consent-1bf6d4959aac964fe2e0482fe29a8af0.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-3f630bc3b47741cb89a677ce9a26060a.js", "/adhan-home-app/staging/_expo/static/js/web/costs-e81d9dd3cc26ee24085d59c629e57130.js", "/adhan-home-app/staging/_expo/static/js/web/counter-215ee4c3df3ec2a61e86119d1f329ca9.js", "/adhan-home-app/staging/_expo/static/js/web/dates-002f5463a6d51b1cf2a814993cab6d6e.js", "/adhan-home-app/staging/_expo/static/js/web/detective-89bf4a557e7dbcd8dc3f5d767d534d43.js", "/adhan-home-app/staging/_expo/static/js/web/device-tests-d7c289b1b2eee1dbbcb35fdaf56b1bab.js", "/adhan-home-app/staging/_expo/static/js/web/dialect-cf243e8f74ac693b38465da6fe592c50.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-434ed448bc05c9ff4e7a6f6aa7d7980d.js", "/adhan-home-app/staging/_expo/static/js/web/discover-775ccf95681db155d6567c761a1c3f65.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-b775092bc61b603674187099d9267fd2.js", "/adhan-home-app/staging/_expo/static/js/web/duas-cbbd9dfbbea338a9ac0777363b86c3d7.js", "/adhan-home-app/staging/_expo/static/js/web/edit-a386f6413d0348ac81946f4f94ae7245.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-70689c6ebbb1a4dd1058364ca1e0fd68.js", "/adhan-home-app/staging/_expo/static/js/web/entry-493bba7b250a8adf730ebe1c8b42a023.js", "/adhan-home-app/staging/_expo/static/js/web/events-f4aec0c10f815565615191da4435b8ff.js", "/adhan-home-app/staging/_expo/static/js/web/explore-6db9d9e1824f256563fed8aed0495982.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-5ae047d167b9964692525bce24132298.js", "/adhan-home-app/staging/_expo/static/js/web/features-82aa5b4aa3715f76716699fb7de0c031.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-c24ce357d43191e6f6a6258e2161ce31.js", "/adhan-home-app/staging/_expo/static/js/web/flights-002d11f3d8f9dd05bdc8573c3655e0a0.js", "/adhan-home-app/staging/_expo/static/js/web/focus-df981b934549605976b7a93f7600dca6.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-0f4fc637f561f546f37bf0ff5349a188.js", "/adhan-home-app/staging/_expo/static/js/web/food-8c83d1700b2e56d14070553dd9054b06.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-af51578f32c433f43a615c3637f0ca8e.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-afa6edf08ccfc9d1d8204641ee3ee440.js", "/adhan-home-app/staging/_expo/static/js/web/french-f0a118140e5d0bf7380ff743adff3091.js", "/adhan-home-app/staging/_expo/static/js/web/garden-2c90bbff4d5bfa0a8138a1fdb3626858.js", "/adhan-home-app/staging/_expo/static/js/web/german-0b43462454bdad359b90fc05190394fc.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-cd252c654adf9cdf1624773fd26450e0.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-a1328185c3f00c0e3589861c8a7ca924.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-lists-48b8e00e07a55f0df1dd702a23b6ffc4.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-180d6cc2cc15c88142c5245e683e286c.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-d286f364399062d8a114831cf91f71f3.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-e4ba7f4f1de39d887f8f7ff454b1d624.js", "/adhan-home-app/staging/_expo/static/js/web/halal-ddcba20f11113d90c51bd5dfaba8557d.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-6fecc9fbd1637c5d3d505bd0d0e634f4.js", "/adhan-home-app/staging/_expo/static/js/web/heart-cab73adf9ef17c226068a1c68369ed5b.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-a74260ea3bcbe11ad333b0253efcc4c2.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-1e9929656289ea8c9e3ebce9864e3c6e.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-b8a5026da9cc052b1168d97c93682a49.js", "/adhan-home-app/staging/_expo/static/js/web/history-768e9a44df94f231919f6e3145f4a0b0.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-03546df0d8de504877fcf15cd15701a3.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-849df4eb27bee10fc881ee1eacc3c8a1.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-24efbdb2530919c1bd815a51bd33ba9b.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-5fc6758adb4899c010cc5a92082f0161.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-28de790f63f9295ed07278e4f7507545.js", "/adhan-home-app/staging/_expo/static/js/web/index-07027b854ba8993eb9ee80936cfe2b08.js", "/adhan-home-app/staging/_expo/static/js/web/index-0728b8a64d08d5fc388df2db8d60d567.js", "/adhan-home-app/staging/_expo/static/js/web/index-0d440142fb3bae62c4c44779904a869d.js", "/adhan-home-app/staging/_expo/static/js/web/index-19176d8b53fbaaa541e652da3b292381.js", "/adhan-home-app/staging/_expo/static/js/web/index-19dc27c7387a2fdb90e467d1ed78fac6.js", "/adhan-home-app/staging/_expo/static/js/web/index-1b68d4653957af6d99145b923abd7182.js", "/adhan-home-app/staging/_expo/static/js/web/index-21af564e0f34f24d85b44bdcdbac4787.js", "/adhan-home-app/staging/_expo/static/js/web/index-2498f2d9f1bc996f8fbcf238cec467ec.js", "/adhan-home-app/staging/_expo/static/js/web/index-2daa01a638088d51b8a5eec0a0c1ea1e.js", "/adhan-home-app/staging/_expo/static/js/web/index-3743016261cd596b4ebc0cc491c31824.js", "/adhan-home-app/staging/_expo/static/js/web/index-4659e759aa214b3e224dee4ce1d7ab1c.js", "/adhan-home-app/staging/_expo/static/js/web/index-471954ae801620cef306972a86095027.js", "/adhan-home-app/staging/_expo/static/js/web/index-4c05d600683b5a2e7700e0c1f46cffd5.js", "/adhan-home-app/staging/_expo/static/js/web/index-582fbd24727a1f187b8869f094c11e21.js", "/adhan-home-app/staging/_expo/static/js/web/index-5ac6400b4cc105b3054409f0577f7af5.js", "/adhan-home-app/staging/_expo/static/js/web/index-658a40269c05eb083fb5f2fe170eb8d6.js", "/adhan-home-app/staging/_expo/static/js/web/index-8fbef46f09dfbbf1bf97d9b4b196340e.js", "/adhan-home-app/staging/_expo/static/js/web/index-9ac10f93f0c369e236af09e5e824ea79.js", "/adhan-home-app/staging/_expo/static/js/web/index-ca546974cfa3bef38a54e60293561be5.js", "/adhan-home-app/staging/_expo/static/js/web/index-cae8641502d076e29d5048b178c64e9f.js", "/adhan-home-app/staging/_expo/static/js/web/index-e83ef25d490c6b4485978486d256c562.js", "/adhan-home-app/staging/_expo/static/js/web/index-e92aeec972fd00db80ecf2d1b7edc7dd.js", "/adhan-home-app/staging/_expo/static/js/web/index-fcb22150bf564acf60b8dfa65eb69fb7.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-b75b216f963d18e205b363638979c4af.js", "/adhan-home-app/staging/_expo/static/js/web/ink-1321125242c80d932898970910e39a9d.js", "/adhan-home-app/staging/_expo/static/js/web/install-7f325fd968f627e476ace0eebcc66ee6.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-707db93862f3d76aec7f2082c75123ea.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-5b1066af3ae63872375f1d4f97be667f.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-05332afc0fc274b5fbe6077cd0cef4a6.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-7fbdf83a23c236b0792a162e94d77646.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-8094fd9fd25127cd542da8041f660af4.js", "/adhan-home-app/staging/_expo/static/js/web/journey-f053a771279cf7797887c7c41b980757.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-951b811c1143b041fb5820bc64293458.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-3254eb7db09df54f5d5517848ff0743b.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-7f9b6cd70d0374bd387b83c747f56053.js", "/adhan-home-app/staging/_expo/static/js/web/kids-3a625639f1eaf0feee815cea4382fd3b.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-f1bc7cdbd04f2c2d899f82e951bab749.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-a517dbd92be4386dc7209a42e0de17c2.js", "/adhan-home-app/staging/_expo/static/js/web/korean-44f430fe9842834499d09ee1f29f77f8.js", "/adhan-home-app/staging/_expo/static/js/web/learn-80f04fbeaf6e829e985b18d91a2dbaf6.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-03ed5835c38970094ef427d4443a6880.js", "/adhan-home-app/staging/_expo/static/js/web/library-6ed2219cf7c1ea776c9243ab7e5d2f3b.js", "/adhan-home-app/staging/_expo/static/js/web/listen-d81e53c626738602c8f07c5ac555b9b5.js", "/adhan-home-app/staging/_expo/static/js/web/live-78c6383dc698e230e40c8b38f159ffa1.js", "/adhan-home-app/staging/_expo/static/js/web/location-559f4440ce20c80b5d447d661b17f754.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-8377df9664e247f06b861f9bfcb9b566.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-52fbd6c719eaecb73ad69efd8a1f69c1.js", "/adhan-home-app/staging/_expo/static/js/web/me-654b4094487273e4ee679f47a9d8fe14.js", "/adhan-home-app/staging/_expo/static/js/web/method-bf38a6549ccd49d7b25048b1a3a5de37.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-f67f0d6ace3336696e9fedf041abec90.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-ccc3fd1e31703d1d921d7c3eac709a91.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-b625f9743acc1ef935d8154066a61b89.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-08e79d38862f168aaf043047a01ac29e.js", "/adhan-home-app/staging/_expo/static/js/web/names-56d04140680cc28f70effae81d4eeb11.js", "/adhan-home-app/staging/_expo/static/js/web/names-fe1350de840340118eebfa6835ba4d4b.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-9828175239e0cb0f46e93ec10a43dfd9.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-061bf38e1c6496b94c561d1502921b3c.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-3715b6807b484264931c84137feb70bf.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-7f9fb489ebca06f2ec944c13ff931e3e.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-47ef187a31e508da6f2a62404dd05908.js", "/adhan-home-app/staging/_expo/static/js/web/packing-27bb8f62d8ae9445438e5785e9e3680d.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-55305b9e618992e417a3f89ed0709414.js", "/adhan-home-app/staging/_expo/static/js/web/persian-dde1bbfc373509d6fae23264c432e6a7.js", "/adhan-home-app/staging/_expo/static/js/web/placement-694f97185bd54a5150c8ae7e62a5dcde.js", "/adhan-home-app/staging/_expo/static/js/web/placement-f23819884584462fd7b2c927125f5b18.js", "/adhan-home-app/staging/_expo/static/js/web/places-9677198549b39d7ceb82dcb7362d0197.js", "/adhan-home-app/staging/_expo/static/js/web/plan-244d52808c33c3360cd5b4c867e7774d.js", "/adhan-home-app/staging/_expo/static/js/web/plan-ec0a3eb9b08ad3badb9aa6da7782e448.js", "/adhan-home-app/staging/_expo/static/js/web/plans-3915711ff766fd4dc08a38892f81ed3a.js", "/adhan-home-app/staging/_expo/static/js/web/player-7265a46829137bb9c439e88b7296a8eb.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-e87c41f3c3fc36f5f29b96ecbf48b59c.js", "/adhan-home-app/staging/_expo/static/js/web/practice-17268cf9c2e594b745cec4fabda59244.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-cf128059cc3be49eb154e9b85253f1e8.js", "/adhan-home-app/staging/_expo/static/js/web/premium-190f83396fcd1fb254870c6f6cc48636.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-3752dbb95f105ef303b2f24f11d0af6b.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-4152dfd793ec2db546ab2186701e8b98.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-90831af7d0fd43edc9d1e2bbffac3491.js", "/adhan-home-app/staging/_expo/static/js/web/protection-dd7043e04307a4f0d0c5289e7e487f17.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-9b6c2536a42822db8828b7716caa29d1.js", "/adhan-home-app/staging/_expo/static/js/web/qada-bb5d8b4ef47307b0ba9c1bb1978bfe1a.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-99d0c0ec99b9fea705217a9f0b8d8fe5.js", "/adhan-home-app/staging/_expo/static/js/web/questions-b9c0234c016084ffeff6dfa6f1820511.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-71eacb1184ccbaaf20d72d3bbc68d245.js", "/adhan-home-app/staging/_expo/static/js/web/quran-75b69dcb668ef81e06d0e955ac5cec2b.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-a84efb72d50ad97cfa609e5c56306dd0.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-7685e5499be24bb33e266943d12a2e56.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-dbeefbc9a589ff327e6265363863a1b2.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-4e28a3ae12e20c934690389a09d70f4e.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-25aaa906dd2536364416d255e1e6317e.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-fcd180d04cc5ae0d2b332297f6d147c0.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-89fbebd55dc251dd703cd167fab3018e.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-0a0b4ae44e782fb58c15b2c4e3c52371.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-3f261ae4fb269ffa5d62bfb4f1b0d70d.js", "/adhan-home-app/staging/_expo/static/js/web/record-17989f214c27383bd0debd717850cf4d.js", "/adhan-home-app/staging/_expo/static/js/web/relief-850b8b996a348bea7f4b9b0575e4f50b.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-229579790cd10d3290f057836ffe17ec.js", "/adhan-home-app/staging/_expo/static/js/web/review-2f65f348c1e808ac9139fbc8b17bfc8a.js", "/adhan-home-app/staging/_expo/static/js/web/review-c7dc4f7d7edd4e90e8635aac1a45fc73.js", "/adhan-home-app/staging/_expo/static/js/web/salah-b4eaba0f1f23d945e8224b370dd02e4c.js", "/adhan-home-app/staging/_expo/static/js/web/saved-4b3b9dc81ba95dc1a6c0c05a8e417b76.js", "/adhan-home-app/staging/_expo/static/js/web/schedule-33a1ebc107a9825acce50c695446eed7.js", "/adhan-home-app/staging/_expo/static/js/web/search-8e307669bd29bc11402dc02a848bd8a6.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-eb5f203da64319aef816e857e802d619.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-0cdd22dcfabaf1676411185fa707ddd1.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-2e44d64f417d07a2fd81d3515006e16f.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-151d83f301d2bcee2b36af8593170131.js", "/adhan-home-app/staging/_expo/static/js/web/settings-71e6aa09d258eba0c26c32f4a0d71269.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-223c1d0b8c8a2329a4f1e2af19cec67f.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-01f321480c1fac87ab82c532f7c7dd00.js", "/adhan-home-app/staging/_expo/static/js/web/signs-9e871a50d08f42c6e2cdcf86ab352c8a.js", "/adhan-home-app/staging/_expo/static/js/web/sira-f47cc167243686f1f9bd223c32d3ae6b.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-8700cd38a8f13e5e6656a2c3337ccba1.js", "/adhan-home-app/staging/_expo/static/js/web/sources-2297720b6071a3f71b58f3a8e91c2fc1.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-de3150bf1ee3e7a90af7b81af89f1694.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-3467b99667a53b257ea9ca2031ed16d6.js", "/adhan-home-app/staging/_expo/static/js/web/spell-9da189666e0fd9c5372bb13939f47763.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-299c10ab617bd8686bb1d88234e86010.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-7afbf80058e0e777abd3404c7c62002a.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-fbe05ad9aa9ebabca4305e12291a6c2b.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-f4bf318f616236cfbd09ef7a4a3817af.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-aae0397093ad994e332e05b406b24a9e.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-d00c167a5716c4c00d027d4eabbef7b5.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-b8dfc31909980483af100306540a05be.js", "/adhan-home-app/staging/_expo/static/js/web/ten-f66cea571872f93ae4bb27cd4d9f9b29.js", "/adhan-home-app/staging/_expo/static/js/web/terms-ac8aa99dd619cc849ae1c6f382800410.js", "/adhan-home-app/staging/_expo/static/js/web/today-0106f466430e4f619054d60d919a909f.js", "/adhan-home-app/staging/_expo/static/js/web/tour-3e53edf48384f2a3da21097116c1690c.js", "/adhan-home-app/staging/_expo/static/js/web/travel-1c518ea7f07b7f0b47e0a25fe8862b5f.js", "/adhan-home-app/staging/_expo/static/js/web/trip-5383a4b715c85ebd6461f95cd620bf62.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-444406b512123155f14a933a99ae0342.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-0cb9853cc25cafc1ebf3c37ffa5603d9.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-c518fdb596a97c6db5924cf9c3e0760c.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-call-aadb3e5f597efa95ecbaa1a061d07f7b.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-368968dc7861f96b34925eead55b7f1d.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-8c0e81cad07ca6a0e2e0e0ae504f4e2c.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-755ea5ba81b73ae29f5b6f92db22dac3.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-8ddffac4467e6b6a961f87e9c4ad56ab.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-38a51ed35afd216a0ecb72ec222c9499.js", "/adhan-home-app/staging/_expo/static/js/web/variety-30c5ff24c57c2d64add230b1e0701590.js", "/adhan-home-app/staging/_expo/static/js/web/visa-5adaf75a38eeeee59be0fbfee565c936.js", "/adhan-home-app/staging/_expo/static/js/web/voice-bf0695b4ac70d46da0584419c0b65239.js", "/adhan-home-app/staging/_expo/static/js/web/voices-c47e1bfba69f60d480b9ee2a66a35660.js", "/adhan-home-app/staging/_expo/static/js/web/wake-154d0ff973f8dd79b80d9cc73b8abe5d.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-4c458163457e377aa144e59772a1a1e1.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-59d870fe213cff998542cc60827dd5a4.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-f3f357d537917d1a5ff44f972cd82462.js", "/adhan-home-app/staging/_expo/static/js/web/what-works-e581e8e60e4f8859bf6170c40a489eb7.js", "/adhan-home-app/staging/_expo/static/js/web/women-855e0d97da4351ec490970bca2d3b50a.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-4da4953e3c8e29ffd4cec9509df0cec6.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-b5829c815dec1c520a59934c4c9471b3.js"];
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
