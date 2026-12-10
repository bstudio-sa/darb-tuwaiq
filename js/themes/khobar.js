/*
  هوية «الخبر والظهران» (العالم الشرقي):
    ithra    الظهران: مركز الملك عبدالعزيز الثقافي العالمي (إثراء) — كتل مستديرة متراكبة بأحزمة فولاذية،
             ساحات حجرية حديثة، حدائق، منصات زجاجية تطلع وتنزل.
    khobar   كورنيش الخبر: الممشى البحري، برج المياه، النخيل، المد والجزر على الشاطئ.
  العنصر الخاص: اللؤلؤة — هبوط بطيء مثل الريشة مؤقتًا. جمع الثلاث = وسام «صيّاد اللؤلؤ».
*/
window.SA = window.SA || {};

(function () {
  'use strict';
  var K = SA.ThemeKit, px = K.px, lowRes = K.lowRes, TAU = K.TAU;

  function art(scene) {
    K.crabs(scene);
    K.sky(scene, 'kh_sky', [[0, '#4fa6dc'], [0.55, '#a3d6ef'], [0.85, '#e9f2f2'], [1, '#e6ecea']]);
    // الظهران: مدينة حديثة بعيدة + مبنى إثراء (كتل مستديرة بأحزمة فولاذية)
    lowRes(scene, 'it_far', 240, 70, 4, function (c, w, h) {
      var r = K.rng(8);
      for (var x = 0; x < w; x += 9) { var bh = 10 + Math.floor(r() * 18); px(c, '#b9c4cc', x, 50 - bh, 7, bh + 20); for (var y = 50 - bh + 2; y < 50; y += 3) px(c, '#d6dee4', x + 1, y, 5, 1); }
      px(c, '#c9c2b0', 0, 50, w, h - 50);
    });
    lowRes(scene, 'it_mid', 320, 100, 3, function (c, w, h) {
      px(c, '#cfc6b0', 0, 82, w, h - 82);
      function pebble(cx, base, rw, rh) { // «حصاة» إثراء: كتلة مستديرة مخططة بأحزمة فولاذية
        for (var y = 0; y < rh; y++) {
          var t = y / rh, hw = Math.round(rw * Math.sqrt(1 - Math.pow(2 * t - 1, 2)));
          px(c, y % 3 === 0 ? '#8f9aa3' : (y % 3 === 1 ? '#c7cfd6' : '#aeb8c0'), cx - hw, base - rh + y, hw * 2, 1);
        }
      }
      // البرج الرئيسي ثم الكتل حوله (من الخلف للأمام)
      pebble(160, 82, 16, 78); pebble(120, 82, 26, 34); pebble(205, 82, 24, 30); pebble(150, 82, 30, 20);
      for (var x = 0; x < w; x += 40) { px(c, '#6f9a4a', x + 10, 76, 10, 6); px(c, '#8fb86a', x + 12, 75, 6, 2); }
    });
    // الخبر: بحر الخليج وبرج المياه
    lowRes(scene, 'kh_far', 240, 70, 4, function (c, w, h) {
      px(c, '#5ab4da', 0, 44, w, h - 44);
      for (var x = 0; x < w; x += 6) px(c, '#9fd8ec', x, 48 + (x % 4) * 3, 4, 1);
      // برج مياه الخبر: ساق رفيعة وكرة مستديرة
      var bx = 150;
      px(c, '#d9dde0', bx - 2, 14, 4, 30); px(c, '#b8bec4', bx + 1, 14, 1, 30);
      for (var y = 0; y < 14; y++) { var hw = Math.round(9 * Math.sqrt(1 - Math.pow((y - 7) / 7.5, 2))); px(c, y % 4 === 0 ? '#9fb6c4' : '#e6eef2', bx - hw, 2 + y, hw * 2, 1); }
      px(c, '#7fa0b4', bx - 1, 0, 2, 3);
    });
    lowRes(scene, 'kh_mid', 320, 100, 3, function (c, w, h) { // الكورنيش: نخيل وأعمدة إنارة ودرابزين
      px(c, '#ecdcae', 0, 80, w, h - 80);
      for (var x = 0; x < w; x += 4) px(c, '#9aa4ac', x, 76, 3, 1);
      px(c, '#9aa4ac', 0, 79, w, 1);
      [20, 90, 170, 250, 300].forEach(function (x) { px(c, '#7a6a4a', x, 46, 2, 34); px(c, '#4f8a3a', x - 7, 44, 16, 2); px(c, '#3f7a30', x - 5, 42, 12, 2); px(c, '#4f8a3a', x - 9, 46, 5, 1); px(c, '#4f8a3a', x + 6, 46, 5, 1); });
      [55, 130, 210, 280].forEach(function (x) { px(c, '#5a6672', x, 54, 1, 26); px(c, '#5a6672', x - 3, 54, 7, 1); px(c, '#fff3b0', x - 3, 55, 2, 2); px(c, '#fff3b0', x + 2, 55, 2, 2); });
    });
    // البلاطات
    lowRes(scene, 'it_top', 16, 16, 2, function (c) { // ساحة حجرية حديثة
      px(c, '#d8d2c2', 0, 0, 16, 16); px(c, '#ece8dc', 0, 0, 16, 2); px(c, '#bdb5a2', 0, 7, 16, 1); px(c, '#bdb5a2', 7, 2, 1, 5); px(c, '#bdb5a2', 12, 8, 1, 8);
    });
    lowRes(scene, 'it_fill', 16, 16, 2, function (c) { px(c, '#bdb5a2', 0, 0, 16, 16); px(c, '#a89f8a', 0, 7, 16, 1); px(c, '#a89f8a', 0, 15, 16, 1); px(c, '#a89f8a', 5, 0, 1, 7); px(c, '#a89f8a', 11, 8, 1, 7); });
    lowRes(scene, 'it_block', 16, 16, 2, function (c) { // كتلة بأحزمة فولاذية
      for (var y = 0; y < 16; y++) px(c, y % 3 === 0 ? '#8f9aa3' : (y % 3 === 1 ? '#d2d9de' : '#b4bec6'), 0, y, 16, 1);
      px(c, '#6f7a83', 15, 0, 1, 16); px(c, '#eef2f4', 0, 0, 16, 1);
    });
    lowRes(scene, 'it_glass', 16, 6, 2, function (c) { px(c, '#5a7a8a', 0, 0, 16, 6); px(c, '#9fd0e6', 1, 1, 14, 3); px(c, '#e6f6fc', 2, 1, 5, 1); px(c, '#3f5a6a', 0, 5, 16, 1); });
    lowRes(scene, 'it_lift', 32, 8, 2, function (c) { px(c, '#5a6672', 0, 0, 32, 8); px(c, '#c7cfd6', 1, 1, 30, 3); px(c, '#eef2f4', 2, 1, 12, 1); px(c, '#8f9aa3', 1, 4, 30, 3); });
    lowRes(scene, 'it_spikes', 16, 16, 2, function (c) { // نبات صبّار حاد في أحواض الحديقة
      px(c, '#1c1410', 1, 11, 14, 5); px(c, '#7a6a5a', 2, 12, 12, 3);
      [[3, 3], [6, 1], [9, 2], [12, 4]].forEach(function (t) {
        for (var y = t[1]; y < 12; y++) { var hw = y - t[1] < 3 ? 0 : 1; px(c, '#1c2a14', t[0] - hw - 1, y, hw * 2 + 3, 1); px(c, y === t[1] ? '#ffffff' : '#8ad06a', t[0] - hw, y, hw * 2 + 1, 1); }
        px(c, '#c0392b', t[0], t[1], 1, 1);
      });
    });
    lowRes(scene, 'kh_top', 16, 16, 2, function (c) { // ممشى الكورنيش (بلاط ملوّن)
      px(c, '#e6d2a6', 0, 0, 16, 16); px(c, '#c96a4a', 0, 0, 8, 3); px(c, '#e8b46a', 8, 0, 8, 3); px(c, '#f6e9c8', 0, 0, 16, 1);
      px(c, '#d4bf90', 3, 8, 4, 1); px(c, '#d4bf90', 10, 12, 4, 1);
    });
    lowRes(scene, 'kh_fill', 16, 16, 2, function (c) { px(c, '#e6d09a', 0, 0, 16, 16); px(c, '#d4bb82', 2, 4, 5, 1); px(c, '#d4bb82', 9, 10, 5, 1); });
    lowRes(scene, 'kh_rock', 16, 16, 2, function (c) { px(c, '#8a8478', 0, 0, 16, 16); px(c, '#a8a294', 0, 0, 16, 3); px(c, '#6f6a5f', 0, 15, 16, 1); px(c, '#6f6a5f', 6, 5, 1, 6); px(c, '#bdb8ac', 2, 1, 5, 1); });
    lowRes(scene, 'kh_wave', 16, 8, 2, function (c) { px(c, '#2f7fb0', 0, 3, 16, 5); px(c, '#9fdcf2', 0, 2, 16, 1); px(c, '#ffffff', 2, 1, 4, 1); px(c, '#ffffff', 10, 1, 3, 1); px(c, '#6ab4dc', 0, 4, 16, 1); });
    lowRes(scene, 'kh_spikes', 16, 16, 2, function (c) { // قنافذ بحر شائكة
      px(c, '#1c1410', 2, 9, 12, 7); px(c, '#3a2a4a', 3, 10, 10, 5);
      [[1, 6], [4, 3], [8, 1], [12, 3], [15, 6], [6, 5], [10, 5]].forEach(function (t) { px(c, '#1c1410', t[0] - 1, t[1], 3, 9 - t[1] + 1); px(c, '#f2ecff', t[0], t[1], 1, 9 - t[1]); px(c, '#c0392b', t[0], t[1], 1, 1); });
    });
    lowRes(scene, 'kh_buoy', 32, 8, 2, function (c) { // عوّامة/قارب نزهة صغير
      px(c, '#1c1410', 0, 0, 32, 1); px(c, '#ffffff', 1, 1, 30, 3); px(c, '#d94f3d', 1, 4, 30, 2); px(c, '#9a2a1e', 3, 6, 26, 2);
    });
    // زينة
    lowRes(scene, 'kh_lamp', 10, 30, 3, function (c) { px(c, '#4a5560', 4, 6, 2, 24); px(c, '#4a5560', 1, 4, 8, 2); px(c, '#fff3b0', 1, 6, 2, 3); px(c, '#fff3b0', 7, 6, 2, 3); px(c, '#4a5560', 2, 29, 6, 1); });
    lowRes(scene, 'kh_palm', 26, 34, 3, function (c) {
      px(c, '#7a6a4a', 12, 8, 2, 26); for (var y = 10; y < 34; y += 3) px(c, '#5e5038', 12, y, 2, 1);
      px(c, '#4f8a3a', 3, 6, 20, 2); px(c, '#3f7a30', 6, 4, 14, 2); px(c, '#4f8a3a', 1, 8, 5, 2); px(c, '#4f8a3a', 20, 8, 5, 2); px(c, '#3f7a30', 9, 2, 8, 2);
    });
    lowRes(scene, 'it_bench', 22, 10, 3, function (c) { px(c, '#8f9aa3', 1, 3, 20, 3); px(c, '#c7cfd6', 1, 3, 20, 1); px(c, '#5a6672', 3, 6, 2, 4); px(c, '#5a6672', 17, 6, 2, 4); });
    lowRes(scene, 'it_planter', 20, 14, 3, function (c) { px(c, '#b4bec6', 1, 7, 18, 7); px(c, '#d2d9de', 1, 7, 18, 1); px(c, '#4f8a3a', 3, 2, 14, 5); px(c, '#6fae4a', 5, 1, 8, 3); px(c, '#e86a8a', 7, 2, 2, 2); px(c, '#f2c94a', 12, 3, 2, 2); });
    // بوابات النهاية: مدخل إثراء، ودوّار برج المياه
    lowRes(scene, 'it_gate', 60, 64, 3, function (c) {
      for (var y = 0; y < 64; y++) { var t = y / 64, hw = Math.round(30 * Math.sqrt(Math.max(0, 1 - Math.pow(t - 1, 2)))); px(c, y % 3 === 0 ? '#8f9aa3' : (y % 3 === 1 ? '#d2d9de' : '#b4bec6'), 30 - hw, y, hw * 2, 1); }
      px(c, '#2a3a46', 20, 34, 20, 30); px(c, '#5a7a8a', 22, 36, 16, 28); px(c, '#9fd0e6', 23, 37, 6, 10); px(c, '#9fd0e6', 31, 37, 6, 10);
    });
    lowRes(scene, 'kh_gate', 40, 64, 3, function (c) {
      px(c, '#d9dde0', 18, 22, 5, 42); px(c, '#b8bec4', 21, 22, 2, 42);
      for (var y = 0; y < 22; y++) { var hw = Math.round(14 * Math.sqrt(1 - Math.pow((y - 11) / 11.5, 2))); px(c, y % 5 === 0 ? '#7fa0b4' : '#e6eef2', 20 - hw, y, hw * 2, 1); }
      px(c, '#7fa0b4', 6, 62, 28, 2);
    });
    // اللؤلؤة + هالة
    lowRes(scene, 'kh_pearl', 12, 12, 2, function (c) {
      px(c, '#5a5a6a', 3, 2, 6, 8); px(c, '#5a5a6a', 2, 3, 8, 6); px(c, '#f6f2ec', 3, 3, 6, 6); px(c, '#e8dff0', 6, 6, 3, 3); px(c, '#ffffff', 4, 3, 2, 2); px(c, '#d8c8e8', 3, 8, 5, 1);
      px(c, '#c9a35a', 1, 10, 10, 2); px(c, '#e8c27e', 2, 10, 8, 1); // صدفة تحتها
    });
    lowRes(scene, 'kh_aura', 26, 30, 2, function (c) { for (var y = 0; y < 30; y++) for (var x = 0; x < 26; x++) { var d = Math.sqrt(Math.pow((x - 12.5) / 12.5, 2) + Math.pow((y - 14.5) / 14.5, 2)); if (d <= 1 && d > 0.85 && (x * 3 + y) % 4) px(c, '#e8f4ff', x, y); } });
  }

  var common = {
    art: art,
    relic: {
      key: 'kh_pearl', shieldKey: 'kh_aura', glow: 0xe8f4ff, effect: 'glide', duration: 8,
      name: 'اللؤلؤة', bonus: 300, badge: 'صيّاد اللؤلؤ',
      effectText: 'خفيف كالنسمة: هبوط بطيء لثماني ثوانٍ',
      badgeText: 'جمعت اللآلئ الثلاث! وسام «صيّاد اللؤلؤ»',
      sound: 'kh_pearl'
    },
    music: 'khobar'
  };
  SA.Themes.register(Object.assign({}, common, {
    id: 'ithra', name: 'واجهة إثراء',
    sky: 'kh_sky',
    layers: [{ key: 'it_far', y: 196, h: 280, factor: 0.15 }, { key: 'it_mid', y: 190, h: 300, factor: 0.35 }],
    ground: 0xcfc6b0,
    tiles: { top: 'it_top', fill: 'it_fill', block: 'it_block', beam: 'it_glass', spikes: 'it_spikes', lift: 'it_lift', plank: 'it_lift' },
    pit: [0x7a8a94, 0x4f5f69, 0x2f3a42],
    finish: 'it_gate', checkpoint: { base: 'it_bench', beacon: true },
    enemy: { frames: ['qt_crab1', 'qt_crab2'], body: [30, 18, 3, 8], rate: 5 }
  }));
  SA.Themes.register(Object.assign({}, common, {
    id: 'khobar', name: 'كورنيش الخبر',
    sky: 'kh_sky',
    layers: [{ key: 'kh_far', y: 196, h: 280, factor: 0.15 }, { key: 'kh_mid', y: 190, h: 300, factor: 0.35 }],
    ground: 0xecdcae,
    tiles: { top: 'kh_top', fill: 'kh_fill', block: 'kh_rock', spikes: 'kh_spikes', water: 'kh_wave', plank: 'kh_buoy', lift: 'kh_buoy' },
    waterColor: 0x2f7fb0,
    pit: [0x2f8fb8, 0x1f6a90, 0x12476a],
    finish: 'kh_gate', checkpoint: { base: 'kh_lamp', beacon: true },
    enemy: { frames: ['qt_crab1', 'qt_crab2'], body: [30, 18, 3, 8], rate: 5 }
  }));

  var tone = SA.Sound.tone;
  SA.Sound.register('kh_pearl', function () { [1047, 1319, 1568, 2093].forEach(function (f, i) { tone({ freq: f, dur: 0.2, vol: 0.12, delay: i * 0.06, type: 'sine' }); }); });
  // موسيقى الخبر والظهران: حديثة ومشرقة
  SA.Music.song('khobar', {
    bpm: 104, root: 196, scale: [0, 2, 4, 5, 7, 9, 11],
    bars: 8, chords: [0, 5, 3, 4, 0, 5, 3, 4],
    drone: { vol: 0.1, type: 'triangle' },
    lead: { vol: 0.14, type: 'square', decay: 0.28, octave: 1, seed: 5252, echo: 0.2, density: [0.9, 0.4, 0.6, 0.4, 0.8, 0.4, 0.6, 0.5] },
    drum: { vol: 0.2, pattern: 'D.T.D.TT' }
  });
})();
