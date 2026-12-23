// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v185-186-rc5';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-dfd60faaff4e72b1201f102ad54cc8c5.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-c146945e721f10b803c7a1f0928b24fa.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-d390016612d216b2334e4b49b2823e80.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-f3dc87389360a4b94f2dec7d5106a384.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-fc17a48c6b922a9790c323fd185b5727.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-1c5bf0ed2ec3658562d574091abb50e3.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-32cfab4f083c18a5ff8814740c256dbb.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-457b16fd323b67de8f78dc183b76d07f.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-46f6d6cbfede12aaa71be04ef3662c84.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-5fcabf8a65caa7f14313a17d1a996fe0.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-7fa78bb778b11441deb3948b141904b8.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-88f99881fe4e70ec7b7aa20687fd53c4.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-8ac5eee60c6e43032b3bd94225157a12.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-8d033c42818355518236dd1ed3d85f86.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-964b4c63c049850fad992ba292c8df0a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a1ff9adab13cc4ca02d1dd3421c0f956.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ccfaab614e69d1c3a6ea1067753d5538.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ff26e1e6542f84f2d020ad5e9ff6e4fa.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-db97926e436d931c11c6d137715eb47e.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-ef0d55d3b6e435406e1e4cc7a6ccd263.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-75965144e1e32b62cf305144ddb36aee.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-cbe0c69a7e6d3cc4bd327b91d772bee3.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-3219c8948bc841831664fbbc888ff41e.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-3076acd1d5f4ffb41b406b257d13253e.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-4f39393c46b7de1f9c4a3797cf6126ca.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-fddd9bc117799942b75433adf86f5eff.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-2fe6e4e9afab6f97fc35450234aa7f71.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-44581a8414233c871e67b90c9d05f89a.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-54275d6ca388aae259720cfd7abc0b43.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-71dad39b23abc876d9a682e4b51bac4b.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-7b5f78cce235f90752bb1624ef76e823.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-8b26194e9f69eb8df153d8b56243fc6d.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-bd65d2c170e9b4e103b2ea296869208d.js", "/adhan-home-app/staging/_expo/static/js/web/[track]-d18f47bce0a5f283665cb50d2bd0ee17.js", "/adhan-home-app/staging/_expo/static/js/web/__common-ec98b4861bc843b7dd6f65ba5117bdda.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-87bcc9f8edaa45b80bbf9b0abae8c2dd.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-9a2f7aa34f7f04fea78ae7230594d66a.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-9b780f0218a801a956dbc8e591938235.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-8be8a770f85129c675777852a1d30c67.js", "/adhan-home-app/staging/_expo/static/js/web/account-8cc9cd17cf060b61e619ed7922488c46.js", "/adhan-home-app/staging/_expo/static/js/web/adab-50dca912b744d4671ef80c7b1ac53d47.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-now-309f421e205e0c338ed3265c5e4310b6.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-b5306b78cc506ec7cf99c158d658b4e0.js", "/adhan-home-app/staging/_expo/static/js/web/admin-dfc693cc6cd540d373a27c4e7c69d1df.js", "/adhan-home-app/staging/_expo/static/js/web/app-lock-d982736324f01b6a3966e4a8de434882.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-fcbaed5abf2e0a6f912c77ba1834caab.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-e910f63243df06b7fce63aa2ee6e788d.js", "/adhan-home-app/staging/_expo/static/js/web/ask-769c34c9d89fb75e822978f29ab80a12.js", "/adhan-home-app/staging/_expo/static/js/web/audiobook-e8bf7e93d7f696cef04b03a9c1525967.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-70d61df211c87fb8fec984bdd28aaf32.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-b1b1d47a5cbd8fc21c6ba5ef7da258ef.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-fcdfcbc9ddeaf9d4b7b32348343987ba.js", "/adhan-home-app/staging/_expo/static/js/web/book-933fc5d402e9dee68af5fa2c7faf8979.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-e50179f1041f2f17cba4081338bea503.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-b3e9782125043623fb1144f8dd8b3560.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-d479e59230e2833098332f0501fd058c.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-4a390b68df5a23b92fe2d041608594f8.js", "/adhan-home-app/staging/_expo/static/js/web/cards-e87cb671604bef85512bc4bad5622622.js", "/adhan-home-app/staging/_expo/static/js/web/character-b04257e40be347aa96470da6a9a5e6ca.js", "/adhan-home-app/staging/_expo/static/js/web/chat-47a3833ef8b5540b9a11f609a370276b.js", "/adhan-home-app/staging/_expo/static/js/web/chat-767f57cac640c0a87a94c930bc073f8b.js", "/adhan-home-app/staging/_expo/static/js/web/check-4c93092bf8107360a85946d818172ee2.js", "/adhan-home-app/staging/_expo/static/js/web/claim-9bc195ec0d68ba58e9f05b370a9e56db.js", "/adhan-home-app/staging/_expo/static/js/web/collections-a1256817ccdbf10e7f361367ac1c88c3.js", "/adhan-home-app/staging/_expo/static/js/web/companions-d3a40f7496e217fced5356a9cadd709f.js", "/adhan-home-app/staging/_expo/static/js/web/consent-bcac514642969272ff8d13fa1ebf7b88.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-4f83c03cc8cd16dbd6d2fa9c515fb00d.js", "/adhan-home-app/staging/_expo/static/js/web/costs-7e8af52b9ac8f3a5f0398f4eb18df442.js", "/adhan-home-app/staging/_expo/static/js/web/counter-a022c29aa9494490e179c672235c7907.js", "/adhan-home-app/staging/_expo/static/js/web/dates-81d460e93d6a312dfb90d01104d67706.js", "/adhan-home-app/staging/_expo/static/js/web/detective-cddf0ce6dd8efb8fce5dbf6fa02d811e.js", "/adhan-home-app/staging/_expo/static/js/web/device-tests-514cdc4bdd401ce806696ee74ebd4c01.js", "/adhan-home-app/staging/_expo/static/js/web/dialect-ea5329b720794fcb4c5fa09f45b857b3.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-c37b78a281956fcf5f5d06f6f7fa6eec.js", "/adhan-home-app/staging/_expo/static/js/web/discover-fd96810d5f8ae73fdb8a2bba8259cce4.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-21dddff2973c0fa68d8c71742319fa21.js", "/adhan-home-app/staging/_expo/static/js/web/duas-3193ede86df50dee45bc2a170c9ecbd2.js", "/adhan-home-app/staging/_expo/static/js/web/edit-0504d0b2d3b70a4b695a4cc932b3114b.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-10ff485cd0d1b8889656d521aa128ddb.js", "/adhan-home-app/staging/_expo/static/js/web/entry-c402af86708c6d294b4e273e8203c81d.js", "/adhan-home-app/staging/_expo/static/js/web/events-a013445c259bb2beea8ae79be4858e33.js", "/adhan-home-app/staging/_expo/static/js/web/explore-e3c3efb0d243068e4fc0853cb4b848f3.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-2de9c0fc678d16cd511a4e80d25cf92d.js", "/adhan-home-app/staging/_expo/static/js/web/features-ff1fc58d03534f2ddf06a33a22247319.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-8d36e12c924795f9edd895f3a877b2cf.js", "/adhan-home-app/staging/_expo/static/js/web/flights-ce8cd5ea1bcc3c108c9e9bbb67632496.js", "/adhan-home-app/staging/_expo/static/js/web/focus-971541d04c5c49e99a0b9b1cb84dcaeb.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-3a3aa529d80203ac576d5a7910de356b.js", "/adhan-home-app/staging/_expo/static/js/web/food-1f72631f272ca80f19721138d185c7b9.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-e1cacc7b8c0aef8491314e4092b1279f.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-152689e5f83f06ea3ef657c1bd7ae420.js", "/adhan-home-app/staging/_expo/static/js/web/french-7cd73280ec173f6e58fd5631e83b366f.js", "/adhan-home-app/staging/_expo/static/js/web/garden-9f0313fe7fa520167f9b3757f08804c6.js", "/adhan-home-app/staging/_expo/static/js/web/german-7858de92ef657344c5659aeb2f034bd0.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-92c8c26c46652586c1ab85ff4ba2fd77.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-69250f550b1565e55a44ea8cdf28d308.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-lists-53c683f07364f8f646dfaa1ff3cb01ac.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-5d982fc358da3b33ed873c9003f5093f.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-42bc22057221941dc903870c2832509d.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-c002d693942067d6465fcfe8bb8b8d23.js", "/adhan-home-app/staging/_expo/static/js/web/halal-e9d39ab4a128e7f72882b3d4ad2b7187.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-0190d0eed7e8a6618aad4122e89a2b39.js", "/adhan-home-app/staging/_expo/static/js/web/heart-2c0f6a4038c1a7a6199ded7aaeab67ea.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-b65699fc546840b1ad9178fb960736ce.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-a6d4a0dc11a7afffe4fd04b8bffc086d.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-adeb56b5a03b750ccd77ae7e65eb49f6.js", "/adhan-home-app/staging/_expo/static/js/web/history-1a5ff25a544320e0fc8e5759231243da.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-e905595ca4e6594ca89548842be56fe9.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-aab19281b2b77627fea514da9ce27147.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-7689816400575e1eb4a52095b7fc292f.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-c59bb0bee24cd72b749bf43925c81d52.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-4e1c179bf07738ea544f85030a43f74b.js", "/adhan-home-app/staging/_expo/static/js/web/index-041ab990d162114ae702864f72a7db95.js", "/adhan-home-app/staging/_expo/static/js/web/index-05fb4b1b60f9c7f95c7f60f10758e4b2.js", "/adhan-home-app/staging/_expo/static/js/web/index-11ed8ba9181a5f181d65b25634eac776.js", "/adhan-home-app/staging/_expo/static/js/web/index-276862462ab5a95c8fc55b6d17a53a41.js", "/adhan-home-app/staging/_expo/static/js/web/index-29786033684b153d6af5d1df70d523fd.js", "/adhan-home-app/staging/_expo/static/js/web/index-2a40ba45f430405045191ddf4c2301c1.js", "/adhan-home-app/staging/_expo/static/js/web/index-2ab10d6158f76a5205015fa0fee7134d.js", "/adhan-home-app/staging/_expo/static/js/web/index-2d5e8b1554244ecd4cc6b8fa2934c098.js", "/adhan-home-app/staging/_expo/static/js/web/index-31e162fa5f67abe3fa39d5aa48b2ce9d.js", "/adhan-home-app/staging/_expo/static/js/web/index-4cb7dcc1c692f38f8e3c42c2e05bdd38.js", "/adhan-home-app/staging/_expo/static/js/web/index-5b6d2f6b33ecf57fc5c14dda5eaa7670.js", "/adhan-home-app/staging/_expo/static/js/web/index-6320bc72ae7d12769c24610438fc16ac.js", "/adhan-home-app/staging/_expo/static/js/web/index-7c982af634809e09735da42ed9261d67.js", "/adhan-home-app/staging/_expo/static/js/web/index-812c05a1e11afe23192667461140d78b.js", "/adhan-home-app/staging/_expo/static/js/web/index-92c508c8fa03162de38de21dade7f34b.js", "/adhan-home-app/staging/_expo/static/js/web/index-a14d13ff6546f86efd1dc8fe07d89156.js", "/adhan-home-app/staging/_expo/static/js/web/index-a3812fc1f64fe9fb99d721a2d019318e.js", "/adhan-home-app/staging/_expo/static/js/web/index-a3a7081e5cc0ae965d7ab963d62dd48c.js", "/adhan-home-app/staging/_expo/static/js/web/index-a673873b4f8004ba11f7b00be278c1e8.js", "/adhan-home-app/staging/_expo/static/js/web/index-a6f6683209efe2233bb302ccd35943ae.js", "/adhan-home-app/staging/_expo/static/js/web/index-b91a4447c2529e6e1d1555508da4dd63.js", "/adhan-home-app/staging/_expo/static/js/web/index-c51b35e9af2704456746e40be000e1c5.js", "/adhan-home-app/staging/_expo/static/js/web/index-cfa7e6899f11a4ffa66af93e180ad8b5.js", "/adhan-home-app/staging/_expo/static/js/web/index-e260c2b7b7678ef701565151cfe5fe11.js", "/adhan-home-app/staging/_expo/static/js/web/index-f7cfa109dfecb8c6c1eef43ba4d8c419.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-374545d0f5c3ab9ac79da2e7edc74792.js", "/adhan-home-app/staging/_expo/static/js/web/ink-e599a23968c061ce0fa346939205055a.js", "/adhan-home-app/staging/_expo/static/js/web/install-500a8e527c5eebf8ba270edd8489205f.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-777face3cf835ed3efd2ab97a7a7eedf.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-432fd138b0d3a2fa9e62e2369ff5d73c.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-fdd3a7cac94154bb3562fae977b00325.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-e872bf32072bd9741964e4f99042efaa.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-1d0231baadbcfae123486dc7ac64edc1.js", "/adhan-home-app/staging/_expo/static/js/web/journey-1b0fbe3e36b9115e707005aeb42116c4.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-cdb44f47b1701d35a5e300f603cec9ac.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-0ba2878735230c2bd9eaff2bdf23511d.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-9aea252e044643535b5b322c784155a6.js", "/adhan-home-app/staging/_expo/static/js/web/kids-eba83437cf83ef6593eee688cd03e0de.js", "/adhan-home-app/staging/_expo/static/js/web/kids-parent-1a5cad1f6a15adc6f3b99e1bcffa2f1d.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-d573c7789370ef7f61420c9b7384d491.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-c15b0095ae2f81fc8ed248f645483750.js", "/adhan-home-app/staging/_expo/static/js/web/korean-cd54d51d147aa1d59fb00d4d9da87b87.js", "/adhan-home-app/staging/_expo/static/js/web/learn-f2538dbe7d30e817b1a1a529a1f81cf3.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-e2ac11816d69ddd6fffe195b5aa837df.js", "/adhan-home-app/staging/_expo/static/js/web/lesson-0c6a8edbaba4d8cbece01bccd5e61374.js", "/adhan-home-app/staging/_expo/static/js/web/library-a7af06ee1ec41674a6c5fa6923144e7a.js", "/adhan-home-app/staging/_expo/static/js/web/listen-bfc342d5621ecb7da21a54caa03dc14c.js", "/adhan-home-app/staging/_expo/static/js/web/live-8a7fdc8f481bfa71b0e85d5bd9796369.js", "/adhan-home-app/staging/_expo/static/js/web/location-757bcf5a0956a89b3980059855a6cc6f.js", "/adhan-home-app/staging/_expo/static/js/web/manage-29bef8cd825c9034220a32d7149ce9b4.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-9f32e4ca67faa4bebd1f3aa3e451ddfc.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-f4bd3a76bdbefe49a18510e89a975937.js", "/adhan-home-app/staging/_expo/static/js/web/me-c99bff71d211a02817f72f5a94f12fc7.js", "/adhan-home-app/staging/_expo/static/js/web/method-ff63032ed41553e3389d82d0ef1aea2d.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-0f17fb0800e4722c29ec9af3332e38f4.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-676b7c1393e0020672c2dd90d36e307c.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-ecedcd1a92f2ff661ac80b729d79b4d4.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-7ce27c3d914c041326959558b0edcfc4.js", "/adhan-home-app/staging/_expo/static/js/web/names-455828d35dd3fa83ce4d5a6df921119e.js", "/adhan-home-app/staging/_expo/static/js/web/names-a2909be4966ce941745f3bebd8d81dc1.js", "/adhan-home-app/staging/_expo/static/js/web/names-watch-1373e15a49a5323faeae32624c48c5e4.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-85cc9fbc30cb1f88606e15c680a6dd51.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-6976bd1e4f744003be1bcf1d803dc972.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-2b5c28db274a3d6ce2469707aef1d311.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-e601ccb6b8f88b5b32c31290ae701065.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-656fdfc4941499d972d8b3b695811fa6.js", "/adhan-home-app/staging/_expo/static/js/web/packing-195c9a63227fa1e282aa8b217666ce61.js", "/adhan-home-app/staging/_expo/static/js/web/parent-e6c667ddf9e1aeab771e1fcdf53fef97.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-20a45c4516972304eb5ae135fbf6b428.js", "/adhan-home-app/staging/_expo/static/js/web/persian-c76ba5a5717c3cd820260b80152b03ff.js", "/adhan-home-app/staging/_expo/static/js/web/placement-7478862180788d879dc9d31355d33706.js", "/adhan-home-app/staging/_expo/static/js/web/placement-8a40b2722c1e5f4f980b165ac9247b89.js", "/adhan-home-app/staging/_expo/static/js/web/places-a0f1b09b92a1c56e074f419ca5046f86.js", "/adhan-home-app/staging/_expo/static/js/web/plan-51ff5b832accb6bc631568c33cd6f819.js", "/adhan-home-app/staging/_expo/static/js/web/plan-83a298fa5e164e5c39ab2ec84a08e9de.js", "/adhan-home-app/staging/_expo/static/js/web/plans-57f4f439a3ea5ec39d154e98cedc382c.js", "/adhan-home-app/staging/_expo/static/js/web/player-2f6a03cb5ee879dec3715332713c93b5.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-f8d880a770f8e5b7b1afdd245d5a84e5.js", "/adhan-home-app/staging/_expo/static/js/web/practice-d1ceb9f79f260ee68987649774efd07f.js", "/adhan-home-app/staging/_expo/static/js/web/pray-now-3f776d53fc6e570d05f3eed932d99d8c.js", "/adhan-home-app/staging/_expo/static/js/web/prayer-guide-d189f0ef761b8ccc97700a69e8bcc723.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-d3e6d3fe324951816e3a88bd89fb0ce9.js", "/adhan-home-app/staging/_expo/static/js/web/premium-bf054e262d65831b2d706f9932c85d01.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-55833e16a08bca541bcdfad316442b05.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-8173cd2d4c913aed2b661b68f8d82c4b.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-cb615428b4601a9ce2e3b7596b0020b2.js", "/adhan-home-app/staging/_expo/static/js/web/protection-2fa0dd46e16fa022fd1c55eada5f9f6d.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-407457d7c9aa36bbb817b46388273e6c.js", "/adhan-home-app/staging/_expo/static/js/web/qada-36e87dcf9e1500556575dfda309433b7.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-c19e218b88627817f68101fef3de9491.js", "/adhan-home-app/staging/_expo/static/js/web/questions-e87f552fac06ad056eeddedef0ca2b7c.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-ed34f54b6bd78551d41301a3de93c9f7.js", "/adhan-home-app/staging/_expo/static/js/web/quran-8d6f29d171580f4266021071451095a9.js", "/adhan-home-app/staging/_expo/static/js/web/quran-91b28e1bb02e3a71d701b05d97728c98.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-aa8664cfd2cc8505295de400b9e1b49d.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-ce5b038e3b41afbdcb13ffa96a343130.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-85ee274aefb2132661437e190bd7b977.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-37fe78cbf553334a6e0d8a82fa638756.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-26721400ac76fe6000e2165d6d239503.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-047ad2c6178e896bb97c1c43aac0b13d.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-bb3868687bec70aefec97a0b8cdbea1c.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-1d80ae6d3928d25860c9efaf38ea7e47.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-dbac7d871bfc5d46f4e1c6c1d62a2459.js", "/adhan-home-app/staging/_expo/static/js/web/record-43bfada4c197e5f277b309c1fdffe642.js", "/adhan-home-app/staging/_expo/static/js/web/relief-0b0247bf7fb437199b8a87f4e0884819.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-d1b91a9b2024df784771e42ceb2ff0b1.js", "/adhan-home-app/staging/_expo/static/js/web/review-56f1ce518504083a256e561cb76f1e09.js", "/adhan-home-app/staging/_expo/static/js/web/review-9159526b3676eecc47d2c31988ecbb37.js", "/adhan-home-app/staging/_expo/static/js/web/salah-316b529a1bffd9829a330c0dea875f89.js", "/adhan-home-app/staging/_expo/static/js/web/saved-37997501f59130037f9c78389c9e3a8a.js", "/adhan-home-app/staging/_expo/static/js/web/schedule-85f3a407d7a462640f3ece0ab1b5c1fb.js", "/adhan-home-app/staging/_expo/static/js/web/search-986d4545a50f3a39d7212eb93b874f21.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-8abcfa3cc6eeed03109827cab79d618e.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-b93e99e8446752b35a77c50759ac4d6e.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-5d5ed85c17a1d2ce7efed0259909db3f.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-1e92ac32568abcc91fbaa43dc2d3a844.js", "/adhan-home-app/staging/_expo/static/js/web/settings-063c7252f91dc8b4dd0ec46d0a03a367.js", "/adhan-home-app/staging/_expo/static/js/web/setup-13bf82da2f95dc5da54843bcc008975d.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-1ce2d93de3286289b72f9690cb7f6815.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-40438d3f00fbe92250ce26a0ff4162e3.js", "/adhan-home-app/staging/_expo/static/js/web/signs-03d5d5ce3c70761347ed51773fa2b929.js", "/adhan-home-app/staging/_expo/static/js/web/sira-1eb3c8dd1b8ac93c2f1e40a6daae6a62.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-1da810b63fff696baf5bf2785df06ee3.js", "/adhan-home-app/staging/_expo/static/js/web/sources-56a830591da391d2fc6a188ee4876093.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-98e4cdaf4e6f90342789aef23d863cc6.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-78ba3379b8651a9afe7e8643f954b73e.js", "/adhan-home-app/staging/_expo/static/js/web/spell-bdd18841aacf11875a4a9a5160d5fe29.js", "/adhan-home-app/staging/_expo/static/js/web/stars-a7fad51248507d623cff753815c507c0.js", "/adhan-home-app/staging/_expo/static/js/web/style-afd398fc359b0e1526ed5e86b18a2e30.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-74d2d542c63428c94fa0044ea3fc6b07.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-9c88dd854295942f0cbc6809de0ea1f3.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-5ff402fed7a1be9edf6d881af6c0523b.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-2a35650d619c9609da8fcd7edf3372c8.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-1c6c1d1bb60f4561eda51db0103400a2.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-db6c95281d15b5b762b97111da097489.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-03f25ad0c5e8eff7ec4ddbb9e0cd327c.js", "/adhan-home-app/staging/_expo/static/js/web/ten-7e4c741cf40a0753dbbc0d02e876b69c.js", "/adhan-home-app/staging/_expo/static/js/web/terms-397e48555ca5e99234278054854b802d.js", "/adhan-home-app/staging/_expo/static/js/web/today-ccd71184df5b5280bd2885e174586b88.js", "/adhan-home-app/staging/_expo/static/js/web/tour-1ab4336797b9befc59f2f9d9c0dea899.js", "/adhan-home-app/staging/_expo/static/js/web/travel-a2e5a1f3dec190cafc3b72665d52d0e5.js", "/adhan-home-app/staging/_expo/static/js/web/trip-6a6a65c1afb76d5bd1653f25d46ef586.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-6b8e6a1d1cd2abd0deaa80fef9d99199.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-44bd44abb7a217522d53bd6ec721a254.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-call-d5487e7b3b52262f8397001c5eacc615.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-ed6fcf3c7cef2bcdb113fbd68068d34b.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-a87b4f01180d8db99de4f694f2075b14.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-fee8fef41d4e93714db4e49427dd20ab.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-981b3c0630f9252837030dce164ee8de.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-5b8efe6914a8887c4e2178f5011c4edf.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-1ceb5a8bc41fb721af1bb3e0a223eb6d.js", "/adhan-home-app/staging/_expo/static/js/web/variety-ad9bd9340da7f39f789ca9b023fad550.js", "/adhan-home-app/staging/_expo/static/js/web/visa-cbdc84ef21d2c0a64072e421594a68b8.js", "/adhan-home-app/staging/_expo/static/js/web/voice-bb72532ae04e2629f0313180108562c5.js", "/adhan-home-app/staging/_expo/static/js/web/voices-07c872c49dd7f37814c268517567e14b.js", "/adhan-home-app/staging/_expo/static/js/web/wake-8175930ff7a8c9e2d53873a934c9e39d.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-622665a0468c259c88cb65ee5b035114.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-25bd1244dc1fce573d1db08f7468b0f7.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-26d224afe6eee86b212513ecd29f2d99.js", "/adhan-home-app/staging/_expo/static/js/web/what-works-2e940235c3a811634a0b78a44a7efee1.js", "/adhan-home-app/staging/_expo/static/js/web/widgets-9e578200664f5363a95cb84f6643b584.js", "/adhan-home-app/staging/_expo/static/js/web/women-002e418ce28d46fe6de2fcffc69bb073.js", "/adhan-home-app/staging/_expo/static/js/web/wudu-guide-ce4cd94f31bdc11c07bb15a6efd18452.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-41264bdaf54a25e43ad07d700e703285.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-e9d020a861524e5502c51067219984de.js"];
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
