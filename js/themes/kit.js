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
  return { rng: rng, lowRes: lowRes, px: px, sky: sky, shadow: shadow, TAU: Math.PI * 2 };
})();
