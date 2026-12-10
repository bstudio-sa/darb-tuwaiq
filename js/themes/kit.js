/* أدوات رسم مشتركة لملفات هوية العوالم (Pixel Art بالكود) */
window.SA = window.SA || {};
SA.ThemeKit = (function () {
  'use strict';
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = Math.imul(a ^ (a >>> 15), a | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  // يرسم على لوحة صغيرة ثم يكبّرها بدون تنعيم (بكسلات حادة)
  function lowRes(scene, key, w, h, scale, draw) {
    if (scene.textures.exists(key)) return;
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    var tex = scene.textures.createCanvas(key, w * scale, h * scale);
    var tc = tex.getContext();
    tc.imageSmoothingEnabled = false;
    tc.drawImage(c, 0, 0, w * scale, h * scale);
    tex.refresh();
  }
  function px(c, color, x, y, w, h) { c.fillStyle = color; c.fillRect(Math.round(x), Math.round(y), w || 1, h || 1); }
  function sky(scene, key, stops) {
    if (scene.textures.exists(key)) return;
    var t = scene.textures.createCanvas(key, 8, 544), ctx = t.getContext();
    var g = ctx.createLinearGradient(0, 0, 0, 544);
    stops.forEach(function (s) { g.addColorStop(s[0], s[1]); });
    ctx.fillStyle = g; ctx.fillRect(0, 0, 8, 544); t.refresh();
  }
  function shadow(scene, key) { lowRes(scene, key, 16, 4, 2, function (c) { px(c, 'rgba(60,30,10,0.55)', 2, 1, 12, 2); px(c, 'rgba(60,30,10,0.35)', 0, 2, 16, 1); }); }
  // سلطعون الساحل: عدو مشترك لعوالم الخليج (qt_crab1 / qt_crab2)
  function crabs(scene) {
    function crab(c, step) {
      px(c, '#7a1e14', 4, 5, 10, 5); px(c, '#d4442a', 5, 5, 8, 4); px(c, '#ef7a52', 6, 5, 3, 1);
      px(c, '#1c1410', 6, 3, 1, 2); px(c, '#1c1410', 11, 3, 1, 2); px(c, '#ffffff', 6, 3, 1, 1); px(c, '#ffffff', 11, 3, 1, 1);
      px(c, '#d4442a', 1, 3 - step, 3, 3); px(c, '#d4442a', 14, 3 - step, 3, 3); px(c, '#7a1e14', 1, 2 - step, 1, 1); px(c, '#7a1e14', 16, 2 - step, 1, 1);
      [[4, 10], [6, 11], [11, 11], [13, 10]].forEach(function (l, i) { px(c, '#7a1e14', l[0] + (i % 2 ? step : -step), l[1], 1, 2); });
    }
    lowRes(scene, 'qt_crab1', 18, 13, 2, function (c) { crab(c, 0); });
    lowRes(scene, 'qt_crab2', 18, 13, 2, function (c) { crab(c, 1); });
  }
  // صف أشواك واضح على أي خلفية: حدّ أسود، جسم فاتح، طرف أحمر، وقاعدة داكنة بخط لوني
  function thorns(c, fill, tipHi, base, band) {
    px(c, '#1c140c', 0, 11, 16, 5); px(c, base, 1, 12, 14, 3); if (band) px(c, band, 0, 11, 16, 1);
    [[1, 4], [4, 1], [7, 3], [10, 0], [13, 3]].forEach(function (t) {
      for (var y = t[1]; y < 12; y++) { var hw = Math.min(2, Math.floor((y - t[1]) / 3)); px(c, '#1c140c', t[0] - hw - 1, y, hw * 2 + 3, 1); px(c, y === t[1] ? tipHi : fill, t[0] - hw, y, hw * 2 + 1, 1); }
      px(c, '#e0303a', t[0], t[1], 1, 1);
    });
  }
  return { rng: rng, lowRes: lowRes, px: px, sky: sky, shadow: shadow, crabs: crabs, thorns: thorns, TAU: Math.PI * 2 };
})();
