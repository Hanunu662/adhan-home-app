// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v166-rc2';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-03d6167c5bc4c76eedf655ef89a0ef2f.js", "/adhan-home-app/staging/_expo/static/js/web/LeafletMap-505277085de947926d85a28f048edf2a.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-0db5d7c6c71f85663714ea646e204813.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-4b6ec7fa52f66be8f0737483d8882860.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-b67eb7ce10b40bf829438b32b465588c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-082231acb52f2a832d6a5260fedb129c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-0f4c7dfcb3264605f51b2e15443385c7.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-48d46dde4a85f12ee60c6e01858141ec.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-56ac7679e603cd117238e8144aa756fc.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-729015aab790e756c40de2ad6ded8865.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-7a46b6fde4ac099f46e06cdef93e9894.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-cbd6306c61f8d7780d8a56ac2b8e91b4.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-f27aec732ab8c3295ee77f4c2c194de0.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-fd28e0457d9503db6ea97f7ef4bd3020.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-6322119c0281771e4e93f78b986145fd.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-0c0ce518e150dc26d7a607dc616685ef.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-512290f336b33ed8b11cba917b923919.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-dce9878d8c8c79f7d4bdb7aff10d210f.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-599e71183450316306e9e1a9a79e5fb5.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-424f8733e8ace7fe23824ed84d51b4d7.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-8ed38860e7de4851d071d9ad8a47d64d.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-b2e141d9a486b654f5adcf21ff39083d.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-259430889addd0e820049b9f07d58728.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-c5e40ec1a726e5c2b7aa95b469791050.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-c7ad8cbaea612c7e8fecdae160a882e4.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-f83da2848a79ac4641e21f0ee57e81df.js", "/adhan-home-app/staging/_expo/static/js/web/__common-692c8444b74bdaeeeac13d520eac6b87.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-209d20e230d82451af646380bb819020.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-9191cd47e31c8f0a9c776ab1d1270e64.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-902cce86bf8819a8b3d9eeef653f5056.js", "/adhan-home-app/staging/_expo/static/js/web/account-5cf225dfd536a30b9ca790aef5050c54.js", "/adhan-home-app/staging/_expo/static/js/web/adab-0f52ba1a2805b8afa1e9c6f3e8e0bc94.js", "/adhan-home-app/staging/_expo/static/js/web/admin-8e4977047d7fe68ab9133bfdbf62a815.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-f81b6bda51cc19da97e434c41240cfb6.js", "/adhan-home-app/staging/_expo/static/js/web/ask-86f010affd73c6db2f076653c39a7ed3.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-d89ae9d0938600c7718fca4eb872fc40.js", "/adhan-home-app/staging/_expo/static/js/web/book-02bc987ed571bfbc57e10556c5a95239.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-36dff64e5c84d1e7807bd7e4ba73656d.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-25cdd742f9ce057ed35d86eb33a42b73.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-6bf4f301d9bf361bfaa073a28f3f10cb.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-64c9ab740896b183ac5fc51988a43915.js", "/adhan-home-app/staging/_expo/static/js/web/check-81caf11ba29bae5ff35333d29f8f3ac1.js", "/adhan-home-app/staging/_expo/static/js/web/claim-8dc7196a63079b0140c2350875d8e3d9.js", "/adhan-home-app/staging/_expo/static/js/web/collections-ba6719a94561e8f2244ea15a7ed92883.js", "/adhan-home-app/staging/_expo/static/js/web/companions-b8eea4c76c5d590b8d938ca18112691f.js", "/adhan-home-app/staging/_expo/static/js/web/costs-4a6e9b9314c9b70703d4eeceb176e26a.js", "/adhan-home-app/staging/_expo/static/js/web/dates-e4e83fd57c83bafebf458d08fe689642.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-0cd4cf26bef4e3bba14794fabdda459c.js", "/adhan-home-app/staging/_expo/static/js/web/discover-a55211d2a8e838298ec001273648f021.js", "/adhan-home-app/staging/_expo/static/js/web/duas-3302394c5457c14668e7c94a0359571c.js", "/adhan-home-app/staging/_expo/static/js/web/edit-8c0656aee2420c4e0f74a66e88022b3e.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-c88f2a02eaa940fb0ceb3fd74b4915dc.js", "/adhan-home-app/staging/_expo/static/js/web/entry-932eae85fcf1555bc801af65c976bef7.js", "/adhan-home-app/staging/_expo/static/js/web/events-ce6c753d7baac7303f82485a9d1a47d3.js", "/adhan-home-app/staging/_expo/static/js/web/explore-f00c0a6da0cf658a124ccae4b2d90fc3.js", "/adhan-home-app/staging/_expo/static/js/web/features-a043a65d75de86ce9246bb1d59de9ce8.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-7cf6a2737d5b7df42513a839f1baacac.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-3acc25118d41ac0c18cafaadc53bba93.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-9e94e62c4d0f63c625a0bb5d8f01b398.js", "/adhan-home-app/staging/_expo/static/js/web/french-f40b6648c61d52182b37de43805b0065.js", "/adhan-home-app/staging/_expo/static/js/web/german-ad32e555d964210b8dfb352a5f7d4983.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-9aad27598fbe2a5b4461a2a4eaf09348.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-7a542e71ec9bcbb760a1f518134d7e80.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-3a99e28da83be2cb15dce7ac2399ae1c.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-11900b7b7997e4185039f89c2f8b9797.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-db89d05706bfe874d2f4617336c7c1ed.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-2592257c79c63d1245610bc4631b6813.js", "/adhan-home-app/staging/_expo/static/js/web/heart-c17019f929b68e923edfec01ea23f8e1.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-d2f235ebe04bcf339ab81047653d952f.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-e1c8150509d1d25714bc2feee7d84e61.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-0c41e52236d5c4c959cd7abdbad48ce2.js", "/adhan-home-app/staging/_expo/static/js/web/history-50ed497cf2b14ff9a3fe52c24aaab568.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-ddb0df617bfdc416134eac3d8fcf16dc.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-36a9b188a78afc70fe439c3a687c9522.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-cd790f423cd7ce83090cc2d3c68dc4fe.js", "/adhan-home-app/staging/_expo/static/js/web/index-0af5790b804b987eb160139843ae0963.js", "/adhan-home-app/staging/_expo/static/js/web/index-1bd97716762d974d397c09c5e3059993.js", "/adhan-home-app/staging/_expo/static/js/web/index-1cdfecb83a30219af45868d719b77bef.js", "/adhan-home-app/staging/_expo/static/js/web/index-1f34a5d623f995c5d6ecb0f1b036ad42.js", "/adhan-home-app/staging/_expo/static/js/web/index-2a2766077f8d881448a81a8505e8003c.js", "/adhan-home-app/staging/_expo/static/js/web/index-2dbf34fa69f2c448c279e3c7757a9e7e.js", "/adhan-home-app/staging/_expo/static/js/web/index-40f7b015f9deb8beb4c902ac0e3be8c8.js", "/adhan-home-app/staging/_expo/static/js/web/index-421ae5d4a754d096e527215f00505d03.js", "/adhan-home-app/staging/_expo/static/js/web/index-71e5a291bf80855ac1a2b10dcfb23c50.js", "/adhan-home-app/staging/_expo/static/js/web/index-77ddaa3f2f479f35fe410f033e54e95d.js", "/adhan-home-app/staging/_expo/static/js/web/index-7f589a10eb3e0b390189a637a6bdb906.js", "/adhan-home-app/staging/_expo/static/js/web/index-8771ab52399b0b9baa90e093af9e0b64.js", "/adhan-home-app/staging/_expo/static/js/web/index-911197eea4cef0157494530b787b540f.js", "/adhan-home-app/staging/_expo/static/js/web/index-98d453e8d6d76264fd8c96d822ffa4aa.js", "/adhan-home-app/staging/_expo/static/js/web/index-9e775f28f9ee94e8f27628a450f0285d.js", "/adhan-home-app/staging/_expo/static/js/web/index-ad0c465ca95b86dd949ec6757d6a6e7c.js", "/adhan-home-app/staging/_expo/static/js/web/index-cb9190064e9d07f70836f1f391ac3e1c.js", "/adhan-home-app/staging/_expo/static/js/web/index-d8101e80b48f0804477e8729ccaf8075.js", "/adhan-home-app/staging/_expo/static/js/web/index-dad801436173fcf577c9790ab7054ba1.js", "/adhan-home-app/staging/_expo/static/js/web/index-f844b2871447c731697bb1c99ebcd585.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-6ae84dcf17d7f3259f66e5ef3d80295b.js", "/adhan-home-app/staging/_expo/static/js/web/install-88f926fc0e781938b81a4ea2308742be.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-b1466a4d73928fed7fea17d46d60262f.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-e64a531d233fa8716e6f38fd96cd92f9.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-940ac6450c04504145e2336ec6fcd4c3.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-a0cb5b6605696ddc323101661a4849bb.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-76e0dfff413603518f7b414d4a08ce37.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-d94ed79a660acdb02494c3afb2f3e4d5.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-40501eb319efd8b3c0acfccfa11278de.js", "/adhan-home-app/staging/_expo/static/js/web/kids-1b815a86d270dbe75c582c11201c9939.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-6a426052a26a19d713250a196015aa91.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-7ab54fa5ab3bddd44b613b1d22667482.js", "/adhan-home-app/staging/_expo/static/js/web/learn-473db9c68d9000490db665a92ff445d2.js", "/adhan-home-app/staging/_expo/static/js/web/library-42b4d6a584e780558bf0ebaf5ad5655b.js", "/adhan-home-app/staging/_expo/static/js/web/live-40f62db9bada1a3ff5120a7f1830beea.js", "/adhan-home-app/staging/_expo/static/js/web/location-60846132444351afa29e51bee523e855.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-724b47228ccda8f0521e571e34eda18c.js", "/adhan-home-app/staging/_expo/static/js/web/me-d89d6cbede5e6b17159a5edc4929aa09.js", "/adhan-home-app/staging/_expo/static/js/web/method-03fe003ff4c9133ac77a8a062e5aeebc.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-39bfdc7dfd77be9c58035f91b60cc8ad.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-454a5e406cac8bd512c6e6e277996759.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-56a9ee029dad310716929b586b0c2a99.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-4f243cad88a6128575d025702364229c.js", "/adhan-home-app/staging/_expo/static/js/web/names-eaea850203d1b02c23f0d05d453137ae.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-7edd76691e9b1788daa63c04c22285b9.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-c223f524c5e067855ed2c99ac00e6b2e.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-0d52e9d44ca732f488e81062dc8560c0.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-e813fa9b9604ca7373a0d880ceec1ed1.js", "/adhan-home-app/staging/_expo/static/js/web/packing-204fb7407ee1ca7366dd098f73596917.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-4f67969077515c6e93d5398420684394.js", "/adhan-home-app/staging/_expo/static/js/web/persian-751c1911ec3a7dfe7e4c1a496dd89b44.js", "/adhan-home-app/staging/_expo/static/js/web/placement-88ce1d2fb9d83a62bfec8d821468ca93.js", "/adhan-home-app/staging/_expo/static/js/web/placement-e0d80e12648d9c134b36c2b74ad4a160.js", "/adhan-home-app/staging/_expo/static/js/web/places-30dd0144a857aa56f342d9feaf3c8dec.js", "/adhan-home-app/staging/_expo/static/js/web/plan-491f138428868837da1166fb9d3be5f8.js", "/adhan-home-app/staging/_expo/static/js/web/plan-85b161beab14c2cf2658a9c8319a6f51.js", "/adhan-home-app/staging/_expo/static/js/web/plans-9020272ab0ffc5cc3e09f14aea1452b3.js", "/adhan-home-app/staging/_expo/static/js/web/player-645c18fdd5f3fe5d7c76ee5b4c8236f0.js", "/adhan-home-app/staging/_expo/static/js/web/practice-f55c82d66abcbb1ebbee675731f20b99.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-62f1c3b88f0f0da86a769503f75f0fa2.js", "/adhan-home-app/staging/_expo/static/js/web/premium-9e4931e0da6c846d55848fc53ad1bd09.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-cf01ff0bb4695858af3137005a9db349.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-1a0f42b03484357c3039b2906c3eaac2.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-1b44ad7557f365ca8e8e33a9d47b5a2a.js", "/adhan-home-app/staging/_expo/static/js/web/protection-f309633c6867dc492fbe0cc4b103e289.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-d2712b96bb06627b01f4559c228a5c63.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-82a41e15c7b4d5e0141483e57e077636.js", "/adhan-home-app/staging/_expo/static/js/web/questions-2d7250ad984210f08f4c43651fba1e23.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-b2813d16ec74160422679446791f4395.js", "/adhan-home-app/staging/_expo/static/js/web/quran-6708417770aee7a4b5d44e1433b29177.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-f9abad0da295731a62f1df4883ae8964.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-9345dac886cb5f0195e3dd7483107a18.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-795a42aed67d8742df1c3c7614fc3b24.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-34eee057e943a487bb914a2f39766645.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-568d32f18901ab3b8d533cdbd3ef3f7a.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-55b0a1f907e99c99fcdbe1d05aaff658.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-0002b60cea38f892f9328a1d37185c35.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-3d2440f9ef45bb28486ab3d77cbac0f8.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-844695fe4c4f1d2aedf0796072046cc7.js", "/adhan-home-app/staging/_expo/static/js/web/record-3f14bde18252201cba820b90461a332c.js", "/adhan-home-app/staging/_expo/static/js/web/relief-99c594696fcb1d22168800e9e3c8101f.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-cc19ba568a1b5f2f2dd3f19136d57f6f.js", "/adhan-home-app/staging/_expo/static/js/web/salah-d3e6984e65d8705bb97e807bdd97b217.js", "/adhan-home-app/staging/_expo/static/js/web/saved-9df8bbeabeb87c4b257e58338bcb6636.js", "/adhan-home-app/staging/_expo/static/js/web/search-a7aa2fb2ca64af45f253744fae4bf8d1.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-eaa9ff1ca49ad5b3351461a868ed4d3a.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-0bd82496a0f2cf0060a5db7137f14a2f.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-6ec42837a9a16aaedd4a9d76a10064d3.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-c89515c0ca2846a79c5c861d419ea22c.js", "/adhan-home-app/staging/_expo/static/js/web/settings-6285db86edae5cc61ce620c24605c1ff.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-430019eb66915edd70a4e5fd0d66ff4d.js", "/adhan-home-app/staging/_expo/static/js/web/signs-817eb0b89b30462ed1e58d8228e7a58b.js", "/adhan-home-app/staging/_expo/static/js/web/sira-f7b38c94720fe04c1b665e42db180e05.js", "/adhan-home-app/staging/_expo/static/js/web/sources-5538883bc69b093161d520f5e2b7a487.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-1632858821e3ae65ec5df480f7827ab5.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-33509674ced7934fc063143cdf8a98f3.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-032fb64eb6bd359a73fed5bb772f8cec.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-ffbbc46ede74e491d08899c125ca2fa2.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-02f74a747f51fc4fbfa6177891c7ecad.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-b1a4a30a3f27f95bffb18991a9344341.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-26fe455c9b323068a516aa8b8ab1f86e.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-0f12bde2c381b203a96d6910811011d6.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-7b29527ddadc3f1cfa966b0b19912dfa.js", "/adhan-home-app/staging/_expo/static/js/web/ten-455d817c63adf5b9e47bfef4cf0850c0.js", "/adhan-home-app/staging/_expo/static/js/web/terms-e42a361763c503d83bdd9b31f789dd17.js", "/adhan-home-app/staging/_expo/static/js/web/today-9f8cc822d37d85c80616a27b9b934ed7.js", "/adhan-home-app/staging/_expo/static/js/web/tour-70498012ad37f8424f7b01b2fb29adeb.js", "/adhan-home-app/staging/_expo/static/js/web/travel-cb956ad1fae9b64c707e18f95c118f9d.js", "/adhan-home-app/staging/_expo/static/js/web/trip-8a13a80a4d7539cbe78ef372775a9dc7.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-8b2e22b288e44e07642249839c67e27d.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-0adef9c788ca3add1c2b4a40c3eb40bc.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-d5b82e56bf947b1aed8863b2cd0d39f4.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-0046ae90992a996459f549e17762cdde.js", "/adhan-home-app/staging/_expo/static/js/web/visa-e0929e8557e5128d344d16411c393103.js", "/adhan-home-app/staging/_expo/static/js/web/voice-f9664944236cb0f5f2810735de85d29f.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-86d88b3c8e1280802ddde3287346aa57.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-3566fbe9e8edb138d2457b062534122d.js", "/adhan-home-app/staging/_expo/static/js/web/women-9038e5b5c88b30f61a9bb2cc56e3d60a.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-81d9cb638c66c482dce8cfe3bbd8a42f.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-e452ba5cf2bf0324e56a832598fab902.js"];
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
