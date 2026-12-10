/*
  هوية «الطائف» (عالم مكة المكرمة) — ثلاث مراحل، لكل مرحلة عنصرها وقدرتها ووسامها:
    taif_rose   حقول الورد: مدرجات ورد طائفي وردية، جبال خضراء، سلال ورد، بتلات تتطاير مع الريح.
                العنصر: الوردة الطائفية — «عطر الورد»: الأعداء يهدؤون ولا يؤذون، والريح لا تدفعك. الوسام: «قاطف الورد».
    taif_hada   جبال الهدا: قمم شاهقة وطرق متعرجة وضباب وتلفريك، وقرود البابون (كائنات بيئية لا تُهزم).
                العنصر: عسل الهدا — «تمهّل»: كل ما يتحرك حولك (التلفريك، المنصات، الكائنات) يبطؤ للنصف. الوسام: «رحّال الهدا».
    taif_shafa  بساتين الشفا: رمان وعنب وتين ومدرجات حجرية وبيوت ريفية وقنوات ري يُسبح فيها، وتين شوكي (برشومي).
                العنصر: عنقود عنب الشفا — «العرائش»: تظهر عرائش عنب مخفية تصير ممرات. الوسام: «ابن الشفا».
  عنصر الشفاء في الطائف: التين.
*/
window.SA = window.SA || {};

(function () {
  'use strict';
  var K = SA.ThemeKit, px = K.px, lowRes = K.lowRes, TAU = K.TAU;

  // جبال السروات الخضراء بمدرجات
  function mountains(c, w, h, seed, base, colA, colB, terr) {
    var r = K.rng(seed);
    var peaks = []; for (var i = 0; i < 7; i++) peaks.push([r() * w, 8 + r() * 22, 30 + r() * 40]);
    for (var x = 0; x < w; x++) {
      var top = h;
      peaks.forEach(function (p) { var d = Math.abs(x - p[0]); top = Math.min(top, p[1] + d * (h - p[1]) / p[2] * 0.9); });
      for (var y = Math.round(top); y < h; y++) {
        var col = (y - top) < 3 ? colA : colB;
        if (terr && y > top + 4 && (y + Math.round(Math.sin(x / 9) * 2)) % 6 === 0) col = terr;
        px(c, col, x, y);
      }
    }
  }
  function roseBush(c, x, y, r) {
    px(c, '#2f6a2a', x - 4, y - 4, 9, 5); px(c, '#3f8a35', x - 3, y - 5, 7, 2);
    for (var i = 0; i < 6; i++) { var bx = x - 4 + Math.floor(r() * 8), by = y - 6 + Math.floor(r() * 4); px(c, r() < 0.5 ? '#e0447a' : '#f07aa0', bx, by, 2, 2); px(c, '#ffd0e0', bx, by); }
  }
  function pomegranate(c, x, base, r) {
    px(c, '#5a3a22', x, base - 12, 2, 12);
    px(c, '#2f6a2a', x - 7, base - 22, 16, 11); px(c, '#3f8a35', x - 5, base - 24, 12, 4); px(c, '#4fa040', x - 3, base - 21, 5, 3);
    for (var i = 0; i < 5; i++) px(c, '#c0303a', x - 6 + Math.floor(r() * 14), base - 21 + Math.floor(r() * 9), 2, 2);
  }

  function art(scene) {
    /* ---------- حقول الورد ---------- */
    K.sky(scene, 'ta_sky', [[0, '#7ab8e6'], [0.6, '#c6e2f2'], [0.85, '#f4e6ea'], [1, '#f6eef0']]);
    lowRes(scene, 'ta_far', 240, 70, 4, function (c, w, h) { mountains(c, w, h, 11, 0, '#6f9a6a', '#5c8a5a', '#4f7a4c'); });
    lowRes(scene, 'ta_mid', 320, 100, 3, function (c, w, h) { // مدرجات الورد وبيت المزرعة
      var r = K.rng(13);
      for (var band = 0; band < 4; band++) {
        var y0 = 44 + band * 14;
        px(c, '#8a7a5a', 0, y0 + 10, w, 2); px(c, '#a8966e', 0, y0 + 10, w, 1); // جدار المدرج الحجري
        px(c, '#4f8a42', 0, y0, w, 10);
        for (var x = 3; x < w; x += 5) roseBush(c, x + (band % 2) * 2, y0 + 9, r);
      }
      // بيت مزرعة طائفي
      px(c, '#d9c6a0', 210, 28, 34, 18); px(c, '#b8a27a', 210, 28, 34, 2); px(c, '#7a5a3a', 224, 36, 6, 10); px(c, '#5a8ab0', 214, 33, 4, 4); px(c, '#5a8ab0', 236, 33, 4, 4);
      px(c, '#f2e6d0', 208, 26, 38, 2);
    });
    lowRes(scene, 'ta_top', 16, 16, 2, function (c) {
      px(c, '#7a5a3a', 0, 0, 16, 16); px(c, '#4f9a42', 0, 0, 16, 5); px(c, '#6fba55', 0, 0, 16, 1);
      px(c, '#e0447a', 3, 1, 2, 2); px(c, '#f07aa0', 11, 2, 2, 1); px(c, '#3a7a32', 7, 5, 2, 1);
      var r = K.rng(21); for (var i = 0; i < 10; i++) px(c, '#664a2e', Math.floor(r() * 16), 6 + Math.floor(r() * 10));
    });
    lowRes(scene, 'ta_fill', 16, 16, 2, function (c) { px(c, '#7a5a3a', 0, 0, 16, 16); var r = K.rng(22); for (var i = 0; i < 14; i++) px(c, r() < 0.5 ? '#664a2e' : '#8a6a46', Math.floor(r() * 16), Math.floor(r() * 16)); });
    lowRes(scene, 'ta_wall', 16, 16, 2, function (c) { // حجر المدرجات الجاف
      px(c, '#9a8a6a', 0, 0, 16, 16);
      [[0, 0, 7, 5], [8, 0, 8, 5], [0, 6, 5, 4], [6, 6, 10, 4], [0, 11, 9, 5], [10, 11, 6, 5]].forEach(function (b) { px(c, '#b8a882', b[0] + 1, b[1] + 1, b[2] - 2, b[3] - 2); px(c, '#cfc29e', b[0] + 1, b[1] + 1, b[2] - 2, 1); });
    });
    lowRes(scene, 'ta_rack', 16, 6, 2, function (c) { px(c, '#6a4a2a', 0, 0, 16, 2); px(c, '#9a6e3e', 0, 0, 16, 1); px(c, '#6a4a2a', 1, 2, 2, 4); px(c, '#6a4a2a', 13, 2, 2, 4); px(c, '#e0447a', 4, 2, 2, 1); px(c, '#f07aa0', 8, 2, 2, 1); });
    lowRes(scene, 'ta_crumble', 16, 16, 2, function (c) {
      px(c, '#8a6a46', 0, 0, 16, 16); px(c, '#4f9a42', 0, 0, 16, 3);
      [[3, 4], [4, 5], [4, 6], [5, 7], [11, 3], [12, 4], [12, 5], [8, 9], [8, 10]].forEach(function (q) { px(c, '#3a2412', q[0], q[1]); });
    });
    lowRes(scene, 'ta_thorn', 16, 16, 2, function (c) { // عوسج شائك
      px(c, '#1c140c', 0, 11, 16, 5); px(c, '#4a3a22', 1, 12, 14, 3);
      for (var i = 0; i < 4; i++) { var x = 2 + i * 4; px(c, '#5a4a2a', x, 4, 1, 8); px(c, '#ffffff', x - 1, 5, 1, 1); px(c, '#ffffff', x + 1, 7, 1, 1); px(c, '#ffffff', x - 1, 9, 1, 1); px(c, '#f2e6a0', x, 3, 1, 1); }
    });
    lowRes(scene, 'ta_plank', 32, 8, 2, function (c) { px(c, '#5a3a20', 0, 0, 32, 8); px(c, '#9a6a3e', 1, 1, 30, 4); px(c, '#b8844e', 2, 1, 12, 1); });
    lowRes(scene, 'ta_petal', 4, 3, 2, function (c) { px(c, '#f07aa0', 0, 0, 3, 2); px(c, '#e0447a', 1, 1, 3, 2); });
    lowRes(scene, 'ta_hedge', 16, 16, 2, function (c) { // شجيرات ورد أمامية كثيفة (تخفي الممرات)
      px(c, '#2f6a2a', 0, 2, 16, 14); px(c, '#3f8a35', 0, 0, 16, 4); px(c, '#4fa040', 2, 4, 5, 3); px(c, '#4fa040', 9, 8, 5, 3);
      [[2, 1], [7, 3], [12, 1], [4, 9], [11, 12], [6, 13], [13, 6]].forEach(function (q) { px(c, '#e0447a', q[0], q[1], 2, 2); px(c, '#ffb0c8', q[0], q[1]); });
    });
    lowRes(scene, 'ta_basket', 16, 14, 3, function (c) { // سلة ورد
      px(c, '#8a5a2a', 2, 6, 12, 8); px(c, '#b07a3a', 3, 7, 10, 1); px(c, '#b07a3a', 3, 10, 10, 1); px(c, '#6a4020', 1, 5, 14, 2);
      for (var i = 0; i < 6; i++) { px(c, '#e0447a', 2 + i * 2, 2 + (i % 2), 2, 3); px(c, '#ffb0c8', 2 + i * 2, 2 + (i % 2)); }
    });
    lowRes(scene, 'ta_distill', 60, 64, 3, function (c) { // معمل تقطير الورد (بوابة النهاية)
      px(c, '#d9c6a0', 4, 18, 52, 46); px(c, '#f2e6d0', 2, 16, 56, 3);
      for (var k = 4; k < 56; k += 6) px(c, '#f2e6d0', k, 12, 3, 4);
      px(c, '#7a5a3a', 22, 36, 16, 28); px(c, '#9a7a4a', 23, 37, 14, 26); px(c, '#3a2412', 29, 37, 2, 26);
      px(c, '#b8733a', 6, 38, 12, 16); px(c, '#d89050', 7, 39, 10, 4); px(c, '#8a8a8a', 10, 30, 4, 8); // قِدر نحاسي
      px(c, '#b8733a', 42, 38, 12, 16); px(c, '#d89050', 43, 39, 10, 4); px(c, '#8a8a8a', 46, 30, 4, 8);
      px(c, '#e0447a', 6, 24, 48, 3);
    });
    lowRes(scene, 'ta_burr1', 16, 16, 2, function (c) { burr(c, 0, '#8a6a2a', '#c8a050'); });
    lowRes(scene, 'ta_burr2', 16, 16, 2, function (c) { burr(c, 1, '#8a6a2a', '#c8a050'); });
    lowRes(scene, 'ta_burrg1', 16, 16, 2, function (c) { burr(c, 0, '#3a6a2a', '#7ab050'); });
    lowRes(scene, 'ta_burrg2', 16, 16, 2, function (c) { burr(c, 1, '#3a6a2a', '#7ab050'); });
    function burr(c, f, dark, light) { // كرة شوك يابس تتدحرج (نبات، ليس حيوانًا)
      for (var y = 0; y < 16; y++) for (var x = 0; x < 16; x++) { var d = Math.hypot(x - 7.5, y - 9.5); if (d < 5.5) px(c, (x + y + f) % 3 ? dark : light, x, y); }
      for (var a = 0; a < 8; a++) { var ang = a * Math.PI / 4 + f * 0.4; px(c, '#f2e6a0', 7.5 + Math.cos(ang) * 7, 9.5 + Math.sin(ang) * 6.2); }
      px(c, '#1c140c', 5, 8, 1, 1); px(c, '#1c140c', 9, 8, 1, 1);
    }
    // الوردة الطائفية + هالة
    lowRes(scene, 'ta_rose', 12, 14, 2, function (c) {
      px(c, '#2f6a2a', 5, 8, 2, 6); px(c, '#3f8a35', 2, 9, 3, 2); px(c, '#3f8a35', 7, 11, 3, 2);
      px(c, '#9a1e4a', 2, 1, 8, 7); px(c, '#e0447a', 3, 1, 6, 6); px(c, '#f07aa0', 4, 2, 4, 3); px(c, '#ffd0e0', 5, 3, 2, 1); px(c, '#9a1e4a', 5, 4, 2, 1);
    });
    lowRes(scene, 'ta_ring', 26, 30, 2, function (c) { for (var y = 0; y < 30; y++) for (var x = 0; x < 26; x++) { var d = Math.sqrt(Math.pow((x - 12.5) / 12.5, 2) + Math.pow((y - 14.5) / 14.5, 2)); if (d <= 1 && d > 0.86 && (x + y) % 3) px(c, '#ff9ac0', x, y); } });
    lowRes(scene, 'ta_fig', 12, 12, 2, function (c) { // تين طائفي (الشفاء)
      px(c, '#3a1a3a', 3, 3, 7, 8); px(c, '#6a2a6a', 4, 3, 5, 7); px(c, '#9a4a8a', 4, 4, 2, 3); px(c, '#3f8a35', 5, 0, 3, 3); px(c, '#e0a0c0', 6, 10, 1, 1);
    });

    /* ---------- جبال الهدا ---------- */
    K.sky(scene, 'ta_hada_sky', [[0, '#6aa6d8'], [0.5, '#b8d4e6'], [0.8, '#e6eef2'], [1, '#f2f4f4']]);
    lowRes(scene, 'ta_hada_far', 240, 80, 4, function (c, w, h) { mountains(c, w, h, 31, 0, '#7a8a8a', '#5f6e72', null); });
    lowRes(scene, 'ta_hada_mid', 320, 100, 3, function (c, w, h) { // سفح بطريق متعرج (عقبة الكر)
      mountains(c, w, h, 37, 0, '#6a7a5a', '#55654a', null);
      var y = 30; for (var x = 0; x < w; x++) { y += (Math.floor(x / 40) % 2 ? 0.35 : -0.35); if (x % 40 === 0) y = Math.round(y); px(c, '#3a3a3a', x, Math.round(y) + 30, 1, 2); px(c, '#d8d0b0', x, Math.round(y) + 30, 1, 1); }
    });
    lowRes(scene, 'ta_fog', 320, 60, 3, function (c, w, h) { // ضباب خفيف
      var r = K.rng(41);
      for (var i = 0; i < 26; i++) { var cx = r() * w, cy = 10 + r() * 40, rw = 20 + r() * 40; for (var y = -6; y < 7; y++) for (var x = -rw; x < rw; x++) { var d = Math.pow(x / rw, 2) + Math.pow(y / 7, 2); if (d < 1) px(c, d < 0.5 ? 'rgba(255,255,255,0.32)' : 'rgba(255,255,255,0.18)', cx + x, cy + y); } }
    });
    lowRes(scene, 'ta_rock_top', 16, 16, 2, function (c) {
      px(c, '#6e6a66', 0, 0, 16, 16); px(c, '#8a8680', 0, 0, 16, 3); px(c, '#4f8a42', 0, 0, 5, 2); px(c, '#4f8a42', 10, 0, 4, 1);
      [[2, 6, 4], [9, 9, 5], [4, 12, 3]].forEach(function (q) { px(c, '#5a5652', q[0], q[1], q[2], 1); });
    });
    lowRes(scene, 'ta_rock_fill', 16, 16, 2, function (c) { px(c, '#5a5652', 0, 0, 16, 16); px(c, '#4a4642', 0, 6, 16, 1); px(c, '#4a4642', 0, 12, 16, 1); px(c, '#6e6a66', 5, 2, 3, 2); px(c, '#6e6a66', 10, 8, 3, 2); });
    lowRes(scene, 'ta_rock_crumble', 16, 16, 2, function (c) {
      px(c, '#7a7670', 0, 0, 16, 16); px(c, '#9a968e', 0, 0, 16, 2);
      [[3, 3], [4, 4], [4, 5], [5, 6], [11, 2], [12, 3], [12, 4], [7, 9], [8, 10], [8, 11]].forEach(function (q) { px(c, '#2a2622', q[0], q[1]); });
    });
    lowRes(scene, 'ta_acacia', 16, 16, 2, function (c) { // أغصان طلح شائكة
      px(c, '#1c140c', 0, 11, 16, 5); px(c, '#4a3a22', 1, 12, 14, 3);
      px(c, '#5a3e22', 1, 7, 14, 2);
      for (var x = 1; x < 15; x += 3) { px(c, '#ffffff', x, 4, 1, 3); px(c, '#ffffff', x + 1, 9, 1, 2); }
      px(c, '#6a8a3a', 3, 5, 3, 2); px(c, '#6a8a3a', 10, 5, 3, 2);
    });
    lowRes(scene, 'ta_cabin', 32, 8, 2, function (c) { px(c, '#2a3a4a', 0, 0, 32, 8); px(c, '#c0392b', 1, 1, 30, 4); px(c, '#e05a4a', 2, 1, 28, 1); px(c, '#1a2028', 0, 6, 32, 2); });
    lowRes(scene, 'ta_cabin_top', 32, 34, 2, function (c) { // جسم العربة المعلّقة (رسم فقط)
      px(c, '#2a2a30', 15, 0, 2, 10); px(c, '#2a2a30', 11, 0, 10, 2);
      px(c, '#c0392b', 1, 10, 30, 4); px(c, '#e05a4a', 2, 10, 28, 1);
      px(c, '#c0392b', 1, 14, 2, 20); px(c, '#c0392b', 29, 14, 2, 20);
      px(c, 'rgba(190,225,240,0.35)', 3, 14, 26, 14); px(c, '#ffffff', 5, 15, 6, 1);
    });
    lowRes(scene, 'ta_station', 30, 60, 3, function (c) { // برج/محطة التلفريك
      px(c, '#8a8a90', 12, 6, 6, 54); px(c, '#6a6a70', 12, 6, 2, 54);
      for (var y = 10; y < 58; y += 8) { px(c, '#6a6a70', 8, y, 14, 1); }
      px(c, '#c0392b', 4, 2, 22, 5); px(c, '#2a2a30', 2, 0, 26, 2); px(c, '#3a3a3a', 6, 6, 3, 3); px(c, '#3a3a3a', 21, 6, 3, 3);
    });
    function baboon(c, f, sit) {
      if (sit) {
        px(c, '#6a5a4a', 5, 6, 12, 10); px(c, '#8a7a66', 6, 7, 10, 7); px(c, '#6a5a4a', 4, 1, 9, 7); px(c, '#b89a8a', 5, 3, 6, 4); px(c, '#1c140c', 6, 4, 1, 1); px(c, '#1c140c', 9, 4, 1, 1);
        px(c, '#e08a7a', 7, 6, 3, 1); px(c, '#5a4a3a', 16, 12, 5, 2); px(c, '#5a4a3a', 20, 9, 2, 4); return;
      }
      px(c, '#6a5a4a', 5, 4, 14, 7); px(c, '#8a7a66', 7, 5, 10, 4); // جسم
      px(c, '#6a5a4a', 1, 1, 7, 7); px(c, '#b89a8a', 1, 3, 4, 4); px(c, '#1c140c', 2, 3, 1, 1); px(c, '#e08a7a', 1, 6, 2, 1); // رأس وأنف
      px(c, '#5a4a3a', 18, 2, 2, 4); px(c, '#5a4a3a', 19, 0, 3, 2); // ذيل مقوس
      [[5, 11], [8, 11], [14, 11], [17, 11]].forEach(function (l, i) { px(c, '#4a3a2e', l[0] + ((i % 2) ? f : -f), l[1], 2, 4); });
    }
    lowRes(scene, 'ta_baboon1', 22, 16, 2, function (c) { baboon(c, 0); });
    lowRes(scene, 'ta_baboon2', 22, 16, 2, function (c) { baboon(c, 1); });
    lowRes(scene, 'ta_baboon_sit', 22, 16, 2, function (c) { baboon(c, 0, true); });
    lowRes(scene, 'ta_honey', 12, 14, 2, function (c) { // جرة عسل الهدا
      px(c, '#6a4a1a', 2, 4, 8, 10); px(c, '#e0a020', 3, 5, 6, 8); px(c, '#ffd060', 4, 6, 2, 4); px(c, '#8a6a3a', 1, 2, 10, 3); px(c, '#c8a050', 2, 0, 8, 2); px(c, '#ffffff', 4, 6, 1, 1);
    });
    lowRes(scene, 'ta_drop', 4, 5, 2, function (c) { px(c, '#e0a020', 1, 0, 2, 1); px(c, '#ffc040', 0, 1, 4, 3); px(c, '#fff0a0', 1, 1, 1, 1); px(c, '#c08010', 1, 4, 2, 1); });
    lowRes(scene, 'ta_hring', 26, 30, 2, function (c) { for (var y = 0; y < 30; y++) for (var x = 0; x < 26; x++) { var d = Math.sqrt(Math.pow((x - 12.5) / 12.5, 2) + Math.pow((y - 14.5) / 14.5, 2)); if (d <= 1 && d > 0.86 && (x * y) % 3) px(c, '#ffc040', x, y); } });
    lowRes(scene, 'ta_cairn', 16, 18, 3, function (c) { px(c, '#8a8680', 3, 12, 10, 6); px(c, '#9a968e', 5, 7, 7, 5); px(c, '#7a7670', 6, 3, 5, 4); px(c, '#c0392b', 7, 0, 3, 3); });
    lowRes(scene, 'ta_lookout', 60, 64, 3, function (c) { // المحطة العلوية للتلفريك (بوابة النهاية)
      px(c, '#e6e2d8', 4, 22, 52, 42); px(c, '#c0392b', 0, 14, 60, 9); px(c, '#e05a4a', 0, 14, 60, 2);
      for (var x = 8; x < 52; x += 10) px(c, 'rgba(120,170,200,0.8)', x, 28, 6, 12);
      px(c, '#5a5a60', 22, 42, 16, 22); px(c, '#3a3a40', 29, 42, 2, 22); px(c, '#2a2a30', 28, 0, 4, 14);
    });

    /* ---------- بساتين الشفا ---------- */
    K.sky(scene, 'ta_shafa_sky', [[0, '#82b4dc'], [0.55, '#cde0ea'], [0.85, '#eef0e6'], [1, '#f2f2ea']]);
    lowRes(scene, 'ta_shafa_far', 240, 80, 4, function (c, w, h) { mountains(c, w, h, 51, 0, '#7a8a6a', '#66765a', '#5a6a4c'); });
    lowRes(scene, 'ta_shafa_mid', 320, 100, 3, function (c, w, h) { // بساتين ومدرجات وبيت ريفي حجري
      var r = K.rng(53);
      px(c, '#6a8a4a', 0, 70, w, h - 70);
      for (var b = 0; b < 3; b++) { px(c, '#9a8a6a', 0, 70 + b * 10, w, 2); px(c, '#b8a882', 0, 70 + b * 10, w, 1); }
      [16, 60, 104, 168, 214, 270, 300].forEach(function (x) { pomegranate(c, x, 70, r); });
      // بيت ريفي حجري بنوافذ ملونة
      px(c, '#a8987a', 130, 40, 30, 30); px(c, '#8a7a5e', 130, 40, 30, 2); px(c, '#5a3a22', 141, 56, 7, 14); px(c, '#2a7a8a', 134, 46, 4, 5); px(c, '#2a7a8a', 152, 46, 4, 5); px(c, '#e6dcc4', 128, 38, 34, 2);
      // عريشة عنب
      px(c, '#6a4a2a', 236, 44, 2, 26); px(c, '#6a4a2a', 262, 44, 2, 26); px(c, '#6a4a2a', 234, 44, 32, 2); px(c, '#3f8a35', 234, 40, 32, 5);
      for (var g = 0; g < 6; g++) px(c, '#5a2a6a', 238 + g * 5, 46, 3, 4);
    });
    lowRes(scene, 'ta_sh_top', 16, 16, 2, function (c) {
      px(c, '#8a6a46', 0, 0, 16, 16); px(c, '#5f9a3a', 0, 0, 16, 4); px(c, '#7fba55', 0, 0, 16, 1); px(c, '#c8b060', 6, 1, 2, 1);
      var r = K.rng(61); for (var i = 0; i < 10; i++) px(c, '#6e5236', Math.floor(r() * 16), 5 + Math.floor(r() * 11));
    });
    lowRes(scene, 'ta_trellis', 16, 6, 2, function (c) { px(c, '#5a3a20', 0, 0, 16, 2); px(c, '#8a5a32', 0, 0, 16, 1); px(c, '#3f8a35', 0, 2, 16, 2); px(c, '#5a2a6a', 3, 4, 2, 2); px(c, '#5a2a6a', 10, 4, 2, 2); });
    lowRes(scene, 'ta_vine', 16, 6, 2, function (c) { // عريشة مخفية (تظهر بقدرة العنب)
      px(c, '#7a5a2a', 0, 1, 16, 2); px(c, '#4fa040', 0, 0, 16, 2); px(c, '#6fc055', 2, 0, 4, 1); px(c, '#6fc055', 10, 0, 4, 1);
      px(c, '#6a2a8a', 4, 3, 2, 3); px(c, '#8a4aaa', 4, 3, 1, 1); px(c, '#6a2a8a', 11, 3, 2, 3);
    });
    lowRes(scene, 'ta_barshumi', 16, 16, 2, function (c) { // تين شوكي (برشومي) شائك
      px(c, '#1c140c', 0, 13, 16, 3);
      px(c, '#3f7a3a', 3, 6, 6, 8); px(c, '#3f7a3a', 8, 3, 6, 7); px(c, '#5a9a4a', 4, 7, 2, 4); px(c, '#5a9a4a', 9, 4, 2, 3);
      [[2, 7], [9, 6], [4, 11], [13, 4], [7, 2], [14, 8]].forEach(function (q) { px(c, '#ffffff', q[0], q[1]); });
      px(c, '#e05a3a', 9, 1, 2, 2); px(c, '#e05a3a', 13, 2, 2, 2);
    });
    lowRes(scene, 'ta_channel', 16, 6, 2, function (c) { for (var x = 0; x < 16; x++) { var y = 2 + Math.round(Math.sin(x / 16 * TAU) * 1.2); px(c, '#9ad6e0', x, y, 1, 2); px(c, '#ffffff', x, y, 1, 1); } });
    lowRes(scene, 'ta_grapes', 12, 14, 2, function (c) {
      px(c, '#5a3a20', 5, 0, 2, 3); px(c, '#3f8a35', 7, 1, 4, 3);
      [[3, 3], [6, 3], [9, 3], [4, 6], [7, 6], [5, 9], [8, 9], [6, 12]].forEach(function (q) { px(c, '#4a1a5a', q[0] - 1, q[1] - 1, 3, 3); px(c, '#8a4aaa', q[0] - 1, q[1] - 1, 2, 2); px(c, '#d0a0e0', q[0] - 1, q[1] - 1); });
    });
    lowRes(scene, 'ta_leaf', 5, 4, 2, function (c) { px(c, '#4fa040', 0, 1, 5, 2); px(c, '#6fc055', 1, 0, 3, 1); px(c, '#2f6a2a', 2, 3, 1, 1); });
    lowRes(scene, 'ta_sring', 26, 30, 2, function (c) { for (var y = 0; y < 30; y++) for (var x = 0; x < 26; x++) { var d = Math.sqrt(Math.pow((x - 12.5) / 12.5, 2) + Math.pow((y - 14.5) / 14.5, 2)); if (d <= 1 && d > 0.86 && (x + 2 * y) % 3) px(c, '#b07ad0', x, y); } });
    lowRes(scene, 'ta_pomtree', 26, 34, 3, function (c) { pomegranate(c, 12, 34, K.rng(71)); px(c, '#5a3a22', 12, 22, 2, 12); });
    lowRes(scene, 'ta_figtree', 26, 34, 3, function (c) { px(c, '#7a6a5a', 12, 18, 3, 16); px(c, '#3a7a32', 3, 6, 20, 14); px(c, '#4f9a42', 6, 4, 14, 5); px(c, '#2f6a2a', 4, 14, 8, 4); [[7, 9], [15, 12], [11, 15]].forEach(function (q) { px(c, '#6a2a6a', q[0], q[1], 2, 2); }); });
    lowRes(scene, 'ta_farmhouse', 60, 64, 3, function (c) { // بيت ريفي في الشفا (بوابة النهاية)
      px(c, '#a8987a', 6, 18, 48, 46); px(c, '#8a7a5e', 6, 18, 48, 3); px(c, '#e6dcc4', 4, 14, 52, 4);
      for (var k = 6; k < 54; k += 6) px(c, '#e6dcc4', k, 10, 3, 4);
      px(c, '#2a7a8a', 12, 26, 8, 9); px(c, '#2a7a8a', 40, 26, 8, 9); px(c, '#e0c060', 12, 30, 8, 1); px(c, '#e0c060', 40, 30, 8, 1);
      px(c, '#5a3a22', 23, 38, 14, 26); px(c, '#7a5232', 24, 39, 12, 25); px(c, '#3a2412', 29, 39, 2, 25);
      px(c, '#3f8a35', 4, 36, 6, 28); px(c, '#5a2a6a', 5, 40, 3, 3); px(c, '#5a2a6a', 6, 48, 3, 3); // عريشة عنب على الجدار
    });
  }

  // بتلات تتطاير ببطء في مشهد حقول الورد (حياة في المشهد فقط)
  function roseAmbient(scene) {
    var em = scene.add.particles(0, 0, 'ta_petal', {
      x: { min: 0, max: SA.WIDTH }, y: -10, lifespan: 7000, speedY: { min: 30, max: 60 }, speedX: { min: -40, max: -15 },
      rotate: { min: 0, max: 360 }, alpha: { start: 0.9, end: 0.4 }, frequency: 420, quantity: 1
    }).setScrollFactor(0).setDepth(15);
    return em;
  }

  var heal = { key: 'ta_fig', gain: 'تين طائفي! قلب إضافي', full: 'تين طائفي لذيذ!' };
  var rose = {
    id: 'taif_rose', name: 'حقول الورد', art: art, ambient: roseAmbient,
    sky: 'ta_sky',
    layers: [{ key: 'ta_far', y: 190, h: 280, factor: 0.15 }, { key: 'ta_mid', y: 196, h: 300, factor: 0.35 }],
    ground: 0x4f8a42,
    tiles: { top: 'ta_top', fill: 'ta_fill', block: 'ta_wall', beam: 'ta_rack', crumble: 'ta_crumble', spikes: 'ta_thorn', plank: 'ta_plank', lift: 'ta_plank', streak: 'ta_petal', foliage: 'ta_hedge' },
    pit: [0x6a5a3a, 0x4a3e28, 0x2e261a],
    finish: 'ta_distill', checkpoint: { base: 'ta_basket', beacon: true },
    enemy: { frames: ['ta_burr1', 'ta_burr2'], body: [24, 22, 4, 8], rate: 6 },
    heal: heal,
    relic: {
      key: 'ta_rose', shieldKey: 'ta_ring', glow: 0xff9ac0, effect: 'calm', duration: 8, auraKey: 'ta_petal',
      name: 'الوردة الطائفية', bonus: 300, badge: 'قاطف الورد',
      effectText: 'عطر الورد: الأشواك المتدحرجة تهدأ والريح لا تدفعك',
      badgeText: 'جمعت الورود الطائفية الثلاث! وسام «قاطف الورد»',
      sound: 'ta_rose'
    },
    sounds: { crumble: 'ta_crumble', wind: 'ta_wind' },
    music: 'taif'
  };
  SA.Themes.register(rose);
  SA.Themes.register(Object.assign({}, rose, {
    id: 'taif_hada', name: 'جبال الهدا', ambient: null,
    sky: 'ta_hada_sky',
    layers: [{ key: 'ta_hada_far', y: 150, h: 320, factor: 0.12 }, { key: 'ta_hada_mid', y: 200, h: 300, factor: 0.35 }, { key: 'ta_fog', y: 210, h: 180, factor: 0.5 }],
    ground: 0x55654a,
    tiles: { top: 'ta_rock_top', fill: 'ta_rock_fill', block: 'ta_rock_top', crumble: 'ta_rock_crumble', spikes: 'ta_acacia', plank: 'ta_plank', lift: 'ta_cabin', cabin: 'ta_cabin', cabinTop: 'ta_cabin_top', station: 'ta_station', beam: 'ta_rack', streak: 'ta_petal' },
    cableOffset: 72,
    pit: [0x5f6e72, 0x4a585c, 0x2e383a],
    finish: 'ta_lookout', checkpoint: { base: 'ta_cairn', beacon: true },
    enemy: null,
    creatures: { baboon: { frames: ['ta_baboon1', 'ta_baboon2'], graze: 'ta_baboon_sit', body: [30, 22, 7, 10], speed: 55 } },
    relic: {
      key: 'ta_honey', shieldKey: 'ta_hring', glow: 0xffc040, effect: 'slowtime', duration: 8, auraKey: 'ta_drop', tint: 0xffc040,
      name: 'عسل الهدا', bonus: 300, badge: 'رحّال الهدا',
      effectText: 'تمهّل: التلفريك والمنصات والقرود تبطؤ للنصف',
      badgeText: 'جمعت جرار عسل الهدا الثلاث! وسام «رحّال الهدا»',
      sound: 'ta_honey'
    },
    sounds: { crumble: 'ta_crumble', ibex: 'ta_baboon' },
    music: 'hada'
  }));
  SA.Themes.register(Object.assign({}, rose, {
    id: 'taif_shafa', name: 'بساتين الشفا', ambient: null,
    sky: 'ta_shafa_sky',
    layers: [{ key: 'ta_shafa_far', y: 160, h: 320, factor: 0.12 }, { key: 'ta_shafa_mid', y: 196, h: 300, factor: 0.35 }, { key: 'ta_fog', y: 170, h: 180, factor: 0.5 }],
    ground: 0x6a8a4a,
    tiles: { top: 'ta_sh_top', fill: 'ta_fill', block: 'ta_wall', beam: 'ta_trellis', secret: 'ta_vine', crumble: 'ta_crumble', spikes: 'ta_barshumi', plank: 'ta_plank', lift: 'ta_plank', water: 'ta_channel', streak: 'ta_petal' },
    waterColor: 0x4fb0c8, waterDeep: 0x2a7a9a,
    pit: [0x4fb0c8, 0x2a7a9a, 0x1a4f6a],
    finish: 'ta_farmhouse', checkpoint: { base: 'ta_basket', beacon: true },
    enemy: { frames: ['ta_burrg1', 'ta_burrg2'], body: [24, 22, 4, 8], rate: 6 },
    relic: {
      key: 'ta_grapes', shieldKey: 'ta_sring', glow: 0xc08ae0, effect: 'reveal', duration: 10, auraKey: 'ta_leaf',
      name: 'عنقود عنب الشفا', bonus: 300, badge: 'ابن الشفا',
      effectText: 'العرائش: تظهر عرائش عنب مخفية تمشي عليها لعشر ثوانٍ',
      badgeText: 'جمعت عناقيد العنب الثلاثة! وسام «ابن الشفا»',
      sound: 'ta_grapes'
    },
    sounds: { crumble: 'ta_crumble', splash: 'ta_splash' },
    breathText: 'اطلع خذ نفَس!',
    music: 'shafa'
  }));

  var tone = SA.Sound.tone;
  SA.Sound.register('ta_crumble', function () { [260, 190, 140].forEach(function (f, i) { tone({ freq: f, to: f * 0.7, dur: 0.08, vol: 0.1, type: 'square', delay: i * 0.06 }); }); });
  SA.Sound.register('ta_wind', function () { tone({ freq: 700, to: 420, dur: 0.9, vol: 0.05, type: 'sine' }); });
  SA.Sound.register('ta_rose', function () { [659, 880, 1175, 1568].forEach(function (f, i) { tone({ freq: f, dur: 0.22, vol: 0.12, delay: i * 0.08, type: 'sine' }); }); });
  SA.Sound.register('ta_honey', function () { [392, 330, 262].forEach(function (f, i) { tone({ freq: f, to: f * 0.9, dur: 0.3, vol: 0.14, delay: i * 0.1, type: 'triangle' }); }); });
  SA.Sound.register('ta_grapes', function () { [523, 659, 784, 659, 1047].forEach(function (f, i) { tone({ freq: f, dur: 0.12, vol: 0.13, delay: i * 0.05, type: 'triangle' }); }); });
  SA.Sound.register('ta_baboon', function () { [520, 760, 520].forEach(function (f, i) { tone({ freq: f, to: f * 1.2, dur: 0.07, vol: 0.1, delay: i * 0.08, type: 'square' }); }); });
  SA.Sound.register('ta_splash', function () { tone({ freq: 900, to: 200, dur: 0.25, vol: 0.12, type: 'sine' }); tone({ freq: 1400, to: 500, dur: 0.15, vol: 0.06, type: 'triangle', delay: 0.03 }); });

  // الطائف: ريفية هادئة بمقام بياتي خفيف
  SA.Music.song('taif', {
    bpm: 84, root: 196, scale: [0, 2, 3, 5, 7, 8, 10],
    bars: 8, chords: [0, 3, 0, 4, 5, 3, 4, 0],
    drone: { vol: 0.11, type: 'sine' },
    lead: { vol: 0.15, type: 'sine', decay: 0.55, octave: 1, seed: 1401, echo: 0.35, density: [0.8, 0.2, 0.5, 0.2, 0.7, 0.2, 0.5, 0.3] },
    drum: { vol: 0.14, pattern: 'D...T...' }
  });
  // الهدا: جبلية استكشافية، أوسع وأبطأ
  SA.Music.song('hada', {
    bpm: 76, root: 174.61, scale: [0, 2, 4, 5, 7, 9, 11],
    bars: 8, chords: [0, 4, 5, 3, 0, 4, 3, 4],
    drone: { vol: 0.14, type: 'triangle' },
    lead: { vol: 0.14, type: 'triangle', decay: 0.7, octave: 1, seed: 1502, echo: 0.45, density: [0.7, 0.1, 0.4, 0.1, 0.6, 0.1, 0.4, 0.2] },
    drum: { vol: 0.12, pattern: 'D.....T.' }
  });
  // الشفا: بساتين ومياه جارية، أخف وأسرع قليلًا
  SA.Music.song('shafa', {
    bpm: 96, root: 220, scale: [0, 2, 4, 7, 9],
    bars: 8, chords: [0, 2, 3, 0, 4, 2, 3, 0],
    drone: { vol: 0.1, type: 'sine' },
    lead: { vol: 0.15, type: 'triangle', decay: 0.4, octave: 1, seed: 1603, echo: 0.25, density: [0.9, 0.3, 0.6, 0.3, 0.9, 0.3, 0.6, 0.4] },
    drum: { vol: 0.16, pattern: 'D.T.D.T.' }
  });
})();
