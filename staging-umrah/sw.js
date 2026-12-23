// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-umrah-v185';
const BASE = '/adhan-home-app/staging-umrah';
const SHELL = [BASE + '/', BASE + '/manifest.webmanifest', BASE + '/icons/icon-192.png', BASE + '/icons/icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

// Hashed app files and fonts never change, so they live in their own cache that survives updates:
// after a new version only the files that actually changed are downloaded again.
const ASSETS = 'adhan-home-staging-umrah-assets';
const KEEP_ASSETS = 300;

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      // Only old app shells. Saved books, voices and audio live in their own caches and must survive updates.
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('adhan-home-staging-umrah-v') && k !== VERSION).map((k) => caches.delete(k))))
      // Old versions' files pile up; keep the newest few hundred.
      .then(() => caches.open(ASSETS))
      .then((c) => c.keys().then((reqs) => Promise.all(reqs.slice(0, Math.max(0, reqs.length - KEEP_ASSETS)).map((r) => c.delete(r)))))
      .then(() => self.clients.claim()),
  );
});

// Every screen's code, listed by the build. After the page asks (see index.html), the files not yet
// saved are fetched one at a time, so screens never opened still work offline later.
const CHUNKS = ["/adhan-home-app/staging-umrah/_expo/static/js/web/+not-found-e368fd0dbae790ae99c599f4d3ecc0f8.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/GoogleMap-99ff41cac2ff83ec29883ca9aa65d760.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[ch]-575623948e8dd313477e825dcf3774ff.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[ch]-efe70059949f2cc07d037303dd0ccb79.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[code]-b8bd340718c64a9ce0139644ec2dafe6.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[id]-0084e30ea988a50000a596901cebfd6e.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[id]-0e793e158f5e5793b43092d674aff6a5.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[id]-1955a057347ebe9db144d98b01c0f571.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[id]-25f4dbc8e45af86dc9f8559695d12916.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[id]-3205fb025ef41df6efedd4cc4bf455db.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[id]-3f5d8c47dc2b0a82f927ddb5fcace77d.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[id]-4bae3f84c7f5355da343935627e45df5.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[id]-5a7f17f270c2c31626a5c9ec6518039a.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[id]-735dfc0456fe432a2b683094e6ee9f26.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[id]-79f0e729b5c23434e0674c609124f407.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[id]-c3ed6c9c711021c9730e764bcaf11c99.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[id]-c9db8113c047f973b899f3463dbb3d0c.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[id]-e34aad196b0807f75e395b314ee3a4fd.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[id]-f16d5c2bf3723e7c50220ba81faa944d.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[key]-0e609e0e9ae8ef8ae9a17bc2e8f9045a.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[kind]-814cccec5da03ba5d53f4f70090b603f.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[lesson]-1e8fa11c74e9af5003f2ca1d70174678.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[lesson]-41d6704de8d16c0cb13f54ef49d49ecc.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[n]-3ed50228142b1a02339b4396df330353.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[page]-2722429ab83fa21ca2503d8f3030fc71.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[page]-5f2b87bc52113efcb2fa600cc4ec75b2.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[set]-a6392d5cd5e95e370ae3c31dd460382a.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[surah]-21f71ea53726f48395ef1693454f7d33.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[surah]-450565376e6a2aa15c1c0c458cf01f79.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[surah]-85d29b09dea7b5525f0f2e1ded33999f.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[surah]-ad49a310564a5828a3389440791cecd4.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[surah]-b3a0b941122a95bb5c45508cef727eec.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[surah]-db10dceefb643a6d2a5608a1b2a6b911.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[surah]-e6d1027ab7c012a8ad02968d7ad9711a.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/[track]-375531ee21d476734ecdd405650511c8.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/__common-a14b9018a23d696b8ae8578ff539faac.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/_layout-906f45dc3cef854bd6775bb44929dff4.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/_layout-cbcfeecdfe6d8e975d58c4cb5b1f0b11.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/_layout-ce793033d02940a4d755f89ae3d8af00.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/accessibility-c79d653264682c1bda772a3e0c0d9aa7.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/account-46b9372eb306ac0c506d1f3495feb440.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/adab-d94bb439dee4e25128efb1840619150a.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/adhan-now-727321f7201e7a27f42b529ce84f82f9.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/adhan-review-dec324bfec5e7641a2f589b36910bdd9.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/admin-24af582d1cff5c041a960806c8eaa886.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/app-lock-cdb1730fa15bd85489de3eaa8c4682af.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/aqidah-e77d6ec605cfc4edeae4eeae6ccb9108.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/arabic-word-092c8681dc2b19ec5457f204d3cd4068.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/around-86babc5bee577c3a6b1b22eedff0a0c0.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/ask-4a148be8261d814f5eeafadec93098e6.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/audiobook-52bbc0eff2b984a0914821a263408039.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/ayah-gate-4b8446ed9883f769efb5ded2112a0267.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/ayah-lock-f815bae53bd0e12e496e88f690fc5cf1.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/bengali-68775050136bc83ebbc327383e9eb0f1.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/book-44045a0c793308c03ac474fe4c3b5a07.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/bukhari-04f35724cfa9b351d8584a631a560634.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/calendar-e176a4f3191a2ce600450fcc0673a3b0.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/caliphs-940d39aa909cc5ac4f77885165bdc4f6.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/caliphs2-8bd97596d827fc988d351220891c34eb.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/cards-33cdb6eb2001ac0e69f770bcfc11de79.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/character-10adad0fb7db820936cbdca0eea8ebcd.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/chat-7bd914d7e3b33b4b575f88eef6194588.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/chat-d2af7a84e58a5843fdf2ab365f4403e5.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/check-54dac3574506f0cd781f7747fbef7bd9.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/checklists-72786ca26de43a24e114cd39a0923c78.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/claim-77e784d83a384c747edcc52fc0f79a66.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/collections-f5fc0e6dc15e609f5fa734e16770ec80.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/companions-1aa84cd929be877eeeb6c74310429b6f.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/consent-f887b92f3d881e82fa101273102ca930.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/constellations-f0d432f3df9c1c0936069730d4e2edf6.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/costs-719cd09c0c58fd0ff05823bbdc40863c.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/counter-2f7e87e083b15189ec47d1c80315e3da.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/dates-abf004105967f9bec2ed77496ed863a9.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/detective-7f4c5ffdb4be069ab700dcf897990f43.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/device-tests-9726efb07c51797833735da2fc18ba96.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/dialect-3ef032881251b9b834e9ba09afa04095.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/dialects-bada3403c78fc5c8331c4f5b4373e49f.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/discover-d66e95c6047009151a7ed6d398455288.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/dreams-f71e34e82e0901996650ee59e3509827.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/duas-c1ffe1c1fff8f1cb9650a00fcd26f6b3.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/edit-d17423db7cba6fde5eaa4ca5ddc8157c.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/eleven-e36e7a31259716d60aca7f831e84f596.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/entry-b7ac2d3ef8ded9efd59255493cbb3805.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/events-5dc0e0f6879c14fc839a5b6b3ad34440.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/explore-2eb28bb203f7dc15d4800e2f5cafd58f.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/fajr-alarm-2b8703c1751de2a10dafaf06c9c011a6.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/features-70a682ab220c08d51bddfdb9f04af5ab.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/feedback-fc0dad8634c21bff17fc7a22597ff610.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/flights-4c9a23d76f286502674f596c0ec5b929.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/focus-5ee3876bce49f807bad04e93903fc8a1.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/focus-guide-5eee49f63c565082e5a56d768204d8bd.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/food-1f68c43897097ff1629950e05acef875.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/for-mosques-bcb0ebface78fd80f5a28e217a3c9bd0.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/fourimams-63aa42454a06a1fd8b998331be1cc6ec.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/free-books-49251a2eb270ba814f2b2458691682d7.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/french-736e78464f08da56cfa45b4243cd6ccd.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/garden-bcce95313bcce8a07fd9e02be51481ea.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/german-9126c6879dbf3a4b1dafe2de087753b1.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/glyphs-0967eaeffeb86425e7ce36e435fd8693.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/guide-1ef836e2f7a857d45b1275c639d563dd.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/hadith-6ba59a1d815333f847ae68fcf5d17bbd.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/hadith-lists-a677929ec023bdf8113c3977f612593f.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/hadithbooks-e2a9ed535c056e35c3e2c3fdc8fb1e49.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/hajj-2486c77336a447ed3d8d7071b1284a38.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/hajj-ff0bad10ee521e42f066b565a8e320c0.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/halal-41aadb258b665924afafd18891de8b84.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/halalmoney-7a7e2c5e3e96e9a1e243ffbd82854433.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/heart-02f27909d75e70edb05b0bab38ea0570.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/hereafter-a451f44bd14eb9c92e3304f457331300.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/hindi-2b1af503b3699f36d23898f0e531745d.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/hisn-e13e920870fbbbfabe4c421b7d7fafe7.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/history-870118e950e3fc7b20f9e1381c3f2585.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/holymasjids-4e38476dc198c529fbdfaa12f3360ffa.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/html2canvas-pro-abe20d5c75f3912d665f8baaef87896d.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/icon-set-c23564ef50ecc91ceb7ab80c1b6dce4c.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/idioms-b9d9d6100fe67c866614d5db0daf06b7.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/inbox-a97875d54bf4ae64eab5e912288e1de2.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-0424083dfd558aeed5e676731b01a4fa.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-195b0eccd2fa9788f1e578de2f0ebdfb.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-37979240c23b0b3076c199dd860738cd.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-59e0ae1ed53cda70378263001aaab08e.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-5ce6513925e6647c076e5f553d6e68b3.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-6ba3ca868a0975205e260c2548617e1c.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-711595aa284831da1189afb511e06c85.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-7f3a39d5a3878ca9262561ce0d7a0a6e.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-8667718945e6b01a6aea0d25c9fcd702.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-877f42b8338e5005d6af09763d1324de.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-bd8eb787dad46c7e82de63f6f0fbd73f.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-c08b1725b515df12c445ab724f180f7b.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-c1a3c00d40c26bca7dc13deb0ea343fe.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-ccfd3a22e582e3d106a93eb0e92999e9.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-d0f003ed0e65cc2edf76118e17050081.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-d3cd00c98c4f435340fe364c4ff3a7d1.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-d5c1c3bd509b863a769c92c478003d91.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-d971c569bc604205a04a270b47557098.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-db61f3e2b0ca6f02063fa2cfe3e98e92.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-db7b2bac66d41ff311b81c73052154e2.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-e3fa9d0cca0d1a696c56a3360dd75b76.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-ed2e3385a296c0e70ca17e16ee609ab3.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-eea45c596dc263a406359053ce7294cf.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-f351f1e1f61933a0ff910774342ccf04.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/index-f405dbc8a71ea701380e320c7763b92b.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/indonesian-e674ae0d8e68fc8e5e0c2c0b0ad863a7.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/ink-0276a4e1ffb3a9cb7f8f4531501cc550.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/install-0d5278f309c70c8d53a65fa24a4ac758.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/integrations-18347a1e75d8dfdab792530c7a75a212.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/islamicyear-23249718418f878da885cd62a52f6352.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/itinerary-303b6101320373f54971fd80403eadd6.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/janazah-20936dfeca6d385a4fee9f28f53c8eff.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/japanese-9c98584635b153a2a9587a17e0ea696c.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/journey-9da8ab7b0d549de3968fc8e78c7ce404.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/kalimas-c3af41b2e472304490593943721517ec.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/khutbahs-be9a15a7ee892a370b4a39e3455b2689.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/khutbahs2-182e7281425043d290db35408ff65643.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/kids-f1af58ddc2b8a38fe587889fde6c1431.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/kids-parent-c10c13a51224d2d036d367aed5024e5f.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/kidscompanions-8cd90a5558b23221556e4bdac29114dd.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/kidsprophets-67bf1a290cadc614c15b9e15c261c3ea.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/korean-d252d64594f9ea73fde83c6ff67e8532.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/learn-cb482e8e4663042eb5467e04920bc1dd.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/learn-style-ae5cf2d14d1954e41523b6446e067458.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/lesson-8e9a9309978b03aa5fbee6c0359214d5.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/library-233549f49cebd11eef7d0c4912a4aadf.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/listen-63aa0566b8e61cb985f8fcb2e07c7846.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/live-3a61412f05d9eb89cd0415586f0488fa.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/location-7cf5afe7b30be1252da91a02d0d58041.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/madinah-c1fee4d0eee40310661b1999d9fa973d.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/manage-861ff0c3f4eb48e83a1156dfb0fa3e86.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/mandarin-c8e59d0573a2f506aa65ca806c4d561f.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/marriage-65948fb36a12eb2ab1c837d0d83a195c.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/me-c5efc8cc5c4eb2c799a69ecf6768bce1.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/method-f80d0e03c715941b41215dc698e7c459.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/mictest-88f05b51c23b517380e0da556786850e.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/mosques-59d25ac69da60c1ea57eea8f87840256.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/mothers-1f0e9be8fc21f08c4b1edf78fe822d55.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/muslim-7b5806ebdd320c305ed815f13137d022.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/names-3ca2d9f949ebe2d41a95250d0ba0e614.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/names-7f545aca11662f43768081eb60d97652.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/names-watch-c29f00bae74ed2134a17ed926215ae38.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/narrators-cb24b9cdbf19d0254184e9818e210ca0.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/nawawi-0dc15b932bac355d7126727b504f3a3b.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/newmuslim-e3fa3eb95ef4795745e1fed820f0fa6c.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/notifications-6e2360f4f2c29b5b85df6a4626ca7aaf.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/organizer-632d8f05dbe5ac5866ac20a1dfa1aebf.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/packing-5a8841b84a63fea99b76114b9d831cd3.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/parent-2718beb8d510c7e0e26e541f19055f47.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/parenting-9ead47beb3830cc57a799de1bd17e59f.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/persian-c4fe1e9dcb86a6510af869f93ad16670.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/placement-1c5252d02f01cfb85487a49f9d93f7cc.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/placement-5db6f23d3ebf86adc21e362e11d5f8ba.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/places-6c7fc02329e44093d45a82b7a4c78102.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/plan-5166adccbda4875d8fdfc563e7650f92.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/plan-e55ed17f17f0a92a7a6c20ce1cee5c84.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/plans-e9a6eab4c3329b129a9ae951f5b2e8c4.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/player-a5622346775e3ba45c644ebf79be680d.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/poetry-a015cff458de41df3b3eedce8155cc2f.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/practice-6a44ff4a63b3c917893528b0bdfdabc2.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/pray-877bec3a103d5a53a9e50b6463604eaa.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/pray-now-ed46d68c58cda946b6ce5197c11f1f44.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/prayer-guide-c4c94e1af15a91e9b88a57bc6cc964d8.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/preferences-0cda920dd1c793c3873657f6aeeda71c.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/premium-e9c93c41e4632087e594aa96ecc0fbd7.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/privacy-720063aaf2c15a8380dd9c2ce687b2d2.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/prophets-212d86ebebe95a056d7a39341bef2b88.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/prophets-8f67a9763931d3a81e33215ff76e6b89.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/protection-f594922669c7df6339200371ea12f36a.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/punjabi-ccf822f3d06df72699aae88c2f682819.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/qada-953512ca773b2af3479feee078d12145.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/qibla-eec0194bb4156248162a92209ab7acd4.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/questions-ae23a3776cd752cfbf3164966d105782.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/quiz-33f2d2b74d5cf024ee2e3d511c264b9a.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/quran-6a2fe4b3d14820c77f85bd0620010bb5.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/quran-73d74c57b68746fda09511665b24b3cf.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/quran-downloads-803f4a8098330a54b6e4e64c8cb51b35.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/quran-history-109cc4b2cb8d1b18070cc2133288f470.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/quran-reminders-c1d380f4b2b369ffb6ff0304ea4c2a7b.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/quran-search-9775ffdbc2aaffa537222d5b157d10a2.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/quranduas-1864f1d43acc2fec2b0fc7e066884661.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/quranhistory-82d8133d1e608ecfd96525e6a0d73adf.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/quranstories-0bc54b80c0c912117db3c183c6dc2b62.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/ramadan-19db96b5146488f6abcc93dd0c0d025f.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/ramadan-94d2b22dabe2952f819741f307ce1b60.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/record-d7d3d6cb73323430c5c72bb3ab7de973.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/relief-35ea711182bb9536e70e93a03b714f36.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/repentance-f0080b98ca542260e3061850f0bc1968.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/review-929aa57ea02afd561e6dcf9457d0b680.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/review-d497a07627047d5662826505ca790fd2.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/rules-4c0110615180d42c03bbd8f8b53c76e9.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/salah-65abf4c0e929e80f23ad9c3aa756c673.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/saved-3f0786eebea32a0e791c1a6bd275afba.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/schedule-d58f0f04ea6f6a32304120ee1dbec1e8.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/search-32576262bf87b7436e30593d25f0a256.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/seerah-250340ab81607aa9815c78146c687246.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/seerah1-28db7beb5ba557da60442d963982536d.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/seerah2-ede976a99c8b604c6993e1a4b5488647.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/selftest-5bbc50d60a54709ce7a102f960c23044.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/settings-64f34e2fe9587a7398fd2935afea721e.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/setup-03601b51962ce37e8131c15abfa1c6f6.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/sheetScenes-e32bf5b3244ace836802a338eefadfff.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/sheikhs-41f356dbb8ef402d21304e18c6135982.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/signs-ed6faa3d681cf934bd9a9be987549ed6.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/sira-88d8a5265257b0635b53abca1f5d9112.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/sleep-48feb676f9c21de8cd4b86a0701fa3e5.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/sources-290b108f1f58150fcc202db09bb90383.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/spanish-d46467edfa3ab08e92a0e1bdb915f8de.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/speakers-8580663a2d622dce2bb8375a7f15faa5.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/spell-f7e28cb421566dd078009acc520713fb.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/stars-107c004f7f32eb8abdfa17135ac46590.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/start-01d879632a5c7d626f477884913ba066.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/stories-790f504f78f5510ab20919ae7d68f322.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/style-27f2aaefdbd5d4e6b7642c177eada9d2.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/sunnahday-f79e5d6f0560eaaaaf039e173993e0f2.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/surahs-0663d6bd65748547b827f8d5a601e7f8.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/tabiin-785a9351bb9edb8a1f706b346eeaa41a.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/tafsir-d86d7ea92735bca7110e7507c57a72f8.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/tafsir2-8c71a31065598f135f5b1864464f08ad.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/tajweed-fc05e4bc1b88fafb633913ba889a0326.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/tasbih-a86ab079351a45f314d4610fc16fd4eb.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/ten-2ce684936674bac963042fec839e8a59.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/terms-c71db4ea4b8c93eb729776a0802ae368.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/today-16f3134f3ad14dc4f64ad0731848565a.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/tour-9641acef826cae52750cc90bf20b30e6.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/travel-8182d2e810f030b5d8b1d0b48597ef1d.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/trip-2cc9104b14d51cc9f5af10a1c4637682.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/trip-planner-150a758587ec6043dcd99888d6c878fb.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/turkish-2bda0e43472db29bdd7a547ff1b48e91.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/tutor-72c4e0d166eb48f49616ce661d1d1c6f.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/tutor-call-9d299212d29403032ea520728d2a3c15.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/tutorials-083f88cdc39047fa198fe75d0cce368b.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/tv-4cc4a7c015b75958f9e4f5d7a9014ad1.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/unseen-ecd8833eea96b5096c0c0c3ddd683a9b.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/urdu-ada8caf4d8cedae1a9196248ee69c4ea.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/urdu-evening-3e5f522345d3d4b49e30d7117dfefc50.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/urdu-game-fb1cffc14d27a9da35054cd9a713b63f.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/variety-b41008c21d3f66b111c144f4c5d8736a.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/view-3d-3faa72823f8e80503f619cc0fc7d5f22.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/visa-59605172ec11c385a459f99c5279e1d8.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/voice-3488cfec810f3ee482baceb217195c38.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/voices-102f39c4afb9e57d05add340a305cbff.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/wake-07cd429601f347b059f2a878628a618b.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/wallpapers-c662c57f3a5a9e4e0deb01cc4b3df8a7.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/welcome-1d5dc8238bdf0a0006050d3fbe1199bf.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/wellbeing-ae36f45ae1f6862b72c6e9480ed42046.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/what-works-cafba2c25f3122c032011b1370d740be.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/widgets-a2b99fd49bd1afe5f6666a516ad4a149.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/widgets-b860b250a552354aa9cba500b635924e.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/with-me-1f1be24ce47b83ab7c52cff2fb484da0.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/women-dc02ea27d8ffd743d492267c08375613.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/wudu-guide-7a4fe8fa35056a5dd82cd9d1bdd40dd1.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/zakat-2291fb98937a3e826c68038fab26ea98.js", "/adhan-home-app/staging-umrah/_expo/static/js/web/zakat-c17285396507bf08c606ab8e4ff4c3c1.js"];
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
