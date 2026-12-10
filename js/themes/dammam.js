/*
  هوية «الدمام» — ميناء الملك عبدالعزيز والكورنيش (العالم الشرقي)
  أرصفة خرسانية بخطوط صفراء، حاويات شحن ملوّنة، رافعات ضخمة، سفن شحن، سيور نقل.
  اللعب: حاويات تحملها الرافعات (منصات متحركة)، سيور نقل تدفع اللاعب، مراسي حادة.
  العنصر الخاص: طوق النجاة — ينقذك من سقطة واحدة في الماء. جمع الثلاثة = وسام «بحّار الميناء».
*/
window.SA = window.SA || {};

(function () {
  'use strict';
  var K = SA.ThemeKit, px = K.px, lowRes = K.lowRes, TAU = K.TAU;
  var CON = [['#b8382a', '#d9503c'], ['#2a5a9a', '#3f74b8'], ['#3a7a3a', '#4f9a4a'], ['#c98a1e', '#e6a832']];

  function art(scene) {
    K.crabs(scene);
    K.sky(scene, 'dm_sky', [[0, '#5aa4d4'], [0.55, '#a8d2e8'], [0.85, '#e8eeec'], [1, '#dfe6e6']]);
    // بعيد: رافعات الميناء وسفن الشحن
    lowRes(scene, 'dm_far', 240, 70, 4, function (c, w, h) {
      px(c, '#6aaccc', 0, 46, w, h - 46);
      [[20, 60], [110, 70], [185, 55]].forEach(function (s0) { // سفن شحن بحاويات
        var x = s0[0], sw = s0[1];
        px(c, '#3a4652', x, 40, sw, 6); px(c, '#b8382a', x, 44, sw, 2);
        for (var k = 4; k < sw - 10; k += 5) px(c, CON[k % 4][1], x + k, 34 - (k % 3), 4, 6 + (k % 3));
        px(c, '#e8eef0', x + sw - 10, 28, 7, 12);
      });
      [[60, 8], [150, 12], [220, 6]].forEach(function (cr) { // رافعات
        var x = cr[0];
        px(c, '#d9a82a', x, 6, 2, 40); px(c, '#d9a82a', x + 10, 6, 2, 40); px(c, '#d9a82a', x - 14, 6, 40, 2);
        for (var y = 8; y < 44; y += 6) px(c, '#b88a1e', x, y, 12, 1);
      });
    });
    lowRes(scene, 'dm_mid', 320, 100, 3, function (c, w, h) { // صفوف حاويات على الرصيف
      px(c, '#9aa0a2', 0, 80, w, h - 80);
      var r = K.rng(11), x = 0;
      while (x < w) {
        var stack = 1 + Math.floor(r() * 3), cw = 18;
        for (var k = 0; k < stack; k++) { var col = CON[Math.floor(r() * 4)]; px(c, col[0], x, 80 - (k + 1) * 9, cw, 9); px(c, col[1], x + 1, 80 - (k + 1) * 9 + 1, cw - 2, 7); for (var q = x + 3; q < x + cw - 2; q += 3) px(c, col[0], q, 80 - (k + 1) * 9 + 2, 1, 5); }
        x += cw + 2 + Math.floor(r() * 10);
      }
    });
    // البلاطات
    lowRes(scene, 'dm_top', 16, 16, 2, function (c) { // رصيف خرساني بخط أصفر
      px(c, '#a8aeb0', 0, 0, 16, 16); px(c, '#e6b51e', 0, 0, 16, 2); px(c, '#1c1c1c', 2, 0, 3, 2); px(c, '#1c1c1c', 10, 0, 3, 2);
      px(c, '#8f9598', 0, 8, 16, 1); px(c, '#8f9598', 6, 2, 1, 6);
    });
    lowRes(scene, 'dm_fill', 16, 16, 2, function (c) { px(c, '#8f9598', 0, 0, 16, 16); px(c, '#7a8084', 0, 7, 16, 1); px(c, '#7a8084', 0, 15, 16, 1); px(c, '#7a8084', 4, 0, 1, 7); px(c, '#7a8084', 11, 8, 1, 7); });
    lowRes(scene, 'dm_block', 16, 16, 2, function (c) { // حاوية (جزء)
      px(c, '#2a5a9a', 0, 0, 16, 16); px(c, '#3f74b8', 1, 1, 14, 14); for (var x = 2; x < 15; x += 3) px(c, '#2a5a9a', x, 2, 1, 12); px(c, '#1c3a66', 0, 15, 16, 1);
    });
    lowRes(scene, 'dm_container', 32, 8, 2, function (c) { // حاوية تحملها الرافعة (منصة)
      px(c, '#7a1e14', 0, 0, 32, 8); px(c, '#d9503c', 1, 1, 30, 6); for (var x = 3; x < 30; x += 3) px(c, '#b8382a', x, 2, 1, 4); px(c, '#3a3a3a', 15, 0, 2, 1);
    });
    lowRes(scene, 'dm_belt', 16, 6, 2, function (c) { // سير نقل: أسهم متحركة
      px(c, '#2a2e32', 0, 0, 16, 6); px(c, '#4a5056', 0, 1, 16, 4);
      [[2, 2], [3, 3], [2, 4], [10, 2], [11, 3], [10, 4]].forEach(function (q) { px(c, '#e6b51e', q[0], q[1]); px(c, '#e6b51e', q[0] + 1, q[1]); });
    });
    lowRes(scene, 'dm_spikes', 16, 16, 2, function (c) { // مراسي حديد حادة
      px(c, '#1c1c1c', 0, 12, 16, 4); px(c, '#4a5056', 1, 13, 14, 2);
      [[2, 4], [8, 1], [14, 4]].forEach(function (t) {
        for (var y = t[1]; y < 13; y++) { var hw = y - t[1] < 2 ? 0 : 1; px(c, '#1c1c1c', t[0] - hw - 1, y, hw * 2 + 3, 1); px(c, y === t[1] ? '#ffffff' : '#c7cfd6', t[0] - hw, y, hw * 2 + 1, 1); }
        px(c, '#c0392b', t[0], t[1], 1, 1);
      });
    });
    // زينة
    lowRes(scene, 'dm_bollard', 10, 12, 3, function (c) { px(c, '#1c1c1c', 2, 2, 6, 10); px(c, '#3a3e42', 3, 3, 4, 8); px(c, '#1c1c1c', 1, 1, 8, 2); px(c, '#e6b51e', 3, 6, 4, 1); });
    lowRes(scene, 'dm_crane', 30, 60, 3, function (c) { // رافعة قريبة
      px(c, '#d9a82a', 4, 8, 3, 52); px(c, '#d9a82a', 20, 8, 3, 52); px(c, '#d9a82a', 0, 6, 30, 3);
      for (var y = 12; y < 58; y += 7) { px(c, '#b88a1e', 6, y, 15, 1); }
      px(c, '#3a3e42', 22, 0, 6, 6); px(c, '#5a6066', 14, 9, 1, 14); px(c, '#3a3e42', 12, 23, 5, 2);
    });
    lowRes(scene, 'dm_ring', 26, 30, 2, function (c) { // هالة طوق النجاة حول اللاعب
      for (var y = 0; y < 30; y++) for (var x = 0; x < 26; x++) { var d = Math.sqrt(Math.pow((x - 12.5) / 12.5, 2) + Math.pow((y - 14.5) / 14.5, 2)); if (d <= 1 && d > 0.8) px(c, (Math.atan2(y - 14.5, x - 12.5) * 4 / Math.PI + 8) % 2 < 1 ? '#ffffff' : '#e8462a', x, y); }
    });
    lowRes(scene, 'dm_lifering', 12, 12, 2, function (c) { // طوق النجاة (العنصر الخاص)
      for (var y = 0; y < 12; y++) for (var x = 0; x < 12; x++) { var d = Math.sqrt(Math.pow(x - 5.5, 2) + Math.pow(y - 5.5, 2)); if (d <= 5.6 && d >= 2.6) px(c, d > 5 || d < 3.1 ? '#5a1a10' : ((Math.atan2(y - 5.5, x - 5.5) * 4 / Math.PI + 8) % 2 < 1 ? '#ffffff' : '#e8462a'), x, y); }
    });
    lowRes(scene, 'dm_gate', 60, 64, 3, function (c) { // بوابة الميناء: حاويتان وعارضة وعلامة الخروج
      px(c, '#2a5a9a', 0, 24, 18, 40); px(c, '#3f74b8', 1, 25, 16, 38); px(c, '#3a7a3a', 42, 24, 18, 40); px(c, '#4f9a4a', 43, 25, 16, 38);
      px(c, '#d9a82a', 0, 16, 60, 6); for (var x = 2; x < 58; x += 6) px(c, '#1c1c1c', x, 17, 3, 4);
      px(c, '#ffffff', 22, 4, 16, 9); px(c, '#3a7a3a', 23, 5, 14, 7); px(c, '#ffffff', 26, 7, 8, 1); px(c, '#ffffff', 32, 6, 2, 3);
    });
  }

  SA.Themes.register({
    id: 'dammam', name: 'ميناء الدمام', art: art,
    sky: 'dm_sky',
    layers: [{ key: 'dm_far', y: 196, h: 280, factor: 0.15 }, { key: 'dm_mid', y: 190, h: 300, factor: 0.35 }],
    ground: 0x9aa0a2,
    tiles: { top: 'dm_top', fill: 'dm_fill', block: 'dm_block', spikes: 'dm_spikes', belt: 'dm_belt', plank: 'dm_container', lift: 'dm_container' },
    pit: [0x2f7fa8, 0x1f5f80, 0x123f5a],
    finish: 'dm_gate', checkpoint: { base: 'dm_bollard', beacon: true },
    enemy: { frames: ['qt_crab1', 'qt_crab2'], body: [30, 18, 3, 8], rate: 6 },
    relic: {
      key: 'dm_lifering', shieldKey: 'dm_ring', glow: 0xffd0c0, effect: 'rescue',
      name: 'طوق النجاة', bonus: 300, badge: 'بحّار الميناء',
      effectText: 'ينقذك من سقطة واحدة في الماء',
      usedText: 'طوق النجاة أنقذك!',
      badgeText: 'جمعت أطواق النجاة الثلاثة! وسام «بحّار الميناء»',
      sound: 'dm_ring'
    },
    sounds: {},
    music: 'dammam'
  });

  var tone = SA.Sound.tone;
  SA.Sound.register('dm_ring', function () { tone({ freq: 220, to: 330, dur: 0.25, vol: 0.18, type: 'sawtooth' }); tone({ freq: 440, to: 660, dur: 0.2, vol: 0.12, type: 'triangle', delay: 0.15 }); });
  // موسيقى الميناء: إيقاع ثابت مثل آلات الميناء مع نغمة بحرية
  SA.Music.song('dammam', {
    bpm: 96, root: 130.81, scale: [0, 2, 3, 5, 7, 9, 10],
    bars: 8, chords: [0, 0, 4, 3, 0, 0, 5, 4],
    drone: { vol: 0.14, type: 'triangle' },
    lead: { vol: 0.13, type: 'square', decay: 0.35, octave: 1, seed: 6060, echo: 0.25, density: [0.8, 0.3, 0.5, 0.3, 0.8, 0.3, 0.5, 0.4] },
    drum: { vol: 0.26, pattern: 'D.TDD.T.' }
  });
})();
