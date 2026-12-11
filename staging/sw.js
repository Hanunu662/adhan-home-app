// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v171-rc1';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-9000d795e3f6a272d015b621ad4ab16f.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-dae3da9327fd7aed4fac6e6e9bf9b04b.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-d114b1f2b63945fc425d543efffd5d50.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-f3068f334bc01ca229b09a7c786db61a.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-a720bfc164e44aa66479d0347fdbc865.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-4e6803ce85ee5daf8fb46531297119f8.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-5e63ab4dbeaa8bd480e3b6fc9b042f76.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-6af73e9ca1065c349fcc0abb1a23c70c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-71db57d1d8a64cfdf93db435ffcef17a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a79d20e00279119bfcbbeeb76a850530.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b13f23381e570ec13b7206d0e9e526f5.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c8ce3f37d98b705e1841cdc3f0aa6f95.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c8fc90bd8844787bad0fa523208379b5.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-cbc23b4c919e91014f97079fe70e0d5e.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-a0e8f800f8efaeb0b6832dce6391e13d.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-3ff07437f0b098b4e5fd94201f5ce7a6.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-3909040d81f6e7b1f3d88512f38591c9.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-4239a0e9e33ded8137c605f841547c99.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-f2244133bbfc313db44459a98efe8efa.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-754c05dc5701c32ef19ccf3c512b8754.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-f2a1d30861a1feb67f64af59f0393b3f.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-67fe6caa33d2aff4b56a2e22af1592c2.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-933cf3d46ba2b79ddfcbb2ecc6bfd04b.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-ac0408c7e42a3a0dc02e2c54294a10d3.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-de0c39bf0f6973793768f6e4c71e6c32.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-ecafb43a34660498ef6add455545ec3a.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-faa08a45e6b23136a86f0890da981386.js", "/adhan-home-app/staging/_expo/static/js/web/__common-dfb4e8f36fad5ef4551013018be653f3.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-3840aad467d5ab8fc8245d910b33e33b.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-d8fad862117d2070494e9275f3ff321f.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-e72f5d70eff544474d996ee1d337a661.js", "/adhan-home-app/staging/_expo/static/js/web/account-6b0460b0645f3724725b23693bd20d9a.js", "/adhan-home-app/staging/_expo/static/js/web/adab-8f8a86c2a070c52378094f1f622ac0ab.js", "/adhan-home-app/staging/_expo/static/js/web/admin-08fd823fc35b741adee9982c8eff2bb0.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-f738ef755b0f954cde7ae791f7d15c0e.js", "/adhan-home-app/staging/_expo/static/js/web/ask-742e028274b01db468b5ed0e7c12d4be.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-d84ac1e806f8928e690e00f5f91f33a0.js", "/adhan-home-app/staging/_expo/static/js/web/book-f17ba287a1920c59f0b093002f53981b.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-4d854d6ffd8768b941718ac61b75fac2.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-0c3535e8efd64f16e428d4c75f151a5b.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-2e206d6c1ad9f02e59b1393029c00529.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-89c7ee0d9e184d2d7e9b9da97b6589ad.js", "/adhan-home-app/staging/_expo/static/js/web/check-fc532b385ade75942d3894eb6438eb04.js", "/adhan-home-app/staging/_expo/static/js/web/claim-5134bc469bccd3dfa73f76343cf0e9e4.js", "/adhan-home-app/staging/_expo/static/js/web/collections-e8fee7c8cc9fd862c8a1a9cc5171d8ba.js", "/adhan-home-app/staging/_expo/static/js/web/companions-792fb07a66bab7d41b713d2c9122fe0c.js", "/adhan-home-app/staging/_expo/static/js/web/consent-bed57495512b3db715830e32f3f65388.js", "/adhan-home-app/staging/_expo/static/js/web/costs-5108e10a3dcb9bfe7dd1ede12bf20b1d.js", "/adhan-home-app/staging/_expo/static/js/web/counter-dac5bfb41ab48720590143b6bc0d18bb.js", "/adhan-home-app/staging/_expo/static/js/web/dates-03b4983b68ee93c9db72fed80c8398a5.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-66ac1c48426dbadd265c0ed2530e109c.js", "/adhan-home-app/staging/_expo/static/js/web/discover-e531a9ab9758cf9de1e1b924366e7a19.js", "/adhan-home-app/staging/_expo/static/js/web/duas-6fa524cac155174c84f4e036e0b1b967.js", "/adhan-home-app/staging/_expo/static/js/web/edit-239ec79f0585bbd60953859ae5cb8eae.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-166beecd0e949d201c3312186d7c9e85.js", "/adhan-home-app/staging/_expo/static/js/web/entry-c29f418e0b13993558f00e01c0d7c1dd.js", "/adhan-home-app/staging/_expo/static/js/web/events-a710e12a69548afe67aba00c12b68979.js", "/adhan-home-app/staging/_expo/static/js/web/explore-b2f275ded386e940b88981552fbd6d6b.js", "/adhan-home-app/staging/_expo/static/js/web/features-c686f3c6ec04d3f8ba8bb930ee4d775f.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-0543bf85b7ce1a91cc4bac9547836ba8.js", "/adhan-home-app/staging/_expo/static/js/web/flights-03865543796fb6a6b552a79104ab9fd5.js", "/adhan-home-app/staging/_expo/static/js/web/focus-eb43906e268e7573aee0230b18ec6fb8.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-177f7547e05757f56836f071bc3a43f8.js", "/adhan-home-app/staging/_expo/static/js/web/food-354c90c9f95578ce6cdb0de4a79877e8.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-66f04ca7746280a7909ed2b2aa3004ba.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-871877dd95258b3f12781e65a5291a19.js", "/adhan-home-app/staging/_expo/static/js/web/french-1a9cf98c1c69c95c2aeedddc2bc0d6e1.js", "/adhan-home-app/staging/_expo/static/js/web/german-4b0f59f475858d88ddb81314e50a82fa.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-ac9485fb027342c9ee6719c6c99c2a3f.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-c7bf4ea05e7660a97719a6991ae625a4.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-3eb87b8b2c74d2d48cf7096cea32363a.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-68b0a0bcdd8e22234d58bf7ce665a1a0.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-99503e7a5bb93073ee44786b3dc0b7de.js", "/adhan-home-app/staging/_expo/static/js/web/halal-878165bc0a813481359d600e792b7155.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-d6c78d5ad913f94a1fdbff66586002e0.js", "/adhan-home-app/staging/_expo/static/js/web/heart-52944504ca02bcdc9a0f0f391659f9a2.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-9e0136a100604e5f7a597959a2c7507a.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-1cf8bd315df8aa042e4a0e181145c090.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-0705cd319f0c30ef431391def2a381a2.js", "/adhan-home-app/staging/_expo/static/js/web/history-db13148c117925be912a9492903e5f27.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-7c6bedd221644332e4cc30711ddccdfb.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-450caab7881ccb6c3bd80ae28c5c6566.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-5196ea540854b430ba26fc30b94e1ea9.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-3edf527caf083873683736072648ca83.js", "/adhan-home-app/staging/_expo/static/js/web/index-0c5edb51ba64e5e8cf0c6084d641ef8a.js", "/adhan-home-app/staging/_expo/static/js/web/index-0eeb962ac9ed995a43912ecbb5a7d49c.js", "/adhan-home-app/staging/_expo/static/js/web/index-1454deb217e1e4b9aedb72d7831476d2.js", "/adhan-home-app/staging/_expo/static/js/web/index-2fa7ea6fcde6d145318d3a6521686f37.js", "/adhan-home-app/staging/_expo/static/js/web/index-36f7ad75506a1ec8c55ee48c2fa91637.js", "/adhan-home-app/staging/_expo/static/js/web/index-3cfef696509c12dec43be0bc0306e5db.js", "/adhan-home-app/staging/_expo/static/js/web/index-728980b066d9535f770a59978f5af8fc.js", "/adhan-home-app/staging/_expo/static/js/web/index-750322a75a84c1c3cb0f846c1602f22e.js", "/adhan-home-app/staging/_expo/static/js/web/index-83ae02828a5a8e37f09eb7c7d925a23e.js", "/adhan-home-app/staging/_expo/static/js/web/index-895afcc0a9992d68696a6d12de9177e9.js", "/adhan-home-app/staging/_expo/static/js/web/index-995109424194dcdf5942f076a9328860.js", "/adhan-home-app/staging/_expo/static/js/web/index-99d2d4ba23e100ccbb4b8d9e4c7ef76d.js", "/adhan-home-app/staging/_expo/static/js/web/index-a69689b3ab15156c04b5c05f39959240.js", "/adhan-home-app/staging/_expo/static/js/web/index-af3ecfa748a4124aaacdf675fe25c712.js", "/adhan-home-app/staging/_expo/static/js/web/index-b887d4dc0e77073ba501ab30f91e2e33.js", "/adhan-home-app/staging/_expo/static/js/web/index-bd141b588bc9c24782bfdff3c253d742.js", "/adhan-home-app/staging/_expo/static/js/web/index-ce5b74ce4705010bfcf94ec6f1fb2539.js", "/adhan-home-app/staging/_expo/static/js/web/index-d407ba6d78703f1d5e262aa91f2976af.js", "/adhan-home-app/staging/_expo/static/js/web/index-e610f787028fce0d22890df49d1859ec.js", "/adhan-home-app/staging/_expo/static/js/web/index-f2f589886e4f1ebbf5bad075c6211204.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-3074cb1c728839a3cfced3592116d407.js", "/adhan-home-app/staging/_expo/static/js/web/install-481632b7affa7efd23f7039285c3996a.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-6d02bcb8e831405f6ec41e7c6fbd3ae7.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-9192484d0f2961149d2d71e47863969a.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-9202d2fc785c1fc93a5d9f24749b9f71.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-55c9678c00876c4e6b3317c5a46da553.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-d1e5e43144453fc7a55b2ad5dbead6f1.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-831200227daf8d48817f6fc5f8d723a4.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-e8ff8cea68f1ce702bd38b61caf6ae48.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-f23c7b61a57c1a78943b161a13970860.js", "/adhan-home-app/staging/_expo/static/js/web/kids-968baadea4bb2180a603cff23184a217.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-bff34061c2bb5b5e71c8617fc315f5f0.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-93e7b16321960b211050e5c106608b17.js", "/adhan-home-app/staging/_expo/static/js/web/korean-92f655c77145ac5d021a4a3b9803f7d9.js", "/adhan-home-app/staging/_expo/static/js/web/learn-6ca93d456c15669370f1a8a7d49cf5f6.js", "/adhan-home-app/staging/_expo/static/js/web/library-9cb9f3253c01adfa83768b742d3d7bf7.js", "/adhan-home-app/staging/_expo/static/js/web/live-5b31841ec902e5ffa20dc5916fbf3b28.js", "/adhan-home-app/staging/_expo/static/js/web/location-9215ff19c06047cfb80cddfd106bc2a6.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-c488ccf31a4d647bc33cfb27f84e7966.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-b67e34512bb8cc0003ddc60a9a9f9ad6.js", "/adhan-home-app/staging/_expo/static/js/web/me-5730f42e315f1b4354b866610f8453bd.js", "/adhan-home-app/staging/_expo/static/js/web/method-411f18f640d678ef91aa4ab3588422c0.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-7fed712d87af8cb53ca9770073449c18.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-aeb0cd399ba8cd328483d173d7f909d2.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-66c375139bc8531172261a1c0457f46b.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-83618fac17e9e9ef7e82eeecbbdc0510.js", "/adhan-home-app/staging/_expo/static/js/web/names-fb8c1d85eb0d3a99695b6ef80ec24648.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-da5f0112cd3c85c3bf6983bfcd71c140.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-c1e9396b4a47ed4a99fd6a1aba6237d8.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-5a08810612fc0e653aa5592ea22b14d0.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-a8472a56ede97b4cfd4946e8739647b0.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-31c8d65231f9a4e1121f0fd2a4a880a7.js", "/adhan-home-app/staging/_expo/static/js/web/packing-d8cd90a654a169114e42e81b7e40664a.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-5fad3f1b94ce4b6cd22bed10a6f4a508.js", "/adhan-home-app/staging/_expo/static/js/web/persian-b8367b4d8d112163195a5f9ef684bbf7.js", "/adhan-home-app/staging/_expo/static/js/web/placement-8c33ae9308cc8d14b80592ac5b6bf449.js", "/adhan-home-app/staging/_expo/static/js/web/placement-d2779c38e04c328f067d2fd5b1123b33.js", "/adhan-home-app/staging/_expo/static/js/web/places-121376aab0e7230e219d731aadd4d4bd.js", "/adhan-home-app/staging/_expo/static/js/web/plan-6d9ab15114cfc0852c0f2127408d7e76.js", "/adhan-home-app/staging/_expo/static/js/web/plan-fd178cbb57d9a08b9fa1218e9c733d6d.js", "/adhan-home-app/staging/_expo/static/js/web/plans-0099162d21da9c4bf62ea6142121fba6.js", "/adhan-home-app/staging/_expo/static/js/web/player-64761d607d88fdf14b9e118362d88b3d.js", "/adhan-home-app/staging/_expo/static/js/web/practice-8d48febbeb42c52dc22a8c0281718b64.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-7f0317e3d9a643c8be7a846ff33dfc53.js", "/adhan-home-app/staging/_expo/static/js/web/premium-0871c353561ffb941c34591b80d4fa80.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-3516b259fee92b192cfba16575f67e09.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-456a5ebcfcbb51acb4cdb13e2f04758c.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-f0ddecf7b001844cff97ab9d9dacd1e9.js", "/adhan-home-app/staging/_expo/static/js/web/protection-7cdf6c6b4a9b5ab3890113a4cbe60519.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-8d668a91645533fcb33ff1731020492d.js", "/adhan-home-app/staging/_expo/static/js/web/qada-9b52123ab03210ec908a34f3395a1097.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-9c7ffac0470f78ef4bd3e4654d2d7417.js", "/adhan-home-app/staging/_expo/static/js/web/questions-401f1e7028de1646ed4703ab1f6e72bc.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-482271ba136254332dbd25eeeb45bbbf.js", "/adhan-home-app/staging/_expo/static/js/web/quran-9f64213f87d323944b6f64419a0661d1.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-4ea3d823c8adbbdd80d0cb78cefd69e5.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-05e7d7dbe9d4634f84de03f645400993.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-84341b450a13c706cf345a5fa1d5c6ff.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-ca2796200d0b46ef696a7fc1b9604df3.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-fbc2f4e8c2a38438bbca71e4bf342b09.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-59737002e387335cc673f0a9813cf283.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-79f88ac37a6e0afc40563859d9227f47.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-190b8d0048fc0c960541b8c8e1a4a87f.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-2f9e7ff681a7e5f29bf1a816339a11c4.js", "/adhan-home-app/staging/_expo/static/js/web/record-571c41bb531071ef41684f1afe7ea75e.js", "/adhan-home-app/staging/_expo/static/js/web/relief-a513053f64ceb6dda4e4d80004047164.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-d065d42251632ff263ea9e3f81927f81.js", "/adhan-home-app/staging/_expo/static/js/web/salah-e1688e375b9977d32a77e567511219e6.js", "/adhan-home-app/staging/_expo/static/js/web/saved-bb6575fa42fdb86df4ca7a852648610c.js", "/adhan-home-app/staging/_expo/static/js/web/search-3a8462df6957a9dd61332a85b752eb2c.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-559326872ab42e645e63c8d397deb129.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-1e7656987fe10c3a650a2285a841af70.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-a28ffeecba8323e0d3616c0a50d32285.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-8eaf7129cdb40ed7b727d8ab316cb755.js", "/adhan-home-app/staging/_expo/static/js/web/settings-fc13b1ed98067b53489abd756769fe46.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-4f88241f45e371de06ee871b8b01bae7.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-6c7df4d58dcf1cef83c2648aaa16ee5f.js", "/adhan-home-app/staging/_expo/static/js/web/signs-e501e2120bbced789d40cd6f99a87588.js", "/adhan-home-app/staging/_expo/static/js/web/sira-bda4ba1bbeb997c36058c41413dff619.js", "/adhan-home-app/staging/_expo/static/js/web/sources-d78a6d422122807aa106f01170cc4c58.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-0d0a2e66c00ecc9f878012a66e1cfa47.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-32636b7738573c433414b3c737c73547.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-2f3971b5fddf96bbfce6ac7aaffbefd3.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-737af760bba36f319cee7cd0617b18c5.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-a5b71d4125501266fef65c554a0ebabb.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-788d068322c62a929f03909b974c3bae.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-96df0ccf54f4e25478c2e58b32ab1c76.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-72ba4b3c021ba5ce6a6cddab85a4e443.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-51cb6187f4b5050efbcb2e67a9e8808c.js", "/adhan-home-app/staging/_expo/static/js/web/ten-758d8f42bc8a4c282be8dc0a721429d4.js", "/adhan-home-app/staging/_expo/static/js/web/terms-6a1bd5f998fbfbcf493283786fd13168.js", "/adhan-home-app/staging/_expo/static/js/web/today-ddcdb414c4571697a9b9b3336da91b4a.js", "/adhan-home-app/staging/_expo/static/js/web/tour-a7495ab43d9fa75c97ede72138f880f4.js", "/adhan-home-app/staging/_expo/static/js/web/travel-5c3c035d17bbbd5f2de02ad0c18c3c0f.js", "/adhan-home-app/staging/_expo/static/js/web/trip-e526f73f51cb156ff0a8ae6f74298b90.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-cf1b60b494f076b8361b63e5e03a6c25.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-edd003dd95c6554b6e8202b364b68dae.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-693bd48da1d6f78142adfb23f6f52040.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-b69062fde8fe55930646cf3b5e491270.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-5a09a76f1289efd53f500821c7886311.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-afab28959e8494ac1d774a1a31579a2c.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-a8641d0ce3270f1b86622578a2252801.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-c0e864215d1bd94252f8af550a9d8d44.js", "/adhan-home-app/staging/_expo/static/js/web/visa-3a2c8e8d542616c2f43928ccabfdc775.js", "/adhan-home-app/staging/_expo/static/js/web/voice-57967e374c8dc4eac7e931cd994fc4b0.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-a55809c359c4131e05d6bf494b8a528c.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-1f00c9c6fa2b8da9256a928280219ea6.js", "/adhan-home-app/staging/_expo/static/js/web/women-1c0c865f7afc10471809e0f68a155be6.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-105e29202bcff72ab811097f18650763.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-7ddf18ba17f4baed99ed0554dab98d52.js"];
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

// Alerts sent by the server (web push), so they arrive even when Wafi is closed.
self.addEventListener('push', (event) => {
  let d = {};
  try {
    d = event.data ? event.data.json() : {};
  } catch (e) {
    d = { body: event.data ? event.data.text() : '' };
  }
  const title = d.title || 'Wafi';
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
