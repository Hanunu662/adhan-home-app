// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v174-rc1';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-f1d16da1f34b3b17a7a40a251b73ba52.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-0353c988d6ca9d49c9b67dd8d849d426.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-46570e247516e2da65ee2f47c63e60c8.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-46db9b244f19def66a14638d4b95413c.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-91eef0f542b449b4b9835bd6d3a21173.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-0e0f52b0b21f414f7c573ddafd8b4308.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-171b3eb7384ff035c75732d85424e7ef.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-37acdde73791907ee4d1286d336cfae2.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-58da0978e140b22b55463a236877d654.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-677153ea276424200853803b79c6da1d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-72ea9cffbe3bfb40299645581f830ed5.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-7a3374de095a611be46a55225a1857e4.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a22ee30c81669343bc8d08745a040814.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ac55e07998677df208051d2e07377e61.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b007af10a2924c21803368080e33068c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b209041f3a7394b4b1ddcb58b5341698.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-605a3a24814fa0382a404b9f21221183.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-3ab29d38f5fa1cc23b7c247fa5bd5db9.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-72b112d0b3ec83b11dd8920a24204211.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-7fafa3602b51bff7edbf01962c20efbd.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-803d56fd54f54f7139704881eaeb70f7.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-4bb0d4f5164b52210c2d0aaa2b7a2491.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-8abe67eb49e91c39359923e5d07fdd12.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-f82ef0e3613077bb03c38b90fb81fb23.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-03d50f4bb070fa53cc7b4c3f87513a42.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-3153b1c94e1f5d2e21c9434ed6a54d89.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-54c24595c8d5c4e0a02eb38a3daaac89.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-71c03f95089af9dfc68d728c26e1eb46.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-bf9dfa0e53e7709a1223e4084b66e289.js", "/adhan-home-app/staging/_expo/static/js/web/__common-e5ee077e9bca0521220f855c5fd409d8.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-72b34441bb0633d715afde9ed670a24d.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-e4afcbf504da0e4d002ffcfb5080e5e9.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-3dcbfaa935ae6c787a6fba460ad09888.js", "/adhan-home-app/staging/_expo/static/js/web/account-fbd11cf62a4b6c00b3b07df8fd74c10e.js", "/adhan-home-app/staging/_expo/static/js/web/adab-6a0fc29dfce9fd1ac09149d623bf6729.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-2a9b6618aa8d0e02f44cd8cd3e0c2c3b.js", "/adhan-home-app/staging/_expo/static/js/web/admin-4da9f4dad32aa7fd8ef0e89d40729e7c.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-e839dd60022bf2caf62785ac0c874c42.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-0f2ee72f2c71149996cc98713b39d9c5.js", "/adhan-home-app/staging/_expo/static/js/web/ask-00cde7c063a0c546771682261851cf8f.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-1177cfa14c79e70ea3cee4536af07b91.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-70df8e588f0a533e7f5b59456f0b75e7.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-fc3277b48df62cb4e7e1f915545266ec.js", "/adhan-home-app/staging/_expo/static/js/web/book-f39363738a977533499b10cef8f299f4.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-8faa10a39728a610fe98576398e2de56.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-5ca7a28aed284b418d17f318b55226fc.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-245bad2d572a290117f4aed605485ed5.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-b96f310cde536222872622d128a644f4.js", "/adhan-home-app/staging/_expo/static/js/web/chat-e928188447f7af3253439e9156ef5112.js", "/adhan-home-app/staging/_expo/static/js/web/check-1d3eb1945436aa86e0c81e11e4b6c128.js", "/adhan-home-app/staging/_expo/static/js/web/claim-a911b58e945ef20b51c2307f58b642d6.js", "/adhan-home-app/staging/_expo/static/js/web/collections-6e9963cc7f7a6fac87923c0dc20b59de.js", "/adhan-home-app/staging/_expo/static/js/web/companions-bee47b4eaa9acde0803d15eff8bcfb32.js", "/adhan-home-app/staging/_expo/static/js/web/consent-66a917519a2c4b520b9c8812ebc5e1ca.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-cfe63a11c752b5c4e2ab208bb32d44a3.js", "/adhan-home-app/staging/_expo/static/js/web/costs-96863248a9471a419bf8eebd760d281f.js", "/adhan-home-app/staging/_expo/static/js/web/counter-d1fcbf0bf3ef8880f80a492f3f8d475f.js", "/adhan-home-app/staging/_expo/static/js/web/dates-166554ae67f9df779d837e08268b56d2.js", "/adhan-home-app/staging/_expo/static/js/web/detective-493750a597843ef9f9f9d78bc9679eb9.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-da3f7e78a01c2855126073ab51c9442c.js", "/adhan-home-app/staging/_expo/static/js/web/discover-98483c465e89ce9f8b023049fe40a4b6.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-b92f2bd0fb01cb5d1917a84ce2a4e844.js", "/adhan-home-app/staging/_expo/static/js/web/duas-4249ed772771cbab5c537ab5e39b999c.js", "/adhan-home-app/staging/_expo/static/js/web/edit-8e25f1976970682c7d0276f30c2e3e82.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-0139d906aeb3960a2bf3112146e80799.js", "/adhan-home-app/staging/_expo/static/js/web/entry-48f220ca22e5826db2ba393ad9a6e41d.js", "/adhan-home-app/staging/_expo/static/js/web/events-bc47c7e1068539a7b20d5d05cc9e02b9.js", "/adhan-home-app/staging/_expo/static/js/web/explore-4bbccde3cda391d6e604ff8ba89995df.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-d1e49a4e04b5fcb186478863881e760b.js", "/adhan-home-app/staging/_expo/static/js/web/features-e2a2913818bd5b48959f4aa8d99cd6c0.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-50ea05f2ccb94e592f1c9ef15352a991.js", "/adhan-home-app/staging/_expo/static/js/web/flights-29f5e32ce43a5092080be6288acabc6f.js", "/adhan-home-app/staging/_expo/static/js/web/focus-dc6f6855282db531cb5be560d6833424.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-6fff5b105ae956de30fd151bc0faf18e.js", "/adhan-home-app/staging/_expo/static/js/web/food-6d52d602cb27fb0b61e78692351a7992.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-7186d015755fcaf9aa0b856669d49001.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-ce301477b3ccd69cdcf9d929dc3308b7.js", "/adhan-home-app/staging/_expo/static/js/web/french-0c609bb4852179fbcfd3fff50fbb52bc.js", "/adhan-home-app/staging/_expo/static/js/web/garden-de7c228bde5906bbc401af191e7f9d16.js", "/adhan-home-app/staging/_expo/static/js/web/german-d41d167959da4af0c3c6c8ed9f55a3ea.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-e6354234f544130dded3b0e29943acf0.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-c58e7c95c1b0a9e58e85d3988cbbb592.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-14a221016f4aa9086cd50248354048a4.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-806b9bcb76dcfc46db825e0481191810.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-dc6ef310903adf95222a3dceeb8734e4.js", "/adhan-home-app/staging/_expo/static/js/web/halal-2f2b77702e19a4559339030897f2925a.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-37d168b3ecaf42c9eca778ffe029ccb8.js", "/adhan-home-app/staging/_expo/static/js/web/heart-d7d5ae56f77dc24fa3e2f8ce4c8f4fab.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-c751b5690191ae191759355f2a42c62c.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-260d8f6c66ae54a3caff20061f4b2220.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-8728a131da1a45c6a472fa16dfc7897a.js", "/adhan-home-app/staging/_expo/static/js/web/history-1da8e4224836b0a28619b9b0266d1a4d.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-553716aa8e45e79a601ece980fc7c0df.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-24710210583e033cdd5b70e643bb4b6e.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-bb697e60f6536b78eed23d1accbc0c4c.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-486b79051839078a56cedfdf26d7701d.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-6b04cafc3a4bc4c6176cb1098a213ffb.js", "/adhan-home-app/staging/_expo/static/js/web/index-041685151fda52a59dc6b9281c91442a.js", "/adhan-home-app/staging/_expo/static/js/web/index-0e940fb59b6efc8246a848a618371f14.js", "/adhan-home-app/staging/_expo/static/js/web/index-123168d88a93f92261b9821355b132a9.js", "/adhan-home-app/staging/_expo/static/js/web/index-32fddcf6dfe213cefbd36a332dafeae0.js", "/adhan-home-app/staging/_expo/static/js/web/index-3c4b1bf4f6147b7300d2e8ac03df9d3f.js", "/adhan-home-app/staging/_expo/static/js/web/index-48b6011fd607b066f98ee00fbf8a6f65.js", "/adhan-home-app/staging/_expo/static/js/web/index-5dcf08d2654baa94ad3a44ffe317af3b.js", "/adhan-home-app/staging/_expo/static/js/web/index-63149c29d249add09f6aa7dac6b04e40.js", "/adhan-home-app/staging/_expo/static/js/web/index-6849f714cb6b327182e2574d96719616.js", "/adhan-home-app/staging/_expo/static/js/web/index-6d485d91af62accaf344a59c65309636.js", "/adhan-home-app/staging/_expo/static/js/web/index-70678cb7f3d824fa68fc5e878ce299f6.js", "/adhan-home-app/staging/_expo/static/js/web/index-7b6ace0f26d262ca676d6c2a93169f9b.js", "/adhan-home-app/staging/_expo/static/js/web/index-89916e863b79655595953c74a07a0afc.js", "/adhan-home-app/staging/_expo/static/js/web/index-8bffa0129bb4a72f323b1e994db93355.js", "/adhan-home-app/staging/_expo/static/js/web/index-b6cb04ecc39e1b107866c75cc907bca6.js", "/adhan-home-app/staging/_expo/static/js/web/index-bcf5a1515c3107a38873efe982163cd7.js", "/adhan-home-app/staging/_expo/static/js/web/index-cf9cc74a76bc5050e7a491c4e02eb5f2.js", "/adhan-home-app/staging/_expo/static/js/web/index-df13dc8549e621a63aadaf1b19589732.js", "/adhan-home-app/staging/_expo/static/js/web/index-e0d75257ad8877b4a48de83b1f663316.js", "/adhan-home-app/staging/_expo/static/js/web/index-edd14fc4ea013f0112617eeb7d6fb8a8.js", "/adhan-home-app/staging/_expo/static/js/web/index-f8ca52713e51c8f0834f29606acfa6b2.js", "/adhan-home-app/staging/_expo/static/js/web/index-fb849f2999bd726b98cd6c09cb55f096.js", "/adhan-home-app/staging/_expo/static/js/web/index-fbe706b3326092e26276a74cb30fcc8a.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-85bed4b2ed9ea3f49e8ed1129eb4cc24.js", "/adhan-home-app/staging/_expo/static/js/web/ink-c30f39f682f4e0efca62049627e3d57b.js", "/adhan-home-app/staging/_expo/static/js/web/install-eb59635fed06de13d3a56dea1a8974d7.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-ae026ef2d2bf78cfd2479c583ba881e4.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-2fb7df269231f2fba5b5754cb8996d36.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-e15c22b6bc3db1f575ebbde05a5978c5.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-557748a1d3831427f938d2e6537554d5.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-ecb66ecfa8db9fa0146210a3eca7cab9.js", "/adhan-home-app/staging/_expo/static/js/web/journey-06dff1f54929dfb3df321d174ccbfd0c.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-ef44c4372fb09637ba84b069b3633ac6.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-06e1af0acc8c1f86a6cee0b9b65b0ebd.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-ae921a51c269b0f92fc03d687d39e96f.js", "/adhan-home-app/staging/_expo/static/js/web/kids-ecab0b9390853c51ae0e27595c08964e.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-328a493d5d932340464da863b1b429cc.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-6639211019ccc787962b3cca0650d02e.js", "/adhan-home-app/staging/_expo/static/js/web/korean-7e044f413ca0e4f54d85e884a6734f42.js", "/adhan-home-app/staging/_expo/static/js/web/learn-6d0168153bf172495c68899064d8d697.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-a3754a8a69a1eb19dcb5499cf1fdb10a.js", "/adhan-home-app/staging/_expo/static/js/web/library-e5217e7700ceccef0ab83766e627098d.js", "/adhan-home-app/staging/_expo/static/js/web/live-90c7f137312998ab102203b3751caf7c.js", "/adhan-home-app/staging/_expo/static/js/web/location-7e0ca7b077f576e4dbdf93d87720b478.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-b19561b593a8d32572a8d39f5c0531b3.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-84072376622b6a8b91578591905576a2.js", "/adhan-home-app/staging/_expo/static/js/web/me-51f02494c701c8537fb869e06ab7d38b.js", "/adhan-home-app/staging/_expo/static/js/web/method-41d0350157a5bb252bf6a4785b9da8e5.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-a64e028b8a1ef1a82da521303be0e0a2.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-93e3d15a1924ec0d7c537f96d59d725e.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-ea1438798d84ffeb27175dcbfaeed50b.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-9063d8d18cfa85a82533cf89d1e79a22.js", "/adhan-home-app/staging/_expo/static/js/web/names-df831a121b8d8666dc17bea39b91c87a.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-3e0af3e402517dbf3a6ed4e60b67e2e5.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-256065bc18f26a515fa55c50828c9942.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-5e7ba746c890d023e3c9140c85899a06.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-5b73d25f0f95f58aad3ec265f0e5aab3.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-e333126a9ac56b1964a653e303647f28.js", "/adhan-home-app/staging/_expo/static/js/web/packing-c3a73670d9a27e84400d1f2d35c2bf9f.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-be69350ca8cf49081af5a263c717e4ef.js", "/adhan-home-app/staging/_expo/static/js/web/persian-9bd9124038e835236a747fa805eb8360.js", "/adhan-home-app/staging/_expo/static/js/web/placement-49e499f123e455671d6a6a2b078c218a.js", "/adhan-home-app/staging/_expo/static/js/web/placement-f5b697eb46a14705650e4ab4ed2eb2cf.js", "/adhan-home-app/staging/_expo/static/js/web/places-f707414afc548563db47a2bd36f2bdad.js", "/adhan-home-app/staging/_expo/static/js/web/plan-220fd2b89688c3918b6f63e9c9aff161.js", "/adhan-home-app/staging/_expo/static/js/web/plan-ecf67f539d33db2ef5ed9b8d3998144f.js", "/adhan-home-app/staging/_expo/static/js/web/plans-e2dd8bd62e2f57ef620da13aca0dc2cb.js", "/adhan-home-app/staging/_expo/static/js/web/player-df658503eab7efa420b856f5628d001f.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-db7a12b6d1fd67e686e59151dc0b7264.js", "/adhan-home-app/staging/_expo/static/js/web/practice-b6651cc4598a38674c4d706291559324.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-d972b74753bdff32966d9ec6b625dbea.js", "/adhan-home-app/staging/_expo/static/js/web/premium-9e3103e467df2a642a948818883155b4.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-f8707358dec4cfe0972531d37d40d920.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-05246b02149413b895a3953f7b766780.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-0c1530ab30709082852355e2ddb951ea.js", "/adhan-home-app/staging/_expo/static/js/web/protection-0e0e590feca5ea595d0c57e5fe6e114b.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-52b7756b7ad33873d66b849439895313.js", "/adhan-home-app/staging/_expo/static/js/web/qada-8b44ac2a556b6f8f4a4a18c4d04c4127.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-b19f47452e8666ca73c784add6bd27e2.js", "/adhan-home-app/staging/_expo/static/js/web/questions-5226790a35db3385ad126810137871f7.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-507f65c71922944cd8bf84a2d952887b.js", "/adhan-home-app/staging/_expo/static/js/web/quran-2ac658c3cc02a05df64f1fee24e0d467.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-8f881014c48ab63610320a732400d8dc.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-e1681e987b4425c7050ec272db7996f2.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-a3e7443dbffa7e15ba4b040eceff0fae.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-d0d67c7129e0eec025cbfd68513d913f.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-5a2d67984306d06e7d3794119693b492.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-7a58edcb9233726afc9181ed93adc610.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-d7e42c56b0306b5e43d500a664a1ca8c.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-2d8f2d80faf27e1b103842d56cacfc53.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-5d02362de7d3586fe8dcc2cbd0de124f.js", "/adhan-home-app/staging/_expo/static/js/web/record-bb0d8487fa0f05f5b2f60caf0bc53081.js", "/adhan-home-app/staging/_expo/static/js/web/relief-1a33b1b9b691a0e593dec1e7770cd305.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-5bb818459fd666157020f3fc56fd3dbb.js", "/adhan-home-app/staging/_expo/static/js/web/salah-594f564864fb9bfce614d2e7f347bfb1.js", "/adhan-home-app/staging/_expo/static/js/web/saved-c77a4ffed315f5a8ebfc400a536fbf79.js", "/adhan-home-app/staging/_expo/static/js/web/search-b095e4ff06ddaa1f00855638c99feb72.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-32b1e917e62cdb5ba7ecb00bd1544139.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-1623677c300c62339ca9609bfd8b7bfa.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-405d6432780884a398beb17b7d784d67.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-134f750f8f8a0550f0c0c2066af6887b.js", "/adhan-home-app/staging/_expo/static/js/web/settings-76dfb699beba023fa50ff0d8fbfe4c5a.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-73840a4295c207287f744eeaf6529795.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-aed73cb953a25d88945eabec1cf40afe.js", "/adhan-home-app/staging/_expo/static/js/web/signs-60aa6a0eb546576313d717e47eb03398.js", "/adhan-home-app/staging/_expo/static/js/web/sira-73f0807327cfcaa6f12e760c686fa765.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-4039036675918977889cbec365f9be0a.js", "/adhan-home-app/staging/_expo/static/js/web/sources-52e8ca54cecd374d93056175bec53635.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-b0001762bdd6b2e847451d89381db65e.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-d76547174a7464e23607ecf3e2826bb3.js", "/adhan-home-app/staging/_expo/static/js/web/spell-b78fb7b2ba2c1cf6d32bd34fe867ee4e.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-c8f1805b32300d50ca714912492a801a.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-d6f315e594ca926a1c9a08bdea333183.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-bd8173ef832690da29d878ade265f01e.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-92adb3e88af2c0e456d0ef6173fb9a85.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-34735507730663271cf19758a6ccbd4d.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-29a1f94fed63cbb46f4cb8cbc35960f4.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-068d4b42a79681367bc3a6ab2b6a568e.js", "/adhan-home-app/staging/_expo/static/js/web/ten-30b2e24d496e0ff5d6ae8cf7e83629e0.js", "/adhan-home-app/staging/_expo/static/js/web/terms-8bc8e6c2021d0dda8595787391494555.js", "/adhan-home-app/staging/_expo/static/js/web/today-746dfd6d90ea8faa63fe94e95c4be8d2.js", "/adhan-home-app/staging/_expo/static/js/web/tour-7ded853600a7d81e8ac9f0665211fd07.js", "/adhan-home-app/staging/_expo/static/js/web/travel-864962492b7820b77e87a8acb904b9c9.js", "/adhan-home-app/staging/_expo/static/js/web/trip-40e5705401ecf15ec96b65cf2e49520b.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-17f96a3c129bca5bbb7934bd2ddeada1.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-eceaa516168e4358c8470935fd2d3f63.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-b1ca8ad5ab176811707b625a7ac75a94.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-38819eb40d371e0181beb3216268b13c.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-fd5353f51352c1baf60b27e48822b1ff.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-a1a77c259b7c0f23eb704084a89b985c.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-a665a2ed7079f69b4963236ba921074f.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-6c2461261f6d08cc865f6d8d8fe6c374.js", "/adhan-home-app/staging/_expo/static/js/web/visa-213df0aef59a2032575f8cda7f831511.js", "/adhan-home-app/staging/_expo/static/js/web/voice-bd54eac73b7ce6ca9ecb8269d9d0ef40.js", "/adhan-home-app/staging/_expo/static/js/web/wake-eb2276d837cc70e91d68e64ad20e1977.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-9e30628fb6b4a25dd407a7eaaffe75bd.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-6241107e9ac8fe1be2ac3b9b88af613d.js", "/adhan-home-app/staging/_expo/static/js/web/women-f1bcf360011f0d18e3b0294338bb88ce.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-36ae0af79276acff4a023a9d4a5964c1.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-c349ae33cca725bdeb2ff6d5f29d2721.js"];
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
