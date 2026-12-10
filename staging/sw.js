// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v168-rc38';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-f8803ee67516fba5a96478da5d272634.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-dd47904e6e1f7149508dad7602e59a74.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-4f6f1104e4c2891ae5a7a5645bd31ff3.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-8861adc62d290f15b5653b660fdb6d96.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-3ff607276f95942f6afe65776e24ff8d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-03b4a80374902ce9a71631448efa759b.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-06e11af01db606bf01546db42657864a.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2e0c338264ffa5d3fc494b77bbe34655.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-2e53723fa544a13cf05889245bf2f941.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-45bf484b82edf2a4045525f7836877ff.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-70fb6fd826d77656dbeb51fa7e2bd3ae.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-7e73138d34d207bc6a7ed029f97e6ce8.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-8920bc55dc4d8a3a872df6bc8e2c7c17.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-adf744be26fde2c1170680fb188ea887.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-a644a90a5b9f33c05b754324a87368fb.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-a24ca444735c62b5fca0069ec70572d8.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-776c67cd279d971bb3141497a42ee594.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-9dff936eee923fe80258e1d97aecb6ec.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-508836927455720d682e3e6857000809.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-7f0fc8be47707e27bc90b314f97966be.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-e15d1740d42e46bd6e46bb31ecd57549.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-1ee4f30f95ea651a56fe98b8f5bbd6ee.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-446818e4e2a8df7f8300b139dce85493.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-69f8ed734eaf6256092458fb517790e2.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-881db1f97c5a91a13f715c8927314f53.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-9c2874cad1bc4707ccb0812d4e8dfd4a.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-e58bcb8054687b5c9cb51b5ed30c737e.js", "/adhan-home-app/staging/_expo/static/js/web/__common-1d5479304a2dd6e4c9d49969f3041a97.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-c77988c497482a5604e6cf93bc0a795e.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-dfcf4a2f7f4dcd85634b8e83d8a8b3b1.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-da16c84d5fb0a24464756d904a3d910b.js", "/adhan-home-app/staging/_expo/static/js/web/account-c0c67fdb51f81d8d2d65c5a850f44d09.js", "/adhan-home-app/staging/_expo/static/js/web/adab-be5cfa2f4e67459d0de0bd30d99d217c.js", "/adhan-home-app/staging/_expo/static/js/web/admin-fd28872767c254783e92a9475a4326d7.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-f8d86d52f0b30510da590b399fb84e79.js", "/adhan-home-app/staging/_expo/static/js/web/ask-005ad83b630c685b41a4bf9cf58e750f.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-607a1af74eddb4b83a093b713ab6eb8e.js", "/adhan-home-app/staging/_expo/static/js/web/book-47b61476b3057590665d8d7933f74068.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-58b87fbd8448434baed12ffd2f16d9bc.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-e672ffa08ed225162e8823ea1b2eb172.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-3016ee21fb241dbfba780d0583e13ca3.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-03566597747d0db5c48806a220c60cc3.js", "/adhan-home-app/staging/_expo/static/js/web/check-03fdf504fe95407f6683b92e09b257f6.js", "/adhan-home-app/staging/_expo/static/js/web/claim-5bfe0fc8fa367180b3969a40916929c2.js", "/adhan-home-app/staging/_expo/static/js/web/collections-862d209c4fb6422884d5c3862666e905.js", "/adhan-home-app/staging/_expo/static/js/web/companions-41e556887397ac081019d1fa20809908.js", "/adhan-home-app/staging/_expo/static/js/web/consent-c95d575ec08addff399e70a48c9f425c.js", "/adhan-home-app/staging/_expo/static/js/web/costs-ab24785189afc1bf6abef2b462bf52d4.js", "/adhan-home-app/staging/_expo/static/js/web/dates-46e18ae66fa46a17f150cf6656b2157d.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-5d1820242061b6ce55248cdfb651e336.js", "/adhan-home-app/staging/_expo/static/js/web/discover-ae2adbdc55cd557faa0fd9011cb00468.js", "/adhan-home-app/staging/_expo/static/js/web/duas-b9da23448469e458f0523202e5e9a57d.js", "/adhan-home-app/staging/_expo/static/js/web/edit-e0e1b1b4025336df42e9463e6383d47b.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-6f272303dce8b0710ec7703f6805ad54.js", "/adhan-home-app/staging/_expo/static/js/web/entry-a1de5109e6dfa5d99d72d94eaa5b2fb9.js", "/adhan-home-app/staging/_expo/static/js/web/events-5dba7554f71fa4dda5c1cbe798120c45.js", "/adhan-home-app/staging/_expo/static/js/web/explore-008b0d1b81b12d4b552fb70d6d4360e2.js", "/adhan-home-app/staging/_expo/static/js/web/features-dc014421745de30810a510aacbe9c5a4.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-1d0dc25c68a1fc6de395671ab698243e.js", "/adhan-home-app/staging/_expo/static/js/web/flights-a4a03821e2cf6987594d08822fb042ef.js", "/adhan-home-app/staging/_expo/static/js/web/food-0f0cb10a8b008eea594dcea916e76dcb.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-4cbd98fd900a545198cf7f03a25c08e6.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-a4bf65bb1d5cb3318259b5485fda7971.js", "/adhan-home-app/staging/_expo/static/js/web/french-333e5db1b61e3a7c728f534a778f0e49.js", "/adhan-home-app/staging/_expo/static/js/web/german-02ed3c0aa9d4961e24729f00b8fdc7a1.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-e87d9ec2623044c049d428ab0c81b82f.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-c42acf832b8f6a65135760a1f9e58a66.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-7bc5e69299a7c4f6bea22dd4be8245c9.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-70bd4aff67e7248a48a0b7e88a4da27c.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-9bdc7bbd05acdca540ca98858b8b1d93.js", "/adhan-home-app/staging/_expo/static/js/web/halal-65ea758fc6a9b7da9a436778af76fc97.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-109f9c137ddd5beb0e25a31460e0749d.js", "/adhan-home-app/staging/_expo/static/js/web/heart-cc864702e3d8a0fdaedbec5aeac4e169.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-b2168e8793f74988748383bf89ddd5ae.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-62123f5ee2b9656fb41a58224dc71b4f.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-2da92269f4f56210972590ab49286cd8.js", "/adhan-home-app/staging/_expo/static/js/web/history-91862d02c0360dd5847a999a9ba2bdac.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-a5da22e88f0456dd9b95f48e9808f7ad.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-a228253385944fde42378fec696df6d2.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-52428cbf2ca31f74b5da1733dfa96f70.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-caa3eed788240410f52ce532d0f6ad73.js", "/adhan-home-app/staging/_expo/static/js/web/index-0c1ae233d0a1aaa07a3d41071721b904.js", "/adhan-home-app/staging/_expo/static/js/web/index-17077312b76d51295e8ba7afe58a496f.js", "/adhan-home-app/staging/_expo/static/js/web/index-1f8931c84d3e6e82e0d25f13daa7bbe2.js", "/adhan-home-app/staging/_expo/static/js/web/index-1f9154253813662a0071ec80ed4ad04f.js", "/adhan-home-app/staging/_expo/static/js/web/index-3526c9dd736a78b2be4a452dc76033b5.js", "/adhan-home-app/staging/_expo/static/js/web/index-44ddb0c5de5b42eb4e242214b7bb4a3b.js", "/adhan-home-app/staging/_expo/static/js/web/index-4e8260a7ecc6a5ca96e6be91b0532eb9.js", "/adhan-home-app/staging/_expo/static/js/web/index-602bc4de2132d5dac3b66dff99191a55.js", "/adhan-home-app/staging/_expo/static/js/web/index-6d19779a083d459b3df61cd2711cac9b.js", "/adhan-home-app/staging/_expo/static/js/web/index-76d2f9589e97ec84bfd729ac9450e35e.js", "/adhan-home-app/staging/_expo/static/js/web/index-7beea91ecc654eb56512c0666c9d2782.js", "/adhan-home-app/staging/_expo/static/js/web/index-815b1be8c4f566e1448b19a1ecdef436.js", "/adhan-home-app/staging/_expo/static/js/web/index-857ff058ed9a0e573abe28eb00f75e45.js", "/adhan-home-app/staging/_expo/static/js/web/index-9036c2bd44ebb1c65351587c69601d36.js", "/adhan-home-app/staging/_expo/static/js/web/index-99d64286c58ee993251219b638e585f2.js", "/adhan-home-app/staging/_expo/static/js/web/index-a60ce0e96a151fcdfe8674cf32ac4a7c.js", "/adhan-home-app/staging/_expo/static/js/web/index-a64c0654504e228d07f7b49f9c682c79.js", "/adhan-home-app/staging/_expo/static/js/web/index-afbd24a702634e12f4a2e266e0cb99f4.js", "/adhan-home-app/staging/_expo/static/js/web/index-bd0d2932da39691c36e614527404535f.js", "/adhan-home-app/staging/_expo/static/js/web/index-e0c0260b985813d6e04dad4ad1f6ff0d.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-4ef9c217fb309a8f6aae74083cfa19ea.js", "/adhan-home-app/staging/_expo/static/js/web/install-87b0e537ea4053f93720493aed185495.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-5312c5515715563e8e46d47c08c2d1d7.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-143562d496d3b9c25a49fd6944ba5d3d.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-24c3ce2a56ca99b976c3911c6cfedb12.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-bd9c501b19df95c0c084b28f36ebe09e.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-fded7faad9470d2dc7aa785746251747.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-0d8b0e920f8d99de787f7d7c2aed04bd.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-3e31428841d94eb647f60c6305867711.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-c2e3b003652999c586e6c6d4c89195f8.js", "/adhan-home-app/staging/_expo/static/js/web/kids-daa5361e9495b64baf7e89ed343e005b.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-4f189c74e9bbd774babce2bfe9307c11.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-476b3beefe6a6bb20190dcf4c256b5b3.js", "/adhan-home-app/staging/_expo/static/js/web/korean-9714bc0d82a1d41fd3e88d2c7b5f6440.js", "/adhan-home-app/staging/_expo/static/js/web/learn-b59ff7c9d6722ea719def43aa5236054.js", "/adhan-home-app/staging/_expo/static/js/web/library-9e7ce5a7e1c93d324caf6411c0a3f283.js", "/adhan-home-app/staging/_expo/static/js/web/live-793871e14f18dbb5244c28cd96a8ffb7.js", "/adhan-home-app/staging/_expo/static/js/web/location-0dc276171dc81f4d89b5a1702c9b0d66.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-e4f96814beba0b683c35211f2ef4548a.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-34500cf6bd02f52bbb578508ea6569f2.js", "/adhan-home-app/staging/_expo/static/js/web/me-be306bf236c1e44ac4996c43057485f4.js", "/adhan-home-app/staging/_expo/static/js/web/method-7f8847fcdece4739b859941ccaec4b26.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-faeb94e799ac272f640ac2f4ff3cde33.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-50f56cf5e7a0029cffb6d5c8af146ae8.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-498d13e5232eb49a5c448e69690dcbb6.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-4b714f1bd5c9c9370e69f60e22a8ba52.js", "/adhan-home-app/staging/_expo/static/js/web/names-159cf49d78ed25ec489b3f4f2ccc7042.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-03c35589e9e7aa9335ef20e68a001278.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-4c70600ff0f864080bf27b50f6ebfafa.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-8f579eb8acef6d16beaf6b252dfd36c2.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-329746c33ffbc0de548a089d9f2051f6.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-ea31ea64ef9d37ebdc74d56f26bb97fe.js", "/adhan-home-app/staging/_expo/static/js/web/packing-999ed89bed8dbcb4888804d382637e11.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-8f7917ad7fa333062df07d20f1814dea.js", "/adhan-home-app/staging/_expo/static/js/web/persian-15e4280c2ee3fa2534e2a9bc2b34e875.js", "/adhan-home-app/staging/_expo/static/js/web/placement-04742037796394b736aa8a1ecf6c2238.js", "/adhan-home-app/staging/_expo/static/js/web/placement-a621920448118352d933233e5e1f0c51.js", "/adhan-home-app/staging/_expo/static/js/web/places-9859340c77962e91054d2ffce7592735.js", "/adhan-home-app/staging/_expo/static/js/web/plan-39591a02a0c0a5bda0aa08732655ee6a.js", "/adhan-home-app/staging/_expo/static/js/web/plan-f7ca0e5b019007f3788258d8a04632ed.js", "/adhan-home-app/staging/_expo/static/js/web/plans-48322fd679e5fd6cc86b73b1cc578df9.js", "/adhan-home-app/staging/_expo/static/js/web/player-300e7e001766061eb799b10ad3bf15f4.js", "/adhan-home-app/staging/_expo/static/js/web/practice-8f29d14b1d1e5d8c5dbe94b20b2f5042.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-d8cb54ddc430cea26d68fc75716464e6.js", "/adhan-home-app/staging/_expo/static/js/web/premium-ee4fa39b7e77940ff4c668fd4692a18a.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-4cc00281e6f6bc5cebc6f131b5349f93.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-3af43e7361b0fa7561d743db0b6db05e.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-d65c3aeb5ca3ca3203f6ab37f9d62375.js", "/adhan-home-app/staging/_expo/static/js/web/protection-35a3bc7e0d3778956e2772727b7d4a7a.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-a7eca97fe01f7e2740f96e312fd68b47.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-1881036c8e243226c83453644ef30a67.js", "/adhan-home-app/staging/_expo/static/js/web/questions-f3656ee0fc39b6b0dd6ea1eef04dbdc5.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-b51816d34aebce2509de034844ab85e7.js", "/adhan-home-app/staging/_expo/static/js/web/quran-2b0a6ad6da0b15f07aa8729f18e8b69c.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-6d8eaf9de53695a6f4e32077b95371da.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-709ad91bec0a436c9a988f74b2504ebf.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-5e18da17bae6984a8b7aae3a37bcaf20.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-2742fa4d1a7c2ad4841492bc9d7ea036.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-92dfeff6ec7aaebba4bcc9c546b57da7.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-1cc41030ac70d050fee423697e86e1ec.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-42c66b0026d208fba29da80739ee0cfc.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-074c1e13b252ebdc7b2673f6c4773f7e.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-5f43bcb6f3d0090c765c521da96a6cce.js", "/adhan-home-app/staging/_expo/static/js/web/record-3082b74830c97fcd46aa34fd5ec4416f.js", "/adhan-home-app/staging/_expo/static/js/web/relief-f579d9142d1f006f22f5a0b6774b72a4.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-fc094b2f1cdfaa0d3dec4db93b2f8aa9.js", "/adhan-home-app/staging/_expo/static/js/web/salah-65949b9b91860c559bc6c8baea926458.js", "/adhan-home-app/staging/_expo/static/js/web/saved-bbc34b3aabef64bf583174ffcd385183.js", "/adhan-home-app/staging/_expo/static/js/web/search-0d78513703ed5562ec2de843886f45c1.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-7933de1ca3b91a45143e856e7a039393.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-64d36773198026f7e7c595f8911e7523.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-c4e672dad633c765fe467de6d1a8966f.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-1858838f223b4f236a06d94ad99478e1.js", "/adhan-home-app/staging/_expo/static/js/web/settings-117a12626d11c2bd395b555cf2152231.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-f602cc317bd98256d66f95a31bbe4448.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-96a39825dead2987ed4088c212b02729.js", "/adhan-home-app/staging/_expo/static/js/web/signs-e99dc88daff9f5afb857a46bee4de85f.js", "/adhan-home-app/staging/_expo/static/js/web/sira-a55b2defbe8737205d015de9ad48e298.js", "/adhan-home-app/staging/_expo/static/js/web/sources-af9295d16235d0548b4dc3c065ce5266.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-2cb005e655484b72db5a27404008699b.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-dff28bb0445ec30858542b6871824897.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-1f7b3ebb0180e1f231a1c2a64009f68f.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-906786a93dc6ad4ee6fd1cce7ea80fb3.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-d42bd9bbdc6a6c836eb15f6cd6500356.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-3ea096d0fee4f16f70282774886e9dfc.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-ab86d5aebfa2a8e135840e85509a79db.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-76782f3bcfafae279c380fb6a021524b.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-a9b43f0741c676178874fcad8a4b3e07.js", "/adhan-home-app/staging/_expo/static/js/web/ten-ef6542930eeba806912cc14dc1642b67.js", "/adhan-home-app/staging/_expo/static/js/web/terms-0cd540f51affd2e24d91d558e34e7319.js", "/adhan-home-app/staging/_expo/static/js/web/today-4088e672d61a2327a728767efde88991.js", "/adhan-home-app/staging/_expo/static/js/web/tour-090b8af9c670fb5d8c37d303cb9e0937.js", "/adhan-home-app/staging/_expo/static/js/web/travel-797993b394ef565728185bda0e10d8cd.js", "/adhan-home-app/staging/_expo/static/js/web/trip-35e52d45097326abfac8c668fdb47c4b.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-77178f57ad4f2af0f1b8e50124bbd56d.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-fe5f2dc5e2230c56dfed1442f8b69ef5.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-80d788086e217d120ddbb1a8ea878436.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-3ded8042390a2f2bcf36fef94b854d94.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-38933bb40162098e9dd89ea3795583c3.js", "/adhan-home-app/staging/_expo/static/js/web/visa-7cf326a452e44788135f6830f7e1931f.js", "/adhan-home-app/staging/_expo/static/js/web/voice-afbe6b39c8ca32eaa51cc93d51fb709e.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-c05c595ed3c89e16ac223b15ca28b746.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-7747aba37a6448b9d9c88ab3f6f30a48.js", "/adhan-home-app/staging/_expo/static/js/web/women-1ff722b2d037dc63039f6aae2306d910.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-028e0c16989c9a3adf56d403024c2819.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-ecf26900f24d796f537c1b214267a592.js"];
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
