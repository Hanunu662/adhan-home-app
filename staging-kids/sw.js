// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-kids-v185';
const BASE = '/adhan-home-app/staging-kids';
const SHELL = [BASE + '/', BASE + '/manifest.webmanifest', BASE + '/icons/icon-192.png', BASE + '/icons/icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

// Hashed app files and fonts never change, so they live in their own cache that survives updates:
// after a new version only the files that actually changed are downloaded again.
const ASSETS = 'adhan-home-staging-kids-assets';
const KEEP_ASSETS = 300;

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      // Only old app shells. Saved books, voices and audio live in their own caches and must survive updates.
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('adhan-home-staging-kids-v') && k !== VERSION).map((k) => caches.delete(k))))
      // Old versions' files pile up; keep the newest few hundred.
      .then(() => caches.open(ASSETS))
      .then((c) => c.keys().then((reqs) => Promise.all(reqs.slice(0, Math.max(0, reqs.length - KEEP_ASSETS)).map((r) => c.delete(r)))))
      .then(() => self.clients.claim()),
  );
});

// Every screen's code, listed by the build. After the page asks (see index.html), the files not yet
// saved are fetched one at a time, so screens never opened still work offline later.
const CHUNKS = ["/adhan-home-app/staging-kids/_expo/static/js/web/+not-found-0e360bb07a3b5272595d1bce57800b31.js", "/adhan-home-app/staging-kids/_expo/static/js/web/GoogleMap-bdd7c8c16cfdc79c9644d36dad8a1d2e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[ch]-1fbf64979319ab62ed28b1b5401b2762.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[ch]-62e2ccdd879a7f9684dc8dd627d51763.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[code]-e6b3bdb2f011b115ed87871ec0586bd1.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-03acb95c641c8799630bd6488fe9a55a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-3fbfa90994a1a1f89cf3f1b4836efd96.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-543f4aa81e3eeb4545b4a4418b4afe01.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-5d4e24be39e26666606d0cf28dbdf9d9.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-5ea43cef555914a3af57ecc7567b490d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-6ee0f8adcfeb99b17cc4d5235c9d0842.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-943eea1fea9efe7ceda266a20e1c0fae.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-a5dc0776eb6efc23c71a5eadad224aad.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-b9838efdc86dee337d7365bed9065170.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-d591a90c658c58825f165ebf9508bff1.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-d7138ffaf2ee8552d3e39c36f8400d28.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-f2e61e01f642980762f89d771371ab41.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[id]-f3a53b89b567ef270f4e125afeed9932.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[key]-d62e2e990a62fd2459fb13ba5068feb0.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[kind]-b8948d779a87fccc6ef50597c60bf778.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[lesson]-3a32e85ff8d8794c8d39292bc2f12a36.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[lesson]-a98ae663105e6f65877bd3a998123ce1.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[n]-33e38c5751346e92699500541ee003d3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[page]-2d12d3ee43077e97d454e029a5fcd621.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[page]-a249ccf321817fe65b0652d39cb75a76.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[set]-fce80052d70b7dcd98d01e606ad49467.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[surah]-2524a5baa6e0b181ac4eb3601049f875.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[surah]-505110d29dff2a53c0eb2b1a769cc797.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[surah]-7f9a7725a93646834aadc4f5c34c0d03.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[surah]-a46a1a544c14ffb652909dc595f38930.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[surah]-d494b27ead7edf7bf413004e60b44156.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[surah]-e4fcb5c1f500b25eaa10b89b8af3244a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[surah]-fe587d740e4c5b1a66e7a0a598bfdaf2.js", "/adhan-home-app/staging-kids/_expo/static/js/web/[track]-aa40fcf48d30da7650d59b65e06e9865.js", "/adhan-home-app/staging-kids/_expo/static/js/web/__common-9d6d46d2184c32f71728dde782a000b3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging-kids/_expo/static/js/web/_layout-1a3736e58cf4f5f9c4ae354ac11727f7.js", "/adhan-home-app/staging-kids/_expo/static/js/web/_layout-cd731cfbe8ba11e8cbf16fbf27cb50fe.js", "/adhan-home-app/staging-kids/_expo/static/js/web/_layout-dd450e1198fcfcc6e7ea6d5bbb12f696.js", "/adhan-home-app/staging-kids/_expo/static/js/web/accessibility-b5c874f15005a043510688be14fd313d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/account-818961aa489c3362647976eaee9b8c02.js", "/adhan-home-app/staging-kids/_expo/static/js/web/adab-b2ac4411c5e5809256e88506260dc58e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/adhan-now-2c916673ec51b55bf4c83d346ca6a1d4.js", "/adhan-home-app/staging-kids/_expo/static/js/web/adhan-review-4797cbda587571df4d262d395082f27a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/admin-cdc502df88684c54787c549f2be5751f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/app-lock-8203ea4fc75c6aa2c0f95e276c2c8913.js", "/adhan-home-app/staging-kids/_expo/static/js/web/aqidah-d91c2eff778ad0cf3fb238e69513f825.js", "/adhan-home-app/staging-kids/_expo/static/js/web/arabic-word-8569ba830b01de8f1fe947cd26386e59.js", "/adhan-home-app/staging-kids/_expo/static/js/web/ask-b5ab2cca3c0f6bfc1238d79f0e6dd934.js", "/adhan-home-app/staging-kids/_expo/static/js/web/audiobook-80ae5c29ddbc821e2d46e02c477179c2.js", "/adhan-home-app/staging-kids/_expo/static/js/web/ayah-gate-eae3eace79d88424ac74f886bddb89da.js", "/adhan-home-app/staging-kids/_expo/static/js/web/ayah-lock-f560d952713f0d04c5249f3c259dabf6.js", "/adhan-home-app/staging-kids/_expo/static/js/web/bengali-f9b9457c634c1e6dfe41f4d9e39dac34.js", "/adhan-home-app/staging-kids/_expo/static/js/web/book-19d3d963e5cd5d0c178c62e2e733366a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/bukhari-6ce09fa2ca907ac9df9083981a73530c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/calendar-c5f788edbb7fe08bbae39581b27e9ca2.js", "/adhan-home-app/staging-kids/_expo/static/js/web/caliphs-c6d5017e36dccf98f2bdc2af5a03c4d5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/caliphs2-8c676c5281171daef18bb035c928fbe2.js", "/adhan-home-app/staging-kids/_expo/static/js/web/cards-236bd042f0b9f20c1e8049a822d2de00.js", "/adhan-home-app/staging-kids/_expo/static/js/web/character-4a32e80cde6e2c55575350827a2344ed.js", "/adhan-home-app/staging-kids/_expo/static/js/web/chat-7f3e73abde02c4f53aa8053add3d7032.js", "/adhan-home-app/staging-kids/_expo/static/js/web/chat-eaf53deed852c0e1261e70182d1c4bf5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/check-a150089fa3016ca711792433a0f805db.js", "/adhan-home-app/staging-kids/_expo/static/js/web/claim-c6c69f1896e027df4b16327ce7c20606.js", "/adhan-home-app/staging-kids/_expo/static/js/web/collections-ea37abdb7ab8edd0ed537a1edc0a222e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/companions-e4ca86e5377dd0c1335d8619c7d200b0.js", "/adhan-home-app/staging-kids/_expo/static/js/web/consent-fe1eb3ee956951903a4d6f9462b2e8ba.js", "/adhan-home-app/staging-kids/_expo/static/js/web/constellations-4088e8bd460f948c5a1c716cfbbf8350.js", "/adhan-home-app/staging-kids/_expo/static/js/web/costs-860a7b9267f883b405407f3349b48568.js", "/adhan-home-app/staging-kids/_expo/static/js/web/counter-3a18663cf666aab905fda521e89f18fb.js", "/adhan-home-app/staging-kids/_expo/static/js/web/dates-a970047f1e9f64f9c7a60d07b1559f36.js", "/adhan-home-app/staging-kids/_expo/static/js/web/detective-7f2e456db41a3c4006407ac8aebcdbea.js", "/adhan-home-app/staging-kids/_expo/static/js/web/device-tests-8fc6bdf32813237f5c2694b6862298b7.js", "/adhan-home-app/staging-kids/_expo/static/js/web/dialect-4b86072adb2a47bd171e19ad1f1888e0.js", "/adhan-home-app/staging-kids/_expo/static/js/web/dialects-e095361f8c412935bd2c13065db566e9.js", "/adhan-home-app/staging-kids/_expo/static/js/web/discover-a75c182e792ad757e20b0314b9ca273f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/dreams-6b23be2949031e4fe24c4196b9a183c8.js", "/adhan-home-app/staging-kids/_expo/static/js/web/duas-a68bbd489d88205e495816629003578b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/edit-830b6e5a7a138680ebe77001ae4ae19a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/eleven-3bb5e7ac68ed67ba6990232583cd9c82.js", "/adhan-home-app/staging-kids/_expo/static/js/web/entry-793dc3e0f3a1436d2c04e64cb961adcd.js", "/adhan-home-app/staging-kids/_expo/static/js/web/events-e2b4f9ba699856d3be023668bafa7c2c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/explore-33cb82b402ef8f2a55ad693aa2fe33d0.js", "/adhan-home-app/staging-kids/_expo/static/js/web/fajr-alarm-6e332acc3b666acfdd0b620b61f87700.js", "/adhan-home-app/staging-kids/_expo/static/js/web/features-8ff575832e46da24175e2ca2c353983b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/feedback-67a57dd94e934c17a8e43ae285e865ea.js", "/adhan-home-app/staging-kids/_expo/static/js/web/flights-1a320d87d20c1f2144ee51969abde7e3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/focus-48cf44adbcd55cc1226b036e619ee611.js", "/adhan-home-app/staging-kids/_expo/static/js/web/focus-guide-8171c7dbfd86e836beee88569fc6ec0e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/food-c6df2a45e156e981ba1249974e82b3bf.js", "/adhan-home-app/staging-kids/_expo/static/js/web/fourimams-604936e3a0a36a64869bb3ebe6095ac3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/free-books-ea8487e99b4308e31b06e62af59f5f65.js", "/adhan-home-app/staging-kids/_expo/static/js/web/french-7139c6a50ec29d1d7a3017788d29cc28.js", "/adhan-home-app/staging-kids/_expo/static/js/web/garden-239d6dba284440a1e6eac26d2e108ca8.js", "/adhan-home-app/staging-kids/_expo/static/js/web/german-a2797141a2b6a14bc243536ef60dfd33.js", "/adhan-home-app/staging-kids/_expo/static/js/web/glyphs-8bdd90ad7924c6a46b4d6a2b346cb1f1.js", "/adhan-home-app/staging-kids/_expo/static/js/web/hadith-41abb0b5338c9d36180eff529a0c6187.js", "/adhan-home-app/staging-kids/_expo/static/js/web/hadith-lists-9ead87443bcf5e9cdc38a4214b541c3d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/hadithbooks-d8734f05539c665686b91dbefd91cd51.js", "/adhan-home-app/staging-kids/_expo/static/js/web/hajj-29574ead37a523c091da3ad123c2d703.js", "/adhan-home-app/staging-kids/_expo/static/js/web/hajj-369018e4d314e41aba1d8becc255ca16.js", "/adhan-home-app/staging-kids/_expo/static/js/web/halal-89def58b3e1cef9e0d735545b44c5fc6.js", "/adhan-home-app/staging-kids/_expo/static/js/web/halalmoney-7f44ec9275246c5d7aaa35f825cf890b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/heart-f94ebd4fa5b0e834d9225fcd53230ad7.js", "/adhan-home-app/staging-kids/_expo/static/js/web/hereafter-2100a75e1e0848c11dc59ca0a0ff4278.js", "/adhan-home-app/staging-kids/_expo/static/js/web/hindi-109f8c9b82bfb845bee5e05e33546087.js", "/adhan-home-app/staging-kids/_expo/static/js/web/hisn-849e1d72d9b9470cbe99e215822a9510.js", "/adhan-home-app/staging-kids/_expo/static/js/web/history-038d30af6f6d8bdd9271a813b923c6c5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/holymasjids-d4deadb2d1e953d01cd938d3a3c6def1.js", "/adhan-home-app/staging-kids/_expo/static/js/web/html2canvas-pro-981ea75b56c918c1e53f2bab6407a4f1.js", "/adhan-home-app/staging-kids/_expo/static/js/web/icon-set-a29a398bf4ac6f6e0e41318145276278.js", "/adhan-home-app/staging-kids/_expo/static/js/web/idioms-2c3062890bd528dd0e1849913cbe30bf.js", "/adhan-home-app/staging-kids/_expo/static/js/web/inbox-a450892f986520fe5faa12dbd7f0746d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-012fb5dcb727a04fed77eb1e5b09ac08.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-02afaaad8404a9abfd4226b94d723ddb.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-0ecd6935da6e43631e1610854ebbac9f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-246450a2345249109945e01acb9c9e8c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-35e4cf057ac0ffd54621779a8a11470b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-46be1e4a1b0a947209895cf526175327.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-4e4624216fa9d843c9bdc8c9b2da30c6.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-51f238388f75cfd8af52888de9c7fd6e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-65008e0f900986b217d98a98511d4c60.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-713f9af4976d4a85f2eaf425fa0a9ac6.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-7a2656a0750ac7b27b7a33e3005bf7f8.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-7d7c4b85b6522a92073817858992931f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-8ac7f8edb97cb46d593be69f0c2b1c2c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-8b5a45ea4a1d06734a3abd925c33f0db.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-8b89ebfb8d0bf6467593d4c2fc9e37be.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-937b5304fa19bc55ff81c86860724989.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-93ba92cc6443502bceb7af2226497257.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-98430c5fb5a85975fa4873c4ef0b7565.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-a2ee2fda364ef2a55f9808600d7c0c6f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-b4dd61a52d3cfd6e50a85818bd133fe3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-b4f565ddbd0b46cd08c83db2526715ed.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-c1e641e4e7e89293d3b271be25c826ac.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-d58b13accd77db46fbfb6a8b1fe08045.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-e10cc25e47732842d3693eb293c2d614.js", "/adhan-home-app/staging-kids/_expo/static/js/web/index-e1e97980044b61fe5e9bbc6262fbc85e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/indonesian-4ec3d3d1c1780561745d177d8331ce77.js", "/adhan-home-app/staging-kids/_expo/static/js/web/ink-b7ab902a623dab46f8421f49559d2e81.js", "/adhan-home-app/staging-kids/_expo/static/js/web/install-09a370d34e26ca8a67301e24ca04992f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/integrations-dccfba5e87bf563fb9914d4d2af88a55.js", "/adhan-home-app/staging-kids/_expo/static/js/web/islamicyear-b768116f9399327a16a8b12ea5cee697.js", "/adhan-home-app/staging-kids/_expo/static/js/web/itinerary-b60a89bd36a098bda2d7fb8c93b6d1aa.js", "/adhan-home-app/staging-kids/_expo/static/js/web/janazah-ff697c63b21642981094039ee7e229c0.js", "/adhan-home-app/staging-kids/_expo/static/js/web/japanese-73a823b5ab7c247cab966122c141cc16.js", "/adhan-home-app/staging-kids/_expo/static/js/web/journey-39f3a105fd30501ed3b887ab77906bd7.js", "/adhan-home-app/staging-kids/_expo/static/js/web/kalimas-60cc85a29c0c15cf8d78365820b04516.js", "/adhan-home-app/staging-kids/_expo/static/js/web/khutbahs-f9ffb06ab52b196d92eda7237cb8367b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/khutbahs2-3917bf5f8274a2bbbd5a9e73dceb62a9.js", "/adhan-home-app/staging-kids/_expo/static/js/web/kids-878eec9004d7ffa75be4b3eac6047f65.js", "/adhan-home-app/staging-kids/_expo/static/js/web/kids-parent-8f9e477f05c2ac4cf9da4c5276300050.js", "/adhan-home-app/staging-kids/_expo/static/js/web/kidscompanions-5747aad355668b80748cca7d6b334ac5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/kidsprophets-a1278f12c7b0d380d301004c60a46180.js", "/adhan-home-app/staging-kids/_expo/static/js/web/korean-a0846797cfb443be8b505ab63b5ce1f8.js", "/adhan-home-app/staging-kids/_expo/static/js/web/learn-0a4d381645f6856abbce2d68009de485.js", "/adhan-home-app/staging-kids/_expo/static/js/web/learn-style-de8ca17119da6de6b22e25fdf2e6d98a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/lesson-bd54c07461c5e3717db25fb8f300090a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/library-a1f7130f1a08bc1856909cb9d1b2bdfb.js", "/adhan-home-app/staging-kids/_expo/static/js/web/listen-d4ecc247277fb861f29b07d3b1ffb060.js", "/adhan-home-app/staging-kids/_expo/static/js/web/live-86beacc15c8ac58c7cc9f7ad4580064e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/location-df27e29eaf358d5a4a674679ac024347.js", "/adhan-home-app/staging-kids/_expo/static/js/web/manage-0a3a6c0c4d5b966d79d717264c91e6ac.js", "/adhan-home-app/staging-kids/_expo/static/js/web/mandarin-00449d2b82d5bb7f6f4bc7f56bcff8e1.js", "/adhan-home-app/staging-kids/_expo/static/js/web/marriage-737da32d9b78bf72ebf71d9ae4bf8388.js", "/adhan-home-app/staging-kids/_expo/static/js/web/me-924e8f2ed0509817e4a35f0fef811657.js", "/adhan-home-app/staging-kids/_expo/static/js/web/method-547fd4bc55e3f2f285d93a9b0c58e5fe.js", "/adhan-home-app/staging-kids/_expo/static/js/web/mictest-79052d203ceb8c4e3dc97508be8e4432.js", "/adhan-home-app/staging-kids/_expo/static/js/web/mosques-08361837c7cb7fe0c40e1954f9615650.js", "/adhan-home-app/staging-kids/_expo/static/js/web/mothers-9a5bd6955ffec0071238abb5b059cd9b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/muslim-ad24d9ebf5dfd53eb038c8d6d336ac3a.js", "/adhan-home-app/staging-kids/_expo/static/js/web/names-1e588b62a7b3ed58f1dcc982a3b9d5c2.js", "/adhan-home-app/staging-kids/_expo/static/js/web/names-8cb1fba037721a09f020a9344540be46.js", "/adhan-home-app/staging-kids/_expo/static/js/web/names-watch-360067ea18651aedd74f0ca20b477e80.js", "/adhan-home-app/staging-kids/_expo/static/js/web/narrators-3c185aa085387ab9c4803b443614e60f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/nawawi-1f74ad4f927c2773d1eee0eb6193631e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/newmuslim-242098604451b983b028d31ef72feee5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/notifications-f717162fa59a02deae4800264fc8c526.js", "/adhan-home-app/staging-kids/_expo/static/js/web/organizer-566e0628ee09a140da902ee2f3d97fc2.js", "/adhan-home-app/staging-kids/_expo/static/js/web/packing-a5a603cad342ee30999cc0bb27780dad.js", "/adhan-home-app/staging-kids/_expo/static/js/web/parent-35eced9f50e1e965e953f74b613a10b2.js", "/adhan-home-app/staging-kids/_expo/static/js/web/parenting-dd4961573d3289c905cdd222d0be155e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/persian-682c2fd911b564574e49eb77d830e48f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/placement-0f01aab798f73b1493df8751bade17f5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/placement-c3fc4643f5dda0a7c7408888fe55ebd4.js", "/adhan-home-app/staging-kids/_expo/static/js/web/places-b83e4b15439cb385057800c22972799d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/plan-27d973c55e6ce0223be00eafe8c70d21.js", "/adhan-home-app/staging-kids/_expo/static/js/web/plan-c6cca5611979075a27e40d10bf7ff39d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/plans-dba1d93a29c3fa4a8cfe4677cede1158.js", "/adhan-home-app/staging-kids/_expo/static/js/web/player-67cf921c0e9f3e89041859d9fbbb292f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/poetry-b77327d94e1287ddeeedbc2a59f56205.js", "/adhan-home-app/staging-kids/_expo/static/js/web/practice-c03ee22f3ab419ee75e5e0698dabc09d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/pray-now-997102e8f44f5d673a02e878a5c74249.js", "/adhan-home-app/staging-kids/_expo/static/js/web/prayer-guide-a106f0a63ad99c3d767d2b5dd616d8fa.js", "/adhan-home-app/staging-kids/_expo/static/js/web/preferences-43fd3cd32007f20ab2066420c58e7b74.js", "/adhan-home-app/staging-kids/_expo/static/js/web/premium-ce7bd1605bc961e8159ebd5bcecce761.js", "/adhan-home-app/staging-kids/_expo/static/js/web/privacy-3f35176437824e42ec05791769d89457.js", "/adhan-home-app/staging-kids/_expo/static/js/web/prophets-2edafc180932bfe50cca06b82a774327.js", "/adhan-home-app/staging-kids/_expo/static/js/web/prophets-d8af7e76c4ed7f532a666eac266d04de.js", "/adhan-home-app/staging-kids/_expo/static/js/web/protection-8378e35bc3f24ca77543456273990917.js", "/adhan-home-app/staging-kids/_expo/static/js/web/punjabi-e0537c46583563e975df7c18252ebc2c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/qada-e79b706fe814e1b4135c31c158005e2e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/qibla-262e6b53fbf99ea2052c53cddf8cc002.js", "/adhan-home-app/staging-kids/_expo/static/js/web/questions-8f32e3d4cac12cc92abcf77144928907.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quiz-78e94d3ebf7fc28de9d33bf2037d7987.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quran-634469c7ddbf1b5f1c16cac832061459.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quran-d62772d972bb8daef190612df4f279bb.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quran-downloads-2e278b39aa8d842bb6d751bc6006b2af.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quran-history-33d4e9377954879355696524245974cd.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quran-reminders-ab6c64530f1afbd1b39828d14530324f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quran-search-b54d8d3930e276eb004098f06b917115.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quranduas-c5bb85c371050560665bf63c2016757d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quranhistory-edbdd9eaf9f53afef61af5d8cd417d25.js", "/adhan-home-app/staging-kids/_expo/static/js/web/quranstories-b47b15b5e0fbe86b51961ad8b3ade20d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/ramadan-577d3d7818c37417b60c4ec7cd5399dc.js", "/adhan-home-app/staging-kids/_expo/static/js/web/ramadan-872f5c1a0c0d8e90b441710c91bb3edc.js", "/adhan-home-app/staging-kids/_expo/static/js/web/record-1f7629bae6c88c92767997bf002f79cf.js", "/adhan-home-app/staging-kids/_expo/static/js/web/relief-c9d2d3cbe5c9acff36efa45c35ddb33f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/repentance-ee7ccdbbe30d84238f54072c05e1fc27.js", "/adhan-home-app/staging-kids/_expo/static/js/web/review-b266c14af09a63265d9144b9d07c22e7.js", "/adhan-home-app/staging-kids/_expo/static/js/web/review-c811a4dea6a73f62e68279a8c4aab4d5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/salah-06e843bb0a9938aa4c33bb169fe9db8b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/saved-37e667c53914c74155f5b45603053ab2.js", "/adhan-home-app/staging-kids/_expo/static/js/web/schedule-2451d6db6d5a7adaf709a7d53b32449f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/search-6cf77d61afc66ff70ddc8ba8268e077e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/seerah-2549909274b0ba0bfd02d7eb92cd2eaf.js", "/adhan-home-app/staging-kids/_expo/static/js/web/seerah1-e907737ee009eef2962bfaf2a8689abc.js", "/adhan-home-app/staging-kids/_expo/static/js/web/seerah2-9080315d5464fe5be2cff2cec6a55820.js", "/adhan-home-app/staging-kids/_expo/static/js/web/selftest-a1ff993caa7d34a56c3ca972fc30a940.js", "/adhan-home-app/staging-kids/_expo/static/js/web/settings-021612afa0b14ad57b217108814de072.js", "/adhan-home-app/staging-kids/_expo/static/js/web/setup-5892d41ec6e97758deba3e80a15e97ac.js", "/adhan-home-app/staging-kids/_expo/static/js/web/sheetScenes-cb2a5ce446ac5347c3851842c1fa42fd.js", "/adhan-home-app/staging-kids/_expo/static/js/web/sheikhs-c06f74d72273756d4fc3ce77de5bc410.js", "/adhan-home-app/staging-kids/_expo/static/js/web/signs-af4e650c96da1ccaf25dedeffe47959c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/sira-61cfebbbaab43c1ffe85b8a6feefaafa.js", "/adhan-home-app/staging-kids/_expo/static/js/web/sleep-af4ae227f9dbf2d1239aec2f21ba7848.js", "/adhan-home-app/staging-kids/_expo/static/js/web/sources-bc892be5f15941178dda962ca96da0a3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/spanish-53dce9287a96c06935309e095b54287f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/speakers-5f346cc351ef192fede988d57fc23d97.js", "/adhan-home-app/staging-kids/_expo/static/js/web/spell-61dae1ebbe0a9c6ca82f9f34d2d1e236.js", "/adhan-home-app/staging-kids/_expo/static/js/web/stars-4e0c7e02a6a28edccf13920326aa3064.js", "/adhan-home-app/staging-kids/_expo/static/js/web/style-5e1832d3cce5c9186ad986312d1cacc7.js", "/adhan-home-app/staging-kids/_expo/static/js/web/sunnahday-fe600d255f81371912ca731de7521594.js", "/adhan-home-app/staging-kids/_expo/static/js/web/surahs-f62b46d6819cb85501f988b119607b6e.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tabiin-14ee76f861fbe188c032e70f1d8d002f.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tafsir-03d722fa08582e1e2f9f1ffec87b8ee8.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tafsir2-7ddcd1a1fc16e92635a64b98bfb7d070.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tajweed-02e157692b4500910b5d4517304b0af5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tasbih-57ed2f22732da71973c3281649372ab1.js", "/adhan-home-app/staging-kids/_expo/static/js/web/ten-c077b7a86b81bf23a0520afa61420bb7.js", "/adhan-home-app/staging-kids/_expo/static/js/web/terms-ef6e2038ee5be6dc7f11aff4ac457b85.js", "/adhan-home-app/staging-kids/_expo/static/js/web/today-8f07449690950227fac40e99facf0f92.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tour-37aaa67ce36499783342eb9be6559942.js", "/adhan-home-app/staging-kids/_expo/static/js/web/travel-e6cb714662a6cb3729716ef2270d8de4.js", "/adhan-home-app/staging-kids/_expo/static/js/web/trip-5386ce5c6b36466f2cae1261333b2a76.js", "/adhan-home-app/staging-kids/_expo/static/js/web/trip-planner-ebc450bf8da1cdcab8fef24e78ee8e6c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/turkish-0fe464be557fd269e2b9ac6aa34e0062.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tutor-61eaa055d76237a75463334e823e42a5.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tutor-call-4cb11dbc8cb1be6d5685a38ae29b4fdd.js", "/adhan-home-app/staging-kids/_expo/static/js/web/tutorials-94fae0e0915dc851fb5f877e5b59f621.js", "/adhan-home-app/staging-kids/_expo/static/js/web/unseen-07328540ae3b04cd9f420506b2e88bfa.js", "/adhan-home-app/staging-kids/_expo/static/js/web/urdu-c61346c46133124bcab4f809107ea700.js", "/adhan-home-app/staging-kids/_expo/static/js/web/urdu-evening-c59f150b367c785481f97e035994edf4.js", "/adhan-home-app/staging-kids/_expo/static/js/web/urdu-game-096bb1cefdb5252f8f68e1e952462f72.js", "/adhan-home-app/staging-kids/_expo/static/js/web/variety-33c6e6e58f0372530aaf26654ba277ab.js", "/adhan-home-app/staging-kids/_expo/static/js/web/visa-6493a05806e929713d15b33f7dada279.js", "/adhan-home-app/staging-kids/_expo/static/js/web/voice-939a764d5edee2e6790c7ffa8fb3b16d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/voices-31fdf6a91a265f8d171e68e2ffbc94c9.js", "/adhan-home-app/staging-kids/_expo/static/js/web/wake-fe483ae5890eac23b2fcaa02642243b3.js", "/adhan-home-app/staging-kids/_expo/static/js/web/wallpapers-c9ae2b1575eda3df223006e4a8eb1442.js", "/adhan-home-app/staging-kids/_expo/static/js/web/welcome-7b4769a4c9b78e0d3e3256c06034a4ee.js", "/adhan-home-app/staging-kids/_expo/static/js/web/wellbeing-08b3b180035477c80075afb63ee02fd0.js", "/adhan-home-app/staging-kids/_expo/static/js/web/what-works-3b14f92706953d4be757ab8b043e8de2.js", "/adhan-home-app/staging-kids/_expo/static/js/web/widgets-7853a64655dca9ecef8a96358fec235c.js", "/adhan-home-app/staging-kids/_expo/static/js/web/women-ad89462e16a94b2fc8a85f76643b413b.js", "/adhan-home-app/staging-kids/_expo/static/js/web/zakat-2a71e48ddd61525a8c5343f31759df2d.js", "/adhan-home-app/staging-kids/_expo/static/js/web/zakat-33d248d3937c80c457992c156f9f8293.js"];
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
