// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v168-rc24';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-dd59ec7555e8410298346956e0dd5432.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-88aa310ea0fa2eef920701c9d80a8244.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-04c477da0bf103f82a9b51b19514721e.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-7b4d2b23036ef65815034a43b28efd43.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-9b5261eef1b9156631b302b603511777.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2349826c923557d08c7b68f21e7b9fe0.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2a90ed69460c849e4a2d1dea1e58ca29.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-4786b1557c878aefb3d947cfcbe4cfe1.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-6fdc88560282589607c69f6dbf01c4dd.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ae7fa9753dfc24a3f0e6bad66d0b8b0d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b259a8465cf22c41e49e4f4368da6adb.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b5372a757a35cd453f278467c539d891.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c4797b65ecb6ffd17ae506ce97fd7649.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-d016528f46e695b94ef15f7037276f72.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-54a5e9f4d688782c798451237ed2e43b.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-e7eaa49b153fc2960afd1f8598187035.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-2b7e27003a4a08a61e8e9d02309bdfd4.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-d8e7ebf85503955cf9c55027bd848caa.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-752a17908ad63e54eaceda49686f4394.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-6ffdce908ade152bb88faaac268fa867.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-98b3143a38fa652826b3abd60f9c5684.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-541c353f80bcbd5a4616b831bd20dec6.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-1adbed71f24ce41443959a1de7721256.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-30a1de3655c8e44e1b51bb0f75da8711.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-4bb017baf4c4da2f83a165735ad0aef3.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-916599b6553f375b3e1adb3df264c1b5.js", "/adhan-home-app/staging/_expo/static/js/web/__common-4678419b066e589abe9bce2dbd3af856.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-02d8e9bf984093b38cada4c0d4ffb1f7.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-d7b109ba95d5ce67657151424afef5c9.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-f111efc1e2da3342541541bf3c6ffb4b.js", "/adhan-home-app/staging/_expo/static/js/web/account-c9f5d347e92054dd1cd04cb94e2a1b85.js", "/adhan-home-app/staging/_expo/static/js/web/adab-2902f5f90bddf0f3f3a13973337412ac.js", "/adhan-home-app/staging/_expo/static/js/web/admin-b95fb1f687bfc125c4fff90697729c24.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-37eb53c17db6bc114235d8272a70c6c0.js", "/adhan-home-app/staging/_expo/static/js/web/ask-acff453eaf4b2cec25cd0dd5ee049317.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-5895cc95cbabece194b1232ac604495b.js", "/adhan-home-app/staging/_expo/static/js/web/book-775aa28327aa7b6bb36722baa3ffdda5.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-9a2dea0875c2cd67bf277385ea9722af.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-ea3946583b09da2ccea2326da09dd625.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-caa8b875e586f74ee3228b875878eb9f.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-28e64f8a20824effda4f9cc22556d596.js", "/adhan-home-app/staging/_expo/static/js/web/check-6a9e2c232dfe53003b55b1d96f4ee460.js", "/adhan-home-app/staging/_expo/static/js/web/claim-0261c7884aa793f25209c00cbb59d7ef.js", "/adhan-home-app/staging/_expo/static/js/web/collections-7c3bc5c8a051fe40e5dd5c466d7883c7.js", "/adhan-home-app/staging/_expo/static/js/web/companions-546c1907b40e721b51504ecc44d859a6.js", "/adhan-home-app/staging/_expo/static/js/web/consent-3d1b55e52a4550df769882e77accd693.js", "/adhan-home-app/staging/_expo/static/js/web/costs-3253a4f59dd4aa9aa8186d33c96f5fe5.js", "/adhan-home-app/staging/_expo/static/js/web/dates-6efcf04955420253c974726262b3ce45.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-26ff81c048652e6f602d859db07e1800.js", "/adhan-home-app/staging/_expo/static/js/web/discover-41b252705fe6946a927eb180caedffc9.js", "/adhan-home-app/staging/_expo/static/js/web/duas-25f51212475915ab60fab150b94dffb1.js", "/adhan-home-app/staging/_expo/static/js/web/edit-a866086bc92acaf68a793f312fb1bd70.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-13157d819a6ddc3c25bbdc309010862c.js", "/adhan-home-app/staging/_expo/static/js/web/entry-eeb99ab93beb6db1b8b1e5268557a0e9.js", "/adhan-home-app/staging/_expo/static/js/web/events-80e7b60285664fe1d5839eeb146417ca.js", "/adhan-home-app/staging/_expo/static/js/web/explore-93e3f1638ae6f1a5620958eb272275ad.js", "/adhan-home-app/staging/_expo/static/js/web/features-7c9b2abba3777ca6cb5f2060c1c08b21.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-bfe676edcb6a353c660a6ebee436c228.js", "/adhan-home-app/staging/_expo/static/js/web/flights-971a992d00d54990d4df02cec11d375e.js", "/adhan-home-app/staging/_expo/static/js/web/food-a54d44ac5a403bd77a57a1f4dab9a43f.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-ca21f487f37be72e5d2623da967b7aed.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-93774aa1cd829c5f32af34caaac7f211.js", "/adhan-home-app/staging/_expo/static/js/web/french-cd31e24fb19259c2c9497975e2c58a55.js", "/adhan-home-app/staging/_expo/static/js/web/german-364e4d2c4d1c2c5f5aa87e0e0ce07171.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-68edeb35bcbce132692e2bc8f0f30b86.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-dfd9443f85f6ba041675a278a3d63dbb.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-c429bc4a6a6169797cf8493887d1e3b9.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-210867ccd8882a5dd190a67c1c485a87.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-70a056dbfbe36e42ddffa28282a08744.js", "/adhan-home-app/staging/_expo/static/js/web/halal-b327c9a081aa544b22ededfd4d44863b.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-3d5c3ff038e89a6376f1cae088231320.js", "/adhan-home-app/staging/_expo/static/js/web/heart-a692dce22ba0a4885c1012c05269adf3.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-a8d504e37be8c6d50a3ed19a86a8c260.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-4217689d30d3901f2c27ef5285d6ca16.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-8b251eac7a6ec90387443b2014ea116e.js", "/adhan-home-app/staging/_expo/static/js/web/history-ad98064f4a8b46a2c22026ec3468f9ed.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-e34fba9a596dfb71d48f67b941a873db.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-900fd14cfa5ed163154de783b6a8c65e.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-80df46209ec59a67d2f6c9e811591c65.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-9ba3be3ba99f7320b79e2278ac311bb9.js", "/adhan-home-app/staging/_expo/static/js/web/index-02e679e443cf7c6cd0d947fda6f98d6c.js", "/adhan-home-app/staging/_expo/static/js/web/index-060da92ec9b0c5233da27f614f4cb132.js", "/adhan-home-app/staging/_expo/static/js/web/index-1a52edf51ce14c7a942c82077ca44b0d.js", "/adhan-home-app/staging/_expo/static/js/web/index-1e983762f5c6c52a66a31708cdbb4e39.js", "/adhan-home-app/staging/_expo/static/js/web/index-2b990c24e5cad59f0a4d35cbd64d4aaa.js", "/adhan-home-app/staging/_expo/static/js/web/index-3b14aab2a70e399cd3ae0ca05f5441c0.js", "/adhan-home-app/staging/_expo/static/js/web/index-5f7a1cfd7319d241334d97b50703bcd6.js", "/adhan-home-app/staging/_expo/static/js/web/index-6728fd4e51114ee96fcc9e3d15959817.js", "/adhan-home-app/staging/_expo/static/js/web/index-6a797e434973d43bae54a34245b0329e.js", "/adhan-home-app/staging/_expo/static/js/web/index-78d434d0ca4cf6890bfec9128d4302ba.js", "/adhan-home-app/staging/_expo/static/js/web/index-7a44dd0e6968cdf96d53b04882ae9b85.js", "/adhan-home-app/staging/_expo/static/js/web/index-7f9825c5f397ce48dfcfb5d18b39d6a2.js", "/adhan-home-app/staging/_expo/static/js/web/index-801eb518637f3e2cdae9a246c63523b1.js", "/adhan-home-app/staging/_expo/static/js/web/index-8c4ce6cea0f6cea67d44cfe1ad409dc3.js", "/adhan-home-app/staging/_expo/static/js/web/index-a15e1cbaae72016b6feae74e3e7064ea.js", "/adhan-home-app/staging/_expo/static/js/web/index-ab334db0bbb56dce23a7e79cd453a70c.js", "/adhan-home-app/staging/_expo/static/js/web/index-d070dc7703e31cb29daf2375afa625de.js", "/adhan-home-app/staging/_expo/static/js/web/index-e2df8d8d91c76f55faefe164621494c1.js", "/adhan-home-app/staging/_expo/static/js/web/index-f997bea4b79587aa834d2ca95fe62756.js", "/adhan-home-app/staging/_expo/static/js/web/index-fc8857dc540de609843f67954ad2cf05.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-1590f0096b057fb70ede63ba4fc291ba.js", "/adhan-home-app/staging/_expo/static/js/web/install-486dc2ab2717c62379d4a605b3e478a9.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-7d5f5e1ed31570ef206e423503c2ccb8.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-f3f2034e7d528b9779e841b703cd49cb.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-c4bda3d28300871eb23d14373e4ec6da.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-d58a6edb784314dd0141cd3ecef8cb21.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-2574079bc4a9fb43fd067136427a8341.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-f94dd25268c334e5a044371f2bc8c9a7.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-f252d4b43cd0d74cd25a2fa9bfee00af.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-6ab5aa0b3619184878aee0db431fac20.js", "/adhan-home-app/staging/_expo/static/js/web/kids-530f868d15d61e5cd807723acfb8ebba.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-031a04403a714cf5ccc0ceca8ce6e485.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-50b6e5c64b0a6374d6929d89f4e08678.js", "/adhan-home-app/staging/_expo/static/js/web/korean-54c011fb1c1b626f30bc34c069f266ea.js", "/adhan-home-app/staging/_expo/static/js/web/learn-dd39372ce36cc1b1b5be2a657991bc84.js", "/adhan-home-app/staging/_expo/static/js/web/library-e5261a590a57ecd99c5c6d43da6356df.js", "/adhan-home-app/staging/_expo/static/js/web/live-661e4b57e1b65954993b1dc29b76187e.js", "/adhan-home-app/staging/_expo/static/js/web/location-d61b7f36be0ae421760a3b51f685672f.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-a67110da2d9b365a08e94bbe1529bcfc.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-4d4029a877c73cde3456427d5bdeafa1.js", "/adhan-home-app/staging/_expo/static/js/web/me-23bd19ca48f3b81bfd5cb869895916f5.js", "/adhan-home-app/staging/_expo/static/js/web/method-23e98315b2ee840859ffdee3eddb3246.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-cbd535bd12d5a48c72787cc629fdbbcc.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-b614ee27dd774a20af0293ac21931403.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-fb1356b0eb130e4cb7a5e9966c1ae0ca.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-66210f3a96c7fbb2edbe41f1d3dc1390.js", "/adhan-home-app/staging/_expo/static/js/web/names-728167418441323c9bc3df35407e14d8.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-6e39f00aed4d91a8c4253f7469fa22c3.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-fc0820f5a80670c7ceb990684adba953.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-be9ed3362e12d13b36a2011fa1e3bb94.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-8edf1c0e013fd8ab98988895936af828.js", "/adhan-home-app/staging/_expo/static/js/web/packing-f1f4074b56d68a1b4e6e20a50de95764.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-8490c77d07e221795a9400a50638266e.js", "/adhan-home-app/staging/_expo/static/js/web/persian-0820a9608502ee1688c63ae1f5006454.js", "/adhan-home-app/staging/_expo/static/js/web/placement-43b93310d2b4b3368199c8eea1783af1.js", "/adhan-home-app/staging/_expo/static/js/web/placement-e1b877a55436d0a6a02c1aeed527aa55.js", "/adhan-home-app/staging/_expo/static/js/web/places-c2ba1888d53656595412654014cd184a.js", "/adhan-home-app/staging/_expo/static/js/web/plan-d593beb02d1f4ee87bd7daeec9d00d14.js", "/adhan-home-app/staging/_expo/static/js/web/plan-ea309448f13d56f7f54e71d7e3a9d545.js", "/adhan-home-app/staging/_expo/static/js/web/plans-2d48248fd5bdb57341b653257bc42b62.js", "/adhan-home-app/staging/_expo/static/js/web/player-cee0a0137a628538f22d638358c9a9c6.js", "/adhan-home-app/staging/_expo/static/js/web/practice-a642322579d631cbddbb35434624a1ca.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-4523697f59ae7f1951a6693b7ce3eb8a.js", "/adhan-home-app/staging/_expo/static/js/web/premium-f9dfceaa222cc6a79d688b9e051a05ce.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-68e4b5193f0f49b331154dab45e1f2ca.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-29747ebafa2a4627d320bbcfc631cd3d.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-5691da41b2491881e3ca4acbb8d70cbc.js", "/adhan-home-app/staging/_expo/static/js/web/protection-b748587f8c6e35fc3fbcefc86471f418.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-ef446b433614bb23ca02d4c4cd1a714e.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-5f99b4381d7c54a4ea498292bb8549b9.js", "/adhan-home-app/staging/_expo/static/js/web/questions-5887b8a5118d9ea39a3262e698903575.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-21bfae5e4285d7375e738d5675ce0b22.js", "/adhan-home-app/staging/_expo/static/js/web/quran-91dbd598c2f987fad8bacfd73d45542b.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-6392013ab966ccdc9cc08c49aea1a7a9.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-9a778b9347a039df187be260b24506b5.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-7934beee286fa93eecf963b324636c4e.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-f4803d8197ba00900c8ffb33a5c301ff.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-3c58f9087d91582ed3a1574ab90830fe.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-0255b18bd019ca48815e342bff95f63b.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-001747ce313330aa01a2dc2ceca51186.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-2263e237629c5c8c680439dbeab9b88b.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-ed108a5b55d57032fc9063f2deb42bfc.js", "/adhan-home-app/staging/_expo/static/js/web/record-9e210af6cdd4f398712813d4a7cf697e.js", "/adhan-home-app/staging/_expo/static/js/web/relief-7344c7965ab49888e7fdfaac6aa7e1e1.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-179e504e73f39820f1489ebf8bc1d756.js", "/adhan-home-app/staging/_expo/static/js/web/salah-ae57a3897587d056b3ee0a32d392c636.js", "/adhan-home-app/staging/_expo/static/js/web/saved-a28b8b57986a105116889bf82673dfc4.js", "/adhan-home-app/staging/_expo/static/js/web/search-75d9bd7baf53174be421ba9479a77c53.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-58b7acbe47bfb2f9b84652688e48c338.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-20b32f020709f756bf864c6c49811020.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-97a98d6b1c85612a3b7cb77526cfab88.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-40e998eeca8149ba8df7a7e63d0ee4d7.js", "/adhan-home-app/staging/_expo/static/js/web/settings-a46fddbae8caf4e93d141211547e61b0.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-f96bd794e15dfc0fbe45d683ba710435.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-3a1f4295b2a01fb12328db8d250bb3df.js", "/adhan-home-app/staging/_expo/static/js/web/signs-bb8ff9b03274d1ed9a740e168695ee78.js", "/adhan-home-app/staging/_expo/static/js/web/sira-440b18e3a1b96aa260d8fcf1c67c6354.js", "/adhan-home-app/staging/_expo/static/js/web/sources-e4b298aa762a921657410aeb950e8104.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-175d6e979e4d7b1c6f6c7c0cef931b7b.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-69c05c64135286a05fa4b311bbb73d16.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-5b272c0c4d800d0c23a1089e5dedda7e.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-b653eed9722673c064a72d39d04b6a8e.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-90bab7cbccf03071c7f7ecd197b1453a.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-7ab9e6d4ef32c1778569aedd78006139.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-977abc7a2ca3c996d60d1d4cb4a6e597.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-7b8011c4ba67c5f2412902e5c62ce336.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-b20a3c68d10b964857056c2668168504.js", "/adhan-home-app/staging/_expo/static/js/web/ten-bc219b4293676b5e47be25d3e37647bd.js", "/adhan-home-app/staging/_expo/static/js/web/terms-0b4bc556b98c8fed69d66c96339630ce.js", "/adhan-home-app/staging/_expo/static/js/web/today-79ccf20b3568520bcca7509b946ddb7b.js", "/adhan-home-app/staging/_expo/static/js/web/tour-9ea9cb13b84fa48b1e884264b4c7bef6.js", "/adhan-home-app/staging/_expo/static/js/web/travel-5177f955391e3bb2cb4d88e9cdef3431.js", "/adhan-home-app/staging/_expo/static/js/web/trip-0ac2980a97d533865c02bb32a17ede12.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-1d605fe1a0e2efd33deb54ee8bb1460b.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-29075eb62ed7313b8e722f03f2194f08.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-e22253f84cef0ca10904ef324c061ea6.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-0cf7f84afed4d0901c32727668eaa392.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-b2694d7ba45bbfd6a1966c1f7a8d561e.js", "/adhan-home-app/staging/_expo/static/js/web/visa-aeb52cbaeb8d48285ffa6f31ee067347.js", "/adhan-home-app/staging/_expo/static/js/web/voice-b0c4ce0725c021602cf28c8fc730cfbd.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-9ed86c875e8d8c408d93da5f8edf79b0.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-698c2b944d9f24a8394887172fc37176.js", "/adhan-home-app/staging/_expo/static/js/web/women-f689ba78bb594b923f01245fc0cb47d8.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-5e20ea0a25d3725eba7802cf0830b4c4.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-723d81ba1fa30c6876b11f4a5a265205.js"];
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
