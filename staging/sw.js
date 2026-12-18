// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v177-v178-rc10';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-62c3c0f2cbe1a8711f09e4ca0e10e171.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-1af16f53f05073906b6254f9603003c1.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-4e6be435e14680748181e8b2a086f48c.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-b0d412c11287d1dceb2ef35bae68855b.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-d039a2892e6c6856666d08aaa063cd77.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-136171a1a094ffa45fd5e579bab09d17.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-1f3d56211727bcd2882deabd092bce77.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-3c7932aac32a4733b2c7deb443cfe838.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-40381fb259510935a968cf1185e6ed7d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-403bfe3463cb2697be8b1be106b8bf34.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-4eeb581a405463975613c2601ac1893c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-58fa622dbe274c361d4d7e7d8c536b0a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-5f261ca1870d3e305ef9d25050dafde8.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-74ba39fedb39c346494ec0c9fb920957.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b780848a6aa454ba12669120ec040bea.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c88c3573a8b1e467b1f142ba5bdf397c.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-680278e9ae41a7318d43e6a2f93eb832.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-50acb7882c03f504de10a18f79838af5.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-28cbcdd5d11fbb28995937ea71fb6b63.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-b4150f153c4afea2704b81d57398db50.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-f3885101cbc12349cc47d12f3775a321.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-bbdee7d8b2adf67be2d9c3beba5d5572.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-df5faa143fb50586477ceb9b463c3778.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-10adac70b7b296eae18f92e2d9194207.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-2c2f2f63b3042e58122bb2a51d6beb74.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-76ddb82101b69fcc2ea75d3d00db027d.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-cb5e6d29c466e6e378bda2b28a8f67a1.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-d6cfa67e39243f1467de119ad1d61c83.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-ddec7e290b70f07c57e5b4f504415673.js", "/adhan-home-app/staging/_expo/static/js/web/__common-599140ff1096f4bf7186ab0bea731147.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-5de702d61d4e96b46fbb953b174517d4.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-ff236f7ccee868f9b9c997beb455125c.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-a9a9f6c1cab2697ba84e474fba62ddf1.js", "/adhan-home-app/staging/_expo/static/js/web/account-7170c4c33099756a338f8f5168dd2c3d.js", "/adhan-home-app/staging/_expo/static/js/web/adab-97cd573f1caaa104ba721d6160626eb6.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-91dfc20344388f267a96928c03fcf92f.js", "/adhan-home-app/staging/_expo/static/js/web/admin-f513f6cae1f0951873b3f0406448ae72.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-c3aacd31abd4f742828632ad5bae6857.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-330b0b475f534ba20cc2d2f192c9326e.js", "/adhan-home-app/staging/_expo/static/js/web/ask-8e725aae206357e06f85576a0e28bd32.js", "/adhan-home-app/staging/_expo/static/js/web/audiobook-5e1818f8f50e95f2d85fafeaf8bf9aa5.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-e9c922e9ac00a5d6eb7d8cd7351cf10b.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-7385149fb21b0b509fde1d7be1ff96f1.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-043e8f51814eae3d0ca7373eef9b2061.js", "/adhan-home-app/staging/_expo/static/js/web/book-38e34eeb46b4aaff11622f57487e1e11.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-37a4285c3b2480404c3d860c5c9fd6d1.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-acfe607404acb5117c94ac18e89d0336.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-531d7aaeecbf903fc6c8191742cb04e7.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-e79ec7d5ca129a5977d8092d62ee89d4.js", "/adhan-home-app/staging/_expo/static/js/web/chat-e7adb181b0b3c28add33f2d263f61471.js", "/adhan-home-app/staging/_expo/static/js/web/check-10ee755fef48171a0f81bca12fd1d873.js", "/adhan-home-app/staging/_expo/static/js/web/claim-5bc37500011d031a15edd0d95f5e93d1.js", "/adhan-home-app/staging/_expo/static/js/web/collections-e91a7bffe91bc510c2e068b32e87e716.js", "/adhan-home-app/staging/_expo/static/js/web/companions-177f79830df29bf1f76288ace394968e.js", "/adhan-home-app/staging/_expo/static/js/web/consent-955d27bc2e1ab20e8490fe67fde17837.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-cba35f04ffb349153e5f3d67b4b034a2.js", "/adhan-home-app/staging/_expo/static/js/web/costs-fdb5e02ecdc9d268eb2f76859c2c3724.js", "/adhan-home-app/staging/_expo/static/js/web/counter-420f592a991b2e61fb5c8cbe24a6603e.js", "/adhan-home-app/staging/_expo/static/js/web/dates-63d0c4cbc902d649942e39e1f9505cea.js", "/adhan-home-app/staging/_expo/static/js/web/detective-c1393bd7a0e871c854b8454965e12eb1.js", "/adhan-home-app/staging/_expo/static/js/web/dialect-a65688b492ea1db7c2c0b722a5658d26.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-11947cc2fd8041f17fcbae34ca0ea9f6.js", "/adhan-home-app/staging/_expo/static/js/web/discover-5e133543c2f6201e671eaeb74004e452.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-3e06c43da280a90ef3b2254b08eef603.js", "/adhan-home-app/staging/_expo/static/js/web/duas-8130e7bfd07192747bf41b1fb3767a63.js", "/adhan-home-app/staging/_expo/static/js/web/edit-3fcbefd79d00c8dc19c9567ef688f975.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-fc74eccd72220b5f1b185847960892a6.js", "/adhan-home-app/staging/_expo/static/js/web/entry-26587c732ab16d43a84c39aef5da18f4.js", "/adhan-home-app/staging/_expo/static/js/web/events-6a3d75addf23b027c1002cbe73018de2.js", "/adhan-home-app/staging/_expo/static/js/web/explore-f8a12c8acea2dae68c6bca06e806ff41.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-094b91a5b0214c0deaef30d843a7e57b.js", "/adhan-home-app/staging/_expo/static/js/web/features-e5f6de5fd377d5e3a5d85f20db4eb89f.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-78a5cdd765fd12629304a2197a305c42.js", "/adhan-home-app/staging/_expo/static/js/web/flights-19e39b014b7ea80f7be1470b094449de.js", "/adhan-home-app/staging/_expo/static/js/web/focus-42ada72017b40e99cee6cd2b379107d3.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-e796cd5845624b2c9b76defda243e299.js", "/adhan-home-app/staging/_expo/static/js/web/food-03ae0e4741912b919adf64357cb17459.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-4b24b0a7f1beacdfe04162c2df2f94d6.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-21f8fdbd37e0b969d56296f3feb77169.js", "/adhan-home-app/staging/_expo/static/js/web/french-8becc5b7d1ff67fc423a165f1a93c0f8.js", "/adhan-home-app/staging/_expo/static/js/web/garden-f31f06ec99c0f50868e3b387ac046c35.js", "/adhan-home-app/staging/_expo/static/js/web/german-ea755f54b51627921f152ac00f46982a.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-24fabbe08b846fe4fcfe0c7eae21ecdb.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-7aea65e55a0c5d54c0d9a45fd5c86610.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-lists-3d41a40a15b792140216b7a08b846da9.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-b6d7b57ba1c95070ad9b76d9d231df4a.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-bf7d9d6a41be5f2785e837dacc8939b8.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-f21f44498590fd9ae65a44a65e372dcf.js", "/adhan-home-app/staging/_expo/static/js/web/halal-73888fdfb55f823249bdd1626aa5235d.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-e0e3616d51c94d4fc92164bcae618d34.js", "/adhan-home-app/staging/_expo/static/js/web/heart-4d18189d332d5912412eff1ac0c2c58d.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-58aaa26322f6afc658065040ccc54f50.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-93f94f9f72422c967b65ac3013208baa.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-8e38c9dca6a9fb079cb56b4c373dd84d.js", "/adhan-home-app/staging/_expo/static/js/web/history-c7032dcd9635a837780f785c81a9f58c.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-e84c32c5c734d584ffcbbb0033216b8a.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-eee492403079a05f70d71fe07508dfed.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-3df0d5f49a9a7a9e8fecc2b47e34aab2.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-271cf8be8552962e4eb1bd15d5cd5ddb.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-0045c09dd5030918d52aa3bf1ca4706f.js", "/adhan-home-app/staging/_expo/static/js/web/index-05c29543f8d76a7de14222768a73e91b.js", "/adhan-home-app/staging/_expo/static/js/web/index-0ccdd98f4c42ed67332f3e82cd63a686.js", "/adhan-home-app/staging/_expo/static/js/web/index-11a114b31e2e8554fe8629a1542d1c93.js", "/adhan-home-app/staging/_expo/static/js/web/index-17b066280d3ebbb1e78f1108c319e50f.js", "/adhan-home-app/staging/_expo/static/js/web/index-2de6c8bc1d5f8423e70bd34443a9b05d.js", "/adhan-home-app/staging/_expo/static/js/web/index-32a5125f75157c2a6d81d1086e876d97.js", "/adhan-home-app/staging/_expo/static/js/web/index-374c6b99ae79f75b7b3097d196ae66a1.js", "/adhan-home-app/staging/_expo/static/js/web/index-4374376a93d3bb3bf6b1f30c0e704f70.js", "/adhan-home-app/staging/_expo/static/js/web/index-4853e7782e0083f4476e1d11c0bcd11a.js", "/adhan-home-app/staging/_expo/static/js/web/index-4a4578f6d1d039bb88984df1151f1aad.js", "/adhan-home-app/staging/_expo/static/js/web/index-4d9a0533149c8ece9c08c35a61849ec6.js", "/adhan-home-app/staging/_expo/static/js/web/index-6813840f5da7171c44f5a92f1b69704b.js", "/adhan-home-app/staging/_expo/static/js/web/index-70fd0c89c9f4ea8e61d3586b9c47e7d3.js", "/adhan-home-app/staging/_expo/static/js/web/index-7dd8ac8e47ff07ff9856aaf7d3f309e8.js", "/adhan-home-app/staging/_expo/static/js/web/index-7e504fb26353e7ff1e8f2f0e7fc4797d.js", "/adhan-home-app/staging/_expo/static/js/web/index-87a76ede49c1ebc9a9625222a43ba18e.js", "/adhan-home-app/staging/_expo/static/js/web/index-907ff29825b94c214432904501644bc0.js", "/adhan-home-app/staging/_expo/static/js/web/index-9793ea81f507db7395fd72e205fb36e2.js", "/adhan-home-app/staging/_expo/static/js/web/index-98a13201b54c56d6fc50e6ab8320c9f3.js", "/adhan-home-app/staging/_expo/static/js/web/index-a5534614aeda47531c238c8d9f8a9b27.js", "/adhan-home-app/staging/_expo/static/js/web/index-c69706586014929ebbc1f053e25f9d8a.js", "/adhan-home-app/staging/_expo/static/js/web/index-eccc04a146e717d3004abb5bc2aa57b5.js", "/adhan-home-app/staging/_expo/static/js/web/index-f9b44e769ffd18e212c7406131ba2cf8.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-4eb42942111113c3c19070338debae8e.js", "/adhan-home-app/staging/_expo/static/js/web/ink-8a7d9120fe5f22b6fcc863c3bbb2abf6.js", "/adhan-home-app/staging/_expo/static/js/web/install-f77d8678779f3bdffc2893a3047c1ce6.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-10e4f246b6f24d3f9cd4a600c91b0e6c.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-59e802ef7799141f0e4cebb8e1c30865.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-7cb5764b56bbd34d202f8ae1d3960c88.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-7352f0be3454d615690d96f4e25a2229.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-963dfff0b670f4955167a9682a7d26b3.js", "/adhan-home-app/staging/_expo/static/js/web/journey-65685c410ad9f42eca6fa62d9dabce00.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-dbbaf66a576f0d830cb9dd10ff27c1d4.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-7f8a09bbf32cafe95ebb3180b577a018.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-33f414f04b56fb78621e4e184df5a204.js", "/adhan-home-app/staging/_expo/static/js/web/kids-6cae12d51bfa4c12689c84b56a6911cb.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-d4ad0996ef4532a49ceae3a870584ee9.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-bc397b9f5f2467c86f3774f46635a4d4.js", "/adhan-home-app/staging/_expo/static/js/web/korean-f13a381f1a565f976d6168c4f0bbf9d0.js", "/adhan-home-app/staging/_expo/static/js/web/learn-11a61945cea6f6e4c20dd16d02791599.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-ae3d8ff3e3a76affee2e21f6cc43bef1.js", "/adhan-home-app/staging/_expo/static/js/web/library-56f5504f2ad1656916a45b5c3c9866d0.js", "/adhan-home-app/staging/_expo/static/js/web/listen-b1f59ec2ab924834f9dfa13f690b8aec.js", "/adhan-home-app/staging/_expo/static/js/web/live-fbfa466ebb2db4d276c9adceb74c68c7.js", "/adhan-home-app/staging/_expo/static/js/web/location-c44eb528a24932f019d5d4a56d19b6ef.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-f508acd11fea58cbbfd998ab01d1d3a5.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-d57831d7cd7bf87ff8f0705afbf65ced.js", "/adhan-home-app/staging/_expo/static/js/web/me-8541eff5c3fd95ec4fd0132e36075537.js", "/adhan-home-app/staging/_expo/static/js/web/method-6c88c299e3ddec6ec91c5b0ab600d8d7.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-39e123924a0ed1505a37f449ed01bef5.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-fedb609fa4bb92655a3fa97f3af1240d.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-15ee36b16f812582976fd5a9c334d233.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-d8c5386af1c93fc4f5cee11811658d1f.js", "/adhan-home-app/staging/_expo/static/js/web/names-48f3b6558b98f977663d971085b2bf54.js", "/adhan-home-app/staging/_expo/static/js/web/names-666627bed28a4083cc0998673a322c24.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-6e3b122c6f10da886c97ab19009007c8.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-7bbd5e283d368ed144b73dcac94f567e.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-55ce65e52f2f887a53efcbb365179686.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-5918a7326e634a0398cd9de979f9ea50.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-12ec927894e009c5b5003446fc2d3a4f.js", "/adhan-home-app/staging/_expo/static/js/web/packing-bc4631dfc9343d6c76c5f42005b7260d.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-f5f8652e08ccd000429a745db015dd37.js", "/adhan-home-app/staging/_expo/static/js/web/persian-9c9a1cb67e80f33915721b577b71fbef.js", "/adhan-home-app/staging/_expo/static/js/web/placement-2ead3872b24d8e5b9debe9b6e4ac0e3a.js", "/adhan-home-app/staging/_expo/static/js/web/placement-3e5d6137e8ea0e0d8b741ec2428f7226.js", "/adhan-home-app/staging/_expo/static/js/web/places-3a95489f66e630006e0eb8fc65742fe1.js", "/adhan-home-app/staging/_expo/static/js/web/plan-2e18628af8967babef881a569d820558.js", "/adhan-home-app/staging/_expo/static/js/web/plan-ce92bbde17f6758a49e751ce5eda644d.js", "/adhan-home-app/staging/_expo/static/js/web/plans-1269e71c8494fc1a1e43e41fa43b9fb6.js", "/adhan-home-app/staging/_expo/static/js/web/player-805aaa550d3b0e071741322e900e5640.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-e7c3a10652644d2ebaf67ef6914e75ba.js", "/adhan-home-app/staging/_expo/static/js/web/practice-bd67ce397b592f57128d2fedfa3ec827.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-7c77d48e27b7ce99d374183a6815926c.js", "/adhan-home-app/staging/_expo/static/js/web/premium-9b70587c3944edd60dc88ec296b2c32d.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-50f9511dd9ab47f180e4fb6e3cba7f10.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-b5224717fb13afdef2f03f5e7f961171.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-d96dffae69c95348363365c220e26d48.js", "/adhan-home-app/staging/_expo/static/js/web/protection-fdcc27ea0cadee70f6a9936d457d9873.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-66508e29d69edf520d84d1bdc0c6073d.js", "/adhan-home-app/staging/_expo/static/js/web/qada-64b4cfa3e30ab7f4f14d178d83d0cb50.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-a235ea8327b90dd7478bf83e1b9ac510.js", "/adhan-home-app/staging/_expo/static/js/web/questions-3f5575be1a8fbc1376aa30860fad3614.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-86e718fb180f6f198c709cb9b9c1fc8b.js", "/adhan-home-app/staging/_expo/static/js/web/quran-c6ffee312d4d26afa09d4be5d848192e.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-0f463738ed1dc5031e6c330b60abb414.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-ca65a360a6873813e97f9317309319d4.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-16cdf7bbb359d1f17c8087cbcb95d1ff.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-10f28902eabdecd404e2e65fa6d87ddc.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-08be2808f5ae1aaa1e08b72641ea9718.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-ac9f8c9c57705f373a91b8dc9392fd74.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-712a9df1a796edd775e98a93536e7045.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-655fcbe6d3e9af29bb72769edd75672b.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-b7ee3cfa0f2c83c4a11fb00a25f55e32.js", "/adhan-home-app/staging/_expo/static/js/web/record-735ecf3e8b29168b8d60d0ce8a21819a.js", "/adhan-home-app/staging/_expo/static/js/web/relief-592caeea711fc792ed4506a0aac11846.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-fae2042d8c316cc8aa59a259be085059.js", "/adhan-home-app/staging/_expo/static/js/web/review-581921d8039c2ef51c2dfed0105bf9a7.js", "/adhan-home-app/staging/_expo/static/js/web/review-6217a1adbd74b3061f1b1d454535ce87.js", "/adhan-home-app/staging/_expo/static/js/web/salah-47f3a0ac254ffe17f0c342ed38b607c2.js", "/adhan-home-app/staging/_expo/static/js/web/saved-82971a140d3f69f334ad25e59d881842.js", "/adhan-home-app/staging/_expo/static/js/web/schedule-ff3412f34206ab42bd892a33bfdb3004.js", "/adhan-home-app/staging/_expo/static/js/web/search-297505d9f7e2b9555c339d60a56d7eb4.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-c5d8da01685959997a4d683cd10b54e3.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-f5184151b913ba648d6319cb5f70e562.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-8f9e30fcdf074f548999d268d5d4fd2f.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-a53470dc118cd81b6f9410baf8acd243.js", "/adhan-home-app/staging/_expo/static/js/web/settings-9eec6c1b1678bfa972e45ceeb4134955.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-e8042084493b61f287ab8b2c378facbf.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-17d7d474a9eb722ab45c4fac4a46110f.js", "/adhan-home-app/staging/_expo/static/js/web/signs-a3303673643a6b9ad4337afe9ae8ee07.js", "/adhan-home-app/staging/_expo/static/js/web/sira-7e8f0b598c26aa2b42f4c2f6fc526c1e.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-16f910e3a2e4dc8a94ad07ee6b13a5c8.js", "/adhan-home-app/staging/_expo/static/js/web/sources-51d8e866d30f71c52bdf88c272318ccd.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-fa891786e302b9cd2c6cd32d999b3520.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-7c8476d6f6f150da638060c8400a3639.js", "/adhan-home-app/staging/_expo/static/js/web/spell-b8e62f9455246a0712f70206022a7b3d.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-ce78ffe91e4accb72e534b3733b96a2c.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-d18f418675d0bfb47b29dc9dca31deae.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-40f18b5ab34093e0a09490a0a64a50de.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-59fa8c86321dbac6a73d43de0dd2ab1a.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-d103841f373d6b53e311ede3694eaab7.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-287173c86759c61ff4221d4234b502f8.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-b16971ab90d97c6f62bf2359a66c3417.js", "/adhan-home-app/staging/_expo/static/js/web/ten-5c109dfd75bfbd7a63ed8c0708f93522.js", "/adhan-home-app/staging/_expo/static/js/web/terms-b5fd9582079b67ea518024c8fd658236.js", "/adhan-home-app/staging/_expo/static/js/web/today-cc2ef79ccb8e8134c9937865b1502cb3.js", "/adhan-home-app/staging/_expo/static/js/web/tour-ba084f59fea9feca29d2729f7fd7130b.js", "/adhan-home-app/staging/_expo/static/js/web/travel-ab4ea984311efa6825ea51be98d83ca2.js", "/adhan-home-app/staging/_expo/static/js/web/trip-6b943336fb3770f308a0ea953132f81f.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-c44b6a1e3cd40275b9f8f949f16f9541.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-9144b7a014d7125c41afbc5bf5010d3d.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-7addbef2b46dd6b4153e3d9b028a7da7.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-call-3cf1adcce6c5fb904430f02da8d01e95.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-8d3364a41f8e3fe37fbb1f2bb293ac71.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-2fdd28c2b4a0e757d6aebcf8a7bd5ffc.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-50ca91ff2019df2a1bbf51230d79dc12.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-ebaf9573eed95675480bacaad557797b.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-8ef145c2a6d19a5248c18369e59d9dcc.js", "/adhan-home-app/staging/_expo/static/js/web/variety-39514d4a0df6182c64598cdfa98b4b38.js", "/adhan-home-app/staging/_expo/static/js/web/visa-09a935b60e3f98e36206b162bfbe2df0.js", "/adhan-home-app/staging/_expo/static/js/web/voice-915fc442ab3d6a4a9bc397205eb8505b.js", "/adhan-home-app/staging/_expo/static/js/web/wake-9cf66f66110767a30ac8535d2d1f3d16.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-c97b8f7b0c806c9a06e14ce0e1d53479.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-6dafce4420c2ee0013753e39a1aba58a.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-b58e1db40aa88cf0a01bcd4d8a15f407.js", "/adhan-home-app/staging/_expo/static/js/web/what-works-fed09002695798b30149cebc19c20129.js", "/adhan-home-app/staging/_expo/static/js/web/women-bfdb10c0d2261aa37eb0f7f9d93f7ed1.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-9cff60d7999d948f2ac79ed7c698a0af.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-a2e1b1f287e4f2819a2439a37c20de2d.js"];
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
