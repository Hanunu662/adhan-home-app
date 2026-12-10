// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v168-rc36';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-90fd2a614d139039b560e343750e720f.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-557474528cd75a67b5e07a16cacfadb7.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-809869343779f70f78f97cb595d435e9.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-8bfa5f311cf0c6a90a7a1ff6d8ceae32.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-24d9aa91daddc6fa0d6502169b37be1a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-021aa880f0e88bae0676f0a5095626fb.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-1a74592f4848ad4a5059c5e201ab8340.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-1fd651bf080caf570d5140580e4745db.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-68d76906c0f7ce6ddf07d28667d417db.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-6ec171a6b1994bfa939ce04a502c9571.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-7b9d32ef4bf6be734b1ce20aaff04c05.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ae2c33fb2e1fa287233aaf57adbc7b42.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b7d974059dbd0891e31c884fc19830b2.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-da7409058fc074fffca0c4fb3b63445c.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-4c4217092b2c45ab797370f50f0a5427.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-8e7e74f524ddbd496bf368dcd6921c17.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-687f22137b91ad9739349bdfd643da22.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-a4b808ad3a08b65e23b3754d3981dce1.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-c893791810da852fa65c46b955f75456.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-2967298987b988c671d9974f6117c9c5.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-67b8f8e7b5aaab719f5a515c3fce2238.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-9f0226d5e4946328821c32f3a525639f.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-125bfcb45457f558f174d0fffa48d5da.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-7c21c4a83a472b8a492f2ca5380dd3ca.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-894fbf558534f425b30d42ae77025ed3.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-a9f9efa8ea51f8b02388f0a447744f70.js", "/adhan-home-app/staging/_expo/static/js/web/__common-cf44ef0847a5dd0eeee418c5a5186185.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-79702679094d5dec4e1b973bae5fc107.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-d6013b02967af0870c70545557d39326.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-f886a30de9cb6e5daad3ee61fdf466da.js", "/adhan-home-app/staging/_expo/static/js/web/account-3855bf927446e07410e4b543b890ef80.js", "/adhan-home-app/staging/_expo/static/js/web/adab-f84d612e2ee2ed88e6dbc62a5d3bcf77.js", "/adhan-home-app/staging/_expo/static/js/web/admin-966db26a1879b5345e6f85aa4650fb89.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-2e2d6394a081896e3cbb6daaca616fc3.js", "/adhan-home-app/staging/_expo/static/js/web/ask-566e94973d4d080bb01ba53872404a3c.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-24855169a7b97c78c247f2fbad0e2611.js", "/adhan-home-app/staging/_expo/static/js/web/book-93af6520331a0068c9c6562acb379a85.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-fb0412baed4064ba35eae8785ced638e.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-eb76c253a2103edfb0eefd3334f6859c.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-35899c5f334dc119877cc2c263377f5c.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-f0351cb31478e98829d6e67a93893494.js", "/adhan-home-app/staging/_expo/static/js/web/check-8e3bf78960dce0a33cdbee0f74e62160.js", "/adhan-home-app/staging/_expo/static/js/web/claim-cecbdecbf5b2aed611e351e235b93e0c.js", "/adhan-home-app/staging/_expo/static/js/web/collections-a8eb983c4ba812878fe99054ce5c5e0a.js", "/adhan-home-app/staging/_expo/static/js/web/companions-4878dbcdb8189aeb3fdcf870fbe74869.js", "/adhan-home-app/staging/_expo/static/js/web/consent-fd6d6581f115a0759c31f0aa1232e2f0.js", "/adhan-home-app/staging/_expo/static/js/web/costs-4226d1035bd26a38ad17e05bc86d2ead.js", "/adhan-home-app/staging/_expo/static/js/web/dates-0e2bedb8d4d95bf92f19e3c7cea854e1.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-b3b4646dbc15c1f63804fc7ebc63ba59.js", "/adhan-home-app/staging/_expo/static/js/web/discover-a3a63345e81305501cdda21e755358ee.js", "/adhan-home-app/staging/_expo/static/js/web/duas-174c3c4fcad53f36a71c25360da73c68.js", "/adhan-home-app/staging/_expo/static/js/web/edit-93021d347df15e9d4e99dc6a6b46fafa.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-3e097c5a38f24477f2b09f0d938d7a6d.js", "/adhan-home-app/staging/_expo/static/js/web/entry-60a1a7ecb74051bdc1b3cd9a2cd72aa6.js", "/adhan-home-app/staging/_expo/static/js/web/events-52929d250fd81c0d747c8cbab3823c3a.js", "/adhan-home-app/staging/_expo/static/js/web/explore-17b1f6dd3702b689e915d2f06e7c5745.js", "/adhan-home-app/staging/_expo/static/js/web/features-c07c1b8e003f4eaa04a7e0dd4e8aa080.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-5923e002f2bf03c8eb4ceb43cc96aaef.js", "/adhan-home-app/staging/_expo/static/js/web/flights-f66a65178cbdc9a344e827de1815f455.js", "/adhan-home-app/staging/_expo/static/js/web/food-9ed2858b1c62f1c7600f3e9f02fad5f5.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-458850bbd8c7f17f6da9defa6b50a9b0.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-68797a4810c05de7370860c728504d82.js", "/adhan-home-app/staging/_expo/static/js/web/french-f0dad3a5008222cfc06e9a7c6d364551.js", "/adhan-home-app/staging/_expo/static/js/web/german-43b2e00c29dae0e381bfb529b65fce19.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-04a20c963365a1bed1d2d791a499838e.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-723ddff38943e95b1aa1566690b4cdcf.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-f5b2df587b228833de4c0aa1dc733443.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-01d3c9b5b4bdc07e65324c16a0d4cbbe.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-b506d6ff494e7db8ed66eb32fc417486.js", "/adhan-home-app/staging/_expo/static/js/web/halal-105235b97af0262b1b09084ce253417d.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-6e38a5469ad8aaf77b4ed5649d9486dc.js", "/adhan-home-app/staging/_expo/static/js/web/heart-820434f34444914484cdd5cd6d3d416b.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-19c75642b352e257f149a3cff44fa726.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-acef5167291a967ea981fcae4f092bc2.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-24e05d32ed0960f1fc89b9f0313cccac.js", "/adhan-home-app/staging/_expo/static/js/web/history-2790d3def91346c0eae086922ffe2326.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-104149b7d4ca6ede0e8007be88dc61e7.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-8b43419e30f1d0f03dbad3d43df185b0.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-3887f5697e3e91c3488bd0e25d478835.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-c7f32b16177b2a57b622fae800ba2db3.js", "/adhan-home-app/staging/_expo/static/js/web/index-093bcb9de96d5cc638bb1031faebebd2.js", "/adhan-home-app/staging/_expo/static/js/web/index-0cbba1b0acc929474dca12de93ab13f1.js", "/adhan-home-app/staging/_expo/static/js/web/index-16562405aa3a83fb2d5208e05e99fd71.js", "/adhan-home-app/staging/_expo/static/js/web/index-1be76feca51995d9c621246289c2294f.js", "/adhan-home-app/staging/_expo/static/js/web/index-21df0b0f302f3ebeb3f0678726ab95ce.js", "/adhan-home-app/staging/_expo/static/js/web/index-2596f5e54d9588e3f08ddbd4b3f6ada2.js", "/adhan-home-app/staging/_expo/static/js/web/index-424b15bb42af0cccfba9f4a9d300af3b.js", "/adhan-home-app/staging/_expo/static/js/web/index-603f642cae9124ef2755d5342022d00d.js", "/adhan-home-app/staging/_expo/static/js/web/index-6613496f2186d98661686427c85004ba.js", "/adhan-home-app/staging/_expo/static/js/web/index-7003bf4a5e270fc1446cbf0a6f7672dc.js", "/adhan-home-app/staging/_expo/static/js/web/index-728246a72a9139913fa0ad6cdf96e045.js", "/adhan-home-app/staging/_expo/static/js/web/index-770d6bff37460d22f29c4448df9a44cf.js", "/adhan-home-app/staging/_expo/static/js/web/index-7b0804192982b2078988c0ce54535b87.js", "/adhan-home-app/staging/_expo/static/js/web/index-a46a1e4f6a20d04f87020383797767bb.js", "/adhan-home-app/staging/_expo/static/js/web/index-b420f3a7ed2f246c8c79007d20cb7bbf.js", "/adhan-home-app/staging/_expo/static/js/web/index-c1ad88e97376eb661d1302cee76e6457.js", "/adhan-home-app/staging/_expo/static/js/web/index-c8fdf53231d5b9c521c61b471f6d5fd7.js", "/adhan-home-app/staging/_expo/static/js/web/index-cdd5a099baa90f9b49e5b4abcb5e44af.js", "/adhan-home-app/staging/_expo/static/js/web/index-d3fb6895a4f52bbfc1f2188543fe1b32.js", "/adhan-home-app/staging/_expo/static/js/web/index-e2552c44502a93781dc392f46307fdda.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-cc7239bbc4a8e7db56cd5f5060949996.js", "/adhan-home-app/staging/_expo/static/js/web/install-1570996039e5a401c6ebc021bfb3ccb7.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-6b40e6ecf809f27cc1acdbbd01544375.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-4b0621db15216f6c26390f22d9d48119.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-6b77ac82defedae92967ba5a9804cb5c.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-cee6a2395e75421e65de024dd4f01c34.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-74375f61378d9830ab6436386b71671b.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-193aa85f6a00432a5ff9733b9461f962.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-f992d3f3c773a602b52e296c89cf8fcb.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-1bce663be1278fd0e28623bafe4fffc1.js", "/adhan-home-app/staging/_expo/static/js/web/kids-0e5c1cf703386e8b13a664c72ab530ce.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-5c4cb1b388fd32d41777ea5fbf6110d7.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-f7bfbb0fd6da1c0030e80cfa5a34d230.js", "/adhan-home-app/staging/_expo/static/js/web/korean-c9a0dddd7e63eef603182e9412a4619b.js", "/adhan-home-app/staging/_expo/static/js/web/learn-e76c4b97ce7e18981c0ddb53947063e2.js", "/adhan-home-app/staging/_expo/static/js/web/library-a8279b3fed7187d97033672f6b9746af.js", "/adhan-home-app/staging/_expo/static/js/web/live-78cb21d912bec309429624337afa10c1.js", "/adhan-home-app/staging/_expo/static/js/web/location-2d41f8be777e0fce5621cb754c43277f.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-ec30676a3d1c6b16b207b2d472776556.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-6db85eb3d61626d51fbbc95717526131.js", "/adhan-home-app/staging/_expo/static/js/web/me-cc795822a5005570da3c22d68cd2ef62.js", "/adhan-home-app/staging/_expo/static/js/web/method-1e304bc02d9e562f813dfa14497834a2.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-f062ae196f0bc0bc3e7e4acccc41b38b.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-5c646de2aa51acc83e14f0a079a88d74.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-f0e0851dd34cf00a4b5d51c6a0836e8b.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-da3fe986d2f3d37ce61f95a0e78b87f9.js", "/adhan-home-app/staging/_expo/static/js/web/names-dd7a0a3454607bdc0c9ad5b6751c1a77.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-7e4e27370a9372ca91940fca5d0dd64f.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-a273abbae57d0901abca28f3f013640b.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-4d052db6bc1a4739392a4367098ff9df.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-a5f540788229de151d14f1b628208f5e.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-7b2de1e321a709eafa9c30025f9bd2eb.js", "/adhan-home-app/staging/_expo/static/js/web/packing-1f2526398b473b87a3780f3ed1d15cf6.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-c6f2cb00e763c022f92fd4a185c47d5c.js", "/adhan-home-app/staging/_expo/static/js/web/persian-3adbe608e8c0530a1b6c74a319b94c63.js", "/adhan-home-app/staging/_expo/static/js/web/placement-20a4e83f883021fae46eddea029fb07d.js", "/adhan-home-app/staging/_expo/static/js/web/placement-d50e77523f024dddeaebfdbc645cbb03.js", "/adhan-home-app/staging/_expo/static/js/web/places-b90a3929680e2d0e559d36c6b4e388df.js", "/adhan-home-app/staging/_expo/static/js/web/plan-2c8c5886cca5bcd98aceff9d852bba97.js", "/adhan-home-app/staging/_expo/static/js/web/plan-f635bd76575a50ff8478ac488f5ce339.js", "/adhan-home-app/staging/_expo/static/js/web/plans-685ab66a54854fe68c4611bd7b802124.js", "/adhan-home-app/staging/_expo/static/js/web/player-9b61a342e103cf87333999c7e76ed69e.js", "/adhan-home-app/staging/_expo/static/js/web/practice-e29e6b437df2b818b3e3a2dba44d5ba1.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-6aab8c1ccfd082931ec988177b9c981f.js", "/adhan-home-app/staging/_expo/static/js/web/premium-a8c4a31336d316cea929ab0682f1f048.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-1795e79887fbf53dbd1c8e814a677d1b.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-a826060cd4a19093656f87818691dffa.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-b86065688a5cd555d6a845144221d988.js", "/adhan-home-app/staging/_expo/static/js/web/protection-20838e3e74c68b376754deb6109a66cd.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-5043cef9f029c54395585b7052ccf738.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-7c146e364b59e7390ccb3eaa6232c6f6.js", "/adhan-home-app/staging/_expo/static/js/web/questions-693b47f72072866f18fea16309c5df7b.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-557618079c14eaf8ba9b1e204c3b5aef.js", "/adhan-home-app/staging/_expo/static/js/web/quran-c42f2ee4b59cadea7b9ad8beb76724c3.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-2b12b6f9816068458b106a553f49d31a.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-1a0b0b6d240152b8abd6651555c1155c.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-85378c79f8d9196fc31875708d9e7826.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-6485973ee8b122522145b642a6066287.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-e95499372a7a4d17db87640af646f7af.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-fe6242a08ecc0fe054127893a6c61d76.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-e8c369d3dd5f08b12a8412e90ab7bd69.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-5e4578c06c2ce7762b018f0906e52f28.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-920b77a42cf1c9a972252e152c40f767.js", "/adhan-home-app/staging/_expo/static/js/web/record-35bd45d50039afadc8c3007192bbf60d.js", "/adhan-home-app/staging/_expo/static/js/web/relief-54156d6e4f3ba7bd3b52ed825cf6d610.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-68d366fb5d4bd7812275164c529197ca.js", "/adhan-home-app/staging/_expo/static/js/web/salah-40645bac5e3f8563a6ba7999d6b41cfd.js", "/adhan-home-app/staging/_expo/static/js/web/saved-e88d5b73515c8517149e4c90fe7c6bf2.js", "/adhan-home-app/staging/_expo/static/js/web/search-05b52d7ad854bd7594d35f88eb3c90c5.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-66330b5c94664c3738d77d1e01f5ff86.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-9f3adc28885ded27b07112c6b1010335.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-dff7cea2dc43bde16b79f71e07f6af5a.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-3d59c61ea94c037b8f3596a0d45e4393.js", "/adhan-home-app/staging/_expo/static/js/web/settings-7f37b562c748adaf5e0a931fe0a875cb.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-a85f940c8e3004a91d44e899ff8fd6ed.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-a6b7540d10d6c466b6257b007739ab87.js", "/adhan-home-app/staging/_expo/static/js/web/signs-778b980f41a0b6015ed7b4b1582024af.js", "/adhan-home-app/staging/_expo/static/js/web/sira-64bdba3325578d6f1ff59c9ab6bda7c4.js", "/adhan-home-app/staging/_expo/static/js/web/sources-ad800cbca2d6c56d7653f2ebbd6d018f.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-3b555b6f69d484f3097ec35921a9cd05.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-e9ae207c9d5ffc0f8c1214dd34fe3d28.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-e5009a02557d96de19d36552fbd79f0a.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-9688d9a6b1fe9265256320fda00816a2.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-ef08b3b8736b79d885e91a2f57844c71.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-ea3268ab8e792f34ec72c011e17a5eae.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-136122e8383f5daafacc2d81b70ce130.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-a8d4183c4ccbc05cc069f01d2d8da927.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-c782535e97982d6eac84be933e45fa14.js", "/adhan-home-app/staging/_expo/static/js/web/ten-49b71750e51fba4b238c5adef943c907.js", "/adhan-home-app/staging/_expo/static/js/web/terms-b02db4b56121072ca2e856efa6006f38.js", "/adhan-home-app/staging/_expo/static/js/web/today-75538de8a13b155c03d30ea48e2763f6.js", "/adhan-home-app/staging/_expo/static/js/web/tour-77eb84f081e4feacf4f527fa396bd7ba.js", "/adhan-home-app/staging/_expo/static/js/web/travel-a801ebb89132bb802abf8feed3eb86a2.js", "/adhan-home-app/staging/_expo/static/js/web/trip-46c74b225c1635c548810a8b6cec8bf0.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-acb75388c3043d3a35c12ce79f055c69.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-60641f88350a43e46f648f82084cff77.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-7988c18584d6f8183f6c0d964d103e5e.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-8334ac8098859504a0088cc89851a687.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-d01afef7d97ff6698bbef348f23b18bf.js", "/adhan-home-app/staging/_expo/static/js/web/visa-75c5a58928edc333db11226a3c0fe0a0.js", "/adhan-home-app/staging/_expo/static/js/web/voice-9ca2dfa07ba00544a78327712ac74950.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-b8124d3fbd7352fe8cf1912a6df72b45.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-8271f7f157027d3a9685a35fdff6e812.js", "/adhan-home-app/staging/_expo/static/js/web/women-a2a25f0fd90ad28dd21f088841c6ec01.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-19323714ec7b40150ba816a440605329.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-af3c0160262e838fb0a8f500aeae7443.js"];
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
