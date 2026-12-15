// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v177-v178-rc4';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-57a9acc25205083e9c5cbfb5106c1b96.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-78d575d9930bcfc49bb433043c605361.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-c7f08aa1ec76ea9a39fc32877547805d.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-cc38c1edaf20c3bd48b3fcae5383cf86.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-833310e80d145f77a5c3d4f70fea2350.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-00fbfa6955e08ee0b3ae3678ed34c7cb.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-03985061770b014b6c3a2dfd6b5a489d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-36b4a8c1881a26a5df15293b6b284d0d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-6cecaa81f5ce2fa67622ef6d28dc9aaf.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-79c53a1b9f03fd5ca6945a5442776105.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-881af5611f39342036efef61dc844cdd.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-908200cbd3a1e77b34070562124f20f0.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-982cf1bf8fa0bad2fd78fc15801dc7df.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b57586da46ed6ee90d3c7a48ca1a55ac.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b812b07bfbc0e1afc9c6461b7ba0f2ef.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-e68ba6ba8cb70950d904b6c460a09320.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-6f12381e87ef435a0bb58cb90f5920d6.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-0f9bbf21293c12d6231699d93619ce22.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-3e15e8ac4b9ee850a41482b2f42668cd.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-b26abe10f2dd9835c7dfbb3fdf391c87.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-4ae95fa805c6f9b73dda0511847050d4.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-c0004b6b9c4e21618a18edbc119126c3.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-df3351881934c78bca43083aaaf62538.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-0dd85f09fd3d7ae4a275a07748fcd36e.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-3c631d16915e82a8e0d0614621713285.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-3eba0c3ca1d4cac8319a8ac4eae540d9.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-3fd955fd156d3b9b5f42d87929cc286d.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-609eca6e4b278334478e72cf04c327ef.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-65e2f910bcfaa06dc973b05009f77798.js", "/adhan-home-app/staging/_expo/static/js/web/__common-db99925fb86776a9a02b139fbd954d93.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-2a1e17fa3f23b6c9989c11af04d3b974.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-a8eda98339273d427acb3a1fad97f6ae.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-c8de1df3666ae273ef8cffbc25567b97.js", "/adhan-home-app/staging/_expo/static/js/web/account-bd94124628ebabe6a7e3fff842421947.js", "/adhan-home-app/staging/_expo/static/js/web/adab-1b5544fa75900188fab98283174dbf22.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-2e941665f416fe98767dee647377c26c.js", "/adhan-home-app/staging/_expo/static/js/web/admin-e656d5bb51653a13cea4511b22b9bd68.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-917d1d313520c27d8e869e8f89f2b91b.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-95adebbf3052fd663e881284d7021b4e.js", "/adhan-home-app/staging/_expo/static/js/web/ask-652941fc771f1fdb05a9c66bc2f3c8e5.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-25bbcd0b67e82a3fa5c8730f7fb34766.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-022aa6685dfe2169fbc8170988fb66cc.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-c6f9ce9844e6bac8107c9d8371b1161e.js", "/adhan-home-app/staging/_expo/static/js/web/book-8d89d285f7bfcf5ae14224830d50e2fb.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-8ef8b2e9a3c620b0cce05aa44e35c9a1.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-2c9de94b214846a79ab00a8fc984011d.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-df3b328b8796140e515178883620df37.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-fd877835b7bd10cc575bafb27b9b9f02.js", "/adhan-home-app/staging/_expo/static/js/web/chat-d36ce7d96d18a1a0eed184f7f677eeb4.js", "/adhan-home-app/staging/_expo/static/js/web/check-872654a2d15adba2c06a0a123b0e6d78.js", "/adhan-home-app/staging/_expo/static/js/web/claim-3c5007eceb1e4c0a8dfec10e9f903055.js", "/adhan-home-app/staging/_expo/static/js/web/collections-fc15985df0ba78159f3a81538bfc37be.js", "/adhan-home-app/staging/_expo/static/js/web/companions-f0a206123623c529d7249f1243fc6133.js", "/adhan-home-app/staging/_expo/static/js/web/consent-ce16df471255078981539e6461242cfe.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-27e048aed57945ff8bea32ffbadcdbbe.js", "/adhan-home-app/staging/_expo/static/js/web/costs-046997c1b7e4986f764973788fc2326c.js", "/adhan-home-app/staging/_expo/static/js/web/counter-5dfd0e187e9fc6b677726e381d749ae7.js", "/adhan-home-app/staging/_expo/static/js/web/dates-fb3c7d5f7d05dab35020284851e56e33.js", "/adhan-home-app/staging/_expo/static/js/web/detective-d42f177346116205620887cdc226a47e.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-ca6cfaa3bab9fd99fb8b17f67a624850.js", "/adhan-home-app/staging/_expo/static/js/web/discover-b09b96a63f6866134232f67379913cbc.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-70c53d269a1e727c4fc46f7901155535.js", "/adhan-home-app/staging/_expo/static/js/web/duas-b7fadc36c2a8acaf5a172241adfe3c84.js", "/adhan-home-app/staging/_expo/static/js/web/edit-cda7dfe27d33f1dd03282045d83ab2bc.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-3383a3c55df847837b47083da11e0924.js", "/adhan-home-app/staging/_expo/static/js/web/entry-23b3c17b392500691e5afa3ece68f144.js", "/adhan-home-app/staging/_expo/static/js/web/events-ecd7f18dfbe69f648fad15aa818b1eed.js", "/adhan-home-app/staging/_expo/static/js/web/explore-c202ac59b3a498c8a97a83d27f9c1f5b.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-9009876d7b6f6a8c58283319ddd8957e.js", "/adhan-home-app/staging/_expo/static/js/web/features-c05e930c160998fba511bc560ea88552.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-7b431c48fb7562f2466bfc79772d4e44.js", "/adhan-home-app/staging/_expo/static/js/web/flights-7cf3b6f65ee6d6646e9cc320ca9db70c.js", "/adhan-home-app/staging/_expo/static/js/web/focus-322a8f5033cd7b2e5dc07d9383728c45.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-2666a6023f19be6a729b659efc29ee54.js", "/adhan-home-app/staging/_expo/static/js/web/food-b6e821e523a0ca95497d7389fe40674a.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-a152edf20f3dfe0080b9af26a528edb3.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-77156c70dc82a12ba2fc63bf0166794c.js", "/adhan-home-app/staging/_expo/static/js/web/french-c246b46e0775ecc53dfb411a94fd8f7b.js", "/adhan-home-app/staging/_expo/static/js/web/garden-f6fa31ef6999cff194f651bc92ce3226.js", "/adhan-home-app/staging/_expo/static/js/web/german-145a6550faa8d5974a32f69982cf0b78.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-23f7d344141d3b435f0b8e1d6ac3fbc0.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-27fbabf5cdd6fd2d79661e5a7b58570c.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-37020a15ea7d9b89f26672aadd69c1e4.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-b7f049241b1ecd36047928b47e23bf4e.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-b911b0712f1783adffeeb161e3eabab6.js", "/adhan-home-app/staging/_expo/static/js/web/halal-947d99479b30d96e815e3c1b8b42d3c3.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-796d4c68e67cfe5686451744504f5970.js", "/adhan-home-app/staging/_expo/static/js/web/heart-1097d16668526da433ae666833726a29.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-c2243ca913ef4e3c07c8a0a7b4b0b736.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-ae79d7986be6ded28912d16d0a66cba6.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-0c64fe05a15658b3830ca67bc9e9c147.js", "/adhan-home-app/staging/_expo/static/js/web/history-61755f7c4bf776e9ec969e2b76a45d33.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-c205a38354b2719f1d2ccececb1a0392.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-00a6e45a6473dc9db8ac6f22abe8e1fe.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-153d648a3780eaf2dbc62d0623b4d383.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-4440aed54b2cfed16f923ac74e9acf5a.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-8171daa47ea2a7191bc941901a034bb3.js", "/adhan-home-app/staging/_expo/static/js/web/index-07e8a910c4cd22d072545b4a4a3011b1.js", "/adhan-home-app/staging/_expo/static/js/web/index-3c73c06101f2863e942c596cf2387aab.js", "/adhan-home-app/staging/_expo/static/js/web/index-426508b32398035786abe41d69de402d.js", "/adhan-home-app/staging/_expo/static/js/web/index-4523ca838ba73aeb6408de617f6144a8.js", "/adhan-home-app/staging/_expo/static/js/web/index-48daa79a66c253a0707ff8d0147997b4.js", "/adhan-home-app/staging/_expo/static/js/web/index-4c94365d83db7a9a1ed540b434c64b67.js", "/adhan-home-app/staging/_expo/static/js/web/index-61c62faba2b242dc66a8dab9366f98ed.js", "/adhan-home-app/staging/_expo/static/js/web/index-6933e98663ad104942edc827df61a1b3.js", "/adhan-home-app/staging/_expo/static/js/web/index-79ab5fcfd5e9f6298c3c5bda8dc15392.js", "/adhan-home-app/staging/_expo/static/js/web/index-7e9f71ec503538d26a536ed52d5d7399.js", "/adhan-home-app/staging/_expo/static/js/web/index-8787d04f9cef5897fd2db530fc18fbd8.js", "/adhan-home-app/staging/_expo/static/js/web/index-917b2716932f7b092a001686fbd869f2.js", "/adhan-home-app/staging/_expo/static/js/web/index-9974eaef9913e0665eb723f60551ccda.js", "/adhan-home-app/staging/_expo/static/js/web/index-a82984e6acfcb4d84a4d99f54abe49ef.js", "/adhan-home-app/staging/_expo/static/js/web/index-affd528a677ac7509bf38623c0d71820.js", "/adhan-home-app/staging/_expo/static/js/web/index-c48cf6ccc1a6ade590bde2ce01f244ee.js", "/adhan-home-app/staging/_expo/static/js/web/index-c568b42fd8d460691aebdc9eca9b2f8d.js", "/adhan-home-app/staging/_expo/static/js/web/index-d4e3940c7d26c6236a3ad38268f82192.js", "/adhan-home-app/staging/_expo/static/js/web/index-d568dae5a12f555fa928fb662234b11d.js", "/adhan-home-app/staging/_expo/static/js/web/index-e1baea77e8cb863ef7417a0c4e7fde82.js", "/adhan-home-app/staging/_expo/static/js/web/index-e610d351d6ac94a539ff37b51aaf7a04.js", "/adhan-home-app/staging/_expo/static/js/web/index-ee729eca8d26999b5578339ac496a1bd.js", "/adhan-home-app/staging/_expo/static/js/web/index-fdcb08f8ec3cbf907249f8556c7653f6.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-7a292d293d44553639074af2ee097c93.js", "/adhan-home-app/staging/_expo/static/js/web/ink-e2e33deba42ac5eda0675125b7d32549.js", "/adhan-home-app/staging/_expo/static/js/web/install-4f0ef5037ebc43cee1e387e3d1bb5ea7.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-39911eb4730a10c12f2660960cba4137.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-5fba3a392b7d0e5b250458a2733a481b.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-1de3db2cd20f665bf29f95819862b00e.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-15daefafd7a0b0fe020a5c95d417aeaa.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-20e03478b48285df72915f3bcb3b17a9.js", "/adhan-home-app/staging/_expo/static/js/web/journey-0c4ef35a47d61392d25ce3ef9b74ce99.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-bc9ab22121d4aed2c125222fba2e4397.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-fa021998e24ebb5626da2f522630eecc.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-44ac2369c010855e661b6652bbdeef1f.js", "/adhan-home-app/staging/_expo/static/js/web/kids-849efa886687b0c1c64068bfc5be6368.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-9d3b0c7e1491a4c8685d7fa295039607.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-5cd8da0b816a3e44a7ef5d6856884d62.js", "/adhan-home-app/staging/_expo/static/js/web/korean-fed7e9784860bb9f2b88ad88972fb0f6.js", "/adhan-home-app/staging/_expo/static/js/web/learn-823f1e8ad2cbfe05cab71645764f2234.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-2fc1ae40db6895346a250adab1de4860.js", "/adhan-home-app/staging/_expo/static/js/web/library-2ff1f9eafa681b728b230afc6535e490.js", "/adhan-home-app/staging/_expo/static/js/web/live-412e090fa53261076bb6b7ba1a797b3a.js", "/adhan-home-app/staging/_expo/static/js/web/location-20fdbd00a3de96f9167b45c8517dcd4c.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-d4566e95f83e68abc2939b5650993431.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-5df27ec0046bc0f6a16a6fda79aa1e11.js", "/adhan-home-app/staging/_expo/static/js/web/me-dfcaf267292946d0eb87bb8a7e2489dc.js", "/adhan-home-app/staging/_expo/static/js/web/method-9414c61c3d05cc903bb5936f54c81ca7.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-36faf317dbe994c7cc48e58740dc991b.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-b386add4c7c09d81f324917f160bb165.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-0afd0cf3becdf9595d4aae5ab59c2db5.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-ed2d6ef42e3aa110608a620ae969d221.js", "/adhan-home-app/staging/_expo/static/js/web/names-db139e3ca32af5d69363ea232962707e.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-a1204c5317ec97474bff5fd5fd116661.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-6247cd4eced32226306e34ff6d7a05be.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-3611204036f9e76ca82f52900174e1b4.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-bbf9964741c3c57bbdd9169f0e8f8db3.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-74ab3af27780100b66d3a61e9ae4eba0.js", "/adhan-home-app/staging/_expo/static/js/web/packing-b4c2a467745c699e1cc24f35dc129826.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-6c7816dc6f896216add4cf0fbec838d4.js", "/adhan-home-app/staging/_expo/static/js/web/persian-d9a045057f1ff740a0582d659729d65c.js", "/adhan-home-app/staging/_expo/static/js/web/placement-91a260df7061f0bbde75e254b60be112.js", "/adhan-home-app/staging/_expo/static/js/web/placement-9c3293ccb4280f022be3d669f4243bda.js", "/adhan-home-app/staging/_expo/static/js/web/places-922a474b156211f49c31a40b49a6039e.js", "/adhan-home-app/staging/_expo/static/js/web/plan-a6806143ff5a68096a253daaf42cf434.js", "/adhan-home-app/staging/_expo/static/js/web/plan-eed0870401f40f836a844beccf5fad91.js", "/adhan-home-app/staging/_expo/static/js/web/plans-400ca37480f00f156fb3b39621b2cfea.js", "/adhan-home-app/staging/_expo/static/js/web/player-a48b6503a1d44e1da4fd74c39a01fe32.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-5b776d7b93fc59a3ed4013cd50f701c9.js", "/adhan-home-app/staging/_expo/static/js/web/practice-b3f209cf3f511c165c4a495a7b92596b.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-7302652f6036dfe5de290a2d73fb7e85.js", "/adhan-home-app/staging/_expo/static/js/web/premium-d8280ab51b95ed1a8ab77abd7999f3f0.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-e1bbcdfee6e699c6b1f0528281dc27b0.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-1496a2bc5d314ef634bdffe9ec18810f.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-1a9f793e98f715607461dfddb509d196.js", "/adhan-home-app/staging/_expo/static/js/web/protection-41212e369ac1cb085272359239abaa7d.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-3e6e71133f34f38607ca14b36554edc6.js", "/adhan-home-app/staging/_expo/static/js/web/qada-ffa1b92000ba6db124dd7eb17a0379fe.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-eed027687fa94c416c97d818daaa8f6a.js", "/adhan-home-app/staging/_expo/static/js/web/questions-c0a44671854eab7adefffac432d52c27.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-68f0d3eba88e1de393ca27f97252b683.js", "/adhan-home-app/staging/_expo/static/js/web/quran-7e40e84623bb6135fe5f664e9eeadafe.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-8f6d1b49278fdfb392532b9b9f2ee932.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-965650a323db9dd4da8d1a31f3c4cc9f.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-d5d4d6749a30a6315a90597818675fe0.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-d180a119ed52eda62575cf77817ec4aa.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-4b74684adaa12f8573ea49442d8f6fd6.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-cedfc2cf35f3251cdb9b06343996f78f.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-931def8d0848cdef221da3807377872e.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-d43b58dfd257797aea4209726e50de16.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-fca5d4d142bd8de93ebb7e65125d5753.js", "/adhan-home-app/staging/_expo/static/js/web/record-fb6b3027957aaaaa23fe7b31394cea30.js", "/adhan-home-app/staging/_expo/static/js/web/relief-4084fd9fbaac4603a325565c799f83c0.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-786d73691b980c6d6bf1af65dbffd075.js", "/adhan-home-app/staging/_expo/static/js/web/review-68af0e6e8bfd2d07333340387d6c73a4.js", "/adhan-home-app/staging/_expo/static/js/web/salah-256d65410ec3af8ec9aea8609e41d45a.js", "/adhan-home-app/staging/_expo/static/js/web/saved-9653a6100676b91d9abbdf5290f9e28c.js", "/adhan-home-app/staging/_expo/static/js/web/search-16019638cc82010702c7265e84ec94eb.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-c6c7bbf6948beca39e1d45324c15ad1e.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-bc8d7e8222415dbddb4c9627a936b82b.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-ac160909332f71b0a6e916764e19358f.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-2404039d4afc40f513455469093366f9.js", "/adhan-home-app/staging/_expo/static/js/web/settings-2cdff30b16a55b1f183a2d175def76f4.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-a9961b104407d418242e65c32fafaf98.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-efeb818b3b6f5def1635ca49c973b8f9.js", "/adhan-home-app/staging/_expo/static/js/web/signs-445d7cef7b67b72570452a4d0f8cb8e8.js", "/adhan-home-app/staging/_expo/static/js/web/sira-1967a208d42a3033a049badc563a299f.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-45e2d0a1afd8e6eba8631d3efaa80bfc.js", "/adhan-home-app/staging/_expo/static/js/web/sources-091f8be75010d33ba64060586dd2b689.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-90f8aa8625c75f5c795bf214033ff7a9.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-98124394904dd76581e21ac83ce70e09.js", "/adhan-home-app/staging/_expo/static/js/web/spell-65d0e766ccfba056630475ff4290c5ac.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-2c4b32f95b079ad4c95422c3fc91aecb.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-320b275ee2a3e1af96cd171bf8d435d8.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-e5ef29868b80ac5d7e8b41820ea00464.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-063ee1918bc6a79bcef1a30351e3d54e.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-30a1b4fa014d3ab4447b22ba3e00625c.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-f3e933953ca6693bc50e72664e4cba88.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-82b356dffd2255712b45aaaafd84cff6.js", "/adhan-home-app/staging/_expo/static/js/web/ten-a4b80d5fb5d86baa45644dc6ef6f6c48.js", "/adhan-home-app/staging/_expo/static/js/web/terms-8a87db2245a35ccaf81962088c2a10d0.js", "/adhan-home-app/staging/_expo/static/js/web/today-8270209687bac90d53654f3adba30f0c.js", "/adhan-home-app/staging/_expo/static/js/web/tour-92d36e2c23e3d656a0e687ed3a96b121.js", "/adhan-home-app/staging/_expo/static/js/web/travel-b36e6f3e016c70338b13b05e24398d54.js", "/adhan-home-app/staging/_expo/static/js/web/trip-c80ff3f5ec3f527a76f5fbc9817d281f.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-3994173b9f39338c8aa18812c9f9d4c2.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-4b6a339da747511afabc9d1809074790.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-af8efaf8f2f360111324d5348fff9001.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-e08c546f538b8830045e7357567624d7.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-a17b27ffaae5717cc90086da6cec5c6b.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-c70044cdb3812f6ba789b48480c578c0.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-4b2ddb1af2035346657b7931e84ad67e.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-3225143d58a7eadeace9f948d4177663.js", "/adhan-home-app/staging/_expo/static/js/web/visa-0741dae99174341c306c7dd46e395b8e.js", "/adhan-home-app/staging/_expo/static/js/web/voice-ae0611f8a1903f67e5f89474af032d86.js", "/adhan-home-app/staging/_expo/static/js/web/wake-7d90bff7da5218b9cf7112c25c9abc01.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-ede2ba58fdbe898730a14f5f0d2f3372.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-8e46a0363ed727dce34c5b19b2ab851d.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-c38a027194206e57126781bfe1aa3ca9.js", "/adhan-home-app/staging/_expo/static/js/web/what-works-4aafedbe8857807401aab50c51bf79fc.js", "/adhan-home-app/staging/_expo/static/js/web/women-e88c42ad25c143b186b1ce2507b0ea60.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-6b8d2d40649592988cd11fd558341df1.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-7c84f63364b257f60bed308193060ed6.js"];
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
