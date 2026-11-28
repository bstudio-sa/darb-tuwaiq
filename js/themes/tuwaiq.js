/*
  هوية عالم «الرياض ونجد» — جروف طويق
  ------------------------------------------------------------
  جبال طويق: جرف من الحجر الجيري بطبقات أفقية واضحة يمتد مئات الكيلومترات وسط نجد،
  وأشجار الطلح والسمر، والوعل الجبلي (النوبي) الذي يعيش في الجروف الصخرية.
  كل الرسومات Pixel Art بالكود، والمفاتيح تبدأ بـ tw_ حتى لا تتداخل مع الواحة.
*/
window.SA = window.SA || {};

(function () {
  'use strict';
  var TAU = Math.PI * 2;

  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = Math.imul(a ^ (a >>> 15), a | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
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
  function rows(scene, key, data, pal, scale) {
    lowRes(scene, key, data[0].length, data.length, scale, function (c) {
      data.forEach(function (row, y) {
        for (var x = 0; x < row.length; x++) if (row[x] !== '.') px(c, pal[row[x]], x, y);
      });
    });
  }

  // ألوان الحجر الجيري النجدي
  var STONE = { light: '#efd9ab', top: '#e4c48e', a: '#d8ad72', b: '#c8975c', c: '#b7844b', dark: '#9a6a3a', crack: '#7d5230' };

  function strata(c, w, h, y0, seed) {
    var r = rng(seed);
    var bands = [STONE.a, STONE.b, STONE.a, STONE.c, STONE.b];
    for (var y = y0; y < h; y++) {
      var band = bands[Math.floor((y - y0) / 3) % bands.length];
      px(c, band, 0, y, w, 1);
    }
    for (var i = 0; i < 10; i++) px(c, r() < 0.5 ? STONE.dark : STONE.top, Math.floor(r() * w), y0 + Math.floor(r() * (h - y0)), r() < 0.4 ? 2 : 1, 1);
  }

  function art(scene) {
    var P = 2;
    /* ----- السماء والخلفيات ----- */
    if (!scene.textures.exists('tw_sky')) {
      var t = scene.textures.createCanvas('tw_sky', 8, 544), ctx = t.getContext();
      var g = ctx.createLinearGradient(0, 0, 0, 544);
      g.addColorStop(0, '#4a9fd6'); g.addColorStop(0.5, '#9fd3ee'); g.addColorStop(0.8, '#f0dcb6'); g.addColorStop(1, '#f1d29f');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 8, 544); t.refresh();
    }
    // جرف طويق البعيد: قمة مسطحة وواجهة شديدة الانحدار بطبقات أفقية
    lowRes(scene, 'tw_far', 240, 70, 4, function (c, w, h) {
      for (var x = 0; x < w; x++) {
        var top = 16 + 2 * Math.sin(TAU * x / w * 3) + (Math.sin(TAU * x / w * 11) > 0.92 ? 6 : 0);
        for (var y = Math.round(top); y < h; y++) {
          var band = Math.floor((y - top) / 4) % 3;
          px(c, band === 0 ? '#d7ab7d' : band === 1 ? '#cb9d70' : '#c0915f', x, y);
        }
        px(c, '#e7c497', x, Math.round(top), 1, 1);
      }
      // أودية تقطع الجرف
      [40, 132, 196].forEach(function (x0) {
        for (var y = 20; y < h; y++) px(c, '#b7875a', x0 + Math.round(2 * Math.sin(y / 6)), y, 3, 1);
      });
      for (var x2 = 0; x2 < w; x2++) { var y2 = 54 + 3 * Math.sin(TAU * x2 / w * 4); px(c, '#ead3a6', x2, y2, 1, h - y2); }
    });
    // صخور قريبة وأشجار طلح
    lowRes(scene, 'tw_mid', 320, 100, 3, function (c, w, h) {
      var r = rng(4);
      [[10, 46, 46], [86, 54, 34], [150, 40, 52], [236, 50, 40], [290, 58, 24]].forEach(function (m) {
        var x = m[0], y = m[1], mw = m[2];
        for (var yy = y; yy < h; yy++) {
          var inset = Math.max(0, 4 - (yy - y));
          var band = Math.floor((yy - y) / 3) % 3;
          px(c, band === 0 ? '#c99868' : band === 1 ? '#bd8b5c' : '#b07f52', x + inset, yy, mw - inset * 2, 1);
        }
        px(c, '#dcb588', x + 4, y, mw - 8, 1);
      });
      [64, 128, 214, 276, 312].forEach(function (x) {
        var top = 62 + Math.floor(r() * 6);
        px(c, '#7d6448', x, top, 1, 74 - top);
        px(c, '#7f8f58', x - 7, top - 3, 15, 2);
        px(c, '#93a066', x - 5, top - 4, 11, 1);
        px(c, '#6f7d4b', x - 6, top - 1, 13, 1);
      });
      for (var x3 = 0; x3 < w; x3++) { var y3 = 74 + 3 * Math.sin(TAU * x3 / w * 3 + 1); px(c, '#e2c38f', x3, y3, 1, h - y3); px(c, '#ecd3a4', x3, y3, 1, 1); }
    });

    /* ----- البلاطات ----- */
    lowRes(scene, 'tw_top', 16, 16, P, function (c) {
      strata(c, 16, 16, 0, 31);
      px(c, STONE.top, 0, 0, 16, 3); px(c, STONE.light, 0, 0, 16, 1); px(c, STONE.dark, 0, 3, 16, 1);
      px(c, '#9aa86a', 3, 0, 2, 1); px(c, '#9aa86a', 11, 0, 1, 1);
    });
    lowRes(scene, 'tw_fill', 16, 16, P, function (c) { strata(c, 16, 16, 0, 47); px(c, STONE.crack, 6, 4, 1, 3); px(c, STONE.crack, 12, 10, 1, 2); });
    lowRes(scene, 'tw_mix', 16, 16, P, function (c) {
      strata(c, 16, 16, 6, 53);
      px(c, '#e0b066', 0, 0, 16, 6); px(c, '#f2cd8a', 0, 0, 16, 3); px(c, '#fbe4b0', 0, 0, 16, 1);
      px(c, '#c9964a', 0, 6, 16, 1);
    });
    lowRes(scene, 'tw_block', 16, 16, P, function (c) {
      strata(c, 16, 16, 3, 61);
      px(c, STONE.light, 0, 0, 16, 1); px(c, STONE.top, 0, 1, 16, 2);
      px(c, STONE.dark, 0, 15, 16, 1); px(c, STONE.dark, 15, 0, 1, 16); px(c, '#f3e2bd', 0, 0, 1, 15);
    });
    lowRes(scene, 'tw_crumble', 16, 16, P, function (c) {
      strata(c, 16, 16, 3, 71);
      px(c, STONE.light, 0, 0, 16, 1); px(c, STONE.top, 0, 1, 16, 2);
      // شقوق واضحة تقول «هذا الحجر هشّ»
      [[3, 1], [4, 2], [4, 3], [5, 4], [5, 5], [4, 6], [11, 0], [11, 1], [12, 2], [12, 3], [13, 4], [8, 9], [9, 10], [9, 11], [10, 12]].forEach(function (q) { px(c, '#5c3a1e', q[0], q[1]); });
      px(c, STONE.dark, 0, 15, 16, 1);
      for (var i = 0; i < 16; i += 3) px(c, '#a87a48', i, 14, 2, 1);
    });
    lowRes(scene, 'tw_spikes', 16, 16, P, function (c) {
      // حجارة صوّان حادة
      [[1, 7], [6, 4], [11, 6]].forEach(function (s) {
        var x0 = s[0], h0 = s[1];
        for (var r = 0; r < 15 - h0 - 0; r++) {
          var y = h0 + r, half = Math.min(2, Math.floor(r / 3));
          for (var x = x0 + 2 - half; x <= x0 + 2 + half; x++) px(c, x <= x0 + 2 ? '#d9d2c4' : '#8f8578', x, y);
        }
        px(c, '#5a4a3c', x0 + 2, h0, 1, 2);
      });
      px(c, STONE.dark, 0, 15, 16, 1);
    });
    lowRes(scene, 'tw_rock', 14, 12, P, function (c) {
      px(c, STONE.b, 2, 1, 10, 10); px(c, STONE.b, 1, 3, 12, 7); px(c, STONE.a, 3, 1, 7, 3);
      px(c, STONE.light, 3, 1, 4, 1); px(c, STONE.c, 1, 8, 12, 2); px(c, STONE.dark, 2, 10, 10, 1);
      px(c, STONE.crack, 6, 4, 1, 3); px(c, STONE.crack, 7, 6, 2, 1);
    });
    lowRes(scene, 'tw_shadow', 16, 4, P, function (c) { px(c, 'rgba(60,30,10,0.55)', 2, 1, 12, 2); px(c, 'rgba(60,30,10,0.35)', 0, 2, 16, 1); });
    lowRes(scene, 'tw_pebble', 3, 3, P, function (c) { px(c, STONE.b, 0, 0, 3, 3); px(c, STONE.light, 0, 0, 1, 1); px(c, STONE.dark, 2, 2, 1, 1); });
    lowRes(scene, 'tw_overhang', 24, 8, P, function (c) {
      px(c, STONE.b, 0, 0, 24, 4); px(c, STONE.c, 2, 4, 20, 2); px(c, STONE.dark, 5, 6, 14, 1); px(c, STONE.dark, 9, 7, 6, 1);
      px(c, STONE.a, 0, 0, 24, 1);
    });

    /* ----- الزينة ----- */
    // شجرة طلح: جذع رفيع وتاج مسطح مثل المظلة
    lowRes(scene, 'tw_acacia', 48, 40, 3, function (c) {
      px(c, '#6b5038', 23, 18, 2, 22); px(c, '#6b5038', 19, 22, 4, 1); px(c, '#6b5038', 25, 20, 5, 1);
      px(c, '#6b5038', 18, 21, 1, 1); px(c, '#6b5038', 30, 19, 1, 1);
      px(c, '#6f8a4a', 6, 12, 36, 4); px(c, '#89a35a', 9, 10, 30, 3); px(c, '#a2b86c', 13, 9, 20, 1);
      px(c, '#5b7440', 7, 16, 34, 2); px(c, '#4c6236', 10, 18, 26, 1);
    });
    lowRes(scene, 'tw_boulder', 24, 16, 3, function (c) {
      px(c, STONE.b, 3, 3, 18, 13); px(c, STONE.b, 1, 6, 22, 10); px(c, STONE.a, 4, 3, 12, 4); px(c, STONE.light, 5, 3, 6, 1);
      px(c, STONE.c, 1, 12, 22, 4); px(c, STONE.crack, 12, 6, 1, 5);
    });
    // رجم حجري تحت علم نقطة الحفظ
    lowRes(scene, 'tw_cairn', 18, 16, 3, function (c) {
      px(c, STONE.c, 1, 11, 16, 5); px(c, STONE.b, 3, 6, 12, 5); px(c, STONE.a, 5, 2, 8, 4);
      px(c, STONE.light, 6, 2, 5, 1); px(c, STONE.dark, 1, 15, 16, 1); px(c, STONE.top, 4, 6, 9, 1); px(c, STONE.top, 2, 11, 13, 1);
    });
    // قوس صخري طبيعي = بوابة نهاية المرحلة
    lowRes(scene, 'tw_gate', 60, 64, 3, function (c) {
      for (var y = 0; y < 64; y++) for (var x = 0; x < 60; x++) {
        var dx = (x - 30) / 30, dy = (y - 64) / 52;
        var outer = dx * dx + dy * dy <= 1, inner = ((x - 30) / 18) * ((x - 30) / 18) + ((y - 64) / 40) * ((y - 64) / 40) <= 1;
        if (outer && !inner) {
          var band = Math.floor(y / 4) % 3;
          px(c, band === 0 ? STONE.a : band === 1 ? STONE.b : STONE.c, x, y);
        }
      }
      px(c, STONE.light, 18, 13, 24, 1);
    });
    // قوس الجسر الصخري (تحت منصة الجسر)
    lowRes(scene, 'tw_bridge', 64, 34, 2, function (c) {
      for (var y = 0; y < 34; y++) for (var x = 0; x < 64; x++) {
        var inner = ((x - 32) / 26) * ((x - 32) / 26) + (y / 30) * (y / 30) <= 1;
        if (!inner) px(c, Math.floor(y / 3) % 2 ? STONE.b : STONE.c, x, y);
      }
    });

    /* ----- الوعل الجبلي (النوبي): جسم رملي، بطن فاتح، قرون طويلة مقوّسة للخلف، ولحية ----- */
    // يتجه لليسار في الرسم (يُعكس في اللعب حسب الاتجاه). الحجم 30×24 بكسل
    function ibex(c, pose) {
      var o = '#3a2418', B = '#bf915e', b = '#a2774a', W = '#efe2c8', H = '#7a6450', h = '#4e3f31', L = '#7a5a3c', E = '#1d120a';
      var headDown = pose === 'graze';
      // الجسم
      px(c, o, 9, 9, 17, 9); px(c, B, 10, 10, 15, 7); px(c, b, 10, 15, 15, 2); px(c, W, 12, 16, 10, 1);
      px(c, B, 24, 9, 3, 3); px(c, o, 26, 8, 2, 2); // الذيل القصير
      px(c, '#d9b07a', 11, 10, 12, 1);
      // الأرجل (حركتان)
      var legs = pose === 'walk2' ? [[11, 0], [13, 0], [21, 0], [23, 0]] : [[10, 1], [14, -1], [20, 1], [24, -1]];
      legs.forEach(function (l) { px(c, L, l[0], 18, 2, 5); px(c, o, l[0] + l[1] * 0, 23, 2, 1); });
      // الرقبة والرأس
      if (headDown) {
        px(c, o, 5, 12, 6, 4); px(c, B, 6, 13, 5, 3); px(c, o, 2, 15, 5, 5); px(c, B, 3, 16, 3, 3); px(c, E, 4, 16, 1, 1);
        px(c, h, 2, 20, 2, 2); // اللحية
        // القرون ممتدة للخلف فوق الظهر
        for (var i = 0; i < 10; i++) px(c, i % 2 ? H : h, 5 + i, 13 - Math.round(Math.sin(i / 9 * Math.PI) * 4), 2, 1);
      } else {
        px(c, o, 6, 6, 5, 6); px(c, B, 7, 7, 4, 5); px(c, o, 2, 4, 7, 5); px(c, B, 3, 5, 5, 3); px(c, E, 4, 5, 1, 1);
        px(c, '#d9b07a', 3, 5, 1, 1); px(c, h, 3, 9, 2, 3); // اللحية
        // قرون طويلة مقوّسة للخلف بحلقات
        for (var j = 0; j < 12; j++) {
          var hx = 6 + j * 0.9, hy = 4 - Math.round(Math.sin(j / 11 * Math.PI * 0.9) * 4);
          px(c, j % 2 ? H : h, hx, hy, 2, 1);
        }
      }
    }
    lowRes(scene, 'tw_ibex1', 30, 24, 2, function (c) { ibex(c, 'walk1'); });
    lowRes(scene, 'tw_ibex2', 30, 24, 2, function (c) { ibex(c, 'walk2'); });
    lowRes(scene, 'tw_ibex_graze', 30, 24, 2, function (c) { ibex(c, 'graze'); });

    /* ----- حجر طويق والدرع ----- */
    lowRes(scene, 'tw_stone', 12, 12, P, function (c) {
      px(c, '#7a4e26', 2, 1, 8, 10); px(c, '#7a4e26', 1, 2, 10, 8);
      px(c, '#f3dca8', 2, 2, 8, 2); px(c, '#e6b874', 2, 4, 8, 2); px(c, '#f0cf8c', 2, 6, 8, 1); px(c, '#d39a55', 2, 7, 8, 2); px(c, '#c0843f', 2, 9, 8, 1);
      // أحفورة صغيرة (الحجر الجيري في طويق غني بالأحافير البحرية القديمة)
      px(c, '#8a5a2a', 5, 4, 2, 1); px(c, '#8a5a2a', 7, 5, 1, 2); px(c, '#8a5a2a', 5, 6, 2, 1); px(c, '#8a5a2a', 4, 5, 1, 1);
      px(c, '#fff4d2', 3, 2, 2, 1);
    });
    lowRes(scene, 'tw_shield', 26, 30, P, function (c) {
      var cx = 12.5, cy = 14.5;
      for (var y = 0; y < 30; y++) for (var x = 0; x < 26; x++) {
        var d = Math.abs(x - cx) / 12.5 + Math.abs(y - cy) / 14.5 * 0.55 + Math.abs(x - cx) / 12.5 * 0;
        var e = Math.max(Math.abs(x - cx) / 12.5, Math.abs(y - cy) / 14.5 * 0.85 + Math.abs(x - cx) / 12.5 * 0.35);
        if (e <= 1 && e > 0.84) px(c, (x + y) % 3 ? '#f2c76a' : '#fff1c4', x, y);
        else if (e <= 0.84 && e > 0.78) px(c, 'rgba(242,199,106,0.35)', x, y);
      }
    });
  }

  var theme = {
    id: 'tuwaiq',
    name: 'جروف طويق',
    art: art,
    sky: 'tw_sky',
    layers: [
      { key: 'tw_far', y: 190, h: 280, factor: 0.15 },
      { key: 'tw_mid', y: 196, h: 300, factor: 0.35 }
    ],
    ground: 0xe2c38f,
    tiles: { top: 'tw_top', fill: 'tw_fill', block: 'tw_block', mix: 'tw_mix', crumble: 'tw_crumble', spikes: 'tw_spikes', rock: 'tw_rock', shadow: 'tw_shadow', pebble: 'tw_pebble' },
    pit: [0x9a6a3a, 0x6a4424, 0x3a2412],
    finish: 'tw_gate',
    checkpoint: { base: 'tw_cairn', beacon: true },
    creatures: {
      ibex: { frames: ['tw_ibex1', 'tw_ibex2'], graze: 'tw_ibex_graze', body: [34, 26, 16, 20], speed: 40 }
    },
    relic: {
      key: 'tw_stone', shieldKey: 'tw_shield', glow: 0xffc86a,
      name: 'حجر طويق', bonus: 300, badge: 'مستكشف طويق',
      shieldText: 'درع صخري يحميك من ضربة واحدة',
      brokeText: 'الدرع الصخري حماك!',
      badgeText: 'جمعت أحجار طويق الثلاثة! وسام «مستكشف طويق»',
      sound: 'tw_stone'
    },
    sounds: { rumble: 'tw_rumble', crash: 'tw_crash', crumble: 'tw_crumble', ibex: 'tw_ibex', shieldBreak: 'tw_shield' },
    music: 'tuwaiq'
  };
  SA.Themes.register(theme);

  /* ----- مؤثرات العالم (جديدة، لا تغيّر مؤثرات الواحة) ----- */
  var tone = SA.Sound.tone;
  SA.Sound.register('tw_rumble', function () { tone({ freq: 70, to: 55, dur: 0.5, vol: 0.18, type: 'sawtooth' }); tone({ freq: 95, to: 60, dur: 0.4, vol: 0.1, type: 'square', delay: 0.05 }); });
  SA.Sound.register('tw_crash', function () { tone({ freq: 160, to: 45, dur: 0.3, vol: 0.3, type: 'square' }); tone({ freq: 420, to: 120, dur: 0.12, vol: 0.12, type: 'sawtooth', delay: 0.02 }); });
  SA.Sound.register('tw_crumble', function () { [300, 240, 180].forEach(function (f, i) { tone({ freq: f, to: f * 0.6, dur: 0.08, vol: 0.12, type: 'square', delay: i * 0.06 }); }); });
  SA.Sound.register('tw_ibex', function () { tone({ freq: 520, to: 430, dur: 0.16, vol: 0.14, type: 'sawtooth' }); tone({ freq: 500, to: 380, dur: 0.2, vol: 0.12, type: 'sawtooth', delay: 0.17 }); });
  SA.Sound.register('tw_stone', function () { [587, 880, 1175, 1568].forEach(function (f, i) { tone({ freq: f, dur: 0.18, vol: 0.18, delay: i * 0.07, type: 'triangle' }); }); });
  SA.Sound.register('tw_shield', function () { tone({ freq: 1400, to: 500, dur: 0.22, vol: 0.18, type: 'triangle' }); tone({ freq: 200, to: 90, dur: 0.18, vol: 0.2, type: 'square', delay: 0.04 }); });

  /* ----- موسيقى طويق: مقام قريب من الحجاز، إيقاع هادئ ونقر يشبه العود ----- */
  SA.Music.song('tuwaiq', {
    bpm: 84, root: 146.83, // D3
    scale: [0, 1, 4, 5, 7, 8, 10],
    bars: 8, chords: [0, 0, 3, 0, 4, 3, 1, 0],
    drone: { vol: 0.16, type: 'sine' },
    lead: { vol: 0.2, type: 'triangle', decay: 0.55, octave: 1, seed: 1446, echo: 0.35, density: [0.95, 0.15, 0.55, 0.2, 0.7, 0.15, 0.5, 0.35] },
    drum: { vol: 0.22, pattern: 'D..T.DT.' }
  });
})();
