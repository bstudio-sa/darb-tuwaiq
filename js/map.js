/*
  شاشة «خريطة المملكة»: اختيار المراحل على خريطة Pixel Art للمملكة العربية السعودية.
  - الحدود من js/map-geo.js (Natural Earth)، وبيانات المناطق والمراحل من js/regions.js.
  - تُرسم الخريطة بكسل ببكسل وقت التشغيل بألوان طبيعة كل منطقة، مع زخارف صغيرة (نخيل، جبال، كثبان...).
  - تكبير وتحريك: سحب بإصبع، تقريب بإصبعين، عجلة الفأرة، وأزرار + و − و «المملكة كاملة».
  - المناطق المقفلة لا يمكن دخولها؛ المفتوحة تعرض بطاقة فيها زر «ابدأ المرحلة».
  - مطلق ونورة يقفان على آخر منطقة لعبتها، ويمشيان للمنطقة الجديدة عندما تُفتح.
*/
window.SA = window.SA || {};

SA.Map = (function () {
  'use strict';

  var G = null, R = null;
  var el = {}, built = false, isOpen = false;
  var W = 0, H = 0;
  var z = 1, tx = 0, ty = 0, zFit = 1, zMin = 1, zMax = 8;
  var box = null;            // حدود المملكة بإحداثيات الخريطة
  var ids = null;            // رقم كل بكسل: 0 بحر، 1..99 دول مجاورة، 100+ مناطق المملكة
  var regionIndex = {};      // code -> رقم
  var indexRegion = [];      // رقم -> code
  var pins = {}, selected = null, charAt = null, charXY = null;
  var pointers = {}, gesture = null, suppressClick = false, anim = null;
  var app = null;

  function regionByCode(code) {
    var id;
    for (id in R.list) if (R.list[id].code === code) return R.list[id];
    for (id in R.extra) if (R.extra[id].code === code) return R.extra[id];
    return null;
  }

  /* ---------- حالة كل منطقة (مفتوحة / مكتملة / مقفلة) ---------- */
  function state(id) {
    var r = R.list[id], lv = r.levelId;
    var s = { id: id, levelId: lv, playable: !!(lv && SA.Levels[lv]), unlocked: false, done: false, best: null, reason: '' };
    if (!s.playable) { s.reason = 'قريبًا: مغامرة هذه المنطقة قيد التطوير'; return s; }
    s.unlocked = SA.Progress.isUnlocked(lv);
    var L = SA.Progress.level(lv);
    s.done = !!(L && L.wins > 0);
    s.best = L && L.plays ? L.best : null;
    if (!s.unlocked) {
      var i = R.order.indexOf(id), prev = null;
      for (var j = i - 1; j >= 0; j--) { if (R.list[R.order[j]].levelId) { prev = R.list[R.order[j]]; break; } }
      s.reason = prev ? 'أنهِ مغامرة «' + prev.short + '» لفتح هذه المنطقة' : 'مقفلة';
    }
    return s;
  }

  function unlockedIds() { return R.order.filter(function (id) { return state(id).unlocked; }); }

  /* ---------- رسم الخريطة (Pixel Art) ---------- */
  function fillPolys(polys, value) {
    polys.forEach(function (p) {
      var n = p.length / 2, minY = Infinity, maxY = -Infinity, i;
      for (i = 0; i < n; i++) { minY = Math.min(minY, p[2 * i + 1]); maxY = Math.max(maxY, p[2 * i + 1]); }
      var y0 = Math.max(0, Math.floor(minY)), y1 = Math.min(H - 1, Math.ceil(maxY));
      for (var y = y0; y <= y1; y++) {
        var cy = y + 0.5, xs = [];
        for (i = 0; i < n; i++) {
          var j = (i + n - 1) % n;
          var ay = p[2 * i + 1], by = p[2 * j + 1];
          if ((ay > cy) !== (by > cy)) {
            var ax = p[2 * i], bx = p[2 * j];
            xs.push(ax + (cy - ay) * (bx - ax) / (by - ay));
          }
        }
        xs.sort(function (a, b) { return a - b; });
        for (var k = 0; k + 1 < xs.length; k += 2) {
          var xa = Math.max(0, Math.ceil(xs[k] - 0.5)), xb = Math.min(W - 1, Math.floor(xs[k + 1] - 0.5));
          for (var x = xa; x <= xb; x++) ids[y * W + x] = value;
        }
      }
    });
  }

  function hex(c) { var v = parseInt(c.slice(1), 16); return [v >> 16 & 255, v >> 8 & 255, v & 255]; }
  function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }

  function rasterize() {
    ids = new Uint8Array(W * H);
    var ci = 1;
    Object.keys(G.countries).forEach(function (c) { fillPolys(G.countries[c], ci++); });
    Object.keys(G.regions).forEach(function (code, i) {
      regionIndex[code] = 100 + i;
      indexRegion[100 + i] = code;
      fillPolys(G.regions[code].polys, 100 + i);
    });
    // حدود المملكة للتكبير الأول
    var x0 = W, y0 = H, x1 = 0, y1 = 0;
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
      if (ids[y * W + x] >= 100) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    }
    box = { x0: x0, y0: y0, x1: x1 + 1, y1: y1 + 1 };
  }

  // مولّد أرقام ثابت (نفس الزخارف في كل مرة)
  function rnd(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

  var DECOR = {
    palm: [['..g.g..', 'gg.g.gg', '..ggg..', '...t...', '...t...'], { g: '#2f7a2f', t: '#6b4426' }],
    olive: [['.ooo.', 'ooooo', '.ooo.', '..t..'], { o: '#6f8a3a', t: '#6b4426' }],
    tree: [['.ggg.', 'ggggg', 'ggggg', '..t..'], { g: '#2f6f35', t: '#5a3a22' }],
    mount: [['...m...', '..mMm..', '.mMMMm.', 'mMMMMMm'], { m: '#7a4a2c', M: '#9c6640' }],
    rock: [['.rr.', 'rRRr', 'rRRr'], { r: '#5b4a40', R: '#7a675a' }],
    dune: [['..ddd..', '.dDDDd.', 'dDDDDDd'], { d: '#c98f48', D: '#e7b56c' }]
  };

  function drawSprite(img, sp, x, y, cols) {
    sp.forEach(function (row, j) {
      for (var i = 0; i < row.length; i++) {
        var c = row[i];
        if (c === '.' || !cols[c]) continue;
        var px = x + i, py = y + j;
        if (px < 0 || py < 0 || px >= W || py >= H) continue;
        var k = (py * W + px) * 4, rgb = hex(cols[c]);
        img[k] = rgb[0]; img[k + 1] = rgb[1]; img[k + 2] = rgb[2]; img[k + 3] = 255;
      }
    });
  }

  function paint() {
    var ctx = el.canvas.getContext('2d');
    var data = ctx.createImageData(W, H), img = data.data;
    var SEA = hex('#3f86b0'), SEA2 = hex('#5aa0c8'), WAVE = hex('#8cc6e4'), FOAM = hex('#d6eef6');
    var LAND = hex('#e6d6ad'), LAND2 = hex('#dccb9c'), LANDB = hex('#c4ae7e');
    var BORDER = hex('#6b2a1c');
    var fills = {}, darks = {}, locked = {};
    Object.keys(R.list).forEach(function (id) {
      var r = R.list[id], st = state(id);
      fills[r.code] = hex(r.map.fill); darks[r.code] = hex(r.map.dark);
      locked[r.code] = !st.unlocked;
    });
    Object.keys(R.extra).forEach(function (id) {
      var r = R.extra[id];
      fills[r.code] = hex(r.map.fill); darks[r.code] = hex(r.map.dark); locked[r.code] = true;
    });
    function at(x, y) { return (x < 0 || y < 0 || x >= W || y >= H) ? 0 : ids[y * W + x]; }
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
      var v = ids[y * W + x], c, k = (y * W + x) * 4;
      var n = [at(x - 1, y), at(x + 1, y), at(x, y - 1), at(x, y + 1)];
      if (v === 0) {
        var nearLand = n.some(function (q) { return q > 0; });
        c = nearLand ? FOAM : ((x * 3 + y * 7) % 29 === 0 || ((x + y * 5) % 37 === 0 && y % 3 === 0)) ? WAVE : SEA;
        if (!nearLand && (at(x - 2, y) || at(x + 2, y) || at(x, y - 2) || at(x, y + 2))) c = SEA2;
      } else if (v < 100) {
        c = ((x + y) % 2 === 0 && rnd(x * 31 + y) > 0.82) ? LAND2 : LAND;
        if (n.some(function (q) { return q > 0 && q < 100 && q !== v; })) c = LANDB;
      } else {
        var code = indexRegion[v];
        c = fills[code];
        if (rnd(x * 17 + y * 131) > 0.9) c = mix(c, darks[code], 0.35);
        if (locked[code]) c = mix(c, [214, 204, 182], 0.32);
        var other = n.filter(function (q) { return q !== v; });
        if (other.some(function (q) { return q < 100; })) c = BORDER;
        else if (other.length) c = mix(darks[code], [90, 50, 30], 0.35);
      }
      img[k] = c[0]; img[k + 1] = c[1]; img[k + 2] = c[2]; img[k + 3] = 255;
    }
    // زخارف داخل كل منطقة (بعيدًا عن العلامات)
    Object.keys(G.regions).forEach(function (code) {
      var r = regionByCode(code), v = regionIndex[code], sp = DECOR[r.map.decor];
      if (!sp) return;
      var rows = sp[0], cols = sp[1], w = rows[0].length, h = rows.length;
      var pin = G.regions[code].pin;
      for (var gy = 4; gy < H - h; gy += 11) for (var gx = 3; gx < W - w; gx += 12) {
        var s = gx * 7 + gy * 13;
        var x0 = gx + Math.floor(rnd(s) * 6), y0 = gy + Math.floor(rnd(s + 1) * 5);
        if (rnd(s + 2) > 0.62) continue;
        if (Math.abs(x0 + w / 2 - pin[0]) < 9 && Math.abs(y0 + h / 2 - pin[1]) < 9) continue;
        var ok = true;
        for (var yy = -1; yy <= h && ok; yy++) for (var xx = -1; xx <= w && ok; xx++) if (at(x0 + xx, y0 + yy) !== v) ok = false;
        if (ok) drawSprite(img, rows, x0, y0, locked[code] ? fade(cols) : cols);
      }
    });
    ctx.putImageData(data, 0, 0);
  }

  function fade(cols) {
    var o = {};
    for (var k in cols) { var m = mix(hex(cols[k]), [214, 204, 182], 0.35); o[k] = '#' + m.map(function (v) { return ('0' + Math.round(v).toString(16)).slice(-2); }).join(''); }
    return o;
  }

  // إطار ذهبي حول المنطقة المختارة
  function paintSelection(code) {
    var ctx = el.sel.getContext('2d');
    ctx.clearRect(0, 0, W, H);
    if (!code) return;
    var v = regionIndex[code];
    ctx.fillStyle = '#ffd34d';
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
      if (ids[y * W + x] !== v) continue;
      if ((x > 0 && ids[y * W + x - 1] !== v) || (x < W - 1 && ids[y * W + x + 1] !== v) ||
          (y > 0 && ids[(y - 1) * W + x] !== v) || (y < H - 1 && ids[(y + 1) * W + x] !== v)) ctx.fillRect(x, y, 1, 1);
    }
  }

  /* ---------- المشهد المصغّر في البطاقة ---------- */
  function drawThumb(cv, t) {
    var w = 96, h = 54, c = cv.getContext('2d');
    cv.width = w; cv.height = h;
    c.imageSmoothingEnabled = false;
    var s0 = hex(t.sky[0]), s1 = hex(t.sky[1]);
    for (var i = 0; i < 6; i++) {
      var m = mix(s0, s1, i / 5);
      c.fillStyle = 'rgb(' + m.map(Math.round).join(',') + ')';
      c.fillRect(0, Math.floor(i * h * 0.62 / 6), w, Math.ceil(h * 0.62 / 6) + 1);
    }
    c.fillStyle = '#f2b51e'; c.fillRect(76, 6, 8, 6); c.fillRect(77, 5, 6, 8); c.fillStyle = '#fff1a8'; c.fillRect(78, 7, 3, 2);
    var base = 38, far = t.far;
    c.fillStyle = far.color;
    for (var x = 0; x < w; x++) {
      var top;
      if (far.type === 'mountains') top = base - 6 - Math.abs(((x * 0.9) % 24) - 12) * 1.15 - (x % 48 < 24 ? 3 : 0);
      else if (far.type === 'dunes') top = base - 4 - 4 * Math.sin(x / 9) - 2 * Math.sin(x / 4.3);
      else if (far.type === 'hills') top = base - 6 - 5 * Math.abs(Math.sin(x / 14));
      else if (far.type === 'cliff') top = x > 18 && x < 74 ? base - 13 + (x % 6 === 0 ? 1 : 0) : base - 4 - Math.max(0, 6 - Math.abs(x - (x < 48 ? 18 : 74)));
      else top = base - 3 - (x % 20 < 10 ? 1 : 0);
      top = Math.round(top);
      c.fillRect(x, top, 1, base - top + 2);
      if (t.snow && far.type === 'mountains' && top < base - 15) { c.fillStyle = '#ffffff'; c.fillRect(x, top, 1, 2); c.fillStyle = far.color; }
    }
    if (t.mist) { c.fillStyle = 'rgba(255,255,255,0.55)'; c.fillRect(0, 22, w, 4); c.fillRect(10, 26, 40, 2); c.fillRect(60, 19, 30, 2); }
    c.fillStyle = t.ground; c.fillRect(0, base, w, h - base);
    c.fillStyle = 'rgba(0,0,0,0.08)';
    for (var gx = 2; gx < w; gx += 7) c.fillRect(gx, base + 4 + (gx % 3) * 3, 3, 1);
    if (t.sea) {
      c.fillStyle = '#3f86b0'; c.fillRect(0, 44, 34, 10);
      c.fillStyle = '#8cc6e4'; c.fillRect(4, 47, 5, 1); c.fillRect(16, 50, 6, 1); c.fillRect(26, 46, 4, 1);
      c.fillStyle = '#d6eef6'; c.fillRect(34, 44, 1, 10);
    }
    var props = t.props || [], gap = w / (props.length + 1);
    props.forEach(function (p, i) {
      var x = Math.round(gap * (i + 1) + (t.sea && i === 0 ? 14 : 0)), y = base + 2;
      prop(c, p, x, y);
    });
  }

  function px(c, col, x, y, w, h) { c.fillStyle = col; c.fillRect(x, y, w || 1, h || 1); }
  function prop(c, p, x, y) {
    if (p === 'palm') {
      px(c, '#6b4426', x, y - 13, 2, 13);
      px(c, '#2f7a2f', x - 5, y - 15, 12, 2); px(c, '#2f7a2f', x - 7, y - 13, 4, 2); px(c, '#2f7a2f', x + 5, y - 13, 4, 2);
      px(c, '#3f9a3a', x - 2, y - 17, 6, 2); px(c, '#c9701e', x - 1, y - 13, 2, 2);
    } else if (p === 'house') {
      px(c, '#b07a4c', x - 8, y - 12, 16, 12); px(c, '#8f5e36', x - 8, y - 13, 16, 1);
      for (var i = -8; i < 8; i += 3) px(c, '#8f5e36', x + i, y - 15, 2, 2);
      px(c, '#5a3a22', x - 2, y - 6, 4, 6); px(c, '#5a3a22', x - 6, y - 10, 2, 2); px(c, '#5a3a22', x + 4, y - 10, 2, 2);
    } else if (p === 'tower') {
      px(c, '#a8774b', x - 5, y - 20, 10, 20); px(c, '#f4ead6', x - 5, y - 20, 10, 2); px(c, '#f4ead6', x - 5, y - 13, 10, 1);
      px(c, '#5a3a22', x - 3, y - 17, 2, 2); px(c, '#5a3a22', x + 1, y - 17, 2, 2); px(c, '#5a3a22', x - 1, y - 6, 3, 6);
    } else if (p === 'tree') {
      px(c, '#5a3a22', x, y - 6, 2, 6); px(c, '#2f6f35', x - 4, y - 13, 10, 7); px(c, '#3f8a43', x - 2, y - 15, 6, 3);
    } else if (p === 'olive') {
      px(c, '#6b4426', x, y - 5, 2, 5); px(c, '#6f8a3a', x - 4, y - 11, 10, 6); px(c, '#8aa34a', x - 2, y - 12, 5, 2);
    } else if (p === 'rock') {
      px(c, '#7a675a', x - 6, y - 6, 12, 6); px(c, '#5b4a40', x - 4, y - 9, 7, 3); px(c, '#9a8676', x - 3, y - 8, 3, 1);
    } else if (p === 'fort') {
      px(c, '#b08b5c', x - 9, y - 11, 18, 11); px(c, '#b08b5c', x + 4, y - 17, 6, 6);
      for (var j = -9; j < 9; j += 3) px(c, '#8f6c43', x + j, y - 13, 2, 2);
      px(c, '#5a3a22', x - 1, y - 6, 3, 6);
    }
  }

  /* ---------- الشخصيتان ---------- */
  function drawChar(cv, ch) {
    var rows = SA.Art.CHARACTERS[ch].idle, s = 2;
    cv.width = rows[0].length * s; cv.height = rows.length * s;
    var c = cv.getContext('2d');
    rows.forEach(function (row, y) {
      for (var x = 0; x < row.length; x++) {
        var k = row[x];
        if (k === '.') continue;
        c.fillStyle = SA.Art.PAL[k];
        c.fillRect(x * s, y * s, s, s);
      }
    });
  }

  /* ---------- التكبير والتحريك ---------- */
  function view() { var r = el.viewport.getBoundingClientRect(); return { w: r.width, h: r.height, l: r.left, t: r.top }; }

  // لا تبتعد الخريطة كثيرًا: يبقى جزء من المملكة ظاهرًا دائمًا
  function clamp() {
    var v = view(), m = 60;
    tx = Math.min(v.w - m - box.x0 * z, Math.max(m - box.x1 * z, tx));
    ty = Math.min(v.h - m - box.y0 * z, Math.max(m - box.y1 * z, ty));
  }

  function apply() {
    clamp();
    el.world.style.transform = 'translate(' + Math.round(tx) + 'px,' + Math.round(ty) + 'px)';
    var cw = Math.round(W * z) + 'px', chh = Math.round(H * z) + 'px';
    el.canvas.style.width = cw; el.canvas.style.height = chh;
    el.sel.style.width = cw; el.sel.style.height = chh;
    el.path.setAttribute('width', W * z); el.path.setAttribute('height', H * z);
    el.path.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    Object.keys(pins).forEach(function (id) {
      var p = pins[id];
      p.el.style.left = Math.round(p.x * z) + 'px';
      p.el.style.top = Math.round(p.y * z) + 'px';
    });
    placeChars();
    if (Math.abs(z - lastLayoutZ) > 0.001) layoutLabels();
  }

  /* حجم العلامات يتبع التكبير، وأسماء المناطق تختار مكانًا لا يتداخل مع غيره.
     إذا لم يوجد مكان، يُخفى الاسم حتى يكبّر اللاعب الخريطة (المنطقة المختارة والمفتوحة لها الأولوية). */
  var lastLayoutZ = -1;
  function layoutLabels() {
    lastLayoutZ = z;
    var dot = Math.max(22, Math.min(34, Math.round(z * 9.5)));
    var font = dot < 26 ? 10.5 : dot < 30 ? 11.5 : 12.5;
    el.root.style.setProperty('--pin', dot + 'px');
    el.root.style.setProperty('--pin-font', font + 'px');
    var r = dot / 2, gap = 3, boxes = [];
    var ids = Object.keys(pins);
    ids.forEach(function (id) {
      var p = pins[id];
      boxes.push({ id: id, l: p.x * z - r, r: p.x * z + r, t: p.y * z - r, b: p.y * z + r });
    });
    if (charXY) {
      var cx = charXY[0] * z, cy = charXY[1] * z;
      boxes.push({ l: cx - 24, r: cx + 24, t: cy - r - 32, b: cy - r });
    }
    // الأولوية: المختارة ثم المفتوحة ثم البقية بترتيب الرحلة
    var orderIds = ids.slice().sort(function (a, b) {
      function rank(id) { return id === selected ? 0 : state(id).unlocked ? 1 : 2; }
      return rank(a) - rank(b) || R.order.indexOf(a) - R.order.indexOf(b);
    });
    orderIds.forEach(function (id) {
      var p = pins[id], lab = p.el.querySelector('.mpin-label');
      lab.style.visibility = 'hidden';
      p.el.className = p.el.className.replace(/\blabel-\w+/g, '').trim();
      p.el.classList.remove('no-label'); // ليُقاس الاسم بحجمه الحقيقي
      p.el.classList.add('label-bottom');
      var w = lab.offsetWidth, h = lab.offsetHeight, x = p.x * z, y = p.y * z;
      var pref = R.list[id].label || 'bottom';
      var dirs = [pref].concat(['bottom', 'top', 'right', 'left', 'br', 'bl', 'tr', 'tl'].filter(function (d) { return d !== pref; }));
      var o = Math.round(r * 0.72); // الزوايا: الاسم مائل بجانب العلامة
      var chosen = null, rect = null;
      for (var i = 0; i < dirs.length && !chosen; i++) {
        var d = dirs[i], q;
        if (d === 'bottom') q = { l: x - w / 2, r: x + w / 2, t: y + r + gap, b: y + r + gap + h };
        else if (d === 'top') q = { l: x - w / 2, r: x + w / 2, t: y - r - gap - h, b: y - r - gap };
        else if (d === 'right') q = { l: x + r + gap, r: x + r + gap + w, t: y - h / 2, b: y + h / 2 };
        else if (d === 'left') q = { l: x - r - gap - w, r: x - r - gap, t: y - h / 2, b: y + h / 2 };
        else if (d === 'br') q = { l: x + o, r: x + o + w, t: y + o, b: y + o + h };
        else if (d === 'bl') q = { l: x - o - w, r: x - o, t: y + o, b: y + o + h };
        else if (d === 'tr') q = { l: x + o, r: x + o + w, t: y - o - h, b: y - o };
        else q = { l: x - o - w, r: x - o, t: y - o - h, b: y - o };
        // هامش 2px لتجنّب التلامس بسبب تقريب المواضع (علامة المنطقة نفسها لا تُحسب في الزوايا)
        var hit = boxes.some(function (b) {
          if (b.id === id && d.length === 2) return false;
          return q.l < b.r + 2 && q.r > b.l - 2 && q.t < b.b + 2 && q.b > b.t - 2;
        });
        if (!hit) { chosen = d; rect = q; }
      }
      p.el.classList.remove('label-bottom');
      p.el.classList.add('label-' + (chosen || pref));
      p.el.classList.toggle('no-label', !chosen);
      lab.style.visibility = '';
      if (rect) boxes.push(rect);
    });
  }

  function placeChars() {
    if (!charXY) return;
    el.chars.style.left = Math.round(charXY[0] * z) + 'px';
    el.chars.style.top = Math.round(charXY[1] * z) + 'px';
  }

  function zoomAt(nz, cx, cy) {
    nz = Math.max(zMin, Math.min(zMax, nz));
    var wx = (cx - tx) / z, wy = (cy - ty) / z;
    z = nz; tx = cx - wx * z; ty = cy - wy * z;
    apply();
  }

  // البطاقة على الجانب (شاشات عريضة وجوال بالعرض) أو في الأسفل (جوال بالطول)
  var SIDE_MQ = '(min-width: 900px) and (min-height: 500px), (orientation: landscape) and (min-width: 640px)';
  function cardSide() { return !!(window.matchMedia && matchMedia(SIDE_MQ).matches); }

  // المساحة الظاهرة من الخريطة (بدون البطاقة وأزرار التكبير)
  function freeArea() {
    var v = view(), a = { x0: 56, y0: 8, x1: v.w - 8, y1: v.h - 8 };
    if (el.card && !el.card.hidden) {
      var r = el.card.getBoundingClientRect();
      if (cardSide()) a.x1 = Math.min(a.x1, r.left - v.l - 8);
      else a.y1 = Math.min(a.y1, r.top - v.t - 8);
    }
    return a;
  }

  function fit(animate) {
    var a = freeArea();
    var bw = box.x1 - box.x0, bh = box.y1 - box.y0;
    var aw = Math.max(80, a.x1 - a.x0), ah = Math.max(80, a.y1 - a.y0);
    zFit = Math.min(aw / bw, ah / bh);
    zMin = zFit * 0.8;
    zMax = Math.max(zFit * 4, 9);
    var nz = zFit, ntx = a.x0 + aw / 2 - (box.x0 + bw / 2) * nz, nty = a.y0 + ah / 2 - (box.y0 + bh / 2) * nz;
    if (animate) flyTo(nz, ntx, nty, 380); else { z = nz; tx = ntx; ty = nty; apply(); }
  }

  function flyTo(nz, ntx, nty, dur, done) {
    cancelAnimationFrame(anim);
    var z0 = z, x0 = tx, y0 = ty, t0 = performance.now();
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) dur = 1;
    (function step(now) {
      var k = Math.min(1, (now - t0) / dur), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      z = z0 + (nz - z0) * e; tx = x0 + (ntx - x0) * e; ty = y0 + (nty - y0) * e;
      apply();
      if (k < 1) anim = requestAnimationFrame(step); else if (done) done();
    })(t0);
  }

  // إذا كانت المنطقة مخفية خلف البطاقة أو خارج الشاشة، تتحرك الخريطة بنعومة حتى تظهر
  function focus(id) {
    var p = pins[id], a = freeArea(), m = 44;
    var sx = tx + p.x * z, sy = ty + p.y * z;
    if (sx > a.x0 + m && sx < a.x1 - m && sy > a.y0 + m && sy < a.y1 - m) return;
    flyTo(z, (a.x0 + a.x1) / 2 - p.x * z, (a.y0 + a.y1) / 2 - p.y * z, 420);
  }

  function bindGestures() {
    var vp = el.viewport;
    vp.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.map-ctrl')) return;
      pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      var keys = Object.keys(pointers);
      if (keys.length === 1) gesture = { type: 'pan', sx: e.clientX, sy: e.clientY, tx: tx, ty: ty, moved: false };
      else if (keys.length === 2) {
        var a = pointers[keys[0]], b = pointers[keys[1]];
        gesture = { type: 'pinch', d: Math.hypot(a.x - b.x, a.y - b.y), z: z, moved: true };
      }
      cancelAnimationFrame(anim);
    });
    window.addEventListener('pointermove', function (e) {
      if (!isOpen || !pointers[e.pointerId] || !gesture) return;
      pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      var v = view(), keys = Object.keys(pointers);
      if (gesture.type === 'pan' && keys.length === 1) {
        var dx = e.clientX - gesture.sx, dy = e.clientY - gesture.sy;
        if (!gesture.moved && Math.hypot(dx, dy) < 8) return;
        gesture.moved = true;
        tx = gesture.tx + dx; ty = gesture.ty + dy;
        apply();
      } else if (gesture.type === 'pinch' && keys.length >= 2) {
        var a = pointers[keys[0]], b = pointers[keys[1]];
        var d = Math.hypot(a.x - b.x, a.y - b.y);
        zoomAt(gesture.z * d / gesture.d, (a.x + b.x) / 2 - v.l, (a.y + b.y) / 2 - v.t);
      }
    }, { passive: true });
    function up(e) {
      if (!pointers[e.pointerId]) return;
      delete pointers[e.pointerId];
      if (gesture && gesture.moved) { suppressClick = true; setTimeout(function () { suppressClick = false; }, 60); }
      var keys = Object.keys(pointers);
      if (!keys.length) gesture = null;
      else if (keys.length === 1) { var p = pointers[keys[0]]; gesture = { type: 'pan', sx: p.x, sy: p.y, tx: tx, ty: ty, moved: true }; }
    }
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    vp.addEventListener('wheel', function (e) {
      e.preventDefault();
      var v = view();
      zoomAt(z * Math.exp(-e.deltaY * 0.0016), e.clientX - v.l, e.clientY - v.t);
    }, { passive: false });
    vp.addEventListener('touchmove', function (e) { e.preventDefault(); }, { passive: false });
    window.addEventListener('resize', function () { if (isOpen) setTimeout(function () { setTop(); fit(false); }, 60); });
  }

  /* ---------- العلامات والمسار ---------- */
  var ICON = {
    lock: '<svg viewBox="0 0 8 9" aria-hidden="true"><rect x="2" y="0" width="4" height="1" fill="currentColor"/><rect x="1" y="1" width="1" height="3" fill="currentColor"/><rect x="6" y="1" width="1" height="3" fill="currentColor"/><rect x="0" y="4" width="8" height="5" fill="currentColor"/><rect x="3" y="5" width="2" height="2" fill="#24140c"/></svg>',
    star: '<svg viewBox="0 0 9 9" aria-hidden="true"><path fill="currentColor" d="M4 0h1v2h1v1h3v1H8v1H7v1h1v3H7V8H6V7H3v1H2v1H1V6h1V5H1V4H0V3h3V2h1z"/></svg>'
  };

  function buildPins() {
    el.pins.innerHTML = '';
    pins = {};
    R.order.forEach(function (id, i) {
      var r = R.list[id], pin = G.regions[r.code].pin;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'mpin label-' + (r.label || 'bottom');
      b.setAttribute('data-id', id);
      b.innerHTML = '<span class="mpin-dot"><span class="mpin-ico"></span></span><span class="mpin-label">' + r.short + '</span>';
      b.addEventListener('click', function (e) {
        e.preventDefault();
        if (suppressClick) return;
        select(id, true);
      });
      el.pins.appendChild(b);
      pins[id] = { el: b, x: pin[0], y: pin[1], n: i + 1 };
    });
    refreshPins();
  }

  function refreshPins() {
    R.order.forEach(function (id) {
      var st = state(id), p = pins[id], b = p.el;
      b.classList.toggle('open', st.unlocked);
      b.classList.toggle('done', st.done);
      b.classList.toggle('locked', !st.unlocked);
      b.querySelector('.mpin-ico').innerHTML = st.done ? ICON.star : st.unlocked ? String(p.n) : ICON.lock;
      b.setAttribute('aria-label', R.list[id].name + ' — ' + (st.done ? 'مكتملة' : st.unlocked ? 'مفتوحة' : 'مقفلة'));
    });
    drawPath();
  }

  // طريق الرحلة: من منطقة لأخرى حسب الترتيب، الجزء المقطوع ذهبي، والقادم منقّط
  function drawPath() {
    var open = unlockedIds();
    var last = open.length ? R.order.indexOf(open[open.length - 1]) : 0;
    var upto = Math.min(R.order.length - 1, last + 1);
    var done = [], next = [];
    for (var i = 0; i <= upto; i++) {
      var p = pins[R.order[i]];
      if (i <= last) done.push(p.x + ',' + p.y);
      if (i >= last) next.push(p.x + ',' + p.y);
    }
    el.path.innerHTML =
      (done.length > 1 ? '<polyline class="road done" points="' + done.join(' ') + '"/>' : '') +
      (next.length > 1 ? '<polyline class="road next" points="' + next.join(' ') + '"/>' : '');
  }

  /* ---------- البطاقة ---------- */
  function select(id, userAction) {
    var r = R.list[id], st = state(id);
    selected = id;
    Object.keys(pins).forEach(function (k) { pins[k].el.classList.toggle('selected', k === id); });
    paintSelection(r.code);
    lastLayoutZ = -1; layoutLabels();
    el.cardTitle.textContent = r.name;
    el.cardDesc.textContent = r.desc;
    drawThumb(el.cardThumb, r.thumb);
    el.card.classList.toggle('is-locked', !st.unlocked);
    var chip = st.done ? 'مكتملة ★' : st.unlocked ? 'مفتوحة' : (st.playable ? 'مقفلة' : 'قريبًا');
    el.cardChip.textContent = chip;
    el.cardChip.className = 'mcard-chip ' + (st.done ? 'done' : st.unlocked ? 'open' : 'locked');
    el.cardNote.textContent = st.unlocked ? (st.best !== null ? 'أفضل نتيجة لك هنا: ' + st.best : 'جاهزة للمغامرة!') : st.reason;
    el.cardStart.hidden = !st.unlocked;
    el.cardLock.hidden = st.unlocked;
    el.card.hidden = false;
    el.card.classList.remove('pop'); void el.card.offsetWidth; el.card.classList.add('pop');
    if (!st.unlocked && userAction) {
      var b = pins[id].el;
      b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
      SA.Sound.play('hurt');
    } else if (userAction) {
      SA.Sound.play('coin');
      if (charAt !== id) walkTo(id);
    }
    focus(id);
    if (userAction && st.unlocked) { try { el.cardStart.focus({ preventScroll: true }); } catch (e) { /* */ } }
  }

  function closeCard() {
    el.card.hidden = true;
    selected = null;
    paintSelection(null);
    Object.keys(pins).forEach(function (k) { pins[k].el.classList.remove('selected'); });
  }

  // مطلق ونورة يقفزان على الطريق إلى المنطقة
  function walkTo(id, cb) {
    var from = charXY ? charXY.slice() : [pins[id].x, pins[id].y], to = [pins[id].x, pins[id].y];
    charAt = id;
    SA.Progress.setMapAt(id);
    var t0 = performance.now(), dist = Math.hypot(to[0] - from[0], to[1] - from[1]);
    var dur = Math.min(1400, 350 + dist * 9);
    el.chars.classList.add('walking');
    (function step(now) {
      var k = Math.min(1, (now - t0) / dur);
      var e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      var hop = Math.abs(Math.sin(k * Math.PI * Math.max(2, Math.round(dist / 12)))) * 3;
      charXY = [from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e - hop / Math.max(z, 1) * 2];
      placeChars();
      if (k < 1 && isOpen) requestAnimationFrame(step);
      else { charXY = to; placeChars(); el.chars.classList.remove('walking'); if (cb) cb(); }
    })(t0);
  }

  function startSelected() {
    if (!selected) return false;
    var st = state(selected);
    if (!st.unlocked) { select(selected, true); return false; } // لا دخول لمنطقة مقفلة
    SA.Progress.setMapAt(selected);
    close(true);
    app.start(st.levelId);
    return true;
  }

  /* ---------- البناء والفتح ---------- */
  function build() {
    G = SA.MapGeo; R = SA.Regions;
    W = G.w; H = G.h;
    el.root = document.getElementById('mapScreen');
    el.viewport = document.getElementById('mapViewport');
    el.world = document.getElementById('mapWorld');
    el.canvas = document.getElementById('mapCanvas');
    el.sel = document.getElementById('mapSel');
    el.path = document.getElementById('mapPath');
    el.pins = document.getElementById('mapPins');
    el.chars = document.getElementById('mapChars');
    el.card = document.getElementById('mapCard');
    el.cardTitle = document.getElementById('mcardTitle');
    el.cardDesc = document.getElementById('mcardDesc');
    el.cardThumb = document.getElementById('mcardThumb');
    el.cardChip = document.getElementById('mcardChip');
    el.cardNote = document.getElementById('mcardNote');
    el.cardStart = document.getElementById('mcardStart');
    el.cardLock = document.getElementById('mcardLock');
    el.canvas.width = W; el.canvas.height = H;
    el.sel.width = W; el.sel.height = H;
    rasterize();
    var chars = el.chars.querySelectorAll('canvas');
    drawChar(chars[0], 'boy');
    drawChar(chars[1], 'girl');
    function click(id, fn) { document.getElementById(id).addEventListener('click', function (e) { e.preventDefault(); fn(); }); }
    click('mapBack', function () { back(true); });
    click('mapZoomIn', function () { var v = view(); zoomAt(z * 1.5, v.w / 2, v.h / 2); });
    click('mapZoomOut', function () { var v = view(); zoomAt(z / 1.5, v.w / 2, v.h / 2); });
    click('mapFit', function () { fit(true); });
    click('mcardClose', closeCard);
    click('mcardStart', startSelected);
    bindGestures();
    built = true;
  }

  function open(a) {
    app = a || app || SA.App;
    if (!built) build();
    isOpen = true;
    paint();
    buildPins();
    lastLayoutZ = -1;
    SA.UI.show('map');
    setTop();
    if (app.game) app.game.scene.pause('Game'); // توفير البطارية خلف الخريطة
    fit(false);
    el.root.classList.remove('enter'); void el.root.offsetWidth; el.root.classList.add('enter');

    // مكان الشخصيتين + حركة المنطقة المفتوحة حديثًا
    var open = unlockedIds(), seen = SA.Progress.seen();
    var fresh = open.filter(function (id) { return seen.indexOf(id) < 0; });
    var at = SA.Progress.mapAt();
    if (!at || !pins[at] || open.indexOf(at) < 0) at = open[0] || R.order[0];
    charAt = at;
    charXY = [pins[at].x, pins[at].y];
    placeChars();
    el.chars.hidden = false;
    SA.Progress.markSeen(open);
    var target = at;
    if (seen.length && fresh.length) {
      target = fresh[fresh.length - 1];
      var b = pins[target].el;
      b.classList.add('unlocking');
      setTimeout(function () { b.classList.remove('unlocking'); }, 1600);
      SA.UI.toast('فُتحت منطقة جديدة: ' + R.list[target].short + '!');
      SA.Sound.play('power');
      setTimeout(function () { if (isOpen) walkTo(target, function () { select(target, false); }); }, 700);
    } else {
      select(target, false);
    }
    fit(false); // بعد ظهور البطاقة: المملكة كاملة في المساحة الباقية
  }

  // ارتفاع الشريط العلوي (البطاقة الجانبية تبدأ تحته)
  function setTop() {
    var bar = el.root.querySelector('.map-top');
    el.root.style.setProperty('--map-top', Math.round(bar.getBoundingClientRect().height) + 'px');
  }

  function close(starting) {
    if (!isOpen) return;
    isOpen = false;
    pointers = {}; gesture = null;
    closeCard();
    if (!starting && app && app.game) app.game.scene.resume('Game');
  }

  // رجوع: يغلق البطاقة أولًا، ثم يرجع للشاشة الرئيسية
  function back(toMenu) {
    if (!isOpen) return;
    if (!toMenu && !el.card.hidden) { closeCard(); return; }
    close(false);
    SA.UI.show('menu');
  }

  return {
    open: open,
    back: function () { back(false); },
    close: function () { close(false); },
    isOpen: function () { return isOpen; },
    // Enter: يبدأ المنطقة المختارة إن كانت مفتوحة
    confirm: function () { return isOpen ? (startSelected() || true) : false; },
    select: function (id) { if (isOpen) select(id, true); },
    state: state,
    // للاختبار الآلي
    _debug: function () {
      return { z: z, zFit: zFit, tx: tx, ty: ty, selected: selected, charAt: charAt, charXY: charXY, W: W, H: H, box: box };
    }
  };
})();
