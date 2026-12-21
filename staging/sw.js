// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v181-v181-rc1';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-fe05a54f597f5436768220799f7d7860.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-1907a621c7e264e72636f1fe7c64aeff.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-454c8cd7f50eb807f0cc42df136e5f02.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-8afd862c5041301dcdeb229febfe2590.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-743aa13c4fc4e8d320aef65c6e668a35.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-173cd872517fd409db7c0b4c461ba20a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-1db6ab0ee91259ba2ca3fe525dc6fc9c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-5818956809ad6338b87a4b1d5c16f474.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-5bc57cf44feefb7d7a79550a82b130e3.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-8ee4bd04772c1b301c2989d91f24103e.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a43e8f80f90464543816a752470e30a7.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-adc7672b4507f2e60f458421dfef4152.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ba2152a72aa02f8d5b6c441f0fac59b3.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c077ace8c10b8aa259dbefbfd5cbea30.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-d0de588c5a10eb0a58c7a1ca9dfb5b33.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-f3d66ea6f80b8f0eb62137eb5420350b.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ffbec706d5862dd71ec4ad76bebd9f6e.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-b7bf71f5403732448ba82d392031b79e.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-55d0576766ee4f34f4614064b036c90a.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-97565101853995e2c07d3b4eda53b120.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-fa76f3299f4de6125e26df12a4b21c75.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-d383cd1dcec9756a737bf11ce93a99b7.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-ec19e78c39d951f457abdcdc40b60748.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-f7bd43cddca1c7935038c4bb4b80e098.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-51a04331b8a1c97a8fff00bcdd4b31ce.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-1bbab480d93f7266a949eb42fc4a0bb3.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-6c0b86bffbf6d681d750ee77f9e5f8a6.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-8971971a9a15bebfd06978ac7574bb5c.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-b3d9b76baf0f8d2fbbd6a4cbfe93bd68.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-bbec04cb24d387e2ad000647331260f3.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-fa75c5ed3025d28ed72080fd1cddbb16.js", "/adhan-home-app/staging/_expo/static/js/web/__common-0e1301d5428e4f59a1f0dc8d202ac778.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-5cf243d427f0363e7573c2658bef6423.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-9caeb499d4f6dc2dc6967faedd5b3472.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-8898d222f0353b4521010b1cf7f1b082.js", "/adhan-home-app/staging/_expo/static/js/web/account-2d6628467386287c54735a76ca78364b.js", "/adhan-home-app/staging/_expo/static/js/web/adab-7b54f2ac58a1a8612b6c1407f41e40d3.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-now-9206093c1e814771361095ac3a4b56cf.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-128b7b060ecce7a4cf81f0faa5b9b864.js", "/adhan-home-app/staging/_expo/static/js/web/admin-23678068e25922b0cedbc440524e41bd.js", "/adhan-home-app/staging/_expo/static/js/web/app-lock-df0e5f7289574a325069bebd71e72f97.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-4b9a7ef65d2a391d628cdc57917472a0.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-a5d6fe3e4f62a0bda738e5a6acf19102.js", "/adhan-home-app/staging/_expo/static/js/web/ask-c4494f3e1d2c2a7c5d7f386b9739da0d.js", "/adhan-home-app/staging/_expo/static/js/web/audiobook-0eb8c3969fa16014bb7eb52821319002.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-25bab514ff1660d303fc50e991cc58b8.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-ae04b60f7e63196c67e7c103a82abcb1.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-93525e9cf3f5c4bffafa1c1e1c33a19e.js", "/adhan-home-app/staging/_expo/static/js/web/book-20a226790977fdd32d4518184e7eadbf.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-f1a17337e712b57056888f2661acb761.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-18c24a5c28c0b8a7f817238c71b0c15c.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-dacd4a697370fb0eb9933ac844bc073c.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-69e2eee29afe9e87464e754b0107cb78.js", "/adhan-home-app/staging/_expo/static/js/web/cards-c6f06be389c52869b8778cc249d4a1ff.js", "/adhan-home-app/staging/_expo/static/js/web/chat-730c7ffd8b0152190e86c9e7a1d5d6ba.js", "/adhan-home-app/staging/_expo/static/js/web/chat-cec757f43aeab3b7e1c013a8fb5f72e6.js", "/adhan-home-app/staging/_expo/static/js/web/check-c2309c2a222087c9fcca0d603469f4ce.js", "/adhan-home-app/staging/_expo/static/js/web/claim-c3474e7de1c34f24798b437a92dc5196.js", "/adhan-home-app/staging/_expo/static/js/web/collections-96f0f37489a19faf2ef5966af2d3fc8f.js", "/adhan-home-app/staging/_expo/static/js/web/companions-c384c286cc2ae189d27a3e16039adce5.js", "/adhan-home-app/staging/_expo/static/js/web/consent-9925adb26a2abc9714418cb7eceb1440.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-ffb4b1812354c81c68061b1183572377.js", "/adhan-home-app/staging/_expo/static/js/web/costs-8ad2b25609f6072ab22159f25118ad15.js", "/adhan-home-app/staging/_expo/static/js/web/counter-80c8ed8fb4c044b8e2b81876484ec91f.js", "/adhan-home-app/staging/_expo/static/js/web/dates-ad41f9cd25170b79360b5792349f06c3.js", "/adhan-home-app/staging/_expo/static/js/web/detective-bb47e121679d9a8091a10b697faedcb4.js", "/adhan-home-app/staging/_expo/static/js/web/device-tests-dc972ef521f57cf5b942adb35fbf812b.js", "/adhan-home-app/staging/_expo/static/js/web/dialect-815538a57d59db454852ddca4474d5ef.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-37f7409681abbd18bbe97dc7d180de48.js", "/adhan-home-app/staging/_expo/static/js/web/discover-02ea9808e61e78ddb74c8391e0a3f7f2.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-b9b8195d818a2482a0d775b5d6245bc8.js", "/adhan-home-app/staging/_expo/static/js/web/duas-3f8b8d341427e88861a28d7425797bd4.js", "/adhan-home-app/staging/_expo/static/js/web/edit-17e20afbc61d989e72d1048e419ed380.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-f1e09f684d7f9db7f3f4990b3917c43a.js", "/adhan-home-app/staging/_expo/static/js/web/entry-0e00c2d3c265f5342a7850097cf1a7c3.js", "/adhan-home-app/staging/_expo/static/js/web/events-b5c40b2ff7869eeeb6c8de40a59a0c40.js", "/adhan-home-app/staging/_expo/static/js/web/explore-141728f25275d3dd18da959183667860.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-77c3fff8ad3a3786ebbf005f04f57fb6.js", "/adhan-home-app/staging/_expo/static/js/web/features-44b2f93d963e5a8b248f4ddb44775d09.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-663e6abdf24f0e370187757c70e6bbab.js", "/adhan-home-app/staging/_expo/static/js/web/flights-e85ce5ff6111bb018b35fa44337392cc.js", "/adhan-home-app/staging/_expo/static/js/web/focus-f957e0a98878506ead945cda9fb0cb1d.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-6de055929b0adbd9254b97ae07bd0cb9.js", "/adhan-home-app/staging/_expo/static/js/web/food-25b6e13d70b0f37f8614f42092526e89.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-ed524d633f65534524039507c36ebfec.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-57da397dac89549a1d9c79555d797a9b.js", "/adhan-home-app/staging/_expo/static/js/web/french-758b5611cb0b45678527ff217652b7d3.js", "/adhan-home-app/staging/_expo/static/js/web/garden-f7440086ddf5cf9202cb8db78e471673.js", "/adhan-home-app/staging/_expo/static/js/web/german-1078025f91f8a05424b45edf0aadf248.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-6ed71f689761ab72c22d091805f507fb.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-a5afcaa20b81e093c29f6f54006ee812.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-lists-d46e89b59fad177dbc6aff74a268b4cf.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-837a40b381df76c23506f5e94362662b.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-34f5bff470868c9cc19ede5a4ec250e4.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-7e5213273c20a6054f780ed4e2aecef9.js", "/adhan-home-app/staging/_expo/static/js/web/halal-e8e6a33233ad6b17af978aca02215396.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-0a4fb8ff1a3991b827a2ab5a239a9618.js", "/adhan-home-app/staging/_expo/static/js/web/heart-bfd6665d19bab6218df28f98960ed4e1.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-ff44e9f37ab79219be90fff18a686b4f.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-82e58bf345b41d0fe6a0a8410aeaef27.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-299420cdc80f5bb2f22a41ccb8ec672f.js", "/adhan-home-app/staging/_expo/static/js/web/history-37ff9bd8dc2e242d14f9cb0b3b2df159.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-f9652ee5499258c4c3940d0c105f357b.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-8d764be170e3820128d4c16272759f37.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-5d8af28eac63b29be5153b9d7e64439d.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-70ee6572131868d2ba8753185cf8fbe3.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-d115d690fa5c96c8f6719671a9ada7b8.js", "/adhan-home-app/staging/_expo/static/js/web/index-00424e98f6823ba5cbae1e061efe81ca.js", "/adhan-home-app/staging/_expo/static/js/web/index-0342d802452003f1c3124890fc0753a8.js", "/adhan-home-app/staging/_expo/static/js/web/index-09cbc47c7d7d3fb93e65a6b06141fb4e.js", "/adhan-home-app/staging/_expo/static/js/web/index-1ba24539ecac9c908d3d731be6178da2.js", "/adhan-home-app/staging/_expo/static/js/web/index-2711cf2348373c36445d717d061af35d.js", "/adhan-home-app/staging/_expo/static/js/web/index-27d29374afd90ef9557654923e7947a1.js", "/adhan-home-app/staging/_expo/static/js/web/index-2f387330bd082c6a69244518dc771ce7.js", "/adhan-home-app/staging/_expo/static/js/web/index-3b64eeaec221a2c269c15906852b4684.js", "/adhan-home-app/staging/_expo/static/js/web/index-460cf259481cf923c11e31c029a21206.js", "/adhan-home-app/staging/_expo/static/js/web/index-576c12d51e3a45a3048c6ca547291b61.js", "/adhan-home-app/staging/_expo/static/js/web/index-5d491e391afee164aae2333592c31898.js", "/adhan-home-app/staging/_expo/static/js/web/index-5ff6c9b1b53d47d4ef3bfa0e8d94e16f.js", "/adhan-home-app/staging/_expo/static/js/web/index-66e08b2fcdfc7ad780b364edb07e8171.js", "/adhan-home-app/staging/_expo/static/js/web/index-71809487bbdc4beb1abe22ef293fba7d.js", "/adhan-home-app/staging/_expo/static/js/web/index-7ddbe999fc5a8878970c4a243cf9c7ff.js", "/adhan-home-app/staging/_expo/static/js/web/index-a2951d3329dcec64bf17cb6297d93834.js", "/adhan-home-app/staging/_expo/static/js/web/index-b42cd7cbec5a712789f4cb50a9df833a.js", "/adhan-home-app/staging/_expo/static/js/web/index-bca16624b9283eb960b798759fbcb584.js", "/adhan-home-app/staging/_expo/static/js/web/index-bf5c35c86b80a02727b75f2089254798.js", "/adhan-home-app/staging/_expo/static/js/web/index-cdcf57ecfea27fb49f7735fb4c7d5d42.js", "/adhan-home-app/staging/_expo/static/js/web/index-d02caaa84ddda4f79c5c5b57426cf770.js", "/adhan-home-app/staging/_expo/static/js/web/index-de5a2120a5fef65444f611a66f31c02f.js", "/adhan-home-app/staging/_expo/static/js/web/index-ef3139d9be28bb0bf3db1fc338b033f6.js", "/adhan-home-app/staging/_expo/static/js/web/index-f61f437a784b1e19045d9bd1ee0c43fb.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-5c4739db2f09318f6213f99522bfd033.js", "/adhan-home-app/staging/_expo/static/js/web/ink-c33ac0c6f8d19f945908666c9db0dd82.js", "/adhan-home-app/staging/_expo/static/js/web/install-39de98590fce753d9f302c2b1162c7d4.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-c7c11c55f9dc7b0da44bdb3813e65759.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-f3dc64eddf362b27bc458e3a4a8d3129.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-60ecd66ed3f8c745864177c6c9566c46.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-05cf3c6bd776fc3f8d43b39d2fed8938.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-99a0b62ae0cf046b35d5a50a869a1143.js", "/adhan-home-app/staging/_expo/static/js/web/journey-051b2bfa57aca294be26372a576ffa5c.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-21a335b0a3827868572eb8be911b6146.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-ffb81a60c9dcb218d8c3278c0008c4a3.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-c4bddda4e232bbb9e187e46c9b96cee8.js", "/adhan-home-app/staging/_expo/static/js/web/kids-6ae02811aebb045249f1df34928b0eb8.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-c7d7a438459c8b623066e43a6dc0ee5e.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-082fb80e35423eefd282e34436ab02db.js", "/adhan-home-app/staging/_expo/static/js/web/korean-b4d5001c0f1c1cbca52c8cb0acbc637b.js", "/adhan-home-app/staging/_expo/static/js/web/learn-da7f2bd199dae5f96fcca4dd7222114a.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-130486531610b00e7efb98f5dc05292b.js", "/adhan-home-app/staging/_expo/static/js/web/library-87504bca5ff1aeca4c1259dfafdbb365.js", "/adhan-home-app/staging/_expo/static/js/web/listen-6bfbf647918793df5bd8d791d0b17420.js", "/adhan-home-app/staging/_expo/static/js/web/live-2017986ce3c4348f3a01d44b58ae3f94.js", "/adhan-home-app/staging/_expo/static/js/web/location-0b9a7944c7bebabcd0da6de217f7fa06.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-8de3b56a48680050f3f935a82b0b48e3.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-47b46fc6628e377e16a236ec26cb9e5a.js", "/adhan-home-app/staging/_expo/static/js/web/me-f38540479414063b9523a3d1609b706d.js", "/adhan-home-app/staging/_expo/static/js/web/method-a0aa28d5d38fe37671330beb491a0b23.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-dbafa154311d10cd6c81066b66a3af89.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-0ac470f80aaeec3aab35853e3821bc25.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-9891c259110030be33e235cd1b91cadf.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-31e5d0560b8b5e2bd78ef0ae61ced647.js", "/adhan-home-app/staging/_expo/static/js/web/names-145a1e908f9db622ed51826e7388aca9.js", "/adhan-home-app/staging/_expo/static/js/web/names-46676c7cc0f17f085f18615b2ad1dc67.js", "/adhan-home-app/staging/_expo/static/js/web/names-watch-08273df8ba64817b0251d9daed5f2477.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-18e04c2d245e8ae139561a64b7055b94.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-c962b1844849db0b904acfb78e25f74d.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-337d703cd562ac1098e36b4d770fa573.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-32c8fe565fed2bcdee52d589875008c5.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-88a5365d4f55f7807ca94c10079e9c3b.js", "/adhan-home-app/staging/_expo/static/js/web/packing-2f99f378510d41239b5715281f55834e.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-d1b819bcccb4f7a4585c292163131e60.js", "/adhan-home-app/staging/_expo/static/js/web/persian-457e3b5cc437c00d1189dce913a48f8e.js", "/adhan-home-app/staging/_expo/static/js/web/placement-ae8f4874bd660f42969598a8470a3a78.js", "/adhan-home-app/staging/_expo/static/js/web/placement-d3f974570e7fc46377731cb2770e9067.js", "/adhan-home-app/staging/_expo/static/js/web/places-b2e3260196175c3d32edb1a76ab3e7e5.js", "/adhan-home-app/staging/_expo/static/js/web/plan-cda559624ad228541d07b42c5f2c8ef5.js", "/adhan-home-app/staging/_expo/static/js/web/plan-e2c5eda244aef0e1cdc7eee7f32b95bd.js", "/adhan-home-app/staging/_expo/static/js/web/plans-6b6a54fbb5807c8c241a67868724ddcb.js", "/adhan-home-app/staging/_expo/static/js/web/player-7f79ade4a1cc2b9fbc3a3982c46a3f25.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-f6c6c7f5ce214d5b15b49362ae33bc1a.js", "/adhan-home-app/staging/_expo/static/js/web/practice-c7241e1310933a521ea6945403d74840.js", "/adhan-home-app/staging/_expo/static/js/web/pray-now-68fcf5c3bc0026634488429a6841453d.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-7226040fa0024534cdfb3308538173b5.js", "/adhan-home-app/staging/_expo/static/js/web/premium-55c0949959c6b10d18691dff962cd247.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-96d39bccd6486faead4068f96233ebd2.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-6717675e080dfc46ff248b6adaae0a0f.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-a52c9cb4067f066e4073ff553ad7f1c0.js", "/adhan-home-app/staging/_expo/static/js/web/protection-c43333e181a26e1cff092cf5ea0a17bc.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-7f03f968ee2c3a204c2f20a589c64873.js", "/adhan-home-app/staging/_expo/static/js/web/qada-fb1b7763e0bda4ae1b65b8b6ae71337e.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-71057538182ed659442ae7d4eae420b9.js", "/adhan-home-app/staging/_expo/static/js/web/questions-08fa830415151e9bce1bcbaa73925ab0.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-a366f930a77b8fe08b9cea2bc7f5e536.js", "/adhan-home-app/staging/_expo/static/js/web/quran-15229534c9622e4bca13477331e3c5db.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-0592c5a235b6c7019730c64d8b4d021e.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-4c36f17099413a307cf700d55a70fcf9.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-5b6c4685050bae12ffc812160c820080.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-81123ea55123e33eb3f319f81ec0c3f4.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-0c834d7d2350aa69def3cf13b51c4e92.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-6b397acecf64b91d3352a4b601741e0b.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-23ed7a921ca924355080dcf157a5a796.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-33b3566cd5bc77c6ca684fcf79e804c1.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-e7f44764b5125e92d003f0a13727173f.js", "/adhan-home-app/staging/_expo/static/js/web/record-9f5d14d83e824d56bfa1f9634929e6c5.js", "/adhan-home-app/staging/_expo/static/js/web/relief-fb578db4cc2d65046682b9afffc542ab.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-7e656e76fb4a77bca883bcd973a6e26e.js", "/adhan-home-app/staging/_expo/static/js/web/review-1181e60844cc2ad048091cc1d17048df.js", "/adhan-home-app/staging/_expo/static/js/web/review-6d884acd0b97c3719a51f7c42b3e536b.js", "/adhan-home-app/staging/_expo/static/js/web/salah-0b5a2823c2d8c2205e3b7a6788edca79.js", "/adhan-home-app/staging/_expo/static/js/web/saved-0d25192e7f954ca5a12800c986391e66.js", "/adhan-home-app/staging/_expo/static/js/web/schedule-a88898d1d32fdd27b4c66c2990781136.js", "/adhan-home-app/staging/_expo/static/js/web/search-4a3dd72a24b69143d60e0f18d083821c.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-5d9eef47d2b5451e2962836cc9afeb7b.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-e1bb32675bcc9304490bdb9d788d6db9.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-086cea74ae50edae45a160fca74a3456.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-57dad33a772a94b03e1442ab2cbbce37.js", "/adhan-home-app/staging/_expo/static/js/web/settings-c85938cfa1f99b345c73d5a8609841b1.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-1bf469354714434c2223aac176041b7a.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-83613d536f1d296bba67820d70104f6d.js", "/adhan-home-app/staging/_expo/static/js/web/signs-5f686386b85f50c09a8cc49b6efaa820.js", "/adhan-home-app/staging/_expo/static/js/web/sira-a6acf23c201f9b16d64f2b393a49ea21.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-e081f9dd7672f8f775224cdc4dd13f45.js", "/adhan-home-app/staging/_expo/static/js/web/sources-7696365723d6019608188e24769e5e68.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-63d407ad7927cf0bfc2169974e391c1f.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-0bc539195fff1878dc59eaf85fe77818.js", "/adhan-home-app/staging/_expo/static/js/web/spell-f3bb2e2a7a90491c5ce874c5ca7489a6.js", "/adhan-home-app/staging/_expo/static/js/web/style-5470c9adf7394eb1ae1fa417f2567605.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-b4553850fe4608f43a4d6310c33d7f51.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-a4f6056bcf857276b797ae1347806092.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-89b7a748ce13fb8f3864901bd57ed4af.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-a8544d84e1d4afc3c68cd796b012a038.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-9c6901b723233b6775a5f04bbe3a27a9.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-4d540c0155de44e48048d51fbe0173eb.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-adefe6c63785469a606e334703f57d39.js", "/adhan-home-app/staging/_expo/static/js/web/ten-72e360eff5f26cd0c52f1faafb2ff97e.js", "/adhan-home-app/staging/_expo/static/js/web/terms-f265f7613e44e574a46ab208115bed58.js", "/adhan-home-app/staging/_expo/static/js/web/today-e33f1285f69cae84987293a5ac633ca3.js", "/adhan-home-app/staging/_expo/static/js/web/tour-be24b69f5fe0627a1ce1e538a2d8ba41.js", "/adhan-home-app/staging/_expo/static/js/web/travel-6f77e3b83857a95123fe231fdfa98fcd.js", "/adhan-home-app/staging/_expo/static/js/web/trip-17a6342408a5b161338a1a625c59efd6.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-897f8057019e12c9924a52a98ec730c4.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-c9d9e29dc3675012c058162a9f90c4c2.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-call-2a86f3be120af3af5ce9c4726b3753b1.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-f83eb9c807070ff21c5cdbf8f12f00dc.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-c6e3218b175f450f7cef36721776499b.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-22db9532c14107e16d392a16eb309181.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-4244ef7a5b78e9e9f4d63a407dd5befd.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-0c7ce823e59ff8f38972b0a4ff31a2ff.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-3cbefae855f06f8715e932f75d77103f.js", "/adhan-home-app/staging/_expo/static/js/web/variety-9e0e047ad5b9c478394c63802bfaa671.js", "/adhan-home-app/staging/_expo/static/js/web/visa-eb5f9fc24a7148f60817ec735194d48d.js", "/adhan-home-app/staging/_expo/static/js/web/voice-fd34249b11639b92be98b9a0a30fb62b.js", "/adhan-home-app/staging/_expo/static/js/web/voices-c81f377303ad50e3cf283e2dd312b8c0.js", "/adhan-home-app/staging/_expo/static/js/web/wake-33b1b4582360c30df80fe71f2b02ebd5.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-0c780c9059e2a4b4003bd0ae7211dbff.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-3757586208efc0602b6564ecad76ab90.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-6f91fe5ebbd270051e2ece6d2eb72692.js", "/adhan-home-app/staging/_expo/static/js/web/what-works-524420be0629b2f0bc63bea049703d85.js", "/adhan-home-app/staging/_expo/static/js/web/widgets-97db7fb72270f182c269bba25a428491.js", "/adhan-home-app/staging/_expo/static/js/web/women-36ffd317914de59f26321f63051c76f4.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-28b9b307a02a81d4dfc3451b121e44e0.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-88741c7019858f37c46eea83e31e9c0f.js"];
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
