/*
  هوية «رمال الدهناء» (عالم الرياض ونجد)
  ------------------------------------------------------------
  الدهناء: حزام من الكثبان الحمراء (العروق) يقطع نجد من الشمال إلى الجنوب، فيه شجيرات الأرطى
  والغضا، وبيوت الشَّعر للبادية، والإبل، والضب، والعقارب السوداء. بعد الأمطار يظهر فيها الفقع (الكمأة).
  اللعب: كثبان صاعدة ونازلة، رمال متحركة في المنخفضات، هبّات رياح رملية تدفع اللاعب،
  ألواح صخر رملي، والضب يختبئ في جحره.
  العنصر الخاص: الفقع — يجذب العملات القريبة مؤقتًا. جمعه كله = وسام «رحّالة الدهناء».
*/
window.SA = window.SA || {};

(function () {
  'use strict';
  var K = SA.ThemeKit, px = K.px, lowRes = K.lowRes, TAU = K.TAU;
  var SAND = { light: '#f4c48c', top: '#e9a564', a: '#dc8f4f', b: '#cf8045', c: '#c07038', dark: '#9c5428', ripple: '#c97a40' };

  function sand(c, w, h, y0, seed) {
    var r = K.rng(seed);
    px(c, SAND.a, 0, y0, w, h - y0);
    for (var i = 0; i < w * (h - y0) / 5; i++) px(c, r() < 0.5 ? SAND.b : SAND.top, Math.floor(r() * w), y0 + Math.floor(r() * (h - y0)), 1, 1);
  }

  function art(scene) {
    K.sky(scene, 'dh_sky', [[0, '#6fb2df'], [0.5, '#b9dcef'], [0.8, '#f5d8a6'], [1, '#f0b479']]);
    // عروق الدهناء البعيدة: كثبان طويلة متوازية بألوان حمراء
    lowRes(scene, 'dh_far', 240, 70, 4, function (c, w, h) {
      [[30, '#e3a36a', 3], [40, '#d98d55', 5], [50, '#cf7d47', 7]].forEach(function (L) {
        for (var x = 0; x < w; x++) {
          var y = L[0] + 6 * Math.sin(TAU * (x / w) * L[2] + L[2]) + 2 * Math.sin(TAU * x / w * 13);
          px(c, L[1], x, y, 1, h - y);
          px(c, '#f2c08a', x, y, 1, 1);
        }
      });
    });
    // كثبان أقرب وأرطى وقافلة إبل
    lowRes(scene, 'dh_mid', 320, 100, 3, function (c, w, h) {
      for (var x = 0; x < w; x++) {
        var y = 62 + 10 * Math.sin(TAU * x / w * 2) + 3 * Math.sin(TAU * x / w * 7);
        for (var yy = Math.round(y); yy < h; yy++) px(c, (x + yy) % 9 === 0 ? '#d4884c' : '#df9a5c', x, yy);
        px(c, '#f2bf88', x, Math.round(y), 1, 1);
      }
      function surf(x) { return 62 + 10 * Math.sin(TAU * x / w * 2) + 3 * Math.sin(TAU * x / w * 7); }
      [40, 118, 205, 286].forEach(function (x) { // أرطى
        var y = 62 + 10 * Math.sin(TAU * x / w * 2) + 3 * Math.sin(TAU * x / w * 7) - 1;
        px(c, '#7f8a55', x - 6, y - 5, 12, 5); px(c, '#98a066', x - 4, y - 7, 8, 2); px(c, '#6a7445', x - 7, y - 1, 14, 1);
      });
      function camel(x, y) { // ظل جمل صغير: كل رجل تمتد حتى الرمل تحتها
        px(c, '#8a5a36', x, y, 8, 3); px(c, '#8a5a36', x + 2, y - 2, 3, 2); px(c, '#8a5a36', x + 8, y - 3, 1, 4); px(c, '#8a5a36', x + 8, y - 4, 3, 1);
        [x + 1, x + 6].forEach(function (lx) { var g = Math.round(surf(lx)); px(c, '#8a5a36', lx, y + 3, 1, Math.max(3, g - (y + 3))); });
      }
      // القافلة تمشي على سطح الكثيب نفسه: أقدام كل جمل على الرمل تحت منتصفه
      [150, 164, 178].forEach(function (x) {
        var y = Math.round(Math.min(surf(x + 1), surf(x + 6))) - 6; // أعلى نقطة تحت الأرجل، والرجل الأخرى تطول
        camel(x, y);

      });
    });
    lowRes(scene, 'dh_top', 16, 16, 2, function (c) {
      sand(c, 16, 16, 0, 2);
      px(c, SAND.top, 0, 0, 16, 3); px(c, SAND.light, 0, 0, 16, 1);
      px(c, SAND.ripple, 2, 5, 5, 1); px(c, SAND.ripple, 9, 8, 6, 1); px(c, SAND.ripple, 1, 11, 4, 1);
    });
    lowRes(scene, 'dh_fill', 16, 16, 2, function (c) { sand(c, 16, 16, 0, 4); px(c, SAND.ripple, 3, 4, 5, 1); px(c, SAND.ripple, 8, 11, 6, 1); });
    lowRes(scene, 'dh_block', 16, 16, 2, function (c) { // لوح صخر رملي
      px(c, '#b9744a', 0, 0, 16, 16); px(c, '#cc8a5c', 0, 0, 16, 2); px(c, '#e0a676', 0, 0, 16, 1);
      px(c, '#a5633c', 0, 6, 16, 1); px(c, '#a5633c', 0, 11, 16, 1); px(c, '#8a4e2c', 0, 15, 16, 1); px(c, '#8a4e2c', 15, 0, 1, 16);
    });
    lowRes(scene, 'dh_qs', 16, 16, 2, function (c) { // رمال متحركة: دوامات داكنة
      px(c, '#b8743e', 0, 0, 16, 16); px(c, '#c98448', 0, 0, 16, 2);
      [[3, 4], [4, 4], [5, 5], [5, 6], [4, 7], [3, 7], [2, 6], [10, 9], [11, 9], [12, 10], [12, 11], [11, 12], [10, 12], [9, 11]].forEach(function (q) { px(c, '#8d5226', q[0], q[1]); });
      px(c, '#d99a5c', 7, 1, 3, 1);
    });
    // شجيرة عوسج يابسة بأشواك طويلة حادة: قاعدة داكنة واضحة على الرمل، وأشواك فاتحة بحدود داكنة تقول «خطر»
    lowRes(scene, 'dh_spikes', 16, 16, 2, function (c) {
      var thorns = [[1, 5], [4, 2], [7, 4], [10, 1], [13, 4]];
      thorns.forEach(function (t) {
        var x = t[0], top = t[1];
        for (var y = top; y < 12; y++) {
          var half = y - top < 2 ? 0 : 1;
          px(c, '#2a1a10', x - half - 1, y, half * 2 + 3, 1);              // حد داكن
          px(c, y - top < 1 ? '#ffffff' : '#f1e6cc', x - half, y, half * 2 + 1, 1);
        }
        px(c, '#c0392b', x, top, 1, 1);                                     // رأس الشوكة
      });
      px(c, '#2a1a10', 0, 11, 16, 5); px(c, '#4e3320', 1, 12, 14, 3); px(c, '#6b4a2c', 2, 12, 4, 1); px(c, '#6b4a2c', 9, 13, 5, 1);
    });
    lowRes(scene, 'dh_streak', 8, 1, 2, function (c) { px(c, 'rgba(244,196,140,0.9)', 0, 0, 8, 1); });
    // زينة: أرطى، غضا، بيت شعر
    lowRes(scene, 'dh_arta', 24, 14, 3, function (c) {
      px(c, '#7f8a55', 3, 4, 18, 8); px(c, '#98a066', 5, 2, 14, 3); px(c, '#6a7445', 2, 10, 20, 3); px(c, '#b0b07a', 8, 2, 4, 1);
      px(c, '#6b4e2e', 11, 12, 2, 2);
    });
    lowRes(scene, 'dh_ghada', 30, 30, 3, function (c) {
      px(c, '#6b4e2e', 14, 14, 2, 16); px(c, '#6b4e2e', 10, 18, 4, 1); px(c, '#6b4e2e', 16, 16, 5, 1);
      px(c, '#8e9a74', 5, 6, 20, 10); px(c, '#a6b088', 8, 3, 14, 4); px(c, '#76825e', 4, 14, 22, 3);
    });
    lowRes(scene, 'dh_tent', 50, 22, 3, function (c) { // بيت شعر (أسود من شعر الماعز) بخطوط بيضاء — قاعدته على آخر سطر فيلامس الأرض
      for (var y = 4; y < 22; y++) { var inset = Math.max(0, 8 - (y - 4)); px(c, y % 5 === 0 ? '#e9dcc0' : '#2e2622', 2 + inset, y, 46 - inset * 2, 1); }
      px(c, '#2e2622', 0, 20, 50, 2); px(c, '#a5553a', 18, 12, 14, 10); px(c, '#c8693f', 20, 13, 10, 9);
      px(c, '#6b4e2e', 1, 6, 1, 16); px(c, '#6b4e2e', 48, 6, 1, 16); px(c, '#6b4e2e', 25, 1, 1, 4);
    });
    // نار المخيم (علامة نقطة الحفظ)
    lowRes(scene, 'dh_fire', 18, 16, 3, function (c) {
      px(c, '#6b4e2e', 2, 13, 14, 2); px(c, '#4a3220', 4, 12, 10, 1);
      px(c, '#e8562a', 6, 6, 6, 7); px(c, '#f6a230', 7, 4, 4, 8); px(c, '#ffe27a', 8, 7, 2, 5); px(c, '#e8562a', 5, 9, 1, 3); px(c, '#e8562a', 12, 8, 1, 4);
      px(c, '#7a7a7a', 1, 13, 2, 2); px(c, '#7a7a7a', 15, 13, 2, 2);
    });
    // بوابة النهاية: مخيم بادية (بيت شعر كبير ورمح بعلم)
    lowRes(scene, 'dh_camp', 64, 41, 3, function (c) { // قاعدة المخيم على آخر سطر
      for (var y = 12; y < 40; y++) { var inset = Math.max(0, 12 - (y - 12)); px(c, y % 6 === 0 ? '#e9dcc0' : '#2e2622', 4 + inset, y, 56 - inset * 2, 1); }
      px(c, '#2e2622', 0, 38, 64, 3); px(c, '#a5553a', 24, 22, 16, 18); px(c, '#d9a05a', 27, 25, 10, 15);
      px(c, '#6b4e2e', 32, 0, 1, 14); px(c, '#3d7a3a', 33, 1, 8, 5); px(c, '#f2f2e8', 35, 3, 4, 1);
    });
    // قربة ماء من الجلد (عنصر الشفاء في الصحراء بدل التمرة)
    lowRes(scene, 'dh_qirba', 14, 14, 2, function (c) {
      px(c, '#3a2412', 3, 3, 9, 10); px(c, '#3a2412', 2, 5, 11, 7);
      px(c, '#8a5a34', 3, 4, 9, 8); px(c, '#a8723f', 4, 4, 5, 6); px(c, '#c48d52', 4, 5, 2, 3);   // جلد القربة
      px(c, '#3a2412', 5, 0, 4, 4); px(c, '#6b4428', 6, 1, 2, 2); px(c, '#e8d5a8', 5, 3, 4, 1);   // العنق والرباط
      px(c, '#5ec4f0', 9, 7, 2, 3); px(c, '#bfeaff', 9, 7, 1, 1);                               // قطرة ماء
      px(c, '#6b4428', 2, 12, 11, 1);
    });
    // الضب (خجول، يختبئ في جحره)
    function dhub(c, step) {
      var o = '#4a3a24', B = '#c9b06a', b = '#a8904e', S = '#8a9a5a';
      px(c, o, 6, 5, 14, 5); px(c, B, 7, 6, 12, 3); px(c, b, 7, 8, 12, 1);
      for (var k = 8; k < 18; k += 3) px(c, '#e0c98a', k, 6, 1, 1);               // نقش الظهر
      px(c, o, 1, 5, 6, 4); px(c, B, 2, 6, 4, 2); px(c, '#1d120a', 2, 6, 1, 1);    // الرأس
      px(c, o, 20, 6, 3, 3); px(c, S, 22, 7, 5, 2); px(c, S, 26, 8, 3, 1);         // ذيل شائك
      for (var t = 21; t < 28; t += 2) px(c, '#5e6a3a', t, 6, 1, 1);
      var lg = step ? [[7, 10], [16, 10]] : [[9, 10], [14, 10]];
      lg.forEach(function (l) { px(c, o, l[0], l[1], 2, 2); });
    }
    lowRes(scene, 'dh_dhub1', 30, 12, 2, function (c) { dhub(c, 0); });
    lowRes(scene, 'dh_dhub2', 30, 12, 2, function (c) { dhub(c, 1); });
    lowRes(scene, 'dh_burrow', 30, 12, 2, function (c) { px(c, '#9c5428', 6, 6, 16, 6); px(c, '#3a2412', 9, 7, 10, 5); px(c, '#e9a564', 4, 5, 20, 1); px(c, '#c9b06a', 12, 7, 3, 1); });
    // الفقع (الكمأة)
    lowRes(scene, 'dh_faqa', 12, 11, 2, function (c) {
      px(c, '#5e3e24', 2, 2, 8, 8); px(c, '#5e3e24', 1, 3, 10, 6); px(c, '#c9a27a', 2, 2, 8, 6); px(c, '#e2c4a0', 3, 2, 4, 2);
      px(c, '#a5805a', 4, 6, 2, 1); px(c, '#a5805a', 7, 4, 1, 2); px(c, '#efe0c6', 3, 3, 1, 1);
      px(c, '#7a5a3a', 0, 9, 12, 2);
    });
    lowRes(scene, 'dh_ring', 26, 30, 2, function (c) {
      for (var y = 0; y < 30; y++) for (var x = 0; x < 26; x++) {
        var d = Math.sqrt(Math.pow((x - 12.5) / 12.5, 2) + Math.pow((y - 14.5) / 14.5, 2));
        if (d <= 1 && d > 0.88 && (x + y) % 3 !== 0) px(c, '#ffe08a', x, y);
      }
    });
  }

  SA.Themes.register({
    id: 'dahna', name: 'رمال الدهناء', art: art,
    sky: 'dh_sky',
    layers: [{ key: 'dh_far', y: 200, h: 280, factor: 0.15 }, { key: 'dh_mid', y: 190, h: 300, factor: 0.35 }],
    ground: 0xdf9a5c,
    tiles: { top: 'dh_top', fill: 'dh_fill', block: 'dh_block', quicksand: 'dh_qs', spikes: 'dh_spikes', streak: 'dh_streak' },
    pit: [0xb8743e, 0x8d5226, 0x5a3218],
    finish: 'dh_camp',
    checkpoint: { base: 'dh_fire', beacon: true },
    enemyTint: 0x6a5a6a, // عقرب أسود
    heal: { key: 'dh_qirba', gain: 'قربة ماء! قلب إضافي', full: 'قربة ماء باردة تروي العطش!' },
    creatures: {
      dhub: { frames: ['dh_dhub1', 'dh_dhub2'], graze: 'dh_dhub1', hide: 'dh_burrow', shy: true, body: [40, 14, 10, 10], speed: 30 }
    },
    relic: {
      key: 'dh_faqa', shieldKey: 'dh_ring', glow: 0xffe7a0, effect: 'magnet', duration: 8,
      name: 'الفقع', bonus: 300, badge: 'رحّالة الدهناء',
      effectText: 'العملات القريبة تنجذب إليك لثماني ثوانٍ',
      badgeText: 'جمعت حبات الفقع الثلاث! وسام «رحّالة الدهناء»',
      sound: 'dh_faqa'
    },
    sounds: { wind: 'dh_wind' },
    music: 'dahna'
  });

  var tone = SA.Sound.tone;
  SA.Sound.register('dh_wind', function () { tone({ freq: 320, to: 180, dur: 0.9, vol: 0.08, type: 'sawtooth' }); tone({ freq: 260, to: 140, dur: 0.9, vol: 0.06, type: 'triangle', delay: 0.1 }); });
  SA.Sound.register('dh_faqa', function () { [523, 659, 784, 1047, 1319].forEach(function (f, i) { tone({ freq: f, dur: 0.15, vol: 0.15, delay: i * 0.055, type: 'triangle' }); }); });

  // موسيقى الدهناء: هادئة ومتباعدة مثل ليل الصحراء، نغمة تشبه الربابة
  SA.Music.song('dahna', {
    bpm: 72, root: 146.83,
    scale: [0, 2, 3, 5, 7, 8, 10],
    bars: 8, chords: [0, 0, 5, 3, 0, 4, 3, 0],
    drone: { vol: 0.17, type: 'sine' },
    lead: { vol: 0.13, type: 'sawtooth', decay: 0.8, octave: 1, seed: 909, echo: 0.3, density: [0.9, 0.05, 0.3, 0.1, 0.6, 0.05, 0.35, 0.15] },
    drum: { vol: 0.18, pattern: 'D.....T.' }
  });
})();
