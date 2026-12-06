// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v168-rc10';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-ba550a5d2240f9198d61f267a6508357.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-cb9674eaa333d3ff0a3d3802b9b0df34.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-7df69442c3c907057c94dc352e0abbdc.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-eb0913f2addc881f4cd913aec12eda2b.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-320b6802dc34a50b1938960fa35d21c7.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-3b949b61133dd17d2bbcb25c6fdea6fa.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-6973c7137dba0293903c1c3911d6241c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-75a7e3dba31c29719e2b8e7bcac4985d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-91d047538b2c144d8d870443d61b31da.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-94d1c9a4807b15ef73fcd32acb258a3d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a00342ae358f54a3538810f8effa62bd.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a366202905d97c64864516eeb759a03e.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c1e3d8ee861c60c2a31861f70cecac12.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-d4ff6073260c99ac4bdbf67c650658b6.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-19c7f0df0eb3f9e3b56dae9139b21e7d.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-aecdb3b9b99ede2347072d9c3f5377e5.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-d093e45be90a852e4edae0a8a8694d71.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-f7b7536b12d40e7df504010a8b54c993.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-9059dbd1718fb24f07e08eea2f7e04ae.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-116520a062161634e4be75bb01c70570.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-a6dd75ddcd12049f6c4eeb697668ce6c.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-0b5441d003661fda344a268815659698.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-03269d8442954e34908c1fd2d93a60e3.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-08665f5a3d0831ddd5241f0f54696295.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-149f746f871dd0f36151b5c8ef4e91b7.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-d7cb18c17cc7e32976aeb42c5298a287.js", "/adhan-home-app/staging/_expo/static/js/web/__common-5aedf9dc9ff96ce6c00e85c8910bde41.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-442c7d4962402738c7648ab4e479455b.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-c4a3357430f10224152afb0fc7ead139.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-fd2e610388e56f2f414259417d35b425.js", "/adhan-home-app/staging/_expo/static/js/web/account-9aa604fcd230f42600d94a71bdd7202e.js", "/adhan-home-app/staging/_expo/static/js/web/adab-a03350ad1d41f2e729ad12596ee2faf2.js", "/adhan-home-app/staging/_expo/static/js/web/admin-705a51d0f5a66f3333a1d2579170f918.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-24bdc9b31ca415affda5556c04c0d662.js", "/adhan-home-app/staging/_expo/static/js/web/ask-0c6a8f132960ab828120c4664a40e94f.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-98fa94d287f9565617290d9d97970ef0.js", "/adhan-home-app/staging/_expo/static/js/web/book-5cf4b04652c487cd9e5fcfdbf3397f54.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-6ecccf84e5f14c60e5c5997a66faa912.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-0ded5ab904586ada9951f494c447a597.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-86dfc80565aacd0160d3e9baa94698bd.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-dac4566e7f23edc9a66242007fbe22ed.js", "/adhan-home-app/staging/_expo/static/js/web/check-59d7654888db7778625c886732dfb184.js", "/adhan-home-app/staging/_expo/static/js/web/claim-e979e4164829ede3018567253bfdc423.js", "/adhan-home-app/staging/_expo/static/js/web/collections-354859c4ff92ba98fc2655ae2afdedac.js", "/adhan-home-app/staging/_expo/static/js/web/companions-42b944841c06963d3798716b5be94006.js", "/adhan-home-app/staging/_expo/static/js/web/consent-a86da2e276d9280ce21d11d078350e9d.js", "/adhan-home-app/staging/_expo/static/js/web/costs-102afd5ee3e72a1b27a66e08135bafe8.js", "/adhan-home-app/staging/_expo/static/js/web/dates-d50e2fe36385f584477717ac557f2ecd.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-0d8dfba81506c2622911fda4d1c56ed0.js", "/adhan-home-app/staging/_expo/static/js/web/discover-756b1d5ab0da8981745cf88b07916f8a.js", "/adhan-home-app/staging/_expo/static/js/web/duas-f05e6dcc34f030378bf215a2c45b617e.js", "/adhan-home-app/staging/_expo/static/js/web/edit-a7fdc18503454f45192dd0859ce0c3dd.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-a7d6f397af2ddb2c8a458e3d5d18167d.js", "/adhan-home-app/staging/_expo/static/js/web/entry-2e7087632726524179a4a0ba14cda50f.js", "/adhan-home-app/staging/_expo/static/js/web/events-bfe1f1bdfd32c7038ed121111a5e5c27.js", "/adhan-home-app/staging/_expo/static/js/web/explore-a8fcd495e35686cce096605c94f6d1a7.js", "/adhan-home-app/staging/_expo/static/js/web/features-28a83121b4421d74c936b637a0d84ae0.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-52c56b56cc1e5d66935c41ea72d4286e.js", "/adhan-home-app/staging/_expo/static/js/web/flights-b808e6603b4efe88597d323ee027a918.js", "/adhan-home-app/staging/_expo/static/js/web/food-7f73e58f4ed1cebc677dd4d7c35164f6.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-d0974f455cac3fb5d852e9f365fdc1d4.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-f91547be7065e15e1336fb219d605234.js", "/adhan-home-app/staging/_expo/static/js/web/french-376991ca5c01ac06f259d56591e9d60b.js", "/adhan-home-app/staging/_expo/static/js/web/german-2f9f13cfd07dd08e4a34f181bd708b5e.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-61ac2a0303752b5b065c65629c7640bf.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-27adfdb7a03d80fbb09a4985a8aa485f.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-d6066800229f88a40a5f401a9f6c8bdd.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-298b921f4209f3db7bd87dbadba5ac1c.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-f40a6d8b0f8d1637071b40a637514161.js", "/adhan-home-app/staging/_expo/static/js/web/halal-b2d161040998f3c5a6aa289d99f9cb62.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-12e6bd2315ac76cc1e7c41a75a2b2fe5.js", "/adhan-home-app/staging/_expo/static/js/web/heart-d5fb59fdc9887d2217e393f1619a8eb6.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-841662dade11de48cb5067fd0273d7c2.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-c29bb07e80b013fdc20c7b7c4651deeb.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-1431bf885ba2d8ae37565a51e690bc47.js", "/adhan-home-app/staging/_expo/static/js/web/history-640b3acfc1d1adb9fd8f51cccc1e5a79.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-e05f6955966f36766ba0aa6f8f49e722.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-8bcc90623b0aa37e3890279aac04001d.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-fa3a489716edacbf47b3164330419809.js", "/adhan-home-app/staging/_expo/static/js/web/index-0e50b0ee3246972999d5e61f78996191.js", "/adhan-home-app/staging/_expo/static/js/web/index-110bf507510c352b565c55636564e72b.js", "/adhan-home-app/staging/_expo/static/js/web/index-22a96a9bbb67cb55fe221030e7ecd3af.js", "/adhan-home-app/staging/_expo/static/js/web/index-3e084afc0657a7dae238d07239e111a7.js", "/adhan-home-app/staging/_expo/static/js/web/index-46a201ea835bcc30c27058ffd072b4cc.js", "/adhan-home-app/staging/_expo/static/js/web/index-552c3b414608d0da17e3df888b24f5a0.js", "/adhan-home-app/staging/_expo/static/js/web/index-6cfc2f64deb8dcb0a4cf1a9572f7eaa8.js", "/adhan-home-app/staging/_expo/static/js/web/index-73dfe16825bfecb5b6a1b8769d411073.js", "/adhan-home-app/staging/_expo/static/js/web/index-7a6087eb96caf3ed1d23375b967d5127.js", "/adhan-home-app/staging/_expo/static/js/web/index-81811cda824913f4045b233cb5f13bea.js", "/adhan-home-app/staging/_expo/static/js/web/index-91a865d2f675e292845de0d39991d93e.js", "/adhan-home-app/staging/_expo/static/js/web/index-9940460af8fb8aff71a7d59dad2aebd2.js", "/adhan-home-app/staging/_expo/static/js/web/index-a5fde34dd708681249f238e2bb0b1425.js", "/adhan-home-app/staging/_expo/static/js/web/index-a7f058aa189895532eec6b08ad1956c9.js", "/adhan-home-app/staging/_expo/static/js/web/index-aa5439d920f3abecbf672fceb12450ad.js", "/adhan-home-app/staging/_expo/static/js/web/index-cdb11d97daddada6b13dd10cc11d6473.js", "/adhan-home-app/staging/_expo/static/js/web/index-d915f82d0881365e67598b9451ba1db3.js", "/adhan-home-app/staging/_expo/static/js/web/index-eed89661edd2e2b1abd1a4d2c645d3eb.js", "/adhan-home-app/staging/_expo/static/js/web/index-f3eff4ec8e004b6b020049d37a2dc43f.js", "/adhan-home-app/staging/_expo/static/js/web/index-fd88a3119a6a4f72bd70e4bc7965e068.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-4ca233ed13d378df599560223d1463a0.js", "/adhan-home-app/staging/_expo/static/js/web/install-bfac2bace3a3968769cdf0296b2efb83.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-4638853ad7c9b5d512b5f51fc99075ff.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-aa807716ac01cc0ff683ea658d26e7f6.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-f025f76b9617ee81012333d572924cbe.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-15b1b7bedc4f7d8c7bb953464ebc0e6e.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-79e0b66bfba324d11f00b9bbe5b82aac.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-7cdf4b82d75d5dd18592d1fc291cc869.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-34e21e8321142e06d9a6d51ee74b131b.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-fed2f88530c0d29d466b1563305e2fe6.js", "/adhan-home-app/staging/_expo/static/js/web/kids-791ca8e962a38439e8b3200f6417aa55.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-14f1d294f69d0fda2e390d0a6c582b0a.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-89e60e28ce2c0af149f9e4fa95f4bfe5.js", "/adhan-home-app/staging/_expo/static/js/web/korean-6a8119af2ad1ac01b763c13f8f142596.js", "/adhan-home-app/staging/_expo/static/js/web/learn-4028302edd825f5b63cc5d06885e320b.js", "/adhan-home-app/staging/_expo/static/js/web/library-7b099f371fec3b7df0430ed0f32cfc34.js", "/adhan-home-app/staging/_expo/static/js/web/live-6e2dc563dd5ec44f0c2346feaab2b1ec.js", "/adhan-home-app/staging/_expo/static/js/web/location-acee7fb23c900e9346097b580473de0c.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-ab22a3372e74da674322459f913e0008.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-b5592916c501f145e001d25fe86cb8c2.js", "/adhan-home-app/staging/_expo/static/js/web/me-a5ed6f3e7f66ea492c6a0895949a61f3.js", "/adhan-home-app/staging/_expo/static/js/web/method-cb5efe398c34491dc719a30a9e67b06c.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-14810a38b6d77ff31453f175b2086e39.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-f957e9a2edf553a2e39b956b9dd07b9c.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-cc37c62ff0686315136be9dfa569bde1.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-5686d7f6976a679dac45d135f3a7b3dd.js", "/adhan-home-app/staging/_expo/static/js/web/names-e5e79d8806db5c98552fcb3f4307252d.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-bbf4eba9c74b9c5452a5e67d8d2cb479.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-cf1eb42fc96ae4610612d664d9c1d1c4.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-b623ec4a0e92c286fc9371e2df8255c1.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-cd9ff2bdd9133bc8be8f42ca596c7b57.js", "/adhan-home-app/staging/_expo/static/js/web/packing-e4437c4c3b0016e8913a7261d4d80329.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-3ce2dc4cd40b60101def532e624079d1.js", "/adhan-home-app/staging/_expo/static/js/web/persian-251c02b83ef6369896fea140ca492b14.js", "/adhan-home-app/staging/_expo/static/js/web/placement-1541f5df0fa4000cc526d9c4aa312fc3.js", "/adhan-home-app/staging/_expo/static/js/web/placement-464120a27fd91a8e1cd5c18fd32606f8.js", "/adhan-home-app/staging/_expo/static/js/web/places-2291bbb9225afe0f9de94a36ff1b0c85.js", "/adhan-home-app/staging/_expo/static/js/web/plan-1ba50b2c6c6f8b365f9cee9fad7105cb.js", "/adhan-home-app/staging/_expo/static/js/web/plan-c72b2ea2380cde7b993b960fa17b05e6.js", "/adhan-home-app/staging/_expo/static/js/web/plans-8bcd8f5df3c2eb8d9ada1d6a461c20bb.js", "/adhan-home-app/staging/_expo/static/js/web/player-8dde3b28f6d76752494ab61d662b22d2.js", "/adhan-home-app/staging/_expo/static/js/web/practice-4151e3ec6a52fbf56bc777a519e97d73.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-902da761a85fb0b092704e8f95fde6fe.js", "/adhan-home-app/staging/_expo/static/js/web/premium-88afbd15a928072558b9c196c1413f15.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-87fc95734d06950e96c4cb118f6d4c2c.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-676e12d7d71dbdf34897d73a3b5fe644.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-ea0dfa8199dedab91b96b7526b32a102.js", "/adhan-home-app/staging/_expo/static/js/web/protection-35aa88d6d8705330e36fba612aead002.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-8bf68a515ca070d54d8d06b3b9b5da3f.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-4712992307a8069b466726b9bcca4525.js", "/adhan-home-app/staging/_expo/static/js/web/questions-00367fbdcb27f55043da44cb393a8032.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-c07a36069ec7bc4f8e0a6a0a9c42ae9d.js", "/adhan-home-app/staging/_expo/static/js/web/quran-27c08020fb41bd8675f6d7e7a0debbb1.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-06c9aff0501dc4dce9f20c559f9c22ff.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-9925a5ee8f33d3bb050b5b9ee709ed11.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-b0d23c0921e6249cecb7201a2b053eed.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-c1578c5dcd6075579b2887c58c216d04.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-5193d3d6fab32cf151388728d1ffee14.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-7afc5291fd93a4f6276f9db53eb1d633.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-ad159adfdf4c4039cde766a50d3ce01a.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-60b7594f30caf1ddc2c42c679bffcd14.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-dda522a339b25ae106bffbee3bf12541.js", "/adhan-home-app/staging/_expo/static/js/web/record-f109ee3f2abcd5cda7ae705122185e50.js", "/adhan-home-app/staging/_expo/static/js/web/relief-1f5e07c281240db689eadc298c68736d.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-97d49c11b6ef64094cdb27b29d6286f4.js", "/adhan-home-app/staging/_expo/static/js/web/salah-717ee40546d9a5bb3685f9785a9354af.js", "/adhan-home-app/staging/_expo/static/js/web/saved-7dbe7dc1df2bf0fe528019db84fa18a2.js", "/adhan-home-app/staging/_expo/static/js/web/search-eab2b50ace4b178060f853deffa80b82.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-e8c559f2d8f5ebba9ef501f97ca36751.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-73ac938d86fc3606f3f09fcdbad4d31a.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-8c26bae9764941e3b7d5e635be1c5e94.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-6a23250ac297356560e6f12a4923cecb.js", "/adhan-home-app/staging/_expo/static/js/web/settings-9bf17938f7dbe7f2091f479d5d955339.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-9e7471ca4d224090103a67436daaf87e.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-d44c7350df2ac60de165cd1ecab28cec.js", "/adhan-home-app/staging/_expo/static/js/web/signs-ba5c74f4d101a3a8d8f8787f64ded6b5.js", "/adhan-home-app/staging/_expo/static/js/web/sira-c493b24169831f6b24f349697cc7caeb.js", "/adhan-home-app/staging/_expo/static/js/web/sources-da71397e33ac70a84650d12fdb7e34e0.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-f84fe641e461d13d8f62b4c34fe1ec31.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-496c42daad4c1189a254ff910d47f101.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-6f50ebd095f2b36909362ade4def8c34.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-e7328409bac7ec5c02432a6b652b9098.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-5c6803a25714d5aa015aa5c0dbfe1100.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-2c2744cccd9e300952a999e5ea15459b.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-5eb82c074699abab0702ab0579036068.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-7500bd229eac77ab91df37272ff26284.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-223d29b5b7232c7e2f559bbb5d7c68e6.js", "/adhan-home-app/staging/_expo/static/js/web/ten-9e525fb26ce1fc3b2594f2a22f480cf9.js", "/adhan-home-app/staging/_expo/static/js/web/terms-086f4a775610a2db15bbd02f330ec9a5.js", "/adhan-home-app/staging/_expo/static/js/web/today-4dd8d8d3455a873e6612aee9645d4a95.js", "/adhan-home-app/staging/_expo/static/js/web/tour-5e7ae49fd5fca0f07d88ddf8ce06ac53.js", "/adhan-home-app/staging/_expo/static/js/web/travel-719a1ec0007686a5168954cb6b4a9235.js", "/adhan-home-app/staging/_expo/static/js/web/trip-37ae6412b9369dcbcb88d29b9554bb85.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-efe3ab6b6da474a28014c4d6b0972409.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-140ee9f6185f93f28f638b8e6acf1a44.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-d19b875a44ba7e1da6adec9091c0b248.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-1208808f40a237e8cb218aedcc4fb8d8.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-0df4fbecf10c3c93446424d952b7e141.js", "/adhan-home-app/staging/_expo/static/js/web/visa-cf8b367ac35ac21183176c41eb85a994.js", "/adhan-home-app/staging/_expo/static/js/web/voice-92cc0fbb82b109812e82b6835dda3a99.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-2c82a55e9313542623ef6ff6942a57d1.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-cf60341ffa26193bdc1c8c050a0a2868.js", "/adhan-home-app/staging/_expo/static/js/web/women-27db901752b8db14b445b70c5db8725f.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-9a05a635bb3f78d9abe397a9e2e86a40.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-cdffc1532eeb3ebaa73f97014b365596.js"];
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

// Alerts sent by the server (web push), so they arrive even when Adhan Home is closed.
self.addEventListener('push', (event) => {
  let d = {};
  try {
    d = event.data ? event.data.json() : {};
  } catch (e) {
    d = { body: event.data ? event.data.text() : '' };
  }
  const title = d.title || 'Adhan Home';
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
