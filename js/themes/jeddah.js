/*
  هوية «جدة» (عالم مكة المكرمة) — مرحلتان:
    jeddah_balad  جدة البلد: بيوت الحجر المنقبي البيضاء برواشين ملونة مزخرفة، أبواب خشبية، فوانيس، أسواق.
                  مدينة جميلة وحيوية: لا طوب يتساقط ولا مبانٍ تنهار. التحدي: دِرف رواشين تنفتح وتنغلق بتوقيت،
                  وبراميل خشبية تتدحرج في الأزقة.
                  العنصر: مهفّة الخوص — «اندفاع»: بعد قفزتيك اضغط القفز مرة ثالثة لتندفع أفقيًا في الهواء. الوسام: «ابن البلد».
    jeddah_sea    عروس البحر الأحمر: الكورنيش ونافورة الملك فهد في الخلفية، وتحت الماء شعاب مرجانية وأسماك ملونة.
                  سباحة وغوص (وحدة water) مع تيارات وأعمدة فقاعات وقناديل بحر وقنافذ بحر.
                  العنصر: صدفة البحر الأحمر — «الدلفين»: سباحة أسرع ونفَس لا ينفد وقفزة أعلى من الماء. الوسام: «غوّاص البحر الأحمر».
  عنصر الشفاء في جدة: خبز التميس.
*/
window.SA = window.SA || {};

(function () {
  'use strict';
  var K = SA.ThemeKit, px = K.px, lowRes = K.lowRes, TAU = K.TAU;
  var ROSHAN = ['#2a7a5a', '#7a4a28', '#2a5a8a', '#8a2a2a', '#5a6a2a'];

  // بيت جداوي: حجر منقبي أبيض، أشرطة خشب أفقية، رواشين ملونة
  function balad(c, x, base, w, hgt, r) {
    px(c, '#ece4d2', x, base - hgt, w, hgt); px(c, '#f8f2e4', x, base - hgt, w, 2);
    for (var y = base - hgt + 9; y < base; y += 10) px(c, '#b8a080', x, y, w, 1); // أحزمة خشبية بين المداميك
    var col = ROSHAN[Math.floor(r() * ROSHAN.length)];
    for (var ry = base - hgt + 4; ry < base - 14; ry += 18) {
      var rw = Math.max(6, Math.floor(w * 0.55)), rx = x + Math.floor((w - rw) / 2);
      px(c, col, rx, ry, rw, 12); px(c, '#f2e6c0', rx, ry, rw, 1);
      for (var j = rx + 1; j < rx + rw - 1; j += 2) px(c, 'rgba(0,0,0,0.35)', j, ry + 2, 1, 8);
      px(c, col, rx - 1, ry + 12, rw + 2, 2);
    }
    px(c, '#6a4024', x + Math.floor(w / 2) - 3, base - 10, 6, 10); px(c, '#c9a35a', x + Math.floor(w / 2) - 3, base - 10, 6, 1);
  }

  function art(scene) {
    /* ---------- جدة البلد ---------- */
    K.sky(scene, 'jd_sky', [[0, '#4a9ad8'], [0.55, '#a8d0ea'], [0.85, '#f2ead6'], [1, '#f6e6c8']]);
    lowRes(scene, 'jd_far', 240, 80, 4, function (c, w, h) { // صفوف بيوت عالية بعيدة
      var r = K.rng(91);
      for (var x = 0; x < w; x += 14) { var hh = 30 + Math.floor(r() * 30); px(c, '#d8d0bc', x, h - hh, 13, hh); px(c, '#c0b6a0', x + 4, h - hh + 6, 5, hh - 10); }
    });
    lowRes(scene, 'jd_mid', 320, 100, 3, function (c, w, h) {
      var r = K.rng(93);
      for (var x = 0; x < w; x += 34) balad(c, x, 100, 30, 56 + Math.floor(r() * 30), r);
      for (var f = 12; f < w; f += 46) { px(c, '#3a2a1a', f, 52, 1, 6); px(c, '#ffd27a', f - 2, 58, 5, 6); px(c, '#fff3c4', f - 1, 59, 2, 3); } // فوانيس معلّقة
    });
    lowRes(scene, 'jd_top', 16, 16, 2, function (c) { // بلاط حجري ممهّد في الأزقة
      px(c, '#c8b898', 0, 0, 16, 16); px(c, '#e2d6b8', 0, 0, 16, 2); px(c, '#a8987a', 0, 7, 16, 1); px(c, '#a8987a', 5, 2, 1, 5); px(c, '#a8987a', 12, 8, 1, 8);
    });
    lowRes(scene, 'jd_fill', 16, 16, 2, function (c) { px(c, '#a8987a', 0, 0, 16, 16); px(c, '#968668', 0, 5, 16, 1); px(c, '#968668', 0, 11, 16, 1); px(c, '#968668', 8, 0, 1, 5); px(c, '#968668', 3, 6, 1, 5); });
    lowRes(scene, 'jd_coral', 16, 16, 2, function (c) { // الحجر المنقبي الأبيض مع حزام خشبي
      px(c, '#ece4d2', 0, 0, 16, 16); px(c, '#f8f2e4', 0, 0, 16, 2); px(c, '#b8a080', 0, 12, 16, 2);
      [[3, 4], [9, 6], [6, 9], [12, 3]].forEach(function (q) { px(c, '#d8ceb8', q[0], q[1], 2, 1); });
    });
    lowRes(scene, 'jd_roshan', 16, 8, 2, function (c) { // روشان بارز يُقفز إليه من تحت
      px(c, '#2a7a5a', 0, 0, 16, 2); px(c, '#f2e6c0', 0, 0, 16, 1); for (var x = 1; x < 16; x += 2) px(c, '#1e5a40', x, 2, 1, 4); px(c, '#2a7a5a', 0, 6, 16, 2);
    });
    lowRes(scene, 'jd_shutter', 16, 8, 2, function (c) { // دِرفة روشان خشبية تنفتح وتنغلق
      px(c, '#7a4a28', 0, 0, 16, 8); px(c, '#9a6a3e', 1, 1, 14, 2); for (var x = 2; x < 15; x += 3) px(c, '#5a3418', x, 3, 2, 4); px(c, '#c9a35a', 7, 1, 2, 1);
    });
    lowRes(scene, 'jd_fence', 16, 16, 2, function (c) { // سياج حديدي مدبب (رؤوس فضية لامعة بحدّ أسود واضح على أي خلفية)
      px(c, '#1c140c', 0, 11, 16, 5); px(c, '#c0392b', 0, 12, 16, 2); px(c, '#ffd27a', 0, 12, 16, 1); // قاعدة حمراء تحذيرية
      [2, 6, 10, 14].forEach(function (x) {
        px(c, '#1c140c', x - 1, 4, 3, 8);                 // ساق بحدّ أسود
        px(c, '#d8dce4', x, 5, 1, 6);                     // ساق فضي
        for (var y = 0; y < 5; y++) { var hw = y < 2 ? 0 : 1; px(c, '#1c140c', x - hw - 1, y, hw * 2 + 3, 1); px(c, y === 0 ? '#ffffff' : '#f2f4f8', x - hw, y, hw * 2 + 1, 1); }
        px(c, '#c0392b', x, 0, 1, 1);                     // طرف أحمر
      });
    });
    lowRes(scene, 'jd_plank', 32, 8, 2, function (c) { px(c, '#5a3418', 0, 0, 32, 8); px(c, '#8a5a32', 1, 1, 30, 4); px(c, '#2a7a5a', 0, 6, 32, 2); });
    function barrel(c, f) { // برميل خشبي يتدحرج (ليس حيوانًا)
      for (var y = 0; y < 16; y++) for (var x = 0; x < 16; x++) { var d = Math.hypot(x - 7.5, y - 8.5); if (d < 6.5) px(c, d > 5.3 ? '#3a2410' : '#9a6a3e', x, y); }
      var a = f * Math.PI / 4;
      for (var k = -5; k <= 5; k++) { px(c, '#5a3418', 7.5 + Math.cos(a) * k, 8.5 + Math.sin(a) * k); px(c, '#5a3418', 7.5 - Math.sin(a) * k, 8.5 + Math.cos(a) * k); }
      px(c, '#8a8a90', 7, 8, 2, 2);
    }
    lowRes(scene, 'jd_barrel1', 16, 16, 2, function (c) { barrel(c, 0); });
    lowRes(scene, 'jd_barrel2', 16, 16, 2, function (c) { barrel(c, 1); });
    lowRes(scene, 'jd_fan', 14, 14, 2, function (c) { // مهفّة خوص
      for (var y = 0; y < 10; y++) for (var x = 0; x < 12; x++) { var d = Math.hypot(x - 6, y - 5.5); if (d < 5.6) px(c, (x + y) % 3 ? '#d8b860' : '#b8903a', x + 1, y); }
      px(c, '#c0392b', 3, 4, 8, 1); px(c, '#2a7a5a', 3, 6, 8, 1); px(c, '#6a4020', 6, 10, 2, 4);
    });
    lowRes(scene, 'jd_gust', 6, 3, 2, function (c) { px(c, 'rgba(255,255,255,0.9)', 0, 1, 6, 1); px(c, 'rgba(220,240,255,0.8)', 2, 0, 3, 1); });
    lowRes(scene, 'jd_ring', 26, 30, 2, function (c) { for (var y = 0; y < 30; y++) for (var x = 0; x < 26; x++) { var d = Math.sqrt(Math.pow((x - 12.5) / 12.5, 2) + Math.pow((y - 14.5) / 14.5, 2)); if (d <= 1 && d > 0.86 && (x + y) % 3) px(c, '#e8d080', x, y); } });
    lowRes(scene, 'jd_tamees', 14, 10, 2, function (c) { // خبز التميس (الشفاء)
      for (var y = 0; y < 9; y++) for (var x = 0; x < 14; x++) { var d = Math.hypot((x - 6.5) / 6.5, (y - 4.5) / 4.5); if (d < 1) px(c, d > 0.8 ? '#8a5020' : ((x + y) % 4 ? '#d8a050' : '#e8c070'), x, y); }
      [[4, 3], [8, 5], [6, 6], [10, 3]].forEach(function (q) { px(c, '#fff2c8', q[0], q[1]); });
    });
    lowRes(scene, 'jd_lantern', 12, 22, 3, function (c) { px(c, '#2a2a30', 5, 0, 2, 3); px(c, '#3a2a1a', 1, 3, 10, 2); px(c, '#ffd27a', 2, 5, 8, 11); px(c, '#fff3c4', 4, 7, 3, 6); for (var y = 6; y < 16; y += 3) px(c, '#2a7a5a', 2, y, 8, 1); px(c, '#3a2a1a', 1, 16, 10, 2); px(c, '#3a2a1a', 3, 18, 6, 4); });
    lowRes(scene, 'jd_stall', 30, 24, 3, function (c) { // بسطة سوق (فول، بليلة، أقمشة)
      px(c, '#6a4024', 2, 12, 26, 12); px(c, '#8a5a32', 3, 12, 24, 2);
      px(c, '#b8733a', 5, 7, 6, 6); px(c, '#d89050', 6, 7, 4, 2); px(c, '#2a5a8a', 14, 8, 5, 5); px(c, '#c0392b', 21, 8, 5, 5);
      for (var x = 0; x < 30; x++) px(c, (x >> 2) % 2 ? '#2a7a5a' : '#f2e8d0', x, 0, 1, 4);
    });
    lowRes(scene, 'jd_cloth', 16, 16, 2, function (c) { // أقمشة السوق المعلّقة على حبل (تخفي ممرًا جانبيًا)
      var cols = [['#b8322a', '#d8584a'], ['#2a6a52', '#3f8a6a'], ['#c8962a', '#e0b84a']];
      px(c, '#5a3418', 0, 0, 16, 1);
      for (var k = 0; k < 3; k++) {
        var x0 = 1 + k * 5, cc = cols[k];
        for (var y = 1; y < 15; y++) { var wv = Math.round(Math.sin(y / 3 + k) * 0.6); px(c, cc[0], x0 + wv, y, 4, 1); px(c, cc[1], x0 + wv, y, 1, 1); }
        px(c, '#f2e6c0', x0, 6, 4, 1); px(c, '#f2e6c0', x0, 11, 4, 1);
        px(c, cc[0], x0, 15, 1, 1); px(c, cc[0], x0 + 2, 15, 1, 1);
      }
    });
    lowRes(scene, 'jd_door', 16, 26, 3, function (c) { px(c, '#4a2a14', 0, 0, 16, 26); px(c, '#7a4a28', 2, 2, 12, 24); px(c, '#5a3418', 7, 2, 2, 24); for (var y = 5; y < 24; y += 5) { px(c, '#c9a35a', 3, y, 3, 1); px(c, '#c9a35a', 10, y, 3, 1); } px(c, '#2a7a5a', 0, 0, 16, 2); });
    lowRes(scene, 'jd_gate', 60, 64, 3, function (c) { // باب تاريخي لسور البلد (بوابة النهاية)
      px(c, '#ece4d2', 2, 10, 56, 54); px(c, '#f8f2e4', 0, 8, 60, 3);
      for (var k = 2; k < 58; k += 6) px(c, '#f8f2e4', k, 2, 3, 6);
      for (var y = 0; y < 38; y++) { var hw = y < 12 ? Math.round(12 * Math.sqrt(Math.max(0, 1 - Math.pow((12 - y) / 12, 2)))) : 12; px(c, '#4a2a14', 30 - hw, 26 + y, hw * 2, 1); }
      px(c, '#7a4a28', 20, 38, 20, 26); px(c, '#4a2a14', 29, 38, 2, 26); for (var yy = 42; yy < 62; yy += 5) px(c, '#c9a35a', 21, yy, 18, 1);
      px(c, '#2a7a5a', 8, 16, 10, 14); px(c, '#2a7a5a', 42, 16, 10, 14);
    });

    /* ---------- عروس البحر الأحمر ---------- */
    K.sky(scene, 'jd_sea_sky', [[0, '#2a8ad8'], [0.55, '#8ccaf0'], [0.85, '#e8f4f6'], [1, '#e8f4f6']]);
    lowRes(scene, 'jd_fountain', 240, 80, 4, function (c, w, h) { // الأفق: النافورة والكورنيش
      px(c, '#1f8ab0', 0, h - 12, w, 12); px(c, '#4fb8d8', 0, h - 12, w, 1);
      var fx = 150;
      for (var y = 4; y < h - 12; y++) { var spread = Math.max(1, Math.round((h - 12 - y) * 0.03 + (y < 14 ? (14 - y) * 0.5 : 0))); px(c, 'rgba(255,255,255,0.85)', fx - spread, y, spread * 2 + 1, 1); }
      for (var s2 = 0; s2 < 14; s2++) px(c, 'rgba(255,255,255,0.6)', fx - 8 + s2 + Math.round(Math.sin(s2) * 2), 6 + (s2 % 4), 1, 1);
      var r = K.rng(95); for (var x = 0; x < 110; x += 7) { var hh = 8 + Math.floor(r() * 14); px(c, '#b8c4cc', x, h - 12 - hh, 6, hh); }
    });
    lowRes(scene, 'jd_corniche', 320, 100, 3, function (c, w, h) { // ممشى الكورنيش بالنخيل والمصابيح
      px(c, '#d8c8a8', 0, 84, w, 16); px(c, '#e8dcc0', 0, 84, w, 2);
      for (var x = 10; x < w; x += 40) { px(c, '#6a5a3a', x, 50, 2, 34); px(c, '#2f7a3a', x - 8, 48, 18, 3); px(c, '#3f9a45', x - 5, 46, 12, 2); }
      for (var l = 30; l < w; l += 40) { px(c, '#3a3a40', l, 62, 1, 22); px(c, '#ffffff', l - 2, 60, 5, 2); }
    });
    lowRes(scene, 'jd_sea_top', 16, 16, 2, function (c) { // بلاط الكورنيش
      px(c, '#d8c8a8', 0, 0, 16, 16); px(c, '#c0392b', 0, 0, 16, 2); px(c, '#e8dcc0', 0, 2, 16, 1); px(c, '#b8a888', 7, 3, 1, 13); px(c, '#b8a888', 0, 9, 16, 1);
    });
    lowRes(scene, 'jd_sand', 16, 16, 2, function (c) { // رمل القاع
      px(c, '#d8c088', 0, 0, 16, 16); px(c, '#e8d4a0', 0, 0, 16, 2); var r = K.rng(97); for (var i = 0; i < 12; i++) px(c, r() < 0.5 ? '#c0a870' : '#f2e2b4', Math.floor(r() * 16), 2 + Math.floor(r() * 14));
    });
    lowRes(scene, 'jd_reef', 16, 16, 2, function (c) { // صخر مرجاني ملوّن (منصات تحت الماء)
      px(c, '#b87a6a', 0, 0, 16, 16); px(c, '#e8907a', 0, 0, 16, 3);
      [[2, 1, '#f2c040'], [7, 0, '#9a4ac0'], [12, 1, '#4ac0a0'], [4, 6, '#e8607a'], [10, 9, '#f2c040']].forEach(function (q) { px(c, q[2], q[0], q[1], 3, 2); });
      px(c, '#9a5a4a', 0, 12, 16, 1);
    });
    lowRes(scene, 'jd_wave', 16, 6, 2, function (c) { for (var x = 0; x < 16; x++) { var y = 2 + Math.round(Math.sin(x / 16 * TAU) * 1.5); px(c, '#8ce8f0', x, y, 1, 3); px(c, '#ffffff', x, y, 1, 1); } });
    lowRes(scene, 'jd_urchin', 16, 16, 2, function (c) { // قنفذ بحر: جسم وردي فاقع وأشواك بيضاء بحدّ أسود (واضح على الماء الأزرق)
      for (var a = 0; a < 12; a++) { var ang = Math.PI + a * Math.PI / 11; for (var k = 3; k < 8; k++) { px(c, '#1c140c', 8 + Math.cos(ang) * k - 0.5, 12 + Math.sin(ang) * k - 0.5, 2, 2); } }
      for (var a2 = 0; a2 < 12; a2++) { var an = Math.PI + a2 * Math.PI / 11; for (var k2 = 3; k2 < 7; k2++) px(c, k2 === 6 ? '#ffffff' : '#ffd0f0', 8 + Math.cos(an) * k2, 12 + Math.sin(an) * k2); }
      for (var y = 8; y < 16; y++) for (var x = 3; x < 14; x++) if (Math.hypot(x - 8, (y - 12) * 1.3) < 4.6) px(c, Math.hypot(x - 8, (y - 12) * 1.3) > 3.6 ? '#1c140c' : '#e0307a', x, y);
      px(c, '#ff8ac0', 6, 10, 2, 1);
    });
    lowRes(scene, 'jd_jelly', 14, 16, 2, function (c) { // قنديل بحر
      for (var y = 0; y < 8; y++) for (var x = 0; x < 14; x++) { var d = Math.hypot((x - 6.5) / 6.5, (y - 7) / 7); if (d < 1) px(c, d > 0.8 ? '#e070c0' : 'rgba(255,170,230,0.85)', x, y); }
      for (var t = 2; t < 13; t += 3) for (var y2 = 8; y2 < 16; y2++) px(c, '#f0a0d8', t + ((y2 >> 1) % 2), y2);
      px(c, '#ffffff', 4, 3, 2, 1);
    });
    lowRes(scene, 'jd_bubble', 5, 5, 2, function (c) { px(c, 'rgba(220,250,255,0.9)', 1, 0, 3, 1); px(c, 'rgba(220,250,255,0.9)', 0, 1, 1, 3); px(c, 'rgba(220,250,255,0.9)', 4, 1, 1, 3); px(c, 'rgba(220,250,255,0.9)', 1, 4, 3, 1); px(c, '#ffffff', 1, 1, 1, 1); });
    lowRes(scene, 'jd_raft', 32, 8, 2, function (c) { px(c, '#6a4a2a', 0, 1, 32, 7); for (var x = 0; x < 32; x += 6) px(c, '#9a6e3e', x + 1, 1, 4, 6); px(c, '#3a2410', 0, 4, 32, 1); });
    lowRes(scene, 'jd_coral1', 26, 24, 3, function (c) { // مرجان متفرع
      function br(x, y, len, ang, col) { for (var i = 0; i < len; i++) { px(c, col, x, y, 2, 2); x += Math.cos(ang); y -= Math.sin(ang); } return [x, y]; }
      var a = br(12, 23, 10, Math.PI / 2, '#e8607a'); br(a[0], a[1], 7, 2.2, '#e8607a'); br(a[0], a[1], 7, 0.9, '#f07a90'); br(12, 16, 7, 2.6, '#e8607a'); br(13, 14, 8, 0.6, '#f07a90');
    });
    lowRes(scene, 'jd_coral2', 26, 20, 3, function (c) { // مرجان دماغي وإسفنج
      for (var y = 0; y < 12; y++) for (var x = 0; x < 16; x++) { var d = Math.hypot((x - 8) / 8, (y - 12) / 10); if (d < 1) px(c, (x + y) % 3 ? '#f2c040' : '#d89a20', x, y + 8); }
      px(c, '#9a4ac0', 18, 6, 4, 14); px(c, '#b86ae0', 19, 6, 2, 2); px(c, '#4ac0a0', 22, 10, 3, 10);
    });
    lowRes(scene, 'jd_weed', 10, 28, 3, function (c) { for (var y = 0; y < 28; y++) { var x = 4 + Math.round(Math.sin(y / 4) * 2); px(c, y % 7 === 0 ? '#5aba6a' : '#2f8a4a', x, y, 2, 1); } });
    lowRes(scene, 'jd_fish1', 12, 8, 2, function (c) { px(c, '#f2a020', 2, 2, 7, 4); px(c, '#ffffff', 4, 2, 1, 4); px(c, '#ffffff', 7, 2, 1, 4); px(c, '#f2a020', 9, 1, 3, 6); px(c, '#1c140c', 3, 3, 1, 1); });
    lowRes(scene, 'jd_fish2', 12, 8, 2, function (c) { px(c, '#3a8ae0', 2, 2, 7, 4); px(c, '#f2e040', 2, 4, 7, 1); px(c, '#3a8ae0', 9, 1, 3, 6); px(c, '#1c140c', 3, 3, 1, 1); });
    lowRes(scene, 'jd_shell', 12, 12, 2, function (c) { // صدفة البحر الأحمر
      for (var y = 0; y < 10; y++) for (var x = 0; x < 12; x++) { var d = Math.hypot((x - 6) / 6, (y - 9) / 9); if (d < 1 && y < 10) px(c, (Math.round(Math.atan2(9 - y, x - 6) * 4)) % 2 ? '#f2b0a0' : '#ffd8c8', x, y + 1); }
      px(c, '#c87a6a', 4, 10, 4, 2); px(c, '#ffffff', 5, 3, 1, 1);
    });
    lowRes(scene, 'jd_sring', 26, 30, 2, function (c) { for (var y = 0; y < 30; y++) for (var x = 0; x < 26; x++) { var d = Math.sqrt(Math.pow((x - 12.5) / 12.5, 2) + Math.pow((y - 14.5) / 14.5, 2)); if (d <= 1 && d > 0.86 && (x + y) % 3) px(c, '#8ce8f0', x, y); } });
    lowRes(scene, 'jd_buoy', 14, 20, 3, function (c) { px(c, '#c0392b', 3, 4, 8, 12); px(c, '#ffffff', 3, 8, 8, 3); px(c, '#3a3a40', 6, 0, 2, 4); px(c, '#3a3a40', 2, 16, 10, 2); });
    lowRes(scene, 'jd_pier', 60, 64, 3, function (c) { // منصة النافورة/المرسى (بوابة النهاية)
      px(c, '#e8dcc0', 2, 30, 56, 34); px(c, '#c0392b', 0, 26, 60, 5); px(c, '#ffffff', 0, 26, 60, 1);
      for (var x = 6; x < 56; x += 12) { px(c, '#8ac8e0', x, 36, 7, 10); }
      px(c, '#b8a888', 22, 48, 16, 16); px(c, '#6a5a4a', 29, 48, 2, 16);
      for (var y = 0; y < 24; y++) px(c, 'rgba(255,255,255,0.8)', 29 - Math.round(y * 0.1), 2 + y, 2 + Math.round(y * 0.2), 1);
    });
  }

  // أسماك ملوّنة تسبح في الماء (حياة في المشهد فقط)
  function seaAmbient(scene) {
    var waters = scene.L.water || [], T = SA.TILE;
    waters.forEach(function (w, wi) {
      for (var i = 0; i < Math.max(2, Math.floor((w.to - w.from) / 10)); i++) {
        var x0 = (w.from + 2 + Math.random() * (w.to - w.from - 4)) * T, y0 = (w.surface + 2 + Math.random() * 6) * T;
        var f = scene.add.image(x0, y0, Math.random() < 0.5 ? 'jd_fish1' : 'jd_fish2').setDepth(10).setAlpha(0.9);
        var dx = (60 + Math.random() * 90) * (Math.random() < 0.5 ? -1 : 1);
        f.setFlipX(dx > 0);
        scene.tweens.add({ targets: f, x: x0 + dx, y: y0 + (Math.random() - 0.5) * 30, duration: 2600 + Math.random() * 1800, yoyo: true, repeat: -1, ease: 'Sine.inOut', onYoyo: function () { f.setFlipX(!f.flipX); }, onRepeat: function () { f.setFlipX(!f.flipX); } });
      }
    });
  }

  var heal = { key: 'jd_tamees', gain: 'خبز تميس! قلب إضافي', full: 'خبز تميس حار!' };
  var baladTheme = {
    id: 'jeddah_balad', name: 'جدة البلد', art: art,
    sky: 'jd_sky',
    layers: [{ key: 'jd_far', y: 170, h: 320, factor: 0.14 }, { key: 'jd_mid', y: 186, h: 300, factor: 0.34 }],
    ground: 0xa8987a,
    tiles: { top: 'jd_top', fill: 'jd_fill', block: 'jd_coral', beam: 'jd_roshan', shutter: 'jd_shutter', crumble: 'jd_shutter', spikes: 'jd_fence', plank: 'jd_plank', lift: 'jd_plank', foliage: 'jd_cloth' },
    pit: [0x6a5a48, 0x4a3e32, 0x2a221c],
    finish: 'jd_gate', checkpoint: { base: 'jd_lantern', beacon: true },
    enemy: { frames: ['jd_barrel1', 'jd_barrel2'], body: [24, 24, 4, 7], rate: 8 },
    heal: heal,
    relic: {
      key: 'jd_fan', shieldKey: 'jd_ring', glow: 0xe8d080, effect: 'dash', duration: 10, auraKey: 'jd_gust',
      name: 'مهفّة الخوص', bonus: 300, badge: 'ابن البلد',
      effectText: 'اندفاع: بعد القفزتين اضغط القفز مرة ثالثة لتندفع للأمام في الهواء (10 ثوانٍ)',
      badgeText: 'جمعت مهفّات الخوص الثلاث! وسام «ابن البلد»',
      sound: 'jd_fan'
    },
    sounds: { shutter: 'jd_shutter', dash: 'jd_dash' },
    music: 'balad'
  };
  SA.Themes.register(baladTheme);
  SA.Themes.register(Object.assign({}, baladTheme, {
    id: 'jeddah_sea', name: 'عروس البحر الأحمر', ambient: seaAmbient,
    sky: 'jd_sea_sky',
    layers: [{ key: 'jd_fountain', y: 120, h: 320, factor: 0.08 }, { key: 'jd_corniche', y: 196, h: 300, factor: 0.3 }],
    ground: 0xd8c8a8,
    tiles: { top: 'jd_sea_top', fill: 'jd_fill', block: 'jd_reef', beam: 'jd_raft', crumble: 'jd_reef', spikes: 'jd_urchin', plank: 'jd_raft', lift: 'jd_raft', water: 'jd_wave', jelly: 'jd_jelly', bubble: 'jd_bubble', floater: 'jd_raft' },
    waterColor: 0x2ab0c8, waterDeep: 0x0a5a8a,
    pit: [0x2ab0c8, 0x1a7aa0, 0x0a4a70],
    finish: 'jd_pier', checkpoint: { base: 'jd_buoy', beacon: true },
    enemy: null,
    relic: {
      key: 'jd_shell', shieldKey: 'jd_sring', glow: 0x8ce8f0, effect: 'dolphin', duration: 12, auraKey: 'jd_bubble',
      name: 'صدفة البحر الأحمر', bonus: 300, badge: 'غوّاص البحر الأحمر',
      effectText: 'الدلفين: سباحة أسرع ونفَس لا ينفد وقفزة أعلى من الماء (12 ثانية)',
      badgeText: 'جمعت أصداف البحر الأحمر الثلاث! وسام «غوّاص البحر الأحمر»',
      sound: 'jd_shell'
    },
    sounds: { splash: 'jd_splash' },
    breathText: 'اطلع للسطح خذ نفَس!',
    music: 'redsea'
  }));

  var tone = SA.Sound.tone;
  SA.Sound.register('jd_shutter', function () { tone({ freq: 180, to: 120, dur: 0.08, vol: 0.1, type: 'square' }); tone({ freq: 260, to: 200, dur: 0.06, vol: 0.07, type: 'square', delay: 0.08 }); });
  SA.Sound.register('jd_dash', function () { tone({ freq: 900, to: 300, dur: 0.25, vol: 0.1, type: 'sawtooth' }); });
  SA.Sound.register('jd_fan', function () { [440, 554, 659, 880].forEach(function (f, i) { tone({ freq: f, dur: 0.15, vol: 0.13, delay: i * 0.06, type: 'triangle' }); }); });
  SA.Sound.register('jd_shell', function () { [784, 988, 1175, 1568].forEach(function (f, i) { tone({ freq: f, dur: 0.25, vol: 0.11, delay: i * 0.08, type: 'sine' }); }); });
  SA.Sound.register('jd_splash', function () { tone({ freq: 1100, to: 180, dur: 0.3, vol: 0.12, type: 'sine' }); tone({ freq: 1600, to: 600, dur: 0.15, vol: 0.06, type: 'triangle', delay: 0.04 }); });
  // جدة البلد: طابع حجازي تراثي (مقام حجاز، إيقاع مرح)
  SA.Music.song('balad', {
    bpm: 104, root: 196, scale: [0, 1, 4, 5, 7, 8, 10],
    bars: 8, chords: [0, 3, 0, 4, 3, 0, 4, 0],
    drone: { vol: 0.12, type: 'triangle' },
    lead: { vol: 0.16, type: 'square', decay: 0.3, octave: 1, seed: 1805, echo: 0.2, density: [0.9, 0.4, 0.7, 0.4, 0.9, 0.4, 0.7, 0.5] },
    drum: { vol: 0.2, pattern: 'D.TD.TT.' }
  });
  // البحر الأحمر: بحرية استكشافية، هادئة وعميقة
  SA.Music.song('redsea', {
    bpm: 80, root: 146.83, scale: [0, 2, 4, 6, 7, 9, 11],
    bars: 8, chords: [0, 5, 3, 4, 0, 5, 1, 4],
    drone: { vol: 0.14, type: 'sine' },
    lead: { vol: 0.13, type: 'sine', decay: 0.9, octave: 1, seed: 1906, echo: 0.5, density: [0.7, 0.2, 0.4, 0.2, 0.6, 0.2, 0.4, 0.2] },
    drum: { vol: 0.08, pattern: 'D...D...' }
  });
})();
