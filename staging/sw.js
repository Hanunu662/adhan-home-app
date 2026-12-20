// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v178-v178-rc19';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-9c783241c862ac8c3911c0a3b1ab7fc2.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-752847aa20c38438baa0468603905579.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-4c4c1282c3935d718aaae927691d0ec3.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-ca1adf2f55769062b8fa373ccd9a0f78.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-f3fbe1c3eb892faddb553ae02df2e02a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-1ea54f1914c27c649701c97c71143a5f.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-47a3abb252c875124ef9f2700aba10f2.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-50284f0572b26dd12cfd28132e369817.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-6683f56f688239473443c8e94f965443.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-6c203be8b9c4bca38ce32e03d95b0665.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-710168788dfb39faba683cbe0658a2e0.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-7d168ffa73eac59d8ea90362cdfe7c43.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-7d335a7d8297d5859c2646515c5ea4b3.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b02388c8da8502f2cadaa93688522e88.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-d7fcb2bac631ca8d751f73fea8b50fbc.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ff9a35b968aa56ff2f657ddb85973ac2.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-3e6c7af034b409cb707cdfdcca142bf0.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-403e0a8383aff84b9834726a3375d6cc.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-4fcf10f852c1b5de8ee7de5307e096a6.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-8c319077257dc9e222a7ccbb94620814.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-318c6b61d9b81a200636a0f32dbc6db8.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-112a51f7beec1fb6d4a2fe1ea762ac18.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-ddde03799b6a7e690b751a09223067b9.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-f7a02996c37c9ea2a2c58aa07b6dc845.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-5bc3a19981196915dfa1218eeb86e42e.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-842cf1a034345b5053c72007dc531375.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-ac198678eed4c063f328893ab33ae338.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-d0aef35c44455ce2743aabdf4f467e22.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-f4f9f4ac7e6b81e713c62feef9b01239.js", "/adhan-home-app/staging/_expo/static/js/web/__common-558c20e2a06b8268964f51ef71b0dbd6.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-4a8717eea5ce3076b4db8913f157a2d3.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-61fae56e500452597b7451d3241e7789.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-aec018405d739570657f1b0387b18db2.js", "/adhan-home-app/staging/_expo/static/js/web/account-40364c22b4dfc355bd459ddbb333c205.js", "/adhan-home-app/staging/_expo/static/js/web/adab-063c3bdf8f1df9687869e89407d6d899.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-18451188de4a0d56fa56097820f19c69.js", "/adhan-home-app/staging/_expo/static/js/web/admin-6222e851ebf8eb61fb8b71ad04a3a553.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-026a795a2f8429f83a7e584752b95032.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-e354612bfac409f9f823ea7759db5425.js", "/adhan-home-app/staging/_expo/static/js/web/ask-8f54cbcb7f894ee71bbfab64bdfbdce0.js", "/adhan-home-app/staging/_expo/static/js/web/audiobook-8956e612003697b7580553947c2414ea.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-54701939ab1f21aa3bc46cd3ba675bf7.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-c7e207d493c980ebc8280ff38bb6b094.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-bd9748b7a4fa61f8a41b2fcc12ab5c8c.js", "/adhan-home-app/staging/_expo/static/js/web/book-51638b65bd1846b0d596b962e7868012.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-aec366f0824c87f8e0fb21e69ad9478a.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-79ce5b399f75b7a450fdb84de6a56036.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-0a55a57c73cd9b4b1e576f681d94859b.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-e23a2d074ca2bc97240690b0f754933a.js", "/adhan-home-app/staging/_expo/static/js/web/chat-a37f694a901916b7b88e0e6646c581b5.js", "/adhan-home-app/staging/_expo/static/js/web/check-b61d31765c84177913f0070948e8abdc.js", "/adhan-home-app/staging/_expo/static/js/web/claim-7aec829adbaebc3b42f41b0a3ba81db5.js", "/adhan-home-app/staging/_expo/static/js/web/collections-e64e0aa41ad797805d52968ef67450a0.js", "/adhan-home-app/staging/_expo/static/js/web/companions-56816161cf2090191db560444be2babc.js", "/adhan-home-app/staging/_expo/static/js/web/consent-e099b14f35133f8944f62dcbf9798bd7.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-26c0d1e12165d8c68dd58cec53595044.js", "/adhan-home-app/staging/_expo/static/js/web/costs-d7c89f3be0ef55a8b566f428755dbec7.js", "/adhan-home-app/staging/_expo/static/js/web/counter-e1d1ca0bfa7634053275148e3afabc39.js", "/adhan-home-app/staging/_expo/static/js/web/dates-7262667cc5ed5af970a16d14ce7d9362.js", "/adhan-home-app/staging/_expo/static/js/web/detective-cc557cc66e01b8af8ef02eadc79cf11a.js", "/adhan-home-app/staging/_expo/static/js/web/device-tests-c05f50581990391f0efb2ef163b5fb56.js", "/adhan-home-app/staging/_expo/static/js/web/dialect-8ad6a5a1e67db3725bcc9769f34a5c58.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-8bdff574e1c95b918eb05ddea92c1b05.js", "/adhan-home-app/staging/_expo/static/js/web/discover-3b84d78ef3342389a8e129af512eec9b.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-7d30ad03807e13322804d5ffa918311c.js", "/adhan-home-app/staging/_expo/static/js/web/duas-8a5b059032be77abb75d8cdd8660ef65.js", "/adhan-home-app/staging/_expo/static/js/web/edit-a8b7db0cf559bee26b60dbfb65a30e14.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-1ac6d2220399004e805159358e4365c4.js", "/adhan-home-app/staging/_expo/static/js/web/entry-f22b0cf0404b5f041ff42000bf12a0ef.js", "/adhan-home-app/staging/_expo/static/js/web/events-bb7ec60b368a19a8d4aff5499fb46173.js", "/adhan-home-app/staging/_expo/static/js/web/explore-cbf00702ae1f402510d83f225bf51622.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-4afff18fc60d2251599b41e5f1275b7c.js", "/adhan-home-app/staging/_expo/static/js/web/features-e0221701fdc074f4a17aead14f7b5b2d.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-1452e30f836e177604a3a90df9dd82a3.js", "/adhan-home-app/staging/_expo/static/js/web/flights-883c26f91cc53fe7d2998feae952e957.js", "/adhan-home-app/staging/_expo/static/js/web/focus-18b112657855bb1b8fa270883cd7bf46.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-681ad4d1642085a0e64352539b1535c6.js", "/adhan-home-app/staging/_expo/static/js/web/food-5ee29ca04591d4f309d8be98039efaa7.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-30c1a89cd5187b90f52e3806c1c3f208.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-9d6f3a5ffcb219fbddedefe9919be24b.js", "/adhan-home-app/staging/_expo/static/js/web/french-4d66e64c13fd8126112faef07b5730c7.js", "/adhan-home-app/staging/_expo/static/js/web/garden-474ad3afd9190ea3dec4569bc787d08d.js", "/adhan-home-app/staging/_expo/static/js/web/german-dcb7c65f580d8e69610158c67c07b6b9.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-d4a0603d5ec3a585bda22c62e589f820.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-30764e75040b64ffe174f7b64d0d1969.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-lists-211a71a53903cc26d75994bc5a5d2f32.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-6242804bde661f1253881f4a5bb825c2.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-47a401b4b811483a77a9c03c6eb32dea.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-6f78f9b3cb9f5c19599d8a7cbd8982ad.js", "/adhan-home-app/staging/_expo/static/js/web/halal-9ea2b716094a059727d529b3ffe27c66.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-3308306dca285527ce0faf1902edc6e5.js", "/adhan-home-app/staging/_expo/static/js/web/heart-e37ffaac44f8c2e582721c5b26667ba9.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-9fa8c7e69bd9c232fb777c989ecbac0e.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-1d34fc1c908806d56fc7f2aa5bd4ef73.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-cb4351ee148e8f71c19399edcdd0ba47.js", "/adhan-home-app/staging/_expo/static/js/web/history-b4f7ad7ce8828714eac2b1de12b2c722.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-664653c395e717e1b741906685a8fd52.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-c6237a07be442525bb0aba2a8acda04f.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-63a7ba528042f958f7d255f823ba0368.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-68f70f1906c0d6bb62fd3f71fdc573fc.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-a346afae19e974526de932be11726010.js", "/adhan-home-app/staging/_expo/static/js/web/index-03a1e6e16b2993d54782c701bdfd2f3e.js", "/adhan-home-app/staging/_expo/static/js/web/index-070b042b1ea5c8c38c7aed03ba6cc41f.js", "/adhan-home-app/staging/_expo/static/js/web/index-1420eba8e39630d7e8f5847c617cd938.js", "/adhan-home-app/staging/_expo/static/js/web/index-18ce69383a0eb1d3a6d9170a486ef57e.js", "/adhan-home-app/staging/_expo/static/js/web/index-34c70c6ede9d64c476d222a7cda9e738.js", "/adhan-home-app/staging/_expo/static/js/web/index-354263b5e817cc1e63683f7d3abfbfcc.js", "/adhan-home-app/staging/_expo/static/js/web/index-396e85d2ca54d32f0e1b1d679c135c71.js", "/adhan-home-app/staging/_expo/static/js/web/index-3a9c02ef5971648824d0c1093108da7f.js", "/adhan-home-app/staging/_expo/static/js/web/index-3c31e481135dd1cded8fd6ea00fadbb0.js", "/adhan-home-app/staging/_expo/static/js/web/index-470ed654508943d747114ea42365f7f5.js", "/adhan-home-app/staging/_expo/static/js/web/index-53ceb3d0f3567ce3d07128080758f511.js", "/adhan-home-app/staging/_expo/static/js/web/index-5769a6e62c9209beba879fdcead80215.js", "/adhan-home-app/staging/_expo/static/js/web/index-581bea0956182791b9ad00bafc286dac.js", "/adhan-home-app/staging/_expo/static/js/web/index-599b19193bb399d6e84f24f740c0f76d.js", "/adhan-home-app/staging/_expo/static/js/web/index-829d772c7aa7dbf9294851153c9714ec.js", "/adhan-home-app/staging/_expo/static/js/web/index-8e8f641ca7faf401119e46a86e926dc9.js", "/adhan-home-app/staging/_expo/static/js/web/index-9e7c2584d9fee92121585ac737d46e1d.js", "/adhan-home-app/staging/_expo/static/js/web/index-a220e2c847a3750da2a43430d3dc7f33.js", "/adhan-home-app/staging/_expo/static/js/web/index-b69acf8b780b694658cacddb17d04849.js", "/adhan-home-app/staging/_expo/static/js/web/index-b6a7c4207d30b740b62579f917c4120b.js", "/adhan-home-app/staging/_expo/static/js/web/index-b9dd18bf2426a4342fe89632300de013.js", "/adhan-home-app/staging/_expo/static/js/web/index-d8dbec4898019bc9456f65cbbfe4c46e.js", "/adhan-home-app/staging/_expo/static/js/web/index-f2cd3fb6181fb2fbff406ec9c22156d0.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-d5989f5325c75b7f32787d8ce49b5947.js", "/adhan-home-app/staging/_expo/static/js/web/ink-fbff66440788f542f70f03c4e89469bf.js", "/adhan-home-app/staging/_expo/static/js/web/install-c2c59e126c65f04e3af2bf05c02986a7.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-77f7e6e8d934ae55a9c91213f227fef2.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-0a1837bccec49b9de7e4ce58a44079c2.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-4ba31cd3e3774c4a7c3f30339d05ac76.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-1984db3b6287582d2de0d0959d92bea2.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-8614f0c69efb7b1ae10c14279c6ece74.js", "/adhan-home-app/staging/_expo/static/js/web/journey-72306594b5f330abfef11de9be9306f8.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-f325a3e4a0f29c1f6828d3249aa99f63.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-bc92a3552f8d5a824227c6e00a3d3694.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-ceb56aa025e1b45b048dd47607e39091.js", "/adhan-home-app/staging/_expo/static/js/web/kids-da28193d6addd79ef4977263ecc3736a.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-e74255f0742d1489829b238495c8e84a.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-4e163e711c11c783f69c0515ba8d666c.js", "/adhan-home-app/staging/_expo/static/js/web/korean-703f49b52db654d6d0c69d98eb1a16da.js", "/adhan-home-app/staging/_expo/static/js/web/learn-f30ffffb0111abd7c75fa4b49d2e5abe.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-99f05509ac56443fa932d5457ee99cbc.js", "/adhan-home-app/staging/_expo/static/js/web/library-e244675f4feb1c97c0b2fc3abac778d1.js", "/adhan-home-app/staging/_expo/static/js/web/listen-e23aa19f93e32f24ad6d517ade08b746.js", "/adhan-home-app/staging/_expo/static/js/web/live-edb12d3a35bbae91051b9c8eadd97ca6.js", "/adhan-home-app/staging/_expo/static/js/web/location-9a659fb2c1a86a93851bd401304612a2.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-9590360080276dbfb34baa2e2cb06005.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-bdcd2f5d58cebb37018fcae66cf05991.js", "/adhan-home-app/staging/_expo/static/js/web/me-7df7cb2f2992be91276feda5a84e436a.js", "/adhan-home-app/staging/_expo/static/js/web/method-63910cccc67b85c0f7e6955898c654fc.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-b62abbe0ebe3e691bb535dbe3e9921f6.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-7a1beba38ae86bd7997ecaab57ae740a.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-c37655dbe166553fb945990026ba614c.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-4379e5d4bfc7db8936be594aefb574ff.js", "/adhan-home-app/staging/_expo/static/js/web/names-0d72e586c80b0c1d448394fddf3a28b3.js", "/adhan-home-app/staging/_expo/static/js/web/names-7b1cd2a662adae2bb131050e69b278e4.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-e742d20a8e4f4fd12316893be6809cf4.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-6d36df886083fb1610ef0ceb77b6a643.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-bbfeb248bd7ebe0de71b552731bf805c.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-96b44888a7847134b71cbff5aa94b1f6.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-df2468ad9224860f49951be81b0e5397.js", "/adhan-home-app/staging/_expo/static/js/web/packing-beafedac549768b1c3cfbd5d7715ea1d.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-92477b2a907ad10bd38d21e6e31f6966.js", "/adhan-home-app/staging/_expo/static/js/web/persian-16a1aa75340d87f13faaf5dac273e97b.js", "/adhan-home-app/staging/_expo/static/js/web/placement-da5a7fbe2a7eac92465c1c2885d4a41c.js", "/adhan-home-app/staging/_expo/static/js/web/placement-fb4263b30b5938bc1e9cab8fa75fc9be.js", "/adhan-home-app/staging/_expo/static/js/web/places-3cd3a8ee0568c9d27fae32fa20e065eb.js", "/adhan-home-app/staging/_expo/static/js/web/plan-8fa330bfd8b5fcba03d65f2e0fe4d090.js", "/adhan-home-app/staging/_expo/static/js/web/plan-ee610da1c61c7ec5dc83bca1c109ff43.js", "/adhan-home-app/staging/_expo/static/js/web/plans-03d236e4c6e3110eca6707b966267664.js", "/adhan-home-app/staging/_expo/static/js/web/player-792ebe482d26334c185a75dc631d1992.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-29667cec03d0113c83f2980d2a0d2527.js", "/adhan-home-app/staging/_expo/static/js/web/practice-d1112f6bf4ef4bcab392e4eb6ad14464.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-c7fd18cc0faaf75d3fc431b53c59546a.js", "/adhan-home-app/staging/_expo/static/js/web/premium-3bfeec847271aa97add9e1e9c3432677.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-7adbd0fd1cb1e0099b250b2d4f02e1a4.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-2c1c2dbb900fa5b459a3811ff3e807cf.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-ae7083073fc3bd05e7ce31840d1fdffa.js", "/adhan-home-app/staging/_expo/static/js/web/protection-e8fa28f13e83957523e46d198581cc7b.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-7ea598ddc9668835ac2897f539abe5a8.js", "/adhan-home-app/staging/_expo/static/js/web/qada-d9c49dc39fde9b7aba350ca27fda6fca.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-0a38676fd4d82e5a4a5c1d7872239169.js", "/adhan-home-app/staging/_expo/static/js/web/questions-e56c814d685126fe65de5e3ff0f4eb56.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-4c776f72507a054600be5cd5b28406f9.js", "/adhan-home-app/staging/_expo/static/js/web/quran-905857c8bc8a2672a0351359b12ce133.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-84309e756b08342d4fac45944a25e485.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-c5f5432133617f79e5ca1db6e4df1c82.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-bfa289f7f4ccf6dc899d90eba58bfe33.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-606a99de9ae2fd17d48dff2b29a6a82b.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-c9fd2bc26bd223b78037336e6b4017da.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-8d1f001871b5fc43c293e846926bf70f.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-394fac47f3d7b41b9141f514e93a3d1a.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-62e616ea2a2b11f9aaa9ee5f9548df53.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-716f4784539080b760d6315391f983b6.js", "/adhan-home-app/staging/_expo/static/js/web/record-4e485156f75fc49a71ca7a76ce84812a.js", "/adhan-home-app/staging/_expo/static/js/web/relief-87d580e548fc51aa93c6fff9eb35ddf1.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-7acfb1af706a2089a6fedd5d7fa72b03.js", "/adhan-home-app/staging/_expo/static/js/web/review-1332c964626ed7aaa5aaf840117f69ff.js", "/adhan-home-app/staging/_expo/static/js/web/review-8c0f5a1ec333db65e811c01f2edef74d.js", "/adhan-home-app/staging/_expo/static/js/web/salah-4bbe2d00dd073ede65c392ec5046dc92.js", "/adhan-home-app/staging/_expo/static/js/web/saved-7fe22be81beb2604f75731c789c9a411.js", "/adhan-home-app/staging/_expo/static/js/web/schedule-5f4bb5e1c4b0dd7afd699c8b15f267a1.js", "/adhan-home-app/staging/_expo/static/js/web/search-6fc4325a68a6a039a88126c2aae25fdb.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-ac7c3e1b82967f0ba7ce6ba5eea9b327.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-0f09e854a9a1ca51a22045ab6a27c5db.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-75451fbb9eaad6aed6b71872daacf971.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-7228af09099586ebb611d2d90510c62d.js", "/adhan-home-app/staging/_expo/static/js/web/settings-5544e862aac3f20508ff2a494a8907cd.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-8b0f2c77ad6967c8caee618c5b54a3d7.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-6ce73c04c1e69f718108a80affaf0015.js", "/adhan-home-app/staging/_expo/static/js/web/signs-d74f20bfe4f530d680da08950f0ac740.js", "/adhan-home-app/staging/_expo/static/js/web/sira-5f06812106feb172afeb0ec97a0d1944.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-f75127749f0554ea1610284f00cd62e0.js", "/adhan-home-app/staging/_expo/static/js/web/sources-58bb075cbffc276b548dc30ee0870355.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-b4821dd476fd7fbbf70fd30cf3aaa894.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-3f1576d2358b3105cf02934a2e4c165c.js", "/adhan-home-app/staging/_expo/static/js/web/spell-c8bc7c45940830f79fd792ad249c3202.js", "/adhan-home-app/staging/_expo/static/js/web/style-feb14f55faee2d51bef0b4c6597486d4.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-aac0f81caf7bf8ff75619e4bbc5e3fa7.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-d259f28d54c6b0e3584cb96be8f53fa1.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-7be382ddecdd5dae749b4f31ae37cff5.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-d60d4c0b672f81aa6de0519565efb1be.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-192ba42c98e00fafc0f0c7149515a763.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-61c057abf369b30b0630e2de98ec0c0f.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-cbcbeb42f4333e0c7c52a96b175bf8ec.js", "/adhan-home-app/staging/_expo/static/js/web/ten-9b743c50e7a3d0e6703919b66c2c38f6.js", "/adhan-home-app/staging/_expo/static/js/web/terms-8441bb5869e81824aa487b7746f0c878.js", "/adhan-home-app/staging/_expo/static/js/web/today-30b053358bdcabbd44323ff4ad5b27a7.js", "/adhan-home-app/staging/_expo/static/js/web/tour-fc27ac4bb17bb52aae607ab98699a291.js", "/adhan-home-app/staging/_expo/static/js/web/travel-f8289fff680d02496b6a2d537419b8ff.js", "/adhan-home-app/staging/_expo/static/js/web/trip-d0dc38b9181dbf1c293eeb41b3e58c6c.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-6f4ab6877b91c035f3e7748a0f48d16c.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-844c0ddaae126f0cd25e6fed9b121b12.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-call-c9a02302688e74a3c62cd14366af48d5.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-eeedd1b582aeffcc557fefd0e74294f2.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-ae56d5417f70d5f37f3601ec480bff9b.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-875c400335f147933782a4e67365e2eb.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-e86bee23a8653005646e281bbfa850a4.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-a2fdd7a5940227d284f96de94b78e3ed.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-19ad4bd7ffd702d679606287604b1c30.js", "/adhan-home-app/staging/_expo/static/js/web/variety-b25a249c23c9957675f3d606d5dd3295.js", "/adhan-home-app/staging/_expo/static/js/web/visa-d2b3233578b798247d2860d2ec077e03.js", "/adhan-home-app/staging/_expo/static/js/web/voice-2707ae9e89df0a35d47b8ebba9a9fcb2.js", "/adhan-home-app/staging/_expo/static/js/web/voices-9bc11bda6d16d299fc2b9c014b1195e2.js", "/adhan-home-app/staging/_expo/static/js/web/wake-079fc4ea3dc62b14a711a18e67d665a5.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-34eca500743525fad4f024b60ea4e1c2.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-6b1710dcd98f30b916865245fa80cfdf.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-a86181064cd8bd3d31ad25499ddb7212.js", "/adhan-home-app/staging/_expo/static/js/web/what-works-2261066205e159df6b75fed8c9ea797d.js", "/adhan-home-app/staging/_expo/static/js/web/widgets-799377947b1b8d24b8c45c0a274a7294.js", "/adhan-home-app/staging/_expo/static/js/web/women-f8fa5dde2629dc767498c1eea3de85ac.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-0f52adbd96ac80fc116b2cae4d754874.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-db07ccf2187f6509de8f43c4f7af5c34.js"];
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
