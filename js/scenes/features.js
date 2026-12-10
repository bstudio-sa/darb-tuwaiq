/*
  وحدات اللعب القابلة لإعادة الاستخدام في أي عالم
  ------------------------------------------------------------
  كل وحدة تُفعَّل فقط إذا ذكرتها المرحلة في بياناتها، وتأخذ رسوماتها من هوية العالم (js/themes/).
  مرحلة بدون هذه الحقول (مثل واحة النخيل) لا تتأثر إطلاقًا.

    crumbles:  حواف هشّة تتفتت بعد الوقوف عليها ثم ترجع                [{ col, row, len }]
    creatures: كائنات بيئية محمية لا تُهزم (تدفع اللاعب دفعة قصيرة)     [{ type: 'ibex', from, to }]
    relics:    عنصر الجمع الخاص بالعالم، وأثره من هوية العالم (relic.effect):
               shield درع لضربة واحدة | speed سرعة مؤقتة | magnet جذب العملات مؤقتًا
               وجمعها كلها يعطي وسام العالم ونقاطًا إضافية              [{ col, row }]
    beams:     أخشاب بارزة من الجدران: منصات يُقفز إليها من تحت         [{ col, row, len }]
    quicksand: رمال متحركة على سطح الأرض: تبطئ وتضعف القفز وتسحب للأسفل [{ from, to }]
    winds:     هبّات رياح رملية دورية تدفع أفقيًا (مع تحذير قبلها)       [{ from, to, dir, force }]
    tides:     مد وجزر: ماء يرتفع وينخفض ببطء فوق أرض منخفضة؛ لمسه = سقوط  [{ from, to, low, high, period, phase }]
    springs:   عيون ماء تقذف اللاعب عاليًا إذا وقف عليها                  [{ col, power }]
    jumpers:   أسماك تقفز من الماء في الفجوات؛ لمسها يضر                   [{ col, top, period, phase }]
    conveyors: سيور نقل على الأرصفة تدفع اللاعب أثناء الوقوف عليها        [{ from, to, dir, speed }]
    (أثر العنصر الخاص يشمل أيضًا: jump قفزة أعلى | glide هبوط بطيء | triple قفزة هوائية إضافية | rescue ينقذ من سقطة واحدة)
*/
window.SA = window.SA || {};

SA.Features = (function () {
  'use strict';
  var T = function () { return SA.TILE; };

  function overlaps(a, b) { return a.x < b.right && a.right > b.x && a.y < b.bottom && a.bottom > b.y; }
  function playerBox(s) { var b = s.player.body; return { x: b.x, y: b.y, right: b.right, bottom: b.bottom }; }
  function alive(s) { return !s.dead && !s.won && s.player.body.enable && SA.App.mode === 'playing'; }

  /* ---------- حواف هشّة ---------- */
  var crumbles = {
    build: function (s, list) {
      var t = T(), key = s.theme.tiles.crumble;
      s.crumbleGroup = s.physics.add.staticGroup();
      s.crumbles = list.map(function (c) {
        var imgs = [];
        for (var i = 0; i < c.len; i++) imgs.push(s.add.image((c.col + i) * t, c.row * t, key).setOrigin(0).setDepth(1));
        var z = s.add.zone(c.col * t, c.row * t, c.len * t, t).setOrigin(0);
        s.crumbleGroup.add(z);
        return { x: c.col * t, right: (c.col + c.len) * t, top: c.row * t, imgs: imgs, zone: z, state: 'solid', t: 0 };
      });
      s.physics.add.collider(s.player, s.crumbleGroup);
    },
    update: function (s, dt) {
      var p = s.player, b = p.body;
      s.crumbles.forEach(function (c) {
        if (c.state === 'solid') {
          if (b.enable && b.blocked.down && Math.abs(b.bottom - c.top) < 3 && b.right > c.x + 2 && b.x < c.right - 2) {
            c.state = 'shake'; c.t = 0.5;
            SA.Sound.play(s.theme.sounds && s.theme.sounds.crumble || 'stomp');
          }
        } else if (c.state === 'shake') {
          c.t -= dt;
          c.imgs.forEach(function (im, i) { im.x = c.x + i * T() + (Math.random() < 0.5 ? -1 : 1); });
          if (c.t <= 0) {
            c.state = 'gone'; c.t = 3;
            c.zone.body.enable = false;
            s.puff.explode(8, (c.x + c.right) / 2, c.top + 8);
            c.imgs.forEach(function (im, i) {
              im.x = c.x + i * T();
              s.tweens.add({ targets: im, y: im.y + 60, alpha: 0, duration: 420, ease: 'Quad.in' });
            });
          }
        } else if (c.state === 'gone') {
          c.t -= dt;
          var inside = b.right > c.x && b.x < c.right && b.bottom > c.top && b.y < c.top + T();
          if (c.t <= 0 && !inside) {
            c.state = 'solid';
            c.zone.body.enable = true;
            c.imgs.forEach(function (im) { s.tweens.killTweensOf(im); im.y = c.top; im.setAlpha(0); s.tweens.add({ targets: im, alpha: 1, duration: 300 }); });
          }
        }
      });
    }
  };

  /* ---------- كائنات بيئية محمية (الوعل) ---------- */
  var creatures = {
    build: function (s, list) {
      var t = T(), art = s.theme.creatures || {};
      s.creatureGroup = s.physics.add.group();
      s.creatureList = list.map(function (c) {
        var look = art[c.type];
        var col = Math.round((c.from + c.to) / 2), top = s.surfaceTop(col);
        var a = s.creatureGroup.create(col * t + 16, top * t - 22, look.frames[0]).setDepth(7);
        a.body.setSize(look.body[0], look.body[1]).setOffset(look.body[2], look.body[3]);
        a.kind = c.type; a.look = look; a.minX = c.from * t + 16; a.maxX = c.to * t + 16;
        a.dir = -1; a.mode = 'walk'; a.t = 1 + Math.random() * 2; a.hopT = 3 + Math.random() * 3; a.frame = 0; a.ft = 0;
        return a;
      });
      s.physics.add.collider(s.creatureGroup, s.solids);
      s.physics.add.overlap(s.player, s.creatureGroup, function (p, a) { creatures.push(s, a); });
      s.pushCd = 0;
    },
    // دفعة قصيرة بدون خسارة قلب. قرب الحافة لا تدفع نحو الفراغ أبدًا (قفزة صغيرة في المكان فقط)
    push: function (s, a) {
      if (!alive(s) || s.time.now < s.pushCd || a.hidden) return;
      s.pushCd = s.time.now + 900;
      var p = s.player, b = p.body, t = T();
      var dir = p.x >= a.x ? 1 : -1;
      var below = b.bottom + 6;
      var safe = s.isSolidAt(p.x + dir * t * 1.6, below) && s.isSolidAt(p.x + dir * t * 0.8, below) && s.isSolidAt(p.x, below);
      b.setVelocity(safe ? dir * 230 : 0, Math.min(b.velocity.y, safe ? -170 : -220));
      s.pushT = safe ? 0.16 : 0.1;
      a.dir = -dir; a.mode = 'walk'; a.t = 1.5;
      s.puff.explode(5, (p.x + a.x) / 2, b.bottom - 4);
      SA.Sound.play(s.theme.sounds && s.theme.sounds.ibex || 'stomp');
    },
    update: function (s, dt) {
      s.creatureList.forEach(function (a) {
        if (!a.active) return;
        var b = a.body, look = a.look;
        a.t -= dt;
        // كائن خجول (الضب): يختبئ في جحره إذا اقترب اللاعب
        if (look.shy) {
          var near = Math.abs(s.player.x - a.x) < SA.TILE * 3.2 && Math.abs(s.player.y - a.y) < SA.TILE * 3;
          if (near && !a.hidden) { a.hidden = true; a.setTexture(look.hide); b.setVelocityX(0); s.puff.explode(3, a.x, b.bottom - 2); }
          else if (!near && a.hidden) { a.hidden = false; a.mode = 'graze'; a.t = 0.8; }
          if (a.hidden) { b.setVelocityX(0); return; }
        }
        if (a.mode === 'graze') {
          b.setVelocityX(0);
          a.setTexture(look.graze);
          if (a.t <= 0) { a.mode = 'walk'; a.t = 2 + Math.random() * 3; if (Math.random() < 0.5) a.dir = -a.dir; }
        } else {
          if (a.x <= a.minX) a.dir = 1; else if (a.x >= a.maxX) a.dir = -1;
          if (b.blocked.left) a.dir = 1; else if (b.blocked.right) a.dir = -1;
          if (b.blocked.down) {
            var ahead = a.dir < 0 ? b.left - 4 : b.right + 4;
            if (!s.isSolidAt(ahead, b.bottom + 4)) a.dir = -a.dir;   // لا يسقط من الحافة
          }
          b.setVelocityX(a.dir * (look.speed || 42));
          a.ft += dt;
          if (a.ft > 0.22) { a.ft = 0; a.frame = 1 - a.frame; }
          a.setTexture(b.blocked.down ? look.frames[a.frame] : look.frames[1]);
          a.hopT -= dt;
          if (a.hopT <= 0 && b.blocked.down) { b.setVelocityY(-330); a.hopT = 3 + Math.random() * 4; }
          if (a.t <= 0) { a.mode = 'graze'; a.t = 1.4 + Math.random() * 1.6; }
        }
        a.setFlipX(a.dir > 0);
        if (a.y > s.worldH + 100) a.destroy();
      });
    }
  };

  /* ---------- عنصر الجمع الخاص + الدرع + الوسام ---------- */
  var relics = {
    build: function (s, list) {
      var t = T(), R = s.theme.relic;
      s.relicGroup = s.physics.add.group({ allowGravity: false, immovable: true });
      list.forEach(function (r) {
        var x = r.col * t + 16, y = r.row * t + 16;
        var glow = s.add.image(x, y, 'aura').setDepth(5).setScale(0.55).setAlpha(0.6).setTint(R.glow || 0xffd27a);
        glow.setBlendMode(Phaser.BlendModes.ADD);
        var it = s.relicGroup.create(x, y, R.key).setDepth(6);
        it.idx = s.relicGroup.getLength() - 1;
        it.body.allowGravity = false;
        it.glow = glow;
        s.tweens.add({ targets: [it, glow], y: y - 5, duration: 800, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
        s.tweens.add({ targets: glow, scale: 0.75, alpha: 0.3, duration: 640, yoyo: true, repeat: -1 });
      });
      s.relicTotal = list.length;
      s.relicsGot = 0;
      s.shield = false;
      s.shieldImg = s.add.image(0, 0, R.shieldKey).setDepth(11).setVisible(false);
      s.physics.add.overlap(s.player, s.relicGroup, function (p, it) { relics.collect(s, it); });
      s.effectT = 0; s.effectOn = null;
      // الضربة الأولى يمتصها الدرع (السقوط في حفرة لا يُمتص)
      if ((R.effect || 'shield') === 'shield') s.absorbHit = function () { return relics.absorb(s); };
      if (R.effect === 'rescue') s.rescueFall = function () { return relics.rescue(s); };
      relics.hud(s);
    },
    // طوق النجاة: بدل خسارة قلب في الحفرة/الماء يرجع اللاعب لآخر أرض آمنة
    rescue: function (s) {
      if (!s.rescueReady || !s.safePos) return false;
      s.rescueReady = false;
      var b = s.player.body;
      b.reset(s.safePos.x, s.safePos.y);
      b.setVelocity(0, -200);
      s.invulnUntil = s.time.now + 1200;
      s.shieldImg.setVisible(false);
      s.sparks.explode(14, s.safePos.x, s.safePos.y);
      SA.Sound.play('checkpoint');
      SA.UI.toast(s.theme.relic.usedText || 'أنقذك!');
      relics.hud(s);
      s.saveSoon();
      return true;
    },
    hud: function (s) {
      var R = s.theme.relic;
      // أيقونة العداد = رسمة عنصر هذا العالم نفسه (حجر، دلّة، فقع...)
      if (!R._icon) { try { R._icon = s.textures.get(R.key).getSourceImage().toDataURL(); } catch (e) { R._icon = ''; } }
      SA.UI.setRelics(s.relicsGot, s.relicTotal, s.shield || s.effectT > 0 || !!s.rescueReady, R, R._icon);
    },
    collect: function (s, it) {
      if (!it.body.enable || s.dead) return;
      var R = s.theme.relic;
      it.body.enable = false;
      s.taken.relics.push(it.idx);
      s.relicsGot++;
      s.tweens.killTweensOf(it);
      if (it.glow) { s.tweens.killTweensOf(it.glow); it.glow.destroy(); }
      s.sparks.explode(12, it.x, it.y);
      s.tweens.add({ targets: it, scale: 2, alpha: 0, duration: 320, onComplete: function () { it.destroy(); } });
      relics.apply(s, true);
      SA.Sound.play(R.sound || 'item');
      if (s.relicsGot >= s.relicTotal) {
        SA.UI.toast(R.badgeText + ' +' + R.bonus);
        s.time.delayedCall(350, function () { SA.Sound.play('power'); });
      } else {
        SA.UI.toast(R.name + ' (' + s.relicsGot + ' / ' + s.relicTotal + '): ' + (R.effectText || R.shieldText));
      }
      relics.hud(s);
      s.saveNow();
    },
    // أثر العنصر حسب هوية العالم
    apply: function (s, fresh) {
      var R = s.theme.relic, fx = R.effect || 'shield';
      if (fx === 'shield') return relics.setShield(s, true, fresh);
      if (fx === 'rescue') { // طوق النجاة: جاهز حتى يُستخدم مرة
        s.rescueReady = true;
        s.shieldImg.setVisible(true).setAlpha(0.8);
        relics.hud(s);
        return;
      }
      s.effectT = R.duration || 8;
      s.effectOn = fx;
      relics.hud(s);
    },
    setShield: function (s, on, fresh) {
      s.shield = on;
      s.shieldImg.setVisible(on);
      if (on && fresh) { s.shieldImg.setScale(1.6).setAlpha(0); s.tweens.add({ targets: s.shieldImg, scale: 1, alpha: 0.85, duration: 260, ease: 'Back.out' }); }
    },
    absorb: function (s) {
      if (!s.shield) return false;
      relics.setShield(s, false);
      s.invulnUntil = s.time.now + 1000;
      s.sparks.explode(14, s.player.x, s.player.y);
      s.cameras.main.shake(80, 0.003);
      SA.Sound.play(s.theme.sounds && s.theme.sounds.shieldBreak || 'stomp');
      SA.UI.toast(s.theme.relic.brokeText);
      relics.hud(s);
      s.saveSoon();
      return true;
    },
    update: function (s, dt) {
      // آخر أرض آمنة (لطوق النجاة)
      var pb0 = s.player.body;
      if (pb0.enable && !s.dead && pb0.blocked.down && s.isSolidAt(s.player.x, pb0.bottom + 4) && s.isSolidAt(pb0.left + 2, pb0.bottom + 4) && s.isSolidAt(pb0.right - 2, pb0.bottom + 4)) s.safePos = { x: s.player.x, y: s.player.y - 4 };
      if (s.rescueReady) { s.shieldImg.setPosition(s.player.x, s.player.y + 2).setVisible(!s.dead).setAlpha(0.6 + 0.2 * Math.sin(s.time.now / 200)); }
      if (s.effectT > 0) {
        s.effectT -= dt;
        var p0 = s.player;
        if (s.effectOn === 'speed') {
          s.moveMul *= 1.4;
          if (Math.random() < 0.5) s.puff.explode(1, p0.x - (p0.flipX ? -10 : 10), p0.body.bottom - 3);
        } else if (s.effectOn === 'jump') {
          s.jumpMul *= 1.3;
        } else if (s.effectOn === 'triple') {
          s.extraJumps = 1;
        } else if (s.effectOn === 'glide') { // هبوط بطيء مثل الريشة
          if (!p0.body.blocked.down && p0.body.velocity.y > 130) p0.body.setVelocityY(130);
        } else if (s.effectOn === 'magnet') { // العملات القريبة تنجذب للاعب
          s.coinGroup.getChildren().forEach(function (c) {
            var dx = p0.x - c.x, dy = p0.y - c.y, d = Math.sqrt(dx * dx + dy * dy);
            if (d < SA.TILE * 4.5 && d > 4) { c.x += dx / d * 380 * dt; c.y += dy / d * 380 * dt; c.body.updateFromGameObject(); }
          });
        }
        s.shieldImg.setPosition(p0.x, p0.y + 2).setVisible(!s.dead).setAlpha(0.35 + 0.25 * Math.sin(s.time.now / 120));
        if (s.effectT <= 0) { s.effectOn = null; s.shieldImg.setVisible(false); relics.hud(s); }
        return;
      }
      if (!s.shield) return;
      var p = s.player, tm = s.time.now;
      s.shieldImg.setPosition(p.x, p.y + 2).setVisible(!s.dead);
      if (!s.tweens.isTweening(s.shieldImg)) s.shieldImg.setAlpha(0.65 + 0.2 * Math.sin(tm / 220));
    },
    // استرجاع محاولة محفوظة
    restore: function (s, taken, shield) {
      var self = this;
      s.relicGroup.getChildren().slice().forEach(function (it) {
        if ((taken || []).indexOf(it.idx) < 0) return;
        s.tweens.killTweensOf(it);
        if (it.glow) { s.tweens.killTweensOf(it.glow); it.glow.destroy(); }
        it.destroy();
      });
      s.relicsGot = (taken || []).length;
      var fx = s.theme.relic.effect || 'shield';
      if (fx === 'shield') self.setShield(s, !!shield, false);
      if (fx === 'rescue' && shield) { s.rescueReady = true; s.shieldImg.setVisible(true); }
      if (shield && (fx === 'shield' || fx === 'rescue')) s.shieldImg.setAlpha(0.85);
      self.hud(s);
    }
  };

  /* ---------- أخشاب بارزة (منصات من جهة واحدة) ---------- */
  var beams = {
    build: function (s, list) {
      var t = T(), key = s.theme.tiles.beam;
      s.beamGroup = s.physics.add.staticGroup();
      list.forEach(function (bm) {
        for (var i = 0; i < bm.len; i++) s.add.image((bm.col + i) * t, bm.row * t, key).setOrigin(0).setDepth(1);
        var z = s.add.zone(bm.col * t, bm.row * t, bm.len * t, 10).setOrigin(0);
        s.beamGroup.add(z);
      });
      // يُقفز إليها من تحت: تصطدم فقط والقدمان فوقها والحركة للأسفل
      s.physics.add.collider(s.player, s.beamGroup, null, function (p, z) {
        return p.body.velocity.y >= 0 && p.body.prev.y + p.body.height <= z.body.top + 6;
      });
    },
    update: function () { /* ثابتة */ }
  };

  /* ---------- رمال متحركة ---------- */
  var quicksand = {
    build: function (s, list) {
      var t = T(), key = s.theme.tiles.quicksand;
      s.sands = list.map(function (q) {
        for (var c = q.from; c <= q.to; c++) {
          var top = s.surfaceTop(c);
          var im = s.add.image(c * t, top * t, key).setOrigin(0).setDepth(2);
          s.tweens.add({ targets: im, alpha: 0.75, duration: 900 + (c % 3) * 200, yoyo: true, repeat: -1 });
        }
        return { x: q.from * t, right: (q.to + 1) * t };
      });
      s.sinkT = 0;
      s.sinkImg = s.add.image(0, 0, key).setOrigin(0.5, 1).setDepth(12).setVisible(false).setDisplaySize(30, 2);
    },
    update: function (s, dt) {
      var p = s.player, b = p.body, inSand = false;
      if (b.enable && !s.dead && b.blocked.down) s.sands.forEach(function (z) { if (p.x > z.x && p.x < z.right) inSand = true; });
      if (inSand) {
        s.moveMul *= 0.5; s.jumpMul = 0.72;
        s.sinkT += dt;
        if (Math.random() < 0.25) s.puff.explode(1, p.x + (Math.random() - 0.5) * 20, b.bottom - 2);
        // يغوص تدريجيًا (غطاء رملي يرتفع على الأرجل)، وبعد 2.6 ثانية يخسر قلبًا ويُدفع للأعلى
        var h = Math.min(30, 4 + s.sinkT * 10);
        s.sinkImg.setVisible(true).setPosition(p.x, b.bottom + 1).setDisplaySize(30, h);
        if (s.sinkT > 2.6) { s.sinkT = 0; s.hurt(); if (!s.dead) b.setVelocityY(-420); }
      } else {
        s.sinkT = Math.max(0, s.sinkT - dt * 2);
        s.sinkImg.setVisible(false);
      }
    }
  };

  /* ---------- هبّات رياح رملية ---------- */
  var winds = {
    build: function (s, list) {
      var t = T();
      s.windZones = list.map(function (w) { return { x: w.from * t, right: (w.to + 1) * t, dir: w.dir || -1, force: w.force || 110 }; });
      s.windPhase = 'calm'; s.windT = 2.2;
      // خطوط رمل تعبر الشاشة باتجاه الريح
      function emitter(sign) {
        return s.add.particles(0, 0, s.theme.tiles.streak || 'dust', {
          lifespan: 1100, speedX: { min: 520 * sign, max: 760 * sign }, speedY: { min: -25, max: 25 },
          alpha: { start: 0.75, end: 0 }, emitting: false
        }).setScrollFactor(0).setDepth(20);
      }
      s.streaks = { '-1': emitter(-1), '1': emitter(1) };
    },
    zone: function (s) {
      var p = s.player, hit = null;
      s.windZones.forEach(function (z) { if (p.x > z.x - SA.TILE * 4 && p.x < z.right) hit = z; });
      return hit;
    },
    update: function (s, dt) {
      var z = winds.zone(s);
      s.windT -= dt;
      if (s.windPhase === 'calm' && s.windT <= 0) { s.windPhase = 'warn'; s.windT = 0.9; if (z) SA.Sound.play(s.theme.sounds && s.theme.sounds.wind || 'stomp'); }
      else if (s.windPhase === 'warn' && s.windT <= 0) { s.windPhase = 'gust'; s.windT = 2; }
      else if (s.windPhase === 'gust' && s.windT <= 0) { s.windPhase = 'calm'; s.windT = 2.4; }
      s.windActive = !!z && s.windPhase === 'gust';
      if (z) {
        var n = s.windPhase === 'gust' ? 4 : s.windPhase === 'warn' ? 1 : 0;
        var em = s.streaks[String(z.dir)];
        for (var i = 0; i < n; i++) em.emitParticleAt(z.dir < 0 ? SA.WIDTH + 10 : -10, 40 + Math.random() * (SA.HEIGHT - 80), 1);
        if (s.windActive && s.player.body.enable && !s.dead) s.windX += z.dir * z.force;
      }
    }
  };

  /* ---------- مد وجزر ---------- */
  var tides = {
    build: function (s, list) {
      var t = T(), key = s.theme.tiles.water;
      s.tideList = list.map(function (z) {
        var x = z.from * t, w = (z.to - z.from + 1) * t;
        var body = s.add.rectangle(x, 0, w, 10, s.theme.waterColor || 0x2f7fb0, 0.72).setOrigin(0, 0).setDepth(9);
        var top = key ? s.add.tileSprite(x, 0, w, 16, key).setOrigin(0, 1).setDepth(9) : null;
        return { x: x, right: x + w, low: z.low, high: z.high, period: z.period || 8, phase: z.phase || 0, body: body, top: top, y: z.low * t };
      });
      s.tideT = 0;
    },
    level: function (s, z) { // 0 = جزر، 1 = مد
      return 0.5 - 0.5 * Math.cos(Math.PI * 2 * (s.tideT / z.period + z.phase));
    },
    update: function (s, dt) {
      var t = T(), p = s.player, b = p.body;
      s.tideT += dt;
      s.tideList.forEach(function (z) {
        var k = tides.level(s, z);
        z.y = (z.low - (z.low - z.high) * k) * t;
        var h = s.worldH + SA.TOUCH_VIEW_EXTRA + 64 - z.y;
        z.body.setPosition(z.x, z.y).setSize(z.right - z.x, h);
        z.body.height = h; z.body.geom && (z.body.geom.height = h);
        if (z.top) { z.top.setPosition(z.x, z.y + 4); z.top.tilePositionX += dt * 20; }
        // الماء يغمر القدمين = سقوط (عادل: يرتفع ببطء ويُرى)
        if (b.enable && !s.dead && !s.won && p.x > z.x && p.x < z.right && b.bottom > z.y + 12) s.fallOut();
      });
    }
  };

  /* ---------- عيون ماء تقذف للأعلى ---------- */
  var springs = {
    build: function (s, list) {
      var t = T(), key = s.theme.tiles.spring;
      s.springList = list.map(function (sp) {
        var top = s.surfaceTop(sp.col);
        var img = s.add.image(sp.col * t + 16, top * t + 2, key).setOrigin(0.5, 1).setDepth(4);
        s.tweens.add({ targets: img, scaleY: 1.12, duration: 420, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
        return { x: sp.col * t, right: (sp.col + 1) * t, top: top * t, power: sp.power || 880, img: img, cd: 0 };
      });
    },
    update: function (s, dt) {
      var p = s.player, b = p.body;
      s.springList.forEach(function (sp) {
        sp.cd -= dt;
        if (sp.cd <= 0 && b.enable && !s.dead && b.velocity.y >= 0 && b.blocked.down && Math.abs(b.bottom - sp.top) < 4 && p.x > sp.x - 6 && p.x < sp.right + 6) {
          sp.cd = 0.25;
          b.setVelocityY(-sp.power);
          s.jumpsUsed = 1;
          s.puff.explode(10, p.x, sp.top - 4);
          s.tweens.add({ targets: sp.img, scaleY: 1.5, duration: 90, yoyo: true });
          SA.Sound.play(s.theme.sounds && s.theme.sounds.spring || 'jump2');
        }
      });
    }
  };

  /* ---------- أسماك تقفز من الماء ---------- */
  var jumpers = {
    build: function (s, list) {
      var t = T(), key = s.theme.tiles.fish;
      s.jumperList = list.map(function (j) {
        var img = s.add.image(j.col * t + 16, s.worldH + 40, key).setDepth(8);
        return { x: j.col * t + 16, topY: (j.top || 8) * t, period: j.period || 2.6, t: (j.phase || 0) * (j.period || 2.6), img: img };
      });
    },
    update: function (s, dt) {
      var p = s.player;
      s.jumperList.forEach(function (j) {
        j.t = (j.t + dt) % j.period;
        var air = 1.2, k = j.t / air;               // 1.2 ث في الهواء ثم يختفي تحت الماء
        if (k > 1) { j.img.setVisible(false); return; }
        var base = s.worldH + 20, y = base - (base - j.topY) * 4 * k * (1 - k);
        j.img.setVisible(true).setPosition(j.x, y).setRotation(k < 0.5 ? -0.5 : 0.5).setFlipY(false);
        var box = { x: j.x - 12, right: j.x + 12, y: y - 10, bottom: y + 10 };
        if (alive(s) && overlaps(box, playerBox(s))) s.hurt();
      });
    }
  };

  /* ---------- سيور نقل (الميناء) ---------- */
  var conveyors = {
    build: function (s, list) {
      var t = T(), key = s.theme.tiles.belt;
      s.beltList = list.map(function (cv) {
        var top = s.surfaceTop(cv.from), x = cv.from * t, w = (cv.to - cv.from + 1) * t;
        var ts = s.add.tileSprite(x, top * t, w, 12, key).setOrigin(0, 0).setDepth(2);
        return { x: x, right: x + w, top: top * t, dir: cv.dir || 1, speed: cv.speed || 120, ts: ts };
      });
    },
    update: function (s, dt) {
      var p = s.player, b = p.body;
      s.beltList.forEach(function (cv) {
        cv.ts.tilePositionX -= cv.dir * cv.speed * dt * 0.5;
        if (b.enable && !s.dead && b.blocked.down && Math.abs(b.bottom - cv.top) < 4 && p.x > cv.x && p.x < cv.right) s.windX += cv.dir * cv.speed;
      });
    }
  };

  var all = { conveyors: conveyors, tides: tides, springs: springs, jumpers: jumpers, crumbles: crumbles, creatures: creatures, relics: relics, beams: beams, quicksand: quicksand, winds: winds };

  return {
    // يبني الوحدات التي تذكرها المرحلة فقط
    build: function (s) {
      // المشهد نفسه يُعاد استخدامه بين المراحل: نمسح أي حالة من مرحلة سابقة
      ['crumbleGroup', 'crumbles', 'creatureGroup', 'creatureList', 'relicGroup', 'relicTotal', 'relicsGot',
       'shieldImg', 'absorbHit', 'effectOn', 'rescueFall', 'rescueReady', 'safePos', 'tideList', 'springList', 'jumperList', 'beltList', 'beamGroup', 'sands', 'sinkImg', 'windZones', 'streaks', 'windActive'].forEach(function (k) { s[k] = null; });
      s.shield = false; s.effectT = 0; s.sinkT = 0; s.pushCd = 0;
      s.moveMul = 1; s.windX = 0; s.jumpMul = 1;
      s.features = [];
      ['beams', 'quicksand', 'conveyors', 'springs', 'crumbles', 'creatures', 'winds', 'jumpers', 'tides', 'relics'].forEach(function (k) {
        var list = s.L[k];
        if (list && list.length) { all[k].build(s, list); s.features.push(all[k]); }
      });
    },
    update: function (s, dt) {
      s.moveMul = 1; s.windX = 0; s.jumpMul = 1; s.extraJumps = 0;   // تُحسب من جديد كل إطار
      for (var i = 0; i < s.features.length; i++) s.features[i].update(s, dt);
    },
    relics: relics
  };
})();
