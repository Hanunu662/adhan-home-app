// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v165-rc2';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-a3cac16bc84efc13a16a1df24346f60d.js", "/adhan-home-app/staging/_expo/static/js/web/LeafletMap-640ebd387889ffe28d0ef11a757ad09f.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-0bd8c5395c954f3c3172bdcee3bbe787.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-9263f0f3b3e0ebb379ed70221ffbea13.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-ace1993fe5d5f3821f1ce5ef429e9723.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-053ed0ca0260d4293a168330a759cf8e.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-48fba3e89534e5fb5c2d01730a0ac2ae.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-54a5f8f99cfa684968bd796e1dccece7.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-73c85d8362d5c4092e4de6be106e3d2a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-bf1ffc018dafcf719edb7c6dddf61070.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c9aaf59d42d4e1d3c965fafe4e55cbef.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-cfbd3f38a9faa7af0f4b0fea8febba51.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-dcf9e0930a9b30a475b302612811db9f.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-f17cf289b2572923202ca6ebcc2dce6b.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-b2d557d0d81d649e2f3cd0a53a977b77.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-4fa906e814905e071ee006f820efa24e.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-0099076b0a7cb4ea3dc9cbc98e72eb35.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-9911c67ea1a77f30dc649a7bbb55a72e.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-e628a63fe08379cff5f08dd755a6a249.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-11d9eff36126507d2fb9a2f2525ee0a8.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-78799948768f16e3e73127e3efc92464.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-164b138569a0e64d9ff3b488a4561bd2.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-00ffa435dcb6142eaded80f9e0e2f11c.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-34c799c4896c391a5c8a9b0d899d5c55.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-51afe3142d2649ed79b46be2b8cf771f.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-dfac2e5a6aff5c25a2503073828b8fb5.js", "/adhan-home-app/staging/_expo/static/js/web/__common-87ca35c490dbbb7cdcf0fe35aa94132d.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-4fe13ce75aa559f182633e9303fef1b6.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-d605d57c78c58856d36099cfff6d9502.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-0efe87c06a510f13edf6dbfc461331ac.js", "/adhan-home-app/staging/_expo/static/js/web/account-857dc11f67e7930b1538d022289b2c2c.js", "/adhan-home-app/staging/_expo/static/js/web/adab-a94d29c6e312b3c716b5052d722d40f2.js", "/adhan-home-app/staging/_expo/static/js/web/admin-93a31c4c2b2ed45ba68a67911145fe60.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-59386f519aa326e0b1378feecf5f9aaf.js", "/adhan-home-app/staging/_expo/static/js/web/ask-b827ccb2ba80e2c8a3d9fee8e83a0a35.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-fc6e8a2dfb605e9848a54eed2f225cb1.js", "/adhan-home-app/staging/_expo/static/js/web/book-bd4eb5e9b960bcfa9f7d672972b5af75.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-ccc76a3fda14ffb65b86517e250aa34e.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-62e452dcdf59518bd032357575dcd1ac.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-48168331e4e363ff76fa45dafd058031.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-74a8cc700ec85751933ce546bc43a224.js", "/adhan-home-app/staging/_expo/static/js/web/check-8fb4ac6ce00011d7113c2fb22238c86f.js", "/adhan-home-app/staging/_expo/static/js/web/claim-3cbbf008b1cbb18e6a679d22feb4ab2e.js", "/adhan-home-app/staging/_expo/static/js/web/collections-c4c9c1213aaca88e5bb6b80e8e6b9605.js", "/adhan-home-app/staging/_expo/static/js/web/companions-e16303a1bc027f4f86f427930b1c642d.js", "/adhan-home-app/staging/_expo/static/js/web/costs-a9a922afb2c1e9df2e092705f889ed2f.js", "/adhan-home-app/staging/_expo/static/js/web/dates-ca5c884aaf5bfdb9f82af24aad8b4fc9.js", "/adhan-home-app/staging/_expo/static/js/web/discover-2765e8d59be48e6781d3f1ee4a6b58bb.js", "/adhan-home-app/staging/_expo/static/js/web/duas-f717b26f1f44c97b81a0ef9f97913268.js", "/adhan-home-app/staging/_expo/static/js/web/edit-93150329aa03669bab8ab714eea53562.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-e1576f46b2279f5ef1439fb638a1645c.js", "/adhan-home-app/staging/_expo/static/js/web/entry-dd03bf44b5d42f3b2c3a05c6a1f28dbe.js", "/adhan-home-app/staging/_expo/static/js/web/events-cf1c84df5ea3e09b4b6a3d49cd70ef4b.js", "/adhan-home-app/staging/_expo/static/js/web/explore-7b6b062eecef6afab1d011749c88a8a4.js", "/adhan-home-app/staging/_expo/static/js/web/features-a16633aa62b1ff212aecfa4ab5cd145d.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-bf523a8169a070de74b91f8c3a0afb05.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-22593ff7f2182a30404c56140fb80598.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-0a74258b27b7fda542f14a31079de264.js", "/adhan-home-app/staging/_expo/static/js/web/french-ee992efa9134aa247e9e7243dbea9311.js", "/adhan-home-app/staging/_expo/static/js/web/german-ae1366b24067dfed8b57ac97750440de.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-adfe8ed5f6b7d670f52333079415126a.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-895ebaf7cff80e812aa056e1ca0919cc.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-780a7b2e1ea7bca74f03307dad38fa00.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-1170ed612c7d2ebaa058fe60fb1c9a37.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-d5282895d795a79bafe855db02612f0a.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-b64d381a08b9016003469a757ad8a5a8.js", "/adhan-home-app/staging/_expo/static/js/web/heart-57d435936d289d90f2b82b9e7d7fe0a3.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-97ac8411a499c0dcd57d04814f6f1e80.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-c253cdb074ad8c5472015dc239d14a53.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-d16c6c378e2357346f8164c87b8b4feb.js", "/adhan-home-app/staging/_expo/static/js/web/history-002fdeada77ff2e9c155c44f88fa2325.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-ea550d0ffca8550bae07f15869837005.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-0e28f525ac889a587f7116c2cfc511a9.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-a233190be8d9f8b3dcbb58ae046dacca.js", "/adhan-home-app/staging/_expo/static/js/web/index-0a4297898cf5d6c8ed3baa2d25ec37c4.js", "/adhan-home-app/staging/_expo/static/js/web/index-0b97b7bb664aa7b91cfdc4d7c32a9891.js", "/adhan-home-app/staging/_expo/static/js/web/index-180a07d8ded14deaf3b1aec135bb16d2.js", "/adhan-home-app/staging/_expo/static/js/web/index-2e2dd986a279ce8de59363ae54f77a97.js", "/adhan-home-app/staging/_expo/static/js/web/index-39c57800a3e23fce8d38cd55f84c3d1d.js", "/adhan-home-app/staging/_expo/static/js/web/index-4ab47723e16bc9cb9d3616322bb0340e.js", "/adhan-home-app/staging/_expo/static/js/web/index-58f00570ff84e7bc61aa67b3c6b9d6bd.js", "/adhan-home-app/staging/_expo/static/js/web/index-628cf3f4ffecf421ecd8555ab91c66f2.js", "/adhan-home-app/staging/_expo/static/js/web/index-73cd654f145a5472449b1bfdf44d27e4.js", "/adhan-home-app/staging/_expo/static/js/web/index-7ac07dedc0e9a440a3b2fbcf62d8353e.js", "/adhan-home-app/staging/_expo/static/js/web/index-81eeaaca16ae86a2d92b6b226c1c0840.js", "/adhan-home-app/staging/_expo/static/js/web/index-82a0898fb2cf274ec78181e427648386.js", "/adhan-home-app/staging/_expo/static/js/web/index-a0425701cb6c16861e689ce915695740.js", "/adhan-home-app/staging/_expo/static/js/web/index-a176b7044ae0b447ca7b9e53d8f21e57.js", "/adhan-home-app/staging/_expo/static/js/web/index-a312bc57f1c668a439ec9df190987079.js", "/adhan-home-app/staging/_expo/static/js/web/index-d11c0486df68981031451ce1474c56d0.js", "/adhan-home-app/staging/_expo/static/js/web/index-db9971fc88131c61738a48388c711bb8.js", "/adhan-home-app/staging/_expo/static/js/web/index-dbeca65b1ecd22b9fc20a9824d74792e.js", "/adhan-home-app/staging/_expo/static/js/web/index-e979adb9c512140d23414ef3fad4fac8.js", "/adhan-home-app/staging/_expo/static/js/web/index-fe7b7b54db73a88f3d5142754479bebc.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-88690c3277db8ce5fe2fe0b6134e2238.js", "/adhan-home-app/staging/_expo/static/js/web/install-16b5d743104a7f5eaa38b05be5ec73cd.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-2537b69547e8150a475a420fe4bba917.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-10ed4942b24be52f56a9191048f5f278.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-cfe146b428bb27f106775c77a8d5ac54.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-56c170f52527420d9e2c9c15442db1e2.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-b5bb403d7a92b68a14c19b5d0c01be1c.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-3c87f88479cbfdf7eef39f872eeaebb9.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-74c33298140da2e0a2a0c47d7940e2e0.js", "/adhan-home-app/staging/_expo/static/js/web/kids-6512da894be26a28bf40ea5518d8e4b5.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-e45e7862fb5126df00c620733d76d3fe.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-d366144b624b71ca4228a113836a79ea.js", "/adhan-home-app/staging/_expo/static/js/web/learn-3ac666235121333b19feeab821d7561f.js", "/adhan-home-app/staging/_expo/static/js/web/library-a75d679fdb985bbef5259dfe40d85b83.js", "/adhan-home-app/staging/_expo/static/js/web/live-69e1d2f2fb4aee7c8fea3e904f2675d3.js", "/adhan-home-app/staging/_expo/static/js/web/location-479d1ebe85344120f706162085764a22.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-73cb3cb85731c50b0752c6de60ebb9f8.js", "/adhan-home-app/staging/_expo/static/js/web/me-2bf2e55608d5ea045d62b20e7c7da10b.js", "/adhan-home-app/staging/_expo/static/js/web/method-de17b46a742522afc5f1c3023e3822f7.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-ff414b957cdef795a7a00751bba819ae.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-857317057e51b7a0ba176e94093d4c2e.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-73f17680293cebf74bdf42358d1e81eb.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-88dff4aefb195324da5323ba847b70c5.js", "/adhan-home-app/staging/_expo/static/js/web/names-1caf5d58fde9926e1dee2104a4955860.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-7958c872820ad805cf08fba4cdd9dff3.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-675a1e859e5eb8ecfcfe89092d0d9dc4.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-ba5d776ac40a253beb830104f7a58b8c.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-2be794b696595b8d164f7044eda57410.js", "/adhan-home-app/staging/_expo/static/js/web/packing-57995832499db71484a2a4da9d421b60.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-6038b341e937cb61ba683458e57f8b36.js", "/adhan-home-app/staging/_expo/static/js/web/persian-ebfb9607ae8ca285c51413cf471f8db5.js", "/adhan-home-app/staging/_expo/static/js/web/placement-5db0c1fce88b27ef43c48cb65774e519.js", "/adhan-home-app/staging/_expo/static/js/web/placement-adb5fa37255db1033a3daf118ef00fa2.js", "/adhan-home-app/staging/_expo/static/js/web/places-dffad2adca8e3a03bcd36ea56063e52b.js", "/adhan-home-app/staging/_expo/static/js/web/plan-16b5a319779ac58992d3a779218a5c2f.js", "/adhan-home-app/staging/_expo/static/js/web/plan-802da1c58c47a0de8885d2b47c385e9f.js", "/adhan-home-app/staging/_expo/static/js/web/plans-c8552c2b300ee3bfd16f61130028f42c.js", "/adhan-home-app/staging/_expo/static/js/web/player-8f594cd07f70aa6a9e68539d7c835aa0.js", "/adhan-home-app/staging/_expo/static/js/web/practice-a1d47f3a89fd94f8a66c72af756f3a4d.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-58b1c32442323ba4644c8c8f42d8c1c2.js", "/adhan-home-app/staging/_expo/static/js/web/premium-471f42cbeb9d437e4292d7f0e32c3aa9.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-990abe4be18ba1ff9f4f2b8cc784fec4.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-c62a8ef05a857bd2f36fa0ed4cea00f4.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-f855985a43710ace8a0be92c81ee7a89.js", "/adhan-home-app/staging/_expo/static/js/web/protection-7764a0a0572579097e11299770d4b52f.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-4007c07b7a3dfcadfc6173904f692cd7.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-709944ea55612e40f9d14eda54cdedef.js", "/adhan-home-app/staging/_expo/static/js/web/questions-c7264672e83b8a458a6ddcf2181d2341.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-381f4e23eff343f039d210b3c2c744ee.js", "/adhan-home-app/staging/_expo/static/js/web/quran-57bbbbee45098de4e9295c6a7a11f4e2.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-6077673d0f4cb90d6b8944f233667101.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-9d04084a50aed07ccba8e13663af1d29.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-30638ab16cd0119ea524e2e6ca2e5445.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-452acd8132c473093e280acdc6c8aead.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-96b53ee643e434b727ceae0f1eeb64bd.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-c28475fdb0cfe65f0a83652575325173.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-ea6d073a58a39c445ae8d9ca1bd65047.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-2278bb04a45121f7f3d23995fc444925.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-29e5deecd6efcb29e4bebc92c01fc03e.js", "/adhan-home-app/staging/_expo/static/js/web/record-da2979ed6e05ff46e61103c1fedf5679.js", "/adhan-home-app/staging/_expo/static/js/web/relief-37706f861b6fcf30ed6301df255539bb.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-99e900da3c9b0295665c265e4b7a71cd.js", "/adhan-home-app/staging/_expo/static/js/web/salah-f225099b7290924fdcb64c271ad75386.js", "/adhan-home-app/staging/_expo/static/js/web/saved-a7c2d26f393ff8e6ac8afde6d3811c46.js", "/adhan-home-app/staging/_expo/static/js/web/search-9c9a34bf51b166ab737c125577596b76.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-43fd87d35224fd7324d1fe8d54aae683.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-6430d4233e5200c01bcc056f21b8aadd.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-be5527a4eb0c4d1eab3b37abdf6ccd13.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-5c6670583ace4fa7304c8d4c6769a211.js", "/adhan-home-app/staging/_expo/static/js/web/settings-6ef09f62be643730456f15a028250a64.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-5af09fd16a65dd9cac9ab63131da0eb5.js", "/adhan-home-app/staging/_expo/static/js/web/signs-3604aae1ee11b8a42ab3d450b83af51b.js", "/adhan-home-app/staging/_expo/static/js/web/sira-81806f160ccae4877343fdd36386a9b4.js", "/adhan-home-app/staging/_expo/static/js/web/sources-44af9179ce37237711367968d3450ad0.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-72b72d5ae029285a482e803baedff3cf.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-18b23a1abf043e50a298bc3a752bd55e.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-6a3e57a4e13327dc65124b5984d668f7.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-fdd9aabba7a32d36eee1f0cb3d326e4d.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-a539fbb9c07bba35a5f5547fe7e5875d.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-f4312a02b0279f0c6863a9288f53c07e.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-cd95cac9d6a9c5f831b7fffe50c5483d.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-4ea5f0097aeef5d45e3debb54f46b949.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-6b49d5e4eacec04193b4cac1803dc03d.js", "/adhan-home-app/staging/_expo/static/js/web/ten-db37763898159ca9fbe2458745bd49f3.js", "/adhan-home-app/staging/_expo/static/js/web/terms-ec0dc5abade2c1e72099b114d7d02d1a.js", "/adhan-home-app/staging/_expo/static/js/web/today-1fea144ee8997965352da779035c5f39.js", "/adhan-home-app/staging/_expo/static/js/web/tour-0973735fc81d0a5f04e586ae08c7c8ac.js", "/adhan-home-app/staging/_expo/static/js/web/travel-418ffb30ba0dffe2c681e81e5a01572a.js", "/adhan-home-app/staging/_expo/static/js/web/trip-9666fb29d0f3730186c433a77968cf58.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-99078daa541208eab287364e3d378dfd.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-680f12933aad64063b794fee6a3103b9.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-952db538a176ddefaa312d781e5d097b.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-92880935d3d06a4383e71281d8794bae.js", "/adhan-home-app/staging/_expo/static/js/web/visa-6d1cfdcb0d87f42c19f453dc7848d651.js", "/adhan-home-app/staging/_expo/static/js/web/voice-b78ef3527c9201be6ae23fcbf64a98f6.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-86b7db100557e47cf625daeae5e229aa.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-0b56f981c79a5f17b9bb01e490991904.js", "/adhan-home-app/staging/_expo/static/js/web/women-03999904c88917ca9076249c4466abde.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-09317e58e65ac4062c66a1d35844e086.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-b45c0e9f54bef2bf21feabc682cdb7e6.js"];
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
