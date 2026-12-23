// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v185-186-rc2';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-96d30e89349fd9818be3f4c4ccf6f46f.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-511cd46e7da0d7df3ac721800382c339.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-4cc33091ba055daa297b600c2e6a2062.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-ba3d0eb395aeddff6bccc8e596a0c0c6.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-c26af04f3c9909914be637a1a0546ea6.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-0b02460109b06482c696d0e68ad33ebc.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-10bdd1eb13cda18b2fb6f82b10052760.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-24107093dcf705148681084b56ba0bbd.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-4be4fd2908e9e765cb8838e3f71e29cb.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-6540eeb12e5015c5f078339a92d00252.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-93d7752d60e5b47a3b7bb23207807115.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a6430d7900268b79ce52c0d83a913a7a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c539e116bbf42a76df701c08504316c3.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-d31aef5a42ef4988a3440ceb2d42d5a7.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-dca9a5688879af4bfe3f0a855919cf93.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-eacae1ed2449ba47b55ad096a56952f7.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ee955a854592c5f9a0a9b411db967319.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-fc175b13bed4723e11b1b60ee012f0e5.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-0a7b59d5810635769403c24a222c581f.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-590eccdd37dded5e2c6b7df20afd4776.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-19ba6f05f3835f0a803f523b98466575.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-ad5c513bdb19478e4a662b9b530526e4.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-79bba9da35f9c3ed60703fb0026dca27.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-2510950c9cd17b7d087b006e915043c6.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-e5d111f340cdaeda5e5111b31b674da2.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-dbc4558cc978c1ac1d6bd4831ecae52a.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-50b28d7c0db6f80cf8a4da87602b7703.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-5a7309235113cea9db3280f502fac56c.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-662956eab709e0b4ce81435023fb892a.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-66aec19d83d31a1f5eb536efec7e8b72.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-cf0fcdb933f852a2f47a021756b30614.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-d736bec28580469badb2a0781f438746.js", "/adhan-home-app/staging/_expo/static/js/web/__common-ec74b40026a1a9f5e11d6fed6e86c60d.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-052453ad61b48067206696f400c99c40.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-6d8f22e2774f0f749303c19590002f63.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-ed99f661ae3ab5f0971c5de1fcca74d8.js", "/adhan-home-app/staging/_expo/static/js/web/account-f1b4e488e53b306d933ddd34ba53a6a7.js", "/adhan-home-app/staging/_expo/static/js/web/adab-9aaf66e4233b129ff0c6e9032b13d173.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-now-b536e6b120806ae6509fa0f1bf288281.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-fc5a87cf385f5c5fb0fe438f10922fcd.js", "/adhan-home-app/staging/_expo/static/js/web/admin-35e15bd6822a42f6f598b21ca56f1870.js", "/adhan-home-app/staging/_expo/static/js/web/app-lock-0e3238f317ce840400308eda52d0f6c3.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-9fd4aad60442d6317542ebd8eb97f7a8.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-e93e1e7022b282c20fc2fd3a3a829d67.js", "/adhan-home-app/staging/_expo/static/js/web/ask-04fec511854122f7f8a75b91bba41509.js", "/adhan-home-app/staging/_expo/static/js/web/audiobook-24b7e97bf23356553a6c819a1ae376b7.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-acc4b3b78504a47372fd543565550333.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-0be3c17f3f527b39d743fcae6d9d1251.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-8dc1a66873b963fb186fbec3e74bfa7f.js", "/adhan-home-app/staging/_expo/static/js/web/book-b4b39cb22559651208d5a6b829327ac9.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-b1cdafb55b8a92d48dc13ad05815acbf.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-3c3e034654a7366e298ed80e8a88d361.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-ec908ab02a65d9f2206aa524929419c6.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-2ccb46b5ce4e8c1d93b5b3105a205a9a.js", "/adhan-home-app/staging/_expo/static/js/web/cards-16a247a27ed02303d2b21682689d0ace.js", "/adhan-home-app/staging/_expo/static/js/web/chat-54de71a4145c5f14ab134520f3f34870.js", "/adhan-home-app/staging/_expo/static/js/web/chat-ee1ddf71e6e531e40afb9b70007efc9c.js", "/adhan-home-app/staging/_expo/static/js/web/check-e5f3d1e8b43d23b368135006ebafc459.js", "/adhan-home-app/staging/_expo/static/js/web/claim-10659b4963bbcab170c5dd22b9f2de4f.js", "/adhan-home-app/staging/_expo/static/js/web/collections-edc7d8e3e1fd7c0c7549f351db0fd9f2.js", "/adhan-home-app/staging/_expo/static/js/web/companions-a6ea1c560b9f673b629165b4bfce2b2b.js", "/adhan-home-app/staging/_expo/static/js/web/consent-3d3020b9043312d1947893cf73bbb91e.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-d47abadcf6efc4096d0e71be000977de.js", "/adhan-home-app/staging/_expo/static/js/web/costs-12edecf4f0c103ed93dee450345f4f0a.js", "/adhan-home-app/staging/_expo/static/js/web/counter-2d6969e41a8d17676d2c68583c1e594d.js", "/adhan-home-app/staging/_expo/static/js/web/dates-579b95d74be7facb462a56a05eef1050.js", "/adhan-home-app/staging/_expo/static/js/web/detective-2cf565ae83491331260c47c445d217ae.js", "/adhan-home-app/staging/_expo/static/js/web/device-tests-df5e3d5b4dd9827828b3e374c0b6ec6c.js", "/adhan-home-app/staging/_expo/static/js/web/dialect-47a4140e9ab2aabffb5a79850a49ffcf.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-c235154344d733dee285e5bf5aab6b99.js", "/adhan-home-app/staging/_expo/static/js/web/discover-b6d972c77c62ba138dc2074fabd222a7.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-4770c07966ef107d15332c5efe9c2195.js", "/adhan-home-app/staging/_expo/static/js/web/duas-cd74097baa20b162405d26596cc0d6ad.js", "/adhan-home-app/staging/_expo/static/js/web/edit-5f41ef5a492a3c59c5b94b85f58bd01d.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-f2419c0a2fe34bcf8cd030a0a7d7b5c5.js", "/adhan-home-app/staging/_expo/static/js/web/entry-6dc7811b41f710ebe5cbc7962597e9df.js", "/adhan-home-app/staging/_expo/static/js/web/events-955f82f5c996879e8eb485e147d62664.js", "/adhan-home-app/staging/_expo/static/js/web/explore-408e602875eb82ddfde8fcc45b89a749.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-d9af7fcfbdd43938128701fa2a8fe9fe.js", "/adhan-home-app/staging/_expo/static/js/web/features-cbbd108c24d58febcb295d67f0f52a5d.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-8c3203dcfec6b14303f73d7e50eb8587.js", "/adhan-home-app/staging/_expo/static/js/web/flights-3bd70801dad32be9216a10b0db058d16.js", "/adhan-home-app/staging/_expo/static/js/web/focus-82e1ef2ab0019940473ef3ed3baa6927.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-b4bcb318e0726a4a368e116f9fc1e972.js", "/adhan-home-app/staging/_expo/static/js/web/food-a1c6008bc63fef9212d0fb61058e1725.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-1b4e87a612659df19ff43502c91e168a.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-4478090cb3205fa7abc0c90c38780e58.js", "/adhan-home-app/staging/_expo/static/js/web/french-fbd53562a508432cf62506c8e95751af.js", "/adhan-home-app/staging/_expo/static/js/web/garden-d5493123a127f5d6945696ada94e085b.js", "/adhan-home-app/staging/_expo/static/js/web/german-091498b2e0283703bda17e3132710005.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-bc4092e90f335504aeffdf0078e07e5c.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-821ec79ea68481b8f8ce8d6c7bde4566.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-lists-573c57a7b24f7c424680888f5c752eb2.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-6ed6b17ae76dbca6120d8df1732b169f.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-3a73f5909d8e22ef31548e9583e031d3.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-5b9b87fac4d3dcc782b6b37f6b2c0ec8.js", "/adhan-home-app/staging/_expo/static/js/web/halal-4c4b0c4d5b0e5e203958f674bf5f0a8b.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-a2dc754e1586f74a6c2601e1784d9467.js", "/adhan-home-app/staging/_expo/static/js/web/heart-ee6d27d5133fae1b04910ba4a22970c2.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-0648592989a720f6b39b611b599e87e0.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-81360b14e08d78ca10ac8fe86262c106.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-fd51012024cf23376477d57344749194.js", "/adhan-home-app/staging/_expo/static/js/web/history-5dfb3c53e7518602cb038e46c36528be.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-dda5e17af290a67c0fcc0315014dda95.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-5b879f57e1ee09c6b7048a9d6e2488cc.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-3fe8170301d70b9848245ce6d7e0fbf7.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-c3230fe4a55cd2e8777d2a1105d16c34.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-028b8f62954f60fd25de95b8aa720af9.js", "/adhan-home-app/staging/_expo/static/js/web/index-0e27a22f3deb628033d27e502b596351.js", "/adhan-home-app/staging/_expo/static/js/web/index-16acf237e38c659534db870944058d55.js", "/adhan-home-app/staging/_expo/static/js/web/index-17b6377aa894569d39d06262b7b9f9dd.js", "/adhan-home-app/staging/_expo/static/js/web/index-55015a8dfd851334a8ec2d2bdb2228cb.js", "/adhan-home-app/staging/_expo/static/js/web/index-566fcc2eafb6b4f8a4636185cf094e6e.js", "/adhan-home-app/staging/_expo/static/js/web/index-58d6cf0b718cdd23d93e90e8cc745112.js", "/adhan-home-app/staging/_expo/static/js/web/index-5c4b4f8f369ad475934783eaa7dd1279.js", "/adhan-home-app/staging/_expo/static/js/web/index-68c409ec3be1218aa935984c4af90116.js", "/adhan-home-app/staging/_expo/static/js/web/index-6a49506acc814c8ea1cb6a81b03e22bc.js", "/adhan-home-app/staging/_expo/static/js/web/index-7d2e8971efed02df969128b42f0af7e5.js", "/adhan-home-app/staging/_expo/static/js/web/index-878922b6959daa43b3e9f12369160dca.js", "/adhan-home-app/staging/_expo/static/js/web/index-8ccc7592cf9a675e051b5a636dc2ca7c.js", "/adhan-home-app/staging/_expo/static/js/web/index-93a6d18a7731ad7a8084ca6db0c0e77a.js", "/adhan-home-app/staging/_expo/static/js/web/index-9468ab9b1efd9a85e36c93caba9af063.js", "/adhan-home-app/staging/_expo/static/js/web/index-98cf4ad2a4b0b8ee25a86599b9f68b5b.js", "/adhan-home-app/staging/_expo/static/js/web/index-9960f4517391bc38fef54dc186195820.js", "/adhan-home-app/staging/_expo/static/js/web/index-a285aedec760c9ce6e2f2ed420002925.js", "/adhan-home-app/staging/_expo/static/js/web/index-a47db26d63d2a803f33a96a18a2fd061.js", "/adhan-home-app/staging/_expo/static/js/web/index-a76fc3d1ae465a5204fc483a1c63d140.js", "/adhan-home-app/staging/_expo/static/js/web/index-bc472e4120c457d57f9f34b72284e818.js", "/adhan-home-app/staging/_expo/static/js/web/index-c7b2c196dfb8bd0211c590f77480d2b5.js", "/adhan-home-app/staging/_expo/static/js/web/index-d935208de330d8cbeca91bdf6bd02f04.js", "/adhan-home-app/staging/_expo/static/js/web/index-dca1124593fc87972ff1af79a8f00050.js", "/adhan-home-app/staging/_expo/static/js/web/index-e09ef22d8ab38d62db2a4d6ce0042f20.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-27c55562ddf399378422e4cdccf62f72.js", "/adhan-home-app/staging/_expo/static/js/web/ink-c884adb5f93385a5d7c6f7dc31019aaa.js", "/adhan-home-app/staging/_expo/static/js/web/install-356252ee64efe86488b7b3dc18b9e746.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-c7549b8ca166365e2f434c3d09f1e6bc.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-2dfff27382b143106bf5b9503be3a747.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-93a0b082381f8e65dff45f7c394c86b4.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-5e6fa43f61dfb24db39c740b7b234382.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-92165a55a9bd894b3ba0c3c25d401362.js", "/adhan-home-app/staging/_expo/static/js/web/journey-92a27cbf3ab6c44ad05b64cc2aba0739.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-52d6c89d8970773bb7b55930da517339.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-6e8979a071f8bce6e09513b09ceab87f.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-428d7b7fd498cb56a52e2aa1c89bb1a0.js", "/adhan-home-app/staging/_expo/static/js/web/kids-c51f85b4f9ddcba368eee7e6952461ec.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-554bb846ec5783c1df0e824d58118416.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-53f03086348cffadd57a3d3b3d8db414.js", "/adhan-home-app/staging/_expo/static/js/web/korean-7a6dae0598accec7b198f2956439ca93.js", "/adhan-home-app/staging/_expo/static/js/web/learn-3fd34c05d586f1d834170b1fd7d6405a.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-3bff793e63a4aa50d1f656bd7ad0752b.js", "/adhan-home-app/staging/_expo/static/js/web/library-b9767e1615c99ec330faacb47045f058.js", "/adhan-home-app/staging/_expo/static/js/web/listen-4b9c2669af8b598d0bfe6ab7468779ae.js", "/adhan-home-app/staging/_expo/static/js/web/live-f587139f08edc330e702bd860694fe13.js", "/adhan-home-app/staging/_expo/static/js/web/location-aa82b9521a2f3106ae5049de2dae9e09.js", "/adhan-home-app/staging/_expo/static/js/web/manage-35f0dba3c1daa0b6fd9e1b9dd37f4e62.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-5e50307e02204dffa5850a387007990f.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-562c13cf90dbe36e420fa1508c8444e5.js", "/adhan-home-app/staging/_expo/static/js/web/me-d564858d6a22a284c363d525b48586f5.js", "/adhan-home-app/staging/_expo/static/js/web/method-e7e9e0aeb5153354966df4259a549698.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-0eca3273cc225d269c1b6159e281a57d.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-68c3be10e1d2f3f5c2c521a0860dbb90.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-068c87af88e2bbbf43568aafdcd72d90.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-097cbf7c2c1ed91ec1eb1c854714dbed.js", "/adhan-home-app/staging/_expo/static/js/web/names-7092f795aa14130d37caa148c0e2f6a6.js", "/adhan-home-app/staging/_expo/static/js/web/names-ac59508190c2de14b34c88e445f834e6.js", "/adhan-home-app/staging/_expo/static/js/web/names-watch-8cb9f90d9d670a2cf1fb86ec199ee397.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-881239fd2b814dddb2494cd669dd252a.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-2e94ebf25a31947c40012ccdf49817d7.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-a7d867f5336461281ea31e3c5ff87a40.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-85d4bb57bc5b0f1ab5e84f8eb3970107.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-f2c2b9c6fb85b7b2aed6c04a301f9720.js", "/adhan-home-app/staging/_expo/static/js/web/packing-9680af6c73fe7418c0d5581974b77599.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-bf33badf6a6fbdbe2dae5637f38939cc.js", "/adhan-home-app/staging/_expo/static/js/web/persian-9c730eb659a077ccba140f85a4471cb1.js", "/adhan-home-app/staging/_expo/static/js/web/placement-322bead58fd0394c2d3d153f1c421d24.js", "/adhan-home-app/staging/_expo/static/js/web/placement-af1fba22e1043174233b1fe76fa13878.js", "/adhan-home-app/staging/_expo/static/js/web/places-e492e2e71a30bef49deffd44a0a8be30.js", "/adhan-home-app/staging/_expo/static/js/web/plan-86cd65619266349691bdf55a39f37541.js", "/adhan-home-app/staging/_expo/static/js/web/plan-f00ae86478fa82f6738a2e7917bf7a0d.js", "/adhan-home-app/staging/_expo/static/js/web/plans-f467ff9a1bcde1986c397a789cddb34c.js", "/adhan-home-app/staging/_expo/static/js/web/player-7576db205ac67dbf709bac72cf7b2eee.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-5d6cb7f50c16598dfaf92ba84086761f.js", "/adhan-home-app/staging/_expo/static/js/web/practice-8b9d4145bb6eced21ecd6e6949e38cb8.js", "/adhan-home-app/staging/_expo/static/js/web/pray-now-2f49a44e9618a50b92a238bf9cd307f4.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-285427b404c4b0895841da8d3dda8bdd.js", "/adhan-home-app/staging/_expo/static/js/web/premium-4c88390bdecd27c8a96a1510f851a9fa.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-0cf9f317e9a8403ff9e7f27b38dd7d5c.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-266a8d0977713a8d0fda92d4138c736a.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-cd239d58e84b40917c3ec0e8014a8145.js", "/adhan-home-app/staging/_expo/static/js/web/protection-22dea6dc7f1035bac0b25d993904285a.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-78032c9d3e71f55febb1a138ae9c4754.js", "/adhan-home-app/staging/_expo/static/js/web/qada-2b9e974c5870bd0790385876b22ae7c1.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-b92301cc35516e02fa4f72af625d0f64.js", "/adhan-home-app/staging/_expo/static/js/web/questions-d1714a1218ca203439976cef93ed7bca.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-1c3213e3030dc7a51599bc2b8aaf6100.js", "/adhan-home-app/staging/_expo/static/js/web/quran-c07b5b12e9baa2c45189838315560b0f.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-4edbe49b5167c197faa1bc0e60cab1be.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-8a1ac212e66e5ad68d1df6581760166a.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-5a45cbf78c96cd7bffe6c77ba98eb6bb.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-f7e5acd0242a4c59730be42e504cf065.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-918a6bb7c410e1881aa1f41c071f49a3.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-ccf658d4e774f858a18370be3b14e269.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-adf0d8e7e743437e84a3859c978bd535.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-751eb152701e4d8aaaefc3e2803b2c3a.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-9f06eb493b473443838f69fbdc38aee1.js", "/adhan-home-app/staging/_expo/static/js/web/record-152239a891d04088c42d99283cb73dd1.js", "/adhan-home-app/staging/_expo/static/js/web/relief-9ae26034e171b9fbdcf4266cb6c4778f.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-7b1bda9bf4d79b5823abcfa690038a15.js", "/adhan-home-app/staging/_expo/static/js/web/review-b5eb1f38931ea4735435b9ffe2160755.js", "/adhan-home-app/staging/_expo/static/js/web/review-ca0457a584fd0d6acbd4ab50f7eef3c8.js", "/adhan-home-app/staging/_expo/static/js/web/salah-35a4bc0c809348415622e9f5578e0936.js", "/adhan-home-app/staging/_expo/static/js/web/saved-b3b6fbe8eb02cf19da2425cd657cd2df.js", "/adhan-home-app/staging/_expo/static/js/web/schedule-889fc344101cc941d48f1984aa6be2c0.js", "/adhan-home-app/staging/_expo/static/js/web/search-b0fba9c6d0e789d57b8150a8e8412c1a.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-f1ffbffec615321e7d5a708c8fea825b.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-d949a5281a5234c2e09fb54e04636870.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-3b18467e14af3b0f2f15ff8d170abe66.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-1c4fd90077e541defac3e29ebab75125.js", "/adhan-home-app/staging/_expo/static/js/web/settings-be107e98f0549550e3b0780403b17c9c.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-b3c4c56fd229297eb2f75071a6fac9c4.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-10174126af5c9d67fe0987b614c2f78a.js", "/adhan-home-app/staging/_expo/static/js/web/signs-a61c519c24ab164b73460e9da7c54cf7.js", "/adhan-home-app/staging/_expo/static/js/web/sira-7eef5329332524f5f656352e36716a7f.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-431e37f2029f22997124ac9273252238.js", "/adhan-home-app/staging/_expo/static/js/web/sources-03961978d2fa6ab5af247cd362fadb9f.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-cc6708bf65193ee6de3bdb54b91f97e7.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-e3385eff6b98302a06bf7f92673858cd.js", "/adhan-home-app/staging/_expo/static/js/web/spell-1dbd039ea31f9252a41fc8c1fdd7060f.js", "/adhan-home-app/staging/_expo/static/js/web/style-43c577139d2e74359eeb821db1237741.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-bd39db225e5d97db30294e95bd7a56de.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-ed7b99f6f980447a504a7bf80728c075.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-c74d1e4b2cf7866df0468e6d106de863.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-6a928d4895b47dd1a8ca5f33770b812f.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-74a12fa835892825915f2c4046b2e44c.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-dabcd111f20a4b71a8b926e93bbc24fe.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-9213f92abf232b312f079f0ac6e441d3.js", "/adhan-home-app/staging/_expo/static/js/web/ten-cc04d1ae105278c472fcdbbc4b0b5c7c.js", "/adhan-home-app/staging/_expo/static/js/web/terms-759cc71c292c59b29b8c943537e0313f.js", "/adhan-home-app/staging/_expo/static/js/web/today-9752295d5ef3302f764c3861352c111b.js", "/adhan-home-app/staging/_expo/static/js/web/tour-ce63502e923b1f406228bfb2340dd38d.js", "/adhan-home-app/staging/_expo/static/js/web/travel-3ae28c08e929d5fdbecf09b590bc41e9.js", "/adhan-home-app/staging/_expo/static/js/web/trip-857484270042a311219105f3cedd058b.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-4126b87b7324fdb27286aa8c11a19546.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-ed10227e557413e473e6026b289822f8.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-59d727eed7edae56aea1d4a3bca5b6ce.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-call-df51476ff967914d099854b8a9532928.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-aae4753ff093ec104f3322b425ed16cc.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-fd664bd4d2ff22c261d65bff91ad491b.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-7a9ef348ccda108331476fdc930c6f07.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-b2c9adc29d96c37ccc5ebc00b31f171d.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-31e5b9239934cc117f9674134799ea7e.js", "/adhan-home-app/staging/_expo/static/js/web/variety-0121a74cdd26f36dd38a01239456d1ee.js", "/adhan-home-app/staging/_expo/static/js/web/visa-b18bd9cede5fd84aa15a993bab031391.js", "/adhan-home-app/staging/_expo/static/js/web/voice-28d404e34dfd5cfd5a1131f010dd6834.js", "/adhan-home-app/staging/_expo/static/js/web/voices-1f78279325f86b7fc53e220dd2fcfd9a.js", "/adhan-home-app/staging/_expo/static/js/web/wake-737233e8f7d9adfda3fd3e75a01b0755.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-53d95bab24798ca084d3120d19a2f58f.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-ec36c71b710e76d5ba721f3a39740cd4.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-c4648a0cefbdccba9845158f362ba25b.js", "/adhan-home-app/staging/_expo/static/js/web/what-works-86c08f378e3349bf9c553b3f3ecc46b6.js", "/adhan-home-app/staging/_expo/static/js/web/widgets-7e9749a1b3865a0243ceea6876cd8956.js", "/adhan-home-app/staging/_expo/static/js/web/women-35d2ee3c6f00ced3a5d67f3ee6edea95.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-03ef34a61e1b2439c4d5ccde67f0e6c6.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-7d15a8948b4414469e72cbe3ef3cafd5.js"];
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
