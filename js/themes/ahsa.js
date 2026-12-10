/*
  هوية «الأحساء» (العالم الشرقي) — ثلاث مراحل بهويات فرعية:
    ahsa        عيون الأحساء: نخيل كثيف وجداول فيروزية وعيون ماء بحواف حجرية تقذف اللاعب
    ahsa_souq   سوق القيصرية: أقواس بيضاء وأبواب خشبية ومظلات قماش ملوّنة يُقفز عليها
    ahsa_qarah  جبل القارة: صخور رملية وردية متآكلة، كهوف باردة، تيارات هواء من الكهوف، حواف هشّة
  العنصر الخاص: تمر الخلاص — قفزة هوائية إضافية مؤقتًا. جمع الثلاث = وسام «ضيف الأحساء».
  عنصر الشفاء: الخبز الأحمر الحساوي.
  (مختلفة عن واحة النخيل في نجد: كثافة خضراء ومياه جارية بدل الرمل والطين.)
*/
window.SA = window.SA || {};

(function () {
  'use strict';
  var K = SA.ThemeKit, px = K.px, lowRes = K.lowRes, TAU = K.TAU;

  function palm(c, x, base, top, rng) {
    px(c, '#6b5a3a', x, top, 2, base - top);
    for (var y = top + 2; y < base; y += 3) px(c, '#5a4a2e', x, y, 2, 1);
    px(c, '#2f6a2a', x - 7, top - 1, 16, 2); px(c, '#3f8a35', x - 5, top - 3, 12, 2); px(c, '#2f6a2a', x - 9, top + 1, 5, 2); px(c, '#2f6a2a', x + 6, top + 1, 5, 2);
    px(c, '#c97a2a', x - 1, top + 1, 4, 2);
  }

  function art(scene) {
    K.sky(scene, 'ah_sky', [[0, '#57a9dc'], [0.55, '#a6d7ee'], [0.85, '#eaf0d6'], [1, '#e0e6c0']]);
    lowRes(scene, 'ah_far', 240, 70, 4, function (c, w, h) { // غابة نخيل كثيفة
      var r = K.rng(5);
      px(c, '#3f7a35', 0, 44, w, h - 44);
      for (var i = 0; i < 70; i++) { var x = Math.floor(r() * w), top = 18 + Math.floor(r() * 16); px(c, '#5a5a3a', x, top, 1, 46 - top); px(c, '#2f6a2a', x - 4, top, 9, 1); px(c, '#3f7a30', x - 3, top - 1, 7, 1); }
    });
    lowRes(scene, 'ah_mid', 320, 100, 3, function (c, w, h) { // نخيل قريب وجدول ماء
      var r = K.rng(7);
      px(c, '#5f9a4a', 0, 78, w, h - 78);
      for (var x = 0; x < w; x++) { var y = 86 + Math.round(2 * Math.sin(TAU * x / 80)); px(c, '#4fb8c8', x, y, 1, 4); px(c, '#a8e6ee', x, y, 1, 1); }
      [12, 50, 92, 140, 175, 220, 262, 300].forEach(function (x) { palm(c, x, 80, 30 + Math.floor(r() * 18), r); });
    });
    lowRes(scene, 'ah_souq_bg', 320, 100, 3, function (c, w, h) { // واجهات السوق بأقواس
      px(c, '#e6d6b4', 0, 30, w, h - 30); px(c, '#f2e8d0', 0, 28, w, 3);
      for (var x = 6; x < w; x += 26) {
        for (var y = 0; y < 22; y++) { var hw = Math.round(9 * Math.sqrt(Math.max(0, 1 - Math.pow((22 - y) / 22, 2) * 0.6))); if (y < 8) hw = Math.round(9 * Math.sqrt(Math.max(0, 1 - Math.pow((8 - y) / 8, 2)))); px(c, '#7a5232', x + 9 - hw, 44 + y, hw * 2, 1); }
        px(c, '#6b4428', x + 2, 66, 14, 34); px(c, '#c9a35a', x + 3, 70, 12, 1);
        px(c, ['#c0392b', '#2a7a5a', '#d9a82a', '#2a5a9a'][(x / 26 | 0) % 4], x - 2, 38, 22, 4);
      }
    });
    lowRes(scene, 'ah_qarah_far', 240, 70, 4, function (c, w, h) { // جبل القارة: كتل متآكلة
      for (var x = 0; x < w; x++) {
        var top = 18 + 6 * Math.sin(TAU * x / w * 3) + 4 * Math.sin(TAU * x / w * 11);
        for (var y = Math.round(top); y < h; y++) px(c, (y + (x >> 2)) % 7 === 0 ? '#c88a6a' : '#d9a07c', x, y);
      }
      [30, 90, 150, 200].forEach(function (x) { px(c, '#7a4a3a', x, 40, 6, 10); px(c, '#5a3428', x + 1, 42, 4, 8); });
    });
    lowRes(scene, 'ah_qarah_mid', 320, 100, 3, function (c, w, h) { // أعمدة وأقواس صخرية
      px(c, '#d9a07c', 0, 80, w, h - 80);
      [[20, 30, 14], [80, 44, 18], [150, 26, 12], [210, 40, 20], [280, 34, 14]].forEach(function (p) {
        var x = p[0], top = p[1], pw = p[2];
        for (var y = top; y < 80; y++) { var waist = (y - top) / (80 - top); var inset = Math.round(3 * Math.sin(waist * Math.PI)); px(c, y % 5 === 0 ? '#b8765a' : '#cf9272', x + inset, y, pw - inset * 2, 1); }
        px(c, '#e6b898', x, top, pw, 2);
      });
    });
    // البلاطات
    lowRes(scene, 'ah_top', 16, 16, 2, function (c) { px(c, '#6b4a2c', 0, 0, 16, 16); px(c, '#3f8a35', 0, 0, 16, 4); px(c, '#5fae4a', 0, 0, 16, 1); px(c, '#2f6a2a', 2, 4, 3, 1); px(c, '#2f6a2a', 9, 4, 4, 1); var r = K.rng(9); for (var i = 0; i < 12; i++) px(c, '#5a3e24', Math.floor(r() * 16), 5 + Math.floor(r() * 11), 1, 1); });
    lowRes(scene, 'ah_fill', 16, 16, 2, function (c) { px(c, '#6b4a2c', 0, 0, 16, 16); var r = K.rng(4); for (var i = 0; i < 16; i++) px(c, r() < 0.5 ? '#5a3e24' : '#7a5838', Math.floor(r() * 16), Math.floor(r() * 16), 1, 1); });
    lowRes(scene, 'ah_rim', 16, 16, 2, function (c) { px(c, '#a8a08a', 0, 0, 16, 16); px(c, '#c9c2ac', 0, 0, 16, 2); px(c, '#8a836f', 0, 8, 16, 1); px(c, '#8a836f', 7, 2, 1, 6); px(c, '#8a836f', 3, 9, 1, 7); px(c, '#8a836f', 12, 9, 1, 7); });
    lowRes(scene, 'ah_spring', 24, 14, 2, function (c) { // عين ماء بحافة حجرية
      px(c, '#8a836f', 0, 8, 24, 6); px(c, '#c9c2ac', 1, 8, 22, 1); px(c, '#2f9ab0', 3, 9, 18, 3);
      px(c, '#6ad0e0', 9, 2, 6, 7); px(c, '#bff2f8', 10, 0, 4, 4); px(c, '#ffffff', 11, 0, 2, 2); px(c, '#6ad0e0', 6, 5, 3, 3); px(c, '#6ad0e0', 15, 5, 3, 3);
    });
    lowRes(scene, 'ah_souq_top', 16, 16, 2, function (c) { px(c, '#e6d6b4', 0, 0, 16, 16); px(c, '#f2e8d0', 0, 0, 16, 2); px(c, '#c9b68e', 0, 8, 16, 1); px(c, '#c9b68e', 8, 2, 1, 6); px(c, '#c9b68e', 3, 9, 1, 7); px(c, '#c9b68e', 12, 9, 1, 7); });
    lowRes(scene, 'ah_souq_block', 16, 16, 2, function (c) { px(c, '#f2e8d0', 0, 0, 16, 16); px(c, '#7a5232', 3, 4, 10, 12); px(c, '#7a5232', 4, 3, 8, 1); px(c, '#9a6a3e', 4, 5, 8, 11); px(c, '#d9c8a4', 0, 15, 16, 1); });
    lowRes(scene, 'ah_awning', 16, 6, 2, function (c) { // مظلة قماش مقلّمة
      for (var x = 0; x < 16; x++) px(c, (x >> 2) % 2 ? '#c0392b' : '#f2e8d0', x, 0, 1, 4);
      for (var x2 = 0; x2 < 16; x2 += 4) px(c, (x2 >> 2) % 2 ? '#c0392b' : '#f2e8d0', x2 + 1, 4, 2, 2);
      px(c, '#5a3a20', 0, 0, 16, 1);
    });
    lowRes(scene, 'ah_rock_top', 16, 16, 2, function (c) { // صخر القارة الوردي المتآكل
      px(c, '#cf9272', 0, 0, 16, 16); px(c, '#e6b898', 0, 0, 16, 2);
      [[3, 5, 3], [10, 9, 2], [6, 12, 2]].forEach(function (h0) { px(c, '#8a5040', h0[0], h0[1], h0[2], h0[2]); px(c, '#b8765a', h0[0], h0[1], h0[2], 1); });
      px(c, '#b8765a', 0, 15, 16, 1);
    });
    lowRes(scene, 'ah_rock_fill', 16, 16, 2, function (c) { px(c, '#b8765a', 0, 0, 16, 16); px(c, '#a8664c', 0, 5, 16, 1); px(c, '#a8664c', 0, 11, 16, 1); px(c, '#8a5040', 6, 7, 2, 2); });
    lowRes(scene, 'ah_rock_crumble', 16, 16, 2, function (c) {
      px(c, '#d9a07c', 0, 0, 16, 16); px(c, '#e6b898', 0, 0, 16, 2);
      [[3, 2], [4, 3], [4, 4], [5, 5], [11, 1], [12, 2], [12, 3], [7, 8], [8, 9], [8, 10]].forEach(function (q) { px(c, '#4a2418', q[0], q[1]); });
      px(c, '#8a5040', 0, 15, 16, 1);
    });
    lowRes(scene, 'ah_streak', 8, 1, 2, function (c) { px(c, 'rgba(210,240,255,0.9)', 0, 0, 8, 1); }); // تيار هواء بارد
    lowRes(scene, 'ah_spikes', 16, 16, 2, function (c) { // سعف يابس حاد
      [[1, 5], [4, 3], [7, 1], [10, 3], [13, 5]].forEach(function (t) {
        for (var y = t[1]; y < 12; y++) { var hw = y - t[1] < 2 ? 0 : 1; px(c, '#1c140c', t[0] - hw - 1, y, hw * 2 + 3, 1); px(c, y === t[1] ? '#ffffff' : '#f2e6a0', t[0] - hw, y, hw * 2 + 1, 1); }
        px(c, '#c0392b', t[0], t[1], 1, 1);
      });
      px(c, '#1c140c', 0, 11, 16, 5); px(c, '#4a3a1e', 1, 12, 14, 3);
    });
    lowRes(scene, 'ah_plank', 32, 8, 2, function (c) { px(c, '#5a3a20', 0, 0, 32, 8); px(c, '#9a6a3e', 1, 1, 30, 4); px(c, '#b8844e', 2, 1, 12, 1); for (var x = 8; x < 32; x += 8) px(c, '#5a3a20', x, 1, 1, 6); });
    // مظلة بسطة تقذف للأعلى (سوق القيصرية)
    lowRes(scene, 'ah_bounce', 24, 16, 2, function (c) {
      px(c, '#5a3a20', 2, 6, 2, 10); px(c, '#5a3a20', 20, 6, 2, 10);
      for (var x = 0; x < 24; x++) px(c, (x >> 2) % 2 ? '#c0392b' : '#f2e8d0', x, 2 + (x < 3 || x > 20 ? 1 : 0), 1, 4);
      px(c, '#5a3a20', 0, 1, 24, 1); px(c, '#8a5a32', 5, 12, 14, 4); px(c, '#c97a2a', 6, 11, 3, 2); px(c, '#7a3a1e', 11, 11, 3, 2); px(c, '#c97a2a', 15, 11, 3, 2);
    });
    // زينة
    lowRes(scene, 'ah_palm', 26, 40, 3, function (c) { palm(c, 12, 40, 8); });
    lowRes(scene, 'ah_pot', 14, 16, 3, function (c) { px(c, '#a5552e', 3, 4, 8, 11); px(c, '#a5552e', 2, 6, 10, 7); px(c, '#c46a3a', 4, 5, 3, 8); px(c, '#7a3a1e', 4, 15, 6, 1); px(c, '#7a3a1e', 4, 1, 6, 2); });
    lowRes(scene, 'ah_stall', 30, 24, 3, function (c) { // بسطة تمور وسلال
      px(c, '#7a5232', 2, 12, 26, 12); px(c, '#9a6a3e', 3, 12, 24, 2);
      for (var i = 0; i < 4; i++) { px(c, '#8a5a32', 4 + i * 6, 8, 5, 5); px(c, i % 2 ? '#7a3a1e' : '#c97a2a', 5 + i * 6, 7, 3, 2); }
      for (var x = 0; x < 30; x++) px(c, (x >> 2) % 2 ? '#2a7a5a' : '#f2e8d0', x, 0, 1, 4);
    });
    lowRes(scene, 'ah_cave', 30, 26, 3, function (c) { // فوهة كهف
      for (var y = 0; y < 26; y++) for (var x = 0; x < 30; x++) { var d = Math.pow((x - 15) / 13, 2) + Math.pow((y - 26) / 22, 2); if (d <= 1) px(c, d > 0.75 ? '#8a5040' : (d > 0.55 ? '#4a2418' : '#1e0e08'), x, y); }
    });
    // بوابات النهاية: بوابة القيصرية، وبيت أحسائي، ومدخل كهف كبير
    lowRes(scene, 'ah_gate', 60, 64, 3, function (c) {
      px(c, '#f2e8d0', 2, 8, 56, 56); px(c, '#e6d6b4', 2, 8, 56, 3);
      for (var k = 4; k < 56; k += 6) { px(c, '#f2e8d0', k, 2, 3, 6); px(c, '#f2e8d0', k + 1, 0, 1, 2); }
      for (var y = 0; y < 36; y++) { var hw = y < 12 ? Math.round(12 * Math.sqrt(Math.max(0, 1 - Math.pow((12 - y) / 12, 2)))) : 12; px(c, '#7a5232', 30 - hw, 28 + y, hw * 2, 1); }
      px(c, '#9a6a3e', 21, 40, 18, 24); px(c, '#3a2412', 29, 40, 2, 24); for (var yy = 44; yy < 62; yy += 6) px(c, '#c9a35a', 22, yy, 16, 1);
      px(c, '#2a7a5a', 18, 20, 24, 4);
    });
    lowRes(scene, 'ah_cavegate', 60, 64, 3, function (c) {
      for (var y = 0; y < 64; y++) for (var x = 0; x < 60; x++) { var o = Math.pow((x - 30) / 30, 2) + Math.pow((y - 64) / 60, 2), i = Math.pow((x - 30) / 18, 2) + Math.pow((y - 64) / 44, 2); if (o <= 1) px(c, i <= 1 ? (i > 0.7 ? '#4a2418' : '#1e0e08') : ((y + (x >> 3)) % 6 === 0 ? '#b8765a' : '#cf9272'), x, y); }
      px(c, '#ffe08a', 28, 40, 4, 4); px(c, '#fff3c4', 29, 41, 2, 2); // فانوس في الكهف
    });
    // تمر الخلاص + هالة
    lowRes(scene, 'ah_khalas', 12, 12, 2, function (c) {
      px(c, '#3a1e0c', 3, 1, 6, 10); px(c, '#3a1e0c', 2, 3, 8, 6); px(c, '#c98a2a', 3, 2, 6, 8); px(c, '#e6b04a', 4, 2, 2, 4); px(c, '#a86a1e', 6, 6, 2, 3); px(c, '#fff0b0', 4, 3, 1, 1);
      px(c, '#3f7a35', 5, 0, 2, 2);
    });
    lowRes(scene, 'ah_aura', 26, 30, 2, function (c) { for (var y = 0; y < 30; y++) for (var x = 0; x < 26; x++) { var d = Math.sqrt(Math.pow((x - 12.5) / 12.5, 2) + Math.pow((y - 14.5) / 14.5, 2)); if (d <= 1 && d > 0.85 && (x + 2 * y) % 3) px(c, '#ffd27a', x, y); } });
    lowRes(scene, 'ah_bread', 14, 10, 2, function (c) { // الخبز الأحمر الحساوي (الشفاء)
      px(c, '#5a2410', 1, 2, 12, 7); px(c, '#a8461e', 2, 2, 10, 6); px(c, '#c85a28', 3, 3, 4, 2); px(c, '#e0c080', 4, 5, 1, 1); px(c, '#e0c080', 8, 4, 1, 1); px(c, '#e0c080', 10, 6, 1, 1);
    });
  }

  var base = {
    id: 'ahsa', name: 'عيون الأحساء', art: art,
    sky: 'ah_sky',
    layers: [{ key: 'ah_far', y: 200, h: 280, factor: 0.15 }, { key: 'ah_mid', y: 190, h: 300, factor: 0.35 }],
    ground: 0x5f9a4a,
    tiles: { top: 'ah_top', fill: 'ah_fill', block: 'ah_rim', spring: 'ah_spring', spikes: 'ah_spikes', plank: 'ah_plank', lift: 'ah_plank', beam: 'ah_awning', crumble: 'ah_rock_crumble', streak: 'ah_streak' },
    pit: [0x3fb0c0, 0x2a8a9a, 0x1a5f6a], // جداول فيروزية
    finish: 'ah_gate', checkpoint: { base: 'ah_pot', beacon: true },
    heal: { key: 'ah_bread', gain: 'خبز أحمر حساوي! قلب إضافي', full: 'خبز أحمر حساوي لذيذ!' },
    relic: {
      key: 'ah_khalas', shieldKey: 'ah_aura', glow: 0xffd27a, effect: 'triple', duration: 8,
      name: 'تمر الخلاص', bonus: 300, badge: 'ضيف الأحساء',
      effectText: 'قفزة هوائية إضافية لثماني ثوانٍ',
      badgeText: 'جمعت تمرات الخلاص الثلاث! وسام «ضيف الأحساء»',
      sound: 'ah_khalas'
    },
    sounds: { spring: 'ah_spring', crumble: 'ah_crumble', wind: 'ah_wind' },
    music: 'ahsa'
  };
  SA.Themes.register(base);
  SA.Themes.register(Object.assign({}, base, {
    id: 'ahsa_souq', name: 'سوق القيصرية',
    layers: [{ key: 'ah_far', y: 200, h: 280, factor: 0.15 }, { key: 'ah_souq_bg', y: 190, h: 300, factor: 0.35 }],
    ground: 0xe6d6b4,
    tiles: Object.assign({}, base.tiles, { top: 'ah_souq_top', fill: 'ah_rim', block: 'ah_souq_block', spring: 'ah_bounce' }),
    pit: [0x8a6a4a, 0x5a4430, 0x3a2a1e]
  }));
  SA.Themes.register(Object.assign({}, base, {
    id: 'ahsa_qarah', name: 'جبل القارة',
    sky: 'ah_sky',
    layers: [{ key: 'ah_qarah_far', y: 196, h: 280, factor: 0.15 }, { key: 'ah_qarah_mid', y: 190, h: 300, factor: 0.35 }],
    ground: 0xd9a07c,
    tiles: Object.assign({}, base.tiles, { top: 'ah_rock_top', fill: 'ah_rock_fill', block: 'ah_rock_top' }),
    pit: [0x5a3428, 0x3a2018, 0x1e0e08],
    finish: 'ah_cavegate'
  }));

  var tone = SA.Sound.tone;
  SA.Sound.register('ah_spring', function () { tone({ freq: 300, to: 900, dur: 0.25, vol: 0.16, type: 'sine' }); tone({ freq: 600, to: 1400, dur: 0.2, vol: 0.08, type: 'triangle', delay: 0.05 }); });
  SA.Sound.register('ah_crumble', function () { [240, 180, 130].forEach(function (f, i) { tone({ freq: f, to: f * 0.7, dur: 0.08, vol: 0.12, type: 'square', delay: i * 0.06 }); }); });
  SA.Sound.register('ah_wind', function () { tone({ freq: 500, to: 300, dur: 0.8, vol: 0.06, type: 'sine' }); });
  SA.Sound.register('ah_khalas', function () { [523, 784, 1047, 1319].forEach(function (f, i) { tone({ freq: f, dur: 0.16, vol: 0.15, delay: i * 0.06, type: 'triangle' }); }); });
  // موسيقى الأحساء: دافئة بمقام قريب من الراست وإيقاع هادئ
  SA.Music.song('ahsa', {
    bpm: 90, root: 164.81, scale: [0, 2, 4, 5, 7, 9, 10],
    bars: 8, chords: [0, 3, 4, 0, 5, 3, 4, 0],
    drone: { vol: 0.13, type: 'sine' },
    lead: { vol: 0.16, type: 'triangle', decay: 0.45, octave: 1, seed: 7171, echo: 0.3, density: [0.9, 0.2, 0.6, 0.3, 0.8, 0.2, 0.6, 0.3] },
    drum: { vol: 0.22, pattern: 'D.T.DDT.' }
  });
})();
