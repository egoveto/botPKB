const cacheName = "ego_v-BattleOfTanks-2.4.4.2";
const contentToCache = [
    "TemplateData/ego_v.js",
    "TemplateData/styler.css",
    "Build/BattleOfTanks.loader.js",
    "Build/BattleOfTanks.framework.js.unityweb",
    "Build/BattleOfTanks.data.unityweb",
    "Build/BattleOfTanks.wasm.unityweb",
    "TemplateData/progress-bar-empty-dark.png",
    "TemplateData/progress-bar-full-dark.png",
    "TemplateData/unity-logo-dark.png",
    "StreamingAssets/aa/WebGL/df6acb9ae603962e01ca96b4737b9043_unitybuiltinassets_da95dd1d1f20c7043d81d4c9884121d9.bundle",
    "StreamingAssets/aa/WebGL/menusprites_assets_all_5d6bf1e97795f53204232e45faf414cc.bundle",
    "StreamingAssets/aa/WebGL/menusprites2_assets_all_1d87af6feaebe62d61436ca3b1d358d3.bundle",
    "StreamingAssets/aa/WebGL/packedassets_assets_all_7bb5d29930e85264662c8490a99893c8.bundle",
    "StreamingAssets/aa/WebGL/rank2_assets_all_276944c70b3d70f8c82caef25cb42fb9.bundle",
    "StreamingAssets/aa/WebGL/rank3_assets_all_a788376b5182e80c45144bbd4e242c9b.bundle",
    "StreamingAssets/aa/WebGL/rank4_assets_all_69fbb4a41c965cfbe123ff267b712917.bundle",
    "StreamingAssets/aa/WebGL/rank5_assets_all_e71e56e8c4f9a25d1a69d7f9a556d542.bundle",
    "StreamingAssets/aa/WebGL/rank6_2_assets_all_ccfcd5ed63013ff8f9215aed5ba1e531.bundle",
    "StreamingAssets/aa/WebGL/rank6_assets_all_a0e38665cdbc9ffab7f3d25f53d19f3c.bundle",
    "StreamingAssets/aa/WebGL/starttanks_assets_all_7bec3e3da58f25dcad5807487937df7e.bundle"
];

self.addEventListener('install', function (e) {
    console.log('[Service Worker] Install');
    
    e.waitUntil((async function () {
      const cache = await caches.open(cacheName);
      console.log('[Service Worker] Caching all: app shell and content');
      await cache.addAll(contentToCache);
    })());
});

self.addEventListener('fetch', function (e) {
  if(e.request.url.indexOf('ego_v.js') !== -1 || e.request.url.indexOf('styler.css') !== -1 || e.request.url.indexOf('.unityweb') !== -1 || e.request.url.indexOf('.bundle') !== -1 || e.request.url.indexOf('dark.png') !== -1 || e.request.url.indexOf('BattleOfTanks.loader.js') !== -1){ 
    
    e.respondWith((async function () {
      let response = await caches.match(e.request,{ ignoreSearch: true });
      console.log(`[Service Worker] Fetching resource: ${e.request.url}`);
      if (response) { return response; }

      response = await fetch(e.request);
      const cache = await caches.open(cacheName);
      console.log(`[Service Worker] Caching new resource: ${e.request.url}`);
      cache.put(e.request, response.clone());
      return response;
    })());    
}});