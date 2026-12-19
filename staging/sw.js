// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v178-v178-rc12';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-9678fb331efc6ce8576392ebb2983e67.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-0e7e539083725f88e144998a8c7bf4f5.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-5c7de4aee12b4f9b70635c96f3d777a0.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-a00e6ed99efd1bf5fd13bbfb4be953d6.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-a43349337f5c879ffb3a86d8ed4dbe3a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-0040af510e46c1a1e9f92bba11216e4d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-46b5bc8490bd86d0a1307584b2b9cb05.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-729c994d3601bf54aaa0b4a54ce1d956.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-80f9fe466bf8c031015bdea4fb55b232.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-9ee1c3b42f244d79ff612ff2ee7f74fd.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a87eb4c948e21d41f4a521c4e0fd25ba.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b14c3ef6b05db8f55d8aa92329d5cd97.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b7d70863f1b04fb397335c4dd4fc2a0b.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-de2cacee0afd1ef353a9a8c78d7c5199.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-f417b2839fe1ae90cdeb0e5ff9d66793.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-faeaffe44e97dd3f5cfb450cd0a4a8c8.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-6c018b66366b2f22e7eb29ac3756b5b2.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-dc1db556aecf8d32e0d19315c1286d25.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-1927fadb9ec7f0943df61d15a5d0d887.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-1e3de36c7d71ab90e873225821b0748b.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-2746dfc517f00088f42470ee97f920b2.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-c62b316ff2cb6a3d8e53fe2793ace10e.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-e1893cff17165b58df8c5a44f8646a40.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-ed856fc176f8e68786282e8ac960ef61.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-0663fd01ef02306b32cb33e871a78b57.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-792237e4e630b7c72139cc43d505c377.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-9b3bbd5c6c9b9d93b6f6b3c01e3f2cfd.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-b71f27c9c86bb28595799e95eb5bdcde.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-c874647835118e16730dae74c33543e3.js", "/adhan-home-app/staging/_expo/static/js/web/__common-3460066188fc0a20186fe8cf666c53f0.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-429a888fa2e566d7f1f6af29223292f5.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-50c59eb24f4cff89a034db72f7a5ee02.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-97cab02acd5efeeae4a9315bdd43f10a.js", "/adhan-home-app/staging/_expo/static/js/web/account-ded8f3b1fa053807fbb32be6881b617a.js", "/adhan-home-app/staging/_expo/static/js/web/adab-f019e8720bece13548e9a4e5a482ef2c.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-0b2775b7610bb77c81d278a4aa83b2fb.js", "/adhan-home-app/staging/_expo/static/js/web/admin-b627706cc86d29485235c4e898bf4b8d.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-c66b7a1c128b4d8aec1213f81a5df116.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-0b5781b6597ffed9e89909992e2c97ac.js", "/adhan-home-app/staging/_expo/static/js/web/ask-75e409a3b188378129f907298dc61661.js", "/adhan-home-app/staging/_expo/static/js/web/audiobook-e3953c964a578e5e163657bfee65cd89.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-9f68339389da533e697167e17c588d7d.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-0253f33748c9c3e0eee61b83dfe82b29.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-32fe22a2494c792ecf86b29c50458d29.js", "/adhan-home-app/staging/_expo/static/js/web/book-95688be3fa72a0c1ad5d9468337fbcf7.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-7cd2c275016b3e2631a88327c68abc80.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-dbe3406ba19bb92d86bd7d0eeed6c90f.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-a7a4f5fb3618a72a18762676f6e89a44.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-3c8a84fb8f13e0b943520e01d7a08510.js", "/adhan-home-app/staging/_expo/static/js/web/chat-c01392c01b474b276779afb3a40a519a.js", "/adhan-home-app/staging/_expo/static/js/web/check-da024805e67229c8abba1c01f694b726.js", "/adhan-home-app/staging/_expo/static/js/web/claim-206f0ecfa27e39abe170faa7c103dff7.js", "/adhan-home-app/staging/_expo/static/js/web/collections-3ad49d3ea155d187dfa87679d0873562.js", "/adhan-home-app/staging/_expo/static/js/web/companions-efd454aa1554fd2d5467f790a0b043e9.js", "/adhan-home-app/staging/_expo/static/js/web/consent-9737dcf0bb2ff742c3c7f7f85158b57d.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-1cfcf666d80c7ff738b73b35f71e39f4.js", "/adhan-home-app/staging/_expo/static/js/web/costs-b657c55dc142ca0f6b889b5afe99f6f0.js", "/adhan-home-app/staging/_expo/static/js/web/counter-aaa774bf26dc301aa12cade2f138d0fe.js", "/adhan-home-app/staging/_expo/static/js/web/dates-002f5463a6d51b1cf2a814993cab6d6e.js", "/adhan-home-app/staging/_expo/static/js/web/detective-75f470df640041083bc64fbc1fa5ed34.js", "/adhan-home-app/staging/_expo/static/js/web/device-tests-66b6d78d62e43e7063fd07b4eeceb0ce.js", "/adhan-home-app/staging/_expo/static/js/web/dialect-1e3e08051e54401bfa524013cc5c93a3.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-103a87588d25e61a347c019c9ee13509.js", "/adhan-home-app/staging/_expo/static/js/web/discover-775ccf95681db155d6567c761a1c3f65.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-aaf309f92c76b55267cce6e62440e3af.js", "/adhan-home-app/staging/_expo/static/js/web/duas-71f28b6e5c905d69e1d780a65e0821b0.js", "/adhan-home-app/staging/_expo/static/js/web/edit-f6a515839e025958ef3ea61cd0be7e32.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-75cdcd7548f6ec6154672f268c095eff.js", "/adhan-home-app/staging/_expo/static/js/web/entry-6288dcbe2427d80110a770468e3d25e8.js", "/adhan-home-app/staging/_expo/static/js/web/events-5a79911a516b9b6a5c7a4edcc284617e.js", "/adhan-home-app/staging/_expo/static/js/web/explore-6db9d9e1824f256563fed8aed0495982.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-f0b98c52ac244bce083d4fc3348f37f4.js", "/adhan-home-app/staging/_expo/static/js/web/features-6e6cd082f47ce49c55101fed7b23d725.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-7f93f5dace2191ad0021c62d851841c4.js", "/adhan-home-app/staging/_expo/static/js/web/flights-67d4a022ea11ec10bc6712001482b300.js", "/adhan-home-app/staging/_expo/static/js/web/focus-c2f0175515d85ba6e890cb36a1d075fd.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-8a575e2422240d8780f1ecdc1f96dde0.js", "/adhan-home-app/staging/_expo/static/js/web/food-2d081656dad93bd97b1b1ec9a8c5aa9b.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-7baf2a1f76277aa8eaaa1796d5aa71a7.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-fdbe373b7dae8fbda2503ccd62e7a0c8.js", "/adhan-home-app/staging/_expo/static/js/web/french-03000cc5f519a06bfbfad4e4eaa95454.js", "/adhan-home-app/staging/_expo/static/js/web/garden-ebef011e7f12c4cb43e83759fb889066.js", "/adhan-home-app/staging/_expo/static/js/web/german-743368fdc288978b106755521156ee46.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-22d75a2f0304df42b1c746d952a40bff.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-e2cf0f1559c7286edda83562df860a2c.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-lists-516d91eed3d33e276a2e764290bb532e.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-1ce7fea8bd7518875a4e19056e096b9f.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-0822378336ec7707c68e14b78184ecb6.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-a608d50aee67dd84e9c2e080a1466cb0.js", "/adhan-home-app/staging/_expo/static/js/web/halal-ddcba20f11113d90c51bd5dfaba8557d.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-56b5117387c4a56c12e54a15fdf1f718.js", "/adhan-home-app/staging/_expo/static/js/web/heart-5cb87d16f9fc853f97f68b7a08dad48b.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-5d8da8300d8c8812f4b92c098611a2ac.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-d23c20678e43a20eac03b20d08bd6a79.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-7458ae1fa7e011816f8c2319ab3d0fac.js", "/adhan-home-app/staging/_expo/static/js/web/history-c8c0cfb3ee758bfc688916bcb4255046.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-6e2cb6c50799b70b2207f9be82b2b848.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-233d849be83936dc17cad783dec459eb.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-f3e98c6bf24d024969ea472e9d7cfaa6.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-bf5be73d1ea946157a389ff5a4c459fd.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-9bc211ffa2aa6aeac6adf69f96622247.js", "/adhan-home-app/staging/_expo/static/js/web/index-0fd87613cc9ee6427c39b494ed2dca45.js", "/adhan-home-app/staging/_expo/static/js/web/index-10f1ed11384143b32c37cfa396d4e703.js", "/adhan-home-app/staging/_expo/static/js/web/index-1416a5d339df7c701d862cffefce653c.js", "/adhan-home-app/staging/_expo/static/js/web/index-21edd776ee22636760cb94c26d8339e5.js", "/adhan-home-app/staging/_expo/static/js/web/index-23d1b3faa1ae634caeec5ebddcfb3bee.js", "/adhan-home-app/staging/_expo/static/js/web/index-26b811c8b96622d909061624598037f3.js", "/adhan-home-app/staging/_expo/static/js/web/index-26c61c67a84ab7300cb89485eadc2cb3.js", "/adhan-home-app/staging/_expo/static/js/web/index-39430a98a1e13e6ced3a6947f694734b.js", "/adhan-home-app/staging/_expo/static/js/web/index-3b94e7d5cc86c7e0e91876c1819d849e.js", "/adhan-home-app/staging/_expo/static/js/web/index-3ea72fb1c31af04c5aa135d173030152.js", "/adhan-home-app/staging/_expo/static/js/web/index-4d90928669cebdb6efdabe27afae3ac7.js", "/adhan-home-app/staging/_expo/static/js/web/index-54dab96c0dd30d90153f3220d133b8b9.js", "/adhan-home-app/staging/_expo/static/js/web/index-730c6c23c675982a158bfef87edfdac5.js", "/adhan-home-app/staging/_expo/static/js/web/index-758fca2e039ab0bcdcffd4d27077d43d.js", "/adhan-home-app/staging/_expo/static/js/web/index-8e97a3a70c70d1070bf4d1162152801d.js", "/adhan-home-app/staging/_expo/static/js/web/index-99bfa25e7a6b7cb9e00cbb6a77c350ef.js", "/adhan-home-app/staging/_expo/static/js/web/index-9b5e4674c7c1ceafd2ea799f02cd48ce.js", "/adhan-home-app/staging/_expo/static/js/web/index-9b6dcb99140ccbe65f105b6fc8c6d84b.js", "/adhan-home-app/staging/_expo/static/js/web/index-b8a034e50c5b858beb21e4f3397beb25.js", "/adhan-home-app/staging/_expo/static/js/web/index-d23b5c263ce7738da69283d14d3ce7e1.js", "/adhan-home-app/staging/_expo/static/js/web/index-e0726e5b4f6ca43625313ddba294b97a.js", "/adhan-home-app/staging/_expo/static/js/web/index-eb7543a86b57332738b1cdaa6ac8a10b.js", "/adhan-home-app/staging/_expo/static/js/web/index-f8c33c925c29bff061a477a5cab74680.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-22d817cdd166e3636fd6687971aa0e71.js", "/adhan-home-app/staging/_expo/static/js/web/ink-0c8094b98230f0b360af0182589ebd80.js", "/adhan-home-app/staging/_expo/static/js/web/install-6ea1ba8b5de6aacd95866a0332db2008.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-caedd1d7bf9c6029123cecd6986f4172.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-6687106830bd87f8c5cb31ca3172e57e.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-51162322ab34bfde7df046499fdb5315.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-eff8bb4bcc8dfafb68ce545107cda323.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-ed26357fc39d91e2221acef1999a71a1.js", "/adhan-home-app/staging/_expo/static/js/web/journey-c54d0bad1591f9e19da05664267dc951.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-8bbfa1cf2bc35c485b613ded006fea37.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-9a72e254873b1c34e51faa9cba964091.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-f2f9b20167fda730e0b911c950bbbc17.js", "/adhan-home-app/staging/_expo/static/js/web/kids-9d42e9b3d44e905df98e1d0f8bd1af27.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-17bcbc229fd5dee85facbbfe0f65bc9a.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-f75faa15de055a781c0ece8a8b2a67b8.js", "/adhan-home-app/staging/_expo/static/js/web/korean-40572edd4a97b3feace8457df7a107e6.js", "/adhan-home-app/staging/_expo/static/js/web/learn-92168fa7f43834c5b164f3bd5bfddc1a.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-e890cf7898df7b1f92c6665ea3125802.js", "/adhan-home-app/staging/_expo/static/js/web/library-85a5e09fba07b063d1a65513c1402e92.js", "/adhan-home-app/staging/_expo/static/js/web/listen-d16796569198e84b3f8daf4e731991e4.js", "/adhan-home-app/staging/_expo/static/js/web/live-081d42ac8a59dda6c098ab8118da2fff.js", "/adhan-home-app/staging/_expo/static/js/web/location-b1c0cf32ba90e6e3f9fce42ac7d1fd88.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-3e0800cdd960f17c1b1c6bab21eae9e7.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-913a12d110a683c5591db727533a933e.js", "/adhan-home-app/staging/_expo/static/js/web/me-72fb1fb6a28e88be76651b909549a012.js", "/adhan-home-app/staging/_expo/static/js/web/method-8d7558332b398a2ec9f676e02300dd72.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-6cf86db94664878da1e6bcf90a8c46b8.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-072ca1c15d5662d0f54196e45b423ef0.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-9ab047a84c303f42762bd6412f2409b7.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-bbebbf33959897b83555ae0f5e649fce.js", "/adhan-home-app/staging/_expo/static/js/web/names-93a5b3aebb688737f12c8372ba19fea9.js", "/adhan-home-app/staging/_expo/static/js/web/names-9d1aad2fb283f28df45665dc36dfe642.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-9e34aac1a9e99f510b84dadba4422d27.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-e9a8b8daa12dfbc445c3295e68d2eb26.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-698eead30bb754ff394532ccc2ae01c3.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-7dfa883c6340238133397bfa2f9caa80.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-f96c9f558f99d5cf28c355dbc6916c1e.js", "/adhan-home-app/staging/_expo/static/js/web/packing-b354ac3e464190f45321ec1212694905.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-cd0493e93129a14dcee04bccb4860092.js", "/adhan-home-app/staging/_expo/static/js/web/persian-377fc1d9326cf3cbf896f55abe67f841.js", "/adhan-home-app/staging/_expo/static/js/web/placement-8f385914f602600d0349db47378ca3eb.js", "/adhan-home-app/staging/_expo/static/js/web/placement-de318fbc1bed9a4070edab54ff000b50.js", "/adhan-home-app/staging/_expo/static/js/web/places-f09f7cd9e88feec7c0fdc66a51362e7c.js", "/adhan-home-app/staging/_expo/static/js/web/plan-b2a4fcabae20d87cf36a799b764a04ef.js", "/adhan-home-app/staging/_expo/static/js/web/plan-bb6c7ac3e4d468fdbb1aa071f2f4e19e.js", "/adhan-home-app/staging/_expo/static/js/web/plans-472e2a605223ae01742e59f98fb3c95f.js", "/adhan-home-app/staging/_expo/static/js/web/player-e30290a63e9a4a7c9ee7627f1ca5a9b6.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-22cbe65f39c8fb3dc1cdd53dc223d3ff.js", "/adhan-home-app/staging/_expo/static/js/web/practice-25051ff4956f1bf8d504845c642a2023.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-cefed1e4eeef1ab22d831d2531996aaf.js", "/adhan-home-app/staging/_expo/static/js/web/premium-784b3d4dd8ffa0681092d69ba5230279.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-3752dbb95f105ef303b2f24f11d0af6b.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-772db7d85430ce611875c65bfbe5620f.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-954a44985be85832c3bbaeab3fc7e513.js", "/adhan-home-app/staging/_expo/static/js/web/protection-229f9d7df607c34253e63b5072ab62d2.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-fabd6815f8cb3813c00168fefffe8180.js", "/adhan-home-app/staging/_expo/static/js/web/qada-4128d2fee2c74816216488bba2ade900.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-b2d8c6e05929c7511d8cf4297b11abfe.js", "/adhan-home-app/staging/_expo/static/js/web/questions-92d45e92a44b824921ff68b2dcdd5bab.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-3807b295492a7e4d839823294e13a89c.js", "/adhan-home-app/staging/_expo/static/js/web/quran-88d7c28730c1992e1c81efea26213265.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-6070a94f665dc27fc4a0a158e429510a.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-8fb45a910199949e3956f1b3249a100b.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-eb908631c2942099049475c9e474fc3d.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-8082dd2600e5780986725445e519ef18.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-9ecf2fe705937c6989131afd6472c3ab.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-2626b2408c437f1f14a907e439b38569.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-57ec9dc038e1dd527dad14c76da113b0.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-23fd1f5f89f1ddce4fb607aa352f3b54.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-2d18ca79ed0b2fc93d338b9aa0a909de.js", "/adhan-home-app/staging/_expo/static/js/web/record-a394121e6ca747aecc1672de23c10230.js", "/adhan-home-app/staging/_expo/static/js/web/relief-7936aba22b8d25de713e340415ee63f2.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-4e3224321229c87f580dda69c0dba453.js", "/adhan-home-app/staging/_expo/static/js/web/review-96dc6392970ec148bdc9d5c11721231a.js", "/adhan-home-app/staging/_expo/static/js/web/review-a4b7c14da26ffa3884f05476d8acfc25.js", "/adhan-home-app/staging/_expo/static/js/web/salah-d8dae564037850440474dc0ddd5fda20.js", "/adhan-home-app/staging/_expo/static/js/web/saved-c9c94bac1c941ef1acbc112ac1520ea4.js", "/adhan-home-app/staging/_expo/static/js/web/schedule-5221d793767570abc801501feae31223.js", "/adhan-home-app/staging/_expo/static/js/web/search-8adfe2702d159d4e231d7a647cfcb1a9.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-80be20fec99ad399e6cbd58bf6f6c2d6.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-7ceb83e0df0957db92ddaf963a02de5c.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-55b446a59760c85ab4d4d8249e0a446b.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-bcfb930a281214fd7002807e6060a693.js", "/adhan-home-app/staging/_expo/static/js/web/settings-7dccfc025cb0b5bd695fa51cca63af05.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-89d26537a5924062946b5b37d772338b.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-61de3976d94da8bf95f1d1fe4494f9a9.js", "/adhan-home-app/staging/_expo/static/js/web/signs-c59b12fec9aa098831e0ec6698a07821.js", "/adhan-home-app/staging/_expo/static/js/web/sira-08e898954a8fe383badd7e85ccacef3e.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-19279d29e699aae9454e8787d9ba8b31.js", "/adhan-home-app/staging/_expo/static/js/web/sources-efb20db48e99a13011cf87af65f5567b.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-1d74967e37ba5bf4f53738a36a9ff007.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-78a52a94a982abe6501232db3dc8fbe5.js", "/adhan-home-app/staging/_expo/static/js/web/spell-2abed18fdea9018edbbcec125f8746d3.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-535979a752ad78fe22e2fdf68681e00a.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-9c054f002fb67c21e3117e790a824dcb.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-cbd34cfef4f8e1be8424c66984fd4ee3.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-e286cd148841753910cdadbb0f0a85b5.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-a542faf84c4fd987c785ef3d9d6c6ea0.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-e835ae4ed2aafb9174752b44250de647.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-6caff12bc2cfa6ac298dd8d6b0b6a4d0.js", "/adhan-home-app/staging/_expo/static/js/web/ten-4068c39b5bd6ddbe08fa7d7efa0949b2.js", "/adhan-home-app/staging/_expo/static/js/web/terms-ac8aa99dd619cc849ae1c6f382800410.js", "/adhan-home-app/staging/_expo/static/js/web/today-72a767866fc718d283e8b3f2fad0902b.js", "/adhan-home-app/staging/_expo/static/js/web/tour-ccb43e409dbc4dc970a6809e3ff616fe.js", "/adhan-home-app/staging/_expo/static/js/web/travel-e5fad4abf4816aec4f27674908a0fe05.js", "/adhan-home-app/staging/_expo/static/js/web/trip-0a29c84ebb5be43e18f96acfc3f8133c.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-a2fa925990d903d68fcfbf64ac7cfcfd.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-5a102c4585ea7b248c3c3d13a3fde582.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-1b3252f95ae3ca4cb63c5022d6471be4.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-call-db0a3b7a49275a3de29b8aa71a5adfea.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-31dd51d4b18877059b872d73336e3abb.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-76207bb6b6756e4a40ad9eefaabdff29.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-9a9beff5e8243d504a3852c44a150ced.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-c4095313b530d5a9f5a239481f6f5284.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-bb380578565a32887711101d336d4ee9.js", "/adhan-home-app/staging/_expo/static/js/web/variety-c332d6bcac51fac9defca928daee5377.js", "/adhan-home-app/staging/_expo/static/js/web/visa-adeca980701ff8648f1e1358d7163f88.js", "/adhan-home-app/staging/_expo/static/js/web/voice-af47db1aee35c5176b3878e52e8e0747.js", "/adhan-home-app/staging/_expo/static/js/web/voices-be613c535c71122a248709ecfda7d090.js", "/adhan-home-app/staging/_expo/static/js/web/wake-47f30e6dca663be89dc27ef0138ff58a.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-09ab95481b10f3846c15288463acf283.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-2e9dd88c6021da9a23c14a3b5da9c987.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-f557c327936fea0b68e734dd4fbba2ef.js", "/adhan-home-app/staging/_expo/static/js/web/what-works-5f0df76955b274d3eb133eb216a3b1d3.js", "/adhan-home-app/staging/_expo/static/js/web/women-a0386fcd4dc73ad7f364999cdb9cba6d.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-b5829c815dec1c520a59934c4c9471b3.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-ef9b630302d6f177cf82ff22c34b9a14.js"];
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
