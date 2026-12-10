// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v168-rc33';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-192522b69e05f8fbd7c02db24b62f6e6.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-16e6bb62425bcee9973b9bc668f62312.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-8748decfc87689e87e6d62618a89658d.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-f5e2b5d98d88286d3d1b51df562c00d6.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-b26dda840304657e5e5961af9c7af104.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-17e16bbe79c447d5fee6f9d676d2a227.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-301f0733124a75120fef4df76023f25f.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-450cd90900e4410c1411276e3a1c01a6.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-542ad04adde3ac2a21ea15b97c3e4700.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-7165ce677f9588c23a8b52e5de436c56.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-723301f118ea4b5e79378c5c14c228d5.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b95949f8dcb7ff5d7807020af0a9b5df.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-cadd48927d060e611c76d2fc62b2173f.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-e545e237835bc001240a8edb36cefe1f.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-4fb46f0dabb2b5292232fb0c4f3ecb92.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-cda01594536ad158818c4f2902dd573d.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-ae3c0bf86bc40e283f10d21538f00dd7.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-cc1f491b41d45fc5ab8ae4307b1a2d15.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-8414794a7e1f1766672d82d97daf456a.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-68b47fc31cf37a3dfab2df4c93afc730.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-ffbbe6da52607a3f2819531af96c1beb.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-f78014855e58ad647cd7a864af254d32.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-2c5cd663b1ec7b9218b6eb81b6c34611.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-3796c67cf24b79601308d19ae992bb54.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-d359b9ec2a692a474e9784a3c5d20f52.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-ff351ef7621ddc2061dbf175108b137f.js", "/adhan-home-app/staging/_expo/static/js/web/__common-a2e05fac56e392fba81655a00287ece6.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-79702679094d5dec4e1b973bae5fc107.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-ba568cd04b375297c43a08bb25ab463a.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-74177f2c6620638371e4f32ad24bf52e.js", "/adhan-home-app/staging/_expo/static/js/web/account-2c04467a924e5c0fd8b0e526ed781f1d.js", "/adhan-home-app/staging/_expo/static/js/web/adab-12d11eac132a33340f90527c04607ed9.js", "/adhan-home-app/staging/_expo/static/js/web/admin-d1954f0e7ea475cbd32db92e8969fc18.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-004880447f6664156f5aa1e0d1d5ce69.js", "/adhan-home-app/staging/_expo/static/js/web/ask-21a33d59a12aa63ce30122151e2a7c50.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-935f80a86362f62e606d978ceed91155.js", "/adhan-home-app/staging/_expo/static/js/web/book-93af6520331a0068c9c6562acb379a85.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-1ed1978f9633b1c41bba979c447331b4.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-dc6d06d626123db90b9554913a278a7e.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-b21a66d6137b8f25b4f92fdced467097.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-c81c33154737895a5f97dceb10cc7dd7.js", "/adhan-home-app/staging/_expo/static/js/web/check-86fd5f4ea387fabc628ab1da2de61bcd.js", "/adhan-home-app/staging/_expo/static/js/web/claim-461b1320a96d791eea3a356714e7cf24.js", "/adhan-home-app/staging/_expo/static/js/web/collections-e520b6d11e236ac3f643c298fbd5e413.js", "/adhan-home-app/staging/_expo/static/js/web/companions-0333740df0177d3e93d2c0a1d45eae6e.js", "/adhan-home-app/staging/_expo/static/js/web/consent-26a2aecf53cd8a78f8d7ae926970b5f3.js", "/adhan-home-app/staging/_expo/static/js/web/costs-fcf82d4cf95209d733a89103aa37f135.js", "/adhan-home-app/staging/_expo/static/js/web/dates-0e2bedb8d4d95bf92f19e3c7cea854e1.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-d6be2a4afc8aa7e6fc7cf51204ee5dd6.js", "/adhan-home-app/staging/_expo/static/js/web/discover-a3a63345e81305501cdda21e755358ee.js", "/adhan-home-app/staging/_expo/static/js/web/duas-c32b608d72c06616ab01dcd2492895af.js", "/adhan-home-app/staging/_expo/static/js/web/edit-d18ced2800a9dc554c02d1995436bd9c.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-2b1b6efa6a00429f8359dc4db2d34850.js", "/adhan-home-app/staging/_expo/static/js/web/entry-2f2996a69e32e426eea55886d45a430c.js", "/adhan-home-app/staging/_expo/static/js/web/events-732a34d6dd06164c83e48422dffe0cc5.js", "/adhan-home-app/staging/_expo/static/js/web/explore-804d09d9f607f014020689e3bf18ef2c.js", "/adhan-home-app/staging/_expo/static/js/web/features-e5c84e87994d11197486759a2cfd0e7b.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-6adbf43fb5efd6bf95cd25882f54c4ab.js", "/adhan-home-app/staging/_expo/static/js/web/flights-f96cdddd6c6a9380030398e058b51c36.js", "/adhan-home-app/staging/_expo/static/js/web/food-d0671fa6aacacbc05494561411bd8931.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-39dd043485d0fe90a3b0b93b4f479411.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-97f9c7df673ac8b845ea77eebcd505d7.js", "/adhan-home-app/staging/_expo/static/js/web/french-f6e61a58d2b12d4f1408af59aeb3df1b.js", "/adhan-home-app/staging/_expo/static/js/web/german-21f7a9aa1a2737d85c24f3a8bb6e94ba.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-722d0a492fb2e0344cf48cc146897d1c.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-3e2b2dd96e14a798971f263011d97e34.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-dd7f8b20bd17044b8bf0c52ac5cd79e2.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-08974385ae5472abb58e4db056ebbb5b.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-b7abac0d3faca83dce66ef3526a62b53.js", "/adhan-home-app/staging/_expo/static/js/web/halal-105235b97af0262b1b09084ce253417d.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-edf6ccf94a46aa936d5c9da8bad775b2.js", "/adhan-home-app/staging/_expo/static/js/web/heart-19acb2f56393173876ef726365345e64.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-35a598a925748c3c95abf0cdda5552dc.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-1d853fdf30a9aa84e33c33afa4b5f912.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-370601fa935f8a80eeeda9595c052089.js", "/adhan-home-app/staging/_expo/static/js/web/history-cadf44290cf56c8f54a667fbf8bce0a3.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-9c42e48065fc604c6d04f0bfd62cdd1e.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-834aeed618784f532ac20a714d25c614.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-77a4fbe537e10ba0bae3bd2ec4af97e6.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-7aed5d95469759a1af2d72229437bd55.js", "/adhan-home-app/staging/_expo/static/js/web/index-0f0264686b951e556ee2c0416c74d45e.js", "/adhan-home-app/staging/_expo/static/js/web/index-28fbe33d964a6fcfb316c39db5e015ce.js", "/adhan-home-app/staging/_expo/static/js/web/index-2e062e67ef34a288ddb67220176eb13e.js", "/adhan-home-app/staging/_expo/static/js/web/index-434ab577e9b372cdbfa0c25ca80c0035.js", "/adhan-home-app/staging/_expo/static/js/web/index-580a9370d35352c62419cc941b133856.js", "/adhan-home-app/staging/_expo/static/js/web/index-5e2964dd07db7cf4b0a8102d10b7e935.js", "/adhan-home-app/staging/_expo/static/js/web/index-66a9721cfa352436fd6755fdcf847505.js", "/adhan-home-app/staging/_expo/static/js/web/index-6c198fc4ebb477c4fa9f652e9acfcdf0.js", "/adhan-home-app/staging/_expo/static/js/web/index-75e383ad639b333522ce24a144666107.js", "/adhan-home-app/staging/_expo/static/js/web/index-831b72980149c6e282a7c60e785f7525.js", "/adhan-home-app/staging/_expo/static/js/web/index-83311854164ec4bc468735de5d39df3b.js", "/adhan-home-app/staging/_expo/static/js/web/index-863c9c382ce1ee4149a85893687c0c0d.js", "/adhan-home-app/staging/_expo/static/js/web/index-868fe1d8978b8dd365dbc8c85f342860.js", "/adhan-home-app/staging/_expo/static/js/web/index-9a1215ec7d0c52df4e63ed73a084785f.js", "/adhan-home-app/staging/_expo/static/js/web/index-a689147024a9b08b08730dba476f7c3d.js", "/adhan-home-app/staging/_expo/static/js/web/index-a9356c5005066858e3fbad6f8419c31e.js", "/adhan-home-app/staging/_expo/static/js/web/index-b21c7b63a0a5aa9eda13f56eee1b6609.js", "/adhan-home-app/staging/_expo/static/js/web/index-b3135588f562b1cc4ed166bb346dc277.js", "/adhan-home-app/staging/_expo/static/js/web/index-b9ffeb4578f1a6717664a765747a4a37.js", "/adhan-home-app/staging/_expo/static/js/web/index-db53be17fe934380450aefb1d27033f6.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-ac8947f3a8de6d181b8e853a61ddd6d0.js", "/adhan-home-app/staging/_expo/static/js/web/install-6be0740dfb0c0374fb603e79ac4928d3.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-0a5d74706af3bcdd4286dd0c5d796d14.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-581b65067276fa82abca243adbcb94ad.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-c2c37e7b4263a57b538cff4b5b8cf37c.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-970fe8cbbf3a30f291a3a193bff14d16.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-4a017d98882e5cd6a192e132cbe26ebb.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-a0ddad45599502c9127832d3d36e37c7.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-206805c0dc7d6d1bc313646a4f4c2738.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-987ae686e9f528c3b86aab74f626d796.js", "/adhan-home-app/staging/_expo/static/js/web/kids-0109d88507b54bf0d3d9084b009a30c3.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-0581885817a3de73f707f3364ecafd54.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-f82f9e9ae616ed3b661d57d7363cd836.js", "/adhan-home-app/staging/_expo/static/js/web/korean-2075a6c58f5ec0485de088b2f2e5c9af.js", "/adhan-home-app/staging/_expo/static/js/web/learn-8894bef3eee2ce1c3b16ee9218ebde75.js", "/adhan-home-app/staging/_expo/static/js/web/library-e6a110617fe349928c19466e79c73018.js", "/adhan-home-app/staging/_expo/static/js/web/live-cb31803a4d8948239c1406cd198d196a.js", "/adhan-home-app/staging/_expo/static/js/web/location-34b8fb86edc9508688daeb7fee99c3ad.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-2dd3ccadb84c2083171861505dcd11b9.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-08512721bd0d726c30edc276f4380df4.js", "/adhan-home-app/staging/_expo/static/js/web/me-b56477478a71d469debea76596d46f60.js", "/adhan-home-app/staging/_expo/static/js/web/method-772da199becffb055d3756f3971b55f7.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-1f08ba9af0c191ae3607b5fb883ec916.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-af735cbfd0cb271df41035f63710783e.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-ceff0585ca30ff294340b11287710fbf.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-ad150869c0987996d3c9427a82f080a0.js", "/adhan-home-app/staging/_expo/static/js/web/names-98a4497c9fa847a71f6110ab29c11f9a.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-0f0b0c257a1e391aa4cc79a2ce27e342.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-c2ec0dd39af16310cb6c7cdb305cfe5d.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-ae2fcd040884f9018c5b2cfd3322abb3.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-8823b7e0b7570676487c8b819462bc6b.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-6e09f1f974d6b70c8bba414205412ab3.js", "/adhan-home-app/staging/_expo/static/js/web/packing-1c40e0db46b972947506d66d8a99fe5d.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-57f2e3740c1faadce469718f8bc584d5.js", "/adhan-home-app/staging/_expo/static/js/web/persian-fa1f16e6dbd4b6d3dadda3bf090ba49c.js", "/adhan-home-app/staging/_expo/static/js/web/placement-a5efd48a4d60960d77c6ba3720fc7d31.js", "/adhan-home-app/staging/_expo/static/js/web/placement-dcd229908ee880ed622813c9bde6b9db.js", "/adhan-home-app/staging/_expo/static/js/web/places-4937a6231493289534bfabd79d2f1086.js", "/adhan-home-app/staging/_expo/static/js/web/plan-9aa6380b24756c92ced380189455890a.js", "/adhan-home-app/staging/_expo/static/js/web/plan-dc11bfbe95085f6c24a7faca589a4344.js", "/adhan-home-app/staging/_expo/static/js/web/plans-533f71735237e96451a0b15adaae2247.js", "/adhan-home-app/staging/_expo/static/js/web/player-edb29965f52fd21989d1fe56c8ecff79.js", "/adhan-home-app/staging/_expo/static/js/web/practice-0cb781f66924591ec1ff3dc63524bb01.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-83f7bd412e7e5603ff75e287aa2c492a.js", "/adhan-home-app/staging/_expo/static/js/web/premium-8fa2eec21c54c4b0b35d58fc7c542648.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-ed3439604173a74bec11bcf3f6886f79.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-8e5ac82485da89b7426be84360f67a18.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-e2438035dac7cf95e84d0be36132e8a6.js", "/adhan-home-app/staging/_expo/static/js/web/protection-92b855da96296ed2d39bee70a09bb853.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-964a42ece4f55e5c21b009dcc3cb17d4.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-c7881d64ce358bbcbcaaafabcf6eb527.js", "/adhan-home-app/staging/_expo/static/js/web/questions-7d5368b3a83dc5182d8c653b2cc686a1.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-ef2ca3506b47b001a25280c9c4d6fd3f.js", "/adhan-home-app/staging/_expo/static/js/web/quran-592fa68f0186af33cd4cf71e1b5da08e.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-da49387d61b83c126d5788d4c1a13a1b.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-f9b4285edd0efcd475969be62d4e8d24.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-936f6766e2b374905a621e9167a74c05.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-f5edb0e6303fcd96cad85304bca752a4.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-0a4a915f3f033c6ed45e86636c8bdc8d.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-7de5eab009a6f1eb6393a072fa2f326d.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-f2458b5def89f3a3409785060ecf1d66.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-8569b2b501ad6187a23f04060789692c.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-945c573bc484a3a7fbe70c115437f7d9.js", "/adhan-home-app/staging/_expo/static/js/web/record-5934938faba2f81009507408a60e720e.js", "/adhan-home-app/staging/_expo/static/js/web/relief-6d43fab64636f151ff7706b52c5f6746.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-9b2de77543bbde984b0e0adc54ff403f.js", "/adhan-home-app/staging/_expo/static/js/web/salah-7b1b89ffea119501c515d8f7e467464d.js", "/adhan-home-app/staging/_expo/static/js/web/saved-41affb4ef1a404c294a50e212cfcfc7a.js", "/adhan-home-app/staging/_expo/static/js/web/search-798b639f06df156d8d67ec40cfa30749.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-8b2e3078ec5cd4839309f913230c211c.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-7b53f09f393267d9c52ad123230a6d2b.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-5bc826ca2afd138b8bda60645543ee9a.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-f31596ea338578ba1634cb12b4b16c06.js", "/adhan-home-app/staging/_expo/static/js/web/settings-cd0e62e90bd992d0c3ae91dff7530627.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-8b9a5c78db3ceeba804e611a4ae03c12.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-8c9c9bbe1c952b5d30d92439d35a27a8.js", "/adhan-home-app/staging/_expo/static/js/web/signs-fc6c0bbc299fad6f96e094bd1a7cf8dc.js", "/adhan-home-app/staging/_expo/static/js/web/sira-2dd5a38ce294d9f350c7d7d98d96f712.js", "/adhan-home-app/staging/_expo/static/js/web/sources-01065efa3fa0809a5f7cb22225d72d09.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-52b01f72a4c8fd1704c89be7abf0103a.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-b2121f336953d549b2ac119cb10b1c00.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-1645e7d50a22c1bebd9f4c6d4e8289c5.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-16d55fd26037d96a60bf57eb15ee3f26.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-75dfe2b7f897f2bcf4d63a638bb3bdac.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-43f37df8fe3bc4e224a95a24368ae6b5.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-cf84aeebc5158d5462e1c4efa504776c.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-59983ec3248cac6d08cc7b023000f0f6.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-6622a0f4e85c746454b463324e34afef.js", "/adhan-home-app/staging/_expo/static/js/web/ten-dd76f4078d66dcef70a34b7230e07ae2.js", "/adhan-home-app/staging/_expo/static/js/web/terms-2698cf68dcbefd7c80c37b50deb9c245.js", "/adhan-home-app/staging/_expo/static/js/web/today-f92da36b1e721b7f5c3fe13a4276e4c4.js", "/adhan-home-app/staging/_expo/static/js/web/tour-79156ff77b75febc80393acac87ded3a.js", "/adhan-home-app/staging/_expo/static/js/web/travel-7443d4dca35a5f97292d6c156775c334.js", "/adhan-home-app/staging/_expo/static/js/web/trip-098d809946cce49031ad27cfa46eca92.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-cc6b336194227cf7658307628484b59a.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-2b6efb28dfb9541d793f9ff413d4ab2f.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-906796cb481853a15ccae0538ab1c2f0.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-eba9ece9de98503256c9de6965b4746e.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-155fb4bed97b80e08d3e9a711537f278.js", "/adhan-home-app/staging/_expo/static/js/web/visa-ad99314be4b250260ce9e7b03519566a.js", "/adhan-home-app/staging/_expo/static/js/web/voice-f1ba4df795a17a9d15b14a1fe624ba5a.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-25c69c80286af426b71f93eaac537718.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-0c0d6446e572984d5f52dec496aafc92.js", "/adhan-home-app/staging/_expo/static/js/web/women-918484c4f450f58fd1a15b4ef7d60d80.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-3095e50b3ca6036133336d9f11121a01.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-68e0dcb4c59af422e42a43412fd116c0.js"];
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
