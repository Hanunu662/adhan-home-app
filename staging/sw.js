// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v168-rc37';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-90fd2a614d139039b560e343750e720f.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-0b8f2e7cc89d6c55667200a3e6790326.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-809869343779f70f78f97cb595d435e9.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-8bfa5f311cf0c6a90a7a1ff6d8ceae32.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-7a6330cc31e8bab16ae850623cd93bbe.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-1a74592f4848ad4a5059c5e201ab8340.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-1fd651bf080caf570d5140580e4745db.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2a02de3a4f6c2a5b816cf8e3faab24ba.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-58a365d6bb88075d91416b86c9d6308f.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-75736380605ff825d1213248087378b9.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-7b9d32ef4bf6be734b1ce20aaff04c05.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-877ff0f72bf076ddaedbb7d5378e6b65.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b7d974059dbd0891e31c884fc19830b2.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-da7409058fc074fffca0c4fb3b63445c.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-e12b0ac9b302416cff09ccdfb66cba3d.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-8e7e74f524ddbd496bf368dcd6921c17.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-687f22137b91ad9739349bdfd643da22.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-a4b808ad3a08b65e23b3754d3981dce1.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-c893791810da852fa65c46b955f75456.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-2967298987b988c671d9974f6117c9c5.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-67b8f8e7b5aaab719f5a515c3fce2238.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-9f0226d5e4946328821c32f3a525639f.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-095fd14d039145a6789a541b28943574.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-7c21c4a83a472b8a492f2ca5380dd3ca.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-894fbf558534f425b30d42ae77025ed3.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-e49edee7bd4af9dd19be3c8ccb2e6b23.js", "/adhan-home-app/staging/_expo/static/js/web/__common-a1e1887a0e55d6181632fb84eff5378b.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-79702679094d5dec4e1b973bae5fc107.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-d6013b02967af0870c70545557d39326.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-f886a30de9cb6e5daad3ee61fdf466da.js", "/adhan-home-app/staging/_expo/static/js/web/account-3855bf927446e07410e4b543b890ef80.js", "/adhan-home-app/staging/_expo/static/js/web/adab-6830f21dc201bbb3e250692e8e813b12.js", "/adhan-home-app/staging/_expo/static/js/web/admin-966db26a1879b5345e6f85aa4650fb89.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-f7dc23aadead884883280a479f87063d.js", "/adhan-home-app/staging/_expo/static/js/web/ask-566e94973d4d080bb01ba53872404a3c.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-f9fde74650f38352cc54cef6b35385e1.js", "/adhan-home-app/staging/_expo/static/js/web/book-93af6520331a0068c9c6562acb379a85.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-a22bb11dbb9ddc96e26ce8c8c87b8bc7.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-eb76c253a2103edfb0eefd3334f6859c.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-a2d5d7cf8850efe9ff640e5b451c91be.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-3460c623c5ec603dad025fa2e0038e1d.js", "/adhan-home-app/staging/_expo/static/js/web/check-8e3bf78960dce0a33cdbee0f74e62160.js", "/adhan-home-app/staging/_expo/static/js/web/claim-cecbdecbf5b2aed611e351e235b93e0c.js", "/adhan-home-app/staging/_expo/static/js/web/collections-a8eb983c4ba812878fe99054ce5c5e0a.js", "/adhan-home-app/staging/_expo/static/js/web/companions-ba25ca5a1c546ce71c8b218880686c0b.js", "/adhan-home-app/staging/_expo/static/js/web/consent-fd6d6581f115a0759c31f0aa1232e2f0.js", "/adhan-home-app/staging/_expo/static/js/web/costs-d4eae9ddfca3cd24f7ada5e10a1d1d27.js", "/adhan-home-app/staging/_expo/static/js/web/dates-0e2bedb8d4d95bf92f19e3c7cea854e1.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-b3b4646dbc15c1f63804fc7ebc63ba59.js", "/adhan-home-app/staging/_expo/static/js/web/discover-a3a63345e81305501cdda21e755358ee.js", "/adhan-home-app/staging/_expo/static/js/web/duas-174c3c4fcad53f36a71c25360da73c68.js", "/adhan-home-app/staging/_expo/static/js/web/edit-93021d347df15e9d4e99dc6a6b46fafa.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-3e097c5a38f24477f2b09f0d938d7a6d.js", "/adhan-home-app/staging/_expo/static/js/web/entry-61ceb07ccb2556b683ca7691af22935d.js", "/adhan-home-app/staging/_expo/static/js/web/events-52929d250fd81c0d747c8cbab3823c3a.js", "/adhan-home-app/staging/_expo/static/js/web/explore-17b1f6dd3702b689e915d2f06e7c5745.js", "/adhan-home-app/staging/_expo/static/js/web/features-c07c1b8e003f4eaa04a7e0dd4e8aa080.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-5923e002f2bf03c8eb4ceb43cc96aaef.js", "/adhan-home-app/staging/_expo/static/js/web/flights-f66a65178cbdc9a344e827de1815f455.js", "/adhan-home-app/staging/_expo/static/js/web/food-9ed2858b1c62f1c7600f3e9f02fad5f5.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-57f6c7523184077bc793ded05fe4392f.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-68797a4810c05de7370860c728504d82.js", "/adhan-home-app/staging/_expo/static/js/web/french-b37d54edb3bedc276157dbedf05551c4.js", "/adhan-home-app/staging/_expo/static/js/web/german-de71accb72d82f289a69912e9848a729.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-ec279df2d2f96f4b5e432f60254a65a6.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-723ddff38943e95b1aa1566690b4cdcf.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-a5926c1d8c2f9eb54dc5e0e34dc30c11.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-01d3c9b5b4bdc07e65324c16a0d4cbbe.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-3daeda3e4bdb2010759a545914b1b209.js", "/adhan-home-app/staging/_expo/static/js/web/halal-105235b97af0262b1b09084ce253417d.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-3ae581bd5a7b8519b29b313d6424674e.js", "/adhan-home-app/staging/_expo/static/js/web/heart-654290b1fdbba9bea2c84242504040a5.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-732b4704ef653e3c52acc5e633395c6a.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-b696d71893d77e9e3b04f674047d40a2.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-24e05d32ed0960f1fc89b9f0313cccac.js", "/adhan-home-app/staging/_expo/static/js/web/history-33b966f7b8535e475e3e912420bd130c.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-5cde77b625799d1869d90286e37b303c.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-83d1750fd3b88619555ba25f4895b85a.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-3887f5697e3e91c3488bd0e25d478835.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-c7f32b16177b2a57b622fae800ba2db3.js", "/adhan-home-app/staging/_expo/static/js/web/index-093bcb9de96d5cc638bb1031faebebd2.js", "/adhan-home-app/staging/_expo/static/js/web/index-0cbba1b0acc929474dca12de93ab13f1.js", "/adhan-home-app/staging/_expo/static/js/web/index-184cac36444c35ad7d107e9bf193aa3b.js", "/adhan-home-app/staging/_expo/static/js/web/index-1be76feca51995d9c621246289c2294f.js", "/adhan-home-app/staging/_expo/static/js/web/index-21df0b0f302f3ebeb3f0678726ab95ce.js", "/adhan-home-app/staging/_expo/static/js/web/index-2596f5e54d9588e3f08ddbd4b3f6ada2.js", "/adhan-home-app/staging/_expo/static/js/web/index-424b15bb42af0cccfba9f4a9d300af3b.js", "/adhan-home-app/staging/_expo/static/js/web/index-42fe584ed161e1b46d9f96029552ffa2.js", "/adhan-home-app/staging/_expo/static/js/web/index-603f642cae9124ef2755d5342022d00d.js", "/adhan-home-app/staging/_expo/static/js/web/index-7003bf4a5e270fc1446cbf0a6f7672dc.js", "/adhan-home-app/staging/_expo/static/js/web/index-728246a72a9139913fa0ad6cdf96e045.js", "/adhan-home-app/staging/_expo/static/js/web/index-770d6bff37460d22f29c4448df9a44cf.js", "/adhan-home-app/staging/_expo/static/js/web/index-7b0804192982b2078988c0ce54535b87.js", "/adhan-home-app/staging/_expo/static/js/web/index-a46a1e4f6a20d04f87020383797767bb.js", "/adhan-home-app/staging/_expo/static/js/web/index-c1ad88e97376eb661d1302cee76e6457.js", "/adhan-home-app/staging/_expo/static/js/web/index-cdd5a099baa90f9b49e5b4abcb5e44af.js", "/adhan-home-app/staging/_expo/static/js/web/index-d00023c0a41bc08a82cd1098bb04e240.js", "/adhan-home-app/staging/_expo/static/js/web/index-d3fb6895a4f52bbfc1f2188543fe1b32.js", "/adhan-home-app/staging/_expo/static/js/web/index-e2552c44502a93781dc392f46307fdda.js", "/adhan-home-app/staging/_expo/static/js/web/index-ec774720d97ffd5539d0392181c11556.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-fcb40735f9827cd2632ee6e5bd90afa3.js", "/adhan-home-app/staging/_expo/static/js/web/install-1570996039e5a401c6ebc021bfb3ccb7.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-6b40e6ecf809f27cc1acdbbd01544375.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-518cafb2b0d53c567a542c5eec8e3f14.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-6b77ac82defedae92967ba5a9804cb5c.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-5895d2d03b4d6ea464af19a641a0bdb6.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-a5f74baa7b8172cc6bcc1cac883827eb.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-193aa85f6a00432a5ff9733b9461f962.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-1265e715f3544163e38e25bbe1e76d1b.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-6727cb6ffe18688871a7a18b2cf3ac02.js", "/adhan-home-app/staging/_expo/static/js/web/kids-228dbce06e86597618ffdd36725dea62.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-65d79b0f6ee751b35d2d3d2fa92a86f2.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-37ef759b5b4f75ca8359cae54b440c2f.js", "/adhan-home-app/staging/_expo/static/js/web/korean-98f8237818e65ba797333fe3a38a4160.js", "/adhan-home-app/staging/_expo/static/js/web/learn-e76c4b97ce7e18981c0ddb53947063e2.js", "/adhan-home-app/staging/_expo/static/js/web/library-a8279b3fed7187d97033672f6b9746af.js", "/adhan-home-app/staging/_expo/static/js/web/live-78cb21d912bec309429624337afa10c1.js", "/adhan-home-app/staging/_expo/static/js/web/location-2d41f8be777e0fce5621cb754c43277f.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-686b2044f704b1c360110f708f4c036b.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-62059ebfce4d35bf4872294f6d52ed1e.js", "/adhan-home-app/staging/_expo/static/js/web/me-cc795822a5005570da3c22d68cd2ef62.js", "/adhan-home-app/staging/_expo/static/js/web/method-1e304bc02d9e562f813dfa14497834a2.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-f062ae196f0bc0bc3e7e4acccc41b38b.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-5c646de2aa51acc83e14f0a079a88d74.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-c039e9186ef7a35811090f1cb906751a.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-cf0bf633a4b8119ce499bfad760c636c.js", "/adhan-home-app/staging/_expo/static/js/web/names-b03abb2442a7e52365d3cafcb2cc39f8.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-7e4e27370a9372ca91940fca5d0dd64f.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-28ffc54675af097a53881dd946e4cbf0.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-52eb1847beaad7e045572c45d7e88fcb.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-a5f540788229de151d14f1b628208f5e.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-7b2de1e321a709eafa9c30025f9bd2eb.js", "/adhan-home-app/staging/_expo/static/js/web/packing-1f2526398b473b87a3780f3ed1d15cf6.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-f866b5bd0834783d8d0d204f789b281f.js", "/adhan-home-app/staging/_expo/static/js/web/persian-86f66e45398367e232255910d36f7937.js", "/adhan-home-app/staging/_expo/static/js/web/placement-20a4e83f883021fae46eddea029fb07d.js", "/adhan-home-app/staging/_expo/static/js/web/placement-d50e77523f024dddeaebfdbc645cbb03.js", "/adhan-home-app/staging/_expo/static/js/web/places-b90a3929680e2d0e559d36c6b4e388df.js", "/adhan-home-app/staging/_expo/static/js/web/plan-2c8c5886cca5bcd98aceff9d852bba97.js", "/adhan-home-app/staging/_expo/static/js/web/plan-a51de8a93c45224cbcbc5c81855c80ea.js", "/adhan-home-app/staging/_expo/static/js/web/plans-685ab66a54854fe68c4611bd7b802124.js", "/adhan-home-app/staging/_expo/static/js/web/player-9b61a342e103cf87333999c7e76ed69e.js", "/adhan-home-app/staging/_expo/static/js/web/practice-5775ef2d9ecfbb6d156e3c85d50c1f50.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-6aab8c1ccfd082931ec988177b9c981f.js", "/adhan-home-app/staging/_expo/static/js/web/premium-a8c4a31336d316cea929ab0682f1f048.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-1795e79887fbf53dbd1c8e814a677d1b.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-5e83e8fa91bbb49672dbc1a7780c3e3b.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-b86065688a5cd555d6a845144221d988.js", "/adhan-home-app/staging/_expo/static/js/web/protection-91a8faef99df84c8c819949b84f7a493.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-783953f4044d968baa1c5dc04d4ae8f0.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-7c146e364b59e7390ccb3eaa6232c6f6.js", "/adhan-home-app/staging/_expo/static/js/web/questions-1c677e3d224362be34e78dd13865a339.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-557618079c14eaf8ba9b1e204c3b5aef.js", "/adhan-home-app/staging/_expo/static/js/web/quran-c42f2ee4b59cadea7b9ad8beb76724c3.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-2b12b6f9816068458b106a553f49d31a.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-1a0b0b6d240152b8abd6651555c1155c.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-85378c79f8d9196fc31875708d9e7826.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-6485973ee8b122522145b642a6066287.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-672363a743188d2c1676ab276eae4637.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-ce2634d9057c886b76d0938e1fe14755.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-b0f767b13631021afcac077f6b95acc6.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-1047b64775253e78ed6b7f6d136d4b8f.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-920b77a42cf1c9a972252e152c40f767.js", "/adhan-home-app/staging/_expo/static/js/web/record-db59911dbf14383345210f700b3d0c30.js", "/adhan-home-app/staging/_expo/static/js/web/relief-c8fdf92112ba9aeb810872d9dc0918d0.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-87e73f34082b96a95957c113dc2d5daf.js", "/adhan-home-app/staging/_expo/static/js/web/salah-2bea0787543e477ae0da2ffcb2aec734.js", "/adhan-home-app/staging/_expo/static/js/web/saved-e88d5b73515c8517149e4c90fe7c6bf2.js", "/adhan-home-app/staging/_expo/static/js/web/search-60514e4b4ac61a878648de8c666e4677.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-66330b5c94664c3738d77d1e01f5ff86.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-b4acdcd54762408553d32d3e44a3df3f.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-f30dd5b0da6e47ec60f0e2e21dbbd981.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-04f9c6740030cf30a96e0a8e78286c94.js", "/adhan-home-app/staging/_expo/static/js/web/settings-b3c45390c375c140d5ee0e43fe82bd14.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-58d5e5220725ac6cccf7bd8e091290ed.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-a6b7540d10d6c466b6257b007739ab87.js", "/adhan-home-app/staging/_expo/static/js/web/signs-75a8e6a2a10f88cacfa3e287b4f2b06d.js", "/adhan-home-app/staging/_expo/static/js/web/sira-64bdba3325578d6f1ff59c9ab6bda7c4.js", "/adhan-home-app/staging/_expo/static/js/web/sources-787ebf009b7aea60e704caf781d22a25.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-2d3806d64c788d827eb89ac1a9047150.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-26f1a231ffd6a44bbcec5d412afabe13.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-eb264a882c1c660f0d5bb1bf80b1c596.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-7c3ddc0d6348dfc22e802dd68b205b4a.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-2c67aad48f088ac29137b90e63cbe35e.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-3814ae2a415ed09db35896e97af7b05a.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-716124ad6840ff0b1276c3a31db25ae1.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-8cb45bdc59c2d81ac94a31bffa26ec6d.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-c782535e97982d6eac84be933e45fa14.js", "/adhan-home-app/staging/_expo/static/js/web/ten-c8487d114700fe9c3d31c9c01b4067b9.js", "/adhan-home-app/staging/_expo/static/js/web/terms-b02db4b56121072ca2e856efa6006f38.js", "/adhan-home-app/staging/_expo/static/js/web/today-75538de8a13b155c03d30ea48e2763f6.js", "/adhan-home-app/staging/_expo/static/js/web/tour-20a6b585f508fe582658213236902dc4.js", "/adhan-home-app/staging/_expo/static/js/web/travel-1f08dbd201fd709cccab03cbc45cbbd7.js", "/adhan-home-app/staging/_expo/static/js/web/trip-c39b6878b256aa9d71d0b2447570ec4e.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-acb75388c3043d3a35c12ce79f055c69.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-7273f1848f7e2e904b80cd36ab6dcf45.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-b282973385264cb480b6ea55bdd54d8c.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-316fe23e5ed2b0437c67d17bce5954eb.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-70ab8134b23270d2f3253db3a57b0a45.js", "/adhan-home-app/staging/_expo/static/js/web/visa-9d5fc06d0226800c6daf807952567bbe.js", "/adhan-home-app/staging/_expo/static/js/web/voice-9ca2dfa07ba00544a78327712ac74950.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-b8124d3fbd7352fe8cf1912a6df72b45.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-d1dd992540da52e2fe46a8b2ccdc6032.js", "/adhan-home-app/staging/_expo/static/js/web/women-b77f4595ce5f73c5cfe51bd2481ff69e.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-af3c0160262e838fb0a8f500aeae7443.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-babf6dac6a78e1784ac04d02d12ff81f.js"];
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
