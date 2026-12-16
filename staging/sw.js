// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v177-v178-rc8';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-0a1fd66f1b8d2da85cc7ff3942f3d2fb.js", "/adhan-home-app/staging/_expo/static/js/web/GoogleMap-fddc820292fc4c08deb06f97af388a19.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-45ef025f8ff7a763dad7202bc60aa97b.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-86179207ef7dd992e0ebc286ef5f939f.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-f3af0cf7a4ccd48381197e23c6e74699.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-29a8849d45c32a3ced4b73c299b29aba.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-38d06b96fe81590fb6a65413ddeb11fa.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-3d7b24f8f205aba9c7e7f6b1801f12ce.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-825e08d9643c12d4a401ff1882118840.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b42072f0a1e7ae96aa5dc1eef8055ce8.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c4a6fab50080171ebb8389002572d8ab.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c6028c0406cb4492da3b5b60fb7d71a9.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c8772f6b4f7880bb3a93020ed9f5ca95.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-c8a7eedb0fc66d9c73180923815719d4.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-d1c84b687d971d8d78818511571fb2e2.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-d6bb16eb9965c9dbd811536ad27c691d.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-06068be44c5f2a78c3b4fa3efc3a5300.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-b3b8db044da56ab9fd6c4d96c18ebb5d.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-81de9f722dac4f696a2e4ddf20c7f66f.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-e49907c5309a959d7b618afb86c9e76e.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-8cc6c40be566322650b55256a58f96e8.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-5db6af63528301d8d99b94621ec63ed6.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-ac070e3fd4ad5b62df0bf29361152b26.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-e1db1251ab3b9dfd9497d3386c59d5d1.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-455e4fe57815deee5701d41264146b15.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-4f098166d12ca81d503ae39492f36bcd.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-54dcdbf7e4c1fb1bf0f8957396d7305f.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-df632c89461febb419fcc1fa4dda798a.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-e293f2e812be5592f88b0a2f95e2b1d0.js", "/adhan-home-app/staging/_expo/static/js/web/__common-6ddf3c238c39b7c9fccbc9bac00e626e.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-d1ddfd20161ec936fb5718725a5c1fc0.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-d3af85692a53af4f8e9d68e07e971bc7.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-1cbf2b3a15779fd9bde5f4f3193eca36.js", "/adhan-home-app/staging/_expo/static/js/web/account-8675e8a7724126910d841221b76d6929.js", "/adhan-home-app/staging/_expo/static/js/web/adab-4d59785c8c0dc59de486fa6b28fec58c.js", "/adhan-home-app/staging/_expo/static/js/web/adhan-review-3ee7cf5ed74706d527598856452cd424.js", "/adhan-home-app/staging/_expo/static/js/web/admin-90eab116e710934671c8e17db88c06e9.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-7902bd11a2bbc381e41469b47aba88d3.js", "/adhan-home-app/staging/_expo/static/js/web/arabic-word-c0e6297ca9c313393a6f9fead0a34a08.js", "/adhan-home-app/staging/_expo/static/js/web/ask-89d02d90637532fbc6af7a2e0a7e7222.js", "/adhan-home-app/staging/_expo/static/js/web/audiobook-714c6ecac4a32b91a181996d31092ed3.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-gate-74f4ad2c709d1bc7cb5492aa7625b5d0.js", "/adhan-home-app/staging/_expo/static/js/web/ayah-lock-55e854b6b787c97cf31552dfa2ab4dc1.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-414a50b1c9ae586bb158968c3584b69f.js", "/adhan-home-app/staging/_expo/static/js/web/book-aeb894977e15912359e907e0c5a93253.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-6ad3854a68645a31659dddec084324da.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-3b07e769336c6c5a3d933cc69609e545.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-70ba6996e707043c2cf541dea9c6a3a5.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-2fb8e5798b20cd8caba38cf10dcb1612.js", "/adhan-home-app/staging/_expo/static/js/web/chat-6b4d629e4d2cf3c289390ea97e89512b.js", "/adhan-home-app/staging/_expo/static/js/web/check-2cc4cb1ecbfea76f6da6fff5615f3b22.js", "/adhan-home-app/staging/_expo/static/js/web/claim-59fd7317ffc753aa9460c16c3abf8ea4.js", "/adhan-home-app/staging/_expo/static/js/web/collections-3f077e60b528c51bdcd4c03ed889aacc.js", "/adhan-home-app/staging/_expo/static/js/web/companions-9a0e03412fdb80677cf075a1d8545cc7.js", "/adhan-home-app/staging/_expo/static/js/web/consent-c685c9857ecaeaa9aaefce35a2f4fd63.js", "/adhan-home-app/staging/_expo/static/js/web/constellations-75fbdfa7959b57b4cb454772906048f2.js", "/adhan-home-app/staging/_expo/static/js/web/costs-b3c64209bc7ecf3def48db75e9d365d0.js", "/adhan-home-app/staging/_expo/static/js/web/counter-2562d405544c6bd2b70037931d852d38.js", "/adhan-home-app/staging/_expo/static/js/web/dates-921a86b9b2d9f19c74b79ccd5577e826.js", "/adhan-home-app/staging/_expo/static/js/web/detective-c0c6da77b7aaf2de6728c05f18a54aff.js", "/adhan-home-app/staging/_expo/static/js/web/dialect-16449503285bb74697c2650638f364e7.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-fff99235e56ae5b9c818b1731e16f093.js", "/adhan-home-app/staging/_expo/static/js/web/discover-001d64666b639b4e89552f5b7e988f8e.js", "/adhan-home-app/staging/_expo/static/js/web/dreams-e5bbb2b31ce006505f03c8acbc1561af.js", "/adhan-home-app/staging/_expo/static/js/web/duas-4ef0a2da3d13fc2e2779d27bb41fcb5c.js", "/adhan-home-app/staging/_expo/static/js/web/edit-5ba7e6ba4a116849a8a5ec1264c16d05.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-1409214a46de8a17ece62aa184544650.js", "/adhan-home-app/staging/_expo/static/js/web/entry-9e687e3b2cb50ec621b671e6ec0acaaa.js", "/adhan-home-app/staging/_expo/static/js/web/events-d7289ac441c97e9f49cab9a82d5d4188.js", "/adhan-home-app/staging/_expo/static/js/web/explore-3f2a6df596f77b787848fa7d295e0f1e.js", "/adhan-home-app/staging/_expo/static/js/web/fajr-alarm-560953d70bc8faa9c876591cf13972ea.js", "/adhan-home-app/staging/_expo/static/js/web/features-34ab2e70d9cf3cbf0ff714763dbc6373.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-4c76ef2d83e6eaff82298a916c3a2272.js", "/adhan-home-app/staging/_expo/static/js/web/flights-d49cefa09371152a8f15aaffe92ae30e.js", "/adhan-home-app/staging/_expo/static/js/web/focus-da7e4eaf4983ad2236436bfcbd61b66f.js", "/adhan-home-app/staging/_expo/static/js/web/focus-guide-112720f842390e4c13beeeb54041f638.js", "/adhan-home-app/staging/_expo/static/js/web/food-ce67fb61c88854d03295931b2cc62761.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-0c1354f490352886540890c313072b67.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-3548bf2ce902b3726828a8490150d3b9.js", "/adhan-home-app/staging/_expo/static/js/web/french-ab473339d1d38c0c7119fc46fb4c0119.js", "/adhan-home-app/staging/_expo/static/js/web/garden-4d90004cc1ebd33b3889420d0ab77408.js", "/adhan-home-app/staging/_expo/static/js/web/german-ec2cbb14f483b9815ce1db712a31d14a.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-57e58b953874426167b54aceac35b554.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-29e57997ec0c494c7c18f33b6dcc55a9.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-lists-a1b2bb6d13d1b0909c59ab5f8e896a33.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-0e8d0ee700e31cd8cf187e612f5a6c9e.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-3afb58bf0c17c0b4c140db53f656c743.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-578ac5481cea8a22b1f68b223bc6392f.js", "/adhan-home-app/staging/_expo/static/js/web/halal-8951f106b302b5e3b06df90bb16a6654.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-65179bd6e88e405d77f3a1ca434482e4.js", "/adhan-home-app/staging/_expo/static/js/web/heart-413218710a710cb4b9ce0df8d432f04b.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-2359d3686ce869357b544911b56da4e6.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-faf032cc853f4f38429bd8680d28274e.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-85dbe24899f5b313cf0134dc782aeb8b.js", "/adhan-home-app/staging/_expo/static/js/web/history-7945b36044fdc2c654e44cf6c9eccbbd.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-830a1ed16ede1c37ee8ee0a81ba143c8.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-d4269b7889e594a452a00cf9be6195b1.js", "/adhan-home-app/staging/_expo/static/js/web/icon-set-b60d724c57544cc5b62f842ac714c5ca.js", "/adhan-home-app/staging/_expo/static/js/web/idioms-656fd552ab3537622d8145b6344a6803.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-012f7a6be21f2f735a1b2697745c1bed.js", "/adhan-home-app/staging/_expo/static/js/web/index-07587e782e8e60951dfae419c77cf7a6.js", "/adhan-home-app/staging/_expo/static/js/web/index-0afbe5ed9eff53a15d4e53dec32a5773.js", "/adhan-home-app/staging/_expo/static/js/web/index-139dfbc67e26dbda120df34bb34c10e0.js", "/adhan-home-app/staging/_expo/static/js/web/index-19e12c6c318be1e2ac77a2b281928f62.js", "/adhan-home-app/staging/_expo/static/js/web/index-1aba62c2c6a6b379e0c53697a41e5202.js", "/adhan-home-app/staging/_expo/static/js/web/index-2dc5ebd33fdd76d3c7032947a6afb9b5.js", "/adhan-home-app/staging/_expo/static/js/web/index-39ba918589d9cc2d2e581ec0fc6891fe.js", "/adhan-home-app/staging/_expo/static/js/web/index-3dd97e57f9f14a5ac04806d30b13ac85.js", "/adhan-home-app/staging/_expo/static/js/web/index-44f522eef3d91f119b6a68f1db1e5e02.js", "/adhan-home-app/staging/_expo/static/js/web/index-580bfa6db1d74c09f7eb51d7011d70c0.js", "/adhan-home-app/staging/_expo/static/js/web/index-624b958c5edf6a2feb559ebd1dc9ada6.js", "/adhan-home-app/staging/_expo/static/js/web/index-66c18c13d9ae53c6e1933561de594de0.js", "/adhan-home-app/staging/_expo/static/js/web/index-67d6442cc3a32faccf6777bc09d0ade3.js", "/adhan-home-app/staging/_expo/static/js/web/index-9c8b649f2d0988399419e1831c8945c2.js", "/adhan-home-app/staging/_expo/static/js/web/index-a97e7c3c6cbf4edb2e37ff9bc1a723db.js", "/adhan-home-app/staging/_expo/static/js/web/index-adf8fdfb5a698ccba547af7672360257.js", "/adhan-home-app/staging/_expo/static/js/web/index-af69e92c7ad18b05ca512e552e950e6c.js", "/adhan-home-app/staging/_expo/static/js/web/index-af8b02b2c4400970296cc5942637bd97.js", "/adhan-home-app/staging/_expo/static/js/web/index-b8259a80a8e043b4eb3aedfd5308009c.js", "/adhan-home-app/staging/_expo/static/js/web/index-c97446b71ff8572894376004340d9df9.js", "/adhan-home-app/staging/_expo/static/js/web/index-fb768acd8ace271451ff7d84623f0164.js", "/adhan-home-app/staging/_expo/static/js/web/index-fc0e797240436c9fdfad436bc90e0d34.js", "/adhan-home-app/staging/_expo/static/js/web/index-feb940b8d7da9fe0198c331ea1813c83.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-5d21656a16d22377e2a2c990b0c111fc.js", "/adhan-home-app/staging/_expo/static/js/web/ink-dec9dfc25d999db9e2c41a100eb02f55.js", "/adhan-home-app/staging/_expo/static/js/web/install-06c273a9162331fd0170d709de12a5f7.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-85cd2299be0c7ec3df8fd30ccb4fff99.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-4d8eace5757cc8e7f6fe1657be35ba37.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-c6483355eaa2d75c94a699944a5b5574.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-cc03793869bffd92658d57efad694651.js", "/adhan-home-app/staging/_expo/static/js/web/japanese-e85108f8890ca8b1a79d1454d97f4eba.js", "/adhan-home-app/staging/_expo/static/js/web/journey-dcf6ecbebf153ff77bd317ebfc2b189c.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-654bae8117e6e65c1f098b96987cb690.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-e43b3cb11165de282863a41a93eed838.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-58ffafc3ad948b322452ee80b962b8b3.js", "/adhan-home-app/staging/_expo/static/js/web/kids-11e6df7dcacb2e2eba957fad6c2f6da2.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-5de74c01eca7eb71c24b32913f0bf5f4.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-84e372e9ef32ba10b7edb5b6b2a12f50.js", "/adhan-home-app/staging/_expo/static/js/web/korean-f6951f3ce3af4fe24f362981f0da626b.js", "/adhan-home-app/staging/_expo/static/js/web/learn-d00f76f8e41901f57c9f536a614b2f86.js", "/adhan-home-app/staging/_expo/static/js/web/learn-style-39ee50d883db9b8515feb647f2b67e6a.js", "/adhan-home-app/staging/_expo/static/js/web/library-54156aba687c39cae5d088e3f7bbfefb.js", "/adhan-home-app/staging/_expo/static/js/web/listen-5c338c968a680ab43aff5b559d808059.js", "/adhan-home-app/staging/_expo/static/js/web/live-2055ae1ddd5fbc08531498dfb77709cc.js", "/adhan-home-app/staging/_expo/static/js/web/location-e556b63532c68d577542306711cc878e.js", "/adhan-home-app/staging/_expo/static/js/web/mandarin-129d512081e18127f31762f7211fc237.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-49f32fddd5ec73f8a3442fb20bef30d8.js", "/adhan-home-app/staging/_expo/static/js/web/me-2fa7bbb790a95631dbe415dac60562d5.js", "/adhan-home-app/staging/_expo/static/js/web/method-e3ba4c3d4ca6d0502f433adde10a5d9b.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-f48f988f55867e8b7ed2cd67cbe8216a.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-ac127f367c48e02758f9554db71af4df.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-2baa67c99176c2ca386efcaebf51e74f.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-508a92e4417169c61f769c1211a1abef.js", "/adhan-home-app/staging/_expo/static/js/web/names-6f58a89d37097f0eb0d91faee29b11bb.js", "/adhan-home-app/staging/_expo/static/js/web/narrators-c75074ac17bf0fe8d8f90f1f1621a029.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-5f16747643a276abadad6e24aaaecccb.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-58cb74cb798c1536f9c7f4221a48be5b.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-0ff2bea41a62fca4beb27bc5d8914cb3.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-3bd3bbdd5d1009adab3c6b084afe0710.js", "/adhan-home-app/staging/_expo/static/js/web/packing-5d03017364a50e94773b696d6411e69c.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-5f845ddff8682b3887870cfe3086dec3.js", "/adhan-home-app/staging/_expo/static/js/web/persian-c32025b65e089f988f3a9e6d809ee0d8.js", "/adhan-home-app/staging/_expo/static/js/web/placement-d3bb35df549709c57f914fe706d211a1.js", "/adhan-home-app/staging/_expo/static/js/web/placement-fcbb6b6df6b2e784bb652658f3235e90.js", "/adhan-home-app/staging/_expo/static/js/web/places-a92fe571c204dba34636c64b7a2ebd91.js", "/adhan-home-app/staging/_expo/static/js/web/plan-0fbaa7b8592201f4ca9f5289b2ce56a4.js", "/adhan-home-app/staging/_expo/static/js/web/plan-7340600ca3f473601042db99c531c835.js", "/adhan-home-app/staging/_expo/static/js/web/plans-099f83b6e33fe414a4bfa8bd31f5aea9.js", "/adhan-home-app/staging/_expo/static/js/web/player-f7961dc7623bf58c8e85beb64aa7f06b.js", "/adhan-home-app/staging/_expo/static/js/web/poetry-8837942ce343bc63f8198dbc42388b3e.js", "/adhan-home-app/staging/_expo/static/js/web/practice-bee7f3cb209337081729da4cd1c60647.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-44d6141531802e8a3c5331ffe26222d5.js", "/adhan-home-app/staging/_expo/static/js/web/premium-26b4c0013ca5daac40df1c8402882c7a.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-19b54ddc02acdbc53cc08ba67a9221e7.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-3dee8583691cd99a39fc57313826f9c0.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-a2a5813bcf46c7b1f9aec79135501307.js", "/adhan-home-app/staging/_expo/static/js/web/protection-a331f775d22a2833bce92a3cab570843.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-b406e18478bd99afe0502b858f231cc7.js", "/adhan-home-app/staging/_expo/static/js/web/qada-8d9317ade7308bf449466da4463acba9.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-1a501e0c79667f873c199f5f5cb7600e.js", "/adhan-home-app/staging/_expo/static/js/web/questions-2de52b407fa261aef620c0749271d68f.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-2261d8f69ffb929c372f3acc38b7f6e6.js", "/adhan-home-app/staging/_expo/static/js/web/quran-992e70bd660ee7ad72a6f6a5c293aaf2.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-f9a76d89d2104e61d91ab7ec2f2182aa.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-f8ba80901930f4c19cbcf7fdd04bf98e.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-a465247e5d0e62034200badf0fc9969e.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-5e042a51edc636ff055d622af2e2c201.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-847dedba24005d62fa514ccf5d91c17e.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-f9bc8d76df6cff7677c2716ea4548c6b.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-e11d43eb3fe1eac32418d5c3fbb12a89.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-60440f23cd7312ae509f0ddedc2df41c.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-b0f48649b2def706a1109c6e87196048.js", "/adhan-home-app/staging/_expo/static/js/web/record-b66ce89ff2ce91734d8e372965e0b5c7.js", "/adhan-home-app/staging/_expo/static/js/web/relief-aabb7c347c18f080bb93d386485d6c02.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-9c075ff895fbc60564a02612ae22994d.js", "/adhan-home-app/staging/_expo/static/js/web/review-41470e8f145f2f3ad16e0b7942ccc9c8.js", "/adhan-home-app/staging/_expo/static/js/web/review-554cca1269481f9624d7d553d8078606.js", "/adhan-home-app/staging/_expo/static/js/web/salah-3d31d8425d558dfdc26565eb7740fb00.js", "/adhan-home-app/staging/_expo/static/js/web/saved-f98753e5c6ad967c1bb9c8449f29f4d7.js", "/adhan-home-app/staging/_expo/static/js/web/search-12d28f86de23e30b99aa0f7270a165d1.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-5d2ff2564e1df43d41014ce8736fee8b.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-31a032ec6408e7c940a33d7398ed0881.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-974b45cc8ef3c20830bf880afb50a687.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-a1f66f261449eabaf4b8e9ecc94ba399.js", "/adhan-home-app/staging/_expo/static/js/web/settings-3b6cc19fe47cceffe3ad005d41f9cd13.js", "/adhan-home-app/staging/_expo/static/js/web/sheetScenes-4ce0a88cdb9a3afa8707e1db30407184.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-906e8dffbe035949c103771bb7152b50.js", "/adhan-home-app/staging/_expo/static/js/web/signs-b461132e2b165035d3cfd59767807860.js", "/adhan-home-app/staging/_expo/static/js/web/sira-03bf16ee2d1c791a6dd28462ce54490b.js", "/adhan-home-app/staging/_expo/static/js/web/sleep-69eed0a81739b1cde0a0c07241d11679.js", "/adhan-home-app/staging/_expo/static/js/web/sources-15fec46cedc2359f66e99de398e8a035.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-dabc11880ddb86821bb12c9b776f3dad.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-eb949c4ae213c973421fc5f974597cc1.js", "/adhan-home-app/staging/_expo/static/js/web/spell-d2ac7e49a94aa60708c20fa4ff9fb415.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-9fa33b15f8197a1d45ba56a5c92cb471.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-83c090b3fba9d4bdf3ad8e9eb90e977a.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-f1fec197206d28db5d15d5a08b94e5eb.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-2b74ed7b2bdd68f85c143c85e9cf3405.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-32ee59d7b23808d12e4e7405701a73fa.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-8e9caf2d93caf48f9a00809427976328.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-79b3deab350d330240bcbbad184cfba9.js", "/adhan-home-app/staging/_expo/static/js/web/ten-94b24a5101a34aac8234e99f391ec43c.js", "/adhan-home-app/staging/_expo/static/js/web/terms-53689c1fa432e4f0cd697db8bfcff689.js", "/adhan-home-app/staging/_expo/static/js/web/today-0716434da4835ca993eaf3a3f3005bfe.js", "/adhan-home-app/staging/_expo/static/js/web/tour-547f5359689a406f9aae158a71b3c480.js", "/adhan-home-app/staging/_expo/static/js/web/travel-12a7a2d0a9783789756e60890258717f.js", "/adhan-home-app/staging/_expo/static/js/web/trip-4cc0de767b988f32ae2ffdc11127f45c.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-3500d648a4630f52340468566364037f.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-ebebe9133d0a2c6efc00659fb9316fdf.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-408d73e82761144e750977b02bc752c7.js", "/adhan-home-app/staging/_expo/static/js/web/tutorials-3ba1c9f3ce08a28c142bff5fcc38c133.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-a83de7420f7a600e89ffc950bfb45835.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-evening-e6d7d8d0951a79201c9f4c330c1db20f.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-f84ae927d9196e491e1321e4c627430c.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-game-cf373f6703a7a41eb86f2b35982041bc.js", "/adhan-home-app/staging/_expo/static/js/web/variety-18998931fd1eb90578f6ca91aa93dd53.js", "/adhan-home-app/staging/_expo/static/js/web/visa-67ed126f9b23beb2da684463b02fbfd6.js", "/adhan-home-app/staging/_expo/static/js/web/voice-a6e0756ab4f241c260967a69774dd260.js", "/adhan-home-app/staging/_expo/static/js/web/wake-1d2a5f8359d983e819d60b42f45e8073.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-738da4bb7e1365a6c56e8ddf2d31f0e7.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-979f5dead39005acc1af54daaea115ef.js", "/adhan-home-app/staging/_expo/static/js/web/wellbeing-d96d96d6badde20d2fb05649e537b95c.js", "/adhan-home-app/staging/_expo/static/js/web/what-works-d6cbe35d0fd61fd082d53e9ed38a9c72.js", "/adhan-home-app/staging/_expo/static/js/web/women-573f97591adaabc8c9eb81b20a9cd13a.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-92b656da2acba5647c6327b1b5726637.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-c11bc26ce6be5ee8db996ce4b9925ef2.js"];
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
