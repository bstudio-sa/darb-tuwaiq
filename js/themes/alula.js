/*
  هوية «العُلا» (عالم المدينة المنورة) — مرحلتان:
    al_fil    جبل الفيل: صخرة الحجر الرملي الشهيرة بقوسها الذي يشبه خرطوم الفيل، معلم ضخم في المشهد (لا يُدمَّر ولا يُقفز عليه)،
              جبال رملية ورمال ذهبية وغروب وظلال طويلة. ألغاز: صخور تُدفع إلى مفاتيح أرضية، ومنصات متوازنة، وشقوق ضيقة.
              العنصر: وردة الصحراء (بلّورات رملية طبيعية) — «صِغَر»: تصغر لتعبر الشقوق الضيقة. الوسام: «صديق الفيل».
    al_hegra  أسرار الحِجر: جبال رملية وواجهات نبطية منحوتة (مستوحاة من قصر الفريد) كمعالم تُحترم: لا قتال قربها ولا تدمير
              ولا جمع لأي قطعة أثرية ولا نقوش حقيقية. الألغاز في ممرات خيالية مجاورة: أحجار رموز هندسية مصممة للعبة.
              العنصر: طائرة ورقية — «حوم»: استمر على القفز أثناء النزول لتحملك الريح قليلًا. الوسام: «مستكشف الحِجر».
  عنصر الشفاء: برتقال العُلا. الأعداء: زوابع رملية صغيرة (ظاهرة طبيعية) بعيدًا عن المعالم.
*/
window.SA = window.SA || {};

(function () {
  'use strict';
  var K = SA.ThemeKit, px = K.px, lowRes = K.lowRes, TAU = K.TAU;

  function sandstoneRange(c, w, h, seed, colTop, colA, colB, stripe) {
    var r = K.rng(seed), m = [];
    for (var i = 0; i < 8; i++) m.push([r() * w, 10 + r() * 30, 14 + r() * 26]);
    for (var x = 0; x < w; x++) {
      var top = h;
      m.forEach(function (q) { var d = Math.abs(x - q[0]); if (d < q[2]) top = Math.min(top, q[1] + Math.pow(d / q[2], 4) * 30); });
      for (var y = Math.round(top); y < h; y++) px(c, y - top < 2 ? colTop : ((y + Math.round(Math.sin(x / 7) * 2)) % 7 === 0 ? stripe : (x % 9 < 4 ? colA : colB)), x, y);
    }
  }

  function art(scene) {
    /* ---------- جبل الفيل ---------- */
    K.sky(scene, 'al_sky', [[0, '#3a5aa0'], [0.4, '#c8789a'], [0.7, '#f4a860'], [0.9, '#fad890'], [1, '#f8e0a8']]);
    lowRes(scene, 'al_far', 240, 80, 4, function (c, w, h) { sandstoneRange(c, w, h, 401, '#c87a5a', '#a85a44', '#9a5040', '#b86a4e'); });
    lowRes(scene, 'al_mid', 320, 100, 3, function (c, w, h) { // كثبان ذهبية وصخور متفرقة بظلال طويلة
      for (var x = 0; x < w; x++) { var top = 74 + 6 * Math.sin(x / w * TAU * 2) + 3 * Math.sin(x / w * TAU * 7); for (var y = Math.round(top); y < h; y++) px(c, y - top < 2 ? '#f8d890' : '#e8b868', x, y); }
      [[30, 56, 18], [120, 48, 24], [220, 60, 16], [290, 52, 20]].forEach(function (q) {
        for (var y = q[1]; y < 78; y++) { var hw = q[2] * (0.6 + 0.4 * Math.sin((y - q[1]) / (78 - q[1]) * 1.6)); px(c, '#b86a4e', q[0] - hw, y, hw * 2, 1); px(c, '#d88a64', q[0] - hw, y, 3, 1); }
        px(c, 'rgba(90,40,40,0.35)', q[0], 78, q[2] * 3, 4); // ظل طويل
      });
    });
    lowRes(scene, 'al_elephant', 110, 80, 3, function (c) { // صخرة جبل الفيل: كتلة رملية بقوس يشكّل الخرطوم
      for (var y = 0; y < 80; y++) for (var x = 0; x < 110; x++) {
        var body = Math.pow((x - 62) / 46, 2) + Math.pow((y - 42) / 40, 2) < 1 && y > 6;
        var head = Math.pow((x - 26) / 22, 2) + Math.pow((y - 26) / 22, 2) < 1;
        var trunk = x >= 6 && x <= 16 && y >= 30;
        var arch = Math.pow((x - 30) / 13, 2) + Math.pow((y - 80) / 34, 2) < 1; // الفتحة تحت الخرطوم
        if ((body || head || trunk) && !arch) {
          var band = (y + Math.round(Math.sin(x / 9) * 3)) % 9;
          var col = band < 2 ? '#a85a44' : band < 5 ? '#c4704e' : '#d88a60';
          if (x < 40 && y > 20) col = band < 2 ? '#9a5040' : '#b86a4e';
          px(c, col, x, y);
        }
      }
      for (var y2 = 8; y2 < 70; y2 += 11) px(c, '#e8a070', 70, y2, 18, 1);
      px(c, 'rgba(60,20,30,0.35)', 40, 78, 70, 2);
    });
    lowRes(scene, 'al_top', 16, 16, 2, function (c) { // رمل ذهبي فوق حجر رملي
      px(c, '#c4704e', 0, 0, 16, 16); px(c, '#f0c878', 0, 0, 16, 4); px(c, '#fae0a0', 0, 0, 16, 1); px(c, '#e0a860', 4, 4, 5, 1);
      px(c, '#a85a44', 0, 9, 16, 1); px(c, '#d88a60', 2, 11, 4, 1); px(c, '#d88a60', 10, 13, 4, 1);
    });
    lowRes(scene, 'al_fill', 16, 16, 2, function (c) { px(c, '#b86a4e', 0, 0, 16, 16); px(c, '#a85a44', 0, 4, 16, 1); px(c, '#a85a44', 0, 10, 16, 1); px(c, '#c87a5a', 3, 6, 5, 2); px(c, '#c87a5a', 10, 12, 4, 2); });
    lowRes(scene, 'al_block', 16, 16, 2, function (c) { px(c, '#1c140c', 0, 0, 16, 16); px(c, '#d08a60', 1, 1, 14, 14); px(c, '#e8a878', 1, 1, 14, 2); px(c, '#b86a4e', 1, 7, 14, 1); px(c, '#b86a4e', 1, 11, 14, 1); });
    lowRes(scene, 'al_ledge', 16, 6, 2, function (c) { px(c, '#1c140c', 0, 0, 16, 6); px(c, '#d08a60', 0, 0, 16, 4); px(c, '#f0c878', 0, 0, 16, 1); px(c, '#a85a44', 2, 4, 12, 2); });
    lowRes(scene, 'al_crumble', 16, 16, 2, function (c) { px(c, '#d08a60', 0, 0, 16, 16); px(c, '#f0c878', 0, 0, 16, 3); [[3, 4], [4, 5], [4, 6], [11, 3], [12, 4], [12, 5], [7, 9], [8, 10]].forEach(function (q) { px(c, '#3a1a10', q[0], q[1]); }); });
    lowRes(scene, 'al_thorn', 16, 16, 2, function (c) { K.thorns(c, '#fff0c8', '#ffffff', '#5a3a22', '#8aaa4a'); }); // سَلَم صحراوي شائك
    lowRes(scene, 'al_rock', 16, 16, 2, function (c) { px(c, '#1c140c', 1, 2, 14, 14); px(c, '#c87a5a', 2, 3, 12, 12); px(c, '#e8a878', 3, 3, 6, 3); px(c, '#a85a44', 9, 10, 4, 4); });
    lowRes(scene, 'al_slab', 16, 16, 2, function (c) { px(c, '#1c140c', 0, 0, 16, 16); px(c, '#a85a44', 1, 0, 14, 16); px(c, '#c87a5a', 2, 0, 3, 16); px(c, '#8a4a38', 1, 8, 14, 1); }); // لوح صخري يُزاح (بوابة)
    lowRes(scene, 'al_seesaw', 16, 6, 2, function (c) { px(c, '#1c140c', 0, 0, 16, 6); px(c, '#9a6a3a', 1, 1, 14, 3); px(c, '#c89a5a', 1, 1, 14, 1); });
    lowRes(scene, 'al_crack', 16, 16, 2, function (c) { px(c, '#5a2a20', 0, 0, 16, 16); px(c, '#3a1a14', 0, 6, 16, 4); px(c, '#7a3a2a', 0, 0, 16, 2); }); // جدار الشق الضيق
    function devil(c, f) { // زوبعة رملية صغيرة
      for (var y = 0; y < 16; y++) { var hw = 1 + y * 0.35, ox = Math.sin((y + f * 3) / 2.2) * 2; px(c, y % 3 === f ? '#fae0a0' : '#d8a868', 8 - hw + ox, y, hw * 2, 1); }
      px(c, '#1c140c', 6, 5, 1, 1); px(c, '#1c140c', 9, 5, 1, 1);
    }
    lowRes(scene, 'al_devil1', 16, 16, 2, function (c) { devil(c, 0); });
    lowRes(scene, 'al_devil2', 16, 16, 2, function (c) { devil(c, 1); });
    lowRes(scene, 'al_sandrose', 12, 12, 2, function (c) { // وردة الصحراء: بلّورات رملية طبيعية
      [[6, 4, 5, 2], [3, 7, 4, 2], [8, 7, 4, 2], [5, 9, 5, 2], [4, 2, 4, 2]].forEach(function (q) { px(c, '#7a4a2a', q[0] - 1, q[1] - 1, q[2] + 2, q[3] + 2); px(c, '#e8b880', q[0], q[1], q[2], q[3]); px(c, '#fae0c0', q[0], q[1], 2, 1); });
    });
    lowRes(scene, 'al_grain', 3, 3, 2, function (c) { px(c, '#f8d890', 0, 0, 3, 3); px(c, '#ffffff', 0, 0, 1, 1); });
    lowRes(scene, 'al_ring', 26, 30, 2, function (c) { for (var y = 0; y < 30; y++) for (var x = 0; x < 26; x++) { var d = Math.sqrt(Math.pow((x - 12.5) / 12.5, 2) + Math.pow((y - 14.5) / 14.5, 2)); if (d <= 1 && d > 0.86 && (x + y) % 3) px(c, '#f8c890', x, y); } });
    lowRes(scene, 'al_orange', 12, 12, 2, function (c) { // برتقال العُلا (الشفاء)
      for (var y = 0; y < 10; y++) for (var x = 0; x < 10; x++) { var d = Math.hypot(x - 4.5, y - 5.5); if (d < 4.6) px(c, d > 3.6 ? '#b8501a' : '#f08a2a', x + 1, y + 1); }
      px(c, '#ffc070', 3, 4, 2, 2); px(c, '#3f8a35', 6, 0, 3, 2);
    });
    lowRes(scene, 'al_lamp', 12, 18, 3, function (c) { px(c, '#3a2a1a', 5, 8, 2, 10); px(c, '#1c140c', 2, 1, 8, 8); px(c, '#ffc860', 3, 2, 6, 6); px(c, '#fff3c4', 4, 3, 2, 3); });
    lowRes(scene, 'al_campgate', 60, 64, 3, function (c) { // مخيم رحّالة بخيمة وفانوس (بوابة النهاية)
      for (var y = 0; y < 44; y++) { var hw = 4 + y * 0.6; px(c, y % 6 < 3 ? '#e8d0a0' : '#d0b080', 30 - hw, 20 + y, hw * 2, 1); }
      px(c, '#3a2a1a', 24, 44, 12, 20); px(c, '#5a3a20', 29, 6, 2, 16); px(c, '#ffc860', 27, 4, 6, 6);
    });

    /* ---------- أسرار الحِجر ---------- */
    K.sky(scene, 'al_hegra_sky', [[0, '#5a9ad8'], [0.55, '#b4d4ea'], [0.85, '#f6e2c0'], [1, '#f2d6a8']]);
    lowRes(scene, 'al_hegra_far', 240, 80, 4, function (c, w, h) { sandstoneRange(c, w, h, 411, '#d8945e', '#c47a4e', '#b86e46', '#a8603e'); });
    lowRes(scene, 'al_hegra_mid', 320, 100, 3, function (c, w, h) { // صخور منفردة متآكلة وسهل رملي
      px(c, '#ecc888', 0, 80, w, h - 80);
      [[40, 40, 22], [170, 30, 30], [270, 46, 20]].forEach(function (q) {
        for (var y = q[1]; y < 82; y++) { var hw = q[2] * (0.75 + 0.25 * Math.sin((y - q[1]) / 10)); px(c, (y % 6 === 0) ? '#a8603e' : '#c87a4e', q[0] - hw, y, hw * 2, 1); }
      });
    });
    lowRes(scene, 'al_farid', 90, 96, 3, function (c) { // واجهة نبطية منحوتة في صخرة منفردة (مستوحاة من قصر الفريد، بدون نقوش)
      for (var y = 0; y < 96; y++) for (var x = 0; x < 90; x++) {
        var rock = Math.pow((x - 45) / 45, 2) + Math.pow((y - 60) / 66, 2) < 1 && y > 2;
        if (rock) px(c, (y + Math.round(Math.sin(x / 6) * 2)) % 8 < 2 ? '#b86e46' : '#d0885a', x, y);
      }
      var fx = 24, fw = 42, ftop = 14;
      px(c, '#e0a070', fx, ftop + 16, fw, 70); // سطح الواجهة الأملس
      for (var s = 0; s < 2; s++) for (var k = 0; k < 4; k++) { var sx = fx + 2 + k * 11, sy = ftop + s * 8; px(c, '#e0a070', sx, sy + (k % 2 ? 0 : 0), 7, 8 - s * 0); px(c, '#e0a070', sx + 2, sy - 3, 3, 3); } // تيجان مدرّجة
      [fx + 1, fx + 13, fx + 27, fx + fw - 5].forEach(function (pxx) { px(c, '#c4784c', pxx, ftop + 22, 4, 62); px(c, '#f0b884', pxx, ftop + 22, 1, 62); }); // أعمدة ملتصقة
      px(c, '#c4784c', fx, ftop + 20, fw, 3); px(c, '#c4784c', fx, ftop + 46, fw, 2);
      for (var py = 0; py < 6; py++) px(c, '#c4784c', fx + 21 - py * 2, ftop + 50 + py, py * 4 + 1, 1); // جبهة مثلثة فوق المدخل
      px(c, '#4a2418', fx + 16, ftop + 58, 10, 28); px(c, '#6a3424', fx + 16, ftop + 58, 10, 2); // المدخل
    });
    lowRes(scene, 'al_hegra_top', 16, 16, 2, function (c) { px(c, '#d0885a', 0, 0, 16, 16); px(c, '#f2d098', 0, 0, 16, 4); px(c, '#fae4b4', 0, 0, 16, 1); px(c, '#b86e46', 0, 10, 16, 1); px(c, '#e0a070', 4, 12, 5, 1); });
    lowRes(scene, 'al_hegra_fill', 16, 16, 2, function (c) { px(c, '#c47a4e', 0, 0, 16, 16); px(c, '#b06a42', 0, 5, 16, 1); px(c, '#b06a42', 0, 11, 16, 1); px(c, '#d0885a', 5, 7, 4, 2); });
    lowRes(scene, 'al_kite', 14, 20, 2, function (c) { // طائرة ورقية بألوان الرمل والسماء
      for (var y = 0; y < 12; y++) { var hw = y < 6 ? y : 12 - y; px(c, '#1c140c', 6 - hw, y, hw * 2 + 2, 1); px(c, y < 6 ? '#e0503a' : '#3a8ad0', 7 - hw, y, hw * 2, 1); }
      px(c, '#f2c040', 6, 5, 2, 2); for (var t = 12; t < 20; t++) px(c, t % 2 ? '#e0503a' : '#f2c040', 7 + (t % 3) - 1, t, 1, 1);
    });
    lowRes(scene, 'al_kring', 26, 30, 2, function (c) { for (var y = 0; y < 30; y++) for (var x = 0; x < 26; x++) { var d = Math.sqrt(Math.pow((x - 12.5) / 12.5, 2) + Math.pow((y - 14.5) / 14.5, 2)); if (d <= 1 && d > 0.86 && (x + y) % 3) px(c, '#8ac8f0', x, y); } });
    lowRes(scene, 'al_cloud', 5, 3, 2, function (c) { px(c, 'rgba(255,255,255,0.9)', 0, 1, 5, 2); px(c, 'rgba(255,255,255,0.9)', 1, 0, 3, 1); });
    lowRes(scene, 'al_hegra_gate', 60, 64, 3, function (c) { // ممر صخري طبيعي بين كتلتين (بوابة النهاية، ليست واجهة أثرية)
      for (var y = 0; y < 64; y++) for (var x = 0; x < 60; x++) {
        var l = Math.pow((x - 8) / 14, 2) + Math.pow((y - 50) / 50, 2) < 1, r = Math.pow((x - 52) / 14, 2) + Math.pow((y - 48) / 52, 2) < 1;
        if (l || r) px(c, (y + (x >> 2)) % 7 === 0 ? '#a8603e' : '#c87a4e', x, y);
      }
      px(c, '#ffc860', 28, 30, 4, 6);
    });
  }

  function hegraAmbient(scene) { // غبار رملي خفيف يعبر الشاشة
    scene.add.particles(0, 0, 'al_grain', { x: { min: SA.WIDTH, max: SA.WIDTH + 40 }, y: { min: 60, max: SA.HEIGHT - 60 }, lifespan: 5200, speedX: { min: -140, max: -80 }, speedY: { min: -10, max: 10 }, alpha: { start: 0.5, end: 0 }, frequency: 260 }).setScrollFactor(0).setDepth(15);
  }

  var heal = { key: 'al_orange', gain: 'برتقال العُلا! قلب إضافي', full: 'برتقال العُلا الحلو!' };
  var fil = {
    id: 'al_fil', name: 'جبل الفيل', art: art,
    sky: 'al_sky',
    layers: [{ key: 'al_far', y: 170, h: 320, factor: 0.12 }, { key: 'al_mid', y: 196, h: 300, factor: 0.32 }],
    ground: 0xe8b868,
    tiles: { top: 'al_top', fill: 'al_fill', block: 'al_block', beam: 'al_ledge', crumble: 'al_crumble', spikes: 'al_thorn', plank: 'al_seesaw', lift: 'al_seesaw', rock: 'al_rock', gate: 'al_slab', seesaw: 'al_seesaw' },
    pit: [0x8a4a38, 0x5a2a20, 0x2a1410],
    finish: 'al_campgate', checkpoint: { base: 'al_lamp', beacon: true },
    enemy: { frames: ['al_devil1', 'al_devil2'], body: [18, 24, 7, 6], rate: 10 },
    heal: heal,
    relic: {
      key: 'al_sandrose', shieldKey: 'al_ring', glow: 0xf8c890, effect: 'shrink', duration: 10, auraKey: 'al_grain',
      name: 'وردة الصحراء', bonus: 300, badge: 'صديق الفيل',
      effectText: 'صِغَر: تصغر لتعبر الشقوق الضيقة بين الصخور (10 ثوانٍ)',
      badgeText: 'جمعت ورود الصحراء الثلاث! وسام «صديق الفيل»',
      stuckText: 'اخرج من الشق لتعود لحجمك',
      sound: 'al_rose'
    },
    sounds: { crumble: 'al_crumble', plate: 'al_plate', wind: 'al_wind' },
    solveText: 'انزاح اللوح وانفتح الممر!', resetText: 'رجعت الصخور لمكانها',
    music: 'alula'
  };
  SA.Themes.register(fil);
  SA.Themes.register(Object.assign({}, fil, {
    id: 'al_hegra', name: 'أسرار الحِجر', ambient: hegraAmbient,
    sky: 'al_hegra_sky',
    layers: [{ key: 'al_hegra_far', y: 160, h: 320, factor: 0.12 }, { key: 'al_hegra_mid', y: 196, h: 300, factor: 0.32 }],
    ground: 0xecc888,
    tiles: Object.assign({}, fil.tiles, { top: 'al_hegra_top', fill: 'al_hegra_fill' }),
    relic: {
      key: 'al_kite', kiteKey: 'al_kite', shieldKey: 'al_kring', glow: 0x8ac8f0, effect: 'kite', duration: 12, auraKey: 'al_cloud',
      name: 'الطائرة الورقية', bonus: 300, badge: 'مستكشف الحِجر',
      effectText: 'حوم: استمر على القفز أثناء النزول لتحملك الريح قليلًا (12 ثانية)',
      badgeText: 'جمعت الطائرات الورقية الثلاث! وسام «مستكشف الحِجر»',
      sound: 'al_kite'
    },
    solveText: 'تطابقت الرموز وانفتح الممر!',
    music: 'hegra'
  }));

  var tone = SA.Sound.tone;
  SA.Sound.register('al_crumble', function () { [240, 180, 130].forEach(function (f, i) { tone({ freq: f, to: f * 0.7, dur: 0.07, vol: 0.09, type: 'square', delay: i * 0.05 }); }); });
  SA.Sound.register('al_plate', function () { tone({ freq: 260, to: 200, dur: 0.12, vol: 0.12, type: 'square' }); tone({ freq: 520, dur: 0.1, vol: 0.06, type: 'triangle', delay: 0.1 }); });
  SA.Sound.register('al_wind', function () { tone({ freq: 500, to: 300, dur: 1, vol: 0.05, type: 'sine' }); });
  SA.Sound.register('al_rose', function () { [880, 740, 587, 440].forEach(function (f, i) { tone({ freq: f, dur: 0.14, vol: 0.12, delay: i * 0.06, type: 'triangle' }); }); });
  SA.Sound.register('al_kite', function () { [523, 784, 1047, 1568].forEach(function (f, i) { tone({ freq: f, dur: 0.2, vol: 0.1, delay: i * 0.08, type: 'sine' }); }); });
  // العُلا: صحراوية استكشافية
  SA.Music.song('alula', {
    bpm: 86, root: 164.81, scale: [0, 1, 4, 5, 7, 8, 10],
    bars: 8, chords: [0, 3, 4, 0, 3, 5, 4, 0],
    drone: { vol: 0.13, type: 'triangle' },
    lead: { vol: 0.14, type: 'triangle', decay: 0.55, octave: 1, seed: 2303, echo: 0.35, density: [0.8, 0.2, 0.5, 0.2, 0.7, 0.3, 0.5, 0.2] },
    drum: { vol: 0.16, pattern: 'D..TD.T.' }
  });
  SA.Music.song('hegra', {
    bpm: 74, root: 155.56, scale: [0, 2, 3, 7, 8, 10],
    bars: 8, chords: [0, 2, 3, 0, 4, 3, 2, 0],
    drone: { vol: 0.14, type: 'sine' },
    lead: { vol: 0.13, type: 'sine', decay: 0.8, octave: 1, seed: 2404, echo: 0.5, density: [0.6, 0.1, 0.4, 0.1, 0.5, 0.1, 0.4, 0.2] },
    drum: { vol: 0.1, pattern: 'D...D.T.' }
  });
})();
