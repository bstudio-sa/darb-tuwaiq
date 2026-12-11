/* مشهد اللعب: يبني المرحلة من بيانات المرحلة (js/levelN.js) وهوية عالمها (js/themes/)، ويدير الفيزياء والتصادمات */
window.SA = window.SA || {};

if (window.Phaser) {
SA.GameScene = class GameScene extends Phaser.Scene {
  constructor() { super('Game'); }

  create(data) {
    var T = SA.TILE;
    // المرحلة تأتي من سجل المراحل (SA.Levels + SA.LEVEL_ORDER)؛ الكود نفسه يبني أي مرحلة
    this.levelId = (data && data.levelId && SA.Levels[data.levelId]) ? data.levelId : (SA.App.levelId || SA.LEVEL_ORDER[0]);
    this.L = SA.Levels[this.levelId];
    this.cfg = SA.CONFIG;
    // هوية العالم: الواحة الأصلية إذا لم تحدد المرحلة غيرها (واحة النخيل تبقى كما هي)
    this.theme = SA.Themes.of(this.L);
    if (this.theme.art) this.theme.art(this);
    this.worldW = this.L.width * T;
    this.worldH = SA.ROWS * T;

    // حالة اللعب
    this.coins = 0;
    this.lives = this.cfg.lives;
    this.dead = false;
    this.won = false;
    this.invulnUntil = 0;
    this.elapsed = 0;
    this.coyote = 0;
    this.jumpBuf = 0;
    this.jumpHeld = false;
    this.cpReached = false;
    this.riding = null;
    this.onMover = null;   // المنصة المتحركة التي يقف عليها اللاعب فعليًا هذا الإطار
    this.jumpsUsed = 0;    // القفزات المستخدمة منذ آخر لمس للأرض (الحد: maxJumps)
    this.spinTween = null;
    this.powerLeft = 0;    // الثواني المتبقية من قوة النواة (0 = غير مفعلة)
    this.powerShown = -1;
    this.pitCd = 0;        // مهلة ما بين رمية وأخرى
    this.ch = (SA.App && SA.App.character) || 'boy'; // الشخصية المختارة: boy أو girl
    // ما أُخذ من المرحلة (بأرقام ترتيبه) — يُحفظ ليُسترجع بعد إغلاق التطبيق
    this.taken = { coins: [], dates: [], gold: [], enemies: [], relics: [] };
    this.pushT = 0;        // دفعة كائن بيئي: لحظة قصيرة بدون تحكم أفقي
    // مؤثرات وحدات العالم على الحركة (محايدة افتراضيًا): سرعة، ريح أفقية، قوة القفز
    this.moveMul = 1; this.windX = 0; this.jumpMul = 1; this.extraJumps = 0; this.rescueFall = null;
    this.bgK = null; this.cpBeacon = null;   // حالة من مرحلة سابقة (المشهد يُعاد استخدامه)
    this.shield = false;
    this.saveClock = 0;

    this.physics.world.setBounds(0, 0, this.worldW, this.worldH + 600);
    this.physics.world.setBoundsCollision(true, true, false, false);

    this.buildGrid();
    this.buildBackground();
    this.buildDecor();
    this.buildTerrain();
    this.buildMovers();
    this.buildItems();
    this.buildEnemies();
    this.buildGoals();
    this.buildPlayer();
    this.buildColliders();

    var cam = this.cameras.main;
    cam.setBounds(0, 0, this.worldW, this.worldH);
    cam.startFollow(this.player, true, 0.12, 0.12);
    this.setTouchView(SA.UI.isTouch());
    cam.setDeadzone(120, 80);
    cam.setRoundPixels(true);

    this.sparks = this.add.particles(0, 0, 'spark', {
      speed: { min: 60, max: 160 }, lifespan: 450, scale: { start: 1, end: 0 },
      gravityY: 200, emitting: false
    }).setDepth(20);
    // غبار القفزة الثانية
    this.puff = this.add.particles(0, 0, 'dust', {
      speedX: { min: -150, max: 150 }, speedY: { min: -20, max: 50 }, lifespan: 320,
      scale: { start: 1.6, end: 0 }, alpha: { start: 0.9, end: 0 }, emitting: false
    }).setDepth(9);
    // بريق ذهبي يتبع الشخصية أثناء قوة النواة
    this.powerSparks = this.add.particles(0, 0, 'spark', {
      speedX: { min: -30, max: 30 }, speedY: { min: -90, max: -30 }, lifespan: 520,
      scale: { start: 1, end: 0 }, tint: [0xffe27a, 0xffffff, 0xf2b51e], frequency: 70,
      x: { min: -12, max: 12 }, y: { min: -14, max: 18 }, emitting: false
    }).setDepth(11);
    this.powerSparks.startFollow(this.player);
    this.aura = this.add.image(this.player.x, this.player.y, 'aura').setDepth(9).setVisible(false);
    this.aura.setBlendMode(Phaser.BlendModes.ADD);

    // وحدات العالم (حواف هشّة، كائنات، عنصر الجمع الخاص...) — فقط ما تذكره المرحلة
    SA.Features.build(this);
    if (this.theme.ambient) this.theme.ambient(this); // حياة في المشهد (حمام، ...) بدون تأثير على اللعب
    if (!this.relicGroup) SA.UI.setRelics(0, 0);

    SA.UI.setCoins(0, this.totalCoins);
    SA.UI.setLives(this.lives);
    SA.UI.setPower(0, this.cfg.powerTime);
    SA.Input.consumeJump();
    if (data && data.resume) this.applyRun(data.resume);
  }

  /* ---------- حفظ المحاولة واسترجاعها ---------- */
  snapshot() {
    return {
      levelId: this.levelId,
      character: this.ch,
      lives: this.lives,
      coins: this.coins,
      elapsed: Math.round(this.elapsed * 100) / 100,
      cp: this.cpReached,
      power: Math.max(0, Math.round(this.powerLeft * 10) / 10),
      shield: !!(this.shield || this.rescueReady),
      taken: JSON.parse(JSON.stringify(this.taken))
    };
  }

  applyRun(r) {
    var tk = r.taken || {};
    function has(list, i) { return (list || []).indexOf(i) >= 0; }
    var self = this;
    this.coinGroup.getChildren().slice().forEach(function (c) { if (has(tk.coins, c.idx)) c.destroy(); });
    this.dateGroup.getChildren().slice().forEach(function (d) { if (has(tk.dates, d.idx)) { self.tweens.killTweensOf(d); d.destroy(); } });
    this.goldGroup.getChildren().slice().forEach(function (d) {
      if (!has(tk.gold, d.idx)) return;
      self.tweens.killTweensOf(d);
      if (d.glow) { self.tweens.killTweensOf(d.glow); d.glow.destroy(); }
      d.destroy();
    });
    this.enemies.getChildren().slice().forEach(function (e) { if (has(tk.enemies, e.idx)) { e.alive = false; e.destroy(); } });
    this.taken = {
      coins: (tk.coins || []).slice(), dates: (tk.dates || []).slice(),
      gold: (tk.gold || []).slice(), enemies: (tk.enemies || []).slice(), relics: (tk.relics || []).slice()
    };
    if (this.relicGroup) SA.Features.relics.restore(this, this.taken.relics, r.shield);
    this.coins = r.coins || 0;
    this.lives = Math.max(1, Math.min(this.cfg.maxLives, r.lives || this.cfg.lives));
    this.elapsed = r.elapsed || 0;
    if (r.cp) {
      this.cpReached = true;
      this.cpFlag.setTexture('flag_on');
      if (this.cpBeacon) { this.tweens.killTweensOf(this.cpBeacon); this.cpBeacon.destroy(); this.cpBeacon = null; }
      this.respawnPoint = this.spawnAt(this.L.checkpoint.col);
    }
    var sp = this.respawnPoint;
    this.player.body.reset(sp.x, sp.y);
    this.cameras.main.centerOn(sp.x, sp.y);
    this.invulnUntil = this.time.now + this.cfg.invulnTime;
    SA.UI.setCoins(this.coins, this.totalCoins);
    SA.UI.setLives(this.lives);
    if (r.power > 0) {
      this.powerLeft = Math.min(this.cfg.powerTime, r.power);
      this.powerShown = -1;
      this.aura.setVisible(true);
      this.powerSparks.start();
      SA.UI.setPower(this.powerLeft, this.cfg.powerTime);
    }
  }

  saveNow() { this.saveClock = 0; if (SA.App.saveRun) SA.App.saveRun(); }

  // حفظ خلال نصف ثانية (يجمع عدة عملات متتالية في حفظ واحد)
  saveSoon() { this.saveClock = Math.max(this.saveClock, 4.5); }

  /* ---------- شبكة المواد الصلبة ---------- */
  buildGrid() {
    var L = this.L, W = L.width, R = SA.ROWS;
    var grid = [];
    for (var r = 0; r < R; r++) grid.push(new Uint8Array(W));
    L.ground.forEach(function (g) {
      for (var c = g.from; c <= g.to; c++) for (var rr = g.top; rr < R; rr++) grid[rr][c] = 1;
    });
    L.blocks.forEach(function (b) {
      for (var c = b.col; c < b.col + b.len; c++) grid[b.row][c] = 2;
    });
    this.grid = grid;
  }

  isSolidAt(px, py) {
    var c = Math.floor(px / SA.TILE), r = Math.floor(py / SA.TILE);
    if (r < 0 || r >= SA.ROWS) return false;
    if (c < 0 || c >= this.L.width) return true;
    return this.grid[r][c] > 0;
  }

  groundTop(col) {
    for (var r = 0; r < SA.ROWS; r++) if (this.grid[r][col] === 1) return r;
    return SA.ROWS;
  }

  surfaceTop(col) {
    for (var r = 0; r < SA.ROWS; r++) if (this.grid[r][col] > 0) return r;
    return SA.ROWS;
  }

  /* ---------- الخلفية ---------- */
  buildBackground() {
    var W = SA.WIDTH, self = this, th = this.theme, tr = this.L.transition;
    // طبقات هوية أخرى تتلاشى تدريجيًا (انتقال من الواحة إلى الجروف مثلًا)
    var from = tr ? SA.Themes.get(tr.from) : null;
    function layerSet(t, alpha) {
      var set = { sky: self.add.image(0, 0, t.sky).setOrigin(0).setScrollFactor(0).setDisplaySize(W, SA.HEIGHT).setDepth(-10).setAlpha(alpha), layers: [] };
      t.layers.forEach(function (l, i) {
        set.layers.push({ s: self.add.tileSprite(0, l.y, W, l.h, l.key).setOrigin(0).setScrollFactor(0, 1).setDepth(-7 + i).setAlpha(alpha), f: l.factor });
      });
      set.ground = self.add.rectangle(0, 486, W, SA.HEIGHT - 486 + SA.TOUCH_VIEW_EXTRA, t.ground).setOrigin(0).setScrollFactor(0, 1).setDepth(-6).setAlpha(alpha);
      return set;
    }
    this.bgMain = layerSet(th, from ? 0 : 1);
    this.bgFrom = from ? layerSet(from, 1) : null;
    if (from) { this.bgFrom.sky.setDepth(-10); this.bgMain.sky.setDepth(-10); }
    this.add.image(790, 96, 'sun').setScrollFactor(0).setDepth(-9);
    this.bgClouds = this.add.tileSprite(0, 30, W, 160, 'clouds').setOrigin(0).setScrollFactor(0).setDepth(-8).setAlpha(0.9);
    // ترتيب الطبقات: سحب فوق السماء، ثم الطبقات البعيدة فالقريبة، ثم لون الأرض
    [this.bgFrom, this.bgMain].forEach(function (set) {
      if (!set) return;
      set.layers.forEach(function (l, i) { l.s.setDepth(-7 + i * 0.5 + (set === self.bgMain ? 0.25 : 0)); });
    });
  }

  // نسبة الانتقال (0 = الهوية الأولى، 1 = هوية العالم) حسب مكان الكاميرا
  updateBackground(time) {
    var cam = this.cameras.main, sets = [this.bgMain, this.bgFrom];
    this.bgClouds.tilePositionX = cam.scrollX * 0.05 + time * 0.004;
    sets.forEach(function (set) {
      if (!set) return;
      for (var i = 0; i < set.layers.length; i++) set.layers[i].s.tilePositionX = cam.scrollX * set.layers[i].f;
    });
    var tr = this.L.transition;
    if (tr) {
      var col = (cam.scrollX + SA.WIDTH / 2) / SA.TILE;
      var k = Math.max(0, Math.min(1, (col - tr.fromCol) / (tr.toCol - tr.fromCol)));
      if (k !== this.bgK) {
        this.bgK = k;
        // الطبقات الشفافة تمامًا تُخفى (لا تُرسم) حتى لا تثقل الجوال
        [this.bgMain.sky, this.bgMain.ground].concat(this.bgMain.layers.map(function (l) { return l.s; })).forEach(function (o) { o.setAlpha(k).setVisible(k > 0); });
        [this.bgFrom.sky, this.bgFrom.ground].concat(this.bgFrom.layers.map(function (l) { return l.s; })).forEach(function (o) { o.setVisible(k < 1); });
        this.bgFrom.layers.forEach(function (l) { l.s.setAlpha(1 - k); });
        this.bgFrom.ground.setAlpha(1 - k);
      }
    }
  }

  buildDecor() {
    var T = SA.TILE, self = this;
    (this.L.houses || []).forEach(function (h) {
      var baseCol = Math.floor(h.col);
      var y = self.groundTop(baseCol) * T;
      self.add.image(h.col * T, y + 2, h.type).setOrigin(0, 1).setDepth(-3);
    });
    (this.L.palms || []).forEach(function (col) {
      var y = self.groundTop(col) * T;
      if (y >= self.worldH) return;
      self.add.image(col * T + 16, y + 4, 'palm').setOrigin(0.5, 1).setDepth(-2);
    });
    // زينة العالم (أشجار، صخور، أقواس...) من بيانات المرحلة
    (this.L.decor || []).forEach(function (d) {
      if (d.under) { self.add.image(d.col * T, d.row * T, d.key).setOrigin(0, 0).setDepth(0); return; }
      var y = (d.row !== undefined ? d.row : self.surfaceTop(Math.floor(d.col))) * T;
      self.add.image(d.col * T + 16, y + 3, d.key).setOrigin(0.5, 1).setDepth(d.depth !== undefined ? d.depth : -2);
    });
  }

  // مفاتيح البلاطات لعمود معيّن (هوية العالم، أو منطقة خاصة مثل بداية المرحلة)
  tileKeys(col) {
    var base = this.theme.tiles, zones = this.L.tileZones || [];
    for (var i = 0; i < zones.length; i++) {
      var z = zones[i];
      if (col >= z.from && col <= z.to) return { top: z.top || base.top, fill: z.fill || base.fill, block: z.block || base.block };
    }
    return base;
  }

  /* ---------- الأرض والمنصات ---------- */
  buildTerrain() {
    var T = SA.TILE, R = SA.ROWS, W = this.L.width, grid = this.grid;
    var r, c;
    // الرسم
    for (r = 0; r < R; r++) {
      for (c = 0; c < W; c++) {
        var v = grid[r][c];
        if (!v) continue;
        var key, tk = this.tileKeys(c);
        if (v === 2) key = tk.block;
        else key = (r === 0 || grid[r - 1][c] !== 1) ? tk.top : tk.fill;
        this.add.image(c * T, r * T, key).setOrigin(0).setDepth(1);
      }
    }
    // صفوف تراب إضافية تحت المرحلة (للعرض فقط، تظهر في وضع الجوال)
    var extraRows = Math.ceil(SA.TOUCH_VIEW_EXTRA / T);
    for (c = 0; c < W; c++) {
      if (!grid[R - 1][c]) continue;
      for (var er = 0; er < extraRows; er++) this.add.image(c * T, (R + er) * T, this.tileKeys(c).fill).setOrigin(0).setDepth(1);
    }
    // الحفر: ظل داكن يوضح أنها عميقة وخطرة
    for (c = 0; c < W; c++) {
      if (this.groundTop(c) < R) continue;
      var depthH = 3 * T + SA.TOUCH_VIEW_EXTRA, pc = this.theme.pit;
      this.add.rectangle(c * T, 14 * T, T, depthH, pc[0]).setOrigin(0).setDepth(0);
      this.add.rectangle(c * T, 14 * T + 24, T, depthH - 24, pc[1]).setOrigin(0).setDepth(0);
      this.add.rectangle(c * T, 14 * T + 56, T, depthH - 56, pc[2]).setOrigin(0).setDepth(0);
    }
    // الأجسام الفيزيائية: دمج الخلايا في مستطيلات كبيرة (أداء أفضل وبدون تعلّق عند الحواف)
    this.solids = this.physics.add.staticGroup();
    var used = [];
    for (r = 0; r < R; r++) used.push(new Uint8Array(W));
    for (r = 0; r < R; r++) {
      for (c = 0; c < W; c++) {
        if (!grid[r][c] || used[r][c]) continue;
        var c2 = c;
        while (c2 + 1 < W && grid[r][c2 + 1] && !used[r][c2 + 1]) c2++;
        var r2 = r;
        var ok = true;
        while (ok && r2 + 1 < R) {
          for (var k = c; k <= c2; k++) if (!grid[r2 + 1][k] || used[r2 + 1][k]) { ok = false; break; }
          if (ok) r2++;
        }
        for (var rr = r; rr <= r2; rr++) for (var cc = c; cc <= c2; cc++) used[rr][cc] = 1;
        var zone = this.add.zone(c * T, r * T, (c2 - c + 1) * T, (r2 - r + 1) * T).setOrigin(0);
        this.solids.add(zone);
      }
    }
    this.solidCount = this.solids.getLength();
  }

  buildMovers() {
    var T = SA.TILE, self = this;
    this.movers = this.physics.add.group({ allowGravity: false, immovable: true });
    (this.L.movers || []).forEach(function (m) {
      var w = m.len * T;
      if (m.axis === 'path') { // عربة تلفريك: تسير على سلك مائل بين محطتين وتتوقف قليلًا عند كل محطة
        var ck = m.key || self.theme.tiles.cabin || 'plank';
        var x1 = m.x1 * T + w / 2, y1 = m.y1 * T + 8, x2 = m.x2 * T + w / 2, y2 = m.y2 * T + 8;
        var c = self.movers.create(x1, y1, ck);
        c.setDisplaySize(w, 16).setDepth(3);
        c.body.setSize(c.width, c.height);
        c.body.allowGravity = false; c.body.immovable = true;
        c.axis = 'path';
        c.x1 = x1; c.y1 = y1; c.x2 = x2; c.y2 = y2;
        var len = Math.hypot(x2 - x1, y2 - y1) || 1;
        c.ux = (x2 - x1) / len; c.uy = (y2 - y1) / len; c.len = len;
        c.speed = m.speed || 70; c.pause = m.pause !== undefined ? m.pause : 1.2;
        c.pos = (m.phase || 0) * len; c.dir = 1; c.wait = 0;
        c.lastX = c.x; c.lastY = c.y; c.dx = 0; c.dy = 0;
        if (self.theme.tiles.cabinTop) { // جسم الكابينة والذراع المعلّق (رسم فقط، بدون تصادم)
          c.hang = self.add.image(c.x, c.y - 4, self.theme.tiles.cabinTop).setOrigin(0.5, 1).setDepth(-1);
        }
        if (m.cable !== false) {
          var g = self.add.graphics().setDepth(-1.5);
          g.lineStyle(2, 0x2a2a30, 1);
          var off = self.theme.cableOffset || 110;
          g.lineBetween(x1 - c.ux * 60, y1 - off - c.uy * 60, x2 + c.ux * 60, y2 - off + c.uy * 60);
          if (self.theme.tiles.station) {
            self.add.image(x1 - c.ux * 40, y1 + 10, self.theme.tiles.station).setOrigin(0.5, 1).setDepth(-1.6);
            self.add.image(x2 + c.ux * 40, y2 + 10, self.theme.tiles.station).setOrigin(0.5, 1).setDepth(-1.6).setFlipX(true);
          }
        }
        return;
      }
      if (m.axis === 'y') { // منصة تطلع وتنزل (بلون صخر العالم)
        var vk = m.key || self.theme.tiles.lift;
        var v = self.movers.create(m.col * T + w / 2, m.fromRow * T + 8, vk || 'plank');
        v.setDisplaySize(w, 16).setDepth(2);
        if (!vk && self.theme.id !== 'oasis') v.setTint(0xd8ad72);
        v.body.setSize(v.width, v.height);
        v.body.allowGravity = false; v.body.immovable = true;
        v.axis = 'y';
        v.minY = Math.min(m.fromRow, m.toRow) * T + 8;
        v.maxY = Math.max(m.fromRow, m.toRow) * T + 8;
        v.speed = m.speed || 55;
        v.lastX = v.x; v.lastY = v.y; v.dx = 0; v.dy = 0;
        v.body.setVelocityY(-v.speed);
        return;
      }
      var p = self.movers.create(m.fromCol * T + w / 2, m.row * T + 8, m.key || self.theme.tiles.plank || 'plank'); // قارب، حاوية... حسب العالم
      p.setDisplaySize(w, 16).setDepth(2);
      p.body.setSize(p.width, p.height);
      p.body.allowGravity = false;
      p.body.immovable = true;
      p.minX = m.fromCol * T + w / 2;
      p.maxX = m.toCol * T + w / 2;
      p.speed = m.speed || 70;
      p.lastX = p.x;
      p.lastY = p.y;
      p.dx = 0;
      p.dy = 0;
      p.body.setVelocityX(p.speed);
    });
  }

  /* ---------- العملات والتمر والأشواك ---------- */
  buildItems() {
    var T = SA.TILE, self = this;
    this.coinGroup = this.physics.add.group({ allowGravity: false, immovable: true });
    this.L.coins.forEach(function (line) {
      for (var i = 0; i < line.n; i++) {
        var coin = self.coinGroup.create((line.col + i) * T + 16, line.row * T + 16, 'coin0');
        coin.idx = self.coinGroup.getLength() - 1;
        coin.setDepth(6);
        coin.body.setSize(18, 20);
        coin.body.allowGravity = false;
        coin.anims.play({ key: 'coinSpin', startFrame: (line.col + i) % 4 });
        if (line.hidden) coin.ghost = true; // قرش مخفي: يظهر بضوء الفانوس (وحدة الألغاز)
      }
    });
    this.totalCoins = this.coinGroup.getLength();

    this.dateGroup = this.physics.add.group({ allowGravity: false, immovable: true });
    (this.L.dates || []).forEach(function (d) {
      var it = self.dateGroup.create(d.col * T + 16, d.row * T + 16, self.theme.heal ? self.theme.heal.key : 'date').setDepth(6); // عنصر الشفاء حسب العالم (تمرة افتراضيًا)
      it.idx = self.dateGroup.getLength() - 1;
      it.body.allowGravity = false;
      self.tweens.add({ targets: it, y: it.y - 5, duration: 700, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
    });

    // التمرة الذهبية (قوة النواة)
    this.goldGroup = this.physics.add.group({ allowGravity: false, immovable: true });
    (this.L.goldenDates || []).forEach(function (d) {
      var x = d.col * T + 16, y = d.row * T + 16;
      var glow = self.add.image(x, y, 'aura').setDepth(5).setScale(0.62).setAlpha(0.75);
      glow.setBlendMode(Phaser.BlendModes.ADD);
      var it = self.goldGroup.create(x, y, 'gdate').setDepth(6);
      it.idx = self.goldGroup.getLength() - 1;
      it.body.allowGravity = false;
      it.glow = glow;
      self.tweens.add({ targets: [it, glow], y: y - 6, duration: 650, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
      self.tweens.add({ targets: glow, scale: 0.8, alpha: 0.35, duration: 520, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
    });

    // النوى المرمية
    this.pits = this.physics.add.group();

    this.spikeGroup = this.physics.add.staticGroup();
    this.L.spikes.forEach(function (s) {
      for (var i = 0; i < s.len; i++) {
        var col = s.col + i;
        var top = self.surfaceTop(col);
        var sp = self.spikeGroup.create(col * T + 16, (top - 1) * T + 16, self.theme.tiles.spikes || 'spikes').setDepth(3);
        sp.body.setSize(26, 14, false);
        sp.body.setOffset(3, 18);
      }
    });
  }

  buildEnemies() {
    var T = SA.TILE, self = this;
    this.enemies = this.physics.add.group();
    this.L.enemies.forEach(function (e) {
      var top = self.surfaceTop(e.col);
      var te = self.theme.enemy; // عدو العالم (سلطعون الساحل...) أو العقرب الافتراضي
      var en = self.enemies.create(e.col * T + 16, top * T - 12, te ? te.frames[0] : 'sc1').setDepth(7);
      en.idx = self.enemies.getLength() - 1;
      en.body.setSize(30, 14).setOffset(3, 6);
      en.dir = -1;
      en.alive = true;
      if (te) {
        var ak = 'en_' + self.theme.id;
        if (!self.anims.exists(ak)) self.anims.create({ key: ak, frames: te.frames.map(function (f) { return { key: f }; }), frameRate: te.rate || 6, repeat: -1 });
        if (te.body) en.body.setSize(te.body[0], te.body[1]).setOffset(te.body[2], te.body[3]);
        en.anims.play(ak);
      } else en.anims.play('scorp');
      if (self.theme.enemyTint) en.setTint(self.theme.enemyTint); // لون عقارب العالم (مثل عقرب الدهناء الأسود)
    });
  }

  buildGoals() {
    var T = SA.TILE;
    // نقطة الحفظ
    var cpCol = this.L.checkpoint.col;
    var cpTop = this.groundTop(cpCol) * T;
    var cpMark = this.theme.checkpoint;
    if (cpMark && cpMark.base) this.add.image(cpCol * T + 16, cpTop + 2, cpMark.base).setOrigin(0.5, 1).setDepth(5);
    if (cpMark && cpMark.beacon) { // ضوء نابض يدل على نقطة الحفظ حتى يصلها اللاعب
      this.cpBeacon = this.add.image(cpCol * T + 16, cpTop - 96, 'aura').setDepth(3).setScale(0.55, 2.4).setAlpha(0.32).setTint(0xfff0b0);
      this.cpBeacon.setBlendMode(Phaser.BlendModes.ADD);
      this.tweens.add({ targets: this.cpBeacon, alpha: 0.12, duration: 800, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
    }
    this.add.image(cpCol * T + 16, cpTop, 'pole').setOrigin(0.5, 1).setDepth(4);
    this.cpFlag = this.add.image(cpCol * T + 19, cpTop - 124, 'flag_off').setOrigin(0, 0).setDepth(4);
    this.cpZone = this.add.zone(cpCol * T + 16, cpTop - 64, 40, 128);
    this.physics.add.existing(this.cpZone, true);

    // بوابة النهاية
    var fCol = this.L.finish.col;
    var fTop = this.groundTop(fCol) * T;
    this.add.image(fCol * T + 16, fTop + 2, this.theme.finish || 'gate').setOrigin(0.5, 1).setDepth(-1);
    this.add.image(fCol * T - 50, fTop, 'pole').setOrigin(0.5, 1).setScale(1, 1.5).setDepth(4);
    this.finishFlag = this.add.image(fCol * T - 47, fTop - 188, 'flag_big').setOrigin(0, 0).setDepth(4);
    this.finishZone = this.add.zone(fCol * T + 16, fTop - 80, 48, 160);
    this.physics.add.existing(this.finishZone, true);

    this.respawnPoint = this.spawnAt(this.L.start.col);
  }

  // وضع الجوال: الكاميرا تنزل قليلًا فيرتفع سطح الأرض فوق أزرار اللمس
  // (لا يغيّر الفيزياء ولا المرحلة؛ على الكمبيوتر تبقى الكاميرا كما هي)
  setTouchView(on) {
    var cam = this.cameras.main;
    var extra = on ? SA.TOUCH_VIEW_EXTRA : 0;
    cam.setBounds(0, 0, this.worldW, this.worldH + extra);
    if (!on) cam.scrollY = 0;
  }

  spawnAt(col) {
    return { x: col * SA.TILE + 16, y: this.surfaceTop(col) * SA.TILE - 22 };
  }

  buildPlayer() {
    var sp = this.respawnPoint;
    var p = this.physics.add.sprite(sp.x, sp.y, this.ch + '_idle').setDepth(10);
    p.body.setSize(18, 38).setOffset(7, 4);
    p.body.setMaxVelocity(500, 950);
    p.setCollideWorldBounds(true);
    p.anims.play(this.ch + '_idle');
    this.player = p;
  }

  buildColliders() {
    var self = this;
    this.physics.add.collider(this.player, this.solids);
    // المنصة المتحركة: تصادم من الأعلى فقط
    this.physics.add.collider(this.player, this.movers, function (pl, mv) {
      if (pl.body.touching.down) self.riding = mv; // اللاعب واقف على المنصة
    }, function (pl, mv) {
      return pl.body.velocity.y >= 0 && pl.body.prev.y + pl.body.height <= mv.body.top + 10;
    });
    this.physics.add.collider(this.enemies, this.solids);
    this.physics.add.overlap(this.player, this.coinGroup, this.collectCoin, null, this);
    this.physics.add.overlap(this.player, this.dateGroup, this.collectDate, null, this);
    this.physics.add.overlap(this.player, this.goldGroup, this.collectGolden, null, this);
    this.physics.add.collider(this.pits, this.solids, function (a, b) { self.breakPit(a.isPit ? a : b); });
    this.physics.add.overlap(this.pits, this.enemies, function (a, b) {
      var pit = a.isPit ? a : b, enemy = a.isPit ? b : a;
      self.pitHitsEnemy(pit, enemy);
    });
    this.physics.add.overlap(this.player, this.spikeGroup, function () { self.hurt(); });
    this.physics.add.overlap(this.player, this.enemies, this.touchEnemy, null, this);
    this.physics.add.overlap(this.player, this.cpZone, this.reachCheckpoint, null, this);
    this.physics.add.overlap(this.player, this.finishZone, this.reachFinish, null, this);
  }

  /* ---------- الأحداث ---------- */
  collectCoin(player, coin) {
    if (!coin.body.enable) return;
    coin.body.enable = false;
    this.taken.coins.push(coin.idx);
    this.saveSoon();
    this.coins++;
    SA.UI.setCoins(this.coins, this.totalCoins);
    SA.Sound.play('coin');
    this.sparks.explode(5, coin.x, coin.y);
    this.tweens.add({ targets: coin, y: coin.y - 24, alpha: 0, duration: 250, onComplete: function () { coin.destroy(); } });
  }

  collectDate(player, item) {
    if (!item.body.enable) return;
    item.body.enable = false;
    this.taken.dates.push(item.idx);
    this.saveSoon();
    this.tweens.killTweensOf(item);
    if (this.lives < this.cfg.maxLives) {
      this.lives++;
      SA.UI.setLives(this.lives);
      SA.UI.toast(this.theme.heal ? this.theme.heal.gain : 'تمرة! قلب إضافي');
    } else {
      SA.UI.toast(this.theme.heal ? this.theme.heal.full : 'تمرة لذيذة!');
    }
    SA.Sound.play('item');
    this.tweens.add({ targets: item, scale: 1.8, alpha: 0, duration: 300, onComplete: function () { item.destroy(); } });
  }

  touchEnemy(player, enemy) {
    if (!enemy.alive || this.dead || this.won || SA.App.mode !== 'playing') return;
    if (this.calm) return; // عطر الورد: الأعداء هادئون ولا يؤذون
    var pb = player.body, eb = enemy.body;
    var wasAbove = pb.prev.y + pb.height <= eb.prev.y + 8;
    if (pb.velocity.y > 0 && (wasAbove || pb.bottom <= eb.top + 10)) {
      this.stomp(enemy);
    } else {
      this.hurt();
    }
  }

  stomp(enemy) {
    this.defeatEnemy(enemy);
    this.player.body.setVelocityY(-430);
    this.jumpHeld = true;
    this.jumpsUsed = 1; // بعد الدعس تبقى قفزة هوائية واحدة
    SA.Sound.play('stomp');
  }

  // إزالة العقرب من المرحلة (بالدعس أو بالنواة)
  defeatEnemy(enemy) {
    enemy.alive = false;
    if (enemy.idx !== undefined) this.taken.enemies.push(enemy.idx);
    enemy.body.enable = false;
    enemy.anims.stop();
    enemy.setFlipY(true);
    this.sparks.explode(6, enemy.x, enemy.y);
    var self = this;
    this.tweens.add({
      targets: enemy, y: enemy.y - 20, duration: 160, ease: 'Quad.out',
      onComplete: function () {
        self.tweens.add({ targets: enemy, y: self.worldH + 60, alpha: 0.5, duration: 600, ease: 'Quad.in', onComplete: function () { enemy.destroy(); } });
      }
    });
  }

  /* ---------- قوة النواة ---------- */
  collectGolden(player, item) {
    if (!item.body.enable || this.dead) return;
    item.body.enable = false;
    this.taken.gold.push(item.idx);
    this.tweens.killTweensOf(item);
    if (item.glow) { this.tweens.killTweensOf(item.glow); item.glow.destroy(); }
    this.sparks.explode(14, item.x, item.y);
    this.tweens.add({ targets: item, scale: 2, alpha: 0, duration: 320, onComplete: function () { item.destroy(); } });
    this.activatePower();
    this.saveNow();
  }

  activatePower() {
    var again = this.powerLeft > 0;
    this.powerLeft = this.cfg.powerTime; // التمرة الثانية تعيد المؤقت إلى 60 (لا تتراكم)
    this.powerShown = -1;
    this.pitCd = 0;
    this.aura.setVisible(true);
    this.powerSparks.start();
    SA.Sound.play('power');
    SA.UI.toast(again ? 'تمرة ذهبية! رجع مؤقت قوة النواة إلى ' + this.cfg.powerTime + ' ثانية'
      : 'قوة النواة! ارمِ النوى على العقارب لمدة ' + this.cfg.powerTime + ' ثانية');
    SA.UI.setPower(this.powerLeft, this.cfg.powerTime);
  }

  endPower(silent) {
    this.powerLeft = 0;
    this.powerShown = -1;
    this.aura.setVisible(false);
    this.powerSparks.stop();
    SA.UI.setPower(0, this.cfg.powerTime);
    if (!silent) {
      SA.Sound.play('powerEnd');
      SA.UI.toast('انتهت قوة النواة');
    }
  }

  updatePower(dt, playing) {
    if (this.powerLeft <= 0) return;
    if (playing && !this.won && !this.dead) {
      this.powerLeft -= dt;
      if (this.powerLeft <= 0) { this.endPower(false); return; }
    }
    var shown = Math.ceil(this.powerLeft);
    if (shown !== this.powerShown) {
      this.powerShown = shown;
      SA.UI.setPower(this.powerLeft, this.cfg.powerTime);
    }
    // الهالة تتبع الشخصية وتنبض، وتومض بسرعة في آخر 10 ثوانٍ
    var p = this.player, t = this.time.now;
    this.aura.setPosition(p.x, p.y + 2);
    var low = this.powerLeft <= 10;
    var pulse = 0.55 + 0.25 * Math.sin(t / (low ? 70 : 180));
    this.aura.setAlpha(this.dead ? 0 : pulse);
    this.aura.setScale(1 + 0.06 * Math.sin(t / 240));
  }

  throwPit(dir) {
    var cfg = this.cfg, p = this.player;
    if (this.pits.countActive(true) >= cfg.pitMaxOnScreen) return false;
    // تنطلق بخط مستقيم على ارتفاع العقارب (فهي قصيرة وقريبة من الأرض)، وتنكسر عند أي جدار أو درجة
    var pit = this.pits.create(p.x + dir * 14, p.body.bottom - 7, 'pit').setDepth(8);
    pit.isPit = true;
    pit.life = cfg.pitLifetime;
    pit.body.setSize(10, 8);
    pit.body.setAllowGravity(false);
    pit.body.setVelocity(dir * cfg.pitSpeed + p.body.velocity.x * 0.25, 0);
    pit.setAngularVelocity(dir * 900);
    SA.Sound.play('throw');
    return true;
  }

  breakPit(pit) {
    if (!pit || !pit.active) return;
    this.puff.explode(4, pit.x, pit.y);
    pit.destroy();
  }

  pitHitsEnemy(pit, enemy) {
    if (!pit.active || !enemy.alive) return;
    this.breakPit(pit);
    this.defeatEnemy(enemy);
    SA.Sound.play('pithit');
  }

  updatePits(dt) {
    var self = this;
    this.pits.getChildren().slice().forEach(function (pit) {
      pit.life -= dt;
      if (pit.life <= 0 || pit.y > self.worldH + 40) self.breakPit(pit);
    });
  }

  reachCheckpoint() {
    if (this.cpReached || this.dead) return;
    this.cpReached = true;
    this.cpFlag.setTexture('flag_on');
    if (this.cpBeacon) { this.tweens.killTweensOf(this.cpBeacon); this.cpBeacon.destroy(); this.cpBeacon = null; }
    this.respawnPoint = this.spawnAt(this.L.checkpoint.col);
    SA.Sound.play('checkpoint');
    SA.UI.toast('نقطة حفظ: ستكمل من هنا إذا خسرت محاولة');
    this.saveNow();
  }

  reachFinish() {
    if (this.won || this.dead) return;
    this.won = true;
    var p = this.player;
    p.body.setVelocityX(0);
    p.anims.play(this.ch + '_jump');
    SA.Sound.play('win');
    this.sparks.explode(24, this.finishZone.x, this.finishZone.y - 40);
    this.tweens.add({ targets: this.finishFlag, y: this.finishFlag.y - 10, duration: 300, yoyo: true, repeat: 2 });
    var self = this;
    this.time.delayedCall(1300, function () {
      var win = { coins: self.coins, total: self.totalCoins, time: self.elapsed, lives: self.lives };
      if (self.relicGroup) { // عنصر الجمع الخاص بالعالم والوسام
        var R = self.theme.relic;
        win.relics = self.relicsGot; win.relicsTotal = self.relicTotal; win.relicName = R.name;
        win.badge = self.relicsGot >= self.relicTotal; win.badgeName = R.badge;
        win.bonus = win.badge ? R.bonus : 0;
      }
      if (self.L.winTitle) win.winTitle = self.L.winTitle;
      SA.App.onWin(win);
    });
  }

  hurt() {
    if (SA.App.mode !== 'playing') return;
    if (this.dead || this.won || this.time.now < this.invulnUntil) return;
    if (this.absorbHit && this.absorbHit()) return; // درع العالم (حجر طويق مثلًا)
    this.loseLife(false);
  }

  loseLife(fell) {
    if (this.dead || this.won) return;
    this.dead = true;
    this.lives--;
    SA.UI.setLives(this.lives);
    if (this.lives > 0) this.saveNow(); // القلب المفقود يُحفظ فورًا
    SA.Sound.play('hurt');
    this.cameras.main.shake(180, 0.006);
    var p = this.player, self = this;
    p.body.setVelocity(0, 0);
    p.body.enable = false;
    if (this.spinTween) { this.spinTween.stop(); this.spinTween = null; }
    p.setAngle(0);
    p.anims.play(this.ch + '_jump');
    p.setTint(0xff9a9a);
    if (!fell) {
      this.tweens.add({
        targets: p, y: p.y - 48, duration: 260, ease: 'Quad.out',
        onComplete: function () {
          self.tweens.add({ targets: p, y: self.worldH + 80, duration: 650, ease: 'Quad.in' });
        }
      });
    }
    this.time.delayedCall(1100, function () {
      if (self.lives > 0) self.respawn();
      else self.gameOver();
    });
  }

  respawn() {
    var p = this.player, sp = this.respawnPoint;
    this.tweens.killTweensOf(p);
    this.spinTween = null;
    p.setAngle(0);
    p.clearTint();
    p.setAlpha(1);
    p.enableBody(true, sp.x, sp.y, true, true);
    p.body.setVelocity(0, 0);
    p.setFlipX(false);
    this.dead = false;
    this.coyote = 0;
    this.jumpBuf = 0;
    this.jumpsUsed = 0;
    SA.Input.consumeJump();
    SA.Input.consumeThrow();
    this.invulnUntil = this.time.now + this.cfg.invulnTime;
    this.saveNow();
  }

  gameOver() {
    SA.Sound.play('gameover');
    SA.App.onGameOver({ coins: this.coins, total: this.totalCoins });
  }

  /* ---------- التحديث كل إطار ---------- */
  update(time, delta) {
    var dt = Math.min(delta, 50) / 1000;
    this.updateBackground(time);

    this.updateMovers(dt);
    this.updateEnemies();
    this.updatePits(dt);

    var playing = SA.App.mode === 'playing';
    if (playing && !this.dead && !this.won) {
      this.elapsed += dt;
      // حفظ تلقائي كل 5 ثوانٍ لعب (العملات والوقت)
      this.saveClock += dt;
      if (this.saveClock >= 5) { this.saveClock = 0; this.saveNow(); }
    }
    this.updatePlayer(dt, playing);
    this.updatePower(dt, playing);
    if (this.features.length) SA.Features.update(this, dt);
    // موسيقى العالم أثناء اللعب فقط (واحة النخيل بدون موسيقى)
    SA.Music.want(playing && !this.won && this.theme.music ? this.theme.music : null);
  }

  updateMovers(dt) {
    var k = this.timeMul || 1; // إبطاء الزمن (أثر عنصر العالم)
    dt = dt || 0;
    this.movers.getChildren().forEach(function (m) {
      m.dx = m.x - m.lastX; // كم تحركت المنصة في هذا الإطار
      m.lastX = m.x;
      if (m.axis === 'path') {
        // التلفريك لا يتأثر بإبطاء الزمن (حتى لا يطول انتظاره)
        if (m.wait > 0) m.wait -= dt;
        else {
          m.pos += m.dir * m.speed * dt;
          if (m.pos >= m.len) { m.pos = m.len; m.dir = -1; m.wait = m.pause; }
          else if (m.pos <= 0) { m.pos = 0; m.dir = 1; m.wait = m.pause; }
        }
        // نضع العربة في موضعها على السلك مباشرة (بدون سرعة تصحيح) فلا تهتز مهما تغيّر توقيت الإطارات
        m.body.reset(m.x1 + m.ux * m.pos, m.y1 + m.uy * m.pos);
        m.dx = m.x - m.lastX; m.lastX = m.x;
        m.dy = m.y - m.lastY; m.lastY = m.y;
        if (m.hang) m.hang.setPosition(m.x, m.y - 4);
        return;
      }
      if (m.axis === 'float') { m.dy = m.y - m.lastY; m.lastY = m.y; return; } // تحركها وحدة الماء
      if (m.axis === 'y') {
        m.dy = m.y - m.lastY;
        m.lastY = m.y;
        var vy = m.body.velocity.y;
        if (m.y <= m.minY && vy <= 0) m.body.setVelocityY(m.speed * k);
        else if (m.y >= m.maxY && vy >= 0) m.body.setVelocityY(-m.speed * k);
        else if (vy !== 0) m.body.setVelocityY((vy > 0 ? 1 : -1) * m.speed * k);
        return;
      }
      var vx = m.body.velocity.x;
      if (m.x <= m.minX && vx <= 0) m.body.setVelocityX(m.speed * k);
      else if (m.x >= m.maxX && vx >= 0) m.body.setVelocityX(-m.speed * k);
      else if (vx !== 0) m.body.setVelocityX((vx > 0 ? 1 : -1) * m.speed * k);
    });
    // تحريك اللاعب مع المنصة التي يقف عليها
    var p = this.player, pb = p.body;
    // المنصة التي تطلع وتنزل: اللاعب ثابت عليها في الاتجاهين (بدون اهتزاز ولا انفصال) ما لم يقفز
    if (!this.riding && !this.dead && pb.enable) {
      var self = this;
      this.movers.getChildren().forEach(function (m) {
        if ((m.axis !== 'y' && m.axis !== 'path' && m.axis !== 'float') || self.riding) return;
        var mb = m.body;
        if (pb.right > mb.left + 2 && pb.x < mb.right - 2 && Math.abs(pb.bottom - (mb.top - m.dy)) <= 6 && pb.velocity.y >= mb.velocity.y - 40) self.riding = m;
      });
    }
    if (this.riding && !this.dead && pb.enable) {
      p.x += this.riding.dx;
      if ((this.riding.axis === 'y' || this.riding.axis === 'path' || this.riding.axis === 'float') && pb.velocity.y >= this.riding.body.velocity.y - 40) {
        p.y += this.riding.body.top - pb.bottom;   // يلتصق بسطحها
        pb.setVelocityY(this.riding.body.velocity.y);
      }
    }
    this.onMover = this.riding;
    this.riding = null;
  }

  updateEnemies() {
    var self = this, speed = this.cfg.enemySpeed * (this.timeMul || 1) * (this.calm ? 0 : 1);
    this.enemies.getChildren().forEach(function (e) {
      if (!e.alive) return;
      var b = e.body;
      if (b.blocked.left) e.dir = 1;
      else if (b.blocked.right) e.dir = -1;
      if (b.blocked.down) {
        var aheadX = e.dir < 0 ? b.left - 2 : b.right + 2;
        if (!self.isSolidAt(aheadX, b.bottom + 4)) e.dir = -e.dir;
      }
      b.setVelocityX(e.dir * speed);
      e.setFlipX(e.dir > 0);
      if (e.y > self.worldH + 100) { e.alive = false; e.destroy(); }
    });
  }

  // سقوط في حفرة أو ماء: عنصر الإنقاذ (طوق النجاة) يمنعه مرة واحدة، وإلا خسارة قلب
  fallOut() {
    if (this.rescueFall && this.rescueFall()) return;
    this.loseLife(true);
  }

  // القفزة الثانية في الهواء: أخف قليلًا، مع دورة كاملة وحلقة غبار تحت القدمين
  doubleJump() {
    var p = this.player, b = p.body, cfg = this.cfg;
    b.setVelocityY(-cfg.doubleJumpVelocity);
    // قفزات هوائية إضافية مؤقتة (أثر عنصر العالم)؛ بدونها نفس السلوك الأصلي
    this.jumpsUsed = this.extraJumps > 0 && this.jumpsUsed < cfg.maxJumps + this.extraJumps - 1 ? this.jumpsUsed + 1 : cfg.maxJumps + this.extraJumps;
    this.jumpBuf = 0;
    this.jumpHeld = true;
    SA.Sound.play('jump2');
    this.puff.explode(10, p.x, p.y + 20);
    var ring = this.add.image(p.x, p.y + 22, 'ring').setDepth(9).setScale(0.5, 0.7);
    this.tweens.add({ targets: ring, scaleX: 1.7, scaleY: 1.1, alpha: 0, y: ring.y + 6, duration: 280, ease: 'Quad.out', onComplete: function () { ring.destroy(); } });
    if (this.spinTween) this.spinTween.stop();
    p.setAngle(0);
    var self = this;
    this.spinTween = this.tweens.add({
      targets: p, angle: p.flipX ? -360 : 360, duration: 340, ease: 'Cubic.out',
      onComplete: function () { p.setAngle(0); self.spinTween = null; }
    });
  }

  updatePlayer(dt, playing) {
    var p = this.player, b = p.body, cfg = this.cfg, In = SA.Input;
    var jumpPressed = In.consumeJump();
    var throwPressed = In.consumeThrow();

    if (this.dead) return;
    if (p.y > this.worldH + 40) { this.fallOut(); return; }

    var active = playing && !this.won;
    var dir = 0;
    if (active) {
      if (In.isDown('left')) dir -= 1;
      if (In.isDown('right')) dir += 1;
    }
    // أرض حقيقية فقط: الأرض والطوب، أو المنصة المتحركة.
    // (تداخل العملات والتمر يرفع touching.down أيضًا، فلا نعتمد عليه وحده)
    // وحدة تتحكم باللاعب كليًا (السباحة مثلًا) — بدونها نفس السلوك الأصلي
    if (this.controlHook && this.controlHook(dt, dir, jumpPressed, active)) {
      if (dir !== 0) p.setFlipX(dir < 0);
      if (this.time.now < this.invulnUntil) p.setAlpha(Math.floor(this.time.now / 80) % 2 ? 0.35 : 1);
      else if (p.alpha !== 1) p.setAlpha(1);
      return;
    }
    var onGround = b.blocked.down || (!!this.onMover && b.touching.down) || !!this.extraGround;
    if (onGround) {
      this.jumpsUsed = 0;
      if (this.spinTween && b.velocity.y >= 0) { this.spinTween.stop(); this.spinTween = null; p.setAngle(0); }
    }

    // حركة أفقية بتسارع سلس (تتوقف لحظة قصيرة فقط أثناء دفعة كائن بيئي)
    var vx = b.velocity.x;
    if (this.pushT > 0) {
      this.pushT -= dt;
    } else {
      var target = dir * cfg.runSpeed * this.moveMul + this.windX;
      var accel = onGround ? cfg.groundAccel : cfg.airAccel;
      if (vx < target) vx = Math.min(target, vx + accel * dt);
      else if (vx > target) vx = Math.max(target, vx - accel * dt);
      b.setVelocityX(vx);
    }
    if (dir !== 0) p.setFlipX(dir < 0);

    // القفز مع سماحية الحافة وذاكرة الضغطة
    this.coyote = onGround ? cfg.coyoteTime : this.coyote - dt;
    // السقوط من حافة بدون قفز يحسب القفزة الأولى، فتبقى قفزة هوائية واحدة فقط
    if (!onGround && this.coyote <= 0 && this.jumpsUsed === 0) this.jumpsUsed = 1;
    this.jumpBuf = (active && jumpPressed) ? cfg.jumpBuffer : this.jumpBuf - dt;
    if (this.jumpBuf > 0 && this.coyote > 0) {
      b.setVelocityY(-cfg.jumpVelocity * this.jumpMul);
      this.jumpBuf = 0;
      this.coyote = 0;
      this.jumpsUsed = 1;
      this.jumpHeld = true;
      SA.Sound.play('jump');
    } else if (active && jumpPressed && !onGround && this.coyote <= 0 && this.wallHook && this.wallHook(dir)) {
      // قفزة من الجدار (أثر عنصر العالم)
    } else if (active && jumpPressed && !onGround && this.coyote <= 0 && this.jumpsUsed < cfg.maxJumps + this.extraJumps) {
      this.doubleJump();
    } else if (active && jumpPressed && !onGround && this.coyote <= 0 && this.airHook) {
      this.airHook(dir); // اندفاع هوائي بعد استهلاك القفزات (أثر عنصر العالم)
    }

    // رمي النواة أثناء قوة النواة (بمعدل محدود)
    this.pitCd -= dt;
    if (active && throwPressed && this.powerLeft > 0 && this.pitCd <= 0) {
      var aim = dir !== 0 ? dir : (p.flipX ? -1 : 1); // اتجاه الحركة، أو اتجاه الشخصية إذا كانت واقفة
      if (this.throwPit(aim)) this.pitCd = cfg.pitCooldown;
    }
    // قفزة أقصر عند ترك الزر مبكرًا
    if (this.jumpHeld && !In.isDown('jump')) {
      if (b.velocity.y < -220) b.setVelocityY(b.velocity.y * 0.5);
      this.jumpHeld = false;
    }
    if (b.velocity.y >= 0) this.jumpHeld = false;

    // الرسوم
    var ch = this.ch;
    if (!onGround) p.anims.play(ch + '_jump', true);
    else if (Math.abs(vx) > 20) p.anims.play(ch + '_walk', true);
    else p.anims.play(ch + '_idle', true);

    // وميض الحماية بعد خسارة محاولة
    if (this.time.now < this.invulnUntil) p.setAlpha(Math.floor(this.time.now / 80) % 2 ? 0.35 : 1);
    else if (p.alpha !== 1) p.setAlpha(1);
  }
};
}
