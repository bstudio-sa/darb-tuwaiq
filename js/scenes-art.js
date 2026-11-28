/*
  مشاهد مصغّرة Pixel Art للمناطق والمراحل (96×54 بكسل، تُكبَّر بدون تنعيم).
  كل عنصر مستوحى من بيئة حقيقية في المملكة — المشهد يُوصف بالبيانات (js/worlds-data.js و js/regions.js):
    sky: [لون أعلى، لون الأفق]   far: { type: mountains|dunes|hills|cliff|plains|mesas|island, color }
    ground: لون الأرض   water: sea|spring|lake|open   terraces / mist / snow: true
    props: عناصر من القائمة أسفل (palm, mudhouse, tower, stonehouse, juniper, ...)
*/
window.SA = window.SA || {};

SA.SceneArt = (function () {
  'use strict';

  var W = 96, H = 54, BASE = 38;

  function hex(c) { var v = parseInt(c.slice(1), 16); return [v >> 16 & 255, v >> 8 & 255, v & 255]; }
  function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function rgb(a) { return 'rgb(' + a.map(Math.round).join(',') + ')'; }
  function shade(c, t) { return rgb(mix(hex(c), [0, 0, 0], t)); }
  function px(c, col, x, y, w, h) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), w || 1, h || 1); }

  function farTop(type, x) {
    switch (type) {
      case 'mountains': return BASE - 6 - Math.abs(((x * 0.9) % 24) - 12) * 1.15 - (x % 48 < 24 ? 3 : 0);
      case 'dunes': return BASE - 4 - 4 * Math.sin(x / 9) - 2 * Math.sin(x / 4.3);
      case 'hills': return BASE - 6 - 5 * Math.abs(Math.sin(x / 14));
      case 'cliff': return x > 18 && x < 74 ? BASE - 13 + (x % 6 === 0 ? 1 : 0) : BASE - 4 - Math.max(0, 6 - Math.abs(x - (x < 48 ? 18 : 74)));
      case 'mesas': return ((x > 6 && x < 30) || (x > 58 && x < 84)) ? BASE - 14 + (x % 5 === 0 ? 1 : 0) : (x > 40 && x < 50 ? BASE - 8 : BASE - 3);
      case 'island': return (x > 30 && x < 70) ? BASE - 3 - Math.max(0, 3 - Math.abs(x - 50) / 6) : BASE + 20;
      default: return BASE - 3 - (x % 20 < 10 ? 1 : 0);
    }
  }

  var PROPS = {
    palm: function (c, x, y) {
      px(c, '#6b4426', x, y - 13, 2, 13);
      px(c, '#2f7a2f', x - 5, y - 15, 12, 2); px(c, '#2f7a2f', x - 7, y - 13, 4, 2); px(c, '#2f7a2f', x + 5, y - 13, 4, 2);
      px(c, '#3f9a3a', x - 2, y - 17, 6, 2); px(c, '#c9701e', x - 1, y - 13, 2, 2);
    },
    // بيت طيني نجدي بشرفات مثلثة
    mudhouse: function (c, x, y) {
      px(c, '#b07a4c', x - 8, y - 12, 16, 12); px(c, '#8f5e36', x - 8, y - 13, 16, 1);
      for (var i = -8; i < 8; i += 3) px(c, '#8f5e36', x + i, y - 15, 2, 2);
      px(c, '#5a3a22', x - 2, y - 6, 4, 6); px(c, '#5a3a22', x - 6, y - 10, 2, 2); px(c, '#5a3a22', x + 4, y - 10, 2, 2);
      px(c, '#e8d4b0', x - 6, y - 9, 2, 1); px(c, '#e8d4b0', x + 4, y - 9, 2, 1);
    },
    // برج طيني نجراني بحواف بيضاء
    tower: function (c, x, y) {
      px(c, '#a8774b', x - 5, y - 20, 10, 20); px(c, '#f4ead6', x - 5, y - 20, 10, 2); px(c, '#f4ead6', x - 5, y - 13, 10, 1);
      px(c, '#5a3a22', x - 3, y - 17, 2, 2); px(c, '#5a3a22', x + 1, y - 17, 2, 2); px(c, '#5a3a22', x - 1, y - 6, 3, 6);
    },
    // بيت حجري جنوبي (عسير/الباحة) بطبقات حجر ونوافذ ملوّنة
    stonehouse: function (c, x, y) {
      px(c, '#6f6a64', x - 6, y - 18, 12, 18);
      for (var j = 0; j < 18; j += 4) px(c, '#8a847c', x - 6, y - 18 + j, 12, 1);
      px(c, '#f4f0e6', x - 6, y - 19, 12, 1);
      px(c, '#e0a82e', x - 4, y - 15, 2, 3); px(c, '#3f8a9a', x + 2, y - 15, 2, 3);
      px(c, '#c0392b', x - 4, y - 9, 2, 3); px(c, '#5a3a22', x + 1, y - 5, 3, 5);
    },
    // بيت مرجاني بروشان خشبي (جدة التاريخية)
    coralhouse: function (c, x, y) {
      px(c, '#efe6d2', x - 6, y - 20, 12, 20);
      px(c, '#7a4a28', x - 4, y - 17, 8, 6); px(c, '#a86a3a', x - 3, y - 16, 6, 4);
      px(c, '#7a4a28', x - 4, y - 8, 3, 4); px(c, '#5a3a22', x + 1, y - 5, 3, 5);
      px(c, '#d8cdb6', x - 6, y - 21, 12, 1);
    },
    juniper: function (c, x, y) {
      px(c, '#5a3a22', x, y - 4, 2, 4);
      px(c, '#2f5f35', x - 4, y - 8, 10, 4); px(c, '#2f5f35', x - 3, y - 12, 8, 4); px(c, '#3a7040', x - 2, y - 15, 6, 3); px(c, '#3a7040', x, y - 17, 2, 2);
    },
    tree: function (c, x, y) {
      px(c, '#5a3a22', x, y - 6, 2, 6); px(c, '#2f6f35', x - 4, y - 13, 10, 7); px(c, '#3f8a43', x - 2, y - 15, 6, 3);
      px(c, '#f2b51e', x - 2, y - 10, 1, 1); px(c, '#f2b51e', x + 3, y - 9, 1, 1);
    },
    mango: function (c, x, y) {
      px(c, '#5a3a22', x, y - 6, 2, 6); px(c, '#2f7a3a', x - 5, y - 13, 12, 7); px(c, '#3f9a48', x - 3, y - 15, 8, 3);
      px(c, '#f29a1e', x - 3, y - 8, 2, 2); px(c, '#f2c21e', x + 3, y - 9, 2, 2);
    },
    olive: function (c, x, y) {
      px(c, '#6b4426', x, y - 5, 2, 5); px(c, '#6f8a3a', x - 4, y - 11, 10, 6); px(c, '#8aa34a', x - 2, y - 12, 5, 2);
      px(c, '#3a4a20', x - 2, y - 8, 1, 1); px(c, '#3a4a20', x + 3, y - 9, 1, 1);
    },
    rock: function (c, x, y) {
      px(c, '#7a675a', x - 6, y - 6, 12, 6); px(c, '#5b4a40', x - 4, y - 9, 7, 3); px(c, '#9a8676', x - 3, y - 8, 3, 1);
    },
    // قوس صخري (تبوك)
    arch: function (c, x, y) {
      px(c, '#b55e3c', x - 10, y - 16, 20, 4); px(c, '#b55e3c', x - 10, y - 12, 5, 12); px(c, '#b55e3c', x + 5, y - 12, 5, 12);
      px(c, '#d0794e', x - 9, y - 16, 18, 1);
    },
    // عمود صخري (هودو)
    hoodoo: function (c, x, y) {
      px(c, '#a8583a', x - 2, y - 12, 4, 12); px(c, '#c27848', x - 5, y - 15, 10, 4);
    },
    // واجهة منحوتة في الصخر (الحِجر)
    tomb: function (c, x, y) {
      px(c, '#c27848', x - 9, y - 20, 18, 20); px(c, '#e09a68', x - 6, y - 17, 12, 1);
      for (var k = -6; k < 6; k += 2) px(c, '#a85f38', x + k, y - 19, 1, 2);
      px(c, '#7a3f22', x - 3, y - 10, 6, 10); px(c, '#e09a68', x - 4, y - 11, 8, 1);
    },
    // قلعة (مارد / أعيرف)
    fort: function (c, x, y) {
      px(c, '#b08b5c', x - 9, y - 11, 18, 11); px(c, '#b08b5c', x + 4, y - 17, 6, 6);
      for (var j = -9; j < 9; j += 3) px(c, '#8f6c43', x + j, y - 13, 2, 2);
      px(c, '#5a3a22', x - 1, y - 6, 3, 6);
    },
    // أعمدة حجرية (الرجاجيل)
    column: function (c, x, y) {
      px(c, '#8a7a62', x - 2, y - 14, 4, 14); px(c, '#a5947a', x - 2, y - 14, 1, 14);
    },
    // نقوش صخرية
    rockart: function (c, x, y) {
      px(c, '#8a5a3c', x - 9, y - 12, 18, 12); px(c, '#a86a46', x - 9, y - 12, 18, 1);
      px(c, '#f0d8b0', x - 6, y - 8, 4, 1); px(c, '#f0d8b0', x - 6, y - 7, 1, 2); px(c, '#f0d8b0', x - 3, y - 7, 1, 2); px(c, '#f0d8b0', x - 5, y - 10, 1, 2);
      px(c, '#f0d8b0', x + 2, y - 9, 1, 4); px(c, '#f0d8b0', x + 1, y - 8, 3, 1);
    },
    ruin: function (c, x, y) {
      px(c, '#9a8466', x - 8, y - 5, 16, 5); px(c, '#9a8466', x - 6, y - 9, 4, 4); px(c, '#9a8466', x + 3, y - 8, 3, 3);
      px(c, '#b8a07c', x - 8, y - 5, 16, 1);
    },
    // كهف (جبل القارة)
    cave: function (c, x, y) {
      px(c, '#c8a070', x - 10, y - 14, 20, 14); px(c, '#3a2a1e', x - 4, y - 9, 8, 9); px(c, '#3a2a1e', x - 3, y - 10, 6, 1);
    },
    // سفينة تقليدية (سنبوك)
    dhow: function (c, x, y) {
      var by = y + 7;
      px(c, '#7a4a28', x - 8, by - 3, 16, 3); px(c, '#7a4a28', x - 10, by - 4, 3, 1); px(c, '#5a3a22', x, by - 15, 1, 12);
      px(c, '#f4ead6', x + 1, by - 14, 6, 8); px(c, '#e3d6bc', x + 1, by - 7, 5, 1);
    },
    // أشجار الشورى (المانغروف) في الماء
    mangrove: function (c, x, y) {
      var by = y + 6;
      px(c, '#5a3a22', x - 3, by - 4, 1, 4); px(c, '#5a3a22', x, by - 5, 1, 5); px(c, '#5a3a22', x + 3, by - 4, 1, 4);
      px(c, '#2f7a3a', x - 5, by - 11, 11, 6); px(c, '#3f9a48', x - 3, by - 12, 7, 2);
    },
    tent: function (c, x, y) {
      px(c, '#3a2a22', x - 8, y - 6, 16, 6); px(c, '#4a3a2e', x - 7, y - 8, 14, 2);
      px(c, '#d8c09a', x - 8, y - 5, 16, 1); px(c, '#c0392b', x - 1, y - 4, 2, 4);
    },
    // وردة الطائف
    rose: function (c, x, y) {
      px(c, '#3f7a3a', x - 3, y - 5, 7, 5); px(c, '#d94a7a', x - 2, y - 7, 2, 2); px(c, '#e86a95', x + 1, y - 8, 2, 2); px(c, '#d94a7a', x + 2, y - 5, 2, 1);
    },
    // بسطة تمور
    datestall: function (c, x, y) {
      px(c, '#8f5e36', x - 8, y - 6, 16, 6); px(c, '#c0392b', x - 9, y - 12, 18, 2); px(c, '#f4ead6', x - 9, y - 10, 18, 1);
      px(c, '#6b2a14', x - 6, y - 8, 4, 2); px(c, '#8a3a1a', x - 1, y - 8, 4, 2); px(c, '#5a2410', x + 4, y - 8, 3, 2);
      px(c, '#5a3a22', x - 8, y - 10, 1, 4); px(c, '#5a3a22', x + 7, y - 10, 1, 4);
    }
  };

  function draw(cv, t) {
    cv.width = W; cv.height = H;
    var c = cv.getContext('2d');
    c.imageSmoothingEnabled = false;
    var s0 = hex(t.sky[0]), s1 = hex(t.sky[1]);
    for (var i = 0; i < 6; i++) px(c, rgb(mix(s0, s1, i / 5)), 0, Math.floor(i * H * 0.62 / 6), W, Math.ceil(H * 0.62 / 6) + 1);
    // الشمس
    px(c, '#f2b51e', 76, 6, 8, 6); px(c, '#f2b51e', 77, 5, 6, 8); px(c, '#fff1a8', 78, 7, 3, 2);
    var far = t.far || { type: 'plains', color: '#c9a06a' };
    var open = t.water === 'open';
    if (open) px(c, '#3f86b0', 0, BASE - 4, W, H - BASE + 4);
    for (var x = 0; x < W; x++) {
      var top = Math.round(farTop(far.type, x));
      if (top >= BASE + 10) continue;
      px(c, far.color, x, top, 1, (open ? BASE - 2 : BASE + 2) - top);
      if (t.snow && far.type === 'mountains' && top < BASE - 15) px(c, '#ffffff', x, top, 1, 2);
      if (far.type === 'mesas' && top < BASE - 12) px(c, shade(far.color, -0.15), x, top, 1, 1);
    }
    if (t.mist) { c.fillStyle = 'rgba(255,255,255,0.55)'; c.fillRect(0, 22, W, 4); c.fillRect(10, 26, 40, 2); c.fillRect(60, 19, 30, 2); }
    if (!open) {
      px(c, t.ground, 0, BASE, W, H - BASE);
      c.fillStyle = 'rgba(0,0,0,0.08)';
      for (var gx = 2; gx < W; gx += 7) c.fillRect(gx, BASE + 4 + (gx % 3) * 3, 3, 1);
    } else {
      px(c, '#8cc6e4', 6, 44, 6, 1); px(c, '#8cc6e4', 70, 48, 8, 1); px(c, '#8cc6e4', 40, 51, 5, 1);
      px(c, '#f4ead6', 30, BASE - 3, 40, 1);
    }
    // المدرجات الزراعية
    if (t.terraces) {
      for (var r = 0; r < 4; r++) {
        var ty = BASE - 4 - r * 4, tx = 4 + r * 6;
        px(c, r % 2 ? '#6f9a50' : '#5f8a45', tx, ty, 40 - r * 8, 3);
        px(c, '#8a7a62', tx, ty + 3, 40 - r * 8, 1);
      }
    }
    if (t.water === 'sea') {
      px(c, '#3f86b0', 0, 44, 34, 10);
      px(c, '#8cc6e4', 4, 47, 5, 1); px(c, '#8cc6e4', 16, 50, 6, 1); px(c, '#8cc6e4', 26, 46, 4, 1);
      px(c, '#d6eef6', 34, 44, 1, 10);
    } else if (t.water === 'spring' || t.water === 'lake') {
      var lw = t.water === 'lake' ? 34 : 18, lx = t.water === 'lake' ? 30 : 39;
      px(c, '#3f86b0', lx, 45, lw, 5); px(c, '#3f86b0', lx + 2, 44, lw - 4, 7);
      px(c, '#8cc6e4', lx + 3, 46, 4, 1); px(c, '#d6eef6', lx + lw - 6, 48, 3, 1);
    }
    var props = t.props || [], gap = W / (props.length + 1);
    props.forEach(function (p, i) {
      var x = Math.round(gap * (i + 1) + (t.water === 'sea' && i === 0 ? 14 : 0));
      if (t.water === 'sea' && (p === 'dhow' || p === 'mangrove')) x = 10 + i * 12;
      if (open && p === 'dhow') x = 18;
      var y = BASE + 2;
      if (PROPS[p]) PROPS[p](c, x, y);
    });
  }

  return { draw: draw, props: Object.keys(PROPS) };
})();
