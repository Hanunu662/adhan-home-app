// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-preview-plus-v167';
const BASE = '/adhan-home-app/preview-plus';
const SHELL = [BASE + '/', BASE + '/manifest.webmanifest', BASE + '/icons/icon-192.png', BASE + '/icons/icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

// Hashed app files and fonts never change, so they live in their own cache that survives updates:
// after a new version only the files that actually changed are downloaded again.
const ASSETS = 'adhan-home-preview-plus-assets';
const KEEP_ASSETS = 300;

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      // Only old app shells. Saved books, voices and audio live in their own caches and must survive updates.
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('adhan-home-preview-plus-v') && k !== VERSION).map((k) => caches.delete(k))))
      // Old versions' files pile up; keep the newest few hundred.
      .then(() => caches.open(ASSETS))
      .then((c) => c.keys().then((reqs) => Promise.all(reqs.slice(0, Math.max(0, reqs.length - KEEP_ASSETS)).map((r) => c.delete(r)))))
      .then(() => self.clients.claim()),
  );
});

// Every screen's code, listed by the build. After the page asks (see index.html), the files not yet
// saved are fetched one at a time, so screens never opened still work offline later.
const CHUNKS = ["/adhan-home-app/preview-plus/_expo/static/js/web/+not-found-6710fcd818da6ed3fa6f61ba07318ca7.js", "/adhan-home-app/preview-plus/_expo/static/js/web/LeafletMap-fbaca4535eb497d0595f623ef2e6b713.js", "/adhan-home-app/preview-plus/_expo/static/js/web/[ch]-40067248e1a05e6f06fe9d553243efb5.js", "/adhan-home-app/preview-plus/_expo/static/js/web/[ch]-c2fd6385a487f1b45d151bef35dd70dd.js", "/adhan-home-app/preview-plus/_expo/static/js/web/[code]-96d30f78b772607281ba6ffc8d030550.js", "/adhan-home-app/preview-plus/_expo/static/js/web/[id]-05f180f29eb589d2f4c06f309f42a346.js", "/adhan-home-app/preview-plus/_expo/static/js/web/[id]-12157a77a63a13673e83b52639609330.js", "/adhan-home-app/preview-plus/_expo/static/js/web/[id]-1bd4c9d292418a94f5f200a9eb103c3f.js", "/adhan-home-app/preview-plus/_expo/static/js/web/[id]-63ab25f98ac2444ee7410075850d68ce.js", "/adhan-home-app/preview-plus/_expo/static/js/web/[id]-874ad04caf50036908e63cf4ceb743df.js", "/adhan-home-app/preview-plus/_expo/static/js/web/[id]-a514ef4bbf9300745627374cc93ec158.js", "/adhan-home-app/preview-plus/_expo/static/js/web/[id]-bfa21432e449a67eba6a65bdcdc24c82.js", "/adhan-home-app/preview-plus/_expo/static/js/web/[id]-d5a3d23544f6ec2a69508e2e66336c50.js", "/adhan-home-app/preview-plus/_expo/static/js/web/[id]-e4ac0ffc67c32acde8df9835c4a8509e.js", "/adhan-home-app/preview-plus/_expo/static/js/web/[key]-5463b92512e5d63e90559762880c2182.js", "/adhan-home-app/preview-plus/_expo/static/js/web/[kind]-fa8069e7554ad69153e485a121576e37.js", "/adhan-home-app/preview-plus/_expo/static/js/web/[lesson]-3d4c072f2789d88f386e540256eaec25.js", "/adhan-home-app/preview-plus/_expo/static/js/web/[lesson]-4154e43938b747ce62a154b9e1766df7.js", "/adhan-home-app/preview-plus/_expo/static/js/web/[n]-8f901b9b5e5174f8dfe5f92bc82f1f66.js", "/adhan-home-app/preview-plus/_expo/static/js/web/[page]-5359320d41073542aa95688d6cc5cb70.js", "/adhan-home-app/preview-plus/_expo/static/js/web/[page]-61728b744dfed3ab2bd577952441d32a.js", "/adhan-home-app/preview-plus/_expo/static/js/web/[set]-0e71cdef5ea412f1d713176ea78d36ee.js", "/adhan-home-app/preview-plus/_expo/static/js/web/[surah]-5d5a4ae35dc69314f4069b1ae52bd7cd.js", "/adhan-home-app/preview-plus/_expo/static/js/web/[surah]-621a27e134a9435d6257a578537ebb80.js", "/adhan-home-app/preview-plus/_expo/static/js/web/[surah]-666005b3ac67df0ff66196f67870c93d.js", "/adhan-home-app/preview-plus/_expo/static/js/web/[surah]-81d681ddd18db6a7528ebe72166d6552.js", "/adhan-home-app/preview-plus/_expo/static/js/web/__common-0447b316520d7c9448a6cc4f33e903e1.js", "/adhan-home-app/preview-plus/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/preview-plus/_expo/static/js/web/_layout-4c4c7f6a75b3ffbd58bb6a32a4db7015.js", "/adhan-home-app/preview-plus/_expo/static/js/web/_layout-dd5eb9b8febddfd91df70a7f4b2669f0.js", "/adhan-home-app/preview-plus/_expo/static/js/web/accessibility-2ebc5206ad93db4664a29810468da4f3.js", "/adhan-home-app/preview-plus/_expo/static/js/web/account-77d52d83155eae30b3debfc4a49cd9b2.js", "/adhan-home-app/preview-plus/_expo/static/js/web/adab-7d9007ff53277840d40a5fd474456b5d.js", "/adhan-home-app/preview-plus/_expo/static/js/web/admin-107605ee8e93a3b805c14f100c17dcce.js", "/adhan-home-app/preview-plus/_expo/static/js/web/aqidah-d9691721b8ba21c992faef5c480891ee.js", "/adhan-home-app/preview-plus/_expo/static/js/web/ask-9d1afa5324bf83cc40a286155933cc06.js", "/adhan-home-app/preview-plus/_expo/static/js/web/bengali-f0c6203735956258a976efcdd728c87e.js", "/adhan-home-app/preview-plus/_expo/static/js/web/book-2eecd00240aec1b0983a6223acb3b32f.js", "/adhan-home-app/preview-plus/_expo/static/js/web/bukhari-6a5c993150f615eed66cb17371cb7458.js", "/adhan-home-app/preview-plus/_expo/static/js/web/calendar-caea0ca5b208db6136ac29110767b81d.js", "/adhan-home-app/preview-plus/_expo/static/js/web/caliphs-61b0f752969b93ec80321f3ad62b23f9.js", "/adhan-home-app/preview-plus/_expo/static/js/web/caliphs2-c3d119da5da21b560db3397aae7229d7.js", "/adhan-home-app/preview-plus/_expo/static/js/web/check-2d0530cf4c83c356ebd9e22cf28d8dc1.js", "/adhan-home-app/preview-plus/_expo/static/js/web/claim-b356c190dbf60fef2901f3c1439dbf0b.js", "/adhan-home-app/preview-plus/_expo/static/js/web/collections-545d2bd225ffa16315421408b099dca2.js", "/adhan-home-app/preview-plus/_expo/static/js/web/companions-c3e9a6f1921865fd3cbf65c0529d7b4d.js", "/adhan-home-app/preview-plus/_expo/static/js/web/costs-c98ac46a314de34d06177770a2c9644b.js", "/adhan-home-app/preview-plus/_expo/static/js/web/dates-b545b50701ce0b81581a8919c35884ce.js", "/adhan-home-app/preview-plus/_expo/static/js/web/dialects-09a55e0eb5aeb49df5472acde86a8dd2.js", "/adhan-home-app/preview-plus/_expo/static/js/web/discover-28e2be4c3f0b1bdcd13898722657f913.js", "/adhan-home-app/preview-plus/_expo/static/js/web/duas-8abc808f71f9447b663fa7c7066483eb.js", "/adhan-home-app/preview-plus/_expo/static/js/web/edit-68fa738cc5255ae54999daf3828c750a.js", "/adhan-home-app/preview-plus/_expo/static/js/web/eleven-2012525c1367d15d4f9ab73b1b30c1e5.js", "/adhan-home-app/preview-plus/_expo/static/js/web/entry-ef38db9f0d50846949ab8cd1387eb61e.js", "/adhan-home-app/preview-plus/_expo/static/js/web/events-f313a3bc327d5f672ddac12876fc29fc.js", "/adhan-home-app/preview-plus/_expo/static/js/web/explore-3289dd2b1387cf49807d5447e9028ceb.js", "/adhan-home-app/preview-plus/_expo/static/js/web/features-789c2bfff63dd5af29515437517102b1.js", "/adhan-home-app/preview-plus/_expo/static/js/web/feedback-4179ce7c5becc7beb874e035579fb79d.js", "/adhan-home-app/preview-plus/_expo/static/js/web/flights-684089f3c6c3840256e5da5cc7461703.js", "/adhan-home-app/preview-plus/_expo/static/js/web/fourimams-79083c58827b3c10c45cde0d50431cab.js", "/adhan-home-app/preview-plus/_expo/static/js/web/free-books-1ec060eb665f7fc98c642390b1097d84.js", "/adhan-home-app/preview-plus/_expo/static/js/web/french-c35c64359cc2a1d04011ac89b13d2224.js", "/adhan-home-app/preview-plus/_expo/static/js/web/german-8a4efdd00f0a72f26618a580c92f1387.js", "/adhan-home-app/preview-plus/_expo/static/js/web/glyphs-2cb20466ec25f99457b2de5f6bd0370e.js", "/adhan-home-app/preview-plus/_expo/static/js/web/hadith-c1b62205d21284b027c04f9a992fe97c.js", "/adhan-home-app/preview-plus/_expo/static/js/web/hadithbooks-340042c28f28a9ed640a627b16110d3e.js", "/adhan-home-app/preview-plus/_expo/static/js/web/hajj-745e07791902aaf84bd6f9d9109156b4.js", "/adhan-home-app/preview-plus/_expo/static/js/web/hajj-d98bad219eecc4e768a375b0bee7004d.js", "/adhan-home-app/preview-plus/_expo/static/js/web/halal-1af617529b8e4192afa5c0c7174f9db0.js", "/adhan-home-app/preview-plus/_expo/static/js/web/halalmoney-0a89fb9d4126638ccbc58020f9a1f872.js", "/adhan-home-app/preview-plus/_expo/static/js/web/heart-41a8f823f82963f47d7235c351c7118c.js", "/adhan-home-app/preview-plus/_expo/static/js/web/hereafter-c3eef57433ed9e9107f417b7b0d28b7b.js", "/adhan-home-app/preview-plus/_expo/static/js/web/hindi-5a58c6238fe1c9bd26d97b75ac3646ec.js", "/adhan-home-app/preview-plus/_expo/static/js/web/hisn-fe90c7982656c910ceefbdb8ad8ac864.js", "/adhan-home-app/preview-plus/_expo/static/js/web/history-0192160dd46289018d5a0fcccf1730c0.js", "/adhan-home-app/preview-plus/_expo/static/js/web/holymasjids-51b8e755f0c0769e1d2afa4b2f2804fd.js", "/adhan-home-app/preview-plus/_expo/static/js/web/html2canvas-pro-6a7d75626c3dbb6274296cfa4f853b36.js", "/adhan-home-app/preview-plus/_expo/static/js/web/inbox-fe085cd3e80b07f4227e43ae3f81c4b6.js", "/adhan-home-app/preview-plus/_expo/static/js/web/index-07a82f52fcaf53ad997995b690032789.js", "/adhan-home-app/preview-plus/_expo/static/js/web/index-122c107f2184c2111f090ec414986365.js", "/adhan-home-app/preview-plus/_expo/static/js/web/index-14082371f7035b7707139446dc18ab7c.js", "/adhan-home-app/preview-plus/_expo/static/js/web/index-2baafa9f57b7b80fe5881809dac012b8.js", "/adhan-home-app/preview-plus/_expo/static/js/web/index-3916816adacabb4cbde55621018f0e7d.js", "/adhan-home-app/preview-plus/_expo/static/js/web/index-4f40fb23808f4e656260b34d2a93c854.js", "/adhan-home-app/preview-plus/_expo/static/js/web/index-717231d0809dea9273bd217000de2a7c.js", "/adhan-home-app/preview-plus/_expo/static/js/web/index-77196bc1c1b77a562d1f5e7d97764a5c.js", "/adhan-home-app/preview-plus/_expo/static/js/web/index-87bae5dbc5b39e90016010ffca87d5af.js", "/adhan-home-app/preview-plus/_expo/static/js/web/index-94b9516af00b9ac7c91caf46504030ea.js", "/adhan-home-app/preview-plus/_expo/static/js/web/index-9b238a8670734c69d82a9c12e08bbe1a.js", "/adhan-home-app/preview-plus/_expo/static/js/web/index-a0ee0d0b9c82fc603dfa89c1ff3a7209.js", "/adhan-home-app/preview-plus/_expo/static/js/web/index-a49c26fb7e1ff8bc8c8231cbd0634c46.js", "/adhan-home-app/preview-plus/_expo/static/js/web/index-a935cf489136fe567b9e18be5d167914.js", "/adhan-home-app/preview-plus/_expo/static/js/web/index-ae0f1bd12183b53224c40e5a219f925b.js", "/adhan-home-app/preview-plus/_expo/static/js/web/index-c1ed06b628f8628b024b5e12e1ebd3d2.js", "/adhan-home-app/preview-plus/_expo/static/js/web/index-c7224c2a5a564f0f69c84807a50aa21d.js", "/adhan-home-app/preview-plus/_expo/static/js/web/index-eeacc41b1aef1e27fe008b00f80ec44e.js", "/adhan-home-app/preview-plus/_expo/static/js/web/index-eedf76c78d8388973c85d1c989840020.js", "/adhan-home-app/preview-plus/_expo/static/js/web/index-fe7e1445316fbf4548a1c1f09483545c.js", "/adhan-home-app/preview-plus/_expo/static/js/web/indonesian-e8006f0dd12afd08ef992a777b047210.js", "/adhan-home-app/preview-plus/_expo/static/js/web/install-12ba2631f0a378fde0ca8088545e3ea1.js", "/adhan-home-app/preview-plus/_expo/static/js/web/integrations-4e2fd67b29204f4c2ebd9d04569956bb.js", "/adhan-home-app/preview-plus/_expo/static/js/web/islamicyear-7995c15d5b52acfc5468d5899ba7adcb.js", "/adhan-home-app/preview-plus/_expo/static/js/web/itinerary-4c48d4f2b764451bd23e88b2c21f5c6a.js", "/adhan-home-app/preview-plus/_expo/static/js/web/janazah-5b704f5bccebed8fffcb45a86b5b3807.js", "/adhan-home-app/preview-plus/_expo/static/js/web/kalimas-5aff0f447a0cae6a5ab0d04c9dba73d5.js", "/adhan-home-app/preview-plus/_expo/static/js/web/khutbahs-30d904f33f75bedcaa0e726578074f9a.js", "/adhan-home-app/preview-plus/_expo/static/js/web/khutbahs2-6176db2a4a2c2a457853a321e449f6ce.js", "/adhan-home-app/preview-plus/_expo/static/js/web/kids-cb5d6b2c00321e95461174270d022f1b.js", "/adhan-home-app/preview-plus/_expo/static/js/web/kidscompanions-a2c7d77f3daa10a67e6ecb854316c253.js", "/adhan-home-app/preview-plus/_expo/static/js/web/kidsprophets-f67a5195806e41cacb8da12d35695768.js", "/adhan-home-app/preview-plus/_expo/static/js/web/learn-be25560eecd48e0a2d36fce14e43875e.js", "/adhan-home-app/preview-plus/_expo/static/js/web/library-cb24e86e26266240fa432fd560ad84f2.js", "/adhan-home-app/preview-plus/_expo/static/js/web/live-d1e49c8e74fe1e03693a60f401ee4fb1.js", "/adhan-home-app/preview-plus/_expo/static/js/web/location-9dba727c434543a8d2e669325568e0fc.js", "/adhan-home-app/preview-plus/_expo/static/js/web/marriage-49d1dce33d5b22e184b3b638f4748fe0.js", "/adhan-home-app/preview-plus/_expo/static/js/web/me-6c4a63debbe7bb7f524ce0e7000ea1aa.js", "/adhan-home-app/preview-plus/_expo/static/js/web/method-998d6793e35977a2b9404f8ccc18f688.js", "/adhan-home-app/preview-plus/_expo/static/js/web/mictest-8c4ab0e17e06a6463b151065932c578f.js", "/adhan-home-app/preview-plus/_expo/static/js/web/mosques-bd8584fe960fd59cfe717a4a963c4d5a.js", "/adhan-home-app/preview-plus/_expo/static/js/web/mothers-a35c15e5206a087e3ef7d9ce13619bea.js", "/adhan-home-app/preview-plus/_expo/static/js/web/muslim-6cd63c00798a04a8300db550d6bf1f07.js", "/adhan-home-app/preview-plus/_expo/static/js/web/names-9553f84f102716fc2eb49da50c8266f8.js", "/adhan-home-app/preview-plus/_expo/static/js/web/nawawi-6197653572af057bdebebb28838cb9b1.js", "/adhan-home-app/preview-plus/_expo/static/js/web/newmuslim-307f415587591f3748787975280a4fe0.js", "/adhan-home-app/preview-plus/_expo/static/js/web/notifications-e69e5be6a293090d3dc628ca537f8baf.js", "/adhan-home-app/preview-plus/_expo/static/js/web/organizer-a2f6c590e34b98f98ddc62943e485332.js", "/adhan-home-app/preview-plus/_expo/static/js/web/packing-bb4da6a83d366a4dae48c10b48134260.js", "/adhan-home-app/preview-plus/_expo/static/js/web/parenting-53b6751e7d01e8a87ddbba94c81e976f.js", "/adhan-home-app/preview-plus/_expo/static/js/web/persian-46b0dfd7ff4709b7f3079a26eb25ad62.js", "/adhan-home-app/preview-plus/_expo/static/js/web/placement-62e8303c6a165ad07e21b60aeadfaa01.js", "/adhan-home-app/preview-plus/_expo/static/js/web/placement-baa7fa42fe0ca27f0c0aa426c18bd270.js", "/adhan-home-app/preview-plus/_expo/static/js/web/places-c33daa5b67f32d9cab57971a90a3b131.js", "/adhan-home-app/preview-plus/_expo/static/js/web/plan-8109ee7905ae92e15d42e426f83b2504.js", "/adhan-home-app/preview-plus/_expo/static/js/web/plan-a6e7c12cc128eaaed63d11a8cff5c827.js", "/adhan-home-app/preview-plus/_expo/static/js/web/plans-a2ad89f376185a933414aaca1402e393.js", "/adhan-home-app/preview-plus/_expo/static/js/web/player-7a4e83e1595801dc287c347b2e8ee898.js", "/adhan-home-app/preview-plus/_expo/static/js/web/practice-18b0f48905b5c4a3fdf1de4ebf041c49.js", "/adhan-home-app/preview-plus/_expo/static/js/web/preferences-438c3d1752870fde5f3bab7b05450f8f.js", "/adhan-home-app/preview-plus/_expo/static/js/web/premium-cc7609dbbd88bee56d1183a188e3ccd5.js", "/adhan-home-app/preview-plus/_expo/static/js/web/privacy-a42d425e26edd439d4693cb6fea70aa7.js", "/adhan-home-app/preview-plus/_expo/static/js/web/prophets-a8ab24dba90a48833ec18f1cb554c9ce.js", "/adhan-home-app/preview-plus/_expo/static/js/web/prophets-caeffba8746c84807228c68f6ca6d563.js", "/adhan-home-app/preview-plus/_expo/static/js/web/protection-514fbf1169c9ebd6bb7136afe299eee3.js", "/adhan-home-app/preview-plus/_expo/static/js/web/punjabi-66db2398a15dd1656340be1da7a9e395.js", "/adhan-home-app/preview-plus/_expo/static/js/web/qibla-94c1bcfb541162b6e8cc73ef1becddf0.js", "/adhan-home-app/preview-plus/_expo/static/js/web/questions-cbe99a41a2d567710c50dc0ebe5f12d3.js", "/adhan-home-app/preview-plus/_expo/static/js/web/quiz-d64fc8734722cf4aff5167147336be71.js", "/adhan-home-app/preview-plus/_expo/static/js/web/quran-4bb987428ca65f22bac19683d6cad3ec.js", "/adhan-home-app/preview-plus/_expo/static/js/web/quran-downloads-ba957175f8d488fdd21cd525541cf82e.js", "/adhan-home-app/preview-plus/_expo/static/js/web/quran-history-6b5da6ca2a2b3beeb21a3e955a37bd73.js", "/adhan-home-app/preview-plus/_expo/static/js/web/quran-reminders-70657a26f0bf1f33452baa08490ca0f1.js", "/adhan-home-app/preview-plus/_expo/static/js/web/quran-search-62dc3c6011072ca824fed1c66ab08ea0.js", "/adhan-home-app/preview-plus/_expo/static/js/web/quranduas-8d72c8a9a5dc2fbd821b18da375a1b0c.js", "/adhan-home-app/preview-plus/_expo/static/js/web/quranhistory-615b909ad58f32811032019742b67051.js", "/adhan-home-app/preview-plus/_expo/static/js/web/quranstories-67bfb2b496151742f2a7e43339672c53.js", "/adhan-home-app/preview-plus/_expo/static/js/web/ramadan-56f04947b14e2165cdb37d52ca0219f6.js", "/adhan-home-app/preview-plus/_expo/static/js/web/ramadan-c3fb6d6cabaf205ec56b360e0958c99f.js", "/adhan-home-app/preview-plus/_expo/static/js/web/record-d1d40d08381e7c24d51bf65cd858cb3a.js", "/adhan-home-app/preview-plus/_expo/static/js/web/relief-68c094528a1152cfabeb1193ab3ceabc.js", "/adhan-home-app/preview-plus/_expo/static/js/web/repentance-761bb7b723e24f284d54aff863081424.js", "/adhan-home-app/preview-plus/_expo/static/js/web/salah-a14ee150ac1ef9b5b67ee20e2890c264.js", "/adhan-home-app/preview-plus/_expo/static/js/web/saved-428b8bac40c0b7410fe8fe0176605334.js", "/adhan-home-app/preview-plus/_expo/static/js/web/search-df6ecd5f361f2e732efbd3fdef3a57c5.js", "/adhan-home-app/preview-plus/_expo/static/js/web/seerah-7eb92f37c33ea47dea707bec6c97cb4b.js", "/adhan-home-app/preview-plus/_expo/static/js/web/seerah1-204853f35c811e2de3b180d2cc4abd03.js", "/adhan-home-app/preview-plus/_expo/static/js/web/seerah2-548a1701d2130bfe22285df9d578963c.js", "/adhan-home-app/preview-plus/_expo/static/js/web/selftest-f634efd2b26fa5873ada4a371a06f432.js", "/adhan-home-app/preview-plus/_expo/static/js/web/settings-e1b23791311086befbcb26f4268b1e29.js", "/adhan-home-app/preview-plus/_expo/static/js/web/sheikhs-6fbd854b8921f50eb3d29501ce48fe6b.js", "/adhan-home-app/preview-plus/_expo/static/js/web/signs-3b3d1af520a21a1c892d3d723226ead8.js", "/adhan-home-app/preview-plus/_expo/static/js/web/sira-f8d22699a87ebbee32f20cc26414de64.js", "/adhan-home-app/preview-plus/_expo/static/js/web/sources-c7a993ceb0dce9cea47322401f1ddf5e.js", "/adhan-home-app/preview-plus/_expo/static/js/web/spanish-c6893193043f583ef6e2b54300a29f22.js", "/adhan-home-app/preview-plus/_expo/static/js/web/speakers-feae32c1fd3207a594e88b0aae16262f.js", "/adhan-home-app/preview-plus/_expo/static/js/web/sunnahday-3eb7464e9b17663f6fcaa903b8fd8370.js", "/adhan-home-app/preview-plus/_expo/static/js/web/surahs-87faf1785951e0095ca7cee5bd256bbd.js", "/adhan-home-app/preview-plus/_expo/static/js/web/tabiin-a4e2c7a48b2c10f39da351b6e4779826.js", "/adhan-home-app/preview-plus/_expo/static/js/web/tafsir-ae13bd58c306ebfc8fac4864e75cad6f.js", "/adhan-home-app/preview-plus/_expo/static/js/web/tafsir2-cbbfe830fd787f945f4680d71e1d7d54.js", "/adhan-home-app/preview-plus/_expo/static/js/web/tajweed-76dcb17a3a60f7df108a091528e266f4.js", "/adhan-home-app/preview-plus/_expo/static/js/web/tasbih-50c41e083718cf8ef48d3b334871d9a7.js", "/adhan-home-app/preview-plus/_expo/static/js/web/ten-7f56209ee20e7c1abec665277bbaefac.js", "/adhan-home-app/preview-plus/_expo/static/js/web/terms-4feda559274528377d2781fc85a3d9f4.js", "/adhan-home-app/preview-plus/_expo/static/js/web/today-3be357c1e6405cb4da0fe0f4de0cfb3c.js", "/adhan-home-app/preview-plus/_expo/static/js/web/tour-742968b834153afdb8725be517f535b5.js", "/adhan-home-app/preview-plus/_expo/static/js/web/travel-f087d9418c752109b13f2e0772817294.js", "/adhan-home-app/preview-plus/_expo/static/js/web/trip-ea09bcd74f758ff3483c857830e70dcd.js", "/adhan-home-app/preview-plus/_expo/static/js/web/trip-planner-0dbaff7d1ea6d3340029717f53820f90.js", "/adhan-home-app/preview-plus/_expo/static/js/web/turkish-80026d51c676087913c8a5fd7f5a5f51.js", "/adhan-home-app/preview-plus/_expo/static/js/web/tutor-3554b473226bf634481520252bec97b1.js", "/adhan-home-app/preview-plus/_expo/static/js/web/unseen-5a1fe5ff1d86a4eed45d1bb82b65124b.js", "/adhan-home-app/preview-plus/_expo/static/js/web/urdu-dbbe04789d2c80a361816831de552401.js", "/adhan-home-app/preview-plus/_expo/static/js/web/visa-5e882ad25c8f79a4982d4dc49e50fb6e.js", "/adhan-home-app/preview-plus/_expo/static/js/web/voice-c52a6ce40d41c365a338e53caf39197c.js", "/adhan-home-app/preview-plus/_expo/static/js/web/wallpapers-d572de0f3002a207c4bea9894ddbe09f.js", "/adhan-home-app/preview-plus/_expo/static/js/web/welcome-d49fb37a7ee96aa07aeb69efdaf44012.js", "/adhan-home-app/preview-plus/_expo/static/js/web/women-4027f8946c609a850677135236e818d8.js", "/adhan-home-app/preview-plus/_expo/static/js/web/zakat-3a9cb478edd0007921c8525ac1cbd757.js", "/adhan-home-app/preview-plus/_expo/static/js/web/zakat-cb449558f0f1d40c5569f75d0484b1ca.js"];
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
