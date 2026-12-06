// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v168-rc8';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-3acf3f03068c05efb3d6d5e37c4c567e.js", "/adhan-home-app/staging/_expo/static/js/web/LeafletMap-516e6750b7d1938a9032645f3f2f710a.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-620aeab4fbcb29348b93b3095a1a577c.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-77ff9bd706626f6fecfe15ef88668937.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-bce3855395bee50941d7b33e74a24820.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-548500aecd0425b75f05d00c65dfc1a4.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-6ffd0a0de65926499ef5dec62f915597.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-830d2dad045a6cb1394843933526542e.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-94e0f24d9ec643eb76d4f9b80f7233df.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-9530a3f5fc5ea8abd22d68b4d629867c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a4f3ea6ce833390e8f9449840f025e7d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b016f2c62cf1223eeb01f70fc886a0d4.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-f6010c0a3d38577a5d76cadd82ba5b38.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-faf761f34157bed08b2f5df0a65cd774.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-179c860f2224758c003dc834fcc41c22.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-d9e78a1e6cd0f7f974294089aef82050.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-33fc27d1052f154f2001a97bd94ccc3a.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-a93f9e93771c150722751cf512dc8c41.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-cb9d5b98d8acd3736de00f3f63c4e8b2.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-1f5cf7141376f1560e70a71389213064.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-82a783e2e117f78105af7e0ef5bd6f6b.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-c43436adef5d75d8fd5b659794a70ae3.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-0525c67fd74973bcc61ad292de8f104f.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-9247bf23f53765db92a6c36786a401cd.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-c6ec733093588e32e45caf76c7970545.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-f159aa7e1bc994c6e929ee60502093e8.js", "/adhan-home-app/staging/_expo/static/js/web/__common-3f0890fdf990b94c16a73251a4a5cdf8.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-442c7d4962402738c7648ab4e479455b.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-d8ef2d173c3636f9100b6e6983d849c0.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-533731062359a226338acad7e20bf505.js", "/adhan-home-app/staging/_expo/static/js/web/account-aa0768e6aeb8795a4be8ef1146861fee.js", "/adhan-home-app/staging/_expo/static/js/web/adab-87c1fc06fb4fe40624038429738c646a.js", "/adhan-home-app/staging/_expo/static/js/web/admin-7272eadec6fa66c582d80ce462cceff2.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-0431059734db778b9d4c0a9ab1d508ea.js", "/adhan-home-app/staging/_expo/static/js/web/ask-53b655846dbf50a92bb88ac3511cb622.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-1eb576f203dcfef155cbcb65a26ec54e.js", "/adhan-home-app/staging/_expo/static/js/web/book-5cf4b04652c487cd9e5fcfdbf3397f54.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-0bf237e01863ee6a5eb39376d88af379.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-4ba589d9e6e1642fd6837ae9dc041d2e.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-9e8acd7663e6ae2ba7fdc02be33ebeda.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-eab812b7f6c25f33847f771723d71e5a.js", "/adhan-home-app/staging/_expo/static/js/web/check-28808a165aa022fd4a77bcffa06f607b.js", "/adhan-home-app/staging/_expo/static/js/web/claim-d47399341f36ee43eace1444b038e2c0.js", "/adhan-home-app/staging/_expo/static/js/web/collections-cd6a6d7ec2b8ffa5ad1beb171150c9b4.js", "/adhan-home-app/staging/_expo/static/js/web/companions-c4f5ded4bc321c730559660d328e66ae.js", "/adhan-home-app/staging/_expo/static/js/web/consent-4aaddcd243b07fb542bc5e12d9e904cc.js", "/adhan-home-app/staging/_expo/static/js/web/costs-b9bc053916d103d27f6830a2d02b57cd.js", "/adhan-home-app/staging/_expo/static/js/web/dates-d50e2fe36385f584477717ac557f2ecd.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-1773a2ddeab8e829c4ec37af59953630.js", "/adhan-home-app/staging/_expo/static/js/web/discover-756b1d5ab0da8981745cf88b07916f8a.js", "/adhan-home-app/staging/_expo/static/js/web/duas-f99e1d6cbed85e47995f58db11f11e86.js", "/adhan-home-app/staging/_expo/static/js/web/edit-079a430254bfd67fa6b78b392512993a.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-0e7c168c9a9d485b56f767775c5df3e4.js", "/adhan-home-app/staging/_expo/static/js/web/entry-1a58340ea09d025d996fe1dcbd7b4ffc.js", "/adhan-home-app/staging/_expo/static/js/web/events-3b66d6deeda745f6aaed608b267491ae.js", "/adhan-home-app/staging/_expo/static/js/web/explore-7268b2f69cf33a0dbbf1a4efb816a8ff.js", "/adhan-home-app/staging/_expo/static/js/web/features-baad47afa10f784d6a09614f3e848c55.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-c26df367c0fdcc3ab96f685551fdd553.js", "/adhan-home-app/staging/_expo/static/js/web/flights-f4883fa8bb80af5b60f538314f1eff1e.js", "/adhan-home-app/staging/_expo/static/js/web/food-864e21682f85969d36b44056c298d32b.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-6e0038cc477ba25f423cdcc3a6c5befd.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-315445aab610795d5f152ade49a0f933.js", "/adhan-home-app/staging/_expo/static/js/web/french-fb3778d374f40f5b311bdb343fe04caf.js", "/adhan-home-app/staging/_expo/static/js/web/german-ea3299d6dfe5a1ddebe6f27d760c2221.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-49b6a96d14a89da13528568968c796cf.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-96f159446d1fdcc8299f42a2102f7b8d.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-4f17db1ba286f7fab7d736208d250bcd.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-0806b20de4469d6bda770550a2c1bb7b.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-8d5ef84604be6ae368de3023524710c2.js", "/adhan-home-app/staging/_expo/static/js/web/halal-b2d161040998f3c5a6aa289d99f9cb62.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-e4cb7080eb3b009afb8aaf1899cea5f9.js", "/adhan-home-app/staging/_expo/static/js/web/heart-aa88acff5a3e681899bc3d7a97d78f2c.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-7e2f221734575f2038e696cab78dd17d.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-2a6dabe9f12b653a35fbdcb78a4723e0.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-13f9026ba358ed66e23383817921a507.js", "/adhan-home-app/staging/_expo/static/js/web/history-2f8de21e7be51cfb193f302752e2567c.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-b93a40a1e55aaf2f350989591ceaa04b.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-c6ae4b04b5682e72d1996d6da6a68cbe.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-7968768d1a11f9c027f54ba81ebaf856.js", "/adhan-home-app/staging/_expo/static/js/web/index-05fb6740c54a87c70a287d2b9b585e07.js", "/adhan-home-app/staging/_expo/static/js/web/index-0df5874e5697972f5356a1f7fff155fe.js", "/adhan-home-app/staging/_expo/static/js/web/index-1d1dcc8a873bdeb083f392ee1d19a4ed.js", "/adhan-home-app/staging/_expo/static/js/web/index-37cac4cf26d20dccb42b7850a2ca5333.js", "/adhan-home-app/staging/_expo/static/js/web/index-3e4b17cb673feb1f8ffc05314fc154c6.js", "/adhan-home-app/staging/_expo/static/js/web/index-42215290b179d9b7df26f72fd42aad9e.js", "/adhan-home-app/staging/_expo/static/js/web/index-580e9c1117ffe114264d5bce31a44cde.js", "/adhan-home-app/staging/_expo/static/js/web/index-61fa6fe0edb920aa05606673b5e18420.js", "/adhan-home-app/staging/_expo/static/js/web/index-65d0f39a84517fe68a0d63cc22849e5a.js", "/adhan-home-app/staging/_expo/static/js/web/index-a61a8e91eb5152f8e7efff86eaa109f2.js", "/adhan-home-app/staging/_expo/static/js/web/index-a8e8d2a1aff73b6c740bc8b7538bd9b1.js", "/adhan-home-app/staging/_expo/static/js/web/index-c395d75dad5d304051a8133289f6b0db.js", "/adhan-home-app/staging/_expo/static/js/web/index-c4f6e5beb992dc7f9f3ac6d64662c1d9.js", "/adhan-home-app/staging/_expo/static/js/web/index-d0f2b36d0c5a688a1b2a797bf3548ccc.js", "/adhan-home-app/staging/_expo/static/js/web/index-d1c22606ceac3f9cda9b46e470dd036d.js", "/adhan-home-app/staging/_expo/static/js/web/index-d1c3da72b11718c42b197810a830ea2f.js", "/adhan-home-app/staging/_expo/static/js/web/index-d86c2f263a0c281ce2c7222787885a03.js", "/adhan-home-app/staging/_expo/static/js/web/index-dad43aae0022ee723e61966a16bdc942.js", "/adhan-home-app/staging/_expo/static/js/web/index-ddbe3382a1d41baffae82facf06f9745.js", "/adhan-home-app/staging/_expo/static/js/web/index-ea174a75142d8328b3d3d32e882ab66f.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-fea0721beefe1c73b087ec87d203da11.js", "/adhan-home-app/staging/_expo/static/js/web/install-2e8f3c06f1f3801ed4a33337ae085113.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-41e394be6f76b4265a55da2968c130a0.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-fa7712bc7818f360fc1496a5c20a5e76.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-934a77c28f68f6f9397fa67756aba778.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-145e11a9e44b5320c5a8c7459a7aff46.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-dd3ce60af79cb8c8d17a20baa4801fa1.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-73cdb1bff4256c677934eb9f91b105fb.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-6ab5faeb40f5ed5cd5bdbf8204be1260.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-f8967c098748da799f7843721873402e.js", "/adhan-home-app/staging/_expo/static/js/web/kids-e3de5b794b7aa775146a3727717b1ae1.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-853b68260c913f207a4239e1d792636c.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-696050afc01d936ec2664e388d33da11.js", "/adhan-home-app/staging/_expo/static/js/web/korean-ff91888a38a31aa10cfe2823492a529d.js", "/adhan-home-app/staging/_expo/static/js/web/learn-470ae384bc1349be1fcbce2052ba7704.js", "/adhan-home-app/staging/_expo/static/js/web/library-c1cfed35b6f5b3fd1e4c4c5176c98bd8.js", "/adhan-home-app/staging/_expo/static/js/web/live-752423dea850514cfdccb7e1b7bf3828.js", "/adhan-home-app/staging/_expo/static/js/web/location-f17675f2917ab2f8d825dbcbfca9c1b4.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-6890f4b00ec33ad7082a68b12ae977cc.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-bbd81c4dd63b60d378015a20d9e02312.js", "/adhan-home-app/staging/_expo/static/js/web/me-b92fafe61cceec10403ebaf0265ab633.js", "/adhan-home-app/staging/_expo/static/js/web/method-6f1e59329ef267ffe5a27ca178c27652.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-7c3b1c518221f119c7aa34a1cfae5362.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-4689fe066567f170fd18196b2dd63e48.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-df748aabfe26d45b8f3dc116065c1762.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-1502b154c8b99850de694c9fe018d49f.js", "/adhan-home-app/staging/_expo/static/js/web/names-f3f8919e9f774710bd23f8d44f9d5477.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-abd7e26d67027464ecfd0aa94c61b0ec.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-3e93686a332a868fe27f5d2aea65e492.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-e93e1f7c8789ccf6ade50162b1bf0df8.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-e4ca266e99281a250bd5faa6186fda07.js", "/adhan-home-app/staging/_expo/static/js/web/packing-8399c6f27eb0c0f0ffed2b8b2ec66746.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-d2e568b04e38aa46ba656123e1c576e0.js", "/adhan-home-app/staging/_expo/static/js/web/persian-caa8037e5ecd4d67eab942e6e5025fee.js", "/adhan-home-app/staging/_expo/static/js/web/placement-0f2e1d179fcf370604099f141d836f94.js", "/adhan-home-app/staging/_expo/static/js/web/placement-b90d14bfe03208ee2e862651871fcf93.js", "/adhan-home-app/staging/_expo/static/js/web/places-2aa9790923fe7bb485ac579de6b349ea.js", "/adhan-home-app/staging/_expo/static/js/web/plan-4ac38e97312d67e5f91f07ed883ae5fc.js", "/adhan-home-app/staging/_expo/static/js/web/plan-fca318b154ca0da5facf6504eafe273f.js", "/adhan-home-app/staging/_expo/static/js/web/plans-08ac69e74c956971292041af709552c0.js", "/adhan-home-app/staging/_expo/static/js/web/player-e2a4b423ea9ca3c5b8cf8b8724b55da4.js", "/adhan-home-app/staging/_expo/static/js/web/practice-72e32725f744a2dd01cca94f2608ec18.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-dc83ae65b52e1a7c8eb8f00dc6cc7c70.js", "/adhan-home-app/staging/_expo/static/js/web/premium-c2298207ca02250be3b4c2470fdc0ecd.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-87fc95734d06950e96c4cb118f6d4c2c.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-057ddeebe86affb3fde371daf52e6a74.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-7c5f317ff01caa57d351c0e6b524869a.js", "/adhan-home-app/staging/_expo/static/js/web/protection-1535ba2ce089f5e970b45c52e01a5c32.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-3b509557667fdd8118f7d51441170fd5.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-668ec626212da33074eb48000e1256ae.js", "/adhan-home-app/staging/_expo/static/js/web/questions-bd9412889826f156e5c3147f6a9b75d6.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-6289494d9d08490c3b27ab10cb3b3791.js", "/adhan-home-app/staging/_expo/static/js/web/quran-1c1578df7553043f543302cfe3663d95.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-2aeaed636357fc5c42888f9a2871f1ca.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-904a06543adcffb9523e5427c7a4c291.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-3fa4e40b89cb840c1205e2066d3ff1a2.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-d457612ec7741d8c45349039a7eee8e5.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-43504114dc51294cd386d24855d48ea4.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-ec2d6232b8dbd1a7df858ac97a9e3146.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-dd51bb179d98932f1dbd62c2ebd836a1.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-10f0e4e95567604630f4911637375935.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-2bfc80b6bd6e9ed8d6a14da3bb2828f5.js", "/adhan-home-app/staging/_expo/static/js/web/record-a05a922a7f053a7f4b73fbbd92efa532.js", "/adhan-home-app/staging/_expo/static/js/web/relief-e28774d82ddf5aaa187c0c4cd5381a7b.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-e8c2df4164b62d12e92eb88536eb14ae.js", "/adhan-home-app/staging/_expo/static/js/web/salah-c55aca889e14e426e7e88a0e49cf1509.js", "/adhan-home-app/staging/_expo/static/js/web/saved-f1d7de11a070e49c231384c0e2aa670e.js", "/adhan-home-app/staging/_expo/static/js/web/search-6ae06c0ad17d922f3e0b57f72ef9cc09.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-9f0b2df62aab5853635b39eec32dcf81.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-cb2d3a173ec99da2367e25667df76dbd.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-faf9fbbd0d1d02cce6c387a185ac147f.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-5d86767d303609da6b79696478de32c5.js", "/adhan-home-app/staging/_expo/static/js/web/settings-df875cf12eab2ba0d7080517cf165655.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-1f2b11b77a04bd6b91f4e4b0def6533f.js", "/adhan-home-app/staging/_expo/static/js/web/signs-07db4b58abb4e509c6449581718905b6.js", "/adhan-home-app/staging/_expo/static/js/web/sira-75a044679a336db44e2a9e2171c1a643.js", "/adhan-home-app/staging/_expo/static/js/web/sources-c373eee22c30b3540f1248d3fe18721e.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-cec1e71e689fd625aaf10233e3f9362d.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-d4216bbb222f3989e991e32fb4e9bf61.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-4d83178ea5cb733401da97fd4f743bc0.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-2df13f03230b67677341558db3d05096.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-46eaa41e897896de5507839c84c709f1.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-5f3ea6fb01c3dc5df8931c3e6e8d708c.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-933ab5be79d1e5ad027c423e317b1c3a.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-53ab0c3930eb0249683b740987a3cdcf.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-f15da4616de2ab97b5a37ef106a7b52d.js", "/adhan-home-app/staging/_expo/static/js/web/ten-2c6b1990673fa06aef4ef88d9fd9bdf8.js", "/adhan-home-app/staging/_expo/static/js/web/terms-086f4a775610a2db15bbd02f330ec9a5.js", "/adhan-home-app/staging/_expo/static/js/web/today-1ae8f302d3f9976b42f7ca113e179aed.js", "/adhan-home-app/staging/_expo/static/js/web/tour-a7e56086182b02907e50b6df68839b64.js", "/adhan-home-app/staging/_expo/static/js/web/travel-04b4edb98c66d915aba62db0e9817c99.js", "/adhan-home-app/staging/_expo/static/js/web/trip-f97b7f5100d043d65892eb610adb43aa.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-4ebc33efea7be5657da7be03dc07abc2.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-dbfc2538f7e2bf3c8f57e47ae4824cc0.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-5144f70431e6ccb968094f729b839bb0.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-bafb4483287e1accec4ec9e15f5e7910.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-e1e968fa15c6e9c19f3e477a1b5b1b87.js", "/adhan-home-app/staging/_expo/static/js/web/visa-92eebab00b2434071110b77b630572e1.js", "/adhan-home-app/staging/_expo/static/js/web/voice-baccc8c60058498cd7cb810a8cb5807f.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-df371b95102ca712b3173f42a1429fe6.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-061026d5e4085b96dd13e026ea314e4d.js", "/adhan-home-app/staging/_expo/static/js/web/women-07d1c7e5f9cc4d3274d7c2c414a1fc82.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-85b08c12230118ec49779ffba66985e6.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-9c77407fbb24c0c17cedab59f75ed447.js"];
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
