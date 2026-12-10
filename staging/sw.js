// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v168-rc28';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-192522b69e05f8fbd7c02db24b62f6e6.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-f83e5ea7642f5a8fa7b7acb3d558bb97.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-9a3311463ed464a6d43d7943638bc6d6.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-d142fef24321a34174b7115289066856.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-714cf6f9eaf98fc133c4ff04a17f1b65.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-27825ee0c3eccf1798a4ad6c86ee5a57.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-299c855267eaa3c8f8a5e164ee6bf2d1.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-3ceb9c346d517a6a8565c07be1e31e86.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-4d57dcf1998e58f08961f9d1ae6a77a4.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-5d8c59dda2a8b985825aacca72077082.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-6f6a48fcdf13414b524e0db18601bd91.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-714d48fd95c4da7013e755819c020481.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b31fc3d653d8127b96d99f190860d3a3.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b70194d1225515a472c3f0840223bbd0.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-f54312b9bcd873b2654ed9276c2d22ea.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-218f1cda11078de37d96c42b359d92ad.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-064b81f003eb9ddd5b20bcc1ab6c1243.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-47f95e579f9f1a8e405d50a032e029ff.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-bddeff01c13d5faf2e9374ed1c9b6ac4.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-3db155a10dee6cef797753e986857fca.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-43b51ad58e7b92b884c2783db0ad6c58.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-1fb6b96845838f321ba91aefef37897a.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-0dba14c27b8ea70641ac3e8e29058e83.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-2241a5daae9d4c34065a14a78b7b9d9d.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-ad7520c26ab7ea0bc9f0bdd26107b151.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-da91634a137091171a3c1aa4b8a9ba07.js", "/adhan-home-app/staging/_expo/static/js/web/__common-61d9dd997766ef4ab8631a2c8781c4ed.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-750d938b392c735c97155afb3c119e2d.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-79702679094d5dec4e1b973bae5fc107.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-d31a1582e13c0e55b99a11f4485b3668.js", "/adhan-home-app/staging/_expo/static/js/web/account-2b297ecf921cde6edb45e19bdf84cbed.js", "/adhan-home-app/staging/_expo/static/js/web/adab-f2910d9a4fc4ed3a37044684177a2bce.js", "/adhan-home-app/staging/_expo/static/js/web/admin-e7ee9e8baae87a57364c02046e2f3aea.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-87107966f682a6b38d5b5009602aeb89.js", "/adhan-home-app/staging/_expo/static/js/web/ask-785ca2f4ac253f605afa8506b22e6509.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-671e7dea36c7c8f25d9e2e5dfec3ca49.js", "/adhan-home-app/staging/_expo/static/js/web/book-93af6520331a0068c9c6562acb379a85.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-883721151e3cb626d4bb621621bbeeeb.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-e8af6f84bca41e055831a5f86c973409.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-e9af549f4ade571ce8eec64b21e9e1e9.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-00f47f2fc74148c44c42f78dee80becc.js", "/adhan-home-app/staging/_expo/static/js/web/check-c5d5a94677666dcd38c58d2241c16fe5.js", "/adhan-home-app/staging/_expo/static/js/web/claim-ea32c799ca263e9580cd9cef039e0c36.js", "/adhan-home-app/staging/_expo/static/js/web/collections-e68260f9c5c7e590fd549f774f7a5a47.js", "/adhan-home-app/staging/_expo/static/js/web/companions-d2ecd9ca41c081852c9af53cc4551e45.js", "/adhan-home-app/staging/_expo/static/js/web/consent-df66588e8a19fd9c8894887108fe6f4f.js", "/adhan-home-app/staging/_expo/static/js/web/costs-6d386c6a2b2fb6d7e16769253a305047.js", "/adhan-home-app/staging/_expo/static/js/web/dates-0e2bedb8d4d95bf92f19e3c7cea854e1.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-774242fccfd64d9e361646d62eb1cf74.js", "/adhan-home-app/staging/_expo/static/js/web/discover-a3a63345e81305501cdda21e755358ee.js", "/adhan-home-app/staging/_expo/static/js/web/duas-76a309c72a275d884a994445363ed61f.js", "/adhan-home-app/staging/_expo/static/js/web/edit-6d432f8570ebaccaa3298581a3c8b1b4.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-b64a2fbc0e7210e2e6da274da901a916.js", "/adhan-home-app/staging/_expo/static/js/web/entry-d2d578969257a2e7d52501ce427adfd2.js", "/adhan-home-app/staging/_expo/static/js/web/events-ecfc0a83bd9a9242e2c21be9ec051291.js", "/adhan-home-app/staging/_expo/static/js/web/explore-804d09d9f607f014020689e3bf18ef2c.js", "/adhan-home-app/staging/_expo/static/js/web/features-0976c0be2233f2c9222d5d665b9a7b82.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-f6ce2b95a8a142be3ff952981cdd6b8d.js", "/adhan-home-app/staging/_expo/static/js/web/flights-e17ece66f668ec49bd7d89e130e49237.js", "/adhan-home-app/staging/_expo/static/js/web/food-bf451083f7ca68f713b5fb46e4b81d5c.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-9df3db8e3aef4ae4f427f62825af2602.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-6b0d1dc6f27daf089c2d3dc3b0ede951.js", "/adhan-home-app/staging/_expo/static/js/web/french-f85718243382e80341ae3c60f1251a0b.js", "/adhan-home-app/staging/_expo/static/js/web/german-72e00575f45371d56db2500fffe4c26c.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-50d3f9d050491d39b8e4c6a6517336b1.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-97c4f201369848d644cf15edc17cc1c3.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-0b30587c798b38ad4e37d03efd956c55.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-931ed2d558a764e4ada79460b03f83af.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-b00232c963f685565f0b24185c9a82a9.js", "/adhan-home-app/staging/_expo/static/js/web/halal-105235b97af0262b1b09084ce253417d.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-7f7285b33ac7566a6eef0065c43d2851.js", "/adhan-home-app/staging/_expo/static/js/web/heart-61c8f657868dbbf96118c1b31a8ffa9b.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-e3316b38de38beb177c572af3acd0217.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-e31e98301af226a119f8ac1541d401b7.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-8aed38196bb2dc2e00113ad06d3bdf89.js", "/adhan-home-app/staging/_expo/static/js/web/history-47055ed983cefb2ba800f920fce63063.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-bf9fc86592afa9bc3d4a6e1949dbc617.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-cef2a8a7ddd7fd916cb453ef694b64f4.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-ebd676d2afb16f95b8a6f154c13e0f4d.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-7aed5d95469759a1af2d72229437bd55.js", "/adhan-home-app/staging/_expo/static/js/web/index-12049c4b791215c5d71cfd6a6da87996.js", "/adhan-home-app/staging/_expo/static/js/web/index-1755b1dc621127c1a80b9d784e5da78f.js", "/adhan-home-app/staging/_expo/static/js/web/index-1a735bef5c4269e86f1574ea9826c68e.js", "/adhan-home-app/staging/_expo/static/js/web/index-294241e43f5f294a6b0a5e6030152900.js", "/adhan-home-app/staging/_expo/static/js/web/index-43a7ad3301961659fdc2f926ad89cc8b.js", "/adhan-home-app/staging/_expo/static/js/web/index-43e04f1f460fa8eb4ec2f9b47ee25d34.js", "/adhan-home-app/staging/_expo/static/js/web/index-57c30fbaa74cff6cd767ff1861a41efd.js", "/adhan-home-app/staging/_expo/static/js/web/index-65ab1fb9e7bc63c0464a00025bfe5c82.js", "/adhan-home-app/staging/_expo/static/js/web/index-6ea28ad8abdfed93ba1e13597237f71c.js", "/adhan-home-app/staging/_expo/static/js/web/index-72ae07bcc3949e18d70fc0cf20f5a516.js", "/adhan-home-app/staging/_expo/static/js/web/index-810f7438ab324b875b1b9b4cbabd21ed.js", "/adhan-home-app/staging/_expo/static/js/web/index-84f5f3858bc733e16634a58ece2f1982.js", "/adhan-home-app/staging/_expo/static/js/web/index-8ccc70ebdb937d2b84c567364ba78060.js", "/adhan-home-app/staging/_expo/static/js/web/index-a5ed06ccba2ac91a0d485884a9f64cd8.js", "/adhan-home-app/staging/_expo/static/js/web/index-a6d3520fc0b2543dad684719d0e453d9.js", "/adhan-home-app/staging/_expo/static/js/web/index-c188262d724d8b641737b2e2e3d0e17d.js", "/adhan-home-app/staging/_expo/static/js/web/index-d78651a234a19998f101088852994da4.js", "/adhan-home-app/staging/_expo/static/js/web/index-de88d991e767e23ed7b349940e72ee2d.js", "/adhan-home-app/staging/_expo/static/js/web/index-f12f18e11d1dce097a8044a3c9856c32.js", "/adhan-home-app/staging/_expo/static/js/web/index-f25a345d2f8a3887a5402b6505102a57.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-17c863eabbaae6a3209d62ad0232f696.js", "/adhan-home-app/staging/_expo/static/js/web/install-7d3063e9c835e8728d6aa399a09acc2b.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-9201185e24b763829606685833f05284.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-98a8ebf3854043f4158fdbebee571d3b.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-4d34aa2b96b7398e7d7ab42474e65c63.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-d3dcc31a35bb2275680bd7880fc277f0.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-9e94593a01071e454832ff9cb0ad5a8a.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-0349e6f990b9cd4444c94c3303e73f71.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-69a8bdaadf6039392da59ba23bf3e868.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-1d7ae7c2c7bc0930156dd3dd0c8cb6a7.js", "/adhan-home-app/staging/_expo/static/js/web/kids-1333c32d6febf85f4c090bcfa8d7b1a3.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-87c0228f77af9854d85ac1c1e95c31be.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-d8f34493675455f4344c42dccf7904bd.js", "/adhan-home-app/staging/_expo/static/js/web/korean-b883ee3c50a8be33ca23eab9fe216e0a.js", "/adhan-home-app/staging/_expo/static/js/web/learn-32b1d8435cb037dd917f88f97408f528.js", "/adhan-home-app/staging/_expo/static/js/web/library-8626dfc45719607a762e85002726190a.js", "/adhan-home-app/staging/_expo/static/js/web/live-9585e62519c6eeeaee610f5a4f9061de.js", "/adhan-home-app/staging/_expo/static/js/web/location-ee3ff9568d70c8ae16df0b234ff97ac0.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-bd22362fa4f9e78d5f0c6cd62a535a96.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-9d649e13684c807581aaea4879e5e620.js", "/adhan-home-app/staging/_expo/static/js/web/me-d112ad701575ed9cc3d224cf87a63e56.js", "/adhan-home-app/staging/_expo/static/js/web/method-772da199becffb055d3756f3971b55f7.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-48b7a495e63938c6063438893c25533e.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-aa1427eb1671cb0cb4d5a8f2f44d19b8.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-773189790961bf308eef930f08ce8918.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-74f460af54407d774fb18e97bf71df54.js", "/adhan-home-app/staging/_expo/static/js/web/names-f5cab04caf37bdc8c4223fcebf6f8696.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-d4db3e614c2138f278fc04cdcd730b18.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-68e76e8961af3d32f22a27a02ea46fd5.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-54f8d97903bf4a6de25e580210a38dff.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-a2def09fd149e597bbf5f78e89ca10d9.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-f6cbdc79b8756094a49e503b31e3ea79.js", "/adhan-home-app/staging/_expo/static/js/web/packing-81428fbb9fc5ee0ae7b5b0738372b4e4.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-9092f198d8e9c1884ec0dbf8054c0b7a.js", "/adhan-home-app/staging/_expo/static/js/web/persian-44210303fad3ac72f06a31fca61e49cd.js", "/adhan-home-app/staging/_expo/static/js/web/placement-35a683641727836645308c728282dbfd.js", "/adhan-home-app/staging/_expo/static/js/web/placement-5e1ea3f3cca279e704b53ec791d7bcc1.js", "/adhan-home-app/staging/_expo/static/js/web/places-fb1ac1abd759876c1df6d28d79b7f98a.js", "/adhan-home-app/staging/_expo/static/js/web/plan-526414e1e5a23929900eeb0e2f35bd85.js", "/adhan-home-app/staging/_expo/static/js/web/plan-6e1d80bd87c13e04aaad23999418eb1f.js", "/adhan-home-app/staging/_expo/static/js/web/plans-aee25134e500a12495866a789fadcb6c.js", "/adhan-home-app/staging/_expo/static/js/web/player-045d1190752f6e913d00e52a57fbb4b3.js", "/adhan-home-app/staging/_expo/static/js/web/practice-476e809674b9080ac1736a6b7253b8ed.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-af22581d7029a5cfab0c93c7f8b608fb.js", "/adhan-home-app/staging/_expo/static/js/web/premium-69f1eca60c919d4091f516aff735016b.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-ed3439604173a74bec11bcf3f6886f79.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-438357586228ab26611bf8de4f8f8df7.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-9dc2810208a299ec32d96fcaafc9fede.js", "/adhan-home-app/staging/_expo/static/js/web/protection-8d41b6f59a087906b419d0062dce8653.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-6efdcfdd46ee3a2a17fad99aa35969c4.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-cf1d5a4cee0250310d904c1088ec8982.js", "/adhan-home-app/staging/_expo/static/js/web/questions-b894e0a341657f58332b5599044ac0f6.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-f3c9da052e3041b40548d146bad15acd.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-5998044bc65bf6bb53f24f4366cae0a0.js", "/adhan-home-app/staging/_expo/static/js/web/quran-e5a03aff74156f9e286ec1f0da517c71.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-48b6fbbfb6b7702ee8eb16b7115b74f5.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-bc173ccdd03d0c5d4d91c2b9afc26cd9.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-b36c7bbf12272696de881dc5bbd8698a.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-f7d258534b29ed128156a73b447006e4.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-72e64121806e62bf344c4254b3de9e59.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-f938fa60f61ff79e57b2aa5802380f16.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-85b89ccb0d4a097364bb527b4074aaee.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-f4a4955ae125a662b6a9b884a646accc.js", "/adhan-home-app/staging/_expo/static/js/web/record-b0888d3600add1b578d66ef3438c152f.js", "/adhan-home-app/staging/_expo/static/js/web/relief-b985738f44638182cfd56c5fd86c81ca.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-37947d58595e45764f2d1e4b7f529694.js", "/adhan-home-app/staging/_expo/static/js/web/salah-deb892749bf452e6aff3b15a993aa835.js", "/adhan-home-app/staging/_expo/static/js/web/saved-3086654d8edfc21af130aa3c8a62972a.js", "/adhan-home-app/staging/_expo/static/js/web/search-b2358b563faff856464c6e6009b8714a.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-e62d423950cf273698678e641e4c7401.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-463c42e86cb483b131e2c941275dfd18.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-6988e4b84b77cda1ab55e71775f812f3.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-34b9dd49ad884081989a7a4d62d48a4c.js", "/adhan-home-app/staging/_expo/static/js/web/settings-7bbc51e2060e3be50912cd01a3a11109.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-4a30ac4b6b082f2bb84f3e18f41ed2ff.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-3f2a26a8d02bd5f6ca75b12013ef4b03.js", "/adhan-home-app/staging/_expo/static/js/web/signs-55c599f6bd6d77d3b87975f1ca8825d1.js", "/adhan-home-app/staging/_expo/static/js/web/sira-68f225cb752bc1285f001d62e4a2bfca.js", "/adhan-home-app/staging/_expo/static/js/web/sources-813f66b5d85ee8846abcd3c13cf022de.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-39dd21a7f4e8fb8540ec543abaf0bd4b.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-969c882aa05f2eafe9279087aab4ff43.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-f12779cca336501114f445cd8e8f1d0a.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-8b8464f43b5405be54daeb6b51334ce2.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-75c298537aa2293c3dc45b78d1bb3283.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-c4cf17cb59435c4b1b7f31998e3b7228.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-9d53c6fffb20d5b05582be761c6c5558.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-c08e07b68a8f294c92601cac3a146924.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-6622a0f4e85c746454b463324e34afef.js", "/adhan-home-app/staging/_expo/static/js/web/ten-6bd3d0599ac8c407b2f1b40af4abe2eb.js", "/adhan-home-app/staging/_expo/static/js/web/terms-2698cf68dcbefd7c80c37b50deb9c245.js", "/adhan-home-app/staging/_expo/static/js/web/today-83726dba90449e5a3c7c76b16d19d1fe.js", "/adhan-home-app/staging/_expo/static/js/web/tour-c17612a57a0cec7c360398e0186efb45.js", "/adhan-home-app/staging/_expo/static/js/web/travel-1d3e2708e2815d50f34229134d8fecb2.js", "/adhan-home-app/staging/_expo/static/js/web/trip-4c67a71ec4682004d28a525a84a4a956.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-30f757dc3abb31a33a87a57bf562d386.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-879511b0f5ed84e3923e6c6efd0878e4.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-529f273cdd5d26c0fd9118f31fe35b5b.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-fe3a754bd95f0c094a40483932495cf8.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-1c8972e7c463a23f371491c38f78ff9c.js", "/adhan-home-app/staging/_expo/static/js/web/visa-058ded13a9f2d83b1b44f4c2619566e3.js", "/adhan-home-app/staging/_expo/static/js/web/voice-0f14b0b9ec300d8a9cf71e88d95e086d.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-fdc78be0489c07d1762c0293602b83c8.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-0f7774e9764a85cf857a710f5bcf5acb.js", "/adhan-home-app/staging/_expo/static/js/web/women-f2d4aba1e395c0fb9a1ff22e89f9a675.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-3095e50b3ca6036133336d9f11121a01.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-4150bf464ee5557809fcf146005b650a.js"];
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
