// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v168-rc35';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-90fd2a614d139039b560e343750e720f.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-16e6bb62425bcee9973b9bc668f62312.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-63efa61ff3e70b152c77a70a6848c571.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-770ea284b0a96a702b41f1f7d08f81db.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-82b118da66b4b3c28c320b1c1bcea59e.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-037feb5969687a8a0666e8fb569fb67f.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-1a74592f4848ad4a5059c5e201ab8340.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-1da6c4de118e45b1bc8463b888c1a177.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-3d63ea8d78f678dbe78be95dfc263dd0.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-48470a81c28495b91a41f2a7f2257983.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-98dafc17eb15a24673c866d155451232.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ccc650f7952a06d25227774e8520a5ec.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-dbb671bd6ba9d93ec232ead92d0f09d4.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ef075276f51b6fd0be1fcac5839025af.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-96cfe68261d12b28517de67a796e7eeb.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-6c720a1bcd2d905dcb875d17c6e02260.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-b6c0bb4d652f4852c215f7f5b6f05f58.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-f34bfb7d55c177b3634943ee7827908d.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-ccd9f58f0b13db9d804d9c85dbf97266.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-39edf8f217e69313bfbda209ad526fa1.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-e9b05a266247af152182af5788cf6ea0.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-9f0226d5e4946328821c32f3a525639f.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-44715da25d8adfda70b8fb13364349db.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-9d35f4dc953e89502dc191f2e6f80d9f.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-a53ffdfca969031d0f3665d429bddc05.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-c86297dce6e1d0eac6400ae6d5f5ffb4.js", "/adhan-home-app/staging/_expo/static/js/web/__common-3c61d6a5921f046f024d735229fea627.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-79702679094d5dec4e1b973bae5fc107.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-d6013b02967af0870c70545557d39326.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-f886a30de9cb6e5daad3ee61fdf466da.js", "/adhan-home-app/staging/_expo/static/js/web/account-3855bf927446e07410e4b543b890ef80.js", "/adhan-home-app/staging/_expo/static/js/web/adab-43a53a6616a230c9dc5874eb0c75ec79.js", "/adhan-home-app/staging/_expo/static/js/web/admin-966db26a1879b5345e6f85aa4650fb89.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-ecbfe87346877f4f5068d90a80bbd30b.js", "/adhan-home-app/staging/_expo/static/js/web/ask-b64ba428a8a58004f44c1894738f7904.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-e332124612b9660cce3902f5b01d3ebf.js", "/adhan-home-app/staging/_expo/static/js/web/book-93af6520331a0068c9c6562acb379a85.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-fd2c2770f30442813698e9593ff83556.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-343f4b1b407d6c29e33b1851242ac55c.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-5e5061f31a40153734282f8a0ac15200.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-7634e2e53ef5f825342482e0e5577a22.js", "/adhan-home-app/staging/_expo/static/js/web/check-0c4e8a716b56664cda87eb74e4cbe4d0.js", "/adhan-home-app/staging/_expo/static/js/web/claim-d3619265e740c7231b6a0bb0ee551d0a.js", "/adhan-home-app/staging/_expo/static/js/web/collections-a8b587225ea1a33dcdd4ef4a11479394.js", "/adhan-home-app/staging/_expo/static/js/web/companions-dd89136588275df9e2c388a01974c684.js", "/adhan-home-app/staging/_expo/static/js/web/consent-fd6d6581f115a0759c31f0aa1232e2f0.js", "/adhan-home-app/staging/_expo/static/js/web/costs-7411b3ea0e6696364a15ea0298862fa6.js", "/adhan-home-app/staging/_expo/static/js/web/dates-0e2bedb8d4d95bf92f19e3c7cea854e1.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-d61d33f83730b39c8da7d6ae8236ac27.js", "/adhan-home-app/staging/_expo/static/js/web/discover-a3a63345e81305501cdda21e755358ee.js", "/adhan-home-app/staging/_expo/static/js/web/duas-86ee0ba02c75cfdcc4e1599e52d6749e.js", "/adhan-home-app/staging/_expo/static/js/web/edit-9ce6d4612f9bded5f76db2580151c0a4.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-3e097c5a38f24477f2b09f0d938d7a6d.js", "/adhan-home-app/staging/_expo/static/js/web/entry-1bfe67ec53726b3b36bd36b05c1b2962.js", "/adhan-home-app/staging/_expo/static/js/web/events-fbba09611ad2f4032d5a342a9737274c.js", "/adhan-home-app/staging/_expo/static/js/web/explore-17b1f6dd3702b689e915d2f06e7c5745.js", "/adhan-home-app/staging/_expo/static/js/web/features-c07c1b8e003f4eaa04a7e0dd4e8aa080.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-5923e002f2bf03c8eb4ceb43cc96aaef.js", "/adhan-home-app/staging/_expo/static/js/web/flights-9ee5520e09b1b6b847bd7775747f0e09.js", "/adhan-home-app/staging/_expo/static/js/web/food-631181344490955a5a06271f74bfe7a1.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-ddfa2dabed3eb548121ba9df32801c0c.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-d4488273fc06380f2f013cb383fe96be.js", "/adhan-home-app/staging/_expo/static/js/web/french-a1dcc11a486429c5f37254392170f18e.js", "/adhan-home-app/staging/_expo/static/js/web/german-e90a9f45b4cdca745eab126b9bef5dd4.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-aee08b55cd2f1d9b7477e0a4835b1f6b.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-788607fa00347a98abcb317df2c32aa4.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-64bca3254eb67f1dd6b3bef10390505a.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-c0e7568e63de12c778b7a48880bdf915.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-d985fb8847983f14e74c053dc5115e70.js", "/adhan-home-app/staging/_expo/static/js/web/halal-105235b97af0262b1b09084ce253417d.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-bc307bced730cb658ad04333fce43b30.js", "/adhan-home-app/staging/_expo/static/js/web/heart-92e3143862809bd7a97f414fcf170eb9.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-60b0a4adb6713f2537a3a7103cea2c6e.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-ac48828bdf19860ea8f309b76283a9a6.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-def3ccf9006e7251192635d7d752d904.js", "/adhan-home-app/staging/_expo/static/js/web/history-771602a1224aebf7542871b5689b8301.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-f769e5375d00a489023de9a53a6be8c5.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-834aeed618784f532ac20a714d25c614.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-1b1e7087c33e95ac91d26f6cd855c5fa.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-c7f32b16177b2a57b622fae800ba2db3.js", "/adhan-home-app/staging/_expo/static/js/web/index-0cbba1b0acc929474dca12de93ab13f1.js", "/adhan-home-app/staging/_expo/static/js/web/index-2596f5e54d9588e3f08ddbd4b3f6ada2.js", "/adhan-home-app/staging/_expo/static/js/web/index-290a85451684a987411c9354bedfe845.js", "/adhan-home-app/staging/_expo/static/js/web/index-2fbc25161064422c10cef33fac3d0bff.js", "/adhan-home-app/staging/_expo/static/js/web/index-3fa7925745eee56bc151be5111b9a395.js", "/adhan-home-app/staging/_expo/static/js/web/index-4c6c4df4f742fd6b1d2c0a77cb875210.js", "/adhan-home-app/staging/_expo/static/js/web/index-4f5f553986053874c6379106f689a4b7.js", "/adhan-home-app/staging/_expo/static/js/web/index-4fa12cd1e504afbb7eebf32f40ec7111.js", "/adhan-home-app/staging/_expo/static/js/web/index-562e6e994626740a283005cd5a3b6be9.js", "/adhan-home-app/staging/_expo/static/js/web/index-631914615c1cd806b4485194dbe66160.js", "/adhan-home-app/staging/_expo/static/js/web/index-728246a72a9139913fa0ad6cdf96e045.js", "/adhan-home-app/staging/_expo/static/js/web/index-7398338d437524ae8cd12aad35ed2853.js", "/adhan-home-app/staging/_expo/static/js/web/index-7467c50517e0be5f338899a9d13896f7.js", "/adhan-home-app/staging/_expo/static/js/web/index-c1ad88e97376eb661d1302cee76e6457.js", "/adhan-home-app/staging/_expo/static/js/web/index-c3141a7aae506b03327e0bda49faa861.js", "/adhan-home-app/staging/_expo/static/js/web/index-c52ce0b89b7be4f1746e6ee99a75f23d.js", "/adhan-home-app/staging/_expo/static/js/web/index-d89937a182e4c6006357d86e43696c79.js", "/adhan-home-app/staging/_expo/static/js/web/index-e2552c44502a93781dc392f46307fdda.js", "/adhan-home-app/staging/_expo/static/js/web/index-e51e700207814a7d6df40b0287af6400.js", "/adhan-home-app/staging/_expo/static/js/web/index-fa215082a42e255d9c9b57576fd1fb1a.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-90e90ab87426a7217f0ff675d0ea9345.js", "/adhan-home-app/staging/_expo/static/js/web/install-e19d6bb2d9a941a724c4ccf697db0c94.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-03c1eed139ca5eebcd10ef12ae0b0a6f.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-b39af195b0d5a8a9074486badd7e2891.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-978abf1d69a1b48f34951f1cc534b3e5.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-41e6a2a09ce6daf09aab7716087d2492.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-18a4b21872d9e3979726a9dc002273dd.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-46b4a03b8877448195eefa9f4c96ca30.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-b7100d959defbee288765f953f14939d.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-4170b35a52a0432986d4fd8e5569952a.js", "/adhan-home-app/staging/_expo/static/js/web/kids-1e6bc7ea0ab33f4451164a8547146b52.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-63ccb059da15b4a64434a4dfc41fbe34.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-6592db8e4f0d2ea8dce3a7f4969c2736.js", "/adhan-home-app/staging/_expo/static/js/web/korean-d46537c6e0b2341973fbb8270817cc4a.js", "/adhan-home-app/staging/_expo/static/js/web/learn-e76c4b97ce7e18981c0ddb53947063e2.js", "/adhan-home-app/staging/_expo/static/js/web/library-1d59be97a6cb13f4d59ffc373d7cd832.js", "/adhan-home-app/staging/_expo/static/js/web/live-cb690711edcc4f5da829f4b8c45a3641.js", "/adhan-home-app/staging/_expo/static/js/web/location-2d41f8be777e0fce5621cb754c43277f.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-e78afa1824c4952574c8cb3585b19eb0.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-91a2583604e40803b4ffcfe5c3b3d00f.js", "/adhan-home-app/staging/_expo/static/js/web/me-cc795822a5005570da3c22d68cd2ef62.js", "/adhan-home-app/staging/_expo/static/js/web/method-1e304bc02d9e562f813dfa14497834a2.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-a9879260f6add44b6d00ed4e12deb812.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-af735cbfd0cb271df41035f63710783e.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-ce2128a67ebd634e0d556705a0e399b7.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-59f7118f913d59c31196ce42c4b7a065.js", "/adhan-home-app/staging/_expo/static/js/web/names-51056cedd32e0acbbcc747dfe5a9d99a.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-ebb604fab1e2cf05531641060c86a37b.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-3ff5ba6921063b31e3e2c53be073350c.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-8eda7a752ef7adc561619cffde0f3dad.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-9e63bfe4e846471f65833526d4350e7f.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-7b2de1e321a709eafa9c30025f9bd2eb.js", "/adhan-home-app/staging/_expo/static/js/web/packing-1fbc429dec8d3ee100712d461eb0be3e.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-f8ddfea5abf8da95e6ae3c1fd38d3034.js", "/adhan-home-app/staging/_expo/static/js/web/persian-e642ee3c6bc1917d1aefe2922c431577.js", "/adhan-home-app/staging/_expo/static/js/web/placement-d50e77523f024dddeaebfdbc645cbb03.js", "/adhan-home-app/staging/_expo/static/js/web/placement-dcd229908ee880ed622813c9bde6b9db.js", "/adhan-home-app/staging/_expo/static/js/web/places-df1ed7e6fef2aadab269f83eab1c3832.js", "/adhan-home-app/staging/_expo/static/js/web/plan-4933f6059c0ec01f12964f0522aba2a4.js", "/adhan-home-app/staging/_expo/static/js/web/plan-da551a54ba5c415c3d9404c6aaf4f761.js", "/adhan-home-app/staging/_expo/static/js/web/plans-3968bd22e7020ec5f967a176caf03615.js", "/adhan-home-app/staging/_expo/static/js/web/player-96439a763cab3c4b1fdc31545b193548.js", "/adhan-home-app/staging/_expo/static/js/web/practice-e97e971ce4fce45bdc9ce89a7242a6ee.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-ba39bb5a270d4a94aedf502ce11e6271.js", "/adhan-home-app/staging/_expo/static/js/web/premium-a8c4a31336d316cea929ab0682f1f048.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-1795e79887fbf53dbd1c8e814a677d1b.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-94f1032487356b3c92e0521e47301963.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-98305e2c5c10c275caeab84befc875be.js", "/adhan-home-app/staging/_expo/static/js/web/protection-b28a1a7f90c2b05ef929cf22111d0255.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-148df978b92339002a80530ea96fc8e0.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-7c496d82b1c94fa1ac2cbd082d6c8ada.js", "/adhan-home-app/staging/_expo/static/js/web/questions-af073fe5226bb6ff298e85105548561d.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-afab45bdadbd1e893feab6c1ecc485e5.js", "/adhan-home-app/staging/_expo/static/js/web/quran-c42f2ee4b59cadea7b9ad8beb76724c3.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-ad91e40b9e5fe45ec79253e1f6ea6dc1.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-1a0b0b6d240152b8abd6651555c1155c.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-85378c79f8d9196fc31875708d9e7826.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-695887125959418b5702124bcef81cea.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-19491198bbbb650f5e6057203c733a4c.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-665599e60195b15e37e1310278a2a162.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-9be5dbd98d3c2b570766d862968382d5.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-1060837af93ad3f6bd50a9c1f6aca383.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-722b9820e5ff0952cc77e59b46963b7e.js", "/adhan-home-app/staging/_expo/static/js/web/record-1ad85c0c4a7298d3334fc32c65443a8c.js", "/adhan-home-app/staging/_expo/static/js/web/relief-b5d0479866201dc988919e2af0c63cc8.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-d360d15ab0328e14fa1d5e8becccdf42.js", "/adhan-home-app/staging/_expo/static/js/web/salah-41c96942d98261ab0c1fc9b5796cfae6.js", "/adhan-home-app/staging/_expo/static/js/web/saved-f9df701b437e02c6fb3d4becd9fc8ab1.js", "/adhan-home-app/staging/_expo/static/js/web/search-6df9fc1b7acb1c712fcc8d778a0c1b07.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-20670a3783f82509c6ded4125f30fe9e.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-bad235b2be4f38ee711395e493374336.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-16210ec2a702dc4a9c4e710b93b98cfb.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-f31596ea338578ba1634cb12b4b16c06.js", "/adhan-home-app/staging/_expo/static/js/web/settings-a3301fd51a08afb0ecff72acb121ea42.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-a68aab9dce3282bc94cdebe8ed337242.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-a6b7540d10d6c466b6257b007739ab87.js", "/adhan-home-app/staging/_expo/static/js/web/signs-6057e8e481f6519e4b752c947ebc1a1b.js", "/adhan-home-app/staging/_expo/static/js/web/sira-14699e9ec191058d03f8d509b807569b.js", "/adhan-home-app/staging/_expo/static/js/web/sources-956702ef595a7038fc546fd01dd3acd0.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-ff89858aad065a19c4befd8d0a18f7f8.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-dd3292cb4abe751e0a48cd96134e4a25.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-cb2f150de6c63e22cd1f27caed4236ae.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-bdc923fc27d5da110532c63bfeb157c1.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-af1ba55b9cca6978b04bebc606f3132c.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-fa3b99db61027911abf5adf579d4e39c.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-f90ad25c879fc7806ab985dc7c910d50.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-939e3cc1749bd01497be2a06524b5b87.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-c782535e97982d6eac84be933e45fa14.js", "/adhan-home-app/staging/_expo/static/js/web/ten-5f5d59b6f8c35770dc5afdf2feb85578.js", "/adhan-home-app/staging/_expo/static/js/web/terms-0c34e996bd1ac8daef4ffe9985e239e9.js", "/adhan-home-app/staging/_expo/static/js/web/today-75538de8a13b155c03d30ea48e2763f6.js", "/adhan-home-app/staging/_expo/static/js/web/tour-3491f492e7412dacb4c7ab19bb1cf27e.js", "/adhan-home-app/staging/_expo/static/js/web/travel-6bb2c96481147fc6f8002217e80cb424.js", "/adhan-home-app/staging/_expo/static/js/web/trip-b34325758d109a46303c49affb9a7657.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-29fcc7939cc8de658ee57cbf1c089739.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-f523a91051d8865571ad35f910ecda95.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-32a79bbe7155dfdaa2787b13e94f58b9.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-597b36bc191db1f1bbc9f4466e952405.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-5a3f1d26c8989693ffdc651443fc490f.js", "/adhan-home-app/staging/_expo/static/js/web/visa-6938121b5ff9da8f4c45b8f7157d61c7.js", "/adhan-home-app/staging/_expo/static/js/web/voice-9ca2dfa07ba00544a78327712ac74950.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-8a850332f5fe7933712f0f52a26f833b.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-4cb2a12d625900902db9e5447d472de4.js", "/adhan-home-app/staging/_expo/static/js/web/women-c284beb634accbc34630a804094c2db9.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-af3c0160262e838fb0a8f500aeae7443.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-d2c2bbe33e951f21e5527861460bb9a1.js"];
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
