/*
  هوية «دروب مكة» (عالم مكة المكرمة):
    جبال مكة الجرانيتية الداكنة وأوديتها ومسالكها، وبيوت حجازية قديمة على السفوح برواشين خشبية ودرج حجري.
    احترامًا لخصوصية المكان: لا مساجد ولا معالم دينية في الرسوم، ولا أعداء ولا قتال في هذه المرحلة؛
    التحدي من التضاريس فقط (تسلق، حواف حصى، أشواك السَّمُر، فجوات الأودية). الكائن البيئي: ماعز جبلي (لا يُهزم).
  العنصر: عود الريحان المكاوي — «التسلق»: تنزلق ببطء على الجدران الصخرية وتقفز منها. الوسام: «رفيق الدروب».
  عنصر الشفاء: خبز الشريك.
*/
window.SA = window.SA || {};

(function () {
  'use strict';
  var K = SA.ThemeKit, px = K.px, lowRes = K.lowRes;

  function granite(c, w, h, seed, light, dark, spec) {
    var r = K.rng(seed), peaks = [];
    for (var i = 0; i < 9; i++) peaks.push([r() * w, 4 + r() * 26, 18 + r() * 30]);
    for (var x = 0; x < w; x++) {
      var top = h;
      peaks.forEach(function (p) { var d = Math.abs(x - p[0]); top = Math.min(top, p[1] + Math.pow(d / p[2], 1.3) * 20 + (d % 5 === 0 ? 1 : 0)); });
      for (var y = Math.round(top); y < h; y++) px(c, (y - top) < 2 ? light : ((x * 7 + y * 3) % 23 === 0 ? spec : dark), x, y);
    }
  }
  // بيت حجازي قديم بروشان
  function house(c, x, base, w, hgt, r) {
    px(c, '#c9b48e', x, base - hgt, w, hgt); px(c, '#e2d2ae', x, base - hgt, w, 2);
    for (var k = 0; k < w; k += 4) px(c, '#e2d2ae', x + k, base - hgt - 2, 2, 2);
    var rw = Math.max(6, Math.floor(w * 0.45)), rx = x + Math.floor((w - rw) / 2);
    px(c, '#6a4024', rx, base - hgt + 5, rw, 9); px(c, '#8a5a32', rx + 1, base - hgt + 6, rw - 2, 7);
    for (var j = rx + 2; j < rx + rw - 1; j += 2) px(c, '#5a3418', j, base - hgt + 7, 1, 5);
    px(c, '#6a4024', x + 2, base - 8, 4, 8); px(c, '#4a2a14', x + w - 6, base - 12, 3, 4);
  }

  function art(scene) {
    K.sky(scene, 'mk_sky', [[0, '#5aa0d8'], [0.55, '#b4d2e6'], [0.85, '#f2e4cc'], [1, '#f2dcb8']]);
    lowRes(scene, 'mk_far', 240, 80, 4, function (c, w, h) { granite(c, w, h, 81, '#7a6a5e', '#5a4c44', '#8a7a6c'); });
    lowRes(scene, 'mk_mid', 320, 100, 3, function (c, w, h) { // سفوح وبيوت قديمة متدرجة
      granite(c, w, h, 83, '#8a7462', '#6a564a', '#9a8472');
      var r = K.rng(85);
      [[20, 78, 18, 20], [44, 70, 14, 16], [96, 82, 20, 22], [150, 74, 16, 18], [176, 80, 22, 24], [232, 72, 16, 18], [270, 84, 20, 22]].forEach(function (b) { house(c, b[0], b[1], b[2], b[3], r); });
      // درج حجري يصعد السفح
      for (var i = 0; i < 12; i++) px(c, '#b8a07c', 120 + i * 2, 96 - i * 2, 4, 1);
    });
    lowRes(scene, 'mk_top', 16, 16, 2, function (c) { // جرانيت داكن وحصى
      px(c, '#6a5a50', 0, 0, 16, 16); px(c, '#9a8676', 0, 0, 16, 2); px(c, '#b8a490', 2, 0, 3, 1); px(c, '#b8a490', 11, 0, 2, 1);
      var r = K.rng(87); for (var i = 0; i < 14; i++) px(c, r() < 0.5 ? '#5a4a42' : '#8a7868', Math.floor(r() * 16), 3 + Math.floor(r() * 13));
    });
    lowRes(scene, 'mk_fill', 16, 16, 2, function (c) { px(c, '#5a4a42', 0, 0, 16, 16); var r = K.rng(88); for (var i = 0; i < 12; i++) px(c, r() < 0.5 ? '#4a3c36' : '#6a5a50', Math.floor(r() * 16), Math.floor(r() * 16), 2, 1); });
    lowRes(scene, 'mk_stone', 16, 16, 2, function (c) { // حجر منحوت (درج وجدران البيوت)
      px(c, '#b8a07c', 0, 0, 16, 16); px(c, '#d2bc96', 0, 0, 16, 2); px(c, '#9a845e', 0, 8, 16, 1); px(c, '#9a845e', 7, 0, 1, 8); px(c, '#9a845e', 3, 9, 1, 7); px(c, '#9a845e', 12, 9, 1, 7);
    });
    lowRes(scene, 'mk_roshan', 16, 6, 2, function (c) { // شرفة روشان خشبية بارزة
      px(c, '#5a3418', 0, 0, 16, 2); px(c, '#8a5a32', 0, 0, 16, 1); for (var x = 1; x < 16; x += 3) px(c, '#6a4024', x, 2, 1, 4); px(c, '#5a3418', 0, 5, 16, 1);
    });
    lowRes(scene, 'mk_gravel', 16, 16, 2, function (c) { // حافة حصى تنهار
      px(c, '#8a7868', 0, 0, 16, 16); px(c, '#a89280', 0, 0, 16, 2);
      [[2, 3], [3, 4], [3, 5], [4, 6], [10, 2], [11, 3], [11, 4], [7, 8], [7, 9], [8, 10]].forEach(function (q) { px(c, '#2a1e18', q[0], q[1]); });
      [[5, 12], [12, 11], [2, 13]].forEach(function (q) { px(c, '#6a5a50', q[0], q[1], 2, 2); });
    });
    lowRes(scene, 'mk_samur', 16, 16, 2, function (c) { // أغصان السَّمُر الشائكة
      px(c, '#1c140c', 0, 11, 16, 5); px(c, '#4a3a22', 1, 12, 14, 3);
      px(c, '#6a4a2a', 2, 7, 12, 2); px(c, '#6a4a2a', 7, 3, 2, 5);
      [[1, 6], [4, 5], [10, 5], [13, 6], [6, 2], [9, 2], [3, 9], [12, 9]].forEach(function (q) { px(c, '#ffffff', q[0], q[1], 1, 2); });
      px(c, '#e0c040', 5, 4, 1, 1); px(c, '#e0c040', 11, 4, 1, 1);
    });
    lowRes(scene, 'mk_plank', 32, 8, 2, function (c) { px(c, '#4a2a14', 0, 0, 32, 8); px(c, '#7a4a28', 1, 1, 30, 4); px(c, '#9a6a3e', 2, 1, 10, 1); });
    function goat(c, f, graze) {
      px(c, '#3a2e28', 6, 5, 13, 7); px(c, '#5a4a40', 7, 6, 11, 4); px(c, '#e8e0d0', 9, 6, 6, 3); // جسم بني مع بقعة
      if (graze) { px(c, '#3a2e28', 2, 9, 6, 5); px(c, '#1c140c', 3, 10, 1, 1); px(c, '#6a5a50', 1, 7, 2, 3); }
      else { px(c, '#3a2e28', 2, 2, 6, 5); px(c, '#1c140c', 3, 3, 1, 1); px(c, '#8a7a6a', 3, 0, 1, 2); px(c, '#8a7a6a', 6, 0, 1, 2); px(c, '#e8e0d0', 2, 6, 2, 1); }
      px(c, '#3a2e28', 19, 4, 2, 2);
      [[7, 12], [10, 12], [15, 12], [18, 12]].forEach(function (l, i) { px(c, '#2a201c', l[0] + ((i % 2) ? f : -f), l[1], 1, 4); });
    }
    lowRes(scene, 'mk_goat1', 22, 16, 2, function (c) { goat(c, 0); });
    lowRes(scene, 'mk_goat2', 22, 16, 2, function (c) { goat(c, 1); });
    lowRes(scene, 'mk_goat_graze', 22, 16, 2, function (c) { goat(c, 0, true); });
    lowRes(scene, 'mk_basil', 12, 14, 2, function (c) { // عود ريحان مكاوي
      px(c, '#4a6a2a', 5, 4, 2, 10);
      [[2, 2], [7, 1], [1, 6], [8, 5], [3, 9], [8, 9]].forEach(function (q) { px(c, '#2f7a32', q[0], q[1], 4, 3); px(c, '#5fba55', q[0] + 1, q[1], 2, 1); });
      px(c, '#e0f0d0', 6, 0, 1, 1);
    });
    lowRes(scene, 'mk_leaf', 5, 4, 2, function (c) { px(c, '#3f9a42', 0, 1, 5, 2); px(c, '#7fd065', 1, 0, 3, 1); });
    lowRes(scene, 'mk_ring', 26, 30, 2, function (c) { for (var y = 0; y < 30; y++) for (var x = 0; x < 26; x++) { var d = Math.sqrt(Math.pow((x - 12.5) / 12.5, 2) + Math.pow((y - 14.5) / 14.5, 2)); if (d <= 1 && d > 0.86 && (x + y) % 3) px(c, '#8ae07a', x, y); } });
    lowRes(scene, 'mk_shurayk', 14, 10, 2, function (c) { // خبز الشريك بالسمسم (الشفاء)
      px(c, '#7a4a1e', 1, 2, 12, 7); px(c, '#c88a3a', 2, 2, 10, 6); px(c, '#e0a858', 3, 3, 5, 2); px(c, '#7a4a1e', 6, 4, 2, 2);
      [[3, 5], [9, 3], [10, 6], [5, 7], [8, 7]].forEach(function (q) { px(c, '#fff2c8', q[0], q[1]); });
    });
    lowRes(scene, 'mk_lantern', 12, 20, 3, function (c) { // قنديل حجازي (نقطة الحفظ)
      px(c, '#3a2a1a', 5, 0, 2, 4); px(c, '#5a3a20', 2, 4, 8, 2); px(c, '#ffd27a', 3, 6, 6, 9); px(c, '#fff3c4', 4, 7, 3, 5); px(c, '#5a3a20', 2, 15, 8, 2); px(c, '#3a2a1a', 3, 17, 6, 3);
    });
    lowRes(scene, 'mk_houseL', 34, 44, 3, function (c) { house(c, 2, 44, 30, 40, K.rng(1)); });
    lowRes(scene, 'mk_rocks', 24, 12, 3, function (c) { px(c, '#5a4a42', 2, 4, 9, 8); px(c, '#8a7868', 3, 4, 7, 2); px(c, '#6a5a50', 12, 6, 10, 6); px(c, '#9a8676', 13, 6, 8, 1); });
    lowRes(scene, 'mk_gate', 60, 64, 3, function (c) { // مدخل حارة قديمة (بوابة النهاية)
      house(c, 0, 64, 20, 56, K.rng(2)); house(c, 40, 64, 20, 50, K.rng(3));
      px(c, '#c9b48e', 18, 18, 24, 46); px(c, '#e2d2ae', 18, 16, 24, 3);
      for (var y = 0; y < 28; y++) { var hw = y < 9 ? Math.round(8 * Math.sqrt(Math.max(0, 1 - Math.pow((9 - y) / 9, 2)))) : 8; px(c, '#4a2a14', 30 - hw, 36 + y, hw * 2, 1); }
      px(c, '#6a4024', 23, 44, 14, 20); px(c, '#3a2010', 29, 44, 2, 20);
    });
  }

  SA.Themes.register({
    id: 'makkah', name: 'دروب مكة', art: art,
    sky: 'mk_sky',
    layers: [{ key: 'mk_far', y: 170, h: 320, factor: 0.14 }, { key: 'mk_mid', y: 196, h: 300, factor: 0.34 }],
    ground: 0x6a564a,
    tiles: { top: 'mk_top', fill: 'mk_fill', block: 'mk_stone', beam: 'mk_roshan', crumble: 'mk_gravel', spikes: 'mk_samur', plank: 'mk_plank', lift: 'mk_plank' },
    pit: [0x4a3c36, 0x332a26, 0x1e1816],
    finish: 'mk_gate', checkpoint: { base: 'mk_lantern', beacon: true },
    enemy: null,
    creatures: { goat: { frames: ['mk_goat1', 'mk_goat2'], graze: 'mk_goat_graze', body: [30, 22, 7, 10], speed: 38 } },
    heal: { key: 'mk_shurayk', gain: 'خبز الشريك! قلب إضافي', full: 'خبز الشريك الطازج!' },
    relic: {
      key: 'mk_basil', shieldKey: 'mk_ring', glow: 0x8ae07a, effect: 'climb', duration: 10, auraKey: 'mk_leaf',
      name: 'عود الريحان', bonus: 300, badge: 'رفيق الدروب',
      effectText: 'التسلق: اضغط نحو الجدار لتنزلق ببطء، واقفز لتقفز منه (10 ثوانٍ)',
      badgeText: 'جمعت أعواد الريحان الثلاثة! وسام «رفيق الدروب»',
      sound: 'mk_basil'
    },
    sounds: { crumble: 'mk_gravel', ibex: 'mk_goat' },
    music: 'makkah'
  });

  var tone = SA.Sound.tone;
  SA.Sound.register('mk_gravel', function () { [300, 220, 170, 120].forEach(function (f, i) { tone({ freq: f, to: f * 0.6, dur: 0.06, vol: 0.09, type: 'square', delay: i * 0.05 }); }); });
  SA.Sound.register('mk_goat', function () { tone({ freq: 420, to: 380, dur: 0.18, vol: 0.1, type: 'sawtooth' }); tone({ freq: 400, to: 340, dur: 0.2, vol: 0.08, type: 'sawtooth', delay: 0.2 }); });
  SA.Sound.register('mk_basil', function () { [587, 740, 880, 1175].forEach(function (f, i) { tone({ freq: f, dur: 0.18, vol: 0.12, delay: i * 0.07, type: 'sine' }); }); });
  // مكة: هادئة ومحايدة (بدون إيقاع قوي ولا أنغام شعائرية)
  SA.Music.song('makkah', {
    bpm: 70, root: 164.81, scale: [0, 2, 4, 7, 9],
    bars: 8, chords: [0, 3, 4, 0, 2, 3, 4, 0],
    drone: { vol: 0.12, type: 'sine' },
    lead: { vol: 0.12, type: 'sine', decay: 0.8, octave: 1, seed: 1704, echo: 0.4, density: [0.6, 0.1, 0.3, 0.1, 0.5, 0.1, 0.3, 0.1] },
    drum: { vol: 0.08, pattern: 'D.......' }
  });
})();
