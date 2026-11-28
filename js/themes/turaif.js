/*
  هوية «حي الطريف» — الدرعية التاريخية (عالم الرياض ونجد)
  ------------------------------------------------------------
  قصور وبيوت طينية نجدية بشرفات مثلثة وفتحات تهوية مثلثة، وأخشاب الأثل البارزة من الجدران،
  وأبواب خشبية مزخرفة، ونخيل وادي حنيفة. الوقت: عصر ذهبي.
  اللعب: التنقل بين الأسطح والأزقة، أخشاب بارزة يُصعد عليها، طوب طيني يتساقط من الشرفات،
  حواف أسطح متهالكة، وساقيات ماء بين البيوت.
  العنصر الخاص: دلّة القهوة النجدية — نشاط وسرعة مؤقتة. جمعها كلها = وسام «ضيف الدرعية».
*/
window.SA = window.SA || {};

(function () {
  'use strict';
  var K = SA.ThemeKit, px = K.px, lowRes = K.lowRes, TAU = K.TAU;
  var MUD = { light: '#ecc995', a: '#d9aa6f', b: '#c99559', c: '#b37f47', dark: '#8a5c31', straw: '#e8c27e', shade: '#a06d3c' };

  function mudWall(c, w, h, y0, seed) {
    var r = K.rng(seed);
    px(c, MUD.a, 0, y0, w, h - y0);
    for (var i = 0; i < w * (h - y0) / 6; i++) px(c, r() < 0.5 ? MUD.b : MUD.straw, Math.floor(r() * w), y0 + Math.floor(r() * (h - y0)), r() < 0.3 ? 2 : 1, 1);
  }

  function art(scene) {
    K.sky(scene, 'tf_sky', [[0, '#4f86c4'], [0.45, '#a9c8df'], [0.75, '#f3cf9a'], [1, '#f2b878']]);
    // البعيد: نخيل وادي حنيفة وأسوار بعيدة
    lowRes(scene, 'tf_far', 240, 70, 4, function (c, w, h) {
      var r = K.rng(9);
      for (var x = 0; x < w; x++) { var y = 44 + 2 * Math.sin(TAU * x / w * 5); px(c, '#c9a77c', x, y, 1, h - y); }
      for (var i = 0; i < 26; i++) {
        var px0 = Math.floor(r() * w), top = 22 + Math.floor(r() * 10);
        px(c, '#8a7a55', px0, top, 1, 46 - top);
        px(c, '#6f8550', px0 - 4, top - 1, 9, 1); px(c, '#6f8550', px0 - 3, top - 2, 7, 1); px(c, '#58703f', px0 - 5, top, 3, 1); px(c, '#58703f', px0 + 3, top, 3, 1);
      }
      [[30, 34, 28], [120, 36, 40], [200, 33, 24]].forEach(function (f) {
        px(c, '#c49a6c', f[0], f[1], f[2], 46 - f[1]);
        for (var k = 0; k < f[2]; k += 4) px(c, '#c49a6c', f[0] + k + 1, f[1] - 2, 2, 2);
      });
    });
    // القريب: قصور الطريف بشرفاتها المثلثة وأبراجها
    lowRes(scene, 'tf_mid', 320, 100, 3, function (c, w, h) {
      var r = K.rng(21);
      function palace(x, top, bw) {
        for (var y = top; y < h; y++) px(c, y % 7 === 0 ? '#bd8c57' : '#c99761', x, y, bw, 1);
        for (var k = 0; k < bw - 2; k += 4) { px(c, '#d7aa72', x + k + 1, top - 2, 2, 1); px(c, '#d7aa72', x + k + 1, top - 1, 3, 1); } // شرفات مثلثة
        for (var j = 0; j < 3; j++) { var wy = top + 6 + j * 9; for (var q = x + 4; q < x + bw - 4; q += 8) { px(c, '#7a5230', q, wy, 2, 1); px(c, '#7a5230', q - 1, wy + 1, 4, 1); } }
        px(c, '#e0b884', x, top, bw, 1);
      }
      function tower(x, top) {
        for (var y = top; y < h; y++) { var inset = Math.max(0, Math.floor((y - top) / 14)); px(c, '#c38f5a', x - inset, y, 8 + inset * 2, 1); }
        px(c, '#d7aa72', x, top - 2, 2, 2); px(c, '#d7aa72', x + 3, top - 2, 2, 2); px(c, '#d7aa72', x + 6, top - 2, 2, 2);
        px(c, '#7a5230', x + 3, top + 6, 2, 3);
      }
      palace(6, 44, 60); tower(72, 30); palace(90, 52, 44); palace(150, 38, 70); tower(226, 34); palace(244, 50, 54); tower(304, 40);
      for (var x2 = 0; x2 < w; x2++) px(c, '#d9b07a', x2, 86, 1, h - 86);
    });
    // البلاطات
    lowRes(scene, 'tf_top', 16, 16, 2, function (c) {
      mudWall(c, 16, 16, 0, 3);
      px(c, MUD.light, 0, 0, 16, 2); px(c, '#f5dcb0', 0, 0, 16, 1); px(c, MUD.shade, 0, 2, 16, 1);
    });
    lowRes(scene, 'tf_fill', 16, 16, 2, function (c) {
      mudWall(c, 16, 16, 0, 5);
      px(c, MUD.b, 0, 7, 16, 1); px(c, MUD.b, 0, 15, 16, 1); px(c, MUD.c, 8, 0, 1, 7); px(c, MUD.c, 3, 8, 1, 7); px(c, MUD.c, 12, 8, 1, 7);
    });
    lowRes(scene, 'tf_block', 16, 16, 2, function (c) {
      mudWall(c, 16, 16, 0, 7);
      px(c, MUD.light, 0, 0, 16, 1); px(c, MUD.dark, 0, 15, 16, 1); px(c, MUD.dark, 15, 0, 1, 16);
      px(c, '#7a5230', 6, 5, 4, 1); px(c, '#7a5230', 7, 4, 2, 1); px(c, '#7a5230', 5, 6, 6, 1); // فتحة مثلثة
    });
    lowRes(scene, 'tf_crumble', 16, 16, 2, function (c) {
      mudWall(c, 16, 16, 0, 11);
      px(c, MUD.light, 0, 0, 16, 2);
      [[2, 2], [3, 3], [3, 4], [4, 5], [10, 1], [11, 2], [11, 3], [12, 4], [6, 8], [7, 9], [7, 10]].forEach(function (q) { px(c, '#5c3a1e', q[0], q[1]); });
      px(c, MUD.dark, 0, 15, 16, 1);
    });
    // خشبة أثل بارزة: جذوع دائرية على طول المنصة
    lowRes(scene, 'tf_beam', 16, 6, 2, function (c) {
      px(c, '#6b4a2c', 0, 1, 16, 4); px(c, '#8a6238', 0, 1, 16, 1); px(c, '#4e3420', 0, 5, 16, 1);
      [1, 6, 11].forEach(function (x) { px(c, '#a37a4a', x, 2, 3, 2); px(c, '#5a3d24', x + 1, 2, 1, 1); });
    });
    lowRes(scene, 'tf_spikes', 16, 16, 2, function (c) { // جريد نخل يابس حاد
      for (var i = 0; i < 5; i++) { var x = 1 + i * 3; for (var y = 6 + (i % 2) * 2; y < 15; y++) px(c, y < 9 ? '#9a8a5a' : '#7a6a40', x + Math.round((y - 6) * 0.15 * (i % 2 ? 1 : -1)), y); }
      px(c, '#5a4a2a', 0, 15, 16, 1);
    });
    lowRes(scene, 'tf_brick', 14, 10, 2, function (c) {
      px(c, MUD.b, 0, 1, 14, 8); px(c, MUD.a, 1, 1, 12, 2); px(c, MUD.light, 1, 1, 5, 1); px(c, MUD.dark, 0, 9, 14, 1); px(c, '#7a5230', 6, 4, 1, 3); px(c, MUD.straw, 3, 5, 2, 1);
    });
    lowRes(scene, 'tf_pebble', 3, 3, 2, function (c) { px(c, MUD.b, 0, 0, 3, 3); px(c, MUD.light, 0, 0, 1, 1); });
    K.shadow(scene, 'tf_shadow');
    // زينة: باب نجدي مزخرف، جرّة فخار، نخلة صغيرة، حمام
    lowRes(scene, 'tf_door', 20, 30, 3, function (c) {
      px(c, MUD.c, 0, 0, 20, 30); px(c, '#6e4524', 3, 4, 14, 26); px(c, '#8b5a2e', 4, 5, 12, 25);
      var cols = ['#d94f3d', '#e6b84a', '#3f7fae', '#f3e5c4'];
      for (var y = 7; y < 28; y += 4) for (var x = 5; x < 15; x += 3) px(c, cols[(x + y) % 4], x, y, 2, 2); // زخارف ملوّنة
      px(c, '#3a2412', 9, 5, 2, 25); px(c, '#e6b84a', 12, 17, 1, 2);
      px(c, MUD.light, 0, 0, 20, 2); px(c, '#7a5230', 8, 1, 4, 1);
    });
    // فتحات تهوية مثلثة ونافذة صغيرة على الجدران
    lowRes(scene, 'tf_window', 16, 12, 3, function (c) {
      [[1, 3], [6, 3], [11, 3]].forEach(function (q) { px(c, '#6e4524', q[0] + 1, q[1], 2, 1); px(c, '#6e4524', q[0], q[1] + 1, 4, 1); });
      px(c, '#8a5c31', 5, 6, 6, 6); px(c, '#3a2412', 6, 7, 4, 5); px(c, '#c46a3a', 7, 8, 2, 3);
    });
    lowRes(scene, 'tf_jar', 14, 16, 3, function (c) {
      px(c, '#a5552e', 3, 4, 8, 11); px(c, '#a5552e', 2, 6, 10, 7); px(c, '#c46a3a', 4, 5, 3, 8); px(c, '#7a3a1e', 4, 15, 6, 1);
      px(c, '#a5552e', 5, 1, 4, 3); px(c, '#7a3a1e', 4, 1, 6, 1); px(c, '#e8c27e', 3, 9, 8, 1);
    });
    lowRes(scene, 'tf_dove', 10, 6, 2, function (c) {
      px(c, '#d8d6d0', 2, 2, 6, 2); px(c, '#b9b6ae', 0, 1, 3, 1); px(c, '#b9b6ae', 7, 1, 3, 1); px(c, '#8a8780', 8, 3, 2, 1); px(c, '#3a3a3a', 3, 2, 1, 1);
    });
    // بوابة النهاية: بوابة قصر سلوى بشرفاتها
    lowRes(scene, 'tf_gate', 60, 64, 3, function (c) {
      px(c, MUD.b, 4, 10, 52, 54); px(c, MUD.a, 6, 12, 48, 52);
      for (var k = 4; k < 56; k += 5) { px(c, MUD.light, k + 1, 6, 3, 4); px(c, MUD.light, k + 2, 4, 1, 2); }
      px(c, '#6e4524', 20, 30, 20, 34); px(c, '#8b5a2e', 22, 32, 16, 32);
      for (var y = 34; y < 62; y += 4) for (var x = 24; x < 36; x += 4) px(c, ['#d94f3d', '#e6b84a', '#3f7fae'][(x + y) % 3], x, y, 2, 2);
      px(c, '#3a2412', 29, 32, 2, 32);
      [12, 44].forEach(function (x) { px(c, '#7a5230', x, 20, 4, 1); px(c, '#7a5230', x + 1, 19, 2, 1); });
      px(c, '#7a5230', 0, 18, 4, 2); px(c, '#7a5230', 56, 18, 4, 2);
    });
    // الدلّة النجدية
    lowRes(scene, 'tf_dalla', 12, 14, 2, function (c) {
      px(c, '#8a5a12', 3, 5, 6, 8); px(c, '#e6b030', 4, 5, 4, 7); px(c, '#f7d36a', 4, 6, 1, 5);
      px(c, '#8a5a12', 4, 2, 4, 3); px(c, '#e6b030', 5, 2, 2, 3); px(c, '#f7d36a', 5, 0, 2, 2);   // الغطاء والقبّة
      px(c, '#8a5a12', 0, 3, 3, 1); px(c, '#e6b030', 1, 4, 2, 1); px(c, '#e6b030', 2, 5, 1, 2);  // البلبول (المصب)
      px(c, '#8a5a12', 9, 5, 2, 1); px(c, '#8a5a12', 10, 6, 1, 4); px(c, '#8a5a12', 9, 10, 2, 1); // المقبض
      px(c, '#8a5a12', 2, 13, 8, 1);
    });
    lowRes(scene, 'tf_aura', 26, 30, 2, function (c) { // أثر النشاط حول اللاعب
      for (var y = 0; y < 30; y++) for (var x = 0; x < 26; x++) {
        var d = Math.sqrt(Math.pow((x - 12.5) / 12.5, 2) + Math.pow((y - 14.5) / 14.5, 2));
        if (d <= 1 && d > 0.86) px(c, (x + y) % 2 ? '#ffd76a' : '#fff3c4', x, y);
      }
    });
  }

  // حمام يطير فوق الأسطح (حياة في المشهد، بدون تأثير على اللعب)
  function ambient(scene) {
    for (var i = 0; i < 4; i++) {
      var d = scene.add.image(0, 0, 'tf_dove').setDepth(-1).setScrollFactor(0.6, 1);
      (function fly(dv, k) {
        var y = 70 + Math.random() * 120, fromLeft = Math.random() < 0.5;
        dv.setFlipX(!fromLeft).setPosition(fromLeft ? -40 + k * 400 : SA.WIDTH * 4 + k * 300, y);
        scene.tweens.add({ targets: dv, x: dv.x + (fromLeft ? 1 : -1) * (900 + Math.random() * 600), y: y - 20 + Math.random() * 40, duration: 9000 + Math.random() * 5000, onComplete: function () { fly(dv, k); } });
      })(d, i);
    }
  }

  SA.Themes.register({
    id: 'turaif', name: 'حي الطريف', art: art, ambient: ambient,
    sky: 'tf_sky',
    layers: [{ key: 'tf_far', y: 196, h: 280, factor: 0.15 }, { key: 'tf_mid', y: 190, h: 300, factor: 0.35 }],
    ground: 0xd9b07a,
    tiles: { top: 'tf_top', fill: 'tf_fill', block: 'tf_block', crumble: 'tf_crumble', beam: 'tf_beam', spikes: 'tf_spikes', rock: 'tf_brick', shadow: 'tf_shadow', pebble: 'tf_pebble' },
    pit: [0x4f8fb0, 0x2f6a8a, 0x1c4560], // ساقيات ماء بين البيوت
    finish: 'tf_gate',
    checkpoint: { base: 'tf_jar', beacon: true },
    relic: {
      key: 'tf_dalla', shieldKey: 'tf_aura', glow: 0xffd26a, effect: 'speed', duration: 8,
      name: 'دلّة القهوة', bonus: 300, badge: 'ضيف الدرعية',
      effectText: 'نشاط وسرعة لثماني ثوانٍ',
      badgeText: 'جمعت دلال القهوة الثلاث! وسام «ضيف الدرعية»',
      sound: 'tf_dalla'
    },
    sounds: { rumble: 'tf_crack', crash: 'tf_thud', crumble: 'tf_crumble' },
    music: 'turaif'
  });

  var tone = SA.Sound.tone;
  SA.Sound.register('tf_crack', function () { tone({ freq: 220, to: 160, dur: 0.12, vol: 0.12, type: 'square' }); tone({ freq: 180, to: 120, dur: 0.12, vol: 0.1, type: 'square', delay: 0.15 }); });
  SA.Sound.register('tf_thud', function () { tone({ freq: 130, to: 50, dur: 0.25, vol: 0.28, type: 'square' }); });
  SA.Sound.register('tf_crumble', function () { [260, 200, 150].forEach(function (f, i) { tone({ freq: f, to: f * 0.7, dur: 0.07, vol: 0.11, type: 'triangle', delay: i * 0.05 }); }); });
  SA.Sound.register('tf_dalla', function () { [784, 988, 1319, 988, 1568].forEach(function (f, i) { tone({ freq: f, dur: 0.14, vol: 0.16, delay: i * 0.06, type: 'triangle' }); }); });

  // موسيقى الطريف: إيقاع العرضة (طبول واضحة) ومقام قريب من البيات
  SA.Music.song('turaif', {
    bpm: 96, root: 164.81, // E3
    scale: [0, 2, 3, 5, 7, 9, 10],
    bars: 8, chords: [0, 0, 3, 4, 0, 5, 4, 0],
    drone: { vol: 0.12, type: 'triangle' },
    lead: { vol: 0.17, type: 'square', decay: 0.32, octave: 1, seed: 1744, echo: 0.25, density: [0.9, 0.3, 0.6, 0.2, 0.8, 0.3, 0.6, 0.4] },
    drum: { vol: 0.3, pattern: 'D.TD.T.T' }
  });
})();
