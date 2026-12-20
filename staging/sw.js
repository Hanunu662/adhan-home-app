// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v178-v178-rc20';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-9c783241c862ac8c3911c0a3b1ab7fc2.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-80b7781cd88c0f57c945b72b057ec1dd.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-29cd089493e7371c5c4455646104cea7.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-91c0eed91c6b3b1d723ced9cb6253b8a.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-e80f022071328fbe6b888e683a7e8965.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-0ff74fb98dd797ffb702417cddeb749d.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-34346fdfc8f46ddb6023810c647ee68b.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-3b0d905fd581fdb5646b2dd23772d7cb.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-5a8a46e3d891bd0943176057d0c8e9b1.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-72f0694b4afb481e544d50a4de174c45.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-89712b8f0bbac15afcc5aca37ee8ebf4.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-940e7388f54cce0dba60b19c1281f259.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c09da39be0ae4495550bdfd52a1af4ea.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c6a7fda2be4d114185e9ad02b7a7a1f4.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-d4542d60957dce7579b51ad7f57ffb08.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ff9a35b968aa56ff2f657ddb85973ac2.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-bb1cd703500386d339e58b86ecf2e17f.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-a5e2fc96d790ef3c2c888c9604464f1a.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-d1c4992ecddf8d5563a584468c3d343d.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-e10d270df8bc8adbb81f43e012b268af.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-ec90e68288ae557f01b62891401339e6.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-31ec18fb0a8f6491133c3de99e9e1750.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-6073496bf4c99dff5bdec400662198e3.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-c10747f3476384b971ca5c730e7dccbd.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-783e704670423d607d9473067fdcd7d0.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-82e573ed07b2a2a36cc860465b10ba00.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-a22863ca0545349ad760ae312a1f5bc3.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-d844c8f2ad469bda9bf186be5d4a3e8f.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-f4f9f4ac7e6b81e713c62feef9b01239.js", "/adhan-home-app/staging/_expo/static/js/web/__common-46090f3eb81756c48ecbfdcabac349f9.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-4a8717eea5ce3076b4db8913f157a2d3.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-5935379195e25864bd164d5e19a1f5ba.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-35a12dfd8c9a92ffe1d4b892132471e9.js", "/adhan-home-app/staging/_expo/static/js/web/account-2eba70cb13df378e54a33e19c2a1c710.js", "/adhan-home-app/staging/_expo/static/js/web/adab-3beec2cded2593ca69b90003ca181ae3.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-2d6a8ab5fcc69cbeed2ec16c963929a1.js", "/adhan-home-app/staging/_expo/static/js/web/admin-60ea021a1ff2a4a523d38b3ae0b34fe6.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-cb9fb2944cd9d24beef65a34d66d12c2.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-e354612bfac409f9f823ea7759db5425.js", "/adhan-home-app/staging/_expo/static/js/web/ask-8f54cbcb7f894ee71bbfab64bdfbdce0.js", "/adhan-home-app/staging/_expo/static/js/web/audiobook-8a88f40f873d83a4f7da6c8791b36747.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-acc33a641e4734d188bb21117b1b15b6.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-3893329a2ad33cc72764dd77fab5df32.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-f022532a362b03a743d4ee3bb77bd7c8.js", "/adhan-home-app/staging/_expo/static/js/web/book-51638b65bd1846b0d596b962e7868012.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-fba46224afbea38192fac5b49b1f8efe.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-bf5caf69ec9bea1b3ad4585c4aa73825.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-03651dd231912901f5b0d25bf5354b79.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-3f40d54128c7211bdb2f43a8bd294626.js", "/adhan-home-app/staging/_expo/static/js/web/chat-d49e397ccdf1eb35df433e2f20ed7546.js", "/adhan-home-app/staging/_expo/static/js/web/check-245e903964b5046b080e5140ba31e6ef.js", "/adhan-home-app/staging/_expo/static/js/web/claim-945a1bca13514744ca2f0e1cb8080126.js", "/adhan-home-app/staging/_expo/static/js/web/collections-a27acffa72435a9016a64a9b3acce2aa.js", "/adhan-home-app/staging/_expo/static/js/web/companions-c7e96f1f187ebdfe4177010683a99877.js", "/adhan-home-app/staging/_expo/static/js/web/consent-e099b14f35133f8944f62dcbf9798bd7.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-1d0b68d60d52b1e2e2f50f415c863cda.js", "/adhan-home-app/staging/_expo/static/js/web/costs-6be59343a1ee5a88a1a6a4cc4e8e2d10.js", "/adhan-home-app/staging/_expo/static/js/web/counter-674cc8ac6aa443c8b2a79f02cc056304.js", "/adhan-home-app/staging/_expo/static/js/web/dates-7262667cc5ed5af970a16d14ce7d9362.js", "/adhan-home-app/staging/_expo/static/js/web/detective-738c667a3af6c4f763150479fd625020.js", "/adhan-home-app/staging/_expo/static/js/web/device-tests-f0a9c162f9a864cec937dcdb4baa0ae6.js", "/adhan-home-app/staging/_expo/static/js/web/dialect-33ec206533c8adee5cec58d1c5b7acd0.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-228f07feacf751060f097b315235dec1.js", "/adhan-home-app/staging/_expo/static/js/web/discover-3b84d78ef3342389a8e129af512eec9b.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-c7945628e239aab0c5e3c6522131f7f5.js", "/adhan-home-app/staging/_expo/static/js/web/duas-ea2593d6fe804533790b2a139ea7b06b.js", "/adhan-home-app/staging/_expo/static/js/web/edit-e2f4c7e9ddb12419730be204571de3a9.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-1ac6d2220399004e805159358e4365c4.js", "/adhan-home-app/staging/_expo/static/js/web/entry-1e4cad1098bb393b18ab13014e736ea7.js", "/adhan-home-app/staging/_expo/static/js/web/events-19286964620fc7d26020b3f6dcaedb6d.js", "/adhan-home-app/staging/_expo/static/js/web/explore-cbf00702ae1f402510d83f225bf51622.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-5e36920bd07bc94062eaa10da51f256c.js", "/adhan-home-app/staging/_expo/static/js/web/features-e0221701fdc074f4a17aead14f7b5b2d.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-1452e30f836e177604a3a90df9dd82a3.js", "/adhan-home-app/staging/_expo/static/js/web/flights-10b7f585b9fb72406391eadd52831c78.js", "/adhan-home-app/staging/_expo/static/js/web/focus-18b112657855bb1b8fa270883cd7bf46.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-681ad4d1642085a0e64352539b1535c6.js", "/adhan-home-app/staging/_expo/static/js/web/food-b356a2c908979b45d53b67108bbca22d.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-5e4b5541824c558ff4e974ed9210ea6d.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-bcc79e0f7267d19c9baef74c06a546d2.js", "/adhan-home-app/staging/_expo/static/js/web/french-85a5ac736d20e7a0418f5ae6f1fc9ab3.js", "/adhan-home-app/staging/_expo/static/js/web/garden-02615f7a6b64b34e664e17fb4c8222b3.js", "/adhan-home-app/staging/_expo/static/js/web/german-63884f5de147c8b1b2372fef8dc49aa2.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-cc10c4496bca3f7d55aeb71687dc826f.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-30bf1090ea0be6a1f4a9e507c8a3f5da.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-lists-163f64312d96664ba5c3f2f61f0f3590.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-1497fa4f8cf43d7c80ce3fe499608a24.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-4e386d449d6f19e3ed90145a43718533.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-917eae65eb741d85fa99266d36b319e1.js", "/adhan-home-app/staging/_expo/static/js/web/halal-9ea2b716094a059727d529b3ffe27c66.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-e762ea4e16bcfb4f35f070aa680aebb9.js", "/adhan-home-app/staging/_expo/static/js/web/heart-0aa0a39fe3386d797a8e432c91d21fc4.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-d2c3d0eaef1ba3f1a824735b12ca31df.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-08242444aee384616c768ab240d91c42.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-5e96c53320a45b7f71483993f5f06a53.js", "/adhan-home-app/staging/_expo/static/js/web/history-3d7b15622d2f4c7db91fa28d0d0376b3.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-e980178ad687f6ecb0f58b166ca3b97d.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-8f20f08f3bad1bbbb68bd33283b014a8.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-84757bc3cd1a4f2b361f3ee778ea21fc.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-22e5ddb60bfa3607cf6766a9dca03cab.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-a346afae19e974526de932be11726010.js", "/adhan-home-app/staging/_expo/static/js/web/index-03d8736a2c4f9066a6c5b50e06787d2f.js", "/adhan-home-app/staging/_expo/static/js/web/index-1116a83b47b12274ac110de673fca5db.js", "/adhan-home-app/staging/_expo/static/js/web/index-115f444998540a6a2d352ccf55be14ae.js", "/adhan-home-app/staging/_expo/static/js/web/index-1420eba8e39630d7e8f5847c617cd938.js", "/adhan-home-app/staging/_expo/static/js/web/index-18ce69383a0eb1d3a6d9170a486ef57e.js", "/adhan-home-app/staging/_expo/static/js/web/index-2b075a21b6aa112ab300e4927a158f34.js", "/adhan-home-app/staging/_expo/static/js/web/index-427920418fde1e7705677cba4c09017b.js", "/adhan-home-app/staging/_expo/static/js/web/index-4e50fb9156f1f460b0347efe9ce63c30.js", "/adhan-home-app/staging/_expo/static/js/web/index-5f2683b92562b741bd8af8a29ced282d.js", "/adhan-home-app/staging/_expo/static/js/web/index-6d5064829f55b91388a43ec48036f1cf.js", "/adhan-home-app/staging/_expo/static/js/web/index-738652df2577592ba58f7392668d7750.js", "/adhan-home-app/staging/_expo/static/js/web/index-746d9dc36b14bc0af37d6b1634be5d23.js", "/adhan-home-app/staging/_expo/static/js/web/index-833ba25ee0582f9eb4d7cde9775ce77d.js", "/adhan-home-app/staging/_expo/static/js/web/index-9675fa4a8b735d5abfdf059678573afe.js", "/adhan-home-app/staging/_expo/static/js/web/index-98c6c8d55b6a9967f3449220dc13b84d.js", "/adhan-home-app/staging/_expo/static/js/web/index-9e7c2584d9fee92121585ac737d46e1d.js", "/adhan-home-app/staging/_expo/static/js/web/index-a382ec2a61cc9208657fb4843fed85bc.js", "/adhan-home-app/staging/_expo/static/js/web/index-a82b38960348942b6f992dd666dd6d4c.js", "/adhan-home-app/staging/_expo/static/js/web/index-c1ea770b419bcc09421a0e2b7219715d.js", "/adhan-home-app/staging/_expo/static/js/web/index-c85b642ed1cd159756e0a6db6874c179.js", "/adhan-home-app/staging/_expo/static/js/web/index-cf974174956e6fbbb63e3ebabfa993ea.js", "/adhan-home-app/staging/_expo/static/js/web/index-e9b779b15fcab7c9141cdc26c237f5a5.js", "/adhan-home-app/staging/_expo/static/js/web/index-ef60b940bdd1b66d5abefc0f55dc8e24.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-9c8090d79c6d50e8cb0419a3ec480bd5.js", "/adhan-home-app/staging/_expo/static/js/web/ink-617f2e1df32cb4dd3c726242174115ec.js", "/adhan-home-app/staging/_expo/static/js/web/install-05ab961d977da4ba6e952e225f8d85af.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-77f7e6e8d934ae55a9c91213f227fef2.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-a3ee8e4dd27afc0927133ae9839c920e.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-41c3bff0093ae4e6352375eff531c968.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-85e56654b63aa388551a820ebd8246a3.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-538998b418733a4a3ca5e6e96e3aa521.js", "/adhan-home-app/staging/_expo/static/js/web/journey-1767b894e51a5922f15ef8b7afd07941.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-02cff695f092f67ba708324a5de8e6c7.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-200e5260ed652dd9ddda04feddbf4a24.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-2fd857080a9fa2d0b243f2a7195043be.js", "/adhan-home-app/staging/_expo/static/js/web/kids-e40ed7f78c268198747bbcfd116bcd77.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-c3ada474da60001404f12638869e0c7e.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-d578a2cac991f7fb01e54c7f1888dde5.js", "/adhan-home-app/staging/_expo/static/js/web/korean-3ecf7f91fa26b2a5f7bbf7994cb9ce3e.js", "/adhan-home-app/staging/_expo/static/js/web/learn-f30ffffb0111abd7c75fa4b49d2e5abe.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-c8cb944cacc7e3d88ea275f56e5f89c3.js", "/adhan-home-app/staging/_expo/static/js/web/library-67ebc41fa073376768f858244b535184.js", "/adhan-home-app/staging/_expo/static/js/web/listen-812eb5932adae3666ca9344e14b66f29.js", "/adhan-home-app/staging/_expo/static/js/web/live-f6cb5cd23c7dbeb725f494288b44c5b4.js", "/adhan-home-app/staging/_expo/static/js/web/location-9a659fb2c1a86a93851bd401304612a2.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-6b54505203d3a46331ac44a985b6c67c.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-6ab70e87c358399d42edc0c0bb4e1c7b.js", "/adhan-home-app/staging/_expo/static/js/web/me-7df7cb2f2992be91276feda5a84e436a.js", "/adhan-home-app/staging/_expo/static/js/web/method-63910cccc67b85c0f7e6955898c654fc.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-0f24e815e4a74ee7108ec6fdf5bb67b7.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-bc5dc0f7e649cfd74e307392d9782bfc.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-ded3f3454abd57dfe88db4be6c227102.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-eeaba1b745311a1e3a00b447ff70d4c8.js", "/adhan-home-app/staging/_expo/static/js/web/names-09ed605d3843b4b75ee51c13930aa38a.js", "/adhan-home-app/staging/_expo/static/js/web/names-1dd52abd6359dc9ca277afc72b38db45.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-8ef7d5e4d81af3090c54e74381c41f9d.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-27661eb3cdcfbb96482b3b1f7641ea94.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-91c213c7d89543e98cbd437df190284d.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-3cac346757720834e88e3c734dfe3b15.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-df2468ad9224860f49951be81b0e5397.js", "/adhan-home-app/staging/_expo/static/js/web/packing-aace3f4f4498861658298a781fff0052.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-84b6f4497ce86a87abbf4e9e67e5fcfe.js", "/adhan-home-app/staging/_expo/static/js/web/persian-970d4da63e3533b86bbae36b28cb1c3a.js", "/adhan-home-app/staging/_expo/static/js/web/placement-7b1213e1333842f70684dbf154e60058.js", "/adhan-home-app/staging/_expo/static/js/web/placement-da5a7fbe2a7eac92465c1c2885d4a41c.js", "/adhan-home-app/staging/_expo/static/js/web/places-5ce32fea8424139068cf98164523d84b.js", "/adhan-home-app/staging/_expo/static/js/web/plan-712a3c5934a07d728ec0bb6c328cddcd.js", "/adhan-home-app/staging/_expo/static/js/web/plan-ee610da1c61c7ec5dc83bca1c109ff43.js", "/adhan-home-app/staging/_expo/static/js/web/plans-5c00be9117d70ef78e5df5ea3690999f.js", "/adhan-home-app/staging/_expo/static/js/web/player-a8538199a272ce68c5411d4e9e2f5a72.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-5fa01fdce4982aadf462a71c42a5f10e.js", "/adhan-home-app/staging/_expo/static/js/web/practice-28734a995df8fcecdf7ba05b4f87b76b.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-957e2beaf02c5ce81a21d2cd4214d241.js", "/adhan-home-app/staging/_expo/static/js/web/premium-3bfeec847271aa97add9e1e9c3432677.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-7adbd0fd1cb1e0099b250b2d4f02e1a4.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-51c26eb8ba049c1406fd2f9321cf6df3.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-a53a40034c680cec63b4bdacdac23336.js", "/adhan-home-app/staging/_expo/static/js/web/protection-6493ec4e803049fda3ed82803b72e921.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-5c782c18c785a36aaf3428be62afd6d9.js", "/adhan-home-app/staging/_expo/static/js/web/qada-d9c49dc39fde9b7aba350ca27fda6fca.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-7c54ad77b9089715059aefa20035589a.js", "/adhan-home-app/staging/_expo/static/js/web/questions-527d53abdbe75ed753812a1ca57c60db.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-d43a7dc0299a1dcfc8e41534a6d31cc6.js", "/adhan-home-app/staging/_expo/static/js/web/quran-905857c8bc8a2672a0351359b12ce133.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-be909cb3db16629f5a3e85d50e57bd2d.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-c5f5432133617f79e5ca1db6e4df1c82.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-bfa289f7f4ccf6dc899d90eba58bfe33.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-606a99de9ae2fd17d48dff2b29a6a82b.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-1d9c71b9b3064e16bf9c449323e45614.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-0c95c5dcb35b131d155863cabfd71b33.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-df79eb5a6a94d5ef4590e4a0bb61b76b.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-ac3fdb7b629f564ce9fdef2d8bcf63a7.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-f83cbd34ca05ab0d86ec69875565ab28.js", "/adhan-home-app/staging/_expo/static/js/web/record-d7d7ef9398876574315f65ce2a600897.js", "/adhan-home-app/staging/_expo/static/js/web/relief-843a62bc6e147813a0bc8a2d136958a2.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-4373c0540322540e1b25b91c909a8bdf.js", "/adhan-home-app/staging/_expo/static/js/web/review-195b686493cb15caf67d538dba3a9b6d.js", "/adhan-home-app/staging/_expo/static/js/web/review-606911f222055696263311d93e27d430.js", "/adhan-home-app/staging/_expo/static/js/web/salah-9d7d2a3ee25d0c4b0559d1e41d403327.js", "/adhan-home-app/staging/_expo/static/js/web/saved-e8432cffdec8d027344ca244149f5197.js", "/adhan-home-app/staging/_expo/static/js/web/schedule-af5cccc351d54b9fe617ac2808650771.js", "/adhan-home-app/staging/_expo/static/js/web/search-f8351ba2d8415dfdd6c537aff891cc17.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-55256f735a997866d304808404ffde9a.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-d642df19e566516b81503bbab63fca27.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-d03158a9178c6e6a6b8269f057495b82.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-12d52c63550d936fa33426b06d2ad637.js", "/adhan-home-app/staging/_expo/static/js/web/settings-ae97e04c6abc9bf8515fba171cf39364.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-bef4a8b55a9a53b1a3399876992ea114.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-6ce73c04c1e69f718108a80affaf0015.js", "/adhan-home-app/staging/_expo/static/js/web/signs-97b240dff6f488eeb13df533baeb2406.js", "/adhan-home-app/staging/_expo/static/js/web/sira-13e70d1aecffea33cacf37d16dafc188.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-f9f0e48708a7893b66a9f80fec244df2.js", "/adhan-home-app/staging/_expo/static/js/web/sources-f05403a2fb26fd625e0fd9ddf24a642b.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-6d76ec30b8207717a02c8aa64fa24524.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-09468add2657b59e2c3256efaf3b51ef.js", "/adhan-home-app/staging/_expo/static/js/web/spell-305df940684d887b8aba2ee2d35477c0.js", "/adhan-home-app/staging/_expo/static/js/web/style-feb14f55faee2d51bef0b4c6597486d4.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-abe32f370d4e75a6994abf374051671f.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-40e590fb9d0cc26cf3db534f0ba791e3.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-1c0b500b7b7a0e5406bc428299e33c3a.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-3337c18a49fa19a6928c8a5ae19ed06d.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-88978cefbdd3e0a655578dc3719eabcb.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-f1fdca75bfc28ea16ed8d54b78840370.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-0f3e27572c08bad7d3c1f12e120c5123.js", "/adhan-home-app/staging/_expo/static/js/web/ten-44651f01db477b3896941d860d11da26.js", "/adhan-home-app/staging/_expo/static/js/web/terms-8441bb5869e81824aa487b7746f0c878.js", "/adhan-home-app/staging/_expo/static/js/web/today-30b053358bdcabbd44323ff4ad5b27a7.js", "/adhan-home-app/staging/_expo/static/js/web/tour-01954b89666ea8be98270392cac0b1a7.js", "/adhan-home-app/staging/_expo/static/js/web/travel-d85d05b9d28a21887b220d8d2b56b0f0.js", "/adhan-home-app/staging/_expo/static/js/web/trip-8f65b02711259f2b099370a93fadd487.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-286c069dc58de2604f90097a9ed7b1d9.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-91b6ffd82d4fe2b4e56d8b2c0cda5867.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-5d852c86da6239aa45a04ad4d660e82b.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-call-e1c0b85dcd0cded21f21d6fccbae7947.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-3b9406dfb333790a7eab8907763a661d.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-930ca9d46400759c9a71ba215f43c29f.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-cdc4992effd686eac13be18d5536414f.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-855a81c41a0e74adf910cb64428a7282.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-cb9cf5db0816e47e3144fc49f80ca08e.js", "/adhan-home-app/staging/_expo/static/js/web/variety-532b32f29598226f05b4adc5821ed97d.js", "/adhan-home-app/staging/_expo/static/js/web/visa-d3cb3b057a1f04ce1702339e9b99a529.js", "/adhan-home-app/staging/_expo/static/js/web/voice-17888b3d3bf3ad5688d14fdf7763763d.js", "/adhan-home-app/staging/_expo/static/js/web/voices-0cfbcd941ae0301b313daead0180a094.js", "/adhan-home-app/staging/_expo/static/js/web/wake-4d7a7fc86c95df9b3a8b484a2e446d43.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-9f3376a3880c7d82a08e088941ab9bc6.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-13c32c92d686811cc497c7beae4b4b50.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-a86181064cd8bd3d31ad25499ddb7212.js", "/adhan-home-app/staging/_expo/static/js/web/what-works-2261066205e159df6b75fed8c9ea797d.js", "/adhan-home-app/staging/_expo/static/js/web/widgets-b09b2a99cee483bcacf49be0e552a3ac.js", "/adhan-home-app/staging/_expo/static/js/web/women-187b552e9a3a31672d5096a67f98d521.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-0f52adbd96ac80fc116b2cae4d754874.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-59b52c5c966ffd9b59b13c2b4ea001ae.js"];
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
