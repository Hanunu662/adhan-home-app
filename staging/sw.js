// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v177-v178-rc1';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-fc42ed266f6bcae3aa721ac76ac19a63.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-7336382a05d47794e10a8777652e91d0.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-06efb7aa40cfcebcd59148e75b8e9f66.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-07f0e467717f3e2355970b8750fbf4a9.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-f909ef24063749a2c390a568bb3f1866.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-1501553fce752a9e2a39f71fb1526a8b.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-1e2761f7b526ddac4114b6f99078deef.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2579c0500806b45dbadbb564c7079b00.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2b0a431fc9a47b73c7192471104de158.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-3b691695d90b5cc3cad470a91c4ce3e4.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-492bca66ef097b2d9973205201840bd8.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-5a57793a412e01e8304fce4f1fdea396.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-78a8edf19ab2650759411e0ca65cfea4.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-990219cd458477a066da555f141d6d9d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a3fe7dae4ca5574fb58107efd6c96be9.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a7daf32ec329fa587f7aa5cb108e3e9e.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-215d98a47faa37abc021b163b2a786ac.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-70ad26e2cfec6a043a26128aeed85cf9.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-c9811bc79350e6931393e7433c26b455.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-efb2a2b485b42490be2d5607d37f509d.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-014600ea0be206c2b929b071e32f26a3.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-e8fc76b408e7ce1257253e88bc9c7391.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-fed74d90507df7f0dee6fbe668a51827.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-547ad999314ecd7bcd62bdafe8a6d60b.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-146323a2137d4eee6eb69b09c02e1c00.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-5293a0d374c5cd88783f9a9b6e4af28e.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-7e3e08ed41414e9944a36015c92a9dbd.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-9bcc9128e454690b0afb3649be4b152f.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-d2b9f1078ef9715731db8a71083ace95.js", "/adhan-home-app/staging/_expo/static/js/web/__common-6ac0b946f00899e068c635a3620c650b.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-85a8e24991228d636318cc097a6666d5.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-8cbbadb66ab07116d2fa027e1efed604.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-b6a3ad3824e19ca51caf6ad90bb0ab65.js", "/adhan-home-app/staging/_expo/static/js/web/account-4e8157fa37cc2de787e4a9a5d13222b1.js", "/adhan-home-app/staging/_expo/static/js/web/adab-517b5a911ec6dacf562430302469b5b2.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-4d45f96c24d1cef0b03075967968e352.js", "/adhan-home-app/staging/_expo/static/js/web/admin-d0d31c223040df71559b4f8abc23cf16.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-7cf568a731222d86dc23a8451a913a23.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-a3d42ca3ed2231760f84e234e1ca2f88.js", "/adhan-home-app/staging/_expo/static/js/web/ask-c45a47b752cdb90d7a27366d1f7b85d5.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-fdb8edafe1e1904de07f8e9a66f07ef9.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-b85d4a6d1e1f297f24a971d09a0e3641.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-36c59717a3c44648f9854a3cacb9fd05.js", "/adhan-home-app/staging/_expo/static/js/web/book-40ba018434e9c5d2dd492c8f307638be.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-c25980feb500a2e5871c2ddc4b378974.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-d22dc65615751d71de60edf502b4b93f.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-93f26fd69017b42294bac2d6f9b6d672.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-934798e06eca64a4e8585e077e6880c3.js", "/adhan-home-app/staging/_expo/static/js/web/chat-a3d8dc690bc0ef89ff2f64612ef3b0cf.js", "/adhan-home-app/staging/_expo/static/js/web/check-e2823e106707984540ff07bfccf82493.js", "/adhan-home-app/staging/_expo/static/js/web/claim-70fffdcd0b60fb5063cdd8b00c0bc65f.js", "/adhan-home-app/staging/_expo/static/js/web/collections-986571e8a81ad633e5579f9897056661.js", "/adhan-home-app/staging/_expo/static/js/web/companions-29bf336f5c94965afa89e38273ae0482.js", "/adhan-home-app/staging/_expo/static/js/web/consent-fa45cd30031ee54146e36714838abedf.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-07c9b9c19b20e374a023b7429e6b629c.js", "/adhan-home-app/staging/_expo/static/js/web/costs-229759bb03f1a85a4f8eab14fe579383.js", "/adhan-home-app/staging/_expo/static/js/web/counter-cafa4715cedc5dc82e12fd0d39e11934.js", "/adhan-home-app/staging/_expo/static/js/web/dates-686188acd235f882ecaa04ffb1798fa5.js", "/adhan-home-app/staging/_expo/static/js/web/detective-487573bbbe498fbf99f463b0545ac189.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-c06e48a48350224648d5b4b2687732d2.js", "/adhan-home-app/staging/_expo/static/js/web/discover-e2f028466bd87092e6135066aef5a40f.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-804cc647d77f74790ab3d10765cbf0d5.js", "/adhan-home-app/staging/_expo/static/js/web/duas-5575354d50d7cff791962384b646b015.js", "/adhan-home-app/staging/_expo/static/js/web/edit-56d2321c90c2357128fb6bd5d0395acd.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-86633674c86c5f622f072232cfba1517.js", "/adhan-home-app/staging/_expo/static/js/web/entry-b33ee5cb55286aa0583275eac3df9120.js", "/adhan-home-app/staging/_expo/static/js/web/events-acf73e29d27a3e79a7fd313ed0146dbb.js", "/adhan-home-app/staging/_expo/static/js/web/explore-417be8eeb8df28f59d139520a004e52a.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-02adcdfea3568b70ca056cdea46b296e.js", "/adhan-home-app/staging/_expo/static/js/web/features-52a3aa76f7d3952837b7154b2c46b3b4.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-fa1c5910e1699b416be4163af661b0c6.js", "/adhan-home-app/staging/_expo/static/js/web/flights-7e94ea9b1c28e6c5f104f97a5671fa8f.js", "/adhan-home-app/staging/_expo/static/js/web/focus-5d3e11d63838174d48642ded01648351.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-8748bf5dbf54a109eb8e96462dda7ef9.js", "/adhan-home-app/staging/_expo/static/js/web/food-9c39bcff4ac10903f643b678a1c4f162.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-9e2c8d0a7d456193792308a467294fd6.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-e0d376736ac2148a6a4e8a8422341ef8.js", "/adhan-home-app/staging/_expo/static/js/web/french-b8bebf03ac0700ce0cd717fd1d004010.js", "/adhan-home-app/staging/_expo/static/js/web/garden-aa8562914754d69fbbc9a16d9b49d5d0.js", "/adhan-home-app/staging/_expo/static/js/web/german-7b01916016c05ec76d8442e0162591a5.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-45d13d211c2b3821ad25fced724a1d74.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-eda898d1ad77fc2739507c452b7c35fa.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-e599176ceb461829d5f0c3162ff9eb48.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-f4bdb6583d5f5ca1dd8b5e82bbbb8872.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-fdd7f094ec74eda05aeac0987eb34a71.js", "/adhan-home-app/staging/_expo/static/js/web/halal-2e120726ffe3ebebbb98d0894a109cc7.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-7d11710734d9e3d82b2c1f6c0f58254f.js", "/adhan-home-app/staging/_expo/static/js/web/heart-04effc27ed0daf7e213230a22dc01e4a.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-9ebd70884e7d7a9752bebb1a9170d210.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-51f5a207ea9582058e1d066a04936af8.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-bb02b0ed7f4fd6eb54da24b4b81b747e.js", "/adhan-home-app/staging/_expo/static/js/web/history-4a6557679bf23ff99078dfa4eb014614.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-2f931d5c3a28deecc0af7379c28532f0.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-6875bb88ec4bc772225098f6f3bf0b6f.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-2c2428026518eaed65cb1e299c3e6981.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-9ad44eff8d3dd8a31b38e8340fe5ba51.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-91017325aeefd5eae9b42b837391c8a3.js", "/adhan-home-app/staging/_expo/static/js/web/index-01f52789ea4c9786069b4409314b3d40.js", "/adhan-home-app/staging/_expo/static/js/web/index-0c68324bbee557a3eff92c67aefe8205.js", "/adhan-home-app/staging/_expo/static/js/web/index-1b4b82af64c4d7d31af341ef91bfd17f.js", "/adhan-home-app/staging/_expo/static/js/web/index-25eaa52988e4223d876a0f6fe755196a.js", "/adhan-home-app/staging/_expo/static/js/web/index-2689e9a9feb5fd2acf9b0a5a136372cf.js", "/adhan-home-app/staging/_expo/static/js/web/index-305cccff76049722af26c52adbe0b7da.js", "/adhan-home-app/staging/_expo/static/js/web/index-33673a39a96adc1f56fb55dc27fe969d.js", "/adhan-home-app/staging/_expo/static/js/web/index-45ceb0b9f9a316ea73bc24b5d9afc6e3.js", "/adhan-home-app/staging/_expo/static/js/web/index-75162d9ab0794d795be9b3a96ea1b2b3.js", "/adhan-home-app/staging/_expo/static/js/web/index-764ea59961275bf1de7ba641aaaa8702.js", "/adhan-home-app/staging/_expo/static/js/web/index-7b059e57cc3d937a05ee74ad2bde2ffd.js", "/adhan-home-app/staging/_expo/static/js/web/index-7dd44bcddf711248871c33962b4796e4.js", "/adhan-home-app/staging/_expo/static/js/web/index-7f79efbbfc80a93968c8747b625971d9.js", "/adhan-home-app/staging/_expo/static/js/web/index-869e508a6952d982b5e13183975f09fe.js", "/adhan-home-app/staging/_expo/static/js/web/index-98a76e51eeca8ec4a0a6f86449268011.js", "/adhan-home-app/staging/_expo/static/js/web/index-a9244b6f4d2c9b34010730736c7bd628.js", "/adhan-home-app/staging/_expo/static/js/web/index-b06a95549c296bada446f8e97a5ff4f8.js", "/adhan-home-app/staging/_expo/static/js/web/index-b7853aa14c9d2b4ba9e6a4784a8ec3e2.js", "/adhan-home-app/staging/_expo/static/js/web/index-b9452bb9cbd87e00c4e92a641e653a1e.js", "/adhan-home-app/staging/_expo/static/js/web/index-c80a8dbec272adeece57f0101ec7c0aa.js", "/adhan-home-app/staging/_expo/static/js/web/index-cb16a2b810e225fa732f606f7c924149.js", "/adhan-home-app/staging/_expo/static/js/web/index-e636424456f6c36862d2b9875f1a8efd.js", "/adhan-home-app/staging/_expo/static/js/web/index-f65a312448e16c20dc0c99008e990887.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-d605b5f3606964382ea48e565667e3d7.js", "/adhan-home-app/staging/_expo/static/js/web/ink-013e2dbae8c9ef77f51fbd79281336f5.js", "/adhan-home-app/staging/_expo/static/js/web/install-7a72290dc62a3f65370b20b134f4eb4f.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-19d66050da790e93363f68ec8237a14b.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-9c4465d84a02dea66d14ce7664a7f159.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-ea8421eb6323bc9f239bd35978e09df3.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-9670b17755c2f01a8a176d170eb34017.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-aaca404a1c9637c6ed66778a366c5129.js", "/adhan-home-app/staging/_expo/static/js/web/journey-6fa57be5d25ff716533c2aa305e915cb.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-f86a52f1a88b62c554f8a5c39f97ff8d.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-a1a37a3750d4695b2e0fa87c0184b4b9.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-ee28f6c6accf08a3016f55bd978d21b8.js", "/adhan-home-app/staging/_expo/static/js/web/kids-58e7b6b726b3a2ff4669c1252d96d460.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-aeee61078f30b09063629e733c2d1df0.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-2fee8d500835dd8c923a947ed737c49e.js", "/adhan-home-app/staging/_expo/static/js/web/korean-e373fd319507f35a5ce7f3f98a4b8850.js", "/adhan-home-app/staging/_expo/static/js/web/learn-ce09d3a2859be62c79a7600517bb8d0c.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-8fe6e8f5fa8514c3c322faac0109d7a2.js", "/adhan-home-app/staging/_expo/static/js/web/library-78b8e899833b363cc78ddb60ee0dda40.js", "/adhan-home-app/staging/_expo/static/js/web/live-3fa9f9e560ea75c061aa61d8301ace95.js", "/adhan-home-app/staging/_expo/static/js/web/location-7a39f7d053393ed8956d37bd5c12b530.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-4898184129ea98a45413ddab6d7e1285.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-93b866f5520bc12602a917666463f74a.js", "/adhan-home-app/staging/_expo/static/js/web/me-46f1c181579d55924110606e45cd62d5.js", "/adhan-home-app/staging/_expo/static/js/web/method-6693d09d36e405ee17ac007da655b644.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-4dc0efd22826ee8ad46ea81a8bc47a0c.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-289232fd652274c1e730fb7427c6f8b3.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-eadcab42f272f8bdeade31ddd274cd9e.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-c78595235a4a42fa02bb406a565a277b.js", "/adhan-home-app/staging/_expo/static/js/web/names-3b8f14fc97b07fe5368c67b8d897192e.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-c6b83a11dc10f33fc8b2dc5d00c2b3f3.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-368d12601a0e525f5e49a171eb589e51.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-3082219e5dc1d3253f3a4e4df4afe94c.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-ff6d032d77c130192108e1ffb61ada3d.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-eef1fcab162a356dc9aa47c2064e02ef.js", "/adhan-home-app/staging/_expo/static/js/web/packing-1cb89f1d10b8145e7568393aa6a25bf3.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-0be62adea3f52917636e9beb01b27e43.js", "/adhan-home-app/staging/_expo/static/js/web/persian-eea774f80be9696d1380cbfa4e513574.js", "/adhan-home-app/staging/_expo/static/js/web/placement-b5631bbf39fff18a4ef1cac63b992d35.js", "/adhan-home-app/staging/_expo/static/js/web/placement-d95b877ae4cb8c562d517057d8121333.js", "/adhan-home-app/staging/_expo/static/js/web/places-8905b576b32a979b1d9fb0ba48642214.js", "/adhan-home-app/staging/_expo/static/js/web/plan-a39977b961f55955e132a51c6f992bb9.js", "/adhan-home-app/staging/_expo/static/js/web/plan-db56b1dedf536c118a70ca0852c653c8.js", "/adhan-home-app/staging/_expo/static/js/web/plans-aad4e9a9ed6bf0745d7c29759d24748b.js", "/adhan-home-app/staging/_expo/static/js/web/player-1b8b1db1a3b3001669c52b0b679e4e66.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-f8e325cd770f81ce245969b8bee312da.js", "/adhan-home-app/staging/_expo/static/js/web/practice-b0e1a636f338aabcbb13fd64993ed186.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-0236af8c52fb0d719304312ba9be3a07.js", "/adhan-home-app/staging/_expo/static/js/web/premium-6b91b0a3375da503ecb72ef8a827f604.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-9760bc27c8686d3e2cf1b6a9056ede22.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-51f94998319b790d6fa4dd8d241246c4.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-fc5954f1ed44b2bcd953501c25f108b7.js", "/adhan-home-app/staging/_expo/static/js/web/protection-13f6ee88e73851407f822bc11cf77c40.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-888cf17f2f3c2927eac16a697760962e.js", "/adhan-home-app/staging/_expo/static/js/web/qada-9829af41737e6c13bb395d796835d54d.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-5d59e7bf9501e19cca49cb7c5d4c66ba.js", "/adhan-home-app/staging/_expo/static/js/web/questions-5b6f2c743d9e461e0f47100ba086f806.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-b6780f3036f1e546449a723cd0b5e0f7.js", "/adhan-home-app/staging/_expo/static/js/web/quran-8784cd6cc554d9f74521183403bbc47c.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-8f80a922a8d1e93e13f327b229f54699.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-6872dff2e59561ae606683180bf6f673.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-88865d14a9bed91cebcc97f1cf89374e.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-bdf0d3bda68e3912fba238a0fe355b52.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-47a0dd958453eb8a88aa15e90aca36b3.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-8b810518c2cc36368825110933def586.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-06dc4a41e17ab186eb98267a1a21f0b3.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-46064451d8112fb7d6396b96cd19109a.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-aa1d6b3c5184aa19281f6df7f49b07a5.js", "/adhan-home-app/staging/_expo/static/js/web/record-38b021ef3e4b72b4c4663fe4efd70eee.js", "/adhan-home-app/staging/_expo/static/js/web/relief-88278b101bfd81959ff9ddb2f44a7346.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-dd709fe8bfff13fedb0c4b294bfd476e.js", "/adhan-home-app/staging/_expo/static/js/web/review-17c9dd92289aa02bfee05a8e1a194f27.js", "/adhan-home-app/staging/_expo/static/js/web/salah-0210b17708fc6e0822f7a657235dddb9.js", "/adhan-home-app/staging/_expo/static/js/web/saved-9025c901a9dffb2c005d47999fc6975f.js", "/adhan-home-app/staging/_expo/static/js/web/search-f9bdc7f41c45379d351b76fd44342723.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-382fbc4e940b0d0814faad545d93eedc.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-e1bb27b94c26f8f953eb2269bbb017ec.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-9dedca822d76a5042ce3f5b65533d050.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-c802af3cca601bd228e2146dc1465f9a.js", "/adhan-home-app/staging/_expo/static/js/web/settings-aeb47750646b662622d9738e3c683d7d.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-337af2b3118dec44e874708e3d3a9fba.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-3299c33cb1176b4bc08c8536a1a1efe6.js", "/adhan-home-app/staging/_expo/static/js/web/signs-257bcd4d22ddcd78fa6d02c0f6df2b19.js", "/adhan-home-app/staging/_expo/static/js/web/sira-1b46c6748e01aadf7f16b98449c0164c.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-b6dc3385a24fbd500f0203aa1242047d.js", "/adhan-home-app/staging/_expo/static/js/web/sources-f658430af9d9fa7561a14d6bffa0a520.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-2482ab918d1615b10c59778ea2c16e5c.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-642e3f94f6b6ac2df630b30c44bc9d40.js", "/adhan-home-app/staging/_expo/static/js/web/spell-74d9f4a826f855eed0b4a97d8b12463d.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-7ea0b8a1db4cfc2dfc214e16f22b2df9.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-df1fffacdcc8258be0e408a35220ce15.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-2a28cfbd5b9953d165a2e64d67814098.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-72567c3ce22d0c039f79860a3ba4a742.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-29ecdb922e2afaf5a0346eefb275695d.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-27a0a1a2a33cea89655a222fbfb2c238.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-c31d72ee7ca79295d24f07bbeacf7620.js", "/adhan-home-app/staging/_expo/static/js/web/ten-4dc1690a2a51e574be19b89d3de567ea.js", "/adhan-home-app/staging/_expo/static/js/web/terms-0316dcc1846b392bbe96b87e4c56ca2f.js", "/adhan-home-app/staging/_expo/static/js/web/today-ecd6967cd73c77e7db62ff35b407fd06.js", "/adhan-home-app/staging/_expo/static/js/web/tour-898947e312e06c199c536f09ff567d74.js", "/adhan-home-app/staging/_expo/static/js/web/travel-936175c75c209f668632cf7ebda7ef31.js", "/adhan-home-app/staging/_expo/static/js/web/trip-7c1ac30429e230b6fee7f9ff27d10479.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-cc21fb377f09ed1d07995c4aa6612d11.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-95a888620f2c8044ca4aa740377b2e9a.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-772a44975380ebeba4afa4f560b02ebb.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-48f37cbad04b222d4272890a7afe5723.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-0cacee7f8e99cc961b2346d3c36fd064.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-d9bc287ce679c3c26aec6190e09e01b7.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-1c9799d23c4bba56a7c4f4210c448403.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-144fd4b1d95cb6137a8092e2e7358692.js", "/adhan-home-app/staging/_expo/static/js/web/visa-0eb72bb5bac126dbacf85818290ecce7.js", "/adhan-home-app/staging/_expo/static/js/web/voice-b282faaf327cc93d31b0fb6be1ca3d9a.js", "/adhan-home-app/staging/_expo/static/js/web/wake-2e4eaee113e1943f0566a2aa02b9c191.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-c9d8a12a6fc423cedf8b89d2106be4c6.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-5ea8aa94ee6fbfd49edeed47179782a1.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-6510b25df96604baaf366a13a87ec358.js", "/adhan-home-app/staging/_expo/static/js/web/women-e48c1a6e289551bfae49c0e28082baf4.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-284c4c5a70bcdc51920fe3d286c19641.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-c1e1a61cf6e3dc546ec57e55c484b5b4.js"];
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
