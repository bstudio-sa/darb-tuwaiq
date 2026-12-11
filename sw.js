/*
  Service Worker لنسخة الويب: يخزّن ملفات اللعبة لتعمل بدون إنترنت بعد أول فتح.
  (في تطبيق Android / iOS الملفات داخل التطبيق أصلًا، ولا يُستخدم هذا الملف.)
  عند أي تحديث للعبة: غيّري رقم VERSION حتى تتحدث النسخة المحفوظة عند اللاعبين.
*/
var VERSION = 'darb-tuwaiq-v25';
var FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/style.css',
  'vendor/phaser.min.js',
  'fonts/Lalezar-Regular.ttf',
  'fonts/Tajawal-Medium.ttf',
  'fonts/Tajawal-Bold.ttf',
  'fonts/Tajawal-ExtraBold.ttf',
  'js/config.js',
  'js/storage.js',
  'js/level1.js',
  'js/level2.js',
  'js/level3.js',
  'js/level4.js',
  'js/level5.js',
  'js/level6.js',
  'js/level7.js',
  'js/level8.js',
  'js/level9.js',
  'js/level10.js',
  'js/level11.js',
  'js/level12.js',
  'js/level13.js',
  'js/level14.js',
  'js/level15.js',
  'js/level16.js',
  'js/level17.js',
  'js/level18.js',
  'js/level19.js',
  'js/level20.js',
  'js/level21.js',
  'js/level22.js',
  'js/level23.js',
  'js/level24.js',
  'js/level25.js',
  'js/level26.js',
  'js/music.js',
  'js/themes.js',
  'js/themes/tuwaiq.js',
  'js/themes/kit.js',
  'js/themes/turaif.js',
  'js/themes/dahna.js',
  'js/themes/qatif.js',
  'js/themes/khobar.js',
  'js/themes/dammam.js',
  'js/themes/ahsa.js',
  'js/themes/taif.js',
  'js/themes/makkah.js',
  'js/themes/jeddah.js',
  'js/themes/qunfudhah.js',
  'js/themes/madinah.js',
  'js/themes/alula.js',
  'js/themes/yanbu.js',
  'js/scenes/features.js',
  'js/scenes/puzzles.js',
  'js/scenes/ambience.js',
  'js/regions.js',
  'js/worlds-data.js',
  'js/worlds.js',
  'js/scenes-art.js',
  'js/world.js',
  'js/map-geo.js',
  'js/map.js',
  'js/art.js',
  'js/audio.js',
  'js/input.js',
  'js/leaderboard.js',
  'js/progress.js',
  'js/auth.js',
  'js/profile.js',
  'js/account.js',
  'js/ui.js',
  'js/controls.js',
  'js/scenes/BootScene.js',
  'js/scenes/GameScene.js',
  'js/main.js',
  'js/offline.js',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return c.addAll(FILES.map(function (f) { return new Request(f, { cache: 'reload' }); }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('darb-tuwaiq-') === 0 && k !== VERSION; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

// ملفات اللعبة: من الذاكرة أولًا (تعمل بدون إنترنت)، وأي ملف جديد يُحفظ بعد أول تحميل.
// طلبات لوحة الأبطال (Supabase) لا تمر من هنا لأنها من موقع آخر.
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(caches.open(VERSION).then(function (c) {
    return c.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.ok && res.type === 'basic') c.put(req, res.clone());
        return res;
      }).catch(function () {
        if (req.mode === 'navigate') return c.match('index.html');
        throw new Error('offline');
      });
    });
  }));
});
