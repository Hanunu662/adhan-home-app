// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v176-rc6';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-fc42ed266f6bcae3aa721ac76ac19a63.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-37490558beacf2146a0b55230152773e.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-5a097327837098a366de3289bdff75a0.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-60a7b6ba5ecaab2346eed5d9ed7b9605.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-7ef56e6b0baeb7ea0b638533f9e0e67b.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-0f5d94ea635704a4f75a5d1a1b52600a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-151d46f2db82b358a5a0b9dd8aa7eac4.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-4f9d6e993d1853227d464c377477e1a5.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-634d426f2e6081a8909c43e202b10fb2.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-649d4929e2fb540661f7f3e368a5139d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-865c28c86a77c8d817f6e0fba83d15ff.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-936fdb501b9be89187aa3485f1529e23.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-99ea76ebabdb60ec135bcb0cffa55e57.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a1bc44968bb1745c4afe92d1df7f4b85.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-cee9480d423783cfbc7b28c2fed50126.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-d7f871006ac1d8b287f26bd4ae52b72c.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-5b6a84cf27e074e27544bab643aa8a42.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-7fecd0f9a7f1ed40735c9e0d252588d4.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-34b9a307ea96ae784c720168aca2c2fd.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-fa2a6b1e18096b85dbf6f85a00162f2b.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-a239a13263f313c4539967f942a2829e.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-c396b61ecf324765b43a6d322588c116.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-fc7e20a7b5fa83d9bfb02209866d95dd.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-f0fdfd2f8faf0f803ad13fb4bd3a04e2.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-1a05dd5b86aecccb7537b4574ad04b80.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-442c45becab49e1a7131e805097c71eb.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-534598568a224e6525111ef0affb6b63.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-8a4fa918cd336c6b427eca5fbf8c7322.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-d24f9dc1838035138f598a365f697bb0.js", "/adhan-home-app/staging/_expo/static/js/web/__common-e4b3395c74be6d237dcbc3cf4b3914d9.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-3f2441363ba553004777f270e66bb953.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-8cbbadb66ab07116d2fa027e1efed604.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-dded5f809873bbb52019d5f8fe3dd6e2.js", "/adhan-home-app/staging/_expo/static/js/web/account-e38d7c04c2941e7ca8faa6d3c86d317e.js", "/adhan-home-app/staging/_expo/static/js/web/adab-038987c549af7a02b78915cfecf6f168.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-bd93d50d7bdc52a25c8144b12978ced3.js", "/adhan-home-app/staging/_expo/static/js/web/admin-63ce0243622c9eac6932d543cb09a98b.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-aa378f315a009e3ecbba995eb50b8663.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-7000372d70ee20ec581c10954b73b1ff.js", "/adhan-home-app/staging/_expo/static/js/web/ask-159dc6ad210416478566b7c2ce584eed.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-bf740eb4b2b7de976ad60f9e083efbfd.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-7221d90b763f8cb1c423b41c2d2c879e.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-7da09d715b13f03b70afb0b33f09f374.js", "/adhan-home-app/staging/_expo/static/js/web/book-40ba018434e9c5d2dd492c8f307638be.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-be0b1cd6536021c8b07ed745f086ec0d.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-83c5819f009e9f0a547a49546e072453.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-cbf0c70cab527911513974b39aec7057.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-602dcc50606b2e036f963000075e5d5e.js", "/adhan-home-app/staging/_expo/static/js/web/chat-ff541a34276069dc7090ccbd0a0cfc45.js", "/adhan-home-app/staging/_expo/static/js/web/check-cb09ff34825e25a768ee40c49431c0b5.js", "/adhan-home-app/staging/_expo/static/js/web/claim-47dff83309d00dac2317f1fe2bc4619e.js", "/adhan-home-app/staging/_expo/static/js/web/collections-d0ed91e2c5cec32d4e55ea7e1b95fb7b.js", "/adhan-home-app/staging/_expo/static/js/web/companions-de468d1c48b77a553b35a602a5711c05.js", "/adhan-home-app/staging/_expo/static/js/web/consent-51414b21250304d8b53f1b9d0c58ae0f.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-54823ae073c9e31ab6aba0857afe6d62.js", "/adhan-home-app/staging/_expo/static/js/web/costs-30104d9408d68001b9ed3135d0b193b0.js", "/adhan-home-app/staging/_expo/static/js/web/counter-2304057ca14d1ab62d5fc632e7259d18.js", "/adhan-home-app/staging/_expo/static/js/web/dates-686188acd235f882ecaa04ffb1798fa5.js", "/adhan-home-app/staging/_expo/static/js/web/detective-e660cdd20106dd91806379a495cc1e2e.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-caf911c9aaf7ef28835682b440a9fb20.js", "/adhan-home-app/staging/_expo/static/js/web/discover-e2f028466bd87092e6135066aef5a40f.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-e7d544d412c9075342f556a52cf3b4d2.js", "/adhan-home-app/staging/_expo/static/js/web/duas-b29132444c9d74944c6bda83a533ba49.js", "/adhan-home-app/staging/_expo/static/js/web/edit-f6c717558493c0ea2dea72357f72836f.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-a0430eb5e631b6ffe0a1929d1bf5a150.js", "/adhan-home-app/staging/_expo/static/js/web/entry-e4cccaf0f6044c35190920564070ba41.js", "/adhan-home-app/staging/_expo/static/js/web/events-b410598fe11503ed17fec9463318e560.js", "/adhan-home-app/staging/_expo/static/js/web/explore-417be8eeb8df28f59d139520a004e52a.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-d784a41891c5a54fa1ed891cccba75ee.js", "/adhan-home-app/staging/_expo/static/js/web/features-52a3aa76f7d3952837b7154b2c46b3b4.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-5c3439f424214ff1d43952dd375e5803.js", "/adhan-home-app/staging/_expo/static/js/web/flights-99449704213850a4213b4522118fade5.js", "/adhan-home-app/staging/_expo/static/js/web/focus-5f1d19c5cec6626320ef455eeacacf67.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-9d915f5f0806ea4dbf07117a4f927d2e.js", "/adhan-home-app/staging/_expo/static/js/web/food-b32382d7cec49cb93d6cc3c4bb31498f.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-d64080ffddd76fc4d15c545d485ffea3.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-63eb1c9b4352d9d2695645a8389e6925.js", "/adhan-home-app/staging/_expo/static/js/web/french-54c65d849e14d757b9ff998dae0eec71.js", "/adhan-home-app/staging/_expo/static/js/web/garden-b70114329c859742adf79ecfeb341c6a.js", "/adhan-home-app/staging/_expo/static/js/web/german-24b7297d02eb2f1ef9eaa391271591cc.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-27234edfaa053dacc0817ab370d8e9be.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-cd09dc07dcd4c66cfb9e69df03533a46.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-5c1ef0633ab7584e9adba911a4773b49.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-b12e9e07b1ef43e2b619bddbb551991a.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-d62991a04a267c8be3abd931f86e6ce9.js", "/adhan-home-app/staging/_expo/static/js/web/halal-2e120726ffe3ebebbb98d0894a109cc7.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-3b335a3684b1b1f1c3911ea6702eb46d.js", "/adhan-home-app/staging/_expo/static/js/web/heart-08a7f148f6661b98a9a0fa67b5bf40b4.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-f3921eda01065c15c5266e286f95a6ce.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-97d748c04f12961e4aab7fed9eea3d07.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-464b270a124c14e652f29c2c171a5a0c.js", "/adhan-home-app/staging/_expo/static/js/web/history-12290ddc76032dfc22d633b62ab26c1c.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-8097cabba365a1e1c0bfcf7a83080f93.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-47b5b60f92fff4cd03a80db75d9a1c81.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-539d2e20ff6114813745047937bdbdeb.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-f0ab2e0bd7f588f1e5927d0f0e5a8cb2.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-91017325aeefd5eae9b42b837391c8a3.js", "/adhan-home-app/staging/_expo/static/js/web/index-13745e8c5c75bdeff806658238edeab1.js", "/adhan-home-app/staging/_expo/static/js/web/index-25db2f4184ce42ef4b1f3f4b67493048.js", "/adhan-home-app/staging/_expo/static/js/web/index-2693c2e7706b85f76104f557e2174219.js", "/adhan-home-app/staging/_expo/static/js/web/index-33bfe9f67193a71f6a0287ac842f69ab.js", "/adhan-home-app/staging/_expo/static/js/web/index-351348b12d7ed18956df50bce73242f3.js", "/adhan-home-app/staging/_expo/static/js/web/index-3caed83e8c887da7290cff7ddfbc7cb9.js", "/adhan-home-app/staging/_expo/static/js/web/index-41621253bc228cb3201dce68a7213d53.js", "/adhan-home-app/staging/_expo/static/js/web/index-51706ed69b3c098acc9c2dafb047869b.js", "/adhan-home-app/staging/_expo/static/js/web/index-5be16a4ca117f813afd881048d18dee4.js", "/adhan-home-app/staging/_expo/static/js/web/index-648d8954cd4227ca4288dec9411848c8.js", "/adhan-home-app/staging/_expo/static/js/web/index-68f670fc7a869d5967340a816763fcc5.js", "/adhan-home-app/staging/_expo/static/js/web/index-7dd44bcddf711248871c33962b4796e4.js", "/adhan-home-app/staging/_expo/static/js/web/index-7ed2610e615d4d913c32d56fa26105ed.js", "/adhan-home-app/staging/_expo/static/js/web/index-80e538e98d8a5f1dfa01e7608fe934df.js", "/adhan-home-app/staging/_expo/static/js/web/index-a4fd4017624a3878318a9d0f2aa5311b.js", "/adhan-home-app/staging/_expo/static/js/web/index-b23b92e9c3b50b3a4b693c73f82be3c0.js", "/adhan-home-app/staging/_expo/static/js/web/index-b6454824042880cc2436af9f61826693.js", "/adhan-home-app/staging/_expo/static/js/web/index-c438be41b969fcdfa7fca3ffbe317fd8.js", "/adhan-home-app/staging/_expo/static/js/web/index-d91e350c43a20ee665eaa6c5fb26311b.js", "/adhan-home-app/staging/_expo/static/js/web/index-dabce9a34c0a1da3f7d126a134143667.js", "/adhan-home-app/staging/_expo/static/js/web/index-dd434d74c97026155c53c18607efadfd.js", "/adhan-home-app/staging/_expo/static/js/web/index-e02dcedfca49e54b7e042460f357735f.js", "/adhan-home-app/staging/_expo/static/js/web/index-e1f15acba0e2edd71dfdcc987acbb58d.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-6859ff8a7ad01a24652c4e0cbabceca1.js", "/adhan-home-app/staging/_expo/static/js/web/ink-2412d302c0b48a784518fb351f218d77.js", "/adhan-home-app/staging/_expo/static/js/web/install-eb2a8e9031fee90287124d638c88f8f4.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-d637834e0732541713b421d4d858ab4b.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-64355541d46aa196d466a07b103a5706.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-d2b5b65c31e7bce07a1cbcb6731bc0b6.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-d91f798c4f2f72608190921d4f0b00e5.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-18b906c5396d88464067396fbabeefb1.js", "/adhan-home-app/staging/_expo/static/js/web/journey-88b3e5c8735c8995350aabac1325b77c.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-3989bf1a7942ab03fe3afda860769589.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-b99de7abee5b83d7f431e108871ec447.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-65adb2da971d9d097fc541fc41f4631f.js", "/adhan-home-app/staging/_expo/static/js/web/kids-a772fe465a6a6f16df9131e7d787b451.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-7d74ef8d70d6555ff85f8884f92409f9.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-0da8a893161e47dd73d2cc0a7b400fc5.js", "/adhan-home-app/staging/_expo/static/js/web/korean-bbc0fe1e1cb216d5590b201e4181a105.js", "/adhan-home-app/staging/_expo/static/js/web/learn-84bdb8d047b0ba630c14af451ddb4a34.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-197bae3ef79723dc784000ad5fe20764.js", "/adhan-home-app/staging/_expo/static/js/web/library-b76c618d963bd6b70bd3fd7b0dd34f55.js", "/adhan-home-app/staging/_expo/static/js/web/live-997c40b09fa66db72d6547418280f6ba.js", "/adhan-home-app/staging/_expo/static/js/web/location-3cf5852a741a3392ee94fbb53bdfdb78.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-2a690c68683bcd809a9a1b0b530338bb.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-05bae65bd5e742571bcb88a345349b83.js", "/adhan-home-app/staging/_expo/static/js/web/me-db1cb4653d8a9499c7db33fe39bada54.js", "/adhan-home-app/staging/_expo/static/js/web/method-6693d09d36e405ee17ac007da655b644.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-691c6826def50cc83059cff2904c7827.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-3d547dab990075597418e7ddcde87168.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-3defdf628acf6c2bf04af681a8b23cd5.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-2158ffc1503bf39b971d9d36df628361.js", "/adhan-home-app/staging/_expo/static/js/web/names-339d2f6808c803864ff6eb9265a9c59b.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-b5eecd19c0e2b0b63039d430d52e9c47.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-c509a082646858ad900e47a66677eb55.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-3729ca4532dc1d483d71ea2a1f3bf4e1.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-d26317f2d194b18397da5674b226d4d2.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-b1b479b15a3c4be9af2d6378c712826d.js", "/adhan-home-app/staging/_expo/static/js/web/packing-6432f9a768cadb40245759cbe2b25b4e.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-2d495f4674179bceb32973be43668457.js", "/adhan-home-app/staging/_expo/static/js/web/persian-d7dd97d7eb34ec9d1e02940df17feff0.js", "/adhan-home-app/staging/_expo/static/js/web/placement-3f43be81be7089ecfb56ad46c9f74c00.js", "/adhan-home-app/staging/_expo/static/js/web/placement-b02ac4080664218de390a36fd5300cd6.js", "/adhan-home-app/staging/_expo/static/js/web/places-b98d0354079e7acc6a962687c7c73dd8.js", "/adhan-home-app/staging/_expo/static/js/web/plan-1f4bb631081310e686ed663540f7c206.js", "/adhan-home-app/staging/_expo/static/js/web/plan-c63fd983828ea8ea888d5fd51ace9971.js", "/adhan-home-app/staging/_expo/static/js/web/plans-44343e7f2c879e8c8591aa775192cb9a.js", "/adhan-home-app/staging/_expo/static/js/web/player-a64f9c1cf3f27e17dbe04f0dc6c59ab2.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-8c39f86a08ffd1c996acd9781ed69fdb.js", "/adhan-home-app/staging/_expo/static/js/web/practice-5f4174e727ea27eab8e8abc10ee3823f.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-bc14de45d98340e22ffdf260d75b52b9.js", "/adhan-home-app/staging/_expo/static/js/web/premium-214573b6d9e198a82449a28ef2a8a3e5.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-9760bc27c8686d3e2cf1b6a9056ede22.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-80f138a70b67f577555ca51a28318465.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-8d151993f7e409a6e533b7215834cba2.js", "/adhan-home-app/staging/_expo/static/js/web/protection-4407cec4552d7bb186dc0109f08a6fd4.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-fc8848f3efaea7b16656e58df10b09ba.js", "/adhan-home-app/staging/_expo/static/js/web/qada-9829af41737e6c13bb395d796835d54d.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-dd2530944d1530320e123e0083ee36d6.js", "/adhan-home-app/staging/_expo/static/js/web/questions-7b22028ee2ac247f837c97dbf12e42ad.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-15e28cc85585cd4614fd930cc2a93751.js", "/adhan-home-app/staging/_expo/static/js/web/quran-d4abd810ec30e7a0daba0573f913b75c.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-5d03d57a4e98c8ecf9d1d1d923630b69.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-05abaf8952d97189d663fe35686b673a.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-da49afaf5413b7d0fc6517750cafa99b.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-67dfdbd9bd09fdbdb0c0b8413f7ddea2.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-02c6792e9274fcda2f14be4f1bb4365c.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-07a6cc85d1c3c073f31541c33bff5328.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-8bd6f82bc6bf231c5c96b5e1d3759f13.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-53857849f0f0b5e7b13c6d4058d74a56.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-f620890dbed5bfdc2910a888f2e5841b.js", "/adhan-home-app/staging/_expo/static/js/web/record-3b3a6a3c6e13b6b988c53567bd5bcff7.js", "/adhan-home-app/staging/_expo/static/js/web/relief-50a20602746d09748aab1c6b01fd8d01.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-1694c91853f8efb495596d2c95e81047.js", "/adhan-home-app/staging/_expo/static/js/web/review-e1f2edae794f05fd513e903a3439292a.js", "/adhan-home-app/staging/_expo/static/js/web/salah-b340b67a7ce58ad4d26fe63dcb3ebe7e.js", "/adhan-home-app/staging/_expo/static/js/web/saved-e5382ff4c7a76b2ce36d7b4de5633a7a.js", "/adhan-home-app/staging/_expo/static/js/web/search-25a51b599351a1db700f5c1df2cf00cf.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-574d45e4c20de3905a2de49409106032.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-1534dc868e00a6b6433f1c744d3fc6f6.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-91fb9917301b57a087780d0ba2aad87d.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-5c3dfb4e66c16b53f719c6db16066b29.js", "/adhan-home-app/staging/_expo/static/js/web/settings-fc7e95fab3df094e3af4988359318dd1.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-b8d763c989d1542d894a2bf47420e525.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-d4896bac11186e03754ddf7b5bdeada1.js", "/adhan-home-app/staging/_expo/static/js/web/signs-fad2ba33bf451a6a6bfa3732ba276f9a.js", "/adhan-home-app/staging/_expo/static/js/web/sira-cae9b3c546752e6e30cdbc2049a31739.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-1a9a7ca485d5cddf42dbc27e4c5fa2a1.js", "/adhan-home-app/staging/_expo/static/js/web/sources-d7aebd946771cb78e35cb1004704973a.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-0e21fabaecb5562a27cda9dd2e06a55e.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-5f6756b53372e84184c72114484fac23.js", "/adhan-home-app/staging/_expo/static/js/web/spell-3da224fe30fa15baafdbdf4a6cb654c8.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-d8220bad5c159093d071c7676a7128e0.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-01a183b5df70b17393c0020018fd83e1.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-018c02c04c4b1c68997c54de2d2f1dc1.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-d7c28493fffb4719fb434f9737857eba.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-b1ee4ea8fd5686c2477cd6f694d4890a.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-cff0e132fef13dd03caaa66f8487aca1.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-e949988df5231241f810ca714172e599.js", "/adhan-home-app/staging/_expo/static/js/web/ten-9aefb09ddcce9dc867555b5e5b39f302.js", "/adhan-home-app/staging/_expo/static/js/web/terms-0316dcc1846b392bbe96b87e4c56ca2f.js", "/adhan-home-app/staging/_expo/static/js/web/today-ecd6967cd73c77e7db62ff35b407fd06.js", "/adhan-home-app/staging/_expo/static/js/web/tour-832f67b777f8cc500afc26d5f118cb69.js", "/adhan-home-app/staging/_expo/static/js/web/travel-17dfb61aa29662821b2a1bbfb1399d44.js", "/adhan-home-app/staging/_expo/static/js/web/trip-6db3888e4276451d3b2ba114b3e78403.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-56fe989732c170c0c0376f244726f540.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-16982b4ee38af8bce01500d44050f773.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-5c8d7e3f3cca99e148cededb9ac48992.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-292acdfdf7352ca3a09b85ab0fba6ecc.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-d7e94629f39323b7041186e6111ddfb9.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-467a98cd542b98c3830904f1f6973919.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-fadf94d8c134493fa02168f94feb910b.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-0d2a72328ff514017a3d942f8b5b4364.js", "/adhan-home-app/staging/_expo/static/js/web/visa-5f4c1fc7a1c1303d97a5a60cfbd5c758.js", "/adhan-home-app/staging/_expo/static/js/web/voice-264852b7ac5f2c0c629ea497b4235c48.js", "/adhan-home-app/staging/_expo/static/js/web/wake-39bb082ce10d4aa19bca4b5bb3dd912a.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-9d5ec355e326a3e6ba75728cab56f1ba.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-bece97e16a7a5a67bb68f196c0adb3c5.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-e778176393fb7125a92e5a198936e7e8.js", "/adhan-home-app/staging/_expo/static/js/web/women-8914bfb777609270e3fe8f49b5561849.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-284c4c5a70bcdc51920fe3d286c19641.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-eec41a2dc3627d4de299422fed37191a.js"];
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
