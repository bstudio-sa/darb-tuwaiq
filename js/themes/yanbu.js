/*
  هوية «ينبع» (عالم المدينة المنورة) — مرحلتان:
    yb_old   ينبع التاريخية: بيوت الحجر المرجاني الرمادي-البيج برواشين خشبية داكنة (غير ملونة كجدة)، أزقة تؤدي للمرفأ،
             شباك صيد معلّقة وقوارب وصناديق تجارة، أجواء مسائية دافئة. عتمة خفيفة تضيئها الفوانيس:
             لمس الفانوس يشعله لوقت محدد، وما دام مشتعلًا يظهر ممر خشبي مضيء — وقروش مخفية تظهر في ضوئه.
             لا مبانٍ تنهار ولا طوب يتساقط.
             العنصر: فانوس بحري — «ضوء الفنار»: هالة ضوء واسعة تشعل الفوانيس القريبة وتكشف القروش المخفية. الوسام: «منير الأزقة».
    yb_deep  أعماق ينبع: مياه صافية تتدرج زرقتها مع العمق، أشعة شمس تتسلل، شعاب ناعمة ومراوح بحرية، أقواس صخرية،
             سلاحف بحرية وأسراب أسماك (مسالمة، لا تُهزم)، وتيارات ظاهرة بعضها ينعكس اتجاهه بتوقيت.
             العنصر: قوقعة التيار (عنصر خيالي) — «نفثة»: ضغطة قفز تحت الماء تدفعك بقوة في اتجاهك. الوسام: «رفيق السلاحف».
  عنصر الشفاء في ينبع: سمك مشوي.
*/
window.SA = window.SA || {};

(function () {
  'use strict';
  var K = SA.ThemeKit, px = K.px, lowRes = K.lowRes, TAU = K.TAU;

  function yhouse(c, x, base, w, hgt) { // بيت ينبعي: حجر مرجاني رمادي-بيج وروشان داكن
    px(c, '#c8bca4', x, base - hgt, w, hgt); px(c, '#ddd2ba', x, base - hgt, w, 2);
    for (var y = base - hgt + 6; y < base; y += 6) for (var k = x + (y % 12 ? 0 : 3); k < x + w; k += 6) px(c, '#b0a48c', k, y, 4, 1);
    var rw = Math.floor(w * 0.6), rx = x + Math.floor((w - rw) / 2);
    px(c, '#3a2414', rx, base - hgt + 6, rw, 14); px(c, '#5a3a22', rx + 1, base - hgt + 7, rw - 2, 12);
    for (var j = rx + 2; j < rx + rw - 1; j += 2) px(c, '#2a180c', j, base - hgt + 8, 1, 9);
    px(c, '#ffb860', rx + 2, base - hgt + 10, 2, 3); // ضوء دافئ من خلف الروشان
    px(c, '#3a2414', x + Math.floor(w / 2) - 3, base - 11, 6, 11);
  }

  function art(scene) {
    /* ---------- ينبع التاريخية (مساء) ---------- */
    K.sky(scene, 'yb_sky', [[0, '#2a2a5a'], [0.35, '#6a4a7a'], [0.65, '#d8786a'], [0.85, '#f4a868'], [1, '#f6c888']]);
    lowRes(scene, 'yb_far', 240, 80, 4, function (c, w, h) { // المرفأ والبحر وقوارب بعيدة
      px(c, '#3a5a7a', 0, 60, w, 20); px(c, '#f4a868', 0, 60, w, 1);
      [[30, 54], [110, 56], [180, 52]].forEach(function (b) { px(c, '#2a1a1a', b[0], b[1], 16, 4); px(c, '#2a1a1a', b[0] + 7, b[1] - 12, 1, 12); px(c, '#e8d0b0', b[0] + 8, b[1] - 11, 6, 8); px(c, '#ffc060', b[0] + 2, b[1] - 2, 2, 2); });
    });
    lowRes(scene, 'yb_mid', 320, 100, 3, function (c, w, h) {
      var r = K.rng(501);
      for (var x = 0; x < w; x += 38) yhouse(c, x, 100, 34, 50 + Math.floor(r() * 30));
      for (var n = 20; n < w; n += 76) { for (var k = 0; k < 18; k++) px(c, 'rgba(60,50,40,0.6)', n + k, 40 + (k % 3), 1, 14); } // شباك صيد معلّقة
    });
    lowRes(scene, 'yb_top', 16, 16, 2, function (c) { px(c, '#a89a80', 0, 0, 16, 16); px(c, '#c8bca4', 0, 0, 16, 2); px(c, '#8a7c64', 0, 8, 16, 1); px(c, '#8a7c64', 6, 2, 1, 6); px(c, '#8a7c64', 11, 9, 1, 7); px(c, '#d8ccb4', 2, 4, 2, 1); });
    lowRes(scene, 'yb_fill', 16, 16, 2, function (c) { px(c, '#8a7c64', 0, 0, 16, 16); px(c, '#7a6c56', 0, 5, 16, 1); px(c, '#7a6c56', 0, 11, 16, 1); px(c, '#9a8c74', 4, 7, 4, 2); });
    lowRes(scene, 'yb_coral', 16, 16, 2, function (c) { // حجر مرجاني (كتل البيوت)
      px(c, '#1c140c', 0, 0, 16, 16); px(c, '#c8bca4', 1, 1, 14, 14); px(c, '#ddd2ba', 1, 1, 14, 2);
      [[3, 5], [9, 4], [6, 9], [12, 10], [3, 12]].forEach(function (q) { px(c, '#a89a80', q[0], q[1], 2, 2); px(c, '#8a7c64', q[0], q[1], 1, 1); });
    });
    lowRes(scene, 'yb_beam', 16, 6, 2, function (c) { px(c, '#1c140c', 0, 0, 16, 6); px(c, '#5a3a22', 0, 0, 16, 4); px(c, '#7a5232', 0, 0, 16, 1); for (var x = 2; x < 16; x += 4) px(c, '#3a2414', x, 4, 1, 2); }); // روشان بارز / خشب
    lowRes(scene, 'yb_lightplank', 16, 6, 2, function (c) { px(c, '#ffe9a0', 0, 0, 16, 2); px(c, '#f2b040', 0, 2, 16, 2); px(c, '#c07a2a', 0, 4, 16, 2); px(c, '#ffffff', 3, 0, 3, 1); }); // ممر خشبي مضيء
    lowRes(scene, 'yb_spikes', 16, 16, 2, function (c) { K.thorns(c, '#e8e8f0', '#ffffff', '#3a2414', '#ffb860'); }); // خطاطيف صيد حادة
    lowRes(scene, 'yb_plank', 32, 8, 2, function (c) { px(c, '#3a2414', 0, 0, 32, 8); px(c, '#6a4a2a', 1, 1, 30, 4); px(c, '#8a6a3e', 2, 1, 10, 1); });
    lowRes(scene, 'yb_lampoff', 12, 24, 3, function (c) { px(c, '#2a1a10', 5, 10, 2, 14); px(c, '#1c140c', 1, 1, 10, 10); px(c, '#3a4a5a', 2, 2, 8, 8); px(c, '#5a6a7a', 3, 3, 2, 3); px(c, '#6a4a2a', 0, 0, 12, 2); px(c, '#6a4a2a', 3, 11, 6, 1); });
    lowRes(scene, 'yb_lampon', 12, 24, 3, function (c) { px(c, '#2a1a10', 5, 10, 2, 14); px(c, '#1c140c', 1, 1, 10, 10); px(c, '#ffb040', 2, 2, 8, 8); px(c, '#fff0b0', 4, 3, 4, 5); px(c, '#6a4a2a', 0, 0, 12, 2); px(c, '#6a4a2a', 3, 11, 6, 1); });
    lowRes(scene, 'yb_net', 16, 16, 2, function (c) { for (var y = 0; y < 16; y += 3) px(c, 'rgba(70,58,44,0.95)', 0, y, 16, 1); for (var x = 0; x < 16; x += 3) px(c, 'rgba(70,58,44,0.95)', x, 0, 1, 16); px(c, '#c8a050', 6, 6, 2, 2); }); // شبكة صيد (تخفي ممرًا)
    lowRes(scene, 'yb_crate', 20, 16, 3, function (c) { px(c, '#1c140c', 0, 0, 20, 16); px(c, '#8a6a3e', 1, 1, 18, 14); px(c, '#6a4a2a', 1, 7, 18, 1); px(c, '#6a4a2a', 9, 1, 1, 14); });
    lowRes(scene, 'yb_boat', 44, 24, 3, function (c) { px(c, '#3a2414', 2, 14, 40, 8); px(c, '#6a4a2a', 4, 14, 36, 3); px(c, '#3a2414', 21, 0, 2, 14); px(c, '#e8d0b0', 23, 2, 12, 10); px(c, '#ffb040', 6, 10, 3, 3); });
    lowRes(scene, 'yb_lantern', 12, 16, 2, function (c) { // فانوس بحري (عنصر الجمع)
      px(c, '#3a2414', 4, 0, 4, 2); px(c, '#1c140c', 1, 2, 10, 12); px(c, '#ffb040', 2, 3, 8, 10); px(c, '#fff0b0', 4, 5, 3, 5); px(c, '#3a2414', 1, 7, 10, 1); px(c, '#3a2414', 2, 14, 8, 2);
    });
    lowRes(scene, 'yb_spark', 4, 4, 2, function (c) { px(c, '#ffd070', 1, 0, 2, 4); px(c, '#ffd070', 0, 1, 4, 2); px(c, '#ffffff', 1, 1, 2, 2); });
    lowRes(scene, 'yb_ring', 26, 30, 2, function (c) { for (var y = 0; y < 30; y++) for (var x = 0; x < 26; x++) { var d = Math.sqrt(Math.pow((x - 12.5) / 12.5, 2) + Math.pow((y - 14.5) / 14.5, 2)); if (d <= 1 && d > 0.86 && (x + y) % 3) px(c, '#ffd070', x, y); } });
    lowRes(scene, 'yb_fish', 14, 10, 2, function (c) { px(c, '#5a3010', 1, 3, 10, 5); px(c, '#c87a3a', 2, 3, 8, 4); px(c, '#e8a050', 3, 3, 4, 1); px(c, '#5a3010', 10, 2, 3, 7); px(c, '#1c140c', 3, 4, 1, 1); for (var x = 4; x < 9; x += 2) px(c, '#3a1a08', x, 5, 1, 2); });
    lowRes(scene, 'yb_gate', 60, 64, 3, function (c) { // بوابة المرفأ بفانوسين (النهاية)
      yhouse(c, 0, 64, 18, 56); yhouse(c, 42, 64, 18, 52);
      px(c, '#c8bca4', 16, 14, 28, 50); px(c, '#ddd2ba', 16, 12, 28, 3);
      for (var y = 0; y < 30; y++) { var hw = y < 10 ? Math.round(9 * Math.sqrt(Math.max(0, 1 - Math.pow((10 - y) / 10, 2)))) : 9; px(c, '#2a180c', 30 - hw, 34 + y, hw * 2, 1); }
      px(c, '#ffb040', 18, 28, 4, 6); px(c, '#ffb040', 38, 28, 4, 6);
    });

    /* ---------- أعماق ينبع ---------- */
    K.sky(scene, 'yb_deep_sky', [[0, '#2a8ad8'], [0.5, '#8ad0f0'], [1, '#dff4f8']]);
    lowRes(scene, 'yb_deep_far', 240, 80, 4, function (c, w, h) { px(c, '#1a7ab0', 0, 58, w, 22); px(c, '#6ad0ec', 0, 58, w, 1); [[60, 50], [170, 54]].forEach(function (b) { px(c, '#f2f2f2', b[0], b[1], 14, 4); px(c, '#3a3a3a', b[0] + 6, b[1] - 10, 1, 10); }); });
    lowRes(scene, 'yb_rays', 64, 128, 2, function (c) { // أشعة شمس مائلة
      for (var k = 0; k < 4; k++) { var x0 = 4 + k * 16; for (var y = 0; y < 128; y++) { var x = x0 + y * 0.18; px(c, 'rgba(255,255,230,' + (0.5 * (1 - y / 128)).toFixed(2) + ')', x, y, 3 + (k % 2) * 2, 1); } }
    });
    lowRes(scene, 'yb_sand', 16, 16, 2, function (c) { px(c, '#e8d8a8', 0, 0, 16, 16); px(c, '#f6ead0', 0, 0, 16, 2); var r = K.rng(511); for (var i = 0; i < 12; i++) px(c, r() < 0.5 ? '#d0bc88' : '#fff4dc', Math.floor(r() * 16), 2 + Math.floor(r() * 14)); px(c, '#f2a0b0', 12, 1, 2, 1); });
    lowRes(scene, 'yb_rock', 16, 16, 2, function (c) { // صخر تحت الماء (أقواس وممرات)
      px(c, '#1c2a3a', 0, 0, 16, 16); px(c, '#4a6a7a', 1, 1, 14, 14); px(c, '#6a8a9a', 1, 1, 14, 2);
      [[3, 5, '#e86a8a'], [10, 3, '#f2c040'], [6, 10, '#7ad8c0']].forEach(function (q) { px(c, q[2], q[0], q[1], 3, 2); });
    });
    lowRes(scene, 'yb_rock_fill', 16, 16, 2, function (c) { px(c, '#3a5a6a', 0, 0, 16, 16); px(c, '#2e4a5a', 0, 6, 16, 1); px(c, '#2e4a5a', 0, 12, 16, 1); px(c, '#4a6a7a', 5, 8, 4, 2); });
    lowRes(scene, 'yb_wave', 16, 6, 2, function (c) { for (var x = 0; x < 16; x++) { var y = 2 + Math.round(Math.sin(x / 16 * TAU) * 1.5); px(c, '#a8f0f8', x, y, 1, 3); px(c, '#ffffff', x, y, 1, 1); } });
    lowRes(scene, 'yb_stream', 5, 3, 2, function (c) { px(c, 'rgba(220,250,255,0.95)', 0, 1, 5, 1); px(c, 'rgba(255,255,255,0.9)', 1, 0, 3, 1); px(c, 'rgba(180,230,255,0.8)', 1, 2, 3, 1); });
    lowRes(scene, 'yb_bubble', 5, 5, 2, function (c) { px(c, 'rgba(230,250,255,0.9)', 1, 0, 3, 1); px(c, 'rgba(230,250,255,0.9)', 0, 1, 1, 3); px(c, 'rgba(230,250,255,0.9)', 4, 1, 1, 3); px(c, 'rgba(230,250,255,0.9)', 1, 4, 3, 1); px(c, '#ffffff', 1, 1, 1, 1); });
    lowRes(scene, 'yb_urchin', 16, 16, 2, function (c) {
      for (var a = 0; a < 12; a++) { var ang = Math.PI + a * Math.PI / 11; for (var k = 3; k < 8; k++) px(c, '#1c140c', 8 + Math.cos(ang) * k - 0.5, 12 + Math.sin(ang) * k - 0.5, 2, 2); }
      for (var a2 = 0; a2 < 12; a2++) { var an = Math.PI + a2 * Math.PI / 11; for (var k2 = 3; k2 < 7; k2++) px(c, k2 === 6 ? '#ffffff' : '#fff0a0', 8 + Math.cos(an) * k2, 12 + Math.sin(an) * k2); }
      for (var y = 8; y < 16; y++) for (var x = 3; x < 14; x++) if (Math.hypot(x - 8, (y - 12) * 1.3) < 4.6) px(c, Math.hypot(x - 8, (y - 12) * 1.3) > 3.6 ? '#1c140c' : '#f08a20', x, y);
    });
    lowRes(scene, 'yb_jelly', 14, 16, 2, function (c) {
      for (var y = 0; y < 8; y++) for (var x = 0; x < 14; x++) { var d = Math.hypot((x - 6.5) / 6.5, (y - 7) / 7); if (d < 1) px(c, d > 0.8 ? '#9a7ae0' : 'rgba(200,180,255,0.85)', x, y); }
      for (var t = 2; t < 13; t += 3) for (var y2 = 8; y2 < 16; y2++) px(c, '#c0a8f8', t + ((y2 >> 1) % 2), y2);
    });
    function turtle(c, f) { // سلحفاة بحرية
      px(c, '#2a4a2a', 6, 4, 14, 9); px(c, '#4a7a3a', 7, 5, 12, 7); [[9, 6], [13, 6], [11, 9], [15, 9]].forEach(function (q) { px(c, '#6a9a4a', q[0], q[1], 3, 2); });
      px(c, '#7aaa6a', 20, 7, 5, 4); px(c, '#1c140c', 23, 8, 1, 1);
      px(c, '#7aaa6a', 8 + f, 1 - f, 5, 4); px(c, '#7aaa6a', 8 - f, 12 + f, 5, 3); px(c, '#7aaa6a', 3, 6, 4, 2); px(c, '#7aaa6a', 16, 12, 3, 2);
    }
    lowRes(scene, 'yb_turtle1', 26, 16, 2, function (c) { turtle(c, 0); });
    lowRes(scene, 'yb_turtle2', 26, 16, 2, function (c) { turtle(c, 1); });
    lowRes(scene, 'yb_fan', 26, 28, 3, function (c) { // مروحة بحرية
      for (var a = 0; a < 9; a++) { var ang = Math.PI * (0.15 + a * 0.085); for (var k = 0; k < 13; k++) px(c, k % 3 ? '#c8407a' : '#f07aa0', 13 + Math.cos(ang) * k, 27 - Math.sin(ang) * k * 1.6); }
      px(c, '#7a2a4a', 12, 22, 2, 6);
    });
    lowRes(scene, 'yb_softcoral', 24, 22, 3, function (c) { // شعاب ناعمة ملونة
      [[4, '#f2a040'], [9, '#7ad8c0'], [14, '#c87ae0'], [19, '#f26a6a']].forEach(function (q, i) { for (var y = 22; y > 6 + i * 2; y--) px(c, q[1], q[0] + Math.round(Math.sin(y / 3 + i) * 1.5), y, 3, 1); px(c, '#ffffff', q[0] + 1, 7 + i * 2, 1, 1); });
    });
    lowRes(scene, 'yb_table', 30, 18, 3, function (c) { px(c, '#5a8a7a', 4, 6, 22, 3); px(c, '#7ab8a0', 2, 4, 26, 3); px(c, '#5a8a7a', 13, 9, 4, 9); px(c, '#9ad8c0', 6, 4, 6, 1); });
    lowRes(scene, 'yb_fishA', 12, 8, 2, function (c) { px(c, '#f2d040', 2, 2, 7, 4); px(c, '#3a8ad0', 4, 2, 1, 4); px(c, '#3a8ad0', 7, 2, 1, 4); px(c, '#f2d040', 9, 1, 3, 6); px(c, '#1c140c', 3, 3, 1, 1); });
    lowRes(scene, 'yb_fishB', 12, 8, 2, function (c) { px(c, '#f07a9a', 2, 2, 7, 4); px(c, '#ffffff', 2, 4, 7, 1); px(c, '#f07a9a', 9, 1, 3, 6); px(c, '#1c140c', 3, 3, 1, 1); });
    lowRes(scene, 'yb_conch', 12, 14, 2, function (c) { // قوقعة التيار (خيالية) — تتوهج بلون الماء
      for (var y = 0; y < 12; y++) { var hw = Math.round(5 * Math.sin((y + 1) / 13 * Math.PI)); px(c, '#1c140c', 6 - hw - 1, y + 1, hw * 2 + 2, 1); px(c, y % 3 ? '#8ae8f0' : '#f2f2ff', 6 - hw, y + 1, hw * 2, 1); }
      px(c, '#3ab0d0', 5, 4, 3, 5); px(c, '#ffffff', 4, 3, 1, 2);
    });
    lowRes(scene, 'yb_jet', 5, 5, 2, function (c) { px(c, 'rgba(160,240,255,0.95)', 1, 0, 3, 5); px(c, 'rgba(160,240,255,0.95)', 0, 1, 5, 3); px(c, '#ffffff', 2, 2, 1, 1); });
    lowRes(scene, 'yb_cring', 26, 30, 2, function (c) { for (var y = 0; y < 30; y++) for (var x = 0; x < 26; x++) { var d = Math.sqrt(Math.pow((x - 12.5) / 12.5, 2) + Math.pow((y - 14.5) / 14.5, 2)); if (d <= 1 && d > 0.86 && (x + y) % 3) px(c, '#8ae8f0', x, y); } });
    lowRes(scene, 'yb_buoy', 14, 20, 3, function (c) { px(c, '#1c140c', 2, 3, 10, 14); px(c, '#f08a2a', 3, 4, 8, 12); px(c, '#ffffff', 3, 8, 8, 3); px(c, '#3a3a40', 6, 0, 2, 4); });
    lowRes(scene, 'yb_dock', 60, 64, 3, function (c) { // رصيف خشبي وقارب (بوابة النهاية)
      for (var p = 6; p < 56; p += 12) px(c, '#3a2414', p, 30, 3, 34);
      px(c, '#6a4a2a', 0, 26, 60, 6); px(c, '#8a6a3e', 0, 26, 60, 2);
      px(c, '#3a2414', 10, 8, 40, 10); px(c, '#6a4a2a', 12, 8, 36, 4); px(c, '#3a2414', 29, 0, 2, 10); px(c, '#ffb040', 14, 12, 3, 3);
    });
  }

  function deepAmbient(scene) { // أسراب أسماك صغيرة تتحرك معًا
    var waters = scene.L.water || [], T = SA.TILE;
    waters.forEach(function (w) {
      for (var s = 0; s < Math.max(3, Math.floor((w.to - w.from) / 22)); s++) {
        var cx = (w.from + 8 + Math.random() * (w.to - w.from - 16)) * T, cy = (w.surface + 2 + Math.random() * 6) * T;
        for (var i = 0; i < 7; i++) {
          var f = scene.add.image(cx + (i % 4) * 14, cy + Math.floor(i / 4) * 12 + (i % 2) * 5, s % 2 ? 'yb_fishA' : 'yb_fishB').setDepth(10).setScale(0.8);
          scene.tweens.add({ targets: f, x: f.x + 240, y: f.y + (Math.random() - 0.5) * 40, duration: 5200 + s * 500, yoyo: true, repeat: -1, ease: 'Sine.inOut', onYoyo: function (tw, t) { t.setFlipX(true); }, onRepeat: function (tw, t) { t.setFlipX(false); } });
          f.setFlipX(false);
        }
      }
    });
  }

  var heal = { key: 'yb_fish', gain: 'سمك مشوي! قلب إضافي', full: 'سمك ينبعي مشوي!' };
  var old = {
    id: 'yb_old', name: 'ينبع التاريخية', art: art,
    sky: 'yb_sky',
    layers: [{ key: 'yb_far', y: 160, h: 320, factor: 0.12 }, { key: 'yb_mid', y: 186, h: 300, factor: 0.34 }],
    ground: 0xa89a80,
    tiles: { top: 'yb_top', fill: 'yb_fill', block: 'yb_coral', beam: 'yb_beam', crumble: 'yb_beam', spikes: 'yb_spikes', plank: 'yb_plank', lift: 'yb_plank', bridge: 'yb_lightplank', lampOn: 'yb_lampon', lampOff: 'yb_lampoff', foliage: 'yb_net', rock: 'yb_crate' },
    pit: [0x2a3a5a, 0x1a2a44, 0x0c1424],
    finish: 'yb_gate', checkpoint: { base: 'yb_crate', beacon: true },
    enemy: null,
    heal: heal,
    relic: {
      key: 'yb_lantern', shieldKey: 'yb_ring', glow: 0xffd070, effect: 'glow', duration: 12, auraKey: 'yb_spark',
      name: 'الفانوس البحري', bonus: 300, badge: 'منير الأزقة',
      effectText: 'ضوء الفنار: هالة ضوء تشعل الفوانيس القريبة وتكشف القروش المخفية (12 ثانية)',
      badgeText: 'جمعت الفوانيس البحرية الثلاثة! وسام «منير الأزقة»',
      sound: 'yb_lantern'
    },
    sounds: { lamp: 'yb_lamp', plate: 'pz_click' },
    solveText: 'أضاء الممر!', resetText: 'عادت الفوانيس لحالها',
    music: 'yanbu'
  };
  SA.Themes.register(old);
  SA.Themes.register(Object.assign({}, old, {
    id: 'yb_deep', name: 'أعماق ينبع', ambient: deepAmbient,
    sky: 'yb_deep_sky',
    layers: [{ key: 'yb_deep_far', y: 120, h: 320, factor: 0.1 }],
    ground: 0xe8d8a8,
    tiles: { top: 'yb_sand', fill: 'yb_rock_fill', block: 'yb_rock', beam: 'yb_rock', crumble: 'yb_rock', spikes: 'yb_urchin', plank: 'yb_plank', lift: 'yb_plank', water: 'yb_wave', jelly: 'yb_jelly', bubble: 'yb_bubble', stream: 'yb_stream', rays: 'yb_rays', floater: 'yb_plank' },
    waterColor: 0x3ac0d8, waterDeep: 0x0a6aa0, waterAbyss: 0x04284a,
    pit: [0x3ac0d8, 0x1a7aa0, 0x0a4a70],
    finish: 'yb_dock', checkpoint: { base: 'yb_buoy', beacon: true },
    swimmers: { turtle: { frames: ['yb_turtle1', 'yb_turtle2'], speed: 34 } },
    relic: {
      key: 'yb_conch', shieldKey: 'yb_cring', glow: 0x8ae8f0, effect: 'jet', duration: 12, auraKey: 'yb_jet',
      name: 'قوقعة التيار', bonus: 300, badge: 'رفيق السلاحف',
      effectText: 'نفثة: اضغط القفز تحت الماء لتندفع بقوة في اتجاهك (12 ثانية)',
      badgeText: 'جمعت قواقع التيار الثلاث! وسام «رفيق السلاحف»',
      sound: 'yb_conch'
    },
    sounds: { splash: 'yb_splash', jet: 'yb_jetsnd' },
    breathText: 'اطلع للسطح خذ نفَس!',
    music: 'yanbu_deep'
  }));

  var tone = SA.Sound.tone;
  SA.Sound.register('yb_lamp', function () { tone({ freq: 660, to: 990, dur: 0.18, vol: 0.1, type: 'sine' }); tone({ freq: 1320, dur: 0.1, vol: 0.05, type: 'triangle', delay: 0.12 }); });
  SA.Sound.register('yb_lantern', function () { [392, 523, 659, 784].forEach(function (f, i) { tone({ freq: f, dur: 0.2, vol: 0.12, delay: i * 0.08, type: 'sine' }); }); });
  SA.Sound.register('yb_conch', function () { [294, 440, 587, 880].forEach(function (f, i) { tone({ freq: f, dur: 0.3, vol: 0.11, delay: i * 0.09, type: 'sine' }); }); });
  SA.Sound.register('yb_splash', function () { tone({ freq: 1000, to: 220, dur: 0.28, vol: 0.11, type: 'sine' }); });
  SA.Sound.register('yb_jetsnd', function () { tone({ freq: 200, to: 600, dur: 0.22, vol: 0.12, type: 'sawtooth' }); });
  // ينبع: بحرية مسائية هادئة
  SA.Music.song('yanbu', {
    bpm: 82, root: 196, scale: [0, 2, 3, 5, 7, 9, 10],
    bars: 8, chords: [0, 5, 3, 4, 0, 5, 4, 0],
    drone: { vol: 0.12, type: 'sine' },
    lead: { vol: 0.13, type: 'triangle', decay: 0.6, octave: 1, seed: 2505, echo: 0.4, density: [0.7, 0.2, 0.5, 0.2, 0.6, 0.2, 0.5, 0.3] },
    drum: { vol: 0.12, pattern: 'D..T..T.' }
  });
  SA.Music.song('yanbu_deep', {
    bpm: 66, root: 130.81, scale: [0, 2, 4, 7, 9, 11],
    bars: 8, chords: [0, 4, 5, 3, 0, 4, 2, 4],
    drone: { vol: 0.15, type: 'sine' },
    lead: { vol: 0.12, type: 'sine', decay: 1.0, octave: 1, seed: 2606, echo: 0.55, density: [0.5, 0.1, 0.3, 0.1, 0.5, 0.1, 0.3, 0.1] },
    drum: { vol: 0.06, pattern: 'D.......' }
  });
})();
