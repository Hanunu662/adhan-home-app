// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v172-rc13';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-f1d16da1f34b3b17a7a40a251b73ba52.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-4a0d4c221a77dd9d3745dfa55df1f1d3.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-09ba3bc919f2c4553c33d529fc95ce1a.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-a5f12775af711aca566e3d4125c83bf9.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-361fa851a06fee983eb18191fa0d7f84.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2c508cab94c14c4dc55433edb02573f0.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2d08f0dae2f55a43d5d56fed5ec3263c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-357579e1b69b753e52ab246b0b73943d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-371b059013918efb43db741b4e07b869.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-38b6e670bbfac37e18ddfbf2d46ecdc4.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a9c37116a37a9b899d5f56610ce8a785.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ba37be124a1d72094b38eb022dc2eddf.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c3f5d2debcb68232f91b90cec8085baa.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ea5f2925454cf98f99734171cb93df1f.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-edd8e514624a763ff5e5b3e6d885409f.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-f3534d955a39d389b585d69faa77c3a1.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-8aa2accc4ef6bd3828c61e7b6b100d53.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-9008c30206c8ec149e0d2989f2e935f1.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-63bbd8b84f06b9d86a4d94f3b1b7238f.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-d08137e119ccc0ffe883b663928dda44.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-bfc5c5c64174138fcaf397df908863b2.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-22422873b89ceb7adcfb6fd7fa9c7c25.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-953e623ddcee5ed1d076cc73aabe6f96.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-c2b7d8f6837fe404e0449d331a31df46.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-4a6ebf4558af51bfefaecd593bc41136.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-676774e6b19e752cedefde2098b9b5a9.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-8d16247e16dc6a2602a91468f73904ed.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-9d1cbb3f1648bbe3ca2d22b315d37bb2.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-a35969c3276c117857b933cddcbb6065.js", "/adhan-home-app/staging/_expo/static/js/web/__common-4028518a62d18e9bad03daaaae73bd9d.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-6b8c6332732dd62ec6ec559693f2a069.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-95387a92dca6fdb13297a7733d884463.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-b45fb50222fa8a83dfe65f04f82d403c.js", "/adhan-home-app/staging/_expo/static/js/web/account-842e33af286993c715af934b8b5cbef0.js", "/adhan-home-app/staging/_expo/static/js/web/adab-6a39826647ab3bfdc6751f26d4df65e3.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-f67d56e264c3f60f1d50cd5f3955fc14.js", "/adhan-home-app/staging/_expo/static/js/web/admin-0d648a1593c6d30e225a04abf1d3c03a.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-98d7694df870e93d6635e162c30256a9.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-0f2ee72f2c71149996cc98713b39d9c5.js", "/adhan-home-app/staging/_expo/static/js/web/ask-c70131ebf5792e11e41639ae04b0b5e3.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-5e66141d986a674025643b05857c1a8b.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-27b1f1a7747fdcd1f938b4fcf81e8f66.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-1e3632cfc0105c45bb2ff3592a06db12.js", "/adhan-home-app/staging/_expo/static/js/web/book-f39363738a977533499b10cef8f299f4.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-7f49262397926b95bcac689421e76856.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-2b036205d397bdc6963a714057aeefe4.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-c09f62ad1ae9f7140740f4c775e905af.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-60fd858b91366184592d6a469d08d61b.js", "/adhan-home-app/staging/_expo/static/js/web/chat-8d2211fb63eb0b2c1290e8ade9b2712c.js", "/adhan-home-app/staging/_expo/static/js/web/check-68b6817498dff4101bc5cac6d7b11f86.js", "/adhan-home-app/staging/_expo/static/js/web/claim-f8f07e52a2ee2cd59887152b8847aead.js", "/adhan-home-app/staging/_expo/static/js/web/collections-1361d468d5c49b4869996d63f76d4bb9.js", "/adhan-home-app/staging/_expo/static/js/web/companions-2373406f4c9c65186de0e50fb6d2feb7.js", "/adhan-home-app/staging/_expo/static/js/web/consent-66a917519a2c4b520b9c8812ebc5e1ca.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-14e8625e46694d8129db5bebb1b88b0c.js", "/adhan-home-app/staging/_expo/static/js/web/costs-12aadf19f9286d4ed049c93386301bf8.js", "/adhan-home-app/staging/_expo/static/js/web/counter-7e08108a02ec17bb6d636751e1365c8c.js", "/adhan-home-app/staging/_expo/static/js/web/dates-166554ae67f9df779d837e08268b56d2.js", "/adhan-home-app/staging/_expo/static/js/web/detective-bcbac36b94ceea5b5a544590739be717.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-b03672075d766e6a091734dd738022c0.js", "/adhan-home-app/staging/_expo/static/js/web/discover-98483c465e89ce9f8b023049fe40a4b6.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-c8ec44452ee473a26bc8b7fbb5f31984.js", "/adhan-home-app/staging/_expo/static/js/web/duas-1e586f420a2bfba602d5567ce63a2299.js", "/adhan-home-app/staging/_expo/static/js/web/edit-4a6ffeb0c8a51dabbc336f34763883b6.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-0139d906aeb3960a2bf3112146e80799.js", "/adhan-home-app/staging/_expo/static/js/web/entry-333a21d67339690dd779b09412cdb7f0.js", "/adhan-home-app/staging/_expo/static/js/web/events-40dc6af65fbc8fa5c5febb07e0ea8276.js", "/adhan-home-app/staging/_expo/static/js/web/explore-4bbccde3cda391d6e604ff8ba89995df.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-4734870659df1413d543fda82efa93fe.js", "/adhan-home-app/staging/_expo/static/js/web/features-e2a2913818bd5b48959f4aa8d99cd6c0.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-9446c34a29633c9d9fba27254f7c8644.js", "/adhan-home-app/staging/_expo/static/js/web/flights-ca3e510fe6808d79900765e11f1ff944.js", "/adhan-home-app/staging/_expo/static/js/web/focus-67ca190d5c3b9ab0c615f5da6c41bdb3.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-0eb1d97f2d37b2041ca3f793245a1b69.js", "/adhan-home-app/staging/_expo/static/js/web/food-cad15d3ccef1d5bd5a2219f989872084.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-1523672a5c314fc690faeb44d19d89bb.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-adba985c1737de9e8c33ec87c07e4b99.js", "/adhan-home-app/staging/_expo/static/js/web/french-eaf3fbc801924803c4f6f8e7d89a8926.js", "/adhan-home-app/staging/_expo/static/js/web/garden-1a4e4a2b9cbded7ebfc5c2fc0357561b.js", "/adhan-home-app/staging/_expo/static/js/web/german-62b1a7877f805e5ca97bb1929233c2a5.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-3e86b7265379422099615ec21b796131.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-50aa58dcddae466e1a2a8f77fc1b23ff.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-6ee1a62c775d8dfd8cda6cb536f4f8f6.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-6dccccf7d15f0487196c2d9ed6c93439.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-d342907c44f1841a83dcfc0ec3bb8a58.js", "/adhan-home-app/staging/_expo/static/js/web/halal-2f2b77702e19a4559339030897f2925a.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-ec9193fc704caab677d10ffb54f8ff37.js", "/adhan-home-app/staging/_expo/static/js/web/heart-ceaaf300a2c59a9b1c72b44494d6571d.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-a0be34336f30961a84a9eea01f01efd5.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-caad62d9ec3b20c993744fc55ed12acf.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-9ea18f9ff06956a609bfde2fb91e02f4.js", "/adhan-home-app/staging/_expo/static/js/web/history-fa3ceb20f3d2d3d97b5731d2adf424ec.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-eb6ccfa5b9f95f375eff5726a6194086.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-ea0c9bb4c93046442202a1b8153a1694.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-c3b669b2c09e3a813142f1c8ce8c7430.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-af87c18a2fcfe82930beb2027c0f0021.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-6b04cafc3a4bc4c6176cb1098a213ffb.js", "/adhan-home-app/staging/_expo/static/js/web/index-041685151fda52a59dc6b9281c91442a.js", "/adhan-home-app/staging/_expo/static/js/web/index-0b7b8e6b227d8dc4c264c2c795a2fcd0.js", "/adhan-home-app/staging/_expo/static/js/web/index-121cf259af23fa16d7f1c3f9f823a038.js", "/adhan-home-app/staging/_expo/static/js/web/index-16dc8a4d327ff0a093cf009a1dd12e49.js", "/adhan-home-app/staging/_expo/static/js/web/index-18d62dc49bb9588eeaa8f24faeae8c42.js", "/adhan-home-app/staging/_expo/static/js/web/index-1e44b14694818092876d57dbf02a3db1.js", "/adhan-home-app/staging/_expo/static/js/web/index-2fab3ad0ef7c93a8361052e74be8d9b9.js", "/adhan-home-app/staging/_expo/static/js/web/index-376e61f5cd2028a03bbfec8ade23bef5.js", "/adhan-home-app/staging/_expo/static/js/web/index-48b6011fd607b066f98ee00fbf8a6f65.js", "/adhan-home-app/staging/_expo/static/js/web/index-53f4cce93dada050e4c4b823a6625c5a.js", "/adhan-home-app/staging/_expo/static/js/web/index-63149c29d249add09f6aa7dac6b04e40.js", "/adhan-home-app/staging/_expo/static/js/web/index-683ed2325956ae166093e75ce8c69d3c.js", "/adhan-home-app/staging/_expo/static/js/web/index-822da54d7a9ce97c8282db67188fc12d.js", "/adhan-home-app/staging/_expo/static/js/web/index-84b80e98a6a40c4a9053a34a926a1c6b.js", "/adhan-home-app/staging/_expo/static/js/web/index-889d36e206cd2e48f2e2ee3c8e3c1812.js", "/adhan-home-app/staging/_expo/static/js/web/index-c1131543cbfd1be1da2a79f068d0224e.js", "/adhan-home-app/staging/_expo/static/js/web/index-c524f619e78886955c2628a0c5ddae18.js", "/adhan-home-app/staging/_expo/static/js/web/index-c72745ef8326df48b4e8a331042aafec.js", "/adhan-home-app/staging/_expo/static/js/web/index-c94bd35c0f911bcc2079c08e648c9052.js", "/adhan-home-app/staging/_expo/static/js/web/index-cc4274014b8fd64d22b65f1f1bf39c09.js", "/adhan-home-app/staging/_expo/static/js/web/index-d721c5787bb8cdacd7d556d7b3b1b05a.js", "/adhan-home-app/staging/_expo/static/js/web/index-e9c41b8b8bd73ce9086381f090a8353c.js", "/adhan-home-app/staging/_expo/static/js/web/index-fd34507c718d86dadcad9d948f844336.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-1980724bfeb34e36f440034f8480cfb4.js", "/adhan-home-app/staging/_expo/static/js/web/ink-cac432cac2515d3e26e84d94e14f4488.js", "/adhan-home-app/staging/_expo/static/js/web/install-57cb299681130230bf7e07f02f848cc4.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-7a5509f7c652ae0128f5247a259dba1e.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-2093b3245f41d50397e1e57845a89b6e.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-f8e865bfa840bf43c9b26771ab38b95e.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-0ed4c601479f79ad87bbadc8ac1df046.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-e6896fe0a25f7a3ae7142e59ce5a11cf.js", "/adhan-home-app/staging/_expo/static/js/web/journey-d18e562ca70dd96ac4a8d273b9eb781c.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-e6233ac051b18c73e8198dd5d68e4735.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-fdd7b38065d9be6d68bc19f6fd0864c5.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-941b57e78573e7af73828265c3172a11.js", "/adhan-home-app/staging/_expo/static/js/web/kids-f39b0381b7349b9a9a1a04d43eb22989.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-4caed7b65eb8b7e38c8ca35cdcbdfd40.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-d93d2dfceb98d5e4c13417339049ef3e.js", "/adhan-home-app/staging/_expo/static/js/web/korean-d39ee0c365f9b08ae108b64245e440fb.js", "/adhan-home-app/staging/_expo/static/js/web/learn-6d0168153bf172495c68899064d8d697.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-e69e5675a7427e05953ff0a7decc4596.js", "/adhan-home-app/staging/_expo/static/js/web/library-c71074425a61469e68974002be8dc6cb.js", "/adhan-home-app/staging/_expo/static/js/web/live-dd36b2fc65c54fe7702f63d400723fb9.js", "/adhan-home-app/staging/_expo/static/js/web/location-112e35f09f61e23e22d790e0ef46c67f.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-3e077a88b848c146e68aa7275857f799.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-4e3e7b87ffa53fb20bf9dc2384c87c6f.js", "/adhan-home-app/staging/_expo/static/js/web/me-51f02494c701c8537fb869e06ab7d38b.js", "/adhan-home-app/staging/_expo/static/js/web/method-41d0350157a5bb252bf6a4785b9da8e5.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-2f66023738a3b8a6ec37163e13be85ae.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-c815b85f29a958d6e4c8dadec034845c.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-4a95576d25cee3ca382fb9e4b51239b2.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-c32b8b7e35da65bf9eb15b0b627b7dba.js", "/adhan-home-app/staging/_expo/static/js/web/names-e908b878dc4afd292e6f912e31fc4006.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-3df985696e4f365c29f4a15adeb36556.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-3f8bdb34dbc1b883abc4b99339e2ccf4.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-4940362a2e47be7712c17144eb9809f6.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-5309bc511d1b174035e3e3a9aa006063.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-e333126a9ac56b1964a653e303647f28.js", "/adhan-home-app/staging/_expo/static/js/web/packing-fe734ab5644bb9e5a0e41317c4b16954.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-3fbbc8588a0837c534ec6279074aa71e.js", "/adhan-home-app/staging/_expo/static/js/web/persian-b86e5e423ce588bb70e2dc968b448f39.js", "/adhan-home-app/staging/_expo/static/js/web/placement-b47409605442845380d79c5cdf7c8724.js", "/adhan-home-app/staging/_expo/static/js/web/placement-f5b697eb46a14705650e4ab4ed2eb2cf.js", "/adhan-home-app/staging/_expo/static/js/web/places-8e7786b1ee365feb186f1916dbaca182.js", "/adhan-home-app/staging/_expo/static/js/web/plan-18f03fe27f467ae189aca85d94ef6f96.js", "/adhan-home-app/staging/_expo/static/js/web/plan-794a2093a1dbf2dd86e5cdbba1c5aeb0.js", "/adhan-home-app/staging/_expo/static/js/web/plans-d2f8a4be0e015ab6421f979d14497bd5.js", "/adhan-home-app/staging/_expo/static/js/web/player-f15e5a6fe8ae8dac2d591df547447d4e.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-27a26cef4aa068484e9353ea47559196.js", "/adhan-home-app/staging/_expo/static/js/web/practice-f056b79c59770d8b93668b77400bd35f.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-8ab69feb69f32604b7d503a9c649e850.js", "/adhan-home-app/staging/_expo/static/js/web/premium-9e3103e467df2a642a948818883155b4.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-f8707358dec4cfe0972531d37d40d920.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-50615d3a5182056f00b20f3d2dd1c3fc.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-6bb88919dc797db27517129435415287.js", "/adhan-home-app/staging/_expo/static/js/web/protection-7fb54bf1486b11e3dc4d92c432bb9eba.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-468c65669b3f36c5a7cb12a2160f5e5f.js", "/adhan-home-app/staging/_expo/static/js/web/qada-8b44ac2a556b6f8f4a4a18c4d04c4127.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-5457d088ebb203084215b2ced0cd362d.js", "/adhan-home-app/staging/_expo/static/js/web/questions-8e435821583cd6668d5df81285600b90.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-a1d89c882a2293638fe73f056b46c23b.js", "/adhan-home-app/staging/_expo/static/js/web/quran-2ac658c3cc02a05df64f1fee24e0d467.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-ba0a4c3a41c81ba1d82ba873b99cdcaf.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-e1681e987b4425c7050ec272db7996f2.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-83075ea55e90d7d0a9f0ec1f14e3a645.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-e5c75ffe7ddacd16937bcab8944b43e2.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-28c8d04d9f698d7703eeed89580710a8.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-ee4ec880f03466533aecd37864d0b8b8.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-dd71d625d79c0ad3d00d190131c6eb4c.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-865390b9a47d7d19049143e57d8c72cf.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-b7e5cbfcd6e2943979419a29dbb02da6.js", "/adhan-home-app/staging/_expo/static/js/web/record-743eb8f9ba9ba8330bd37ec4865bbb7d.js", "/adhan-home-app/staging/_expo/static/js/web/relief-5d4ef4b9ca25f482f40fc7e616bfe277.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-242e2b127261a425630fefade05f9875.js", "/adhan-home-app/staging/_expo/static/js/web/salah-4358b6fa11468b2874fa268d5334d896.js", "/adhan-home-app/staging/_expo/static/js/web/saved-1140b8d9ec3f786cfeb44c10b36b7d66.js", "/adhan-home-app/staging/_expo/static/js/web/search-c48d4af6f786169d62aa1170fb61e53c.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-9064a254890be7bafd797838e2291dc3.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-fb8018dc5ba2afdf8eb3376cedecb324.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-eba6652d45c2f2479a084d549007f88f.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-204e0a684506c9b55407196db84cfad8.js", "/adhan-home-app/staging/_expo/static/js/web/settings-7be0d40b0ad3024f73f4e92a7baa4e6b.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-531ea49d12b127f717489fb58fcaf95a.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-c953a6117fe3ae5135f7fde082f3e1ed.js", "/adhan-home-app/staging/_expo/static/js/web/signs-81e7e21cfb1e8cdbdc39eb33dc6a5438.js", "/adhan-home-app/staging/_expo/static/js/web/sira-c65f35bd7f8af33fe59a173fd4fd30e1.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-2c46598e15a1298005aa67a3d85df700.js", "/adhan-home-app/staging/_expo/static/js/web/sources-73090512cde79788cf771c3a9c61cab0.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-675b633bc1606ff3a5b28b4cfa95ad58.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-5162f666c7a36579df3538fe96bd1bb4.js", "/adhan-home-app/staging/_expo/static/js/web/spell-5e0d807b800887128cca158f9747109a.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-8d17b4bf264271894c83cf198f4ffa45.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-2e9c0b18e1b77fa117d53cce92927064.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-9783d9fc9d0ab53d6d8b1c770ba6d87a.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-53a1589c34f4736f3ec553bff10fd631.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-93bdf4da418eaf4ca185fbc490f48b55.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-730fb37cdecb4c689df2b3a5b49a1a34.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-068d4b42a79681367bc3a6ab2b6a568e.js", "/adhan-home-app/staging/_expo/static/js/web/ten-5af70b7cc576838cbfa49f4eb7880138.js", "/adhan-home-app/staging/_expo/static/js/web/terms-8bc8e6c2021d0dda8595787391494555.js", "/adhan-home-app/staging/_expo/static/js/web/today-746dfd6d90ea8faa63fe94e95c4be8d2.js", "/adhan-home-app/staging/_expo/static/js/web/tour-162d10d7b0c61d005eb26fbf729d8074.js", "/adhan-home-app/staging/_expo/static/js/web/travel-92eff67575318d5c7319cef9136f75dd.js", "/adhan-home-app/staging/_expo/static/js/web/trip-e29bffd1953556f22aa68054c69914ec.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-a6f1ce8690fe96f93301246ae9fbbfb0.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-a9dc075b1cfbbb1eaa7134a4f47314c8.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-05f9169708a1035f1661960b18de0048.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-70c087d5e46a1ac77a927c43cd47a200.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-1aeeb866cf416368c806f9ca4a7a5d17.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-00e9a3c6c25546855f05f0582cfdda08.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-76c233e06755259669ceeae3e0d48768.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-f16324184aa0d96ef50c24820252ca6a.js", "/adhan-home-app/staging/_expo/static/js/web/visa-20e43b2e92db078d188c0aecfdd2824c.js", "/adhan-home-app/staging/_expo/static/js/web/voice-aad027dc02cb9296ab0604bc8c50d8b8.js", "/adhan-home-app/staging/_expo/static/js/web/wake-bd0386363e9306e545c3e4c1a665bcd0.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-2a3d4f8f3b4eb988b96585d364673f38.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-9ef9eef32d8ca195e74ed4f7c5903ea3.js", "/adhan-home-app/staging/_expo/static/js/web/women-50efc0a5ab85f7a58f9b568f44c16ac3.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-2cea9eac30e5e6c8d4de48f8df9f20ca.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-c349ae33cca725bdeb2ff6d5f29d2721.js"];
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
