/*
  نظام الألغاز البيئية (وحدة مستقلة قابلة لإعادة الاستخدام في أي عالم)
  ------------------------------------------------------------
  يعمل باللمس بدون أزرار جديدة: كل التفاعل بالمشي والقفز واللمس.
  المرحلة تذكر الحقل puzzles: { ... } وكلها اختيارية:

    plates:   مفاتيح أرضية تُضغط بالوقوف عليها أو بصخرة       [{ id, col, latch }]   latch = تبقى مفعّلة بعد أول ضغطة
    gates:    بوابات/ممرات تُفتح بإشارة                         [{ col, row, h, link }]
    rocks:    صخور تُدفع بالمشي نحوها (heavy = تحتاج قدرة الثِّقل) [{ col, heavy }]
    symbols:  أحجار رموز هندسية (خيالية): القفز عليها يقلب رمزها  [{ col, set, target, n }]
    tablets:  لوحة توضح الترتيب المطلوب لمجموعة رموز            [{ col, set }]
    lanterns: فوانيس تُشعل باللمس (dur ثوانٍ، 0 = دائم)         [{ id, col, row, dur }]
    bridges:  ممرات ضوء/خشب تظهر وتصير صلبة بإشارة              [{ col, row, len, link }]
    seesaws:  منصتان متوازنتان: الثقل على واحدة يرفع الأخرى     [{ a: {col,row,len}, b: {col,row,len}, drop }]
    resets:   حجر إعادة ضبط: لمسه يعيد ألغاز المنطقة القريبة     [{ col }]
  وفي الماء (وحدة water): flow: { link, low, high } — بوابة ري تغيّر منسوب المياه.

  الإشارات: كل مصدر (مفتاح، مجموعة رموز، فانوس) له id، وكل مستهلك (بوابة، ممر، ماء) له link
  (أو مصفوفة links = يجب أن تكون كلها مفعّلة). المصدر والمستهلك يأخذان نفس اللون كتلميح بصري.
  لا يعلق اللاعب: الصخور الساقطة ترجع لمكانها، وحجر الإعادة متاح، والتلميح يظهر إذا وقف عند بوابة مغلقة.
*/
window.SA = window.SA || {};

SA.Puzzles = (function () {
  'use strict';
  var T = function () { return SA.TILE; };
  var COLORS = [0xf2c040, 0x4ab8f0, 0xf0608a, 0x7ad870, 0xc08af0, 0xf0943a];
  var SYMS = 6;

  function tex(scene) {
    var K = SA.ThemeKit, px = K.px, lowRes = K.lowRes;
    lowRes(scene, 'pz_plate', 16, 4, 2, function (c) { px(c, '#2a2a2a', 0, 2, 16, 2); px(c, '#9a9a9a', 1, 0, 14, 3); px(c, '#ffffff', 2, 0, 12, 1); });
    lowRes(scene, 'pz_gem', 6, 6, 2, function (c) { px(c, '#1c140c', 1, 0, 4, 6); px(c, '#1c140c', 0, 1, 6, 4); px(c, '#ffffff', 1, 1, 4, 4); px(c, '#e8e8e8', 2, 2, 2, 2); });
    lowRes(scene, 'pz_gate', 16, 16, 2, function (c) { px(c, '#3a2a1a', 0, 0, 16, 16); px(c, '#6a4a2a', 1, 0, 14, 16); for (var x = 2; x < 15; x += 4) px(c, '#8a6a3a', x, 0, 2, 16); px(c, '#2a1a0a', 0, 7, 16, 2); });
    lowRes(scene, 'pz_rock', 16, 16, 2, function (c) { px(c, '#1c140c', 1, 2, 14, 14); px(c, '#8a7a6a', 2, 3, 12, 12); px(c, '#a8988a', 3, 3, 6, 3); px(c, '#6a5a4a', 9, 10, 4, 4); });
    lowRes(scene, 'pz_boulder', 16, 16, 2, function (c) { px(c, '#0c0c0c', 0, 1, 16, 15); px(c, '#3a3a3e', 1, 2, 14, 13); px(c, '#5a5a60', 2, 2, 6, 3); px(c, '#2a2a2e', 9, 9, 5, 5); px(c, '#f2c040', 6, 7, 4, 2); });
    // حجر الإعادة: عمود حجري منقوش عليه سهم دائري ذهبي ↻ (المسيه يرجع اللغز القريب لبدايته)
    lowRes(scene, 'pz_reset', 14, 18, 2, function (c) {
      px(c, '#1c140c', 2, 1, 10, 17); px(c, '#8a7a6a', 3, 2, 8, 15); px(c, '#a8988a', 3, 2, 8, 2); px(c, '#6a5a4a', 3, 16, 8, 1);
      for (var a = 0; a < 22; a++) { var an = 0.7 + a * 0.24; px(c, '#f2c040', Math.round(7 + Math.cos(an) * 3), Math.round(9 + Math.sin(an) * 3)); }
      px(c, '#f2c040', 9, 5, 2, 1); px(c, '#f2c040', 10, 6, 1, 2); px(c, '#ffe08a', 7, 9, 1, 1);
    });
    lowRes(scene, 'pz_arrow', 10, 10, 2, function (c) { px(c, '#1c140c', 2, 0, 6, 5); px(c, '#ffffff', 3, 0, 4, 4); for (var y = 0; y < 5; y++) { px(c, '#1c140c', y, 4 + y, 10 - 2 * y, 1); px(c, '#ffffff', y + 1, 4 + y, 8 - 2 * y, 1); } });
    lowRes(scene, 'pz_bridge', 16, 6, 2, function (c) { px(c, '#ffe9a0', 0, 0, 16, 2); px(c, '#f2c040', 0, 2, 16, 2); px(c, 'rgba(255,230,150,0.5)', 0, 4, 16, 2); px(c, '#ffffff', 2, 0, 3, 1); px(c, '#ffffff', 10, 0, 3, 1); });
    lowRes(scene, 'pz_seesaw', 16, 6, 2, function (c) { px(c, '#1c140c', 0, 0, 16, 6); px(c, '#8a6a3a', 1, 1, 14, 3); px(c, '#b08a4a', 1, 1, 14, 1); });
    lowRes(scene, 'pz_lamp_off', 12, 24, 3, function (c) { px(c, '#2a2a2a', 5, 10, 2, 14); px(c, '#1c140c', 2, 1, 8, 10); px(c, '#4a4a50', 3, 2, 6, 8); px(c, '#6a6a70', 4, 3, 2, 3); px(c, '#3a2a1a', 1, 0, 10, 2); });
    lowRes(scene, 'pz_lamp_on', 12, 24, 3, function (c) { px(c, '#2a2a2a', 5, 10, 2, 14); px(c, '#1c140c', 2, 1, 8, 10); px(c, '#ffc040', 3, 2, 6, 8); px(c, '#fff3c4', 4, 3, 3, 5); px(c, '#3a2a1a', 1, 0, 10, 2); });
    lowRes(scene, 'pz_tablet', 40, 22, 3, function (c) { px(c, '#1c140c', 0, 0, 40, 22); px(c, '#c8b48a', 1, 1, 38, 20); px(c, '#e2d2ae', 1, 1, 38, 2); px(c, '#8a7a5a', 2, 20, 36, 1); });
    lowRes(scene, 'pz_light', 64, 64, 2, function (c) { for (var y = 0; y < 64; y++) for (var x = 0; x < 64; x++) { var d = Math.hypot(x - 31.5, y - 31.5) / 32; if (d < 1) px(c, 'rgba(255,255,255,' + (1 - d * d).toFixed(3) + ')', x, y); } });
    // رموز هندسية خيالية للعبة (دائرة، مثلث، مربع، معيّن، سداسي، تموّج) — ليست نقوشًا تاريخية
    for (var i = 0; i < SYMS; i++) (function (k) {
      lowRes(scene, 'pz_sym' + k, 16, 16, 2, function (c) {
        px(c, '#1c140c', 0, 0, 16, 16); px(c, '#d8c49a', 1, 1, 14, 14); px(c, '#f2e2bc', 1, 1, 14, 2);
        var ink = '#5a2a1a';
        if (k === 0) { for (var a = 0; a < 24; a++) px(c, ink, 8 + Math.cos(a / 24 * 6.28) * 4 - 0.5, 8 + Math.sin(a / 24 * 6.28) * 4 - 0.5, 2, 2); }
        if (k === 1) { for (var y = 0; y < 8; y++) { px(c, ink, 8 - y / 2 - 1, 4 + y, 2, 1); px(c, ink, 8 + y / 2 - 1, 4 + y, 2, 1); } px(c, ink, 4, 11, 8, 2); }
        if (k === 2) { px(c, ink, 4, 4, 8, 2); px(c, ink, 4, 10, 8, 2); px(c, ink, 4, 4, 2, 8); px(c, ink, 10, 4, 2, 8); }
        if (k === 3) { for (var d = 0; d < 5; d++) { px(c, ink, 8 - d - 1, 3 + d, 2, 1); px(c, ink, 8 + d - 1, 3 + d, 2, 1); px(c, ink, 8 - d - 1, 13 - d, 2, 1); px(c, ink, 8 + d - 1, 13 - d, 2, 1); } }
        if (k === 4) { px(c, ink, 5, 3, 6, 2); px(c, ink, 5, 11, 6, 2); px(c, ink, 3, 5, 2, 6); px(c, ink, 11, 5, 2, 6); px(c, ink, 7, 7, 2, 2); }
        if (k === 5) { for (var x = 3; x < 13; x++) { px(c, ink, x, 6 + Math.round(Math.sin(x * 1.2) * 1.5), 1, 2); px(c, ink, x, 10 + Math.round(Math.sin(x * 1.2) * 1.5), 1, 1); } }
      });
    })(i);
  }

  function colorOf(s, id) {
    if (id === undefined || id === null) return 0xffffff;
    var key = Array.isArray(id) ? id.join('+') : id;
    if (s.pzColors[key] === undefined) s.pzColors[key] = COLORS[Object.keys(s.pzColors).length % COLORS.length];
    return s.pzColors[key];
  }
  function sig(s, link) {
    if (link === undefined || link === null) return false;
    if (Array.isArray(link)) return link.every(function (l) { return !!s.pzSig[l]; });
    return !!s.pzSig[link];
  }
  function onTop(s, x0, x1, top) { // اللاعب واقف فوق المدى [x0,x1] عند ارتفاع top
    var b = s.player.body;
    return b.enable && !s.dead && b.right > x0 + 3 && b.x < x1 - 3 && Math.abs(b.bottom - top) < 6 && (b.blocked.down || b.touching.down || b.velocity.y >= 0 && b.velocity.y < 40);
  }

  var mod = {
    build: function (s, P) {
      var t = T(), tl = s.theme.tiles || {};
      tex(s);
      s.pz = P; s.pzSig = {}; s.pzLatched = {}; s.pzColors = {}; s.pzNearGate = 0; s.pzHint = null;
      // ---- المفاتيح الأرضية
      s.pzPlates = (P.plates || []).map(function (p) {
        var top = s.surfaceTop(p.col) * t, col = colorOf(s, p.id);
        var img = s.add.image(p.col * t + 16, top, tl.plate || 'pz_plate').setOrigin(0.5, 1).setDepth(3).setTint(col);
        var gem = s.add.image(p.col * t + 16, top - 14, 'pz_gem').setDepth(3).setTint(col);
        return { d: p, x: p.col * t, right: (p.col + 1) * t, top: top, img: img, gem: gem, down: false, home: p.col };
      });
      // ---- البوابات
      s.pzGateGroup = s.physics.add.staticGroup();
      s.pzGates = (P.gates || []).map(function (g) {
        var imgs = [], col = colorOf(s, g.link);
        for (var i = 0; i < g.h; i++) imgs.push(s.add.image(g.col * t, (g.row + i) * t, tl.gate || 'pz_gate').setOrigin(0).setDepth(4));
        var gem = s.add.image(g.col * t + 16, g.row * t - 8, 'pz_gem').setDepth(4).setTint(col);
        var z = s.add.zone(g.col * t, g.row * t, t, g.h * t).setOrigin(0);
        s.pzGateGroup.add(z);
        return { d: g, imgs: imgs, gem: gem, zone: z, open: false, k: 0, x: g.col * t, y: g.row * t, h: g.h * t };
      });
      s.physics.add.collider(s.player, s.pzGateGroup);
      // ---- الصخور
      s.pzRockGroup = s.physics.add.group();
      s.pzRocks = (P.rocks || []).map(function (r) {
        var x = r.col * t + 16, y = (r.row !== undefined ? r.row : s.surfaceTop(r.col)) * t - 16;
        var k = s.pzRockGroup.create(x, y, r.heavy ? (tl.boulder || 'pz_boulder') : (tl.rock || 'pz_rock')).setDepth(5);
        k.body.setSize(30, 30).setOffset(1, 2);
        k.body.setDragX(2400).setMaxVelocity(r.heavy ? 70 : 110, 900).setBounce(0);
        k.heavy = !!r.heavy; k.homeX = x; k.homeY = y; k.body.mass = r.heavy ? 6 : 2;
        return k;
      });
      s.physics.add.collider(s.pzRockGroup, s.solids);
      s.physics.add.collider(s.pzRockGroup, s.pzRockGroup);
      s.physics.add.collider(s.pzRockGroup, s.pzGateGroup);
      if (s.crumbleGroup) s.physics.add.collider(s.pzRockGroup, s.crumbleGroup);
      s.physics.add.collider(s.player, s.pzRockGroup, function (pl, k) {
        if (pl.body.touching.left || pl.body.touching.right) s.pzPushing = k;
      });
      // ---- أحجار الرموز
      s.pzSymGroup = s.physics.add.staticGroup();
      s.pzSyms = (P.symbols || []).map(function (y, i) {
        var top = (s.surfaceTop(y.col) - 1) * t;
        var img = s.add.image(y.col * t, top, 'pz_sym0').setOrigin(0).setDepth(4);
        var z = s.add.zone(y.col * t, top, t, t).setOrigin(0); s.pzSymGroup.add(z);
        var st = { d: y, img: img, zone: z, v: (y.start !== undefined ? y.start : (i * 2 + 1) % (y.n || 4)), n: y.n || 4, top: top, x: y.col * t, wasOn: false };
        img.setTexture('pz_sym' + st.v);
        return st;
      });
      s.physics.add.collider(s.player, s.pzSymGroup);
      if (s.pzRockGroup) s.physics.add.collider(s.pzRockGroup, s.pzSymGroup);
      s.pzTablets = (P.tablets || []).map(function (tb) {
        var top = s.surfaceTop(tb.col) * t, set = s.pzSyms.filter(function (y) { return y.d.set === tb.set; });
        var w = Math.max(40, set.length * 12 + 8);
        var board = s.add.image(tb.col * t + 16, top - 40, 'pz_tablet').setDepth(-1).setDisplaySize(w * 3, 66);
        set.forEach(function (y, i) { s.add.image(tb.col * t + 16 - (set.length - 1) * 20 + i * 40, top - 60, 'pz_sym' + y.d.target).setDepth(-0.9).setScale(0.55); });
        return board;
      });
      // ---- الفوانيس
      s.pzLamps = (P.lanterns || []).map(function (l) {
        var top = (l.row !== undefined ? l.row : s.surfaceTop(l.col)) * t;
        var img = s.add.image(l.col * t + 16, top, tl.lampOff || 'pz_lamp_off').setOrigin(0.5, 1).setDepth(3);
        var gem = l.id ? s.add.image(l.col * t + 16, top - 80, 'pz_gem').setDepth(3).setTint(colorOf(s, l.id)) : null;
        return { d: l, img: img, gem: gem, x: l.col * t + 16, y: top - 56, lit: false, t: 0 };
      });
      // ---- الممرات التي تظهر بإشارة
      s.pzBridgeGroup = s.physics.add.staticGroup();
      s.pzBridges = (P.bridges || []).map(function (br) {
        var imgs = [], col = colorOf(s, br.link);
        for (var i = 0; i < br.len; i++) imgs.push(s.add.image((br.col + i) * t, br.row * t, tl.bridge || 'pz_bridge').setOrigin(0).setDepth(2).setAlpha(0.15).setTint(col));
        var z = s.add.zone(br.col * t, br.row * t, br.len * t, 14).setOrigin(0); s.pzBridgeGroup.add(z); z.body.enable = false;
        return { d: br, imgs: imgs, zone: z, on: false };
      });
      s.physics.add.collider(s.player, s.pzBridgeGroup, null, function (pl) { return pl.body.velocity.y >= 0; });
      // ---- المنصات المتوازنة (تتحرك مثل الطوافات: اللاعب يثبت عليها)
      s.pzSeesaws = (P.seesaws || []).map(function (q) {
        function plat(o) {
          var m = s.movers.create(o.col * t + o.len * t / 2, o.row * t + 8, tl.seesaw || 'pz_seesaw');
          m.setDisplaySize(o.len * t, 16).setDepth(3); m.body.setSize(m.width, m.height);
          m.body.allowGravity = false; m.body.immovable = true; m.axis = 'float';
          m.lastX = m.x; m.lastY = m.y; m.dx = 0; m.dy = 0; m.baseY = m.y; m.x0 = o.col * t; m.x1 = (o.col + o.len) * t;
          return m;
        }
        var A = plat(q.a), B = plat(q.b);
        var rope = s.add.graphics().setDepth(1);
        return { A: A, B: B, drop: (q.drop || 3) * t, off: 0, rope: rope };
      });
      if (s.pzSeesaws.length) s.physics.add.collider(s.pzRockGroup, s.movers);
      // ---- حجر الإعادة
      s.pzResets = (P.resets || []).map(function (r) {
        var top = s.surfaceTop(r.col) * t;
        var img = s.add.image(r.col * t + 16, top, tl.resetStone || 'pz_reset').setOrigin(0.5, 1).setDepth(3);
        return { d: r, img: img, x: r.col * t + 16, top: top, cd: 0 };
      });
      // ---- القروش المخفية (تظهر بالضوء)
      s.pzGhosts = s.coinGroup.getChildren().filter(function (c) { return c.ghost; });
      s.pzGhosts.forEach(function (c) { c.setAlpha(0); c.body.enable = false; c.revealed = false; });
      s.pzArrow = s.add.image(0, 0, 'pz_arrow').setDepth(15).setVisible(false);
      s.pzWasDead = false;
    },

    // يعيد ألغاز المنطقة القريبة لحالتها الأولى (لا يمس ما حُلّ نهائيًا)
    reset: function (s, x, range) {
      var R = (range || 30) * T();
      s.pzRocks.forEach(function (k) { if (Math.abs(k.homeX - x) < R) { k.body.reset(k.homeX, k.homeY); s.puff.explode(6, k.homeX, k.homeY); } });
      s.pzSyms.forEach(function (y, i) { if (Math.abs(y.x - x) < R && !s.pzLatched[y.d.set]) { y.v = y.d.start !== undefined ? y.d.start : (i * 2 + 1) % y.n; y.img.setTexture('pz_sym' + y.v); } });
      s.pzPlates.forEach(function (p) { if (Math.abs(p.x - x) < R && !p.d.latch) p.down = false; });
      s.pzLamps.forEach(function (l) { if (Math.abs(l.x - x) < R && l.d.dur) { l.lit = false; l.t = 0; } });
    },

    lightAt: function (s, x, y, r) { // هل النقطة في ضوء فانوس مشتعل أو هالة الضوء؟
      var R2 = r * r, hit = false;
      s.pzLamps.forEach(function (l) { if (l.lit && Math.pow(l.x - x, 2) + Math.pow(l.y - y, 2) < R2) hit = true; });
      if (s.effectOn === 'glow' && s.effectT > 0 && Math.pow(s.player.x - x, 2) + Math.pow(s.player.y - y, 2) < R2 * 1.4) hit = true;
      return hit;
    },

    update: function (s, dt) {
      var t = T(), p = s.player, b = p.body, now = s.time.now, latched = s.pzLatched;
      var sigs = {};
      Object.keys(latched).forEach(function (k) { sigs[k] = true; });
      // بعد إعادة الظهور من نقطة الحفظ: نعيد ما لم يُحل حتى لا يعلق اللاعب
      if (s.pzWasDead && !s.dead) mod.reset(s, p.x, 40);
      s.pzWasDead = s.dead;
      // الدفع: أبطأ، والصخرة الثقيلة لا تتحرك إلا بقدرة الثِّقل
      s.pzRocks.forEach(function (k) {
        k.body.pushable = !k.heavy || !!s.heavy;
        k.body.immovable = k.heavy && !s.heavy;
        if (k.y > s.worldH + 40) { k.body.reset(k.homeX, k.homeY); s.puff.explode(6, k.homeX, k.homeY); }
      });
      if (s.pzPushing && (b.touching.left || b.touching.right) && b.blocked.down) {
        var pk = s.pzPushing, dirP = b.touching.right ? 1 : -1, pushing = (dirP > 0 ? SA.Input.isDown('right') : SA.Input.isDown('left'));
        s.moveMul *= pk.heavy ? 0.45 : 0.65;
        // الصخرة تتحرك بسرعة الدفع (أبطأ قليلًا لثقلها) ثم تتوقف عند ترك الزر
        if (pushing && !pk.body.immovable && !(dirP > 0 ? pk.body.blocked.right : pk.body.blocked.left)) pk.body.setVelocityX(dirP * (pk.heavy ? 80 : 130));
      }
      s.pzPushing = null;
      // المفاتيح الأرضية: لاعب أو صخرة فوقها
      s.pzPlates.forEach(function (pl) {
        var on = onTop(s, pl.x, pl.right, pl.top - 6) || onTop(s, pl.x, pl.right, pl.top);
        s.pzRocks.forEach(function (k) { if (k.x > pl.x - 4 && k.x < pl.right + 4 && Math.abs(k.body.bottom - pl.top) < 10) on = true; });
        if (on && !pl.down) { SA.Sound.play(s.theme.sounds && s.theme.sounds.plate || 'pz_click'); s.sparks.explode(4, pl.x + 16, pl.top - 4); }
        pl.down = on || (pl.d.latch && pl.down);
        pl.img.setScale(1, pl.down ? 0.5 : 1);
        if (pl.down) { sigs[pl.d.id] = true; if (pl.d.latch) latched[pl.d.id] = true; }
      });
      // أحجار الرموز: الهبوط فوق الحجر يقلب رمزه
      var sets = {};
      s.pzSyms.forEach(function (y) {
        var on = onTop(s, y.x, y.x + t, y.top) && b.blocked.down;
        if (on && !y.wasOn && !latched[y.d.set]) {
          y.v = (y.v + 1) % y.n; y.img.setTexture('pz_sym' + y.v);
          s.tweens.add({ targets: y.img, y: y.top - 4, duration: 80, yoyo: true });
          SA.Sound.play(s.theme.sounds && s.theme.sounds.symbol || 'pz_click');
        }
        y.wasOn = on;
        sets[y.d.set] = (sets[y.d.set] === undefined ? true : sets[y.d.set]) && y.v === y.d.target;
      });
      Object.keys(sets).forEach(function (k) {
        if (sets[k] && !latched[k]) {
          latched[k] = true; SA.Sound.play('pz_solve'); SA.UI.toast(s.theme.solveText || 'انفتح الممر!');
          s.pzSyms.forEach(function (y) { if (y.d.set === k) { s.sparks.explode(8, y.x + 16, y.top); y.img.setTint(0xfff0a0); } });
        }
        if (latched[k]) sigs[k] = true;
      });
      // الفوانيس: تُشعل باللمس أو بهالة الضوء
      s.pzLamps.forEach(function (l) {
        var near = Math.abs(p.x - l.x) < 22 && Math.abs(p.y - (l.y + 30)) < 50;
        var glowNear = s.effectOn === 'glow' && s.effectT > 0 && Math.abs(p.x - l.x) < t * 3.5 && Math.abs(p.y - l.y) < t * 4;
        if ((near || glowNear) && !s.dead && (!l.lit || (l.d.dur && l.t < l.d.dur - 0.5))) {
          if (!l.lit) { SA.Sound.play(s.theme.sounds && s.theme.sounds.lamp || 'pz_lamp'); s.sparks.explode(8, l.x, l.y); }
          l.lit = true; l.t = l.d.dur || 0;
        }
        if (l.lit && l.d.dur) { l.t -= dt; if (l.t <= 0) { l.lit = false; } }
        l.img.setTexture(l.lit ? (s.theme.tiles.lampOn || 'pz_lamp_on') : (s.theme.tiles.lampOff || 'pz_lamp_off'));
        l.img.setAlpha(l.lit && l.d.dur && l.t < 1.5 ? (Math.floor(now / 120) % 2 ? 0.6 : 1) : 1);
        if (l.lit && l.d.id) sigs[l.d.id] = true;
      });
      s.pzSig = sigs;
      // البوابات
      var nearClosed = null;
      s.pzGates.forEach(function (g) {
        var open = sig(s, g.d.link);
        if (open !== g.open) { g.open = open; g.zone.body.enable = !open; SA.Sound.play(open ? 'pz_open' : 'pz_click'); }
        g.k += ((open ? 1 : 0) - g.k) * Math.min(1, dt * 6);
        g.imgs.forEach(function (im, i) { im.y = g.y + i * t - g.k * (g.h - 6); im.setAlpha(1 - g.k * 0.75); });
        g.gem.setAlpha(1 - g.k * 0.6);
        if (!open && Math.abs(p.x - (g.x + 16)) < t * 3 && p.y > g.y - t && p.y < g.y + g.h + t) nearClosed = g;
      });
      // تلميح: الوقوف عند بوابة مغلقة يُظهر سهمًا فوق مصدرها
      s.pzNearGate = nearClosed ? s.pzNearGate + dt : 0;
      var src = null;
      if (nearClosed && s.pzNearGate > 3) {
        var links = Array.isArray(nearClosed.d.link) ? nearClosed.d.link : [nearClosed.d.link];
        links.forEach(function (lk) {
          if (src || sigs[lk]) return;
          s.pzPlates.forEach(function (pl) { if (!src && pl.d.id === lk) src = { x: pl.x + 16, y: pl.top - 40 }; });
          s.pzLamps.forEach(function (l) { if (!src && l.d.id === lk) src = { x: l.x, y: l.y - 60 }; });
          s.pzSyms.forEach(function (y) { if (!src && y.d.set === lk) src = { x: y.x + 16, y: y.top - 30 }; });
        });
      }
      s.pzArrow.setVisible(!!src);
      if (src) s.pzArrow.setPosition(src.x, src.y + Math.sin(now / 160) * 5);
      // الممرات المضيئة
      s.pzBridges.forEach(function (br) {
        var on = sig(s, br.d.link);
        if (on !== br.on) { br.on = on; br.zone.body.enable = on; if (on) s.sparks.explode(5, br.zone.x + br.zone.width / 2, br.zone.y); }
        br.imgs.forEach(function (im) { im.setAlpha(on ? 1 : 0.15 + 0.08 * Math.sin(now / 260)); });
      });
      // المنصات المتوازنة
      s.pzSeesaws.forEach(function (q) {
        function weight(m) {
          var w = 0;
          if (s.onMover === m || (b.enable && b.right > m.x0 + 2 && b.x < m.x1 - 2 && Math.abs(b.bottom - m.body.top) < 6)) w += s.heavy ? 2 : 1;
          s.pzRocks.forEach(function (k) { if (k.x > m.x0 && k.x < m.x1 && Math.abs(k.body.bottom - m.body.top) < 8) w += k.heavy ? 2 : 1; });
          return w;
        }
        var target = Math.max(-1, Math.min(1, weight(q.A) - weight(q.B))) * q.drop;
        var step = t * 2.2 * dt;
        q.off += Math.max(-step, Math.min(step, target - q.off));
        q.A.body.reset(q.A.x, q.A.baseY + q.off); q.B.body.reset(q.B.x, q.B.baseY - q.off);
        q.rope.clear().lineStyle(2, 0x3a2a1a, 1);
        q.rope.lineBetween(q.A.x, q.A.y - 8, q.A.x, q.A.y - 8 - 200); q.rope.lineBetween(q.B.x, q.B.y - 8, q.B.x, q.B.y - 8 - 200);
      });
      // حجر الإعادة
      s.pzResets.forEach(function (r) {
        r.cd -= dt;
        if (r.cd <= 0 && Math.abs(p.x - r.x) < 20 && Math.abs(b.bottom - r.top) < 40 && !s.dead) {
          r.cd = 2; mod.reset(s, r.x, r.d.range || 30);
          SA.Sound.play('pz_reset'); SA.UI.toast(s.theme.resetText || 'أُعيد اللغز لبدايته');
          s.tweens.add({ targets: r.img, angle: 360, duration: 400, onComplete: function () { r.img.setAngle(0); } });
        }
      });
      // القروش المخفية: تظهر إذا وصلها الضوء (فانوس مشتعل أو هالة الفانوس البحري)
      s.pzGhosts.forEach(function (c) {
        if (!c.active || c.revealed) return;
        if (mod.lightAt(s, c.x, c.y, t * 3.2)) { c.revealed = true; c.body.enable = true; s.tweens.add({ targets: c, alpha: 1, duration: 300 }); s.sparks.explode(4, c.x, c.y); }
      });
    }
  };

  // أصوات النظام
  if (SA.Sound && SA.Sound.register) {
    var tone = SA.Sound.tone;
    SA.Sound.register('pz_click', function () { tone({ freq: 520, to: 420, dur: 0.06, vol: 0.1, type: 'square' }); });
    SA.Sound.register('pz_open', function () { tone({ freq: 220, to: 440, dur: 0.35, vol: 0.12, type: 'triangle' }); });
    SA.Sound.register('pz_solve', function () { [523, 659, 784, 1047].forEach(function (f, i) { tone({ freq: f, dur: 0.18, vol: 0.13, delay: i * 0.08, type: 'triangle' }); }); });
    SA.Sound.register('pz_lamp', function () { tone({ freq: 880, to: 1320, dur: 0.15, vol: 0.1, type: 'sine' }); });
    SA.Sound.register('pz_reset', function () { tone({ freq: 660, to: 330, dur: 0.3, vol: 0.1, type: 'sine' }); });
  }

  SA.Features.add('puzzles', mod, function (s) {
    ['pz', 'pzSig', 'pzLatched', 'pzColors', 'pzPlates', 'pzGates', 'pzGateGroup', 'pzRocks', 'pzRockGroup', 'pzSyms', 'pzSymGroup', 'pzTablets', 'pzLamps', 'pzBridges', 'pzBridgeGroup',
     'pzSeesaws', 'pzResets', 'pzGhosts', 'pzArrow', 'pzPushing', 'pzNearGate', 'pzWasDead', 'heavy', 'shrunk'].forEach(function (k) { s[k] = null; });
  });
  return mod;
})();
