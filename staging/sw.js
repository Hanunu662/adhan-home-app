// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v168-rc22';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-dd59ec7555e8410298346956e0dd5432.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-049aa152894e4a12822e626e592750a9.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-04c477da0bf103f82a9b51b19514721e.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-7b4d2b23036ef65815034a43b28efd43.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-9b5261eef1b9156631b302b603511777.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2349826c923557d08c7b68f21e7b9fe0.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2a90ed69460c849e4a2d1dea1e58ca29.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-4786b1557c878aefb3d947cfcbe4cfe1.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-6fdc88560282589607c69f6dbf01c4dd.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ae7fa9753dfc24a3f0e6bad66d0b8b0d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b259a8465cf22c41e49e4f4368da6adb.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b5372a757a35cd453f278467c539d891.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c4797b65ecb6ffd17ae506ce97fd7649.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-d016528f46e695b94ef15f7037276f72.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-54a5e9f4d688782c798451237ed2e43b.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-e7eaa49b153fc2960afd1f8598187035.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-2b7e27003a4a08a61e8e9d02309bdfd4.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-d8e7ebf85503955cf9c55027bd848caa.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-752a17908ad63e54eaceda49686f4394.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-6ffdce908ade152bb88faaac268fa867.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-98b3143a38fa652826b3abd60f9c5684.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-541c353f80bcbd5a4616b831bd20dec6.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-1adbed71f24ce41443959a1de7721256.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-30a1de3655c8e44e1b51bb0f75da8711.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-4bb017baf4c4da2f83a165735ad0aef3.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-916599b6553f375b3e1adb3df264c1b5.js", "/adhan-home-app/staging/_expo/static/js/web/__common-2b7b0a42e1c8f250af918bb7076547d6.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-02d8e9bf984093b38cada4c0d4ffb1f7.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-d7b109ba95d5ce67657151424afef5c9.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-f111efc1e2da3342541541bf3c6ffb4b.js", "/adhan-home-app/staging/_expo/static/js/web/account-c9f5d347e92054dd1cd04cb94e2a1b85.js", "/adhan-home-app/staging/_expo/static/js/web/adab-fb09e60d5a9795bfc63604f48040f9a9.js", "/adhan-home-app/staging/_expo/static/js/web/admin-b95fb1f687bfc125c4fff90697729c24.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-3baf6598d9b20818cca4f5a9d6335082.js", "/adhan-home-app/staging/_expo/static/js/web/ask-acff453eaf4b2cec25cd0dd5ee049317.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-39886b2fc6d3e802c69873006697c10b.js", "/adhan-home-app/staging/_expo/static/js/web/book-775aa28327aa7b6bb36722baa3ffdda5.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-33d1f5a49d21ca2084ca47ab8b4b125f.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-ea3946583b09da2ccea2326da09dd625.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-7cb1e1d38f3c3f5364d257dc6151a216.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-354ae1da48d562b70b45542a725ba027.js", "/adhan-home-app/staging/_expo/static/js/web/check-6a9e2c232dfe53003b55b1d96f4ee460.js", "/adhan-home-app/staging/_expo/static/js/web/claim-0261c7884aa793f25209c00cbb59d7ef.js", "/adhan-home-app/staging/_expo/static/js/web/collections-7c3bc5c8a051fe40e5dd5c466d7883c7.js", "/adhan-home-app/staging/_expo/static/js/web/companions-75362f639e7ee2897890e301192dcc3c.js", "/adhan-home-app/staging/_expo/static/js/web/consent-3d1b55e52a4550df769882e77accd693.js", "/adhan-home-app/staging/_expo/static/js/web/costs-3253a4f59dd4aa9aa8186d33c96f5fe5.js", "/adhan-home-app/staging/_expo/static/js/web/dates-6efcf04955420253c974726262b3ce45.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-26ff81c048652e6f602d859db07e1800.js", "/adhan-home-app/staging/_expo/static/js/web/discover-41b252705fe6946a927eb180caedffc9.js", "/adhan-home-app/staging/_expo/static/js/web/duas-25f51212475915ab60fab150b94dffb1.js", "/adhan-home-app/staging/_expo/static/js/web/edit-a866086bc92acaf68a793f312fb1bd70.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-13157d819a6ddc3c25bbdc309010862c.js", "/adhan-home-app/staging/_expo/static/js/web/entry-7f3464cbd544fda1fbc5bae5e95a453d.js", "/adhan-home-app/staging/_expo/static/js/web/events-80e7b60285664fe1d5839eeb146417ca.js", "/adhan-home-app/staging/_expo/static/js/web/explore-93e3f1638ae6f1a5620958eb272275ad.js", "/adhan-home-app/staging/_expo/static/js/web/features-7c9b2abba3777ca6cb5f2060c1c08b21.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-bfe676edcb6a353c660a6ebee436c228.js", "/adhan-home-app/staging/_expo/static/js/web/flights-971a992d00d54990d4df02cec11d375e.js", "/adhan-home-app/staging/_expo/static/js/web/food-ab513eed156b2f9b1324a0a73ea6718e.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-0922f62b1d4363a18e20e19df32150a0.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-93774aa1cd829c5f32af34caaac7f211.js", "/adhan-home-app/staging/_expo/static/js/web/french-1181a45e5aed736601ddd686cb9cf9f1.js", "/adhan-home-app/staging/_expo/static/js/web/german-dc80d479dbaa5df0119a9068bc774685.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-180fa10bf3fcc38e6f23fd7a596c68bd.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-dfd9443f85f6ba041675a278a3d63dbb.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-83e0c1868087e38f77fab022f298bd2b.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-16013cdf9d360076b7f94c4c545a2b02.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-210867ccd8882a5dd190a67c1c485a87.js", "/adhan-home-app/staging/_expo/static/js/web/halal-b327c9a081aa544b22ededfd4d44863b.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-6c4ca548dadeb9673f76a79bf1c5e36a.js", "/adhan-home-app/staging/_expo/static/js/web/heart-9bf714c7520899f03dad6b0cc698839b.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-56918e163449c071f93b8e21c9db4de4.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-42eba7fce6fe07eba7eb4d57406dec93.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-8b251eac7a6ec90387443b2014ea116e.js", "/adhan-home-app/staging/_expo/static/js/web/history-5af29fdee6aedfcdcf24be2c5c4c188b.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-6bf43f4ff71ba156a116bb9b78615be4.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-7c15c525e331e01f94f7868db2dcc05c.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-80df46209ec59a67d2f6c9e811591c65.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-9ba3be3ba99f7320b79e2278ac311bb9.js", "/adhan-home-app/staging/_expo/static/js/web/index-02e679e443cf7c6cd0d947fda6f98d6c.js", "/adhan-home-app/staging/_expo/static/js/web/index-05dcce193536d2ebbf5e454f280ee9a4.js", "/adhan-home-app/staging/_expo/static/js/web/index-060da92ec9b0c5233da27f614f4cb132.js", "/adhan-home-app/staging/_expo/static/js/web/index-1a52edf51ce14c7a942c82077ca44b0d.js", "/adhan-home-app/staging/_expo/static/js/web/index-1e983762f5c6c52a66a31708cdbb4e39.js", "/adhan-home-app/staging/_expo/static/js/web/index-2b990c24e5cad59f0a4d35cbd64d4aaa.js", "/adhan-home-app/staging/_expo/static/js/web/index-3b14aab2a70e399cd3ae0ca05f5441c0.js", "/adhan-home-app/staging/_expo/static/js/web/index-5f7a1cfd7319d241334d97b50703bcd6.js", "/adhan-home-app/staging/_expo/static/js/web/index-6728fd4e51114ee96fcc9e3d15959817.js", "/adhan-home-app/staging/_expo/static/js/web/index-6a797e434973d43bae54a34245b0329e.js", "/adhan-home-app/staging/_expo/static/js/web/index-78d434d0ca4cf6890bfec9128d4302ba.js", "/adhan-home-app/staging/_expo/static/js/web/index-7a44dd0e6968cdf96d53b04882ae9b85.js", "/adhan-home-app/staging/_expo/static/js/web/index-801eb518637f3e2cdae9a246c63523b1.js", "/adhan-home-app/staging/_expo/static/js/web/index-8c4ce6cea0f6cea67d44cfe1ad409dc3.js", "/adhan-home-app/staging/_expo/static/js/web/index-a15e1cbaae72016b6feae74e3e7064ea.js", "/adhan-home-app/staging/_expo/static/js/web/index-ab334db0bbb56dce23a7e79cd453a70c.js", "/adhan-home-app/staging/_expo/static/js/web/index-d070dc7703e31cb29daf2375afa625de.js", "/adhan-home-app/staging/_expo/static/js/web/index-e2df8d8d91c76f55faefe164621494c1.js", "/adhan-home-app/staging/_expo/static/js/web/index-f997bea4b79587aa834d2ca95fe62756.js", "/adhan-home-app/staging/_expo/static/js/web/index-fc8857dc540de609843f67954ad2cf05.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-77d51e14519e692c105e74a0159ade51.js", "/adhan-home-app/staging/_expo/static/js/web/install-486dc2ab2717c62379d4a605b3e478a9.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-7d5f5e1ed31570ef206e423503c2ccb8.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-1bda2457cede9ab8d4b710c2aad36711.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-c4bda3d28300871eb23d14373e4ec6da.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-a20b1154c3f8b0f24a30d055a835f7d4.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-eb2698dbb88986f214bba3210f47e8bf.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-f94dd25268c334e5a044371f2bc8c9a7.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-77c28de1dfcfbabcbb746c5500bfd1dc.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-f99e38d5e1c779a52030721c0f9f6ed0.js", "/adhan-home-app/staging/_expo/static/js/web/kids-0f176842b59f914906f59a32e9cb55d4.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-ce5533c8b9c9a8f53bc38d8588ca5cd4.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-fff0f65b7438751ace72c5f951e50fa4.js", "/adhan-home-app/staging/_expo/static/js/web/korean-d33f83950cac0783048608a1f6172ad0.js", "/adhan-home-app/staging/_expo/static/js/web/learn-dd39372ce36cc1b1b5be2a657991bc84.js", "/adhan-home-app/staging/_expo/static/js/web/library-e5261a590a57ecd99c5c6d43da6356df.js", "/adhan-home-app/staging/_expo/static/js/web/live-661e4b57e1b65954993b1dc29b76187e.js", "/adhan-home-app/staging/_expo/static/js/web/location-d61b7f36be0ae421760a3b51f685672f.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-70335e37bd2f7ba0be6b0d682d4146d1.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-32b8a64dc70f95a34a415beb3961a4f1.js", "/adhan-home-app/staging/_expo/static/js/web/me-23bd19ca48f3b81bfd5cb869895916f5.js", "/adhan-home-app/staging/_expo/static/js/web/method-23e98315b2ee840859ffdee3eddb3246.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-cbd535bd12d5a48c72787cc629fdbbcc.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-b614ee27dd774a20af0293ac21931403.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-5d7c5273b5130ce23979124fa35f193b.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-150a12951dbf64573a2bb4e1bad88d77.js", "/adhan-home-app/staging/_expo/static/js/web/names-d4a96dba247b0b2ddd61c9867bf3d717.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-de9883cfab4795d8fed2784a89e55fae.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-1bd7c2eccd47c66f01c3d7eb957eb666.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-be9ed3362e12d13b36a2011fa1e3bb94.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-8edf1c0e013fd8ab98988895936af828.js", "/adhan-home-app/staging/_expo/static/js/web/packing-f1f4074b56d68a1b4e6e20a50de95764.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-838f36f3261f0f655e33920243c0f6a8.js", "/adhan-home-app/staging/_expo/static/js/web/persian-d04e7d1d5a1cba2e3bc257d792eed8c2.js", "/adhan-home-app/staging/_expo/static/js/web/placement-43b93310d2b4b3368199c8eea1783af1.js", "/adhan-home-app/staging/_expo/static/js/web/placement-e1b877a55436d0a6a02c1aeed527aa55.js", "/adhan-home-app/staging/_expo/static/js/web/places-c2ba1888d53656595412654014cd184a.js", "/adhan-home-app/staging/_expo/static/js/web/plan-d593beb02d1f4ee87bd7daeec9d00d14.js", "/adhan-home-app/staging/_expo/static/js/web/plan-ea309448f13d56f7f54e71d7e3a9d545.js", "/adhan-home-app/staging/_expo/static/js/web/plans-2d48248fd5bdb57341b653257bc42b62.js", "/adhan-home-app/staging/_expo/static/js/web/player-cee0a0137a628538f22d638358c9a9c6.js", "/adhan-home-app/staging/_expo/static/js/web/practice-a642322579d631cbddbb35434624a1ca.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-4523697f59ae7f1951a6693b7ce3eb8a.js", "/adhan-home-app/staging/_expo/static/js/web/premium-f9dfceaa222cc6a79d688b9e051a05ce.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-68e4b5193f0f49b331154dab45e1f2ca.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-26cc099b48ed56f843d5b932b0c120ec.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-5691da41b2491881e3ca4acbb8d70cbc.js", "/adhan-home-app/staging/_expo/static/js/web/protection-f7983c93dc2854573c37e37b0d4806fa.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-9ac7dc20a4e78bb79a633841b1933e39.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-5f99b4381d7c54a4ea498292bb8549b9.js", "/adhan-home-app/staging/_expo/static/js/web/questions-efaddf9be68d7dd5c80733d6f25aba80.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-21bfae5e4285d7375e738d5675ce0b22.js", "/adhan-home-app/staging/_expo/static/js/web/quran-91dbd598c2f987fad8bacfd73d45542b.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-6392013ab966ccdc9cc08c49aea1a7a9.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-9a778b9347a039df187be260b24506b5.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-7934beee286fa93eecf963b324636c4e.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-f4803d8197ba00900c8ffb33a5c301ff.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-8ab80e7748f4d0ebbe32c756c3dd27df.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-9fab33e0f21c60a428c679e411a27829.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-0e977d1d707de640be94c8a17a199a20.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-aee9fd051321225e5b7bc1a716889e45.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-ed108a5b55d57032fc9063f2deb42bfc.js", "/adhan-home-app/staging/_expo/static/js/web/record-9e210af6cdd4f398712813d4a7cf697e.js", "/adhan-home-app/staging/_expo/static/js/web/relief-08a51d4c3e98b224e014d14657006377.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-aed2a75bd4c793ed881b29fa0ecaf737.js", "/adhan-home-app/staging/_expo/static/js/web/salah-4bbe671b0456ba82a2e2e8a66646a247.js", "/adhan-home-app/staging/_expo/static/js/web/saved-a28b8b57986a105116889bf82673dfc4.js", "/adhan-home-app/staging/_expo/static/js/web/search-75d9bd7baf53174be421ba9479a77c53.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-58b7acbe47bfb2f9b84652688e48c338.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-ceb63321b74ec16d1db8415421b5a7ad.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-6090a70c53790800be8177baafdd040d.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-40e998eeca8149ba8df7a7e63d0ee4d7.js", "/adhan-home-app/staging/_expo/static/js/web/settings-a46fddbae8caf4e93d141211547e61b0.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-e210b779aab54388c9a1603e387b3521.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-3a1f4295b2a01fb12328db8d250bb3df.js", "/adhan-home-app/staging/_expo/static/js/web/signs-0df27e4d71235a56b20b3b05655f9aea.js", "/adhan-home-app/staging/_expo/static/js/web/sira-440b18e3a1b96aa260d8fcf1c67c6354.js", "/adhan-home-app/staging/_expo/static/js/web/sources-e4b298aa762a921657410aeb950e8104.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-2bcc13a15665ac7c14a5baab68e62ee9.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-69c05c64135286a05fa4b311bbb73d16.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-d8c4b5f2dd059c8f6cd18e03554f612b.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-876bcff51541fc4828b99bfe3db57286.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-4300935fd36ebe1c956a52b60ce78746.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-2b33cf0b452b269ea0a8c36db8c4d589.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-903626cf2aa5c47223abcfd11b087a18.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-0ed58258f1c2a72de853f09d6c0d67a4.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-b20a3c68d10b964857056c2668168504.js", "/adhan-home-app/staging/_expo/static/js/web/ten-45eb65b1661ea76ccccc04f383ab5326.js", "/adhan-home-app/staging/_expo/static/js/web/terms-0b4bc556b98c8fed69d66c96339630ce.js", "/adhan-home-app/staging/_expo/static/js/web/today-79ccf20b3568520bcca7509b946ddb7b.js", "/adhan-home-app/staging/_expo/static/js/web/tour-9ea9cb13b84fa48b1e884264b4c7bef6.js", "/adhan-home-app/staging/_expo/static/js/web/travel-5177f955391e3bb2cb4d88e9cdef3431.js", "/adhan-home-app/staging/_expo/static/js/web/trip-0ac2980a97d533865c02bb32a17ede12.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-23b2d776a731f0dee85fa4f4572dacd7.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-1138a5f03decf24063e31c56412e9f14.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-e22253f84cef0ca10904ef324c061ea6.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-3836c8905f32a7bdd0374d54fa61f778.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-e07b6d7b8304945cef75a6492590586e.js", "/adhan-home-app/staging/_expo/static/js/web/visa-aeb52cbaeb8d48285ffa6f31ee067347.js", "/adhan-home-app/staging/_expo/static/js/web/voice-b0c4ce0725c021602cf28c8fc730cfbd.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-9ed86c875e8d8c408d93da5f8edf79b0.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-698c2b944d9f24a8394887172fc37176.js", "/adhan-home-app/staging/_expo/static/js/web/women-1023cd6baba99c5cfa7fe6d962e6e5e9.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-0a41d83f3a321cc165d2b7b9dc7ef2ac.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-723d81ba1fa30c6876b11f4a5a265205.js"];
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
