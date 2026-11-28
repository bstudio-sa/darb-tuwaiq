/*
  إعدادات التحكم لأزرار اللمس: الحجم، الشفافية، ومكان كل زر.
  - تُحفظ على هذا الجهاز فقط (localStorage: sa_controls_v1)، فكل جهاز له إعداداته.
  - الأماكن تُحفظ كنِسَب من عرض وارتفاع الشاشة، ولكل اتجاه (عرضي/طولي) أماكنه الخاصة،
    فتبقى مناسبة مهما اختلف مقاس الجوال.
  - قبل عرض الأزرار تُطبَّق قيود: داخل الشاشة، تحت شريط العدادات، بعيدًا عن منطقة الشخصية
    (وسط شاشة اللعب حيث تتحرك الكاميرا معها)، وبدون تداخل بين الأزرار.
  - اللمس المتعدد لا يتأثر: الأزرار نفسها (data-act) ونظام الإدخال نفسه في input.js.
*/
window.SA = window.SA || {};

SA.Controls = (function () {
  'use strict';

  var KEY = 'sa_controls_v1';
  var ACTS = ['left', 'right', 'jump', 'throw'];
  var SIZES = { small: 0.8, medium: 1, large: 1.22 };
  var BASE = { left: 72, right: 72, jump: 88, throw: 72 }; // المقاس المتوسط بالبكسل
  var GAP = 12, PAD = 14, HUD_H = 64;
  // منطقة الشخصية بإحداثيات اللعبة (960×544): الكاميرا تتبع الشخصية بمنطقة 120×80 في الوسط
  var PLAYER_ZONE = { l: 372, r: 588, t: 40, b: 404 };

  var st = load();
  var root = null, btns = {}, zoneEl = null, barEl = null, screenEl = null, msgEl = null;
  var segBtns = [], opInput = null, opOut = null, samples = [];
  var ret = 'menu', editing = false, drag = null, last = null, msgTimer = null;

  function defaults() { return { size: 'medium', opacity: 100, pos: { land: {}, port: {} } }; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function load() {
    var s = defaults(), o = null;
    try { o = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { o = null; }
    if (o && typeof o === 'object') {
      if (SIZES[o.size]) s.size = o.size;
      if (typeof o.opacity === 'number' && isFinite(o.opacity)) s.opacity = clamp(Math.round(o.opacity), 25, 100);
      ['land', 'port'].forEach(function (k) {
        var src = o.pos && o.pos[k];
        if (!src) return;
        ACTS.forEach(function (a) {
          var p = src[a];
          if (p && isFinite(p.x) && isFinite(p.y)) s.pos[k][a] = { x: clamp(p.x, 0, 1), y: clamp(p.y, 0, 1) };
        });
      });
    }
    return s;
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* التخزين غير متاح */ }
  }

  /* ---------- القياسات ---------- */
  var probe = null;
  function insets() {
    if (!probe) {
      probe = document.createElement('div');
      probe.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;' +
        'padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);';
      document.body.appendChild(probe);
    }
    var cs = getComputedStyle(probe);
    return { t: parseFloat(cs.paddingTop) || 0, r: parseFloat(cs.paddingRight) || 0, b: parseFloat(cs.paddingBottom) || 0, l: parseFloat(cs.paddingLeft) || 0 };
  }

  function viewport() {
    var W = window.innerWidth, H = window.innerHeight, ins = insets();
    return {
      W: W, H: H, ori: W >= H ? 'land' : 'port',
      minX: ins.l + PAD, maxX: W - ins.r - PAD,
      minY: ins.t + HUD_H, maxY: H - ins.b - 12,
      small: Math.min(W, H) <= 420
    };
  }

  function sizeOf(a, v, size) {
    return Math.round(BASE[a] * SIZES[size || st.size] * (v.small ? 0.86 : 1));
  }

  // منطقة الشخصية على الشاشة (حسب مكان ومقاس لوحة اللعبة الفعلي)
  function playerZone() {
    var cv = document.querySelector('#game canvas');
    if (!cv) return null;
    var r = cv.getBoundingClientRect();
    if (!r.width || !r.height) return null;
    var k = r.width / SA.WIDTH;
    return { l: r.left + PLAYER_ZONE.l * k, r: r.left + PLAYER_ZONE.r * k, t: r.top + PLAYER_ZONE.t * k, b: r.top + PLAYER_ZONE.b * k };
  }

  function defaultPos(v, S) {
    var P = {
      left: { x: v.minX + S.left / 2, y: v.maxY - S.left / 2 },
      right: { x: v.minX + S.left + GAP + S.right / 2, y: v.maxY - S.right / 2 },
      jump: { x: v.maxX - S.jump / 2, y: v.maxY - S.jump / 2 }
    };
    P.throw = { x: P.jump.x, y: P.jump.y - S.jump / 2 - GAP - S.throw / 2 };
    return P;
  }

  function inBounds(p, r, v) {
    p.x = clamp(p.x, v.minX + r, Math.max(v.minX + r, v.maxX - r));
    p.y = clamp(p.y, v.minY + r, Math.max(v.minY + r, v.maxY - r));
  }

  function hitsZone(p, r, z) {
    return !!z && p.x + r > z.l && p.x - r < z.r && p.y + r > z.t && p.y - r < z.b;
  }

  // يخرج الزر من منطقة الشخصية بأقصر مسافة (يسار/يمين/أسفل) مع البقاء داخل الشاشة
  function outOfZone(p, r, z, v) {
    if (!hitsZone(p, r, z)) return;
    var opts = [
      { x: z.l - r - 2, y: p.y },
      { x: z.r + r + 2, y: p.y },
      { x: p.x, y: z.b + r + 2 }
    ].filter(function (o) {
      return o.x - r >= v.minX - 0.5 && o.x + r <= v.maxX + 0.5 && o.y - r >= v.minY - 0.5 && o.y + r <= v.maxY + 0.5;
    });
    if (!opts.length) return;
    opts.sort(function (a, b) { return Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y); });
    p.x = opts[0].x; p.y = opts[0].y;
  }

  // يطبق القيود: داخل الشاشة، خارج منطقة الشخصية، وبدون تداخل (الزر المثبّت لا يتحرك)
  function resolve(P, S, v, z, pinned) {
    for (var it = 0; it < 12; it++) {
      ACTS.forEach(function (a) { inBounds(P[a], S[a] / 2, v); outOfZone(P[a], S[a] / 2, z, v); });
      var moved = false;
      for (var i = 0; i < ACTS.length; i++) {
        for (var j = i + 1; j < ACTS.length; j++) {
          var a = ACTS[i], b = ACTS[j], pa = P[a], pb = P[b];
          var need = S[a] / 2 + S[b] / 2 + 6;
          var dx = pb.x - pa.x, dy = pb.y - pa.y, d = Math.hypot(dx, dy);
          if (d >= need) continue;
          moved = true;
          if (d < 0.01) { dx = 1; dy = 0; d = 1; }
          var push = need - d, ux = dx / d, uy = dy / d;
          // الزر المسحوب يثبت أولًا؛ وإذا كان الزر الآخر محشورًا عند حافة الشاشة يتنازل الاثنان
          var wa = (pinned && it < 6) ? (a === pinned ? 0 : b === pinned ? 1 : 0.5) : 0.5, wb = 1 - wa;
          pa.x -= ux * push * wa; pa.y -= uy * push * wa;
          pb.x += ux * push * wb; pb.y += uy * push * wb;
        }
      }
      if (!moved) break;
    }
    ACTS.forEach(function (a) { inBounds(P[a], S[a] / 2, v); });
  }

  function compute(pinned, override) {
    var v = viewport(), S = {}, P = {}, z = playerZone();
    ACTS.forEach(function (a) { S[a] = sizeOf(a, v); });
    var def = defaultPos(v, S), saved = st.pos[v.ori] || {};
    ACTS.forEach(function (a) {
      var o = override && override[a];
      var c = saved[a];
      P[a] = o ? { x: o.x, y: o.y } : c ? { x: c.x * v.W, y: c.y * v.H } : { x: def[a].x, y: def[a].y };
    });
    resolve(P, S, v, z, pinned);
    return { v: v, S: S, P: P, z: z };
  }

  function place(a, x, y, s) {
    var b = btns[a];
    if (!b) return;
    b.style.width = s + 'px';
    b.style.height = s + 'px';
    b.style.left = Math.round(x - s / 2) + 'px';
    b.style.top = Math.round(y - s / 2) + 'px';
    b.style.fontSize = Math.round(s * (a === 'jump' ? 0.26 : 0.22)) + 'px';
  }

  function layout(pinned, override) {
    if (!root) return null;
    var L = compute(pinned, override);
    ACTS.forEach(function (a) { place(a, L.P[a].x, L.P[a].y, L.S[a]); });
    root.style.setProperty('--tb-op', (st.opacity / 100).toFixed(2));
    if (zoneEl && L.z) {
      zoneEl.style.left = L.z.l + 'px';
      zoneEl.style.top = L.z.t + 'px';
      zoneEl.style.width = (L.z.r - L.z.l) + 'px';
      zoneEl.style.height = (L.z.b - L.z.t) + 'px';
    }
    last = L;
    return L;
  }

  /* ---------- شاشة الإعدادات ---------- */
  function syncForm() {
    segBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-size') === st.size ? 'true' : 'false'); });
    opInput.value = st.opacity;
    opOut.textContent = st.opacity + '%';
    var v = viewport();
    samples.forEach(function (el) {
      var s = Math.round(sizeOf(el.classList.contains('jump') ? 'jump' : 'left', v) * 0.8);
      el.style.width = s + 'px';
      el.style.height = s + 'px';
      el.style.opacity = (st.opacity / 100).toFixed(2);
      el.style.fontSize = Math.round(s * 0.26) + 'px';
    });
  }

  function say(msg) {
    msgEl.textContent = msg;
    clearTimeout(msgTimer);
    msgTimer = setTimeout(function () { msgEl.textContent = ''; }, 2600);
  }

  function openScreen(from) {
    ret = from === 'pause' ? 'pause' : 'menu';
    syncForm();
    msgEl.textContent = '';
    SA.UI.show('controls');
  }

  function back() { SA.UI.show(ret); }

  /* ---------- وضع تحريك الأزرار ---------- */
  function startEdit() {
    editing = true;
    SA.Input.clear();
    screenEl.hidden = true;
    root.hidden = false;
    root.classList.add('editing');
    zoneEl.hidden = false;
    barEl.hidden = false;
    layout();
  }

  function finishEdit() {
    if (!editing) return;
    editing = false;
    drag = null;
    root.classList.remove('editing');
    ACTS.forEach(function (a) { btns[a].classList.remove('dragging', 'bad'); });
    zoneEl.hidden = true;
    zoneEl.classList.remove('warn');
    barEl.hidden = true;
    save();
    SA.UI.show('controls');
    say('تم حفظ أماكن الأزرار على هذا الجهاز');
  }

  function saveAll(L) {
    var o = {};
    ACTS.forEach(function (a) { o[a] = { x: L.P[a].x / L.v.W, y: L.P[a].y / L.v.H }; });
    st.pos[L.v.ori] = o;
    save();
  }

  function onDown(e) {
    if (!editing) return;
    var b = e.target.closest ? e.target.closest('.tbtn[data-act]') : null;
    if (!b || drag) return;
    e.preventDefault();
    e.stopPropagation();
    var a = b.getAttribute('data-act');
    var L = last || layout();
    drag = { a: a, id: e.pointerId, dx: e.clientX - L.P[a].x, dy: e.clientY - L.P[a].y, P: {} };
    ACTS.forEach(function (k) { drag.P[k] = { x: L.P[k].x, y: L.P[k].y }; });
    b.classList.add('dragging');
  }

  function onMove(e) {
    if (!drag || e.pointerId !== drag.id) return;
    e.preventDefault();
    var v = viewport(), a = drag.a, s = sizeOf(a, v);
    var p = { x: e.clientX - drag.dx, y: e.clientY - drag.dy };
    inBounds(p, s / 2, v);
    drag.P[a] = p;
    place(a, p.x, p.y, s);
    var bad = hitsZone(p, s / 2, playerZone());
    btns[a].classList.toggle('bad', bad);
    zoneEl.classList.toggle('warn', bad);
  }

  function onUp(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var a = drag.a, P = drag.P;
    btns[a].classList.remove('dragging', 'bad');
    zoneEl.classList.remove('warn');
    drag = null;
    // الزر المسحوب يثبت، والبقية تبتعد عنه إذا تداخلت
    saveAll(layout(a, P));
  }

  function resetPositions() {
    st.pos = { land: {}, port: {} };
    save();
    layout();
  }

  function resetAll() {
    st = defaults();
    save();
    syncForm();
    layout();
    say('رجعت الإعدادات الافتراضية');
  }

  var pending = 0;
  function relayout() {
    cancelAnimationFrame(pending);
    pending = requestAnimationFrame(function () { layout(); if (!screenEl.hidden) syncForm(); });
    setTimeout(function () { layout(); }, 250); // بعد أن تعيد Phaser ضبط مقاس اللعبة
  }

  return {
    init: function () {
      root = document.getElementById('touch');
      zoneEl = document.getElementById('ctrlZone');
      barEl = document.getElementById('ctrlBar');
      screenEl = document.getElementById('controls');
      msgEl = document.getElementById('ctrlMsg');
      opInput = document.getElementById('ctrlOpacity');
      opOut = document.getElementById('ctrlOpacityOut');
      samples = Array.prototype.slice.call(document.querySelectorAll('.ctrl-preview .sample'));
      segBtns = Array.prototype.slice.call(document.querySelectorAll('.seg-btn[data-size]'));
      ACTS.forEach(function (a) { btns[a] = root.querySelector('.tbtn[data-act="' + a + '"]'); });

      function click(id, fn) {
        var el = document.getElementById(id);
        el.addEventListener('click', function (e) { e.preventDefault(); fn(); });
      }
      segBtns.forEach(function (b) {
        b.addEventListener('click', function (e) {
          e.preventDefault();
          st.size = b.getAttribute('data-size');
          save(); syncForm(); layout();
        });
      });
      opInput.addEventListener('input', function () {
        st.opacity = clamp(parseInt(opInput.value, 10) || 100, 25, 100);
        save(); syncForm(); layout();
      });
      click('btnCtrlMove', startEdit);
      click('btnCtrlReset', resetAll);
      click('btnCtrlBack', back);
      click('btnEditDone', finishEdit);
      click('btnEditReset', resetPositions);

      root.addEventListener('pointerdown', onDown, true);
      window.addEventListener('pointermove', onMove, { passive: false });
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
      window.addEventListener('resize', relayout);
      window.addEventListener('orientationchange', relayout);
      layout();
      setTimeout(layout, 300);
    },
    layout: layout,
    open: openScreen,
    back: back,
    finishEdit: finishEdit,
    isOpen: function () { return !!screenEl && !screenEl.hidden; },
    isEditing: function () { return editing; },
    settings: function () { return JSON.parse(JSON.stringify(st)); },
    // للاختبار الآلي: مواضع الأزرار الحالية ومنطقة الشخصية
    _state: function () { return last; }
  };
})();
