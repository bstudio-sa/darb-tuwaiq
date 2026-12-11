/*
  هوية «القطيف» (العالم الشرقي) — ثلاث مراحل بهويات فرعية:
    qatif       بساتين النخيل والحمضيات واللوز والتوت، والسواقي
    qatif_port  مرفأ الصيادين: قوارب خشبية تتمايل، أرصفة، أسماك تقفز، سلاطعين
    qatif_old   أزقة القلعة الساحلية: بيوت حجر بحري (فروش) بالجص الأبيض والرواشن الخشبية
  العنصر الخاص: الليمون القطيفي — قفزة أعلى مؤقتًا. جمع الثلاثة = وسام «ابن البساتين».
  عنصر الشفاء: توت القطيف.
*/
window.SA = window.SA || {};

(function () {
  'use strict';
  var K = SA.ThemeKit, px = K.px, lowRes = K.lowRes, TAU = K.TAU;

  function soil(c, w, h, y0, seed) {
    var r = K.rng(seed);
    px(c, '#8a5f3a', 0, y0, w, h - y0);
    for (var i = 0; i < w * (h - y0) / 5; i++) px(c, r() < 0.5 ? '#7a5232' : '#9c6e44', Math.floor(r() * w), y0 + Math.floor(r() * (h - y0)), 1, 1);
  }
  function crown(c, x, y, rad, dark, mid, light) { // تاج شجرة دائري
    for (var yy = -rad; yy <= rad; yy++) for (var xx = -rad - 2; xx <= rad + 2; xx++) {
      var d = (xx * xx) / ((rad + 2) * (rad + 2)) + (yy * yy) / (rad * rad);
      if (d <= 1) px(c, d > 0.7 ? dark : (yy < -rad / 3 && xx < 0 ? light : mid), x + xx, y + yy);
    }
  }
  function fruitTree(c, x, base, fruit, seed) { // جذع + تاج + ثمار
    var r = K.rng(seed);
    px(c, '#5e4028', x - 1, base - 10, 3, 10); px(c, '#4a3220', x - 3, base - 8, 2, 1); px(c, '#4a3220', x + 2, base - 9, 2, 1);
    crown(c, x, base - 16, 7, '#2f5e2a', '#3f7a35', '#5f9a4a');
    for (var i = 0; i < 9; i++) px(c, fruit, x - 7 + Math.floor(r() * 15), base - 22 + Math.floor(r() * 12), 2, 2);
  }

  function art(scene) {
    K.sky(scene, 'qt_sky', [[0, '#5aaee0'], [0.55, '#a9d9ef'], [0.85, '#e8f1d8'], [1, '#e2e6c4']]);
    // بساتين: نخيل بعيد في صفوف
    lowRes(scene, 'qt_far', 240, 70, 4, function (c, w, h) {
      var r = K.rng(3);
      for (var x = 0; x < w; x++) px(c, '#7aa05a', x, 48 + Math.round(1.5 * Math.sin(TAU * x / w * 6)), 1, h);
      for (var i = 0; i < 40; i++) {
        var x0 = Math.floor(r() * w), top = 26 + Math.floor(r() * 10);
        px(c, '#6b5a3a', x0, top, 1, 50 - top);
        px(c, '#4f7a3a', x0 - 4, top, 9, 1); px(c, '#4f7a3a', x0 - 3, top - 1, 7, 1); px(c, '#3f6a30', x0 - 5, top + 1, 3, 1); px(c, '#3f6a30', x0 + 3, top + 1, 3, 1);
      }
    });
    // أشجار ليمون ولوز وتوت وأسوار مزارع طينية
    lowRes(scene, 'qt_mid', 320, 100, 3, function (c, w, h) {
      px(c, '#8fb36a', 0, 72, w, h - 72);
      [[14, '#9fd447', 1], [58, '#7a2a4a', 2], [96, '#9fd447', 3], [150, '#e9e2c0', 4], [196, '#9fd447', 5], [240, '#7a2a4a', 6], [288, '#9fd447', 7]].forEach(function (t) { fruitTree(c, t[0], 74, t[1], t[2]); });
      [[30, 20], [120, 26], [210, 18], [270, 14]].forEach(function (f) { px(c, '#c9a070', f[0], 64, f[1], 9); px(c, '#ddb886', f[0], 64, f[1], 1); });
      for (var x = 0; x < w; x += 3) px(c, '#5f8a42', x, 72, 2, 1);
    });
    // مرفأ: بحر الخليج وسفن بعيدة
    lowRes(scene, 'qt_sea', 240, 70, 4, function (c, w, h) {
      px(c, '#5fb0d0', 0, 40, w, h - 40);
      for (var x = 0; x < w; x += 7) px(c, '#8fd0e6', x, 44 + (x % 3) * 4, 4, 1);
      [[40, 36], [150, 37], [205, 35]].forEach(function (d) { // سفن شراعية بعيدة
        px(c, '#6b4a2c', d[0], d[1], 14, 3); px(c, '#6b4a2c', d[0] + 2, d[1] + 3, 10, 1); px(c, '#4a3220', d[0] + 6, d[1] - 12, 1, 12); px(c, '#f2ead6', d[0] + 7, d[1] - 11, 6, 9);
      });
    });
    lowRes(scene, 'qt_huts', 320, 100, 3, function (c, w, h) { // عشيش الصيادين والشباك
      px(c, '#e3cf9a', 0, 74, w, h - 74);
      [[20, 30], [110, 34], [200, 28], [270, 30]].forEach(function (hut) {
        var x = hut[0], hw = hut[1];
        for (var y = 0; y < 14; y++) px(c, y % 3 ? '#b99a5a' : '#a3854a', x + Math.max(0, 6 - y), 60 + y, hw - Math.max(0, 6 - y) * 2, 1);
        px(c, '#c9ae6a', x + 6, 58, hw - 12, 2); px(c, '#5a4024', x + hw / 2 - 3, 66, 6, 8);
      });
      for (var n = 0; n < 3; n++) { var nx = 70 + n * 80; for (var k = 0; k < 10; k++) { px(c, '#8a7a5a', nx + k, 60, 1, 14); px(c, '#8a7a5a', nx, 60 + k, 10, 1); } } // شباك منشورة
    });
    // أزقة القلعة: بيوت حجر بحري بالجص الأبيض ورواشن خشبية
    lowRes(scene, 'qt_town', 320, 100, 3, function (c, w, h) {
      var x = 0, r = K.rng(12);
      while (x < w) {
        var bw = 28 + Math.floor(r() * 20), top = 30 + Math.floor(r() * 22);
        px(c, '#e9e1cc', x, top, bw, h - top); px(c, '#d4cab0', x, top, bw, 2);
        for (var k = 2; k < bw - 2; k += 4) px(c, '#f6f1e2', x + k, top - 2, 2, 2);         // شرفات
        px(c, '#7a5232', x + 6, top + 10, bw - 12, 6); px(c, '#9a6a3e', x + 7, top + 11, bw - 14, 4); // روشن خشبي
        for (var q = x + 8; q < x + bw - 8; q += 3) px(c, '#5a3a20', q, top + 11, 1, 4);
        px(c, '#6b4428', x + bw / 2 - 3, h - 18, 6, 18);
        x += bw + 2;
      }
    });
    // البلاطات
    lowRes(scene, 'qt_top', 16, 16, 2, function (c) { soil(c, 16, 16, 0, 2); px(c, '#5f9a3a', 0, 0, 16, 3); px(c, '#7fb84a', 0, 0, 16, 1); px(c, '#4a7a2a', 3, 3, 2, 1); px(c, '#4a7a2a', 11, 3, 2, 1); });
    lowRes(scene, 'qt_fill', 16, 16, 2, function (c) { soil(c, 16, 16, 0, 4); });
    lowRes(scene, 'qt_block', 16, 16, 2, function (c) { px(c, '#c9a070', 0, 0, 16, 16); px(c, '#ddb886', 0, 0, 16, 2); px(c, '#a8804f', 0, 15, 16, 1); px(c, '#a8804f', 15, 0, 1, 16); px(c, '#b88f5c', 4, 7, 7, 1); });
    lowRes(scene, 'qt_dock', 16, 16, 2, function (c) { // أرصفة خشبية
      px(c, '#8a5a32', 0, 0, 16, 16); for (var y = 0; y < 16; y += 4) { px(c, '#a8723f', 0, y, 16, 3); px(c, '#5a3a20', 0, y + 3, 16, 1); }
      px(c, '#3a2412', 5, 0, 1, 16); px(c, '#3a2412', 12, 0, 1, 16);
    });
    lowRes(scene, 'qt_sand', 16, 16, 2, function (c) { px(c, '#e6d09a', 0, 0, 16, 16); px(c, '#f2e2b4', 0, 0, 16, 2); px(c, '#d4bb82', 3, 6, 4, 1); px(c, '#d4bb82', 10, 11, 4, 1); });
    lowRes(scene, 'qt_coral', 16, 16, 2, function (c) { // حجر بحري (فروش) بالجص
      px(c, '#e9e1cc', 0, 0, 16, 16); px(c, '#f6f1e2', 0, 0, 16, 2);
      var r = K.rng(5); for (var i = 0; i < 18; i++) px(c, r() < 0.5 ? '#d4c9ac' : '#c9bb98', Math.floor(r() * 16), 2 + Math.floor(r() * 14), 1, 1);
      px(c, '#b9ab88', 0, 15, 16, 1);
    });
    lowRes(scene, 'qt_crumble', 16, 16, 2, function (c) {
      px(c, '#e2d8bf', 0, 0, 16, 16); px(c, '#f6f1e2', 0, 0, 16, 2);
      [[3, 2], [4, 3], [4, 4], [5, 5], [11, 1], [12, 2], [12, 3], [7, 8], [8, 9], [8, 10]].forEach(function (q) { px(c, '#6b5a3a', q[0], q[1]); });
      px(c, '#9a8a68', 0, 15, 16, 1);
    });
    lowRes(scene, 'qt_beam', 16, 6, 2, function (c) { px(c, '#7a5232', 0, 1, 16, 4); px(c, '#9a6a3e', 0, 1, 16, 1); px(c, '#4a3220', 0, 5, 16, 1); [2, 8, 13].forEach(function (x) { px(c, '#5a3a20', x, 2, 1, 3); }); });
    lowRes(scene, 'qt_spikes', 16, 16, 2, function (c) { // أشواك سعف وقنفذ بحر حادة وواضحة
      [[1, 5], [4, 3], [7, 1], [10, 3], [13, 5]].forEach(function (t) {
        for (var y = t[1]; y < 12; y++) { var half = y - t[1] < 2 ? 0 : 1; px(c, '#1c1410', t[0] - half - 1, y, half * 2 + 3, 1); px(c, y === t[1] ? '#ffffff' : '#e8f0f2', t[0] - half, y, half * 2 + 1, 1); }
        px(c, '#c0392b', t[0], t[1], 1, 1);
      });
      px(c, '#1c1410', 0, 11, 16, 5); px(c, '#3a2e3a', 1, 12, 14, 3);
    });
    // قارب صيد خشبي (منصة)
    lowRes(scene, 'qt_boat', 32, 8, 2, function (c) {
      px(c, '#3a2412', 0, 0, 32, 1); px(c, '#a8723f', 1, 1, 30, 3); px(c, '#8a5a32', 3, 4, 26, 2); px(c, '#6b4428', 6, 6, 20, 2);
      px(c, '#e8e2cc', 0, 2, 32, 1); px(c, '#2f7fb0', 8, 4, 16, 1);
    });
    // سمكة تقفز
    lowRes(scene, 'qt_fish', 14, 8, 2, function (c) {
      px(c, '#2a3a4a', 2, 2, 9, 4); px(c, '#8fb6cc', 3, 2, 7, 3); px(c, '#d9e8f0', 4, 4, 5, 1); px(c, '#2a3a4a', 11, 1, 3, 6); px(c, '#8fb6cc', 12, 2, 1, 4); px(c, '#1c1410', 3, 3, 1, 1);
    });
    K.crabs(scene); // سلطعون الساحل (مشترك)
    // زينة
    lowRes(scene, 'qt_lemontree', 30, 34, 3, function (c) { fruitTree(c, 15, 33, '#9fd447', 21); });
    lowRes(scene, 'qt_almond', 30, 34, 3, function (c) { // لوز (الشجرة العريضة)
      px(c, '#5e4028', 14, 18, 3, 16); crown(c, 15, 12, 7, '#2a5a26', '#3a7232', '#5a9442');
      for (var i = 0; i < 6; i++) px(c, '#c9a35a', 7 + i * 3, 10 + (i % 2) * 4, 2, 2);
    });
    lowRes(scene, 'qt_mulberry', 30, 34, 3, function (c) { fruitTree(c, 15, 33, '#5a1a3a', 33); });
    lowRes(scene, 'qt_basket', 16, 12, 3, function (c) { px(c, '#8a5a32', 1, 5, 14, 7); px(c, '#a8723f', 2, 6, 12, 1); px(c, '#a8723f', 2, 9, 12, 1); for (var i = 0; i < 6; i++) px(c, i % 2 ? '#9fd447' : '#5a1a3a', 2 + i * 2, 3, 2, 2); });
    lowRes(scene, 'qt_net', 20, 18, 3, function (c) { px(c, '#5a4024', 1, 0, 1, 18); px(c, '#5a4024', 18, 0, 1, 18); for (var k = 0; k < 16; k += 3) { px(c, '#a89a7a', 2, 2 + k, 16, 1); px(c, '#a89a7a', 2 + k, 2, 1, 15); } });
    lowRes(scene, 'qt_door', 18, 28, 3, function (c) { px(c, '#e9e1cc', 0, 0, 18, 28); px(c, '#6b4428', 3, 6, 12, 22); px(c, '#8a5a32', 4, 7, 10, 21); for (var y = 9; y < 26; y += 5) px(c, '#c9a35a', 5, y, 8, 1); px(c, '#3a2412', 8, 7, 1, 21); px(c, '#f6f1e2', 0, 0, 18, 2); });
    // بوابة النهاية: بوابة قلعة القطيف (حجر بحري بالجص)
    lowRes(scene, 'qt_gate', 60, 64, 3, function (c) {
      px(c, '#e2d8bf', 4, 10, 52, 54); px(c, '#e9e1cc', 6, 12, 48, 52);
      for (var k = 4; k < 56; k += 5) { px(c, '#f6f1e2', k + 1, 6, 3, 4); }
      [[0, 14], [50, 14]].forEach(function (t) { px(c, '#d4cab0', t[0], t[1], 10, 50); px(c, '#f6f1e2', t[0], t[1] - 4, 10, 4); });
      for (var y = 0; y < 30; y++) { var hw = Math.round(10 * Math.sqrt(Math.max(0, 1 - Math.pow((y - 0) / 30 - 1, 2)))); }
      px(c, '#6b4428', 20, 30, 20, 34); px(c, '#8a5a32', 22, 32, 16, 32); px(c, '#3a2412', 29, 32, 2, 32);
      for (var yy = 36; yy < 62; yy += 6) px(c, '#c9a35a', 23, yy, 14, 1);
    });
    // الليمون القطيفي (العنصر الخاص) + هالة القفزة
    lowRes(scene, 'qt_lemon', 12, 12, 2, function (c) {
      // الليمون القطيفي (البلدي) أخضر صغير
      px(c, '#2f5a1c', 2, 3, 8, 7); px(c, '#1c1410', 1, 4, 10, 5); px(c, '#5f9a2e', 2, 4, 8, 5); px(c, '#a6d45a', 3, 4, 3, 2); px(c, '#4a7a24', 2, 8, 8, 1);
      px(c, '#5f9a2e', 1, 6, 1, 1); px(c, '#5f9a2e', 10, 6, 1, 1); px(c, '#2e6a2a', 6, 1, 4, 2); px(c, '#5e4028', 5, 2, 1, 2);
    });
    lowRes(scene, 'qt_aura', 26, 30, 2, function (c) {
      for (var y = 0; y < 30; y++) for (var x = 0; x < 26; x++) { var d = Math.sqrt(Math.pow((x - 12.5) / 12.5, 2) + Math.pow((y - 14.5) / 14.5, 2)); if (d <= 1 && d > 0.86 && (x + y) % 2) px(c, '#c8f07a', x, y); }
    });
    lowRes(scene, 'qt_berry', 10, 12, 2, function (c) { // توت (الشفاء)
      px(c, '#3f7a35', 4, 0, 2, 3); px(c, '#1c1410', 2, 3, 6, 8); px(c, '#5a1a3a', 3, 3, 4, 7); px(c, '#8a2a5a', 3, 4, 2, 2); px(c, '#8a2a5a', 5, 7, 2, 2);
    });
  }

  var base = {
    id: 'qatif', name: 'بساتين القطيف', art: art,
    sky: 'qt_sky',
    layers: [{ key: 'qt_far', y: 200, h: 280, factor: 0.15 }, { key: 'qt_mid', y: 190, h: 300, factor: 0.35 }],
    ground: 0x8fb36a,
    tiles: { top: 'qt_top', fill: 'qt_fill', block: 'qt_block', crumble: 'qt_crumble', beam: 'qt_beam', spikes: 'qt_spikes', plank: 'qt_boat', lift: 'qt_boat', fish: 'qt_fish' },
    pit: [0x3f8fb0, 0x2a6a8a, 0x1a4a60], // سواقي ماء
    finish: 'qt_gate',
    checkpoint: { base: 'qt_basket', beacon: true },
    heal: { key: 'qt_berry', gain: 'توت القطيف! قلب إضافي', full: 'توت القطيف الحلو!' },
    relic: {
      key: 'qt_lemon', shieldKey: 'qt_aura', glow: 0xc8f07a, effect: 'jump', duration: 8,
      name: 'الليمون القطيفي', bonus: 300, badge: 'ابن البساتين',
      effectText: 'نشاط حامض: قفزة أعلى لثماني ثوانٍ',
      badgeText: 'جمعت الليمونات الثلاث! وسام «ابن البساتين»',
      sound: 'qt_lemon'
    },
    sounds: { crumble: 'qt_crumble' },
    music: 'qatif'
  };
  SA.Themes.register(base);
  SA.Themes.register(Object.assign({}, base, {
    id: 'qatif_port', name: 'مرفأ الصيادين',
    layers: [{ key: 'qt_sea', y: 196, h: 280, factor: 0.15 }, { key: 'qt_huts', y: 190, h: 300, factor: 0.35 }],
    ground: 0xe3cf9a,
    tiles: Object.assign({}, base.tiles, { top: 'qt_dock', fill: 'qt_sand', block: 'qt_dock' }),
    pit: [0x2f8fb8, 0x1f6a90, 0x12476a], checkpoint: { base: 'qt_net', beacon: true },
    enemy: { frames: ['qt_crab1', 'qt_crab2'], body: [30, 18, 3, 8], rate: 5 }
  }));
  SA.Themes.register(Object.assign({}, base, {
    id: 'qatif_old', name: 'أزقة القلعة',
    layers: [{ key: 'qt_sea', y: 196, h: 280, factor: 0.15 }, { key: 'qt_town', y: 190, h: 300, factor: 0.35 }],
    ground: 0xd4c9ac,
    tiles: Object.assign({}, base.tiles, { top: 'qt_coral', fill: 'qt_coral', block: 'qt_coral' }),
    pit: [0x2f8fb8, 0x1f6a90, 0x12476a],
    enemy: { frames: ['qt_crab1', 'qt_crab2'], body: [30, 18, 3, 8], rate: 5 }
  }));

  var tone = SA.Sound.tone;
  SA.Sound.register('qt_crumble', function () { [280, 210, 160].forEach(function (f, i) { tone({ freq: f, to: f * 0.7, dur: 0.07, vol: 0.11, type: 'triangle', delay: i * 0.05 }); }); });
  SA.Sound.register('qt_lemon', function () { [659, 880, 1175, 1568].forEach(function (f, i) { tone({ freq: f, dur: 0.12, vol: 0.15, delay: i * 0.05, type: 'square' }); }); });
  // موسيقى القطيف: إيقاع بحري متمايل (يذكّر بأغاني البحر/الفجري) بمقام هادئ
  SA.Music.song('qatif', {
    bpm: 88, root: 146.83, scale: [0, 2, 3, 5, 7, 8, 10],
    bars: 8, chords: [0, 3, 0, 4, 0, 3, 5, 0],
    drone: { vol: 0.13, type: 'sine' },
    lead: { vol: 0.16, type: 'triangle', decay: 0.5, octave: 1, seed: 3131, echo: 0.3, density: [0.9, 0.2, 0.5, 0.4, 0.8, 0.2, 0.6, 0.3] },
    drum: { vol: 0.24, pattern: 'D..DT.T.' }
  });
})();
