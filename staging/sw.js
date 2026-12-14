// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v175-rc3';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-b9ed926530b9a44e6a933eb59c8b79f5.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-ea1377d9216aea7e76bfc8c838a3f260.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-3432d754337ded6deda97f262cdaa715.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-7701737536d62040706bd5feb1456920.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-b25048ca9a48a4b54bc6b23d61b4471a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-4211ada0d1084dcad09a9a06f554ed7a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-43ed8d89b7ad743126b4330036fde597.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-529ec407f983854533105a7bb7584259.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-52f99450fd6467f117dc70bf3811a58b.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-5e721e043827a34377a22655947b811d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-602426cc70f7e7c526e7409adc5cfe6c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-8db608d9ebd24c79ce39f125e444e142.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-990b183b84e0a9086c5a28af51a6479a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-9e4d34cb281403908dba0bb755fe9c67.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c92eccba463a7913f62166219c37ab53.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-d832b26532d6f54db44212871bdf0ef7.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-31184c865f9a373b9b23fcc4554e0d78.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-e999f2acc567d77f1bd9b8d00f4c64a2.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-332b4dfe3e3bf144dac0ac101d6cecc1.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-6a67d2b7c92211612e66c63eb2911711.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-5e8a955960cd9bf2657922a8fb4cd981.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-2d0a4a320690d723fbe0b2bad05a8fd0.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-38d78361187eb0495f152f1d5b0ce6ba.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-353762b98cb63bef57724bc02d88d675.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-5e0900603bbe2ca9ac1394fde9bb1f2d.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-6fe386699f6fb782db6b36526a0a236e.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-8b345218c16b2546b94f3433c8b1ceba.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-ced806bec7372f06aa6827aa2d2a53f3.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-ea012fc2559280754b91d7970ed5397e.js", "/adhan-home-app/staging/_expo/static/js/web/__common-1fd341d6f64f93c89208cb3ba2aec9bf.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-e4afcbf504da0e4d002ffcfb5080e5e9.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-e4c6aafe3fc520afcbe0be19e288c2bb.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-8a08842d60778f6142d268af60c45beb.js", "/adhan-home-app/staging/_expo/static/js/web/account-5a244700853a5cdc23499d9e18350d52.js", "/adhan-home-app/staging/_expo/static/js/web/adab-290c162f8bd113bbfde3de710c454e20.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-d4ae1a61efa59f57b92ee26a2c946d7c.js", "/adhan-home-app/staging/_expo/static/js/web/admin-f817940bc123ab5ed15597fdc2321fe2.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-15ed8bbc94fadf6dd6ad5b846a34ca29.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-1c067b2b95617847bf0aaf2afbef35a9.js", "/adhan-home-app/staging/_expo/static/js/web/ask-3d74faf6f5249f97a9f97ab0241341bb.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-f52b5b3e8558bb8d9c34662339481096.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-b4871a2b713ae1a695f65f455e5c31d9.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-536c54a9a7697006d5254d7441a21229.js", "/adhan-home-app/staging/_expo/static/js/web/book-f39363738a977533499b10cef8f299f4.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-ae02bfcff82bd2257dff9d043018d4de.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-d6138c8cb2badddfb0791a34fd9f814f.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-3ca619c50d8b9dca7c9b9380ffc5f2a6.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-e84200326edcbf3a09f2b7193a9d3d0c.js", "/adhan-home-app/staging/_expo/static/js/web/chat-c5d9191fdea4791336e5e902299d8b2b.js", "/adhan-home-app/staging/_expo/static/js/web/check-953c7ef47a98ecf925a05d147fc98bce.js", "/adhan-home-app/staging/_expo/static/js/web/claim-16432d2c2ae40e3cd5b6b7d30100fee9.js", "/adhan-home-app/staging/_expo/static/js/web/collections-efc95e135f0aeab7b10ce3bd64d71b9c.js", "/adhan-home-app/staging/_expo/static/js/web/companions-0c0e0a29813386774c9be444b2228cd1.js", "/adhan-home-app/staging/_expo/static/js/web/consent-c0d4dba3f33084c671004efa1b42507a.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-33e8e1aeed25cddedd7b42533873e854.js", "/adhan-home-app/staging/_expo/static/js/web/costs-27a99b2e5b606558cb0e97ef663a8f1f.js", "/adhan-home-app/staging/_expo/static/js/web/counter-d5c5003f5dc8159513e4d68fa24f5661.js", "/adhan-home-app/staging/_expo/static/js/web/dates-166554ae67f9df779d837e08268b56d2.js", "/adhan-home-app/staging/_expo/static/js/web/detective-1b80c72cd248c748bd7c239db8898027.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-ad25396725981b12630a5594510d791e.js", "/adhan-home-app/staging/_expo/static/js/web/discover-98483c465e89ce9f8b023049fe40a4b6.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-7fd516b9f0dec82500e4ba453817008a.js", "/adhan-home-app/staging/_expo/static/js/web/duas-1911ee4873e1f2a1c9639a6f7bd6c9ee.js", "/adhan-home-app/staging/_expo/static/js/web/edit-844b88d87cea556332a21b31431f32d3.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-9f118e19053d24c5b0e78f6889b6a6cf.js", "/adhan-home-app/staging/_expo/static/js/web/entry-967fad8874175fce3dfb25a26c8209ff.js", "/adhan-home-app/staging/_expo/static/js/web/events-90029bdbbe0cbec8502778c979929601.js", "/adhan-home-app/staging/_expo/static/js/web/explore-4bbccde3cda391d6e604ff8ba89995df.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-c9931c20cea935526afb909a1ff32da0.js", "/adhan-home-app/staging/_expo/static/js/web/features-f0ce2ef5bee26ea71c148e58747059e1.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-f77fb96f5f982ea41624fa17d0bf04cc.js", "/adhan-home-app/staging/_expo/static/js/web/flights-b2dd5e5cf2806778c680f104e43f8b90.js", "/adhan-home-app/staging/_expo/static/js/web/focus-3d314829f36b917f7830706bf34f1fc9.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-26b7d2e819a9d1ed1e66e6c425841c55.js", "/adhan-home-app/staging/_expo/static/js/web/food-6e05b38be07cb0928dbddf7d92aee153.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-64db008f76e4746c1727aa9e7454d597.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-9413c13e66aa4dba98df7c625a83585c.js", "/adhan-home-app/staging/_expo/static/js/web/french-1ea6b465d14caa9b4f91cc7122ed30d4.js", "/adhan-home-app/staging/_expo/static/js/web/garden-c9ecab904068c239eb226c47eeb19900.js", "/adhan-home-app/staging/_expo/static/js/web/german-247edfb82c2fb85cff55ddbb65baaddd.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-d2e62645075056f8f93abf8bf7c6c2d4.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-2ea4db220c4ffbc1475dae5dcbbcff1a.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-646d52089344cb97834cbccd57c6f2f1.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-719990f17ab59af1a7effc35d85aad53.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-9a7c99a380d5d2b2ed4a0d7fc0c13d52.js", "/adhan-home-app/staging/_expo/static/js/web/halal-2f2b77702e19a4559339030897f2925a.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-f7011d23674091bfab1eeba411d8eb7b.js", "/adhan-home-app/staging/_expo/static/js/web/heart-f5e692a261d211d9dbd7380400699b37.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-bf507222ef4520c97d5ef3de110ea040.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-20f930b3204fe9d19af055aa3c0577ac.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-c624fd66289d51a9bd34ad75f2792c42.js", "/adhan-home-app/staging/_expo/static/js/web/history-ad51d3468541e1e40dece048c9e58f33.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-5ea4f5936f311ea43e61b485f5bbb938.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-ce29dd48d64ef88950ae2a58ac033bd5.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-0ec1770c1262aa2b3d36b6621ac3c452.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-2ba58247bbcb145a728e64ab6a1b40a3.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-526ee4fbdd97b2fc731cf9125191fbf0.js", "/adhan-home-app/staging/_expo/static/js/web/index-1659ce03a409be5c7b60c447d1842281.js", "/adhan-home-app/staging/_expo/static/js/web/index-185963555cb7c3f06336c6efcb48e8e7.js", "/adhan-home-app/staging/_expo/static/js/web/index-1d105d988a12baa37f3152e98a424492.js", "/adhan-home-app/staging/_expo/static/js/web/index-21adc0f7988f26a4adf74ff43938c6b2.js", "/adhan-home-app/staging/_expo/static/js/web/index-47e07c59e1bbcdc27680b685f46c72ad.js", "/adhan-home-app/staging/_expo/static/js/web/index-4c411d22e212a65ca5360e0925308526.js", "/adhan-home-app/staging/_expo/static/js/web/index-524b4a3ca3c331aa46fd3fdb0e9a7a53.js", "/adhan-home-app/staging/_expo/static/js/web/index-54f52f76b0a9fb7e9e5aba104486a280.js", "/adhan-home-app/staging/_expo/static/js/web/index-58b426b080e9265c828b81c44a1c6914.js", "/adhan-home-app/staging/_expo/static/js/web/index-6503c6d23ba7e61e4b7769c6966a8b01.js", "/adhan-home-app/staging/_expo/static/js/web/index-6c1a267d905b77149e08666afe6afaac.js", "/adhan-home-app/staging/_expo/static/js/web/index-7840338932665be0df928d45ba0bfc61.js", "/adhan-home-app/staging/_expo/static/js/web/index-90f840a800aa21be6bc50f32fed173b9.js", "/adhan-home-app/staging/_expo/static/js/web/index-913c5df9401c0ec83c332699d6ee68e6.js", "/adhan-home-app/staging/_expo/static/js/web/index-918fcf32d11f7df81afc0692245ca167.js", "/adhan-home-app/staging/_expo/static/js/web/index-a04857bceed1eb7ee46464428878d0f0.js", "/adhan-home-app/staging/_expo/static/js/web/index-aed5bd2e952ec6f359844cc9116ab9cc.js", "/adhan-home-app/staging/_expo/static/js/web/index-c8b6b9ecb3758f0e689fa3cf3acbc1c2.js", "/adhan-home-app/staging/_expo/static/js/web/index-dd6849f127329974e4ef44f02c05fc0c.js", "/adhan-home-app/staging/_expo/static/js/web/index-ddfb32932d14f1c3487ceef043401fb2.js", "/adhan-home-app/staging/_expo/static/js/web/index-f0f03baea5bd6436773f0a51bbb54fec.js", "/adhan-home-app/staging/_expo/static/js/web/index-f36f240d981191044d052c22ae97fe57.js", "/adhan-home-app/staging/_expo/static/js/web/index-ffe637e17d4d03e35241807e98ed1ea8.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-2de438c6b4abe16bf18755556dd1f9e6.js", "/adhan-home-app/staging/_expo/static/js/web/ink-94e66efca08c1c679c5fa3dbadfddae8.js", "/adhan-home-app/staging/_expo/static/js/web/install-a70d7a9d0cd4c27bca1de85d24c884be.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-2a31c0086a13ebc867057d28c3cabfe5.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-c476a9f3cd70d455762d0123beedd5b0.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-198d272526d0fda9e63b25ff8f79d09c.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-64261bc02162d333d3c6c53d5b30cc43.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-ca64245bb70d33698c466a72a33e3820.js", "/adhan-home-app/staging/_expo/static/js/web/journey-ecbd068901a0c2a32a40172df2ff698b.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-11a80b9d0b1092c6c54cbf51e57da9c3.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-61fb86fedbeada85c8d3c1b8b3891338.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-44af421dab4b381ac971ac5d8dfd0ed8.js", "/adhan-home-app/staging/_expo/static/js/web/kids-4d706fe69c379019e9bdc277365833fa.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-3295131018db9504d6eefa95af3e6487.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-d782e4ab36ffc3e29935fc0c80666de2.js", "/adhan-home-app/staging/_expo/static/js/web/korean-e900d08eef20d6221b03cb998dc15ffb.js", "/adhan-home-app/staging/_expo/static/js/web/learn-d5e16cb86ed176f3fc996c622c015d7c.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-d08b9a2ae0dc047b4cad2253f23553e9.js", "/adhan-home-app/staging/_expo/static/js/web/library-6eb1fb944baeb4c4ac7c82c6ee46cfa0.js", "/adhan-home-app/staging/_expo/static/js/web/live-92ed1d69a12718e375b9db3836cde07d.js", "/adhan-home-app/staging/_expo/static/js/web/location-552f6cd68e0d00ab2f3083a4eec2bf00.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-8d0db01fc0deed358e5f694e14e70b9b.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-b8a6a1cafb00165775882f7e8ab6c061.js", "/adhan-home-app/staging/_expo/static/js/web/me-18f0f09fa5dd2e3ca16f5190e9ded0a2.js", "/adhan-home-app/staging/_expo/static/js/web/method-1435315c4a77ac0707f2f1b0c69cc991.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-4f185d778d9b416e838cd7d94762d668.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-85c77e10093295a71981894a51aebe1f.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-623cf2586cbd18f10d741397645bdd0e.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-5d68eeca7cd26094c5da0449ad7a561a.js", "/adhan-home-app/staging/_expo/static/js/web/names-62a63f782a03cd747ab3dae0c2c2bad6.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-728537477db892ce245469b85e052405.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-50ce4699beab07813e02174fd8fadf1a.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-b52893f4e4fffd9e5c6a2fac0a0f8820.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-81c7114a6ee1afc7c3f96736f5bd6f43.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-28e940be76852989575ae7d1b29f42ad.js", "/adhan-home-app/staging/_expo/static/js/web/packing-4ba2a17d509cb4a99eec41674b53d8a9.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-a40bcf3189d02ceca0df91dd97cf9b66.js", "/adhan-home-app/staging/_expo/static/js/web/persian-414a9dd57fa0340b6dd920c74f0dbf99.js", "/adhan-home-app/staging/_expo/static/js/web/placement-0f3253aeb91d1a1b69c476bd1471626c.js", "/adhan-home-app/staging/_expo/static/js/web/placement-6e4d37eeedeb3a2e22bbe7534be7591f.js", "/adhan-home-app/staging/_expo/static/js/web/places-b34281c5fe3352c3f3bb9ff405b57a78.js", "/adhan-home-app/staging/_expo/static/js/web/plan-992dc0024f9d6fac81ee858f2bdac4a5.js", "/adhan-home-app/staging/_expo/static/js/web/plan-ead40c4f93597d7f734f2c96d803aee7.js", "/adhan-home-app/staging/_expo/static/js/web/plans-b74ce4b631d41b0f36b8eae8d83ba074.js", "/adhan-home-app/staging/_expo/static/js/web/player-494abcd8bf91a8012e9de6ed74bdeb4d.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-00f36acd2938017996dcede6de5dce2d.js", "/adhan-home-app/staging/_expo/static/js/web/practice-46ab37a7b02723299cc8c1a684475805.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-51f4aca45a7f2184477d3ed2c712279d.js", "/adhan-home-app/staging/_expo/static/js/web/premium-b09c94a0d715b0d69676152159e04449.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-09b19218e6945bef11ac5538625d0dfb.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-1c4b85216b2ff26faa2791ed1cfb95ac.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-594beca05cdd4c05e777531c1d61f6bb.js", "/adhan-home-app/staging/_expo/static/js/web/protection-44291b01c64c4dced602576542b56211.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-5f185dc855cb9c5a8d2857767ed6e43a.js", "/adhan-home-app/staging/_expo/static/js/web/qada-fd9a68a0616a3f1dbd5e4b52dd6561b6.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-36a894842a4477b3d089faee66bf35e1.js", "/adhan-home-app/staging/_expo/static/js/web/questions-623d6467d0b9c31b86b16bcc25a63cc1.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-5a4a860aaa5e938767e91fc7e2c1eecb.js", "/adhan-home-app/staging/_expo/static/js/web/quran-7606db2cd7fc5ed0c3706db19e486b78.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-76a14d3efb3ea546ec0ebae67273b462.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-84850654234764a6ec85236f6c0e19b9.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-97ce63fcc5cbfe250f4d62eb31ef5ab6.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-066d4a6c61c0a7a89c28fa503b157649.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-4034da36d89d2803e7d09e4b5b495b1d.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-9ce01e175a9c7d0d9553ae8d8487288a.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-3561c8d0f47f46b34ae9e69955fd3776.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-0310386f24677221f8676026df510386.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-2d34a0c9f03e884e0d218dab5b734080.js", "/adhan-home-app/staging/_expo/static/js/web/record-f7d83e155c3cff9bec6498b898557f7f.js", "/adhan-home-app/staging/_expo/static/js/web/relief-19aa561fdce4f63c0363267f215bc917.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-78092253d0f6b6e3dbbb2bd293007a20.js", "/adhan-home-app/staging/_expo/static/js/web/salah-8c095059e75bb2f39f36697274ac0706.js", "/adhan-home-app/staging/_expo/static/js/web/saved-c0ffdbfc76f8100573a2c0a56692f88d.js", "/adhan-home-app/staging/_expo/static/js/web/search-afd0b70179a0e59b266a1224879b6165.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-756d9e919f7d3e66b335b508cc608c9d.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-84903e41b4c4445c38aac3d323adaac7.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-1bdd9a0640bdf1325e3ee671fb39c341.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-844ecfec210e768ce989587821be494e.js", "/adhan-home-app/staging/_expo/static/js/web/settings-510fa9c6a6037ee497c0e6e7acd78c3f.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-54d1eaa50be1f74372de14d88d7dbb23.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-b67e85b16a4236da77279ebd57476500.js", "/adhan-home-app/staging/_expo/static/js/web/signs-ba0ebf9846f308225ce82bec30481621.js", "/adhan-home-app/staging/_expo/static/js/web/sira-c305854a027cb42e4500b490612f5d78.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-9796eb145d4800caac0fc44840838e88.js", "/adhan-home-app/staging/_expo/static/js/web/sources-16809c703faeca8dd036c59c7262d31f.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-2fd5a778878204e80422020ab3668ce8.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-763ffed00798dedec79a7c0d97ebd794.js", "/adhan-home-app/staging/_expo/static/js/web/spell-dc0488c795a64ca01cf3fc6235f13dee.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-1c4f5c65fad7f7560d69ff1d7932720d.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-596b5e7045b18e5a1d167864dbd2b615.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-8ada0f9c28575ff556c1e041227062d8.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-7ebdb428e2002f92bfb894045dc1f85c.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-ca9900372b8ecad6c2d0eaa145e22309.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-59dacd38955b3e40742ace6a22d0c308.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-65d9b90bf68673734e02a3a50d527322.js", "/adhan-home-app/staging/_expo/static/js/web/ten-f33ee8cc82d7ddfbaa1efdbe6d76bf8a.js", "/adhan-home-app/staging/_expo/static/js/web/terms-8bc8e6c2021d0dda8595787391494555.js", "/adhan-home-app/staging/_expo/static/js/web/today-92ca3b117b166df521f7a9249b5d364e.js", "/adhan-home-app/staging/_expo/static/js/web/tour-417edd46c73721249c6c1c13b2db2a46.js", "/adhan-home-app/staging/_expo/static/js/web/travel-3d5ee72513d80fe3ced8defb41892c51.js", "/adhan-home-app/staging/_expo/static/js/web/trip-ae28da378db3bc4f2741c1ed862753a1.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-340d53d73b907ae6e86f18c5c4bbbaa5.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-cc94d0b9bee5782515aaf1c14f30c8dc.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-3054c7f1b6a72915197a0b7c2d67ae10.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-e28c6c0708825bdaad7d8e4f66733499.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-39ef01ee746b246af21a4f427b7327ef.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-2d37a3eee3185743c9e9bdae8e6f356b.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-970f848edb53c65c5e5c4ec2dffe305c.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-35ba0412f7df54c279de292243717945.js", "/adhan-home-app/staging/_expo/static/js/web/visa-87b3c81d4c730a8f76b272c8c5c8fdd9.js", "/adhan-home-app/staging/_expo/static/js/web/voice-16a372ab7ff06f95667c0b3399d8ae3b.js", "/adhan-home-app/staging/_expo/static/js/web/wake-d2dc2ad8ce957d225a4de9939c186e01.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-5ca63aceaa2548cc0e98922187b9fcb7.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-818ac2eb2bf7af0ee80431233db07ae1.js", "/adhan-home-app/staging/_expo/static/js/web/women-6d06056e52856e540e71cf775b8c1b9f.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-0e3fc8769d7c7ce1dd1d5af8674d4d4e.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-c349ae33cca725bdeb2ff6d5f29d2721.js"];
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
