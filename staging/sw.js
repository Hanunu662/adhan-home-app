// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v170-rc1';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-b3208210617dad175642f6a3835742be.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-b3b445fba3a440cd418a4956495da7b9.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-27ee564e887f8feb135f364939d9c35d.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-9f728c74a3e85a0d030975be251c2210.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-0ad3fd8b8457076b2f8dedab7dfcd2ad.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-00c3044d94417d29577125a49d6a5c60.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-01d31057178e03054cd4b3c8e7a354a0.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-0c5a88139a5c5a25b4fb6681357af898.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-133e5c6cdad06433011d74fd10f7df97.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2040cf84eb1a633eebb0da46440e41f3.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-4942574f2ac99772b01da3ec6c815285.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-4ed72854fd31813919eebd2a01e77994.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-8bd0b88066b0959d23409211a35f6b4d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-9fb0379a0aa0a232175f0f8f3f896979.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-300f2d465c3f70834e432ad1bac68ce1.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-160c204ccc7199d8eb80391be8a00978.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-0103f07983a4efdea8f267d491e358d3.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-2c1d0d1ec6885d2c580a5947d6b672a1.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-4b58ce4f5abda0b3d7ca7e2982facb94.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-5dfa42ea7066a20638a47a2778334586.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-70b9539e4be2a36aae85abe931cc4d10.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-54545f5b39ba633933463a23a3dfff19.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-0978e98f55352b9487b5d3cb0aab1aea.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-7a8720be0d0cfa9df801ea9da1504101.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-9cb0a567e0c6bdc75ae11e8f5f246c6c.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-e16cc323a9ed25a7d4f4737dce8ee2ae.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-f9fc45a5c56f527aaaf816c044770550.js", "/adhan-home-app/staging/_expo/static/js/web/__common-b65598809866a7565a1f54fee2a7249f.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-b28d903912ee95edd00d2acd4deb073c.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-d69d0e24ff52a1b4a1fb5fbce502aa26.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-b78e8c2ecdd939bc405349b341ef30d6.js", "/adhan-home-app/staging/_expo/static/js/web/account-52735020d21a567660ceb099130d54fd.js", "/adhan-home-app/staging/_expo/static/js/web/adab-09523ba83fb94fac0d5e2794f913c48d.js", "/adhan-home-app/staging/_expo/static/js/web/admin-e7d8b61ad43ab62e08a61542f553df5e.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-8ade43de3c824e5106ccacf23b015e74.js", "/adhan-home-app/staging/_expo/static/js/web/ask-d7f27609c960fe5f44c070df6d884d9a.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-55b6a644cdc31589994885701d6bbdef.js", "/adhan-home-app/staging/_expo/static/js/web/book-8c0efc5c06e37aff145f4ca855434d02.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-358316bdb83b477459a8fc5cf12c4bde.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-b4e93f807732b43e98dd46dc8f52fbb7.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-ec7d8a3281cb309f410037e705a465dc.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-09c1b504cda91586d0ba96f6785826ff.js", "/adhan-home-app/staging/_expo/static/js/web/check-c27221b07af59875173565aa2941f794.js", "/adhan-home-app/staging/_expo/static/js/web/claim-1f714bfae8012be8fec2d4b91ee06010.js", "/adhan-home-app/staging/_expo/static/js/web/collections-4865219c08f395723e6adaf335da2208.js", "/adhan-home-app/staging/_expo/static/js/web/companions-2a641805f2298cf8faaf0db4f2e87b2b.js", "/adhan-home-app/staging/_expo/static/js/web/consent-0702546a82fae6bfcae7de604c3e60f7.js", "/adhan-home-app/staging/_expo/static/js/web/costs-9d434023873dd738ff868620a945f3fd.js", "/adhan-home-app/staging/_expo/static/js/web/dates-c4db6d23cabb48490916f8d9d2886080.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-fbc1a4a17ed6b87604556770a52e1a32.js", "/adhan-home-app/staging/_expo/static/js/web/discover-ea2ee2bb0b8cd35bd402086675a5a776.js", "/adhan-home-app/staging/_expo/static/js/web/duas-e29b5045280ab1b7d8d34fefe0d92099.js", "/adhan-home-app/staging/_expo/static/js/web/edit-968fa35e2a726f01851595af346a411c.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-9995d66e82eb0d47cfe063876ded59ae.js", "/adhan-home-app/staging/_expo/static/js/web/entry-6a8a8e1717ac5b682ceb544c7983f97f.js", "/adhan-home-app/staging/_expo/static/js/web/events-67c29ba9ee9c8bb3d0c4503075d150aa.js", "/adhan-home-app/staging/_expo/static/js/web/explore-a7879c2edb2acf804cd59c00ac0cec44.js", "/adhan-home-app/staging/_expo/static/js/web/features-4e963ce2eff6d78772ff53e052017075.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-c1e34c91a742d2a3a50b8ceb566b5540.js", "/adhan-home-app/staging/_expo/static/js/web/flights-d57cb4b04bb146b7a1726c4835f7163d.js", "/adhan-home-app/staging/_expo/static/js/web/focus-3abdce5260e749620b22b982280cd43e.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-f8ba3ec57845227162b5141c49f23b88.js", "/adhan-home-app/staging/_expo/static/js/web/food-f1eac5d5e63ecabf1cfb48e2872f37f7.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-bd0dd2f29ec989b42949e372756ebc94.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-e69cc91102e6598b123c2a43440c8453.js", "/adhan-home-app/staging/_expo/static/js/web/french-7503052c72bae8dee88788f2a403a551.js", "/adhan-home-app/staging/_expo/static/js/web/german-8633cb99034ea68c047de7ffdc7165ac.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-d28c748e1b40f62bcbb56024f367f241.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-5098b84e6481571486a718eb10d7dd6d.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-8f59075243f4bac9103c72471258928c.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-4b3d405026c82ba889e4d42e9f7b06eb.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-a78cd9ccf74a4691b587feda65a4f79b.js", "/adhan-home-app/staging/_expo/static/js/web/halal-c6bd9128dacb6862a7aa98bdb81f641b.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-9ba94d517407f030a4198e2aa2a9ad02.js", "/adhan-home-app/staging/_expo/static/js/web/heart-7d670738136cf03e3fc7c578019f3a4b.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-ac4b3344cd96598d3d17328bd7d178e6.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-3ed7c44125a6dc0cf995bd3df6e52f66.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-d6aa18e84e5612c6e95bf850fc22108e.js", "/adhan-home-app/staging/_expo/static/js/web/history-feed6914cee063570bc737c5c2e85f9e.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-06d250fc0840f96841ebdc55ef3f3fad.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-9bc876ac3115150086669c9bfe1a4f57.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-af5ff1e6f2091b556a0bdb9c9242b163.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-60178610da3afc7a8361529d46e684a6.js", "/adhan-home-app/staging/_expo/static/js/web/index-0f4fdcf3e70b67973808e7bab936cc4e.js", "/adhan-home-app/staging/_expo/static/js/web/index-139324fc2f2db7c89d20202eac21239c.js", "/adhan-home-app/staging/_expo/static/js/web/index-206d6bc40ee172bbe3ea91cc9787408a.js", "/adhan-home-app/staging/_expo/static/js/web/index-21e3209806f66865c93d7d34f6c167c6.js", "/adhan-home-app/staging/_expo/static/js/web/index-2bc80b83aa2ae8b3bccee0dce4767bfc.js", "/adhan-home-app/staging/_expo/static/js/web/index-2e915e387db8c861ff07a54ab4ad4e73.js", "/adhan-home-app/staging/_expo/static/js/web/index-3fd1d4231046f102dfbfe872ea8f2d9f.js", "/adhan-home-app/staging/_expo/static/js/web/index-67434c6e218928181ed3f3eb0d1e7df0.js", "/adhan-home-app/staging/_expo/static/js/web/index-71df86d7f7a57dac115d9ef0c3d0dd08.js", "/adhan-home-app/staging/_expo/static/js/web/index-7b21f3f35d9d6dfbed52c5ac4edc250c.js", "/adhan-home-app/staging/_expo/static/js/web/index-7ddfd3c453323378e3e1cef5e5acb041.js", "/adhan-home-app/staging/_expo/static/js/web/index-965313f5cfa7f14ccbc783708e9b407b.js", "/adhan-home-app/staging/_expo/static/js/web/index-a40a92d6b1e0bc82c68c9897c3e04bd7.js", "/adhan-home-app/staging/_expo/static/js/web/index-ab47f3ebde0c426c299e9799d30aa587.js", "/adhan-home-app/staging/_expo/static/js/web/index-b262acf1e313d57ce7e4e808efe2603f.js", "/adhan-home-app/staging/_expo/static/js/web/index-bab38a10de4f764a59a52968e0f70b08.js", "/adhan-home-app/staging/_expo/static/js/web/index-c0c9fd6ce85b29480f80acd7b3b91f04.js", "/adhan-home-app/staging/_expo/static/js/web/index-d4988b12470352cc57be7e0430d77420.js", "/adhan-home-app/staging/_expo/static/js/web/index-f38b9c84e00d6de4f9bb49049d625094.js", "/adhan-home-app/staging/_expo/static/js/web/index-fb5f3a4e05933ea641df206c8f007d84.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-69c975e4227319212c836a91a021df91.js", "/adhan-home-app/staging/_expo/static/js/web/install-262b5234f8304571789b90efa81ee018.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-0ce62b49ba515990e63935dfcc1ea809.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-d4b2fc21d5dbbb678ebbd06c66e53ebf.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-f7a97469351f533f0951cfd7b3cfdb07.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-d6c31e32156dbd64c9816e46a5dd99f8.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-5365538f5430a665aa6a07a7090c08da.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-da9eabb91a8419e4e7460f5370936674.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-9434a6e6ce0333fffbbddc40b38d09a4.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-c6010d668a28a2e9a9ea968fa2e08a15.js", "/adhan-home-app/staging/_expo/static/js/web/kids-0ac023f4b8b4b76799bbef2165df90f6.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-56a246dfb53c3e6ff7ebcdbe32af9700.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-40cff83040cd17caa34e192e65d419f8.js", "/adhan-home-app/staging/_expo/static/js/web/korean-455cf8af6386d9fec71f000889feda94.js", "/adhan-home-app/staging/_expo/static/js/web/learn-b458dd9347e71123c90fe28f058d59fd.js", "/adhan-home-app/staging/_expo/static/js/web/library-01c32d0c535d412b74814472c5e2c4f5.js", "/adhan-home-app/staging/_expo/static/js/web/live-564b6236ff7f07c349507cb325ea8b54.js", "/adhan-home-app/staging/_expo/static/js/web/location-cac12473e01225d25bfb9a88c82b1818.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-6f426298edb9c2ce7e8801be49790c3f.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-cc30aa55b860beda26c492d52d3189ac.js", "/adhan-home-app/staging/_expo/static/js/web/me-4c65f4c2f16bcc6f40ed73634e79c1d9.js", "/adhan-home-app/staging/_expo/static/js/web/method-938d95bbdd091258dc44a5eb365fb6cc.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-4307026e2e499684939094ce1e6b324e.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-a24f1342a7de7bdb99a47b5064bedc28.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-8e8d9a5041430c0d357a5170fd7db0d5.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-51be523afe319d5fa0aa781f91f29e84.js", "/adhan-home-app/staging/_expo/static/js/web/names-ddf70ee457ad05f8f431548f3b180643.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-0e646535eff91dc3aa08b4294bc18bec.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-9e24bea76c821e4dce12a2efb7f0de5a.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-9cf31275f7d8e302d172da16c3b54295.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-f6c6fcaa66fd5d4d585217f50a458927.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-61b6d46b975805708b25d860b875dd22.js", "/adhan-home-app/staging/_expo/static/js/web/packing-9a8be44834db95517d4c1759fe41099e.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-be20b48792069ad79ef33933243e340b.js", "/adhan-home-app/staging/_expo/static/js/web/persian-4c2f4b674a515a383f3144f0a0099e77.js", "/adhan-home-app/staging/_expo/static/js/web/placement-896dc718f80f7fa8b26ec1982f229f4b.js", "/adhan-home-app/staging/_expo/static/js/web/placement-9baa407452fe29b165da1252d80120ae.js", "/adhan-home-app/staging/_expo/static/js/web/places-457006cfb220b9a31f5e7d7cc8583682.js", "/adhan-home-app/staging/_expo/static/js/web/plan-5b04f69a36ca12691ecb1469c310e4eb.js", "/adhan-home-app/staging/_expo/static/js/web/plan-da8b6752937d9eeec334449b2c7a9b75.js", "/adhan-home-app/staging/_expo/static/js/web/plans-d8b16804235bcc59935e08d6797472a4.js", "/adhan-home-app/staging/_expo/static/js/web/player-93c1c67f66d989c91ee0c0987a6dff62.js", "/adhan-home-app/staging/_expo/static/js/web/practice-2d36327688a1cb6d1ddeeea31c0ab243.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-c436176cbc71d8c88d3a398e563edda2.js", "/adhan-home-app/staging/_expo/static/js/web/premium-e7921d23b2c475e1c9089f976b925c08.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-7e5ea3f23ef23c905718df60526d56d4.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-7e35a8678e74e9a3cf46006b9fc0bfe3.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-eb7760f7e9fcebb478081c016c3bd89f.js", "/adhan-home-app/staging/_expo/static/js/web/protection-af18735b838a2399d46f4aef80ffa4c1.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-20c83b8d31201bc3596600e27a739628.js", "/adhan-home-app/staging/_expo/static/js/web/qada-f941d77164bbd7f4b1268cd98077aa88.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-213b996b6eef09603d7f4b247b102c69.js", "/adhan-home-app/staging/_expo/static/js/web/questions-b44423bc49ca202a1bd05885a1c96a59.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-075d89fd75ea7fa453edf0e615781111.js", "/adhan-home-app/staging/_expo/static/js/web/quran-46dcc5d1f502f393b4e0bd3aa1959500.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-e0b2167d037060e26d8eac68201005ce.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-948f0ea15d3407d5169686b8b1e79e1a.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-67346a096ffe5c1a4db89cf4ab9a7bf6.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-1e0f0a4a1b7bf6573c9105b08d6f09e9.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-829b430ccee3ef390574370173325a59.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-4305d9f42d1cdfe73d4c1320e4ce04c4.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-7a102226fe6813ba9566f839f77f2b95.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-c38a4611a20add6df3fb9025235dc122.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-e36b5bfebd83aa295976d5fc04d252df.js", "/adhan-home-app/staging/_expo/static/js/web/record-b2c00ab9aceb33b956ccc89fc37f3062.js", "/adhan-home-app/staging/_expo/static/js/web/relief-bfd0150f74c4565e030960a325074d4c.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-ac8b64e8d3ee4cb2e61d0833e9996ae0.js", "/adhan-home-app/staging/_expo/static/js/web/salah-c430c0f0b1333d53a5521fc8ab576224.js", "/adhan-home-app/staging/_expo/static/js/web/saved-e03ff8b0c94e3d05589723e25494a36f.js", "/adhan-home-app/staging/_expo/static/js/web/search-5efef801c7a20484307165322847147d.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-61273abab2042c66a759d4a7e09dc1df.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-4f176571eeb8c065a8dc6bb8a416ceb7.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-fbcbd7bf3e2a68694c3da8c4c9c03d52.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-e2d4c582a867c69e11833cb2a04ddde9.js", "/adhan-home-app/staging/_expo/static/js/web/settings-3e173294e804887314a98f39630357c1.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-8fe9adf217e2e24ab7582635d75530de.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-fe045016dd54b03ff09ede8e0a4a43da.js", "/adhan-home-app/staging/_expo/static/js/web/signs-64958e9d2d04865ff88eea8642cde9df.js", "/adhan-home-app/staging/_expo/static/js/web/sira-5455ddbd22d08e122dff4ff8de50f838.js", "/adhan-home-app/staging/_expo/static/js/web/sources-be726ede65bfcf85a6b16fd1b0eb9d5e.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-d0673ff437e4bcf47aa2aad0314822a1.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-1926b7037afd5b1efdc32483099584df.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-69e70bafb2226e7bbb11d91f3f4d4b4e.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-f0027e74e5dd2ffb9328458ad0dc2616.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-55fd2577da3ede0157885ce3d1e465cd.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-fdb10df11a8e346e819a4ea392941a64.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-425a2b1007102b63dfab009a69ef8cf8.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-b2dbbf53f480c69365409d269d100dc7.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-fafba764736da00712f23398f9f7e956.js", "/adhan-home-app/staging/_expo/static/js/web/ten-2bb8d6722f3aef91e0031ea74af4cdf8.js", "/adhan-home-app/staging/_expo/static/js/web/terms-b3ba101e4f2f87ffcc09522cfa0b3062.js", "/adhan-home-app/staging/_expo/static/js/web/today-e8f3c6e90e656a7f4294f6e9032f24d3.js", "/adhan-home-app/staging/_expo/static/js/web/tour-e81e64984482c1de9a05520ffc70112d.js", "/adhan-home-app/staging/_expo/static/js/web/travel-70a881dab4af9ff3ecfd66da421c11a0.js", "/adhan-home-app/staging/_expo/static/js/web/trip-64c11e0612b9436345c08d7f4425012e.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-d0529f04ef66fd2c6522fd64a44b8a15.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-926d0a68235c52cb3babd9db5040e3e1.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-8d9b1abbc799f4ab4cad88fc6c7db7dc.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-0e32d68db6ce2dafe9e3ab29473a1a0e.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-a0950063fe7904c04e1e34298a57ebb5.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-f9263cbaac675447d9ebc7971960d445.js", "/adhan-home-app/staging/_expo/static/js/web/visa-368cee4a3e51ed470f5c499699c3e286.js", "/adhan-home-app/staging/_expo/static/js/web/voice-dbe7605817f0639b6fcfeba8c0ef0685.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-be3d482dccca95dd30878073d30a8b2e.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-4db5098b9d39eb9880b130eef409c6ab.js", "/adhan-home-app/staging/_expo/static/js/web/women-d0440ec67b1adc45310f5fede2f2a1eb.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-4abc17209a180451e1f1649d4ed679c3.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-990efe3dd1419e1a580fe282b5d7b534.js"];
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

// Alerts sent by the server (web push), so they arrive even when Wafi is closed.
self.addEventListener('push', (event) => {
  let d = {};
  try {
    d = event.data ? event.data.json() : {};
  } catch (e) {
    d = { body: event.data ? event.data.text() : '' };
  }
  const title = d.title || 'Wafi';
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
