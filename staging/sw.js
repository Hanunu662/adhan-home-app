// Adhan Home service worker: lets the desktop/browser version open offline and load fast.
// App files have hashed names, so they're cached forever; the page itself is
// fetched fresh when online and served from cache when offline.
const VERSION = 'adhan-home-staging-v168-rc3';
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
const CHUNKS = ["/adhan-home-app/staging/_expo/static/js/web/+not-found-71aa9effa0e8552708172aab48c9e28f.js", "/adhan-home-app/staging/_expo/static/js/web/LeafletMap-f61346d2b372792501cb3c27060b9c19.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-e3105111ff8a4aed32b71af852d6c0c0.js", "/adhan-home-app/staging/_expo/static/js/web/[ch]-efda959fba8680cbffe310b99d19cf68.js", "/adhan-home-app/staging/_expo/static/js/web/[code]-25805d8cbc2d16ca279a6dc3f824267c.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-3a7c364859fb9d5681109c3f8aeffeb6.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-9d28228009cee98a63dfe9565069b539.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a3f3d9777959b7c685319d811e8d140f.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-a5dca53ff12ce0b9b29b9e5a2b306b9e.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ad270dbabc413c4ef63751289a8753ee.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b4f8e40175dbe4a12d03986a64c5e564.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-b6705a1a22e26a80606d2503cc220872.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ea49b27aa995f19d5e806b4874709aec.js", "/adhan-home-app/staging/_expo/static/js/web/[id]-ebf89b0b0b7da92d8c30355696b8c032.js", "/adhan-home-app/staging/_expo/static/js/web/[key]-134628646a2dc489b5713efddf094c09.js", "/adhan-home-app/staging/_expo/static/js/web/[kind]-8fb6db837492a809c9eada76922f7b96.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-9e2e21465a8c53f82f9a83c318a9a879.js", "/adhan-home-app/staging/_expo/static/js/web/[lesson]-f9adae46accd6e99c5f44c05ec706029.js", "/adhan-home-app/staging/_expo/static/js/web/[n]-5bacc76b1549d1a6fc4ac9395e3d7464.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-337409ceb65016003f5b625329a15070.js", "/adhan-home-app/staging/_expo/static/js/web/[page]-55a008020edf5f0064af33adc92f7c0c.js", "/adhan-home-app/staging/_expo/static/js/web/[set]-8cc339aa8bc35b3521d716d7d83391ed.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-0caf3133e9e1ad2ab18c947d5fb27bb4.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-1f56d60fa8a337fb55db0d36b1dfa4af.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-9eb537979696b5cc699dd43f864a133b.js", "/adhan-home-app/staging/_expo/static/js/web/[surah]-cc998ced55f109cd7cc8f9c22b89c21e.js", "/adhan-home-app/staging/_expo/static/js/web/__common-20e1bcf3264ebe502f32bc18ad4f855b.js", "/adhan-home-app/staging/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-24641da476bed9c7485a831ddf4176ef.js", "/adhan-home-app/staging/_expo/static/js/web/_layout-4c4c7f6a75b3ffbd58bb6a32a4db7015.js", "/adhan-home-app/staging/_expo/static/js/web/accessibility-f255edd4af560980573f0f6b090ab77b.js", "/adhan-home-app/staging/_expo/static/js/web/account-842580aeaab896a9a8257751ea2c21a6.js", "/adhan-home-app/staging/_expo/static/js/web/adab-4b90b03db2591ad0cd34799969e4fb29.js", "/adhan-home-app/staging/_expo/static/js/web/admin-17fe8e52678e2ed8565de86ce141a6f8.js", "/adhan-home-app/staging/_expo/static/js/web/aqidah-42e42acdd505e168f23ae77e47cae1e4.js", "/adhan-home-app/staging/_expo/static/js/web/ask-f7388e73cf239098afa59041d831f7b6.js", "/adhan-home-app/staging/_expo/static/js/web/bengali-9cb8ceea5f46edda4619b47f624c923b.js", "/adhan-home-app/staging/_expo/static/js/web/book-2eecd00240aec1b0983a6223acb3b32f.js", "/adhan-home-app/staging/_expo/static/js/web/bukhari-c9f571634d1e617c842965bfcfda7984.js", "/adhan-home-app/staging/_expo/static/js/web/calendar-14cdca91a21287186f249fa291e96f69.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs-b588d458b6bbb03505420c5050f463dd.js", "/adhan-home-app/staging/_expo/static/js/web/caliphs2-0a6240db5d42b08d54a7b827e38bb6c3.js", "/adhan-home-app/staging/_expo/static/js/web/check-39607e47ed9c4e8bd65958275f612dc3.js", "/adhan-home-app/staging/_expo/static/js/web/claim-d3b8189fc57176a124da50c5dedc6a81.js", "/adhan-home-app/staging/_expo/static/js/web/collections-b20b50dd6853f051be09153f9b4733b2.js", "/adhan-home-app/staging/_expo/static/js/web/companions-6cbc84d95e5d1c4bffb5e755a33152cd.js", "/adhan-home-app/staging/_expo/static/js/web/costs-6ce324d1cdc0e7e519f8b6ead0226ada.js", "/adhan-home-app/staging/_expo/static/js/web/dates-b545b50701ce0b81581a8919c35884ce.js", "/adhan-home-app/staging/_expo/static/js/web/dialects-131673c8bba6bef7debb8d2bacb5a143.js", "/adhan-home-app/staging/_expo/static/js/web/discover-28e2be4c3f0b1bdcd13898722657f913.js", "/adhan-home-app/staging/_expo/static/js/web/duas-a192d49ded58663b51ab84a2bcdb0606.js", "/adhan-home-app/staging/_expo/static/js/web/edit-643f2c9aa7a697d75a4e6a0817be6d0f.js", "/adhan-home-app/staging/_expo/static/js/web/eleven-fd68e825e9aa9b5a64ac6040004c0027.js", "/adhan-home-app/staging/_expo/static/js/web/entry-11689d4c920b82783801921a8b8435e0.js", "/adhan-home-app/staging/_expo/static/js/web/events-7ab8f9d8bc25fb53f269f3d48a9cbd38.js", "/adhan-home-app/staging/_expo/static/js/web/explore-3289dd2b1387cf49807d5447e9028ceb.js", "/adhan-home-app/staging/_expo/static/js/web/features-b38efa7b0be79a2e370775547e6a931a.js", "/adhan-home-app/staging/_expo/static/js/web/feedback-1694fa1c29052fbe1b21a6361d597ad1.js", "/adhan-home-app/staging/_expo/static/js/web/flights-150b97b129e1d8571f0c156c4a5ec910.js", "/adhan-home-app/staging/_expo/static/js/web/fourimams-a58665c29b29c60a30bdc47ada9d6d4d.js", "/adhan-home-app/staging/_expo/static/js/web/free-books-9e6cd7915223ab049277ea79e874ed8d.js", "/adhan-home-app/staging/_expo/static/js/web/french-c1608503d9e512c7b85203688512900a.js", "/adhan-home-app/staging/_expo/static/js/web/german-ac8b17a9ccbc1fc87aea83eda01735fa.js", "/adhan-home-app/staging/_expo/static/js/web/glyphs-a44ca9fd8592251aec8ca73f83c47990.js", "/adhan-home-app/staging/_expo/static/js/web/hadith-a8dd8c02b76657d2a6fef68588205b3e.js", "/adhan-home-app/staging/_expo/static/js/web/hadithbooks-a119416b5134608ff50c6913247538ca.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-1dc027f9259a4fd4bfb3c22bcd1746ce.js", "/adhan-home-app/staging/_expo/static/js/web/hajj-c960b0d99dcdf225e4a8abf405a716a7.js", "/adhan-home-app/staging/_expo/static/js/web/halal-fb0001b51d4fe82cd1d8bf80506de527.js", "/adhan-home-app/staging/_expo/static/js/web/halalmoney-59c195c8d31bd4404e45000dad93946c.js", "/adhan-home-app/staging/_expo/static/js/web/heart-a260fba080b9cfc3f14782ce5adc4e24.js", "/adhan-home-app/staging/_expo/static/js/web/hereafter-220cab99fea07c565fe096c90149f8ed.js", "/adhan-home-app/staging/_expo/static/js/web/hindi-ae9a360def9915757b8affef81afd7d4.js", "/adhan-home-app/staging/_expo/static/js/web/hisn-1d0769004c1a26e7a7c4040c20188a4e.js", "/adhan-home-app/staging/_expo/static/js/web/history-b9aadcc940404872666854a38c68e804.js", "/adhan-home-app/staging/_expo/static/js/web/holymasjids-d1d10b20b4ab77882d943d1b9a38bfce.js", "/adhan-home-app/staging/_expo/static/js/web/html2canvas-pro-f8c2e0ead75f8b0bcc4f3e6cc1ad5704.js", "/adhan-home-app/staging/_expo/static/js/web/inbox-fe085cd3e80b07f4227e43ae3f81c4b6.js", "/adhan-home-app/staging/_expo/static/js/web/index-0410afbf52a4d2360c73c26338d07de5.js", "/adhan-home-app/staging/_expo/static/js/web/index-1605c602b32c19cb0fa3fe5ed8533e4d.js", "/adhan-home-app/staging/_expo/static/js/web/index-52b28963ccde54df97e402c406716897.js", "/adhan-home-app/staging/_expo/static/js/web/index-5a732d7c60bb94a4fd7c1c6bf9834412.js", "/adhan-home-app/staging/_expo/static/js/web/index-5aaf5f9202c514e51e177df30cc28db4.js", "/adhan-home-app/staging/_expo/static/js/web/index-61c5787bfdb360350110ee830fb2a69c.js", "/adhan-home-app/staging/_expo/static/js/web/index-6af4e72b90ea6411b3bbc9ff7fef1b91.js", "/adhan-home-app/staging/_expo/static/js/web/index-73f1ee890b3044d815005b4f291fa748.js", "/adhan-home-app/staging/_expo/static/js/web/index-76ecb19d2a1e01fd64c506a8cfc6f2b3.js", "/adhan-home-app/staging/_expo/static/js/web/index-82938bf12b676ac0c620b64fdfcc0d9e.js", "/adhan-home-app/staging/_expo/static/js/web/index-889fc2164e94bd186fad524d99203b73.js", "/adhan-home-app/staging/_expo/static/js/web/index-a030be099587e861924acbd8f9476e05.js", "/adhan-home-app/staging/_expo/static/js/web/index-b4f9accb9604d15ceb26b1174c406e0f.js", "/adhan-home-app/staging/_expo/static/js/web/index-bacf7a8c25c810e7bff91d0a58937414.js", "/adhan-home-app/staging/_expo/static/js/web/index-da4f9415bc2e6e600e5a28aa71338bfc.js", "/adhan-home-app/staging/_expo/static/js/web/index-de092aad62aa0cb3de1d0e8acfb16309.js", "/adhan-home-app/staging/_expo/static/js/web/index-f6571f5fb8eb1db4f692520ac990a76d.js", "/adhan-home-app/staging/_expo/static/js/web/index-f99a02e4da4d285b4f403bc8812e0657.js", "/adhan-home-app/staging/_expo/static/js/web/index-f9c84a3aaf51bee1c6301ba1eae397c5.js", "/adhan-home-app/staging/_expo/static/js/web/index-ffb722b4ca1ecbe62b131cf7e9f40c3b.js", "/adhan-home-app/staging/_expo/static/js/web/indonesian-2ed4e86dbb372dfab76b690719feba58.js", "/adhan-home-app/staging/_expo/static/js/web/install-7876abdc503afb8e2c56606b3acb965f.js", "/adhan-home-app/staging/_expo/static/js/web/integrations-0e5f1551339137ea14a0828b56497b3b.js", "/adhan-home-app/staging/_expo/static/js/web/islamicyear-4151a899a94b3951be61e08ce5842354.js", "/adhan-home-app/staging/_expo/static/js/web/itinerary-689561b999295fb6cd499d94f149999f.js", "/adhan-home-app/staging/_expo/static/js/web/janazah-7dd0aadc5fac082e808de393b7dcf286.js", "/adhan-home-app/staging/_expo/static/js/web/kalimas-757999375ebd4f6496924b4e375387dd.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs-38d95e8a702f8332bdb4b3faf47af664.js", "/adhan-home-app/staging/_expo/static/js/web/khutbahs2-51caaa49b3e86b9e3f53eeeadea60ca5.js", "/adhan-home-app/staging/_expo/static/js/web/kids-632e085a37c97fe8f19b9deb395bb603.js", "/adhan-home-app/staging/_expo/static/js/web/kidscompanions-3d0e89c4d24f64658698e53669413af5.js", "/adhan-home-app/staging/_expo/static/js/web/kidsprophets-580519dbc445513a635a2098e44bfb3d.js", "/adhan-home-app/staging/_expo/static/js/web/learn-9370abec837b4d5d414876725cc3e45b.js", "/adhan-home-app/staging/_expo/static/js/web/library-444e09c503b43f3885b4e886eef7fd87.js", "/adhan-home-app/staging/_expo/static/js/web/live-131571caf62265a911881ca2f1f72e15.js", "/adhan-home-app/staging/_expo/static/js/web/location-8f48df8b91bf1c18f643375ba9687c4e.js", "/adhan-home-app/staging/_expo/static/js/web/marriage-b816eec4f0697bd54cdff912c052d157.js", "/adhan-home-app/staging/_expo/static/js/web/me-25faf5dfe6d9a94f86ba9d5331c7afd3.js", "/adhan-home-app/staging/_expo/static/js/web/method-998d6793e35977a2b9404f8ccc18f688.js", "/adhan-home-app/staging/_expo/static/js/web/mictest-894ef3967230d770d013b1afffd261f0.js", "/adhan-home-app/staging/_expo/static/js/web/mosques-34f919cb14821cc426452a3b5129f82a.js", "/adhan-home-app/staging/_expo/static/js/web/mothers-a2964fc65b8feddfe7f3ea64e8db359e.js", "/adhan-home-app/staging/_expo/static/js/web/muslim-f9d2184d6de712e9ab629bf8e21f5976.js", "/adhan-home-app/staging/_expo/static/js/web/names-28a5bb64e757784a03ec2dba7a52627e.js", "/adhan-home-app/staging/_expo/static/js/web/nawawi-ff686b21e874ea9fdc885f7409d75867.js", "/adhan-home-app/staging/_expo/static/js/web/newmuslim-c34586f5f31599490a3231a9f1eed469.js", "/adhan-home-app/staging/_expo/static/js/web/notifications-9b906f09015bf2fb8b0537d998e17a51.js", "/adhan-home-app/staging/_expo/static/js/web/organizer-f990d747e80117b03f3a5b8b5b6f0e16.js", "/adhan-home-app/staging/_expo/static/js/web/packing-d7849820e4d5271eb6a33df1886c4870.js", "/adhan-home-app/staging/_expo/static/js/web/parenting-495bdf3ba5689777f1795c4b4d6a3a30.js", "/adhan-home-app/staging/_expo/static/js/web/persian-c20bb06caa043c3d31a635422a33005f.js", "/adhan-home-app/staging/_expo/static/js/web/placement-10ebcc8e5a01474b1cfa469e71c7bcaa.js", "/adhan-home-app/staging/_expo/static/js/web/placement-33af681bb76dd9c4560d16900194076d.js", "/adhan-home-app/staging/_expo/static/js/web/places-c9f3c13775f4f1274c2dc5872d422abb.js", "/adhan-home-app/staging/_expo/static/js/web/plan-6105c76dd29665a4b865cedb89e4b796.js", "/adhan-home-app/staging/_expo/static/js/web/plan-e17a5c3046151148201c1a30a691f155.js", "/adhan-home-app/staging/_expo/static/js/web/plans-a19160213964e7f2bba6ed5d821fe003.js", "/adhan-home-app/staging/_expo/static/js/web/player-5b999a8f72eee6caa2598fddb821e5ad.js", "/adhan-home-app/staging/_expo/static/js/web/practice-a709e43f77cb2953b735cbeea020590f.js", "/adhan-home-app/staging/_expo/static/js/web/preferences-e0f7b943f19d1a4450b79c42f319237b.js", "/adhan-home-app/staging/_expo/static/js/web/premium-96b8de818a3e8fe508086e2d72e51579.js", "/adhan-home-app/staging/_expo/static/js/web/privacy-a42d425e26edd439d4693cb6fea70aa7.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-010bd4e2599fec9145002e47c9ffc898.js", "/adhan-home-app/staging/_expo/static/js/web/prophets-e5db90b0a362f03b8d9b4aaa68a6442c.js", "/adhan-home-app/staging/_expo/static/js/web/protection-9cc9ada738dcc817ba28ac99bbe9eaff.js", "/adhan-home-app/staging/_expo/static/js/web/punjabi-0a2de579cff4a298a37fc80b6a77ab76.js", "/adhan-home-app/staging/_expo/static/js/web/qibla-604bf0328678e95f9b9e10fc614996fb.js", "/adhan-home-app/staging/_expo/static/js/web/questions-ca63e428b2f9fa0457fc1c71cdfde35a.js", "/adhan-home-app/staging/_expo/static/js/web/quiz-82c39836b92b437decb68266496edcf6.js", "/adhan-home-app/staging/_expo/static/js/web/quran-82affdea1a379a4d7dbc6bde92ef1f96.js", "/adhan-home-app/staging/_expo/static/js/web/quran-downloads-90f9e4527d6933e4fc7306370884f13f.js", "/adhan-home-app/staging/_expo/static/js/web/quran-history-8caf3bd0ee8098268fdb7bf2237b4e0f.js", "/adhan-home-app/staging/_expo/static/js/web/quran-reminders-84be496f6454f68f53dd634b76ce3d55.js", "/adhan-home-app/staging/_expo/static/js/web/quran-search-2291fed081b5f27dc9280c73654d34e2.js", "/adhan-home-app/staging/_expo/static/js/web/quranduas-cf6a9d3f5b9d37e9b5729166a6c7560e.js", "/adhan-home-app/staging/_expo/static/js/web/quranhistory-0ba19d5f63ac06d7d2659dd788a8a861.js", "/adhan-home-app/staging/_expo/static/js/web/quranstories-28a726041a3364413df8e48bdac2938f.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-b1c38f9eab2b423a6ff1f99b5107a926.js", "/adhan-home-app/staging/_expo/static/js/web/ramadan-c7781dfb78ea5b49416ea21726505831.js", "/adhan-home-app/staging/_expo/static/js/web/record-22be37ae23e60c7851c7c737ce6678ad.js", "/adhan-home-app/staging/_expo/static/js/web/relief-6b9fc4b1c81984323e65e9db01b42074.js", "/adhan-home-app/staging/_expo/static/js/web/repentance-fe503cf84130d5a5e710f968e9d4dcc4.js", "/adhan-home-app/staging/_expo/static/js/web/salah-8eec530d441927d1dee9140df5beac99.js", "/adhan-home-app/staging/_expo/static/js/web/saved-af3bc8c5bfbfd74c6e0ff2632dba923e.js", "/adhan-home-app/staging/_expo/static/js/web/search-455d60cebdc3376470c13cbcc16014d7.js", "/adhan-home-app/staging/_expo/static/js/web/seerah-b305fe3c40eefc2832afdcf8fb8b9415.js", "/adhan-home-app/staging/_expo/static/js/web/seerah1-fa0b39942a8de2958d430fe4fe5db285.js", "/adhan-home-app/staging/_expo/static/js/web/seerah2-8c8d319286afe85d5e4bc9e24234e4b7.js", "/adhan-home-app/staging/_expo/static/js/web/selftest-2fdac6de82a40aaac1901cff64f9d4e1.js", "/adhan-home-app/staging/_expo/static/js/web/settings-9f7a31eca83222d614a815728c9fb7d5.js", "/adhan-home-app/staging/_expo/static/js/web/sheikhs-b313bacb6013af254eaebc3328bff6d4.js", "/adhan-home-app/staging/_expo/static/js/web/signs-c4273d48ef7147cbe504e582ab6aa982.js", "/adhan-home-app/staging/_expo/static/js/web/sira-660ef977c6bd5a4935db802f34cd5712.js", "/adhan-home-app/staging/_expo/static/js/web/sources-858cc2c76ec9542ce7909175224560ee.js", "/adhan-home-app/staging/_expo/static/js/web/spanish-54dac6217ee34e2a601572c3700eabb4.js", "/adhan-home-app/staging/_expo/static/js/web/speakers-be30fd03a24acd16bd9c9b20ea40e7e8.js", "/adhan-home-app/staging/_expo/static/js/web/sunnahday-d9730e1aa599299d370e9b9a22ea4bf2.js", "/adhan-home-app/staging/_expo/static/js/web/surahs-d5c880a2b0d55b786d48b1852e76f05d.js", "/adhan-home-app/staging/_expo/static/js/web/tabiin-474be07aeba48e066e79b02da1e74115.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir-699978576a2b34449f5bd58a9aafb3d2.js", "/adhan-home-app/staging/_expo/static/js/web/tafsir2-a78c2557f0761e519fecc04cd1c62b82.js", "/adhan-home-app/staging/_expo/static/js/web/tajweed-e47be5fadae56a959f18c33cbf5cedd8.js", "/adhan-home-app/staging/_expo/static/js/web/tasbih-129303f254560024c693af14bf86daa1.js", "/adhan-home-app/staging/_expo/static/js/web/ten-464d016e107a48f8f6e20f12b087f45f.js", "/adhan-home-app/staging/_expo/static/js/web/terms-4feda559274528377d2781fc85a3d9f4.js", "/adhan-home-app/staging/_expo/static/js/web/today-3be357c1e6405cb4da0fe0f4de0cfb3c.js", "/adhan-home-app/staging/_expo/static/js/web/tour-d036735348a5df47536f9cc9609e1cd8.js", "/adhan-home-app/staging/_expo/static/js/web/travel-05eeb85712aff2d7061cacff107388d8.js", "/adhan-home-app/staging/_expo/static/js/web/trip-31010d1ace0faab5a3c7b5f5a4697ec5.js", "/adhan-home-app/staging/_expo/static/js/web/trip-planner-869a6f521ca11584a3188842188ad6b4.js", "/adhan-home-app/staging/_expo/static/js/web/turkish-1afbb912c781b8a16d7eaf537d2e3731.js", "/adhan-home-app/staging/_expo/static/js/web/tutor-6e8fe564e8139630d595783e4f89eac1.js", "/adhan-home-app/staging/_expo/static/js/web/unseen-72d3463297c26bfcf1a8dc53e909fb89.js", "/adhan-home-app/staging/_expo/static/js/web/urdu-3bb1e8e34a792192e1a6795fe268f43a.js", "/adhan-home-app/staging/_expo/static/js/web/visa-a82d834237159b6b97a1d3b49289ebc2.js", "/adhan-home-app/staging/_expo/static/js/web/voice-339f5d3401b60a8e3a261546e3a58ead.js", "/adhan-home-app/staging/_expo/static/js/web/wallpapers-ff8f1dd71144ba9c9f0408a7748bc30a.js", "/adhan-home-app/staging/_expo/static/js/web/welcome-4dae61200ff3d1859d52788bb8d2d46b.js", "/adhan-home-app/staging/_expo/static/js/web/women-0464b29791d9d2dc844794726ddc9a23.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-b42d559a663ac1838438ae777bbc9b95.js", "/adhan-home-app/staging/_expo/static/js/web/zakat-cb449558f0f1d40c5569f75d0484b1ca.js"];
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
