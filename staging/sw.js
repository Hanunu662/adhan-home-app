// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v168-rc34';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-192522b69e05f8fbd7c02db24b62f6e6.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-16e6bb62425bcee9973b9bc668f62312.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-c993bcc37c8f3e798f62bd843284e158.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-d39bc7c03ce616d9db09270fb4d258d2.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-82b118da66b4b3c28c320b1c1bcea59e.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-17fac4c2b4a32179678a97bad46fe95d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-344b31e10286b47f376c3e12bdca3234.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-542ad04adde3ac2a21ea15b97c3e4700.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-985cb65d0a58cd4c0f33b6e5dbaf2a91.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c098f77dda49396d6ba0f0ed6982f574.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c293c943fc1ecc1e6ea22be4185007a5.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c9726224113cbeb8140e5e0b2d182e92.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ccc650f7952a06d25227774e8520a5ec.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-f9721e6c0b30db07ec9c09175a1c5d53.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-ee0a7ca6a8bc3f2cab496a294131e560.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-f1d0ad458aca45b53c199654ef62ef46.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-914af4aeb1f24adb2caea08d6396b92d.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-b96ba82bbd7278471fa2930fc8bf4eeb.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-8a26106f21f282cc6bf8f3a132bc64f0.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-0bb1dda37ae2efb8c41c8e8b41862067.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-ffbbe6da52607a3f2819531af96c1beb.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-3149f65ee04cab0f936ae2bfc8a79f7a.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-2c5cd663b1ec7b9218b6eb81b6c34611.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-b91276dfde357c1a97b171211c5a948a.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-bb44abcbe328c323bbfe29efd892cf1f.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-ff351ef7621ddc2061dbf175108b137f.js", "/adhan-home-app/staging/_expo/static/js/web/__common-45eb802c6aefa59cea89acbc56f36d8f.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-79702679094d5dec4e1b973bae5fc107.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-c5c4f2adc047eceaa4fa7eef98db1a9b.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-f886a30de9cb6e5daad3ee61fdf466da.js", "/adhan-home-app/staging/_expo/static/js/web/account-d2e474e5148d89ed81ea216dc472b385.js", "/adhan-home-app/staging/_expo/static/js/web/adab-12d11eac132a33340f90527c04607ed9.js", "/adhan-home-app/staging/_expo/static/js/web/admin-402ce7d3704e8557259f9c791376bef8.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-004880447f6664156f5aa1e0d1d5ce69.js", "/adhan-home-app/staging/_expo/static/js/web/ask-24e53d31e53c22b70ffef0edc1935b0f.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-935f80a86362f62e606d978ceed91155.js", "/adhan-home-app/staging/_expo/static/js/web/book-93af6520331a0068c9c6562acb379a85.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-1ed1978f9633b1c41bba979c447331b4.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-37a88cf9b72400df8cbc98550f23eb31.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-b21a66d6137b8f25b4f92fdced467097.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-c81c33154737895a5f97dceb10cc7dd7.js", "/adhan-home-app/staging/_expo/static/js/web/check-e347909a5e5b08536098425b1965bda4.js", "/adhan-home-app/staging/_expo/static/js/web/claim-85ca8d0b35ecc5771d8fdc3005695ff0.js", "/adhan-home-app/staging/_expo/static/js/web/collections-e520b6d11e236ac3f643c298fbd5e413.js", "/adhan-home-app/staging/_expo/static/js/web/companions-0333740df0177d3e93d2c0a1d45eae6e.js", "/adhan-home-app/staging/_expo/static/js/web/consent-39e652d2ca6081cbd680de7dc9c394d5.js", "/adhan-home-app/staging/_expo/static/js/web/costs-bf1c407abc25d988b92c1974f9b0b75e.js", "/adhan-home-app/staging/_expo/static/js/web/dates-0e2bedb8d4d95bf92f19e3c7cea854e1.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-43ced4503834d51c55cf8b79ee5a640e.js", "/adhan-home-app/staging/_expo/static/js/web/discover-a3a63345e81305501cdda21e755358ee.js", "/adhan-home-app/staging/_expo/static/js/web/duas-6109cf93ca2e70ec2e6e7263ab762e12.js", "/adhan-home-app/staging/_expo/static/js/web/edit-46738cdc83d81c7ad0101e734fc6b8af.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-47c81b86f3a04cc48bb70e831c684390.js", "/adhan-home-app/staging/_expo/static/js/web/entry-81832eb350b9012a41d4e0d3dd6a5d23.js", "/adhan-home-app/staging/_expo/static/js/web/events-e0cb70731a789449bd893201127e3090.js", "/adhan-home-app/staging/_expo/static/js/web/explore-804d09d9f607f014020689e3bf18ef2c.js", "/adhan-home-app/staging/_expo/static/js/web/features-e5c84e87994d11197486759a2cfd0e7b.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-fd0f5a013cf5338f9f2c1718445b09a3.js", "/adhan-home-app/staging/_expo/static/js/web/flights-ae965c13911927b0fd5432a76ad39128.js", "/adhan-home-app/staging/_expo/static/js/web/food-15b28e1643a30db7f9d6d1110191b866.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-39dd043485d0fe90a3b0b93b4f479411.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-e30a26b1c40745fd955042d2d6697606.js", "/adhan-home-app/staging/_expo/static/js/web/french-f6e61a58d2b12d4f1408af59aeb3df1b.js", "/adhan-home-app/staging/_expo/static/js/web/german-21f7a9aa1a2737d85c24f3a8bb6e94ba.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-722d0a492fb2e0344cf48cc146897d1c.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-8e744da794d9d09481d943f4131c8ad3.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-dd7f8b20bd17044b8bf0c52ac5cd79e2.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-801ba9c73b348861a1e88f2ca95a397f.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-b7abac0d3faca83dce66ef3526a62b53.js", "/adhan-home-app/staging/_expo/static/js/web/halal-105235b97af0262b1b09084ce253417d.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-edf6ccf94a46aa936d5c9da8bad775b2.js", "/adhan-home-app/staging/_expo/static/js/web/heart-19acb2f56393173876ef726365345e64.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-35a598a925748c3c95abf0cdda5552dc.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-1d853fdf30a9aa84e33c33afa4b5f912.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-f459247c9a8253adf51c90fd766f808c.js", "/adhan-home-app/staging/_expo/static/js/web/history-cadf44290cf56c8f54a667fbf8bce0a3.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-9c42e48065fc604c6d04f0bfd62cdd1e.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-834aeed618784f532ac20a714d25c614.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-77a4fbe537e10ba0bae3bd2ec4af97e6.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-7aed5d95469759a1af2d72229437bd55.js", "/adhan-home-app/staging/_expo/static/js/web/index-035da5172c6e910f557f0b11304ae23c.js", "/adhan-home-app/staging/_expo/static/js/web/index-13419d39f1bf516014b199a9d77402d9.js", "/adhan-home-app/staging/_expo/static/js/web/index-2e062e67ef34a288ddb67220176eb13e.js", "/adhan-home-app/staging/_expo/static/js/web/index-434ab577e9b372cdbfa0c25ca80c0035.js", "/adhan-home-app/staging/_expo/static/js/web/index-4a6e8018b6366f97550321a0949f0489.js", "/adhan-home-app/staging/_expo/static/js/web/index-54614e666043d0a50b56be07fb9531c3.js", "/adhan-home-app/staging/_expo/static/js/web/index-580a9370d35352c62419cc941b133856.js", "/adhan-home-app/staging/_expo/static/js/web/index-5e2964dd07db7cf4b0a8102d10b7e935.js", "/adhan-home-app/staging/_expo/static/js/web/index-6860b0b337426dbd7f1ab515c89d3e74.js", "/adhan-home-app/staging/_expo/static/js/web/index-6a27e10cd0d45905a06beb4b69fb476e.js", "/adhan-home-app/staging/_expo/static/js/web/index-863c9c382ce1ee4149a85893687c0c0d.js", "/adhan-home-app/staging/_expo/static/js/web/index-97f3e50931e57264ec4dd0a30aa2b161.js", "/adhan-home-app/staging/_expo/static/js/web/index-9a1215ec7d0c52df4e63ed73a084785f.js", "/adhan-home-app/staging/_expo/static/js/web/index-a689147024a9b08b08730dba476f7c3d.js", "/adhan-home-app/staging/_expo/static/js/web/index-a9356c5005066858e3fbad6f8419c31e.js", "/adhan-home-app/staging/_expo/static/js/web/index-b05d31423787b314c40fba373b9c5080.js", "/adhan-home-app/staging/_expo/static/js/web/index-b9ffeb4578f1a6717664a765747a4a37.js", "/adhan-home-app/staging/_expo/static/js/web/index-bf82989933439250237016f4c9eaaea0.js", "/adhan-home-app/staging/_expo/static/js/web/index-e21fc738c3bb4094ceedadc15aa876fe.js", "/adhan-home-app/staging/_expo/static/js/web/index-e2552c44502a93781dc392f46307fdda.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-ac8947f3a8de6d181b8e853a61ddd6d0.js", "/adhan-home-app/staging/_expo/static/js/web/install-192cf76778fa0db9c2c09df4c1243e33.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-03c1eed139ca5eebcd10ef12ae0b0a6f.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-581b65067276fa82abca243adbcb94ad.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-3e24e11632355b3516ec9f687b48d11b.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-970fe8cbbf3a30f291a3a193bff14d16.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-4a017d98882e5cd6a192e132cbe26ebb.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-c0af7966bd09f2f4efb91874e79df1fc.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-206805c0dc7d6d1bc313646a4f4c2738.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-987ae686e9f528c3b86aab74f626d796.js", "/adhan-home-app/staging/_expo/static/js/web/kids-0109d88507b54bf0d3d9084b009a30c3.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-0581885817a3de73f707f3364ecafd54.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-f82f9e9ae616ed3b661d57d7363cd836.js", "/adhan-home-app/staging/_expo/static/js/web/korean-2075a6c58f5ec0485de088b2f2e5c9af.js", "/adhan-home-app/staging/_expo/static/js/web/learn-8894bef3eee2ce1c3b16ee9218ebde75.js", "/adhan-home-app/staging/_expo/static/js/web/library-2fe462f35f2b1a0134da5c0be690be80.js", "/adhan-home-app/staging/_expo/static/js/web/live-cb31803a4d8948239c1406cd198d196a.js", "/adhan-home-app/staging/_expo/static/js/web/location-2d41f8be777e0fce5621cb754c43277f.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-2dd3ccadb84c2083171861505dcd11b9.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-08512721bd0d726c30edc276f4380df4.js", "/adhan-home-app/staging/_expo/static/js/web/me-7eb24be7a68e53ceb29a6e240f57c62b.js", "/adhan-home-app/staging/_expo/static/js/web/method-772da199becffb055d3756f3971b55f7.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-071ccb289b0a254e282a478bb4666974.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-af735cbfd0cb271df41035f63710783e.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-ceff0585ca30ff294340b11287710fbf.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-ad150869c0987996d3c9427a82f080a0.js", "/adhan-home-app/staging/_expo/static/js/web/names-98a4497c9fa847a71f6110ab29c11f9a.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-ebb604fab1e2cf05531641060c86a37b.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-c2ec0dd39af16310cb6c7cdb305cfe5d.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-ae2fcd040884f9018c5b2cfd3322abb3.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-25f5e4eae69e3b1c11baf39aec239668.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-5523926839dc5d6f84b6bb7704bc33d4.js", "/adhan-home-app/staging/_expo/static/js/web/packing-7b104dae82c29eb1931ab7d29fde6ba1.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-57f2e3740c1faadce469718f8bc584d5.js", "/adhan-home-app/staging/_expo/static/js/web/persian-fa1f16e6dbd4b6d3dadda3bf090ba49c.js", "/adhan-home-app/staging/_expo/static/js/web/placement-a5efd48a4d60960d77c6ba3720fc7d31.js", "/adhan-home-app/staging/_expo/static/js/web/placement-dcd229908ee880ed622813c9bde6b9db.js", "/adhan-home-app/staging/_expo/static/js/web/places-9c20f83974a1e5be2702d46e77cf4f6a.js", "/adhan-home-app/staging/_expo/static/js/web/plan-1452cee3afae4f7359613db310172e12.js", "/adhan-home-app/staging/_expo/static/js/web/plan-872c12f38e0559059a28f288cd1d6b04.js", "/adhan-home-app/staging/_expo/static/js/web/plans-533f71735237e96451a0b15adaae2247.js", "/adhan-home-app/staging/_expo/static/js/web/player-e6c08ba0db4148c5dd76ffee3720d2cf.js", "/adhan-home-app/staging/_expo/static/js/web/practice-18f52f0449a4702f75d0f86f0897a7ea.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-83f7bd412e7e5603ff75e287aa2c492a.js", "/adhan-home-app/staging/_expo/static/js/web/premium-8fa2eec21c54c4b0b35d58fc7c542648.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-c7c900797099f51389b2030e1d1041a3.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-35e373e5821703578ae90ceceae5cdb1.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-e2438035dac7cf95e84d0be36132e8a6.js", "/adhan-home-app/staging/_expo/static/js/web/protection-92b855da96296ed2d39bee70a09bb853.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-964a42ece4f55e5c21b009dcc3cb17d4.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-3023e3b197c6bb8ee08c815dd756a970.js", "/adhan-home-app/staging/_expo/static/js/web/questions-7d5368b3a83dc5182d8c653b2cc686a1.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-afab45bdadbd1e893feab6c1ecc485e5.js", "/adhan-home-app/staging/_expo/static/js/web/quran-592fa68f0186af33cd4cf71e1b5da08e.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-da49387d61b83c126d5788d4c1a13a1b.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-f9b4285edd0efcd475969be62d4e8d24.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-c4966e54046cd65cb4b47f549383fbd7.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-41c0898d2f30bd30c833db0cd38a4d19.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-0a4a915f3f033c6ed45e86636c8bdc8d.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-7de5eab009a6f1eb6393a072fa2f326d.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-f2458b5def89f3a3409785060ecf1d66.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-8569b2b501ad6187a23f04060789692c.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-945c573bc484a3a7fbe70c115437f7d9.js", "/adhan-home-app/staging/_expo/static/js/web/record-18ce85326c7bed44862693ed40d3afc8.js", "/adhan-home-app/staging/_expo/static/js/web/relief-6d43fab64636f151ff7706b52c5f6746.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-9b2de77543bbde984b0e0adc54ff403f.js", "/adhan-home-app/staging/_expo/static/js/web/salah-7b1b89ffea119501c515d8f7e467464d.js", "/adhan-home-app/staging/_expo/static/js/web/saved-7fdbbc649bc362dca35119e7f9de83ea.js", "/adhan-home-app/staging/_expo/static/js/web/search-2bd833434f6fa7a66887baf31d9a09fc.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-8ddb5d0ab595d5ea1eeb1a821c1ee75c.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-7b53f09f393267d9c52ad123230a6d2b.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-5bc826ca2afd138b8bda60645543ee9a.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-f31596ea338578ba1634cb12b4b16c06.js", "/adhan-home-app/staging/_expo/static/js/web/settings-96385236aacedffa4cbaf784bd4c85ec.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-8b9a5c78db3ceeba804e611a4ae03c12.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-a6b7540d10d6c466b6257b007739ab87.js", "/adhan-home-app/staging/_expo/static/js/web/signs-fc6c0bbc299fad6f96e094bd1a7cf8dc.js", "/adhan-home-app/staging/_expo/static/js/web/sira-42a16ed2734d00562f9328d57c7e23e3.js", "/adhan-home-app/staging/_expo/static/js/web/sources-01065efa3fa0809a5f7cb22225d72d09.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-52b01f72a4c8fd1704c89be7abf0103a.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-a99c523e354a1633311ecf5aea02eefd.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-1645e7d50a22c1bebd9f4c6d4e8289c5.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-16d55fd26037d96a60bf57eb15ee3f26.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-75dfe2b7f897f2bcf4d63a638bb3bdac.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-43f37df8fe3bc4e224a95a24368ae6b5.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-cf84aeebc5158d5462e1c4efa504776c.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-59983ec3248cac6d08cc7b023000f0f6.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-e7e6f554b06ed504c1abb22b3649cafe.js", "/adhan-home-app/staging/_expo/static/js/web/ten-dd76f4078d66dcef70a34b7230e07ae2.js", "/adhan-home-app/staging/_expo/static/js/web/terms-2698cf68dcbefd7c80c37b50deb9c245.js", "/adhan-home-app/staging/_expo/static/js/web/today-f92da36b1e721b7f5c3fe13a4276e4c4.js", "/adhan-home-app/staging/_expo/static/js/web/tour-2c0d0a33bd69415d11bf2402bb608d7e.js", "/adhan-home-app/staging/_expo/static/js/web/travel-7443d4dca35a5f97292d6c156775c334.js", "/adhan-home-app/staging/_expo/static/js/web/trip-a106c05dc6b4c2b4d160c611bf4b1eb0.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-4a3e4adea09b1dcf039158127d7e673d.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-2b6efb28dfb9541d793f9ff413d4ab2f.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-9856bd3ae914128a222cfd79601fcf8a.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-eba9ece9de98503256c9de6965b4746e.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-155fb4bed97b80e08d3e9a711537f278.js", "/adhan-home-app/staging/_expo/static/js/web/visa-491e843a4979de9b04e4c4dc62dfb879.js", "/adhan-home-app/staging/_expo/static/js/web/voice-24b331a679526d7b209c6dbd6f8f1d8e.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-25c69c80286af426b71f93eaac537718.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-704eac21b4f508811c9b1bf330eaa7f8.js", "/adhan-home-app/staging/_expo/static/js/web/women-918484c4f450f58fd1a15b4ef7d60d80.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-3095e50b3ca6036133336d9f11121a01.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-68e0dcb4c59af422e42a43412fd116c0.js"];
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
