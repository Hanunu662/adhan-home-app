// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v177-v178-rc3';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-57a9acc25205083e9c5cbfb5106c1b96.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-36704d8bb6f8e67a99d658f74a3d8d2d.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-3a4cd94e9a2b51e034490af97c225d4f.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-6d641f39a5580c6a33d17bde6418fd03.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-1c584cc381caf67b45d19d17e4a06281.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-053719df255682bfff9e38fa8f519e77.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-1e7e9ef8623b414b7c034067fa81f9a6.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-3a569b01f5750ae32901157523e091a2.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-447fdbd05f7b20dabf1c63e5918d3ece.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-71c8309bf4b2dfc045dd4c0eb0cb1f02.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-95b0c41f806f56653b38c4ab5ee8e190.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ad4272a7267b199393ea941b2cd07ac8.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-e0d632fb5eaa5adf54ef209329d5c0ba.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-e522afb8889490665072b8a30e509c9e.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-f938724db9268532654743ba7d6874dd.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-fdd46bb84387e4477005cd3d1657e421.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-b18621daf41b75377e4e5b92fe15afde.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-748ff5d3bdb50c817b70317881129671.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-6d15b88bc9529e73a3351ef554e79346.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-7b6a091547b7a154157e8105a6990860.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-b0559ff2049426375bd7340152c78b3d.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-48d28dc55f73d59b96d31fd65877c2dd.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-651afc538fd7e0ff7ba482d965e9998b.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-b4c3970ccf5ec945ab8d590c039ff636.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-3252de77e8879b931803ef8e256b1026.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-4af33149fdfd1385a1d50491a3c01a6c.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-7379014e2a7bbb76f09110977fd1d98a.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-e7b543d756862e8d02014233e64efc96.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-ef316e2ec340470e93cede9de34e9213.js", "/adhan-home-app/staging/_expo/static/js/web/__common-c7e18fb0a94db3f0130979122c648fd3.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-2a1e17fa3f23b6c9989c11af04d3b974.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-42cac5ed8d61031aa9fe549bc01adf95.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-e086d02ed4a766480118fc56f6b33305.js", "/adhan-home-app/staging/_expo/static/js/web/account-dc142cc732351fc522b766b02e5db81a.js", "/adhan-home-app/staging/_expo/static/js/web/adab-77a5ce13c5a9528990b4ac090fc22d2f.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-86e19368f0b53f59e745c357e3a64b7b.js", "/adhan-home-app/staging/_expo/static/js/web/admin-2071420509c97bbb442537bbf3fa9c23.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-bef6a6972b0a4ee5df89160901996a7a.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-95adebbf3052fd663e881284d7021b4e.js", "/adhan-home-app/staging/_expo/static/js/web/ask-657383916b1d5c18c164c46e45830417.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-8621033131432aed4618d5a14430fee7.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-e7626be64dc111c6024bff98c3479d6c.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-0d689d078b461fa827acb0b15e17005b.js", "/adhan-home-app/staging/_expo/static/js/web/book-8d89d285f7bfcf5ae14224830d50e2fb.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-7beadcf3549a548b3790b2951c27288b.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-9a7b07e60888184ec24e8eaaed879eb2.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-253222f6cce57760f0184e21a3fadde0.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-ce3274e4589e86bd43b4a77a8d727cf8.js", "/adhan-home-app/staging/_expo/static/js/web/chat-25c46f47f306964281f12ac3ac08ee4e.js", "/adhan-home-app/staging/_expo/static/js/web/check-a23e8de30f8f4e4ea5bbb5eebea20fc2.js", "/adhan-home-app/staging/_expo/static/js/web/claim-dcd654df4bf9b1ed58f6ac549705a170.js", "/adhan-home-app/staging/_expo/static/js/web/collections-b5fc739fc36dcc0c978cc8c190d62fbc.js", "/adhan-home-app/staging/_expo/static/js/web/companions-dffcd693dde93ba73f1f8d92f2961b74.js", "/adhan-home-app/staging/_expo/static/js/web/consent-ce16df471255078981539e6461242cfe.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-1b46f353f8d44f567ba3f4c7dc25e7f2.js", "/adhan-home-app/staging/_expo/static/js/web/costs-aaf2e2612364ff5d9a9c44404d169f47.js", "/adhan-home-app/staging/_expo/static/js/web/counter-cfa3b17d13802802324bbf204c484ab0.js", "/adhan-home-app/staging/_expo/static/js/web/dates-fb3c7d5f7d05dab35020284851e56e33.js", "/adhan-home-app/staging/_expo/static/js/web/detective-c39e3a11f134a7d79c9ba133c0865ad9.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-7beea1f406603981c4c9cd697ccd5b5d.js", "/adhan-home-app/staging/_expo/static/js/web/discover-b09b96a63f6866134232f67379913cbc.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-e016aa3c13febbc9328499c548821c7a.js", "/adhan-home-app/staging/_expo/static/js/web/duas-58195f0847bb55a1d1aab88629199d40.js", "/adhan-home-app/staging/_expo/static/js/web/edit-001fc37ebea00ff1ba8ba6a42be8c16a.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-3383a3c55df847837b47083da11e0924.js", "/adhan-home-app/staging/_expo/static/js/web/entry-07bae293164e8f92e34f24d44be02f03.js", "/adhan-home-app/staging/_expo/static/js/web/events-88d88b0b378d2069e0097ce655026dbf.js", "/adhan-home-app/staging/_expo/static/js/web/explore-c202ac59b3a498c8a97a83d27f9c1f5b.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-82c31d8626a61f2fa07ee3907c184e74.js", "/adhan-home-app/staging/_expo/static/js/web/features-c05e930c160998fba511bc560ea88552.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-7b431c48fb7562f2466bfc79772d4e44.js", "/adhan-home-app/staging/_expo/static/js/web/flights-c3e9c52679a8330abe6671343702675b.js", "/adhan-home-app/staging/_expo/static/js/web/focus-8ae0e1ca72722a87463813133dc7955d.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-2666a6023f19be6a729b659efc29ee54.js", "/adhan-home-app/staging/_expo/static/js/web/food-15292f17e779f575718a975d0c43e1d0.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-2df32591e69a0cad12c236cbc5a14dbd.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-7e326dad4a1b2f29c768c756e4cb7d6d.js", "/adhan-home-app/staging/_expo/static/js/web/french-ee0b97490705edcc2c2dde0b299928a7.js", "/adhan-home-app/staging/_expo/static/js/web/garden-ebacace19287919d318272584ab2b0e5.js", "/adhan-home-app/staging/_expo/static/js/web/german-ddfa58a864caaddcd72ffb5008bd6b1e.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-a62b418d6e60038725ac87b6c17eb748.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-89c1f61feb8f0bc6bc8d47b1686b7e4c.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-9310c3a9da2659e000050df69bfbfa99.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-77a66d2d8faefd183629722d51ce40f2.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-daf0b2765ba2fcc20ebf204bd4ec0245.js", "/adhan-home-app/staging/_expo/static/js/web/halal-947d99479b30d96e815e3c1b8b42d3c3.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-40fbf57be1ed32b86db9faec7d49d8f8.js", "/adhan-home-app/staging/_expo/static/js/web/heart-31174a895c134b237e9171c23c83332e.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-a5d7310227677ac6a10adc697e450fbc.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-81429594f14996921830a590ada527fc.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-420edece4013fcd8fd75f5999c52fb7e.js", "/adhan-home-app/staging/_expo/static/js/web/history-14084bcfc5c7adc1e96a89928d820f42.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-6c9b7d95b75b72c035e52f7228261536.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-3699cbc9e0180ec175494e7ff0cbab86.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-cc8ad8c36cbc3e37a0fdb4ea9f718865.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-d369a6066bb98013a61f3c6c18f70920.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-8171daa47ea2a7191bc941901a034bb3.js", "/adhan-home-app/staging/_expo/static/js/web/index-017859677c1f45755c9018799717cdf9.js", "/adhan-home-app/staging/_expo/static/js/web/index-0e19b80361d2443e8c4ab5bc6e8e6b39.js", "/adhan-home-app/staging/_expo/static/js/web/index-0e52ece10a65955d728d33a3f4094d39.js", "/adhan-home-app/staging/_expo/static/js/web/index-1a831c042dfd9eaef2c419ac9c4be0d4.js", "/adhan-home-app/staging/_expo/static/js/web/index-1dd0199af981f8d45b12106bc5eeeb7d.js", "/adhan-home-app/staging/_expo/static/js/web/index-294141f9ba54721f39480ec66b68320d.js", "/adhan-home-app/staging/_expo/static/js/web/index-2e10302879540703f3710bbe48471c63.js", "/adhan-home-app/staging/_expo/static/js/web/index-3394d142f57faa46ed8ce01fcdd0462b.js", "/adhan-home-app/staging/_expo/static/js/web/index-54a35fc61399ca27a2c43f79e48b540d.js", "/adhan-home-app/staging/_expo/static/js/web/index-63ec36957c139d37f6ca6fae0b71b2a6.js", "/adhan-home-app/staging/_expo/static/js/web/index-64173d37a9af6e931934d8bd23f847f8.js", "/adhan-home-app/staging/_expo/static/js/web/index-66536b7b9d409e87c8400db8e745a27c.js", "/adhan-home-app/staging/_expo/static/js/web/index-6e227661b2c78233c33b9e4f979b0183.js", "/adhan-home-app/staging/_expo/static/js/web/index-6e5b97b2a519995fb4153b592fb6f949.js", "/adhan-home-app/staging/_expo/static/js/web/index-74fcdd5d088ad653767666a2e804cf34.js", "/adhan-home-app/staging/_expo/static/js/web/index-8787d04f9cef5897fd2db530fc18fbd8.js", "/adhan-home-app/staging/_expo/static/js/web/index-8f902baf6b9360b6d4dcd706491b304a.js", "/adhan-home-app/staging/_expo/static/js/web/index-a82984e6acfcb4d84a4d99f54abe49ef.js", "/adhan-home-app/staging/_expo/static/js/web/index-b1a3c90f8160ffddd5f509513ec3fbfb.js", "/adhan-home-app/staging/_expo/static/js/web/index-b28349791a5fa13b465cb93dfa94004b.js", "/adhan-home-app/staging/_expo/static/js/web/index-bda216b2a4c029a602e7026d6c0ab608.js", "/adhan-home-app/staging/_expo/static/js/web/index-ce01a57d9e83b8aace3f5ee3dd5c1bca.js", "/adhan-home-app/staging/_expo/static/js/web/index-e1baea77e8cb863ef7417a0c4e7fde82.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-472e5c9ed8ecff897a14dbd4d5a973c2.js", "/adhan-home-app/staging/_expo/static/js/web/ink-82e11760489d0517f7a2b9faece8892f.js", "/adhan-home-app/staging/_expo/static/js/web/install-9fc6dbd76f7fd12434917c3da107240f.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-c6bd25160c6f5f4a52893a5c2e20d3da.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-06f4a104211b6f5906ce2c60b3e1c543.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-17dca329cbc5282f753fc016daaa6e6c.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-85a25ac148262ad5a1e3a274f63a3757.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-2688df82873ca0c4538077b25e617c02.js", "/adhan-home-app/staging/_expo/static/js/web/journey-3c8aec5630b5b5b3dce95835fd26f10c.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-e246bd5a75214159c94efec115bd33e7.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-24a1c074643036c1284c2852c0aa1652.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-04d8b722e0205701709a3f13dc35cca8.js", "/adhan-home-app/staging/_expo/static/js/web/kids-e893b952d311ea0375e4743402a044a3.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-16ef9c496aa0c0776853a60043ed432d.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-700e076a2c095c85b934482f8d2023b1.js", "/adhan-home-app/staging/_expo/static/js/web/korean-a1e797234444252af98303fa27835644.js", "/adhan-home-app/staging/_expo/static/js/web/learn-823f1e8ad2cbfe05cab71645764f2234.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-cdd41518c814e41da94d839b101139d6.js", "/adhan-home-app/staging/_expo/static/js/web/library-8877a93987b199da39a381eb05704dd9.js", "/adhan-home-app/staging/_expo/static/js/web/live-d18976ffb1d45b04a5a1b63605ea8d83.js", "/adhan-home-app/staging/_expo/static/js/web/location-20fdbd00a3de96f9167b45c8517dcd4c.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-384676d57d4ecee53fa70c378ec23175.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-66c014092cea0528d5fe4e59cb6d6c48.js", "/adhan-home-app/staging/_expo/static/js/web/me-dfcaf267292946d0eb87bb8a7e2489dc.js", "/adhan-home-app/staging/_expo/static/js/web/method-9414c61c3d05cc903bb5936f54c81ca7.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-cf0bad58c5f64fac87aa90689049ecc8.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-bfbf37f1e6a891b9414d1cef79799e88.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-4be52e600786dad9de7a88de806b153a.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-2c88e0045602dd5f5a46d5b8805ad46a.js", "/adhan-home-app/staging/_expo/static/js/web/names-4e9c14b7431c0006b434f793d003b0e8.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-8793666dad8ec4053633b25a364a6f5e.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-7636e341417437b128830b1c7ae1a577.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-22801df6309738bc31ecf05532f79cc5.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-aab8d5ddfb44edda3cd3f539bce5e237.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-74ab3af27780100b66d3a61e9ae4eba0.js", "/adhan-home-app/staging/_expo/static/js/web/packing-06f03ebe97a8777f8026c1e45cfdea3b.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-7997fef22c0ae5010597da16194ac67b.js", "/adhan-home-app/staging/_expo/static/js/web/persian-d75f64abb15bcd7599baec550f4e9fcd.js", "/adhan-home-app/staging/_expo/static/js/web/placement-91a260df7061f0bbde75e254b60be112.js", "/adhan-home-app/staging/_expo/static/js/web/placement-ef3556b5f29ac63e2718ae119fd8fd8b.js", "/adhan-home-app/staging/_expo/static/js/web/places-ea8f555810232a0591c3a5597c1f3afb.js", "/adhan-home-app/staging/_expo/static/js/web/plan-0843ec5b0bfa62c21457e2d9a3ef4cb6.js", "/adhan-home-app/staging/_expo/static/js/web/plan-2666c711cbeba45a7221a91102a89562.js", "/adhan-home-app/staging/_expo/static/js/web/plans-38909fcfe75e1829922eff5e7f0090ea.js", "/adhan-home-app/staging/_expo/static/js/web/player-d3fb67ed706f92787a77f88409fd5eaf.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-b6f5ab3ec48e851c06002a26c9e505de.js", "/adhan-home-app/staging/_expo/static/js/web/practice-8e63bb1d1ab9ec83982c5ecc2786395c.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-8ad0ba456fe7a59b7676e34ab6df1a38.js", "/adhan-home-app/staging/_expo/static/js/web/premium-d8280ab51b95ed1a8ab77abd7999f3f0.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-e1bbcdfee6e699c6b1f0528281dc27b0.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-37d2c03701cf459db3118d2c94322a03.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-7728befd0b40f5f5062476dc52f5c355.js", "/adhan-home-app/staging/_expo/static/js/web/protection-afa2a1e3ae26171df90238f0b1cae63d.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-d4898c0d0e1bcaa6ebdb98f0d8935378.js", "/adhan-home-app/staging/_expo/static/js/web/qada-ffa1b92000ba6db124dd7eb17a0379fe.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-fa795aa9f6989e3ddc7b47170933a3a1.js", "/adhan-home-app/staging/_expo/static/js/web/questions-b3552c5d07c1b4d0059dc683b8e15c92.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-4219041b4802fbe521135df98c09b327.js", "/adhan-home-app/staging/_expo/static/js/web/quran-7e40e84623bb6135fe5f664e9eeadafe.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-92b1375ebd0f7597ed2f77b043cc2957.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-965650a323db9dd4da8d1a31f3c4cc9f.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-d5d4d6749a30a6315a90597818675fe0.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-cb2dd7594d460cc55bb4d3875d8eece8.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-0fd33598bb6cf2ceb7aeecd8a876e4c1.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-09db97c1173a7847d8cf7da16f275b7d.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-4f60cf771bec871ca8de4cb6b7d5392f.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-6a01bc060529306f829a2dd0b7948708.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-8b8a143b272f98aaf4aeee988d8dbdfd.js", "/adhan-home-app/staging/_expo/static/js/web/record-52671dd346536fc542c3c1d3eeaf6277.js", "/adhan-home-app/staging/_expo/static/js/web/relief-c83cccdf7c6d5ce87d54d3c4f5e7bb54.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-f4679bed5af87d6ba567138ddbbf0777.js", "/adhan-home-app/staging/_expo/static/js/web/review-5acfcf2fff31d5d156ae0ae422cd9e5c.js", "/adhan-home-app/staging/_expo/static/js/web/salah-98298106c9c5323f66fb782438154af3.js", "/adhan-home-app/staging/_expo/static/js/web/saved-f849b795108dcf0e9ef9108679b86f88.js", "/adhan-home-app/staging/_expo/static/js/web/search-fb50561d122ae8897dd30895c350e4ed.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-aa7e64b1e6d5605b8bf237aad391a200.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-8f6a188315b45da4706cfbbaa057f1c4.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-15d492c4fca42008414493617ef73cac.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-437b2ac03b4a2fd34afb7792c97e0fce.js", "/adhan-home-app/staging/_expo/static/js/web/settings-22ec66b634a754d92b092c0643d25b47.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-643ee21f2c39415db53649c7f729ef4c.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-f21019015dc34eec3d2ef34cd30edad4.js", "/adhan-home-app/staging/_expo/static/js/web/signs-1ee98c850ab7675dbb2ee2534ee93fcc.js", "/adhan-home-app/staging/_expo/static/js/web/sira-a874566296627bd3eb1b5ed3b921a1fb.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-4f82670d1597c477dbf8f79891f54dd5.js", "/adhan-home-app/staging/_expo/static/js/web/sources-8720d6bdccb611b01282910e70944c76.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-85b314bbf21eb1acba06bda82e2daca7.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-0f384e6fd1803a103c371c0d0db3a069.js", "/adhan-home-app/staging/_expo/static/js/web/spell-a1096a72a1a36ff72d12680dc07198e7.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-34ffc11eb0734a52f6d7d93e73ecdf91.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-6b6c95c953e681f1f6db139d656fa341.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-f097dbd9735021ac131ef6407b3c2d7a.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-9a0845e78e7fbc96bddc9352de95f2f5.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-f85686b1ad470abc2b1994c18b716bd9.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-0e100c7ecbd9e887ddcf57c45651b288.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-82b356dffd2255712b45aaaafd84cff6.js", "/adhan-home-app/staging/_expo/static/js/web/ten-7d9cde6cfb21e040515f1bc5a21d6ec8.js", "/adhan-home-app/staging/_expo/static/js/web/terms-8a87db2245a35ccaf81962088c2a10d0.js", "/adhan-home-app/staging/_expo/static/js/web/today-8270209687bac90d53654f3adba30f0c.js", "/adhan-home-app/staging/_expo/static/js/web/tour-1378f3fc07f192a5e222541feef74ab3.js", "/adhan-home-app/staging/_expo/static/js/web/travel-047bc600b37e765b17547d35f539526a.js", "/adhan-home-app/staging/_expo/static/js/web/trip-0ff4b1d5633b1e68524f2be9056d2c47.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-0628c3a59f9ee512a932fb73d829cbd8.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-0c519a5d8653941e349712a84a2cf165.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-f808fea3617bb9eb7a6ece176c1e430d.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-71b2f4f518679bc9b60e9567438755fb.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-8250496b1c0ab588861557c6d592be21.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-986269516b8fc2a08e558b9b377aee71.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-5db276cab7aaf8a0475ae5c00fb7f962.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-50209152b21a5466bf0b15b0b0762ec7.js", "/adhan-home-app/staging/_expo/static/js/web/visa-d53337ec98a0a18c60faac3e80ee9316.js", "/adhan-home-app/staging/_expo/static/js/web/voice-8e41a629ba6ed5157f97b5a9b31649b6.js", "/adhan-home-app/staging/_expo/static/js/web/wake-4bc9f75a8541b919d7109ce51db369bf.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-c5ac636a4edb0cc886284221e6bec7c6.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-a73cb16ed454e2f567d1c6bb042a0643.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-9db595060d01b663bc702fbe533d4bf2.js", "/adhan-home-app/staging/_expo/static/js/web/what-works-b0380cc6a7b7b5e11cafb171cb830aa6.js", "/adhan-home-app/staging/_expo/static/js/web/women-83711112c93a2053fa16b5dd7128b4ba.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-7c84f63364b257f60bed308193060ed6.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-992a4b371997971555ae72ae47921dff.js"];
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
