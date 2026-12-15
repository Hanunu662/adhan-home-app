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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-fc42ed266f6bcae3aa721ac76ac19a63.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-f0b0f572017bccae33b36c8056986a46.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-28b2114fff1805050cea25a9ed3a9752.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-658ae1e1a8dd17d97a787e173c6bceb2.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-cc572b8e96f9adc9460d46bb2fb26712.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-0f5d94ea635704a4f75a5d1a1b52600a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-10c8d991353e87ce8c20d0710d1cf254.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-61fa85b87188eac21ffd6f80374fc691.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-79369a0b4660dfc3f0d95fae67dcba76.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-8194919a3535141fbfacd799fdba8d72.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a1bc44968bb1745c4afe92d1df7f4b85.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b0f3e810414a2394d92f5164f26aff29.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-d44fb3e9f0b4a47ea72a55ae33f26831.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-dc7f8e15dc3076ee221363cef1f22067.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-de0e729ee2b526a994806ebb08da58ca.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-e77a2c4c9066c0b4fd67942d9845bcc4.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-9f3a837a7d14f2065c174492df0ae7b9.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-bd8858eb1c83f458364165f3c5c6d19e.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-2708530d148a8ec54d5668a3a6cb2dc2.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-654aec9024fc2e2e40216aa4329a0d4d.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-44cd9915c602c7fa33d2a08b355f7edb.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-025bfeb68b919bba93e50844ca5b2653.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-71083be63ebc9cb107a4293a8449f7a7.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-f973e141c8d62d313d4481276f7f2dc6.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-1d5cfca3003cab06c049d3d87aa3ba6d.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-279950694c35f5b3abf62d44e6f1fb35.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-38396724ebbc59d661f5bc2a687553e1.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-6379c1db5aa1098e5c2492aa88c934aa.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-ef3115a94229a0d6a10624eae0117047.js", "/adhan-home-app/staging/_expo/static/js/web/__common-84f9e5ea983bd427aad5f7d764f1b73e.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-2597f59f232add773744c67ecb419fd1.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-8cbbadb66ab07116d2fa027e1efed604.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-19e34c9e8bc397aa4b99966f3782b56e.js", "/adhan-home-app/staging/_expo/static/js/web/account-c0cbd475631cc1b560b24ca230dd2347.js", "/adhan-home-app/staging/_expo/static/js/web/adab-038987c549af7a02b78915cfecf6f168.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-e9bf23dbc906f81fd0fefc414ca682f3.js", "/adhan-home-app/staging/_expo/static/js/web/admin-bb17e56c2c4908e8fd13a3466e3b8a3d.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-aa378f315a009e3ecbba995eb50b8663.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-7000372d70ee20ec581c10954b73b1ff.js", "/adhan-home-app/staging/_expo/static/js/web/ask-d681313861e6322d06a489fa86e184bf.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-c64ea783e394a100d216fcd82f153bdf.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-450665c1d1654b83323220165b3fe3a8.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-7da09d715b13f03b70afb0b33f09f374.js", "/adhan-home-app/staging/_expo/static/js/web/book-40ba018434e9c5d2dd492c8f307638be.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-be0b1cd6536021c8b07ed745f086ec0d.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-b3ecdf594c8cc4919453a08a28b1f04e.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-cbf0c70cab527911513974b39aec7057.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-602dcc50606b2e036f963000075e5d5e.js", "/adhan-home-app/staging/_expo/static/js/web/chat-cbf7b318493c0c83c9e9590a82a2f819.js", "/adhan-home-app/staging/_expo/static/js/web/check-5dd1b2b07970951a87e252962658713b.js", "/adhan-home-app/staging/_expo/static/js/web/claim-00b268c9cdcb04fb0525915b3cd9e37f.js", "/adhan-home-app/staging/_expo/static/js/web/collections-8cb865abc01efa3aab688ce0d07cb2b6.js", "/adhan-home-app/staging/_expo/static/js/web/companions-de468d1c48b77a553b35a602a5711c05.js", "/adhan-home-app/staging/_expo/static/js/web/consent-51414b21250304d8b53f1b9d0c58ae0f.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-5005e94e8504e429cad83c9ce6741047.js", "/adhan-home-app/staging/_expo/static/js/web/costs-f0137d66c3672867234f1cf2199ee685.js", "/adhan-home-app/staging/_expo/static/js/web/counter-f8b963df949d8bf7dd32952eb1e55120.js", "/adhan-home-app/staging/_expo/static/js/web/dates-686188acd235f882ecaa04ffb1798fa5.js", "/adhan-home-app/staging/_expo/static/js/web/detective-f5bc9b2c9b81f1cbdfa4fa4fa6b74503.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-b3d6d2a68a237c31be8416c274c95463.js", "/adhan-home-app/staging/_expo/static/js/web/discover-e2f028466bd87092e6135066aef5a40f.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-a58d63f2833d977f09adfd815add6606.js", "/adhan-home-app/staging/_expo/static/js/web/duas-d9b239f577d9ac3077b815ac02a103f4.js", "/adhan-home-app/staging/_expo/static/js/web/edit-3d6ee767c465ea0193c9d06c5eaf53bb.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-a0430eb5e631b6ffe0a1929d1bf5a150.js", "/adhan-home-app/staging/_expo/static/js/web/entry-2d14a5e7dd08f49861d102d092a9e798.js", "/adhan-home-app/staging/_expo/static/js/web/events-641aa155fb5d1b58e92d3dd69957fd6c.js", "/adhan-home-app/staging/_expo/static/js/web/explore-417be8eeb8df28f59d139520a004e52a.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-3660f43011c3a4b8a71b83707d26eb20.js", "/adhan-home-app/staging/_expo/static/js/web/features-52a3aa76f7d3952837b7154b2c46b3b4.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-5c3439f424214ff1d43952dd375e5803.js", "/adhan-home-app/staging/_expo/static/js/web/flights-094f3cb48be39778315a8d46aa4877ba.js", "/adhan-home-app/staging/_expo/static/js/web/focus-eb996e81efae05d040f6cb1773008518.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-9d915f5f0806ea4dbf07117a4f927d2e.js", "/adhan-home-app/staging/_expo/static/js/web/food-259b8cf0a1887a1a111817c802dc72d1.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-d64080ffddd76fc4d15c545d485ffea3.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-667934a14ae8c2723d955980ba973841.js", "/adhan-home-app/staging/_expo/static/js/web/french-54c65d849e14d757b9ff998dae0eec71.js", "/adhan-home-app/staging/_expo/static/js/web/garden-2602601651ac5a3b6c29e0a1d181ec1b.js", "/adhan-home-app/staging/_expo/static/js/web/german-24b7297d02eb2f1ef9eaa391271591cc.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-27234edfaa053dacc0817ab370d8e9be.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-7413288b83ce45a812ee1cb80aad00e0.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-5c1ef0633ab7584e9adba911a4773b49.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-bb3d6c730858d2d6c2fca367779c2237.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-d62991a04a267c8be3abd931f86e6ce9.js", "/adhan-home-app/staging/_expo/static/js/web/halal-2e120726ffe3ebebbb98d0894a109cc7.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-3b335a3684b1b1f1c3911ea6702eb46d.js", "/adhan-home-app/staging/_expo/static/js/web/heart-08a7f148f6661b98a9a0fa67b5bf40b4.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-f3921eda01065c15c5266e286f95a6ce.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-97d748c04f12961e4aab7fed9eea3d07.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-fd370272b15c93f93f761e49b1449fcb.js", "/adhan-home-app/staging/_expo/static/js/web/history-12290ddc76032dfc22d633b62ab26c1c.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-8097cabba365a1e1c0bfcf7a83080f93.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-38d340d27d71c2b4ff77efb0a75d0719.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-932561768ea1e71937f60c3c725f1093.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-f0ab2e0bd7f588f1e5927d0f0e5a8cb2.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-91017325aeefd5eae9b42b837391c8a3.js", "/adhan-home-app/staging/_expo/static/js/web/index-0009729e711788c28f013ca2a20b7ec6.js", "/adhan-home-app/staging/_expo/static/js/web/index-02fefae878fe6976f86654ac86006b11.js", "/adhan-home-app/staging/_expo/static/js/web/index-13745e8c5c75bdeff806658238edeab1.js", "/adhan-home-app/staging/_expo/static/js/web/index-1e66062a76fc4adda261696f19bf42ad.js", "/adhan-home-app/staging/_expo/static/js/web/index-20a87f5318f28d0f02ccb26aa690996d.js", "/adhan-home-app/staging/_expo/static/js/web/index-32e77dfc7f355ec570308c0c5b011037.js", "/adhan-home-app/staging/_expo/static/js/web/index-351348b12d7ed18956df50bce73242f3.js", "/adhan-home-app/staging/_expo/static/js/web/index-36ac8f1fe3a1e6dff7c4461e15e0b178.js", "/adhan-home-app/staging/_expo/static/js/web/index-4158eb4fb030ff139990008b53abf5f7.js", "/adhan-home-app/staging/_expo/static/js/web/index-4cd65673bb91486682e67b84f7fcd555.js", "/adhan-home-app/staging/_expo/static/js/web/index-5be16a4ca117f813afd881048d18dee4.js", "/adhan-home-app/staging/_expo/static/js/web/index-64ac80de6ec2fbc390ecfe2155ef8493.js", "/adhan-home-app/staging/_expo/static/js/web/index-7dd44bcddf711248871c33962b4796e4.js", "/adhan-home-app/staging/_expo/static/js/web/index-a667517ada4c07b018d7fb796a17e6dc.js", "/adhan-home-app/staging/_expo/static/js/web/index-aca0cbafcf05d59b0197e9b558226a7e.js", "/adhan-home-app/staging/_expo/static/js/web/index-b23b92e9c3b50b3a4b693c73f82be3c0.js", "/adhan-home-app/staging/_expo/static/js/web/index-c134f83d2e7bd153411b0cdd2a8e4409.js", "/adhan-home-app/staging/_expo/static/js/web/index-d4defd3fd6f1d26b5c463047dd3ecd0c.js", "/adhan-home-app/staging/_expo/static/js/web/index-dabce9a34c0a1da3f7d126a134143667.js", "/adhan-home-app/staging/_expo/static/js/web/index-e1f15acba0e2edd71dfdcc987acbb58d.js", "/adhan-home-app/staging/_expo/static/js/web/index-f25fe872b3f8635862f544655493b70e.js", "/adhan-home-app/staging/_expo/static/js/web/index-f7965658ba8f031471f78a4fd050e491.js", "/adhan-home-app/staging/_expo/static/js/web/index-feb65ae1cff54ad902ac12087da301d4.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-6859ff8a7ad01a24652c4e0cbabceca1.js", "/adhan-home-app/staging/_expo/static/js/web/ink-01402120a2cb2efa18f9a8aa4a5ea81a.js", "/adhan-home-app/staging/_expo/static/js/web/install-ec5a33a408db9c443d96644cb449d4a3.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-3ddd8815cd7c9838e006d90a71f61144.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-64355541d46aa196d466a07b103a5706.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-8f1213236ecd72981248318a306496b2.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-d91f798c4f2f72608190921d4f0b00e5.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-18b906c5396d88464067396fbabeefb1.js", "/adhan-home-app/staging/_expo/static/js/web/journey-c4fa4a2542007ad7cfa5f4617b67fcec.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-c2206d724e27b23568d91da2d3e5c8f1.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-b99de7abee5b83d7f431e108871ec447.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-65adb2da971d9d097fc541fc41f4631f.js", "/adhan-home-app/staging/_expo/static/js/web/kids-a772fe465a6a6f16df9131e7d787b451.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-7d74ef8d70d6555ff85f8884f92409f9.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-0da8a893161e47dd73d2cc0a7b400fc5.js", "/adhan-home-app/staging/_expo/static/js/web/korean-bbc0fe1e1cb216d5590b201e4181a105.js", "/adhan-home-app/staging/_expo/static/js/web/learn-84bdb8d047b0ba630c14af451ddb4a34.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-b6217577d90f6f73eaf7eef374807945.js", "/adhan-home-app/staging/_expo/static/js/web/library-6fcc41ecb1a444aa407b211b824dac14.js", "/adhan-home-app/staging/_expo/static/js/web/live-1f30f3643c17b4b880aa634cd396c5d8.js", "/adhan-home-app/staging/_expo/static/js/web/location-3cf5852a741a3392ee94fbb53bdfdb78.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-2a690c68683bcd809a9a1b0b530338bb.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-05bae65bd5e742571bcb88a345349b83.js", "/adhan-home-app/staging/_expo/static/js/web/me-db1cb4653d8a9499c7db33fe39bada54.js", "/adhan-home-app/staging/_expo/static/js/web/method-6693d09d36e405ee17ac007da655b644.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-289e8f79ff9f5489adbb868c4e0ef4d2.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-03f29dada4ba37ab5034bb4074d6d004.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-3defdf628acf6c2bf04af681a8b23cd5.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-2158ffc1503bf39b971d9d36df628361.js", "/adhan-home-app/staging/_expo/static/js/web/names-339d2f6808c803864ff6eb9265a9c59b.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-380d607fdbada07699584c00c02ed5fb.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-c509a082646858ad900e47a66677eb55.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-3729ca4532dc1d483d71ea2a1f3bf4e1.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-f4e36625f0b255da6be3bd08dd86bf50.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-b1b479b15a3c4be9af2d6378c712826d.js", "/adhan-home-app/staging/_expo/static/js/web/packing-14849738a4769978ff56a3c02d303c1c.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-2d495f4674179bceb32973be43668457.js", "/adhan-home-app/staging/_expo/static/js/web/persian-d7dd97d7eb34ec9d1e02940df17feff0.js", "/adhan-home-app/staging/_expo/static/js/web/placement-7bc2131fb55718af13b62ff9965f9586.js", "/adhan-home-app/staging/_expo/static/js/web/placement-b02ac4080664218de390a36fd5300cd6.js", "/adhan-home-app/staging/_expo/static/js/web/places-1c002a38c5677424a1a79e6812bc6e74.js", "/adhan-home-app/staging/_expo/static/js/web/plan-26af96720f65cc6b0d037f30450bf25e.js", "/adhan-home-app/staging/_expo/static/js/web/plan-889b1722f4f0c4e2a9659261e0e2a02f.js", "/adhan-home-app/staging/_expo/static/js/web/plans-6b493970133d0dfc437669801457383a.js", "/adhan-home-app/staging/_expo/static/js/web/player-4e94738d9d9a7329eb275378e821250e.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-8c39f86a08ffd1c996acd9781ed69fdb.js", "/adhan-home-app/staging/_expo/static/js/web/practice-4fb99fdaa805b27c00807444e6675e75.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-d6d87e82ab271b927ca77e5a8e70cdf7.js", "/adhan-home-app/staging/_expo/static/js/web/premium-214573b6d9e198a82449a28ef2a8a3e5.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-9760bc27c8686d3e2cf1b6a9056ede22.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-10ea1b4fc1147a8ace7e16c69096da03.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-3cad1214e056d2b6986a3edc87001dd7.js", "/adhan-home-app/staging/_expo/static/js/web/protection-4407cec4552d7bb186dc0109f08a6fd4.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-fc8848f3efaea7b16656e58df10b09ba.js", "/adhan-home-app/staging/_expo/static/js/web/qada-9829af41737e6c13bb395d796835d54d.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-baa7cf40c823c7c29cee379b9f13b927.js", "/adhan-home-app/staging/_expo/static/js/web/questions-7b22028ee2ac247f837c97dbf12e42ad.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-0882bde77c52b60944ad9a0878186f94.js", "/adhan-home-app/staging/_expo/static/js/web/quran-d4abd810ec30e7a0daba0573f913b75c.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-57b1a178676e5146e4a8ef8f59f29a52.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-05abaf8952d97189d663fe35686b673a.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-da49afaf5413b7d0fc6517750cafa99b.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-7b6d74acd5d2be2508a3264b1168d5cb.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-02c6792e9274fcda2f14be4f1bb4365c.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-07a6cc85d1c3c073f31541c33bff5328.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-8bd6f82bc6bf231c5c96b5e1d3759f13.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-53857849f0f0b5e7b13c6d4058d74a56.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-c9a3af4861ef666769099ecf02e7b17b.js", "/adhan-home-app/staging/_expo/static/js/web/record-3c2e7ff9d598fac8499e94596ffc1dfa.js", "/adhan-home-app/staging/_expo/static/js/web/relief-50a20602746d09748aab1c6b01fd8d01.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-1694c91853f8efb495596d2c95e81047.js", "/adhan-home-app/staging/_expo/static/js/web/review-0a223689c9e969dc9d60d7fa3804a50e.js", "/adhan-home-app/staging/_expo/static/js/web/salah-b340b67a7ce58ad4d26fe63dcb3ebe7e.js", "/adhan-home-app/staging/_expo/static/js/web/saved-6ea7af783bb35c14811fc59bf2d612eb.js", "/adhan-home-app/staging/_expo/static/js/web/search-25a51b599351a1db700f5c1df2cf00cf.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-c9919ca83573854990f7fd527155dedd.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-1534dc868e00a6b6433f1c744d3fc6f6.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-91fb9917301b57a087780d0ba2aad87d.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-0f7af8433d6070ac78cb7a047af4f89d.js", "/adhan-home-app/staging/_expo/static/js/web/settings-fc7e95fab3df094e3af4988359318dd1.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-b8d763c989d1542d894a2bf47420e525.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-d4896bac11186e03754ddf7b5bdeada1.js", "/adhan-home-app/staging/_expo/static/js/web/signs-fad2ba33bf451a6a6bfa3732ba276f9a.js", "/adhan-home-app/staging/_expo/static/js/web/sira-e80049127f44487fe4e2fe53d890e017.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-88a162d2bbc4856096ab2389371c20be.js", "/adhan-home-app/staging/_expo/static/js/web/sources-d7aebd946771cb78e35cb1004704973a.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-0e21fabaecb5562a27cda9dd2e06a55e.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-5544d90ca732dcbcc96d9aaf3a236175.js", "/adhan-home-app/staging/_expo/static/js/web/spell-3da224fe30fa15baafdbdf4a6cb654c8.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-d8220bad5c159093d071c7676a7128e0.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-01a183b5df70b17393c0020018fd83e1.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-018c02c04c4b1c68997c54de2d2f1dc1.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-d7c28493fffb4719fb434f9737857eba.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-b1ee4ea8fd5686c2477cd6f694d4890a.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-cff0e132fef13dd03caaa66f8487aca1.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-e949988df5231241f810ca714172e599.js", "/adhan-home-app/staging/_expo/static/js/web/ten-9aefb09ddcce9dc867555b5e5b39f302.js", "/adhan-home-app/staging/_expo/static/js/web/terms-0316dcc1846b392bbe96b87e4c56ca2f.js", "/adhan-home-app/staging/_expo/static/js/web/today-ecd6967cd73c77e7db62ff35b407fd06.js", "/adhan-home-app/staging/_expo/static/js/web/tour-832f67b777f8cc500afc26d5f118cb69.js", "/adhan-home-app/staging/_expo/static/js/web/travel-9cde9017492306b27802622768a99c3b.js", "/adhan-home-app/staging/_expo/static/js/web/trip-c0a863f38612cd436643e371fb422865.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-197f0b1881bdef24b76895d4c50fc790.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-16982b4ee38af8bce01500d44050f773.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-0edaf55cdb7019a30abc0fb5a60e971e.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-292acdfdf7352ca3a09b85ab0fba6ecc.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-d7e94629f39323b7041186e6111ddfb9.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-467a98cd542b98c3830904f1f6973919.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-fadf94d8c134493fa02168f94feb910b.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-b1e4e83847b8aa756e179013d21835cd.js", "/adhan-home-app/staging/_expo/static/js/web/visa-ec125a54eddcdc9d476a0962e4724624.js", "/adhan-home-app/staging/_expo/static/js/web/voice-264852b7ac5f2c0c629ea497b4235c48.js", "/adhan-home-app/staging/_expo/static/js/web/wake-a6041277f50e27ab9c28d4971771e14b.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-671f7fc1e30a56ccaa3092d000f09891.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-4df21aa2483626a628b418417a389547.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-98f6b7bb4d3acee568e82b25deee102f.js", "/adhan-home-app/staging/_expo/static/js/web/women-8914bfb777609270e3fe8f49b5561849.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-284c4c5a70bcdc51920fe3d286c19641.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-eec41a2dc3627d4de299422fed37191a.js"];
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
