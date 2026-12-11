/*
  هوية «المدينة المنورة» (عالم المدينة المنورة) — مرحلتان. احترامًا للمكان: لا مساجد ولا رموز دينية في الرسوم،
  والتركيز على الطبيعة والزراعة (مزارع النخيل والآبار) والجيولوجيا (الحرّات البازلتية).
    md_ajwa    بساتين العجوة: نخيل كثيف، تمر العجوة الداكن، سلال خوص، آبار وقنوات ري بأبواب خشبية، ممرات زراعية بين جدران طين.
               لغز: مفتاح بوابة الري يرفع منسوب الحوض فيطفو لوح يوصلك للمدرج العالي؛ وسلة خوص تُدفع إلى مفتاح يفتح بستانًا مخفيًا.
               العنصر: تمر العجوة — «نطّة»: كل هبوط يرتد بك عاليًا لتصل رؤوس النخل. الوسام: «قاطف العجوة».
    md_harra   الحرّة البركانية: صخور بازلتية سوداء وأعمدة سداسية، مخاريط بركانية خامدة بعيدة، رمال فاتحة ونباتات متفرقة.
               بلا حمم ولا نار. لغز: صخور صغيرة تُدفع لتصير درجًا نحو جرف عالٍ، وصخرة ثقيلة تسد اختصارًا.
               العنصر: حجر بازلتي سداسي — «ثِقل البازلت»: تدفع الصخور الثقيلة ولا تدفعك الرياح، وتسقط أسرع. الوسام: «رحّالة الحرّات».
  عنصر الشفاء: رطب طازج.
*/
window.SA = window.SA || {};

(function () {
  'use strict';
  var K = SA.ThemeKit, px = K.px, lowRes = K.lowRes, TAU = K.TAU;

  function palm(c, x, base, top, dates) {
    for (var y = top; y < base; y++) px(c, (y % 3 === 0) ? '#5a4428' : '#6e5434', x, y, 2, 1);
    px(c, '#2a5a2a', x - 9, top - 1, 20, 2); px(c, '#3a7a32', x - 7, top - 3, 16, 2); px(c, '#2a5a2a', x - 11, top + 1, 6, 2); px(c, '#2a5a2a', x + 7, top + 1, 6, 2);
    px(c, '#3a7a32', x - 4, top - 5, 10, 2);
    if (dates) { px(c, '#2a140c', x - 2, top + 1, 3, 4); px(c, '#3a1c10', x + 2, top + 1, 3, 3); }
  }

  function art(scene) {
    /* ---------- بساتين العجوة ---------- */
    K.sky(scene, 'md_sky', [[0, '#6aaee0'], [0.55, '#b8d8ec'], [0.85, '#f0ead8'], [1, '#ece2c8']]);
    lowRes(scene, 'md_far', 240, 80, 4, function (c, w, h) { // جبال بعيدة داكنة خلف المزارع
      for (var x = 0; x < w; x++) { var top = 30 + 10 * Math.sin(x / w * TAU * 1.3) + 6 * Math.sin(x / w * TAU * 4.1); for (var y = Math.round(top); y < h; y++) px(c, y - top < 2 ? '#8a7a6e' : '#6a5c54', x, y); }
    });
    lowRes(scene, 'md_mid', 320, 100, 3, function (c, w, h) { // بستان نخيل كثيف وجدار طين وبئر
      px(c, '#5f8a3e', 0, 76, w, h - 76);
      px(c, '#b89a6a', 0, 70, w, 8); px(c, '#d0b484', 0, 70, w, 1); for (var k = 0; k < w; k += 7) px(c, '#9a7e54', k, 72, 1, 5);
      [8, 30, 52, 70, 96, 118, 140, 168, 190, 214, 236, 260, 282, 304].forEach(function (x, i) { palm(c, x, 72, 22 + (i * 7) % 18, i % 2 === 0); });
      px(c, '#a88a5a', 150, 60, 18, 12); px(c, '#c8aa78', 150, 60, 18, 2); px(c, '#5a3e22', 152, 46, 2, 14); px(c, '#5a3e22', 164, 46, 2, 14); px(c, '#5a3e22', 150, 46, 18, 2); // بئر
    });
    lowRes(scene, 'md_top', 16, 16, 2, function (c) { // تربة زراعية بعشب
      px(c, '#7a5a38', 0, 0, 16, 16); px(c, '#5a8a3a', 0, 0, 16, 4); px(c, '#7aaa4a', 0, 0, 16, 1); px(c, '#4a7a30', 3, 4, 2, 1); px(c, '#4a7a30', 11, 4, 3, 1);
      var r = K.rng(301); for (var i = 0; i < 10; i++) px(c, '#664a2e', Math.floor(r() * 16), 6 + Math.floor(r() * 10));
    });
    lowRes(scene, 'md_fill', 16, 16, 2, function (c) { px(c, '#7a5a38', 0, 0, 16, 16); var r = K.rng(302); for (var i = 0; i < 14; i++) px(c, r() < 0.5 ? '#664a2e' : '#8a6a44', Math.floor(r() * 16), Math.floor(r() * 16)); });
    lowRes(scene, 'md_mud', 16, 16, 2, function (c) { // جدار طين المزارع
      px(c, '#b89a6a', 0, 0, 16, 16); px(c, '#d0b484', 0, 0, 16, 2); px(c, '#9a7e54', 0, 8, 16, 1); px(c, '#a88a5a', 4, 3, 3, 1); px(c, '#a88a5a', 10, 11, 4, 1); px(c, '#c8aa78', 2, 12, 2, 1);
    });
    lowRes(scene, 'md_frond', 16, 6, 2, function (c) { // جريد نخل مربوط (منصة يُقفز إليها من تحت)
      px(c, '#6a4a2a', 0, 2, 16, 2); for (var x = 0; x < 16; x += 2) { px(c, '#4a8a3a', x, 0, 1, 2); px(c, '#3a6a2a', x + 1, 4, 1, 2); }
    });
    lowRes(scene, 'md_crumble', 16, 16, 2, function (c) { px(c, '#8a6a44', 0, 0, 16, 16); px(c, '#5a8a3a', 0, 0, 16, 3); [[3, 4], [4, 5], [4, 6], [11, 3], [12, 4], [12, 5], [7, 9], [8, 10]].forEach(function (q) { px(c, '#2a1a0a', q[0], q[1]); }); });
    lowRes(scene, 'md_spikes', 16, 16, 2, function (c) { K.thorns(c, '#d8e8a8', '#ffffff', '#4a3a22', '#7aaa4a'); }); // شوك جريد يابس
    lowRes(scene, 'md_plank', 32, 8, 2, function (c) { px(c, '#4a2e18', 0, 0, 32, 8); px(c, '#8a5a32', 1, 1, 30, 4); px(c, '#a87a44', 2, 1, 10, 1); });
    lowRes(scene, 'md_channel', 16, 6, 2, function (c) { for (var x = 0; x < 16; x++) { var y = 2 + Math.round(Math.sin(x / 16 * TAU) * 1.2); px(c, '#9ad6e0', x, y, 1, 2); px(c, '#ffffff', x, y, 1, 1); } });
    lowRes(scene, 'md_basket', 16, 16, 2, function (c) { // سلة خوص (تُدفع)
      px(c, '#1c140c', 0, 3, 16, 13); px(c, '#c8a050', 1, 4, 14, 11);
      for (var y = 5; y < 15; y += 2) for (var x = 1 + (y % 4 === 1 ? 0 : 1); x < 15; x += 2) px(c, '#a07a30', x, y);
      px(c, '#2a140c', 3, 1, 4, 4); px(c, '#3a1c10', 8, 1, 4, 4); px(c, '#2a140c', 5, 0, 3, 2); px(c, '#e0b860', 1, 4, 14, 1);
    });
    lowRes(scene, 'md_sluice', 16, 16, 2, function (c) { // باب ري خشبي (بوابة)
      px(c, '#2a1a0a', 0, 0, 16, 16); px(c, '#7a5232', 2, 0, 12, 16); px(c, '#5a3a20', 2, 5, 12, 1); px(c, '#5a3a20', 2, 10, 12, 1); px(c, '#9a9aa0', 7, 1, 2, 3);
    });
    lowRes(scene, 'md_well', 30, 30, 3, function (c) { // بئر بحبل ودلو
      px(c, '#a88a5a', 3, 16, 24, 14); px(c, '#c8aa78', 3, 16, 24, 3); px(c, '#3a5a7a', 6, 17, 18, 2);
      px(c, '#5a3e22', 4, 2, 3, 15); px(c, '#5a3e22', 23, 2, 3, 15); px(c, '#5a3e22', 3, 1, 24, 3); px(c, '#3a2a1a', 14, 4, 1, 8); px(c, '#6a6a70', 12, 11, 5, 4);
    });
    lowRes(scene, 'md_palm', 28, 48, 3, function (c) { palm(c, 13, 48, 10, true); });
    lowRes(scene, 'md_hut', 60, 64, 3, function (c) { // عريش المزرعة (بوابة النهاية)
      px(c, '#b89a6a', 4, 22, 52, 42); px(c, '#d0b484', 4, 22, 52, 3);
      px(c, '#6a4a2a', 0, 14, 60, 4); for (var x = 0; x < 60; x += 3) px(c, '#4a8a3a', x, 10 + (x % 2), 2, 5);
      px(c, '#5a3a20', 23, 38, 14, 26); px(c, '#7a5232', 24, 39, 12, 25); px(c, '#c8a050', 8, 44, 10, 10); px(c, '#2a140c', 10, 42, 6, 3);
    });
    lowRes(scene, 'md_ajwa', 12, 14, 2, function (c) { // عنقود عجوة داكن
      px(c, '#c8a050', 5, 0, 2, 4);
      [[3, 5], [7, 5], [5, 8], [2, 9], [8, 9], [5, 12]].forEach(function (q) { px(c, '#0c0604', q[0] - 1, q[1] - 2, 4, 4); px(c, '#2a140c', q[0], q[1] - 2, 2, 3); px(c, '#5a3424', q[0], q[1] - 2, 1, 1); });
    });
    lowRes(scene, 'md_spring_dust', 5, 4, 2, function (c) { px(c, '#c8a050', 0, 1, 5, 2); px(c, '#e8c870', 1, 0, 3, 1); });
    lowRes(scene, 'md_ring', 26, 30, 2, function (c) { for (var y = 0; y < 30; y++) for (var x = 0; x < 26; x++) { var d = Math.sqrt(Math.pow((x - 12.5) / 12.5, 2) + Math.pow((y - 14.5) / 14.5, 2)); if (d <= 1 && d > 0.86 && (x + y) % 3) px(c, '#e0b860', x, y); } });
    lowRes(scene, 'md_rutab', 12, 12, 2, function (c) { // رطب طازج (الشفاء)
      [[4, 5], [8, 5], [6, 9]].forEach(function (q) { px(c, '#5a3010', q[0] - 2, q[1] - 3, 4, 5); px(c, '#d0902a', q[0] - 2, q[1] - 3, 3, 3); px(c, '#8a4a1a', q[0] - 1, q[1], 2, 2); });
      px(c, '#c8a050', 5, 0, 2, 2);
    });

    /* ---------- الحرّة البركانية ---------- */
    K.sky(scene, 'md_harra_sky', [[0, '#4a9ad8'], [0.6, '#a8d0ea'], [0.86, '#f2ecd8'], [1, '#f2e6c8']]);
    lowRes(scene, 'md_harra_far', 240, 80, 4, function (c, w, h) { // مخاريط بركانية خامدة
      px(c, '#d8c8a0', 0, 62, w, h - 62);
      [[40, 26, 30], [120, 18, 40], [196, 30, 26]].forEach(function (k) {
        for (var x = -k[2]; x <= k[2]; x++) { var top = k[1] + Math.abs(x) * (62 - k[1]) / k[2]; if (Math.abs(x) < 4) top = k[1] + 2; for (var y = Math.round(top); y < 62; y++) px(c, y - top < 2 ? '#5a4a44' : '#3a302c', k[0] + x, y); }
      });
    });
    lowRes(scene, 'md_harra_mid', 320, 100, 3, function (c, w, h) { // حقل بازلت أسود ورمال فاتحة ونباتات متفرقة
      px(c, '#d8c8a0', 0, 70, w, h - 70);
      var r = K.rng(311);
      for (var i = 0; i < 26; i++) { var x = r() * w, hw = 6 + r() * 14, hh = 4 + r() * 10; for (var y = 0; y < hh; y++) px(c, y < 1 ? '#4a4448' : '#26222a', x - hw * (1 - y / hh * 0.3), 74 - y, hw * 2 * (1 - y / hh * 0.3), 1); }
      for (var j = 0; j < 14; j++) { var bx = r() * w; px(c, '#6a8a3a', bx, 72, 3, 2); px(c, '#8aaa4a', bx + 1, 71, 1, 1); }
    });
    lowRes(scene, 'md_basalt_top', 16, 16, 2, function (c) { // بازلت أسود متشقق
      px(c, '#2a262c', 0, 0, 16, 16); px(c, '#4a4650', 0, 0, 16, 2); px(c, '#5a5662', 3, 0, 4, 1);
      [[5, 3, 1, 6], [5, 9, 6, 1], [11, 9, 1, 7], [2, 12, 4, 1]].forEach(function (q) { px(c, '#121014', q[0], q[1], q[2], q[3]); });
      px(c, '#3a3640', 8, 5, 2, 2);
    });
    lowRes(scene, 'md_basalt_fill', 16, 16, 2, function (c) { px(c, '#221e24', 0, 0, 16, 16); px(c, '#121014', 0, 7, 16, 1); px(c, '#121014', 7, 0, 1, 7); px(c, '#121014', 3, 8, 1, 8); px(c, '#121014', 12, 8, 1, 8); px(c, '#2e2a32', 9, 3, 3, 2); });
    lowRes(scene, 'md_column', 16, 16, 2, function (c) { // أعمدة بازلتية سداسية (كتل)
      px(c, '#1a171c', 0, 0, 16, 16);
      [0, 5, 10].forEach(function (x) { px(c, '#3a3640', x + 1, 0, 4, 16); px(c, '#4e4a56', x + 1, 0, 4, 2); px(c, '#2e2a32', x + 4, 2, 1, 14); });
    });
    lowRes(scene, 'md_scoria', 16, 16, 2, function (c) { // خبث بركاني هش
      px(c, '#4a3a3a', 0, 0, 16, 16); px(c, '#6a5250', 0, 0, 16, 2);
      var r = K.rng(321); for (var i = 0; i < 14; i++) px(c, '#1a1214', Math.floor(r() * 16), 2 + Math.floor(r() * 14));
      [[3, 3], [4, 4], [4, 5], [11, 2], [12, 3], [12, 4], [7, 9], [8, 10]].forEach(function (q) { px(c, '#0a0608', q[0], q[1]); });
    });
    lowRes(scene, 'md_shard', 16, 16, 2, function (c) { K.thorns(c, '#c8c0d8', '#ffffff', '#1a171c', '#8a7a9a'); }); // شظايا بازلت حادة
    lowRes(scene, 'md_rock', 16, 16, 2, function (c) { px(c, '#0c0a0e', 1, 2, 14, 14); px(c, '#4a4650', 2, 3, 12, 12); px(c, '#6a6672', 3, 3, 6, 3); px(c, '#2e2a32', 9, 10, 4, 4); px(c, '#f2c040', 7, 8, 2, 1); });
    lowRes(scene, 'md_boulder', 16, 16, 2, function (c) { px(c, '#000000', 0, 0, 16, 16); px(c, '#26222a', 1, 1, 14, 14); px(c, '#3e3a44', 2, 1, 7, 4); px(c, '#16131a', 9, 9, 5, 5); px(c, '#f2c040', 3, 7, 10, 1); px(c, '#f2c040', 7, 4, 1, 8); });
    lowRes(scene, 'md_bush', 20, 14, 3, function (c) { px(c, '#4a6a2a', 2, 6, 16, 8); px(c, '#6a8a3a', 4, 4, 12, 4); px(c, '#8aaa4a', 6, 3, 4, 2); px(c, '#5a3e22', 9, 12, 2, 2); });
    lowRes(scene, 'md_cairn', 16, 20, 3, function (c) { px(c, '#26222a', 3, 13, 10, 7); px(c, '#3a3640', 5, 8, 7, 5); px(c, '#4a4650', 6, 4, 5, 4); px(c, '#f2c040', 7, 1, 3, 3); });
    lowRes(scene, 'md_basalt', 12, 14, 2, function (c) { // حجر بازلت سداسي لامع (عنصر الجمع)
      px(c, '#0c0a0e', 3, 0, 6, 14); px(c, '#0c0a0e', 1, 2, 10, 10);
      px(c, '#3a3640', 4, 1, 4, 12); px(c, '#3a3640', 2, 3, 8, 8); px(c, '#6a6672', 4, 1, 2, 11); px(c, '#9a96a8', 4, 2, 1, 4); px(c, '#f2c040', 7, 6, 1, 3);
    });
    lowRes(scene, 'md_chip', 4, 4, 2, function (c) { px(c, '#3a3640', 0, 0, 4, 4); px(c, '#6a6672', 0, 0, 2, 2); });
    lowRes(scene, 'md_hring', 26, 30, 2, function (c) { for (var y = 0; y < 30; y++) for (var x = 0; x < 26; x++) { var d = Math.sqrt(Math.pow((x - 12.5) / 12.5, 2) + Math.pow((y - 14.5) / 14.5, 2)); if (d <= 1 && d > 0.86 && (x + y) % 3) px(c, '#b0a8c8', x, y); } });
    lowRes(scene, 'md_harra_gate', 60, 64, 3, function (c) { // ممر بين عمودين بازلتيين (بوابة النهاية)
      [[2, 18], [40, 18]].forEach(function (p) { for (var x = p[0]; x < p[0] + p[1]; x += 5) { px(c, '#1a171c', x, 8, 5, 56); px(c, '#3a3640', x + 1, 8, 3, 56); px(c, '#4e4a56', x + 1, 8, 3, 2); } });
      px(c, '#26222a', 2, 2, 56, 8); px(c, '#4a4650', 2, 2, 56, 2); px(c, '#f2c040', 28, 4, 4, 4);
    });
  }

  var ajwa = {
    id: 'md_ajwa', name: 'بساتين العجوة', art: art,
    sky: 'md_sky',
    layers: [{ key: 'md_far', y: 170, h: 320, factor: 0.14 }, { key: 'md_mid', y: 196, h: 300, factor: 0.35 }],
    ground: 0x5f8a3e,
    tiles: { top: 'md_top', fill: 'md_fill', block: 'md_mud', beam: 'md_frond', crumble: 'md_crumble', spikes: 'md_spikes', plank: 'md_plank', lift: 'md_plank', water: 'md_channel', floater: 'md_plank', rock: 'md_basket', gate: 'md_sluice' },
    waterColor: 0x4aa8c0, waterDeep: 0x2a7a9a,
    pit: [0x4aa8c0, 0x2a7a9a, 0x1a4f6a],
    finish: 'md_hut', checkpoint: { base: 'md_well', beacon: true },
    enemy: null,
    heal: { key: 'md_rutab', gain: 'رطب طازج! قلب إضافي', full: 'رطب حلو!' },
    relic: {
      key: 'md_ajwa', shieldKey: 'md_ring', glow: 0xe0b860, effect: 'bounce', duration: 9, auraKey: 'md_spring_dust',
      name: 'تمر العجوة', bonus: 300, badge: 'قاطف العجوة',
      effectText: 'نطّة: كل هبوط يرتد بك عاليًا لتصل رؤوس النخل (9 ثوانٍ)',
      badgeText: 'جمعت عناقيد العجوة الثلاثة! وسام «قاطف العجوة»',
      sound: 'md_ajwa'
    },
    sounds: { splash: 'md_splash', bounce: 'md_bounce', plate: 'md_plate' },
    solveText: 'انفتح الطريق!', resetText: 'رجعت السلال لمكانها',
    music: 'madinah'
  };
  SA.Themes.register(ajwa);
  SA.Themes.register(Object.assign({}, ajwa, {
    id: 'md_harra', name: 'الحرّة البركانية',
    sky: 'md_harra_sky',
    layers: [{ key: 'md_harra_far', y: 150, h: 320, factor: 0.12 }, { key: 'md_harra_mid', y: 196, h: 300, factor: 0.34 }],
    ground: 0xd8c8a0,
    tiles: { top: 'md_basalt_top', fill: 'md_basalt_fill', block: 'md_column', beam: 'md_frond', crumble: 'md_scoria', spikes: 'md_shard', plank: 'md_plank', lift: 'md_plank', rock: 'md_rock', boulder: 'md_boulder', gate: 'md_column' },
    pit: [0x2a262c, 0x1a171c, 0x0c0a0e],
    finish: 'md_harra_gate', checkpoint: { base: 'md_cairn', beacon: true },
    relic: {
      key: 'md_basalt', shieldKey: 'md_hring', glow: 0xb0a8c8, effect: 'heavy', duration: 10, auraKey: 'md_chip',
      name: 'حجر البازلت', bonus: 300, badge: 'رحّالة الحرّات',
      effectText: 'ثِقل البازلت: تدفع الصخور الثقيلة (ذات الخط الذهبي) ولا تدفعك الرياح (10 ثوانٍ)',
      badgeText: 'جمعت أحجار البازلت الثلاثة! وسام «رحّالة الحرّات»',
      sound: 'md_basalt'
    },
    sounds: { crumble: 'md_crumble', plate: 'md_plate', wind: 'md_wind' },
    solveText: 'انفتح الممر!', resetText: 'رجعت الصخور لمكانها',
    music: 'harra'
  }));

  var tone = SA.Sound.tone;
  SA.Sound.register('md_splash', function () { tone({ freq: 900, to: 200, dur: 0.25, vol: 0.11, type: 'sine' }); });
  SA.Sound.register('md_bounce', function () { tone({ freq: 300, to: 700, dur: 0.15, vol: 0.12, type: 'triangle' }); });
  SA.Sound.register('md_plate', function () { tone({ freq: 300, to: 220, dur: 0.1, vol: 0.12, type: 'square' }); tone({ freq: 660, dur: 0.08, vol: 0.06, type: 'triangle', delay: 0.08 }); });
  SA.Sound.register('md_crumble', function () { [220, 160, 120].forEach(function (f, i) { tone({ freq: f, to: f * 0.7, dur: 0.08, vol: 0.1, type: 'square', delay: i * 0.06 }); }); });
  SA.Sound.register('md_wind', function () { tone({ freq: 600, to: 380, dur: 0.9, vol: 0.05, type: 'sine' }); });
  SA.Sound.register('md_ajwa', function () { [440, 554, 659, 880].forEach(function (f, i) { tone({ freq: f, dur: 0.16, vol: 0.12, delay: i * 0.07, type: 'triangle' }); }); });
  SA.Sound.register('md_basalt', function () { [196, 147, 98].forEach(function (f, i) { tone({ freq: f, dur: 0.25, vol: 0.15, delay: i * 0.09, type: 'triangle' }); }); });
  // المدينة: طبيعية هادئة (بدون أنغام شعائرية)
  SA.Music.song('madinah', {
    bpm: 78, root: 174.61, scale: [0, 2, 4, 5, 7, 9],
    bars: 8, chords: [0, 3, 4, 0, 5, 3, 4, 0],
    drone: { vol: 0.11, type: 'sine' },
    lead: { vol: 0.13, type: 'sine', decay: 0.7, octave: 1, seed: 2101, echo: 0.4, density: [0.7, 0.2, 0.4, 0.2, 0.6, 0.2, 0.4, 0.2] },
    drum: { vol: 0.1, pattern: 'D...T...' }
  });
  // الحرّة: واسعة وغامضة وهادئة
  SA.Music.song('harra', {
    bpm: 72, root: 146.83, scale: [0, 2, 3, 7, 8],
    bars: 8, chords: [0, 2, 0, 3, 4, 2, 3, 0],
    drone: { vol: 0.14, type: 'triangle' },
    lead: { vol: 0.12, type: 'triangle', decay: 0.8, octave: 1, seed: 2202, echo: 0.45, density: [0.6, 0.1, 0.3, 0.1, 0.5, 0.1, 0.3, 0.1] },
    drum: { vol: 0.1, pattern: 'D.....T.' }
  });
})();
