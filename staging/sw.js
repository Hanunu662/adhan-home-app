// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v179-v179-rc1';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-7d28cbc593cc141a14c6361764ab1aa7.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-e1e4c2f2f18e5c8a2eb93caac2c99672.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-31a20e8cfba101413b692d8854995c22.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-55b0db2243ec042b1728f1a76edf4b80.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-dddd5ef726203dd6666acf985d2d1657.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-0206ece0bf1e0fe86a1e3c401b31e733.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2105e7e2d832ceb4ef5cf20af6454a2c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2a00a031bf4c91fbbb8be58ef1af543e.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-4261ac433ec2908fcaeadc531708ba85.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-684098e43fd4f1e8eac7c1994da05bab.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-78122f87b4b522c451ae679af24f7deb.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-86a03e8909456f46b01e7568c27d02f5.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-8e493f401af9d04f5786aac7608e2e44.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-abdaf44a0761ac9d3f46eed667b00458.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ea8fbc8fb0f706d5dd23815e0d0cccac.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-f2ad346c68dd047d99d15ff598267e8d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-f646027e91664ba63d8d0c6cb686515b.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-d5501fcd6aa2cb20abb6cee63467e7e0.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-640d06d21d53a28f18a748c582abb631.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-1142ccbbdab8540579ca0a0b6f9b033b.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-f145517f6056f12836883fb27d1eac5a.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-6474d5a075f0b57f9b485521df23de39.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-2b43330e83a81786f466d7b69291d897.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-9a81f7575190a203e9847991141ff23c.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-06cfae93d0614452b14163db322bcc01.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-27344878e67b6e043f189b9cf52fced8.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-74312b8fd3edf89e41733a8ab0c07b20.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-87bbdcc807825ffa472fed0ed1ad6e10.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-b5f0a88e758245dcec033427f1301470.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-d2d510b66d44ffca1b8983b9f59bf82a.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-d4371f40da66b6d270b621aab8847094.js", "/adhan-home-app/staging/_expo/static/js/web/__common-64981561ecadf2eb454a1b9df386b837.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-09b2c3065f86ac7df99361a55f4008f5.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-1824de2f9650ead5a5787abcb091f616.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-a38e16d406da9169bbdda6b7a678da02.js", "/adhan-home-app/staging/_expo/static/js/web/account-065ef17edf43eeb2a2fe0210499fefd2.js", "/adhan-home-app/staging/_expo/static/js/web/adab-cd95d1b0db747a8b3ca7747f8364c1fd.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-af8cca96644c58b9ee0e8bd60a0e69e4.js", "/adhan-home-app/staging/_expo/static/js/web/admin-4ed051c0d44fad24ca459dc62c3c56d6.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-160c8ce439569bc7f459aeae8a38c97b.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-87e599f071d56f546885b89b679654d9.js", "/adhan-home-app/staging/_expo/static/js/web/ask-9c5c9b2051ffb48fe0dca306aa1c3f26.js", "/adhan-home-app/staging/_expo/static/js/web/audiobook-c06e0ae577683e59d3833fdaf25482a1.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-a6db980e0ea97111e26d19d999c9bce8.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-72148c09635ba275c65339a01e28297a.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-8f8fb94bd933f3cfcd69956d75772728.js", "/adhan-home-app/staging/_expo/static/js/web/book-30c8626aae62aac35b1c0fca8922e51b.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-c9d69f68f707c700377ee9af5657a658.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-15ddba22c176c2712b44eed2960a4f32.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-848db754fa1aa048a992783069d5767f.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-99024a0b036acf9af7914079f4db18cd.js", "/adhan-home-app/staging/_expo/static/js/web/cards-655c3cda6a8bc3abde2439cecf5adb28.js", "/adhan-home-app/staging/_expo/static/js/web/chat-c49d217ad0769b5bd84f4d060aa1e35e.js", "/adhan-home-app/staging/_expo/static/js/web/check-0316ccbb4878adabebb8507677c49657.js", "/adhan-home-app/staging/_expo/static/js/web/claim-c8938859a1ddc19fa5f66898e2bbb46c.js", "/adhan-home-app/staging/_expo/static/js/web/collections-7a4fc9c6d7d8660e2d3ee7f807e146fc.js", "/adhan-home-app/staging/_expo/static/js/web/companions-fda68ce9fb610e4a40b3564a287b9b85.js", "/adhan-home-app/staging/_expo/static/js/web/consent-1ef35dd22513994e2294050d1a970cc0.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-d8345aeeb93c123e525e5cf6a141a39f.js", "/adhan-home-app/staging/_expo/static/js/web/costs-1cb595c78508a42952f1e5c23ae4495c.js", "/adhan-home-app/staging/_expo/static/js/web/counter-409a48844da7bc38775606594683f8e4.js", "/adhan-home-app/staging/_expo/static/js/web/dates-4d8a668f78e8c0d00c91602e25f86c9e.js", "/adhan-home-app/staging/_expo/static/js/web/detective-0865311e391305a4f40f72ba2cff0abe.js", "/adhan-home-app/staging/_expo/static/js/web/device-tests-53e42f11d3e6c01ac46ee04db5e57fb9.js", "/adhan-home-app/staging/_expo/static/js/web/dialect-9fb31cb7683b642590b54a2f234c3f16.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-6378427be9de280ea87e163047a76ed4.js", "/adhan-home-app/staging/_expo/static/js/web/discover-20c3f197984a239a3386312a25e2931e.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-ae8a315c2e698b26e6fee7d143962c36.js", "/adhan-home-app/staging/_expo/static/js/web/duas-27aa6800e0a7024ac0d62bcaa773631b.js", "/adhan-home-app/staging/_expo/static/js/web/edit-927dc154f635c49704b10663191f0926.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-9e09870645121966c4e70cf40c93c233.js", "/adhan-home-app/staging/_expo/static/js/web/entry-a60bd5c388adadf298f9f7ecd6d68d51.js", "/adhan-home-app/staging/_expo/static/js/web/events-c96dd0156acaceaa27dc550e3956606a.js", "/adhan-home-app/staging/_expo/static/js/web/explore-63bf281c5d9c1f11d28923552f32cdb3.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-56031ec189dc88869e35ba8a8a066ede.js", "/adhan-home-app/staging/_expo/static/js/web/features-b9781cf5b5675af2773225a1e3606349.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-16879e66fac89d9dd0999971f8c4903d.js", "/adhan-home-app/staging/_expo/static/js/web/flights-f881f5c4fb3f24b94ae11683b415f891.js", "/adhan-home-app/staging/_expo/static/js/web/focus-a855412bda6ea3e22abc1af3ec6e06b8.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-80dcbb3699fdb830603c468c9215e326.js", "/adhan-home-app/staging/_expo/static/js/web/food-8e890ef72f783a41da5f2a7d72f59aca.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-67983dae5788dc21e6852933878eb78f.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-f804f2d7964829d21bb2c744cf214071.js", "/adhan-home-app/staging/_expo/static/js/web/french-e2b51b31f5f53b7acd8c7da4914e6279.js", "/adhan-home-app/staging/_expo/static/js/web/garden-c8c83e222a5683ac0f321ffce0139a1f.js", "/adhan-home-app/staging/_expo/static/js/web/german-1b4cf0db308fb3463183b103ec76cfb6.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-721629639c1a6d36860edef3f3019e86.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-39163c539ed729783bae4c1ea4a2c3e2.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-lists-62f8c8a92562143af531d1457caaaa56.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-ad839b839843dc11f8bbf4834c2b3b24.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-7d8773fbfec3cfdfd7d59b8ab82f6453.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-c2c1094f62f28d96192629a4c8a214f8.js", "/adhan-home-app/staging/_expo/static/js/web/halal-756754d088c27fba6143a08395929643.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-7061658d69fc6ed4bc011e0739ecda75.js", "/adhan-home-app/staging/_expo/static/js/web/heart-a36021a4334de8bb06385b30a399ae69.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-170b8f72538e27921563526e51a50d89.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-cf7b48683277712ceb15859c691df2ef.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-b5e1c6deb0d4fa03c4566a455dae7195.js", "/adhan-home-app/staging/_expo/static/js/web/history-50e54dbcc2108ad27ec1ab2c0d7fdb37.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-de5bdd089c203e170018ddccc09900e7.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-29cec6562f57b93c9bdc1c16016fd713.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-1877702d4f0fdda37a9de96063434113.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-483feef7e100a99becf40bde3a25da7c.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-590ad4d8fad640d36d86838ff20fc850.js", "/adhan-home-app/staging/_expo/static/js/web/index-26a52e86584d6d05e81bd4fa461f32e1.js", "/adhan-home-app/staging/_expo/static/js/web/index-2a631b230ccd6ca18df88be69016f3cd.js", "/adhan-home-app/staging/_expo/static/js/web/index-3da91510814222215eb5bab8321c66e7.js", "/adhan-home-app/staging/_expo/static/js/web/index-4929e3862d97b086e6a2ffab04a31f21.js", "/adhan-home-app/staging/_expo/static/js/web/index-4aba347cd9c8ea8339e0f4366ca5d221.js", "/adhan-home-app/staging/_expo/static/js/web/index-55906b4fcf0dd249a53a6939d66cb66d.js", "/adhan-home-app/staging/_expo/static/js/web/index-570fda00d354a835efed1e56785b4ba8.js", "/adhan-home-app/staging/_expo/static/js/web/index-598bfb27ddbe5125be5989eea780f8d9.js", "/adhan-home-app/staging/_expo/static/js/web/index-5c11e8704c282cb1112ee636e255d9bd.js", "/adhan-home-app/staging/_expo/static/js/web/index-6342e716ca5ad0a944488c3f85d0840a.js", "/adhan-home-app/staging/_expo/static/js/web/index-72c14c4fdfea62c507d125ef3d4016ab.js", "/adhan-home-app/staging/_expo/static/js/web/index-857912523bed387a7db6fd8ded13e51e.js", "/adhan-home-app/staging/_expo/static/js/web/index-8d3862d4fc39bebcd066937832a986a5.js", "/adhan-home-app/staging/_expo/static/js/web/index-91b5e7630e43ebb315271644ac8da3e1.js", "/adhan-home-app/staging/_expo/static/js/web/index-94320df276aa1662f496b06af7801d51.js", "/adhan-home-app/staging/_expo/static/js/web/index-9436b99a4d854fcaf5bf5d32c80f81eb.js", "/adhan-home-app/staging/_expo/static/js/web/index-988653b7bcc3331088348a43c29ac9f8.js", "/adhan-home-app/staging/_expo/static/js/web/index-988ccc3bf0ff64679b08ae201ea5c75f.js", "/adhan-home-app/staging/_expo/static/js/web/index-9a6ec3dec2aba7c3ab0027d840b69da7.js", "/adhan-home-app/staging/_expo/static/js/web/index-a9413e2444da4896d220574aef0edd9d.js", "/adhan-home-app/staging/_expo/static/js/web/index-bc9ee2298bbc703a9818f9ebda457688.js", "/adhan-home-app/staging/_expo/static/js/web/index-d05dbd9d01fa7aa22c3bce37061302a4.js", "/adhan-home-app/staging/_expo/static/js/web/index-e21e87fdcab62cb541321f0fc7e90db1.js", "/adhan-home-app/staging/_expo/static/js/web/index-f9abfd2dd8025ab6bf64dbd88f4a36e9.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-e954c3d753cf267c389b772a231262a0.js", "/adhan-home-app/staging/_expo/static/js/web/ink-029b01990b47bb956ca7310fa0c05a2a.js", "/adhan-home-app/staging/_expo/static/js/web/install-c3924ea1be860695684dcc24c7c03503.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-c41f37685f636937755fe93f4e88142b.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-52de74f075d6b5fa0d949291b307cdd8.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-7f6e7855a6695cf3da81bbfe1327b1a6.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-ae0b21c210fe0b4904d23302ac2d077b.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-4e65fea18e0015753464865997e74d1b.js", "/adhan-home-app/staging/_expo/static/js/web/journey-d03670b0ece3dd4c5d64f95983c52eee.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-9212ebbd88a47bbf9e60466edd77e866.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-1d203040e0259a8bb1b26cb247fc2d49.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-cba3ea8e0882dad30b6e5b62572a2996.js", "/adhan-home-app/staging/_expo/static/js/web/kids-50c686fe9c64f65943f025b26afb51f9.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-190612bade42503d0fb224dd5f8ab3bf.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-9846d60a25b5f44334ab3a0160ec6ffa.js", "/adhan-home-app/staging/_expo/static/js/web/korean-73609a1fdfbea5c47f745d1c138510eb.js", "/adhan-home-app/staging/_expo/static/js/web/learn-41edf5e0edaad6735c50f7b86034d845.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-b2537ad97097ea5db1bf5087761c5d77.js", "/adhan-home-app/staging/_expo/static/js/web/library-5e1f80f671d67fe782f9914849d58a70.js", "/adhan-home-app/staging/_expo/static/js/web/listen-2cf275c048500cd6c7313ab58a9edca5.js", "/adhan-home-app/staging/_expo/static/js/web/live-0228c1e96d354dfe3b8654a7d7504a80.js", "/adhan-home-app/staging/_expo/static/js/web/location-1400d51f2419eb0b3a808488743f60fc.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-3972a19ad8662c729306040338bf43e4.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-e01918f974824d267f476bc2b126cf28.js", "/adhan-home-app/staging/_expo/static/js/web/me-73ae854444f5c270cc8cb94d5222118a.js", "/adhan-home-app/staging/_expo/static/js/web/method-20657d95732d45188752c809dbd9439e.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-e6c3799f22238321b892e9cbe13b79e4.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-da32e501ae0343b5e31e838a2a242c50.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-71d042d495d4888474fcd50e4031c2f2.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-5780088422e3878f3ef721e56ebf20be.js", "/adhan-home-app/staging/_expo/static/js/web/names-a532dd7a1ac0e14796b623bd1d77ec42.js", "/adhan-home-app/staging/_expo/static/js/web/names-f5308a28b02a1cc6d2b88426577e3b84.js", "/adhan-home-app/staging/_expo/static/js/web/names-watch-16299c77e5af7a0fd198ed5ff35d7662.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-bb5b0b406ac814aa4eb8481a2516fc75.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-6d47967dc6f49d12be14a291046aed7c.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-c6a671719f8d83c4fdc89a055b455cf3.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-5e3b160667087ccb0bf6be826ab2e088.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-048593f4050e6be32a3e9a13fe18b202.js", "/adhan-home-app/staging/_expo/static/js/web/packing-b915760d356106b91830564720508fd1.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-e7eb83fa07f37909ab9b4bd60aafb4a9.js", "/adhan-home-app/staging/_expo/static/js/web/persian-44cc81e4e0656ac04f3441408a1a7c99.js", "/adhan-home-app/staging/_expo/static/js/web/placement-0e662bff6c52754ec4e6d8b9a6954a64.js", "/adhan-home-app/staging/_expo/static/js/web/placement-600e893a07be73b1e44cce6def6e7807.js", "/adhan-home-app/staging/_expo/static/js/web/places-0b3dd9f3fe80024538dc9135fec82d0f.js", "/adhan-home-app/staging/_expo/static/js/web/plan-2db97e7d110613bcd44e86a2f7f3e023.js", "/adhan-home-app/staging/_expo/static/js/web/plan-6b9cdebdf5850bf8f83a82ef22f51574.js", "/adhan-home-app/staging/_expo/static/js/web/plans-633b1ee7ccab30addfa438cecb2625e9.js", "/adhan-home-app/staging/_expo/static/js/web/player-a620bbcbd2e5c87368579cba840586fa.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-a1be46999cb4fb1065099f5b1894df28.js", "/adhan-home-app/staging/_expo/static/js/web/practice-47ed75174037e7da2219559778ff7c85.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-4f2376213d8b1a0336b1279c747bf304.js", "/adhan-home-app/staging/_expo/static/js/web/premium-789287e79c1b87cc725bed1c57fce0c9.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-c84bdce3180ad54a1ffc2fbf7a6ee682.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-cb08665bc6594c3abeffa0bb70d5aa87.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-f87c6a1c92e7aabc946d23e5742ab276.js", "/adhan-home-app/staging/_expo/static/js/web/protection-7823b04276a079a4197d606fee993e54.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-141cbd099e1272d994d74b664a3deb90.js", "/adhan-home-app/staging/_expo/static/js/web/qada-4cc18d46e24fd5250bba14e99ff57683.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-1e3f161a99dfa6c9034ef5b5b6165887.js", "/adhan-home-app/staging/_expo/static/js/web/questions-44b9b07a50c45ee8ad6b7957153a22b7.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-7ca159177c459d803b4a76ff9ace97d2.js", "/adhan-home-app/staging/_expo/static/js/web/quran-d903bcd1bdb872d5c2ebb3800ac4d349.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-74b7b116bef1a3f18e2703cc213c6816.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-0913c864d6eb00e61d914790ac737a50.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-f7eb2fe572657bc267353cd9cc12c104.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-71151d8f34058c32d3789dfd29f5226a.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-2bd820a1a04fa4a8843590798fd95a5d.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-ba29e741ff559852b1806c52df9569a0.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-b32ccb361e9d9893d609d32c2b5b16b1.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-0697c1d0ab9d0bca8307bbb6968b2cfb.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-ae9f51775a9b3c89fd05e43ad2e4381c.js", "/adhan-home-app/staging/_expo/static/js/web/record-55408b85f4f37c5ff6dd53548d7a5d7f.js", "/adhan-home-app/staging/_expo/static/js/web/relief-b24f073f443b0f882aba23ba8be73ad3.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-70cc1f24bfb4058c3c81a6c59ebb1d56.js", "/adhan-home-app/staging/_expo/static/js/web/review-8f0f24e395b02dff5cc237a675ab16a3.js", "/adhan-home-app/staging/_expo/static/js/web/review-a47327ca5829c9017c37fb8947c4629a.js", "/adhan-home-app/staging/_expo/static/js/web/salah-6aa646d61f8bbd5f800c049e5a952155.js", "/adhan-home-app/staging/_expo/static/js/web/saved-5e7e60fcb9e11fcab49336f79dc6880a.js", "/adhan-home-app/staging/_expo/static/js/web/schedule-8e7a013237e963846030e2afd252ea96.js", "/adhan-home-app/staging/_expo/static/js/web/search-ffcd02ccf5451a79725eaaa06a52eb5f.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-eb5c083893cba0b4d0e18ec9b56bf720.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-8e0af11a68f2f823bd63425aea4a4dc1.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-d77f02901b053703c91f9b8e1e7c56e5.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-73cbafb584690b447e397d40dff35f80.js", "/adhan-home-app/staging/_expo/static/js/web/settings-373c500310bca1d959a10a68fe79ef63.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-3a174339446ed443cd0c3274d98dd9a9.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-08f5bf16b42accd94bb9a149ee3a152e.js", "/adhan-home-app/staging/_expo/static/js/web/signs-07128dc770c62852371a8534aad323c7.js", "/adhan-home-app/staging/_expo/static/js/web/sira-1af95793b7936cb52436fbffc6218223.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-984fe322b5835606f78df12abf79425e.js", "/adhan-home-app/staging/_expo/static/js/web/sources-d041a2e85c3825e7668be76aecc4eb45.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-9c0dd7083e470274b6456de903ab7b47.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-9161814be3fa538ae3580a643586f19b.js", "/adhan-home-app/staging/_expo/static/js/web/spell-3693ad161a3fa34c2c658dda08696e28.js", "/adhan-home-app/staging/_expo/static/js/web/style-82195f1451aee141a73dbe5013199b7d.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-692501f858e4e1a91dea436e1f9a85f4.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-7747da64477ed012c089e1a9a64e000d.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-c0c4c020702dd642a6c40437dc2ef60d.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-7eb40ff58181540ba7fcda270c98a37a.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-eaea140f50daf0f2436db5a15b17f816.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-9f4f91ee11572f50023ad4c48fde7cc0.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-fcaf6f5a917d4a5f432309aac802062f.js", "/adhan-home-app/staging/_expo/static/js/web/ten-fdf142a182b2b4a82715fb5bdcd8b753.js", "/adhan-home-app/staging/_expo/static/js/web/terms-d0bd8abbdb61327713416f4cbfeba967.js", "/adhan-home-app/staging/_expo/static/js/web/today-cab4a794373dbeef32a5553f120ba8d3.js", "/adhan-home-app/staging/_expo/static/js/web/tour-fa365ab7c2045c811ac2fe4ce3821991.js", "/adhan-home-app/staging/_expo/static/js/web/travel-8942207444604a7a3234cf64359e9700.js", "/adhan-home-app/staging/_expo/static/js/web/trip-3eec6540d9c1cbc3dc68a6183d5422be.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-4ae6b373d4b915b06c190bd605f50ab9.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-ddaa683cae2396006085844f5ff1b282.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-98db47e98d4b684158da633a4e315212.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-call-bdfe2fbb8e5400c746a3df00ddac1890.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-c6657c140061bc1fccb64cf557ccac41.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-c8a501d1fe59ba833eaa135799728d33.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-c0d9e7940b6cf4d681b6501db6730ec3.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-c542dd9f9972de936322134232959ab1.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-3c79a8130532ccfaf315f4988046842b.js", "/adhan-home-app/staging/_expo/static/js/web/variety-499df599441b20d554d2da7226bd4267.js", "/adhan-home-app/staging/_expo/static/js/web/visa-5a35ea7ddbf8e6fd3877c3b1314cdd60.js", "/adhan-home-app/staging/_expo/static/js/web/voice-dd1f4f7506f0312f79193fd935fa140c.js", "/adhan-home-app/staging/_expo/static/js/web/voices-43102fa8e335cab23bbcb816b2ca069c.js", "/adhan-home-app/staging/_expo/static/js/web/wake-991ea1e31135dda69dc0176bab07c920.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-a392ddbed8c8ef928047819dd5c7390b.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-e4c7198e50f21061bb5b3f80f87e9676.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-08eea6d20dace7eee57f8d6a7b133f87.js", "/adhan-home-app/staging/_expo/static/js/web/what-works-69f75c285457caf1ad77070c519952a2.js", "/adhan-home-app/staging/_expo/static/js/web/widgets-a2a52828de3c5cc48d0404d5fe05e2f8.js", "/adhan-home-app/staging/_expo/static/js/web/women-5973c8f09c6c5e33c99890196de984ad.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-9028e805b16ed4c722b6b37f53108d23.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-d58bc20d941e7467599b491678590744.js"];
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
