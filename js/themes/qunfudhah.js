/*
  هوية «ساحل القنفذة» (المرحلة الختامية لعالم مكة المكرمة):
    سواحل البحر الأحمر، أشجار المانجروف القزمية بجذورها، جزر صغيرة، طيور بحرية، مياه ضحلة وشواطئ، وغروب قرب النهاية.
    المد والجزر هنا ماء يُسبح فيه (وحدة water مع tide): في الجزر تنكشف ممرات رملية ويُمشى عليها، وفي المد تغمرها
    فتسبح، وألواح وجذوع طافية ترتفع مع المد وتوصل لأماكن عالية. البلشون يطير إذا اقتربت ثم يعود.
  العنصر: ريشة البلشون — «خطوة البلشون»: تمشي فوق سطح الماء. الوسام: «حارس المانجروف».
  عنصر الشفاء: ثمر النبق (السدر).
*/
window.SA = window.SA || {};

(function () {
  'use strict';
  var K = SA.ThemeKit, px = K.px, lowRes = K.lowRes, TAU = K.TAU;

  function mangrove(c, x, base, s, r) { // شجرة مانجروف قزمية بجذور دعامية
    for (var i = -3; i <= 3; i++) { var rx = x + i * 2 * s; for (var y = 0; y < 6 * s; y++) px(c, '#5a4a32', rx + Math.round((y / (6 * s)) * i * -1.2 * s), base - y, 1, 1); }
    px(c, '#5a4a32', x, base - 10 * s, 2, 5 * s);
    px(c, '#2f6a3a', x - 8 * s, base - 16 * s, 17 * s, 7 * s); px(c, '#3f8a45', x - 6 * s, base - 18 * s, 13 * s, 4 * s); px(c, '#4fa050', x - 3 * s, base - 15 * s, 4 * s, 2 * s);
  }

  function art(scene) {
    K.sky(scene, 'qn_sky', [[0, '#3a9ae0'], [0.55, '#9ad2f0'], [0.85, '#f2f0dc'], [1, '#f2ecd0']]);
    K.sky(scene, 'qn_sunset', [[0, '#4a3a8a'], [0.35, '#c05a7a'], [0.6, '#f08a4a'], [0.8, '#f8c060'], [1, '#f8d890']]);
    lowRes(scene, 'qn_far', 240, 80, 4, function (c, w, h) { // بحر وجزر صغيرة بعيدة
      px(c, '#2a9ac0', 0, h - 18, w, 18); px(c, '#6ad0e8', 0, h - 18, w, 1);
      [[30, 14], [96, 22], [170, 10], [210, 18]].forEach(function (i) { for (var x = -i[1]; x < i[1]; x++) { var hh = Math.round(4 * Math.sqrt(1 - Math.pow(x / i[1], 2))); px(c, '#d8c88a', i[0] + x, h - 18 - hh, 1, hh); if (hh > 2 && x % 4 === 0) px(c, '#3f8a45', i[0] + x, h - 18 - hh - 2, 3, 2); } });
    });
    lowRes(scene, 'qn_mid', 320, 100, 3, function (c, w, h) { // خط المانجروف وأكواخ الصيادين
      var r = K.rng(131);
      px(c, '#3ab0c8', 0, 86, w, 14); px(c, '#9ae0ec', 0, 86, w, 1);
      for (var x = 8; x < w; x += 22 + Math.floor(r() * 14)) mangrove(c, x, 88, 1 + (r() < 0.3 ? 1 : 0) * 0, r);
      px(c, '#8a6a3a', 250, 60, 30, 22); px(c, '#c8a060', 248, 56, 34, 5); for (var p = 252; p < 280; p += 7) px(c, '#5a4020', p, 82, 2, 8);
    });
    lowRes(scene, 'qn_top', 16, 16, 2, function (c) { // رمل الساحل
      px(c, '#d8c088', 0, 0, 16, 16); px(c, '#efdcaa', 0, 0, 16, 3); px(c, '#fff0c8', 3, 0, 4, 1);
      var r = K.rng(133); for (var i = 0; i < 12; i++) px(c, r() < 0.5 ? '#c0a870' : '#b89a62', Math.floor(r() * 16), 3 + Math.floor(r() * 13));
      px(c, '#f2f2f2', 11, 1, 2, 1); // صدفة صغيرة
    });
    lowRes(scene, 'qn_fill', 16, 16, 2, function (c) { px(c, '#b89a62', 0, 0, 16, 16); var r = K.rng(134); for (var i = 0; i < 14; i++) px(c, r() < 0.5 ? '#a88a54' : '#c8aa72', Math.floor(r() * 16), Math.floor(r() * 16)); });
    lowRes(scene, 'qn_mud', 16, 16, 2, function (c) { // طين المانجروف (ممرات تنكشف بالجزر)
      px(c, '#7a6a4a', 0, 0, 16, 16); px(c, '#9a8a62', 0, 0, 16, 2); px(c, '#5a4a32', 3, 5, 4, 1); px(c, '#5a4a32', 10, 9, 4, 1); px(c, '#3f8a45', 1, 0, 2, 1); px(c, '#3f8a45', 12, 0, 2, 1);
    });
    lowRes(scene, 'qn_rock', 16, 16, 2, function (c) { // صخر مرجاني متحجر (جزر صغيرة)
      px(c, '#a89a82', 0, 0, 16, 16); px(c, '#c8bca2', 0, 0, 16, 3);
      [[3, 5], [10, 4], [6, 10], [12, 11], [2, 12]].forEach(function (q) { px(c, '#7a6e5a', q[0], q[1], 2, 2); });
    });
    lowRes(scene, 'qn_roots', 16, 6, 2, function (c) { // جذور مانجروف يُقفز إليها من تحت
      px(c, '#5a4a32', 0, 0, 16, 2); px(c, '#7a6446', 0, 0, 16, 1);
      for (var x = 1; x < 16; x += 4) { px(c, '#5a4a32', x, 2, 1, 4); px(c, '#5a4a32', x + 1, 3, 1, 3); }
      px(c, '#3f8a45', 2, 0, 3, 1); px(c, '#3f8a45', 10, 0, 3, 1);
    });
    lowRes(scene, 'qn_log', 32, 8, 2, function (c) { px(c, '#5a4020', 0, 1, 32, 6); px(c, '#8a6a3a', 1, 2, 30, 2); px(c, '#3a2810', 0, 6, 32, 1); px(c, '#c8a060', 1, 2, 3, 3); px(c, '#8a6a3a', 2, 3, 1, 1); });
    lowRes(scene, 'qn_barnacle', 16, 16, 2, function (c) { // صخرة برنقيل حادة بحدّ أسود
      px(c, '#1c140c', 0, 11, 16, 5); px(c, '#5a5a5a', 1, 12, 14, 3);
      [1, 5, 9, 13].forEach(function (x) { px(c, '#1c140c', x - 1, 3, 4, 9); px(c, '#e8e8e0', x, 4, 2, 7); px(c, '#ffffff', x, 3, 2, 1); px(c, '#3a3a3a', x, 6, 2, 1); px(c, '#e0303a', x, 2, 2, 1); });
    });
    lowRes(scene, 'qn_wave', 16, 6, 2, function (c) { for (var x = 0; x < 16; x++) { var y = 2 + Math.round(Math.sin(x / 16 * TAU) * 1.3); px(c, '#9ae8f0', x, y, 1, 3); px(c, '#ffffff', x, y, 1, 1); } });
    lowRes(scene, 'qn_jelly', 14, 16, 2, function (c) { // قنديل بحر شفاف (معروف في جزيرة المانجروف)
      for (var y = 0; y < 8; y++) for (var x = 0; x < 14; x++) { var d = Math.hypot((x - 6.5) / 6.5, (y - 7) / 7); if (d < 1) px(c, d > 0.8 ? '#a0c8f0' : 'rgba(210,235,255,0.8)', x, y); }
      for (var t = 2; t < 13; t += 3) for (var y2 = 8; y2 < 16; y2++) px(c, '#c0dcf8', t + ((y2 >> 1) % 2), y2);
      px(c, '#7aa0e0', 5, 4, 4, 2);
    });
    lowRes(scene, 'qn_bubble', 5, 5, 2, function (c) { px(c, 'rgba(230,250,255,0.9)', 1, 0, 3, 1); px(c, 'rgba(230,250,255,0.9)', 0, 1, 1, 3); px(c, 'rgba(230,250,255,0.9)', 4, 1, 1, 3); px(c, 'rgba(230,250,255,0.9)', 1, 4, 3, 1); });
    function heron(c, f, fly) { // البلشون (طائر مائي)
      if (fly) {
        px(c, '#e8eef2', 6, 7, 12, 4); px(c, '#c8d2da', 2, 2 + f, 10, 3); px(c, '#c8d2da', 12, 2 - f, 10, 3); px(c, '#e8eef2', 17, 6, 5, 3); px(c, '#e0a020', 22, 7, 3, 1); px(c, '#1c140c', 19, 7, 1, 1); px(c, '#3a3a3a', 3, 9, 4, 1); return;
      }
      px(c, '#3a3a3a', 9, 16, 1, 6); px(c, '#3a3a3a', 12, 16, 1, 6); // سيقان
      px(c, '#e8eef2', 6, 9, 10, 7); px(c, '#c8d2da', 7, 10, 8, 4);
      px(c, '#e8eef2', 13, 3 + f, 2, 7); px(c, '#e8eef2', 13, 1 + f, 5, 3); px(c, '#e0a020', 18, 2 + f, 4, 1); px(c, '#1c140c', 15, 2 + f, 1, 1);
    }
    lowRes(scene, 'qn_heron1', 26, 22, 2, function (c) { heron(c, 0); });
    lowRes(scene, 'qn_heron2', 26, 22, 2, function (c) { heron(c, 1); });
    lowRes(scene, 'qn_heron_fly', 26, 22, 2, function (c) { heron(c, 0, true); });
    lowRes(scene, 'qn_feather', 12, 14, 2, function (c) { // ريشة البلشون
      for (var y = 0; y < 13; y++) { var hw = Math.round(3 * Math.sin(y / 13 * Math.PI)); px(c, '#e8eef2', 6 - hw + Math.round(y * 0.15), y, hw * 2 + 1, 1); }
      for (var y2 = 1; y2 < 14; y2++) px(c, '#9aa8b4', 6 + Math.round(y2 * 0.15), y2, 1, 1); px(c, '#ffffff', 5, 3, 1, 3);
    });
    lowRes(scene, 'qn_ripple', 8, 3, 2, function (c) { px(c, 'rgba(200,245,255,0.9)', 1, 0, 6, 1); px(c, 'rgba(200,245,255,0.9)', 0, 1, 1, 1); px(c, 'rgba(200,245,255,0.9)', 7, 1, 1, 1); px(c, 'rgba(255,255,255,0.8)', 2, 2, 4, 1); });
    lowRes(scene, 'qn_fring', 26, 30, 2, function (c) { for (var y = 0; y < 30; y++) for (var x = 0; x < 26; x++) { var d = Math.sqrt(Math.pow((x - 12.5) / 12.5, 2) + Math.pow((y - 14.5) / 14.5, 2)); if (d <= 1 && d > 0.86 && (x + y) % 3) px(c, '#c8f0ff', x, y); } });
    lowRes(scene, 'qn_nabq', 12, 12, 2, function (c) { // ثمر النبق (الشفاء)
      [[4, 5], [8, 6], [6, 8]].forEach(function (q) { px(c, '#8a4a1a', q[0] - 2, q[1] - 2, 4, 4); px(c, '#d89030', q[0] - 2, q[1] - 2, 3, 3); px(c, '#f8d070', q[0] - 1, q[1] - 2); });
      px(c, '#3f8a45', 5, 0, 3, 3);
    });
    lowRes(scene, 'qn_mangrove', 34, 40, 3, function (c) { mangrove(c, 16, 40, 1.4, K.rng(5)); });
    lowRes(scene, 'qn_boat', 40, 20, 3, function (c) { px(c, '#2a6a9a', 4, 10, 32, 6); px(c, '#ffffff', 4, 10, 32, 2); px(c, '#1a4a6a', 8, 16, 24, 2); px(c, '#6a4a2a', 18, 0, 2, 10); px(c, '#f2e6d0', 20, 1, 10, 8); });
    lowRes(scene, 'qn_hut', 60, 64, 3, function (c) { // عريش صياد على أعمدة (بوابة النهاية)
      for (var p = 6; p < 56; p += 12) px(c, '#5a4020', p, 30, 3, 34);
      px(c, '#8a6a3a', 2, 28, 56, 4); px(c, '#c8a060', 0, 10, 60, 6); px(c, '#a8803a', 4, 16, 52, 3);
      for (var x = 0; x < 60; x += 3) px(c, '#e0c080', x, 8 + (x % 2), 2, 3);
      px(c, '#6a4a2a', 22, 34, 16, 30); px(c, '#3a2810', 29, 34, 2, 30); px(c, '#2a6a9a', 10, 40, 6, 6);
    });
  }

  // طيور بحرية تعبر السماء (حياة في المشهد فقط)
  function birdsAmbient(scene) {
    for (var i = 0; i < 4; i++) {
      var b = scene.add.image(-40 - i * 260, 60 + i * 26, 'qn_heron_fly').setScrollFactor(0.3, 0).setDepth(-5).setScale(0.6).setAlpha(0.85);
      scene.tweens.add({ targets: b, x: SA.WIDTH * 3 + 200, duration: 26000 + i * 4000, repeat: -1, delay: i * 3000 });
    }
  }

  SA.Themes.register({
    id: 'qunfudhah', name: 'ساحل القنفذة', art: art, ambient: birdsAmbient,
    sky: 'qn_sky', sunsetKey: 'qn_sunset',
    layers: [{ key: 'qn_far', y: 140, h: 320, factor: 0.1 }, { key: 'qn_mid', y: 196, h: 300, factor: 0.3 }],
    ground: 0xd8c088,
    tiles: { top: 'qn_top', fill: 'qn_fill', block: 'qn_rock', beam: 'qn_roots', crumble: 'qn_mud', spikes: 'qn_barnacle', plank: 'qn_log', lift: 'qn_log', water: 'qn_wave', jelly: 'qn_jelly', bubble: 'qn_bubble', floater: 'qn_log' },
    waterColor: 0x3ab0c8, waterDeep: 0x1a6a8a,
    pit: [0x3ab0c8, 0x1a7aa0, 0x0a4a70],
    finish: 'qn_hut', checkpoint: { base: 'qn_mangrove', beacon: true },
    enemy: null,
    creatures: { heron: { frames: ['qn_heron1', 'qn_heron2'], fly: 'qn_heron_fly', flee: true, body: [24, 36, 14, 6], speed: 0 } },
    heal: { key: 'qn_nabq', gain: 'ثمر النبق! قلب إضافي', full: 'ثمر نبق حلو!' },
    relic: {
      key: 'qn_feather', shieldKey: 'qn_fring', glow: 0xc8f0ff, effect: 'waterwalk', duration: 10, auraKey: 'qn_ripple',
      name: 'ريشة البلشون', bonus: 300, badge: 'حارس المانجروف',
      effectText: 'خطوة البلشون: تمشي فوق سطح الماء لعشر ثوانٍ',
      badgeText: 'جمعت ريشات البلشون الثلاث! وسام «حارس المانجروف»',
      sound: 'qn_feather'
    },
    sounds: { splash: 'qn_splash', bird: 'qn_bird', crumble: 'qn_mud' },
    breathText: 'اطلع للسطح خذ نفَس!',
    music: 'qunfudhah'
  });

  var tone = SA.Sound.tone;
  SA.Sound.register('qn_splash', function () { tone({ freq: 1000, to: 200, dur: 0.28, vol: 0.12, type: 'sine' }); });
  SA.Sound.register('qn_bird', function () { [1800, 2200, 1700].forEach(function (f, i) { tone({ freq: f, to: f * 0.8, dur: 0.06, vol: 0.06, delay: i * 0.07, type: 'sine' }); }); });
  SA.Sound.register('qn_mud', function () { tone({ freq: 200, to: 90, dur: 0.2, vol: 0.1, type: 'sine' }); });
  SA.Sound.register('qn_feather', function () { [698, 880, 1047, 1397].forEach(function (f, i) { tone({ freq: f, dur: 0.22, vol: 0.11, delay: i * 0.09, type: 'sine' }); }); });
  // القنفذة: ساحلية هادئة، تتجه نحو الغروب
  SA.Music.song('qunfudhah', {
    bpm: 88, root: 174.61, scale: [0, 2, 3, 5, 7, 9, 10],
    bars: 8, chords: [0, 3, 4, 0, 5, 3, 4, 0],
    drone: { vol: 0.12, type: 'sine' },
    lead: { vol: 0.14, type: 'triangle', decay: 0.6, octave: 1, seed: 2007, echo: 0.4, density: [0.8, 0.2, 0.5, 0.2, 0.7, 0.2, 0.5, 0.3] },
    drum: { vol: 0.12, pattern: 'D..TD...' }
  });
})();
