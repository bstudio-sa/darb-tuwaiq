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
    water:     مسطح ماء يُسبح فيه، اختياريًا بمد وجزر (مع currents تيارات، bubbles أعمدة فقاعات للنفَس، floaters ألواح طافية)
    jellies:   قناديل بحر تطفو صعودًا ونزولًا؛ لمسها يضر ولا تُهزم              [{ col, top, bottom, period, phase }]
    foliage:   شجيرات/أقمشة أمامية تخفي ممرًا وتشفّ عند دخول اللاعب               [{ from, to, top, bottom }]
    secrets:   منصات مخفية تظهر بقدرة «الكشف» (عرائش العنب)                     [{ col, row, len }]
    shutters:  دِرف خشبية تنفتح (صلبة) وتنغلق (غير صلبة) بتوقيت مع اهتزاز تحذيري [{ col, row, len, period, open, phase }]
    sunset:    غروب تدريجي في السماء قرب نهاية المرحلة                          [{ from, to }]
    (عربة التلفريك: منصة متحركة movers بـ axis: 'path' بين نقطتين { x1, y1, x2, y2, speed, pause })
    (قدرات عالم مكة: calm تهدئة | slowtime إبطاء | reveal كشف | climb تسلق الجدران | dash اندفاع هوائي | dolphin سباحة الدلفين | waterwalk المشي على الماء)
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
          c.t -= dt * (s.timeMul || 1); // عسل الهدا يمهلك وقتًا أطول قبل انهيار الحافة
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
        a.dir = -1; a.mode = 'walk'; a.t = 1 + Math.random() * 2; a.hopT = 3 + Math.random() * 3; a.fi = 0; a.ft = 0;
        a.homeX = a.x; a.homeY = a.y;
        return a;
      });
      s.physics.add.collider(s.creatureGroup, s.solids);
      s.physics.add.overlap(s.player, s.creatureGroup, function (p, a) { creatures.push(s, a); });
      s.pushCd = 0;
    },
    // دفعة قصيرة بدون خسارة قلب. قرب الحافة لا تدفع نحو الفراغ أبدًا (قفزة صغيرة في المكان فقط)
    push: function (s, a) {
      if (!alive(s) || s.time.now < s.pushCd || a.hidden || s.heavy) return; // ثِقل البازلت: لا يدفعك شيء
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
        // طائر (البلشون): يطير مبتعدًا إذا اقترب اللاعب ثم يعود لمكانه
        if (look.flee) {
          var nearF = Math.abs(s.player.x - a.x) < SA.TILE * 3.5 && Math.abs(s.player.y - a.y) < SA.TILE * 4;
          if (nearF && !a.flying) {
            a.flying = true; a.hidden = true; b.enable = false; a.setTexture(look.fly);
            var away = s.player.x < a.x ? 1 : -1; a.setFlipX(away > 0);
            s.tweens.add({ targets: a, x: a.x + away * 220, y: a.y - 170, alpha: 0, duration: 1500, ease: 'Quad.out' });
            a.backT = 5; SA.Sound.play(s.theme.sounds && s.theme.sounds.bird || 'jump2');
          }
          if (a.flying) {
            a.backT -= dt;
            if (a.backT <= 0 && Math.abs(s.player.x - a.homeX) > SA.TILE * 6) {
              s.tweens.killTweensOf(a); a.setPosition(a.homeX, a.homeY).setAlpha(1).setTexture(look.frames[0]);
              a.flying = false; a.hidden = false; b.enable = true; b.reset(a.homeX, a.homeY);
            }
            return;
          }
          b.setVelocityX(0); a.ft += dt; if (a.ft > 1.2) { a.ft = 0; a.fi = 1 - a.fi; a.setTexture(look.frames[a.fi]); }
          return;
        }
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
          b.setVelocityX(a.dir * (look.speed || 42) * (s.timeMul || 1));
          a.ft += dt;
          if (a.ft > 0.22) { a.ft = 0; a.fi = 1 - a.fi; }
          a.setTexture(b.blocked.down ? look.frames[a.fi] : look.frames[1]);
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
      // قفزة من الجدار (التسلق) واندفاع هوائي (المهفّة)
      if (R.effect === 'climb') s.wallHook = function (dir) { return relics.wallJump(s, dir); };
      if (R.effect === 'dash') s.airHook = function (dir) { return relics.dash(s, dir); };
      // هالة مرئية تدور حول الشخصية أثناء القدرة (بتلات، قطرات عسل، أوراق...)
      if (R.auraKey) { s.auraImgs = []; for (var a = 0; a < 6; a++) s.auraImgs.push(s.add.image(0, 0, R.auraKey).setDepth(12).setVisible(false)); }
      if (R.effect === 'slowtime') s.slowOverlay = s.add.rectangle(0, 0, SA.WIDTH, SA.HEIGHT + SA.TOUCH_VIEW_EXTRA, R.tint || 0xffc04a, 0).setOrigin(0).setScrollFactor(0).setDepth(19);
      s.dashUsed = false;
      if (R.effect === 'kite') s.kiteImg = s.add.image(0, 0, R.kiteKey || R.key).setDepth(9).setVisible(false);
      s.kiteMeter = 2.2; s.prevVy = 0; s.wasDown = true;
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
    wallJump: function (s, dir) {
      if (s.effectOn !== 'climb' || !(s.effectT > 0)) return false;
      var p = s.player, b = p.body, side = b.blocked.left ? -1 : b.blocked.right ? 1 : 0;
      if (!side) { // ملاصق للجدار بدون ضغط نحوه
        if (s.isSolidAt(b.left - 4, p.y)) side = -1; else if (s.isSolidAt(b.right + 4, p.y)) side = 1;
      }
      if (!side) return false;
      b.setVelocity(-side * 300, -580);
      s.pushT = 0.16; s.jumpsUsed = 1; s.jumpHeld = true;
      p.setFlipX(side > 0);
      s.puff.explode(6, p.x + side * 10, p.y);
      SA.Sound.play('jump');
      return true;
    },
    dash: function (s, dir) {
      if (s.effectOn !== 'dash' || !(s.effectT > 0) || s.dashUsed) return false;
      var p = s.player, b = p.body, d = dir || (p.flipX ? -1 : 1);
      b.setVelocity(d * 640, -150);
      s.pushT = 0.24; s.dashUsed = true;
      for (var i = 0; i < 5; i++) s.puff.explode(1, p.x - d * i * 10, p.y + (i % 2 ? -6 : 6));
      SA.Sound.play(s.theme.sounds && s.theme.sounds.dash || 'jump2');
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
      if (pb0.blocked.down || s.swimming) s.dashUsed = false;
      var fxNow = s.effectT > 0 ? s.effectOn : null, P0 = s.player, In1 = SA.Input;
      // نطّة العجوة: كل هبوط يرتد بك عاليًا
      if (fxNow === 'bounce' && pb0.blocked.down && !s.wasDown && s.prevVy > 260 && !s.swimming) {
        pb0.setVelocityY(-Math.min(900, s.prevVy * 0.92 + 240)); s.jumpsUsed = 1;
        s.puff.explode(8, P0.x, pb0.bottom); SA.Sound.play(s.theme.sounds && s.theme.sounds.bounce || 'jump2');
      }
      // ثِقل البازلت: سقوط أسرع (والصخور الثقيلة تُدفع، ولا تدفعك الرياح ولا الكائنات ولا التيارات بقوة)
      pb0.setGravityY(fxNow === 'heavy' ? 420 : 0);
      if (fxNow === 'heavy' && pb0.blocked.down && !s.wasDown && s.prevVy > 300) { s.cameras.main.shake(90, 0.004); s.puff.explode(10, P0.x, pb0.bottom); }
      // زهرة الصحراء: تصغر لتعبر الشقوق الضيقة؛ لا تكبر إلا إذا كان فوقك مكان كافٍ
      var small = P0.scaleX < 0.99;
      if (fxNow === 'shrink' && !small) { P0.setScale(0.58); P0.y += 8; }
      else if (fxNow !== 'shrink' && small) {
        var head = pb0.y - 20, roomy = !s.isSolidAt(pb0.left + 1, head) && !s.isSolidAt(pb0.right - 1, head) && !s.isSolidAt(P0.x, head);
        if (roomy) { P0.setScale(1); P0.y -= 8; }
        else { s.effectT = Math.max(s.effectT, 0.2); s.effectOn = 'shrink'; if (!s.shrinkWarned) { s.shrinkWarned = true; SA.UI.toast(s.theme.relic.stuckText || 'اخرج من الشق لتعود لحجمك'); } }
      }
      if (!small) s.shrinkWarned = false;
      // الطائرة الورقية: الاستمرار على القفز أثناء النزول يحملك في الهواء (مخزون يتجدد على الأرض)
      if (pb0.blocked.down || s.swimming) s.kiteMeter = 2.2;
      var kiting = fxNow === 'kite' && !pb0.blocked.down && !s.swimming && In1.isDown('jump') && pb0.velocity.y > -40 && s.kiteMeter > 0 && !s.dead;
      if (kiting) { s.kiteMeter -= dt; pb0.setVelocityY(Math.min(pb0.velocity.y, -18)); }
      if (s.kiteImg) s.kiteImg.setVisible(kiting).setPosition(P0.x + (P0.flipX ? 10 : -10), pb0.y - 34 + Math.sin(s.time.now / 120) * 3);
      s.wasDown = pb0.blocked.down; s.prevVy = pb0.velocity.y;
      var fxOn = s.effectT > 0 && !s.dead;
      if (s.auraImgs) s.auraImgs.forEach(function (im, i) {
        if (!fxOn) { im.setVisible(false); return; }
        var ang = s.time.now / 420 + i * Math.PI / 3, rr = 22 + 4 * Math.sin(s.time.now / 200 + i);
        im.setVisible(true).setPosition(s.player.x + Math.cos(ang) * rr, s.player.y + Math.sin(ang) * rr * 0.8).setAngle(ang * 57).setAlpha(s.effectT < 1.5 ? 0.5 : 0.95);
      });
      if (s.slowOverlay) s.slowOverlay.setAlpha(fxOn && s.effectOn === 'slowtime' ? 0.12 : 0);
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
        } else if (s.effectOn === 'calm') { // عطر الورد: الأعداء يهدؤون ولا يؤذون، والرياح لا تدفع
          s.calm = true;
        } else if (s.effectOn === 'slowtime') { // عسل الهدا: كل ما يتحرك حولك يبطؤ للنصف
          s.timeMul = 0.5;
        } else if (s.effectOn === 'reveal') { // عناقيد العنب: تظهر العرائش المخفية
          s.revealOn = true;
        } else if (s.effectOn === 'climb') { // انزلاق بطيء على الجدار + قفزة منه
          var In0 = SA.Input, pb = p0.body;
          if (!pb.blocked.down && pb.velocity.y > 70 && ((pb.blocked.left && In0.isDown('left')) || (pb.blocked.right && In0.isDown('right')))) pb.setVelocityY(70);
        } else if (s.effectOn === 'dolphin') { // الصدفة: سباحة أسرع ونفَس لا ينفد وقفزة أعلى من الماء
          s.dolphin = true; s.breath = 1;
        } else if (s.effectOn === 'waterwalk') { // ريشة البلشون: المشي فوق الماء
          s.waterWalkOn = true;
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
        if (s.windActive && s.player.body.enable && !s.dead && !s.calm && !s.heavy) s.windX += z.dir * z.force;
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


  /* ---------- الماء والسباحة (وحدة مستقلة لأي ساحل) ----------
     water:    [{ from, to, surface, tide?: { low, high, period, phase } }]  مسطح ماء يُسبح فيه (له قاع من الأرض)
     currents: [{ from, to, top, bottom, dx, dy }]   تيارات مائية تدفع السابح
     bubbles:  [{ col }]                              أعمدة فقاعات تملأ النفَس
     floaters: [{ col, len, water }]                  ألواح/جذوع تطفو مع سطح الماء (ترتفع بالمد وتنزل بالجزر)
     التحكم: يمين/يسار للسباحة، القفز (مع الاستمرار) للصعود، الترك للنزول ببطء، والقفز قرب السطح للخروج.
     النفَس: يكفي وقتًا طويلًا، وإذا نفد يرفعك الماء للسطح بدون خسارة قلب. */
  var water = {
    build: function (s, list) {
      var t = T(), key = s.theme.tiles.water, deepH = s.worldH + SA.TOUCH_VIEW_EXTRA + 96;
      s.waterList = list.map(function (w) {
        var x = w.from * t, right = (w.to + 1) * t;
        var body = s.add.rectangle(x, 0, right - x, 10, s.theme.waterColor || 0x2a8ac0, 0.42).setOrigin(0, 0).setDepth(11);
        var deep = s.add.rectangle(x, 0, right - x, 10, s.theme.waterDeep || 0x0e4a7a, 0.28).setOrigin(0, 0).setDepth(11);
        var top = key ? s.add.tileSprite(x, 0, right - x, 16, key).setOrigin(0, 1).setDepth(11).setAlpha(0.9) : null;
        // خلفية البحر خلف الأرض والمرجان (تغطي مشهد البر البعيد تحت السطح)
        var back = s.add.rectangle(x, 0, right - x, 10, s.theme.waterDeep || 0x0e4a7a, 0.88).setOrigin(0, 0).setDepth(-4);
        var abyss = s.add.rectangle(x, 0, right - x, 10, s.theme.waterAbyss || 0x062a4a, 0.3).setOrigin(0, 0).setDepth(11);
        return { x: x, right: right, base: w.surface, tide: w.tide || null, flow: w.flow || null, body: body, deep: deep, abyss: abyss, back: back, top: top, surf: w.surface * t, deepH: deepH, prev: w.surface * t };
      });
      s.currentList = (s.L.currents || []).map(function (c) {
        var cur = { x: c.from * t, right: (c.to + 1) * t, y: c.top * t, bottom: (c.bottom + 1) * t, dx: c.dx || 0, dy: c.dy || 0, period: c.period || 0, phase: c.phase || 0, sgn: 1, show: !!c.show };
        if (cur.show) { // تيار ظاهر: خطوط فقاعات تتحرك باتجاهه (وتنعكس مع انعكاسه)
          var mk = function (sg) { return s.add.particles(0, 0, s.theme.tiles.stream || s.theme.tiles.bubble || 'dust', { lifespan: 1600, speedX: cur.dx * 1.1 * sg, speedY: cur.dy * 1.1 * sg, alpha: { start: 0.85, end: 0 }, scale: { start: 1, end: 0.7 }, emitting: false }).setDepth(11); };
          cur.fx = { '1': mk(1), '-1': mk(-1) };
        }
        return cur;
      });
      s.bubbleCols = (s.L.bubbles || []).map(function (b) { return b.col * t + 16; });
      if (s.bubbleCols.length || s.currentList.length) {
        s.bubbleFx = s.add.particles(0, 0, s.theme.tiles.bubble || 'dust', { lifespan: 1400, speedY: { min: -90, max: -50 }, speedX: { min: -12, max: 12 }, alpha: { start: 0.9, end: 0 }, scale: { start: 1, end: 0.6 }, emitting: false }).setDepth(11);
      }
      s.floatList = (s.L.floaters || []).map(function (f) {
        var w = s.waterList[f.water || 0], len = f.len || 2;
        var m = s.movers.create(f.col * t + len * t / 2, w.surf - 4, s.theme.tiles.floater || 'plank');
        m.setDisplaySize(len * t, 16).setDepth(12);
        m.body.setSize(m.width, m.height); m.body.allowGravity = false; m.body.immovable = true;
        m.axis = 'float'; m.water = w; m.lastX = m.x; m.lastY = m.y; m.dx = 0; m.dy = 0;
        return m;
      });
      s.swimming = false; s.breath = 1; s.breathWarned = false; s.bubbleT = 0; s.waterWalking = false;
      s.breathBar = s.add.graphics().setDepth(14);
      s.controlHook = function (dt, dir, jumpPressed, active) { return water.control(s, dt, dir, jumpPressed, active); };
    },
    at: function (s, x, y) {
      for (var i = 0; i < s.waterList.length; i++) { var w = s.waterList[i]; if (x >= w.x && x < w.right && y > w.surf) return w; }
      return null;
    },
    surfaceAt: function (s, x) {
      for (var i = 0; i < s.waterList.length; i++) { var w = s.waterList[i]; if (x >= w.x && x < w.right) return w; }
      return null;
    },
    splash: function (s, x, y) { s.puff.explode(8, x, y); SA.Sound.play(s.theme.sounds && s.theme.sounds.splash || 'jump2'); },
    control: function (s, dt, dir, jumpPressed, active) {
      var p = s.player, b = p.body, In = SA.Input;
      if (s.leapT > 0) { s.leapT -= dt; if (b.velocity.y < 0) return false; } // بعد القفز من الماء: لا يمسكه الماء وهو صاعد
      var w = water.at(s, p.x, p.y + 6);
      if (!w || s.waterWalking) {
        if (s.swimming) { s.swimming = false; b.setAllowGravity(true); p.setAngle(0); }
        return false;
      }
      if (!s.swimming) {
        s.swimming = true; b.setAllowGravity(false);
        b.setVelocityY(Math.min(b.velocity.y * 0.35, 160));
        water.splash(s, p.x, w.surf);
        if (s.spinTween) { s.spinTween.stop(); s.spinTween = null; }
      }
      var fast = s.dolphin ? 1.7 : 1, cur = { dx: 0, dy: 0 };
      s.currentList.forEach(function (c) { if (p.x >= c.x && p.x < c.right && p.y >= c.y && p.y < c.bottom) { var k0 = s.heavy ? 0.4 : 1; cur.dx += c.dx * c.sgn * k0; cur.dy += c.dy * c.sgn * k0; } });
      // نفثة الصدفة (قدرة jet): ضغطة قفز تحت الماء تدفعك بقوة في اتجاه الحركة
      if (s.jetT > 0) {
        s.jetT -= dt;
        b.setVelocity(s.jetV[0] * (0.4 + s.jetT / 0.35 * 0.6), s.jetV[1] * (0.4 + s.jetT / 0.35 * 0.6));
        if (Math.random() < 0.7) s.bubbleFx && s.bubbleFx.emitParticleAt(p.x, p.y, 1);
        p.anims.play(s.ch + '_jump', true);
        return true;
      }
      if (s.effectOn === 'jet' && s.effectT > 0 && active && jumpPressed && b.y > w.surf + 34) {
        var jd = dir || 0, jy = SA.Input.isDown('down') ? 1 : (dir ? 0 : -1);
        if (!jd && jy === 0) jd = p.flipX ? -1 : 1;
        var n = Math.hypot(jd, jy) || 1;
        s.jetV = [jd / n * 520, jy / n * 520]; s.jetT = 0.35;
        SA.Sound.play(s.theme.sounds && s.theme.sounds.jet || 'jump2');
        if (s.bubbleFx) for (var q = 0; q < 6; q++) s.bubbleFx.emitParticleAt(p.x - jd * 10, p.y - jy * 10, 1);
        return true;
      }
      // أفقي بتسارع ناعم
      var vx = b.velocity.x, target = (active ? dir : 0) * 165 * fast + cur.dx;
      vx += Math.max(-900 * dt, Math.min(900 * dt, target - vx));
      // عمودي: الصعود بالقفز، والنزول البطيء بدونه
      var vy = b.velocity.y, up = active && In.isDown('jump'), down = active && In.isDown('down');
      if (up) vy -= 760 * dt; else if (down) vy += 620 * dt; else vy += (45 - vy) * Math.min(1, dt * 3); // بدون ضغط: نزول بطيء جدًا (طفو)
      vy += cur.dy * dt * 2;
      var maxUp = 200 * fast, maxDown = down ? 230 : 120;
      vy = Math.max(-maxUp, Math.min(maxDown, vy));
      var headUnder = b.y > w.surf + 4;
      // عند السطح: يطفو (لا يطير خارج الماء إلا بالقفز)
      if (!headUnder && vy < 0 && !jumpPressed) vy = Math.max(vy, (w.surf + 2 - b.y) * 6);
      b.setVelocity(vx, vy);
      // الخروج من الماء: ضغطة قفز قرب السطح، أو الاستمرار على القفز حتى تصل السطح (أسهل في اللمس)
      s.surfHold = up && b.y < w.surf + 8 ? (s.surfHold || 0) + dt : 0;
      if (active && ((jumpPressed && b.y < w.surf + 34) || s.surfHold > 0.15)) {
        s.surfHold = 0; s.leapT = 0.5;
        b.setAllowGravity(true); s.swimming = false;
        b.setVelocityY(-(s.dolphin ? 800 : 600));
        s.jumpsUsed = 1; s.jumpHeld = false; s.coyote = 0; // القفزة من الماء كاملة دائمًا (لا تقصر بترك الزر)
        water.splash(s, p.x, w.surf);
        SA.Sound.play('jump');
        p.setAngle(0);
        return true;
      }
      s.jumpsUsed = 0; s.coyote = 0;
      // النفَس
      if (headUnder && !s.dolphin) {
        var inBubbles = s.bubbleCols.some(function (bx) { return Math.abs(bx - p.x) < 22; });
        s.breath = inBubbles ? Math.min(1, s.breath + dt / 0.6) : Math.max(0, s.breath - dt / 20);
      } else s.breath = Math.min(1, s.breath + dt / 1.2);
      if (s.breath <= 0) { // بدون خسارة: الماء يرفعك للسطح لتأخذ نفَسًا
        b.setVelocityY(-260);
        if (!s.breathWarned) { s.breathWarned = true; SA.UI.toast(s.theme.breathText || 'اطلع خذ نفَس!'); }
      } else if (s.breath > 0.5) s.breathWarned = false;
      // الرسوم
      p.anims.play(s.ch + (Math.abs(vx) > 20 || up ? '_walk' : '_jump'), true);
      p.setAngle(Math.max(-14, Math.min(14, vx / 14)) * (p.flipX ? -1 : 1) * 0.6);
      s.bubbleT -= dt;
      if (headUnder && s.bubbleT <= 0 && s.bubbleFx) { s.bubbleT = 0.5; s.bubbleFx.emitParticleAt(p.x + (p.flipX ? -8 : 8), b.y + 4, 1); }
      return true;
    },
    update: function (s, dt) {
      var t = T(), p = s.player, b = p.body;
      s.waterList.forEach(function (w) {
        w.prev = w.surf;
        if (w.flow) { // بوابة ري (نظام الألغاز): المنسوب يرتفع بالإشارة وينخفض بدونها
          var lk = w.flow.link, onF = s.pzSig && (Array.isArray(lk) ? lk.every(function (l) { return s.pzSig[l]; }) : s.pzSig[lk]);
          var tgt = (onF ? w.flow.high : w.flow.low) * t;
          w.surf += Math.max(-t * 1.4 * dt, Math.min(t * 1.4 * dt, tgt - w.surf));
        }
        if (w.tide) {
          var k = 0.5 - 0.5 * Math.cos(Math.PI * 2 * (s.tideT / w.tide.period + (w.tide.phase || 0)));
          w.surf = (w.tide.low - (w.tide.low - w.tide.high) * k) * t;
        }
        var h = w.deepH - w.surf;
        w.body.setPosition(w.x, w.surf).setSize(w.right - w.x, h);
        w.deep.setPosition(w.x, w.surf + 96).setSize(w.right - w.x, Math.max(0, h - 96));
        w.back.setPosition(w.x, w.surf + 4).setSize(w.right - w.x, h);
        w.abyss.setPosition(w.x, w.surf + 256).setSize(w.right - w.x, Math.max(0, h - 256));
        if (w.top) { w.top.setPosition(w.x, w.surf + 6); w.top.tilePositionX += dt * 22; }
      });
      if (s.waterList.some(function (w) { return w.tide; })) s.tideT = (s.tideT || 0) + dt * (s.timeMul || 1);
      // تيارات متناوبة الاتجاه + خطوط ظاهرة
      s.currentList.forEach(function (c) {
        if (c.period) { c.tt = (c.tt || 0) + dt * (s.timeMul || 1); c.sgn = Math.sin(Math.PI * 2 * (c.tt / c.period + c.phase)) >= 0 ? 1 : -1; }
        if (c.fx && Math.abs((c.x + c.right) / 2 - p.x) < SA.WIDTH && Math.random() < 0.6) {
          var ex = c.dx * c.sgn > 0 ? c.x : c.dx * c.sgn < 0 ? c.right : c.x + Math.random() * (c.right - c.x);
          var ey = c.dy * c.sgn > 0 ? c.y : c.dy * c.sgn < 0 ? c.bottom : c.y + Math.random() * (c.bottom - c.y);
          if (c.dx) ey = c.y + Math.random() * (c.bottom - c.y); else ex = c.x + Math.random() * (c.right - c.x);
          c.fx[String(c.sgn)].emitParticleAt(ex, ey, 1);
        }
      });
      // الألواح الطافية تتبع السطح
      (s.floatList || []).forEach(function (m) {
        m.dx = 0;
        var ty = m.water.surf - 4;
        if (Math.abs(ty - m.y) > 0.05) { m.body.reset(m.x, ty); } // يتبع السطح مباشرة (حركة المد بطيئة وسلسة)
      });
      // فقاعات الأعمدة
      if (s.bubbleFx && Math.random() < 0.5) {
        s.bubbleCols.forEach(function (bx) { if (Math.abs(bx - p.x) < SA.WIDTH) { var w = water.surfaceAt(s, bx); if (w) s.bubbleFx.emitParticleAt(bx + (Math.random() - 0.5) * 14, s.worldH - 20, 1); } });
      }
      // المشي فوق الماء (أثر عنصر العالم)
      var ww = s.waterWalkOn ? water.surfaceAt(s, p.x) : null;
      if (ww && !s.swimming && b.enable && !s.dead && b.velocity.y >= 0 && b.bottom >= ww.surf - 4 && b.bottom <= ww.surf + 14) {
        p.y -= b.bottom - ww.surf; b.setVelocityY(0); b.setAllowGravity(false);
        s.waterWalking = true; s.extraGround = true;
        if (Math.abs(b.velocity.x) > 40 && Math.random() < 0.3) s.puff.explode(1, p.x, ww.surf);
      } else if (s.waterWalking) { s.waterWalking = false; if (!s.swimming) b.setAllowGravity(true); }
      // عداد النفَس فوق الرأس (يظهر فقط تحت الماء)
      s.breathBar.clear();
      if (s.swimming && s.breath < 0.995 && !s.dolphin) {
        var bx0 = p.x - 16, by0 = b.y - 12;
        s.breathBar.fillStyle(0x0b2a40, 0.7).fillRect(bx0 - 1, by0 - 1, 34, 6);
        s.breathBar.fillStyle(s.breath > 0.3 ? 0x8fe3ff : 0xffb070, 1).fillRect(bx0, by0, 32 * s.breath, 4);
      }
    }
  };

  /* ---------- قناديل البحر: تطفو صعودًا ونزولًا، لمسها يضر ولا تُهزم ---------- */
  var jellies = {
    build: function (s, list) {
      var t = T(), key = s.theme.tiles.jelly || 'dust';
      s.jellyList = list.map(function (j) {
        var img = s.add.image(j.col * t + 16, j.top * t, key).setDepth(10);
        return { img: img, x: j.col * t + 16, top: j.top * t + 16, bottom: j.bottom * t + 16, period: j.period || 4, t: (j.phase || 0) * (j.period || 4) };
      });
    },
    update: function (s, dt) {
      s.jellyList.forEach(function (j) {
        j.t += dt * (s.timeMul || 1);
        var k = 0.5 - 0.5 * Math.cos(Math.PI * 2 * j.t / j.period);
        var y = j.top + (j.bottom - j.top) * k;
        j.img.setPosition(j.x + Math.sin(j.t * 1.3) * 6, y).setScale(1, 0.9 + 0.1 * Math.sin(j.t * 6));
        var box = { x: j.img.x - 10, right: j.img.x + 10, y: y - 10, bottom: y + 12 };
        if (alive(s) && overlaps(box, playerBox(s))) s.hurt();
      });
    }
  };

  /* ---------- شجيرات أمامية تخفي ممرات سرية (تشفّ عند دخول اللاعب) ---------- */
  var foliage = {
    build: function (s, list) {
      var t = T(), key = s.theme.tiles.foliage || 'dust';
      s.foliageList = list.map(function (f) {
        var img = s.add.tileSprite(f.from * t, f.top * t, (f.to - f.from + 1) * t, (f.bottom - f.top + 1) * t, key).setOrigin(0).setDepth(13);
        return { img: img, x: f.from * t, right: (f.to + 1) * t, y: f.top * t, bottom: (f.bottom + 1) * t };
      });
    },
    update: function (s, dt) {
      var p = s.player;
      s.foliageList.forEach(function (f) {
        var inside = p.x > f.x - 8 && p.x < f.right + 8 && p.y > f.y - 16 && p.y < f.bottom + 16;
        var a = f.img.alpha + ((inside ? 0.28 : 1) - f.img.alpha) * Math.min(1, dt * 8);
        f.img.setAlpha(a);
      });
    }
  };

  /* ---------- منصات مخفية تظهر بقدرة «الكشف» (عرائش، ممرات مختصرة) ---------- */
  var secrets = {
    build: function (s, list) {
      var t = T(), key = s.theme.tiles.secret || s.theme.tiles.beam;
      s.secretGroup = s.physics.add.staticGroup();
      s.secretList = list.map(function (c) {
        var imgs = [];
        for (var i = 0; i < c.len; i++) imgs.push(s.add.image((c.col + i) * t, c.row * t, key).setOrigin(0).setDepth(2).setAlpha(0.16));
        var z = s.add.zone(c.col * t, c.row * t, c.len * t, 14).setOrigin(0);
        s.secretGroup.add(z); z.body.enable = false;
        return { imgs: imgs, zone: z, on: false };
      });
      s.physics.add.collider(s.player, s.secretGroup, null, function (pl) { return pl.body.velocity.y >= 0; });
    },
    update: function (s, dt) {
      var on = s.effectOn === 'reveal' && s.effectT > 0, ending = on && s.effectT < 1.5;
      s.secretList.forEach(function (c) {
        if (on !== c.on) { c.on = on; c.zone.body.enable = on; if (on) s.sparks.explode(6, c.zone.x + c.zone.width / 2, c.zone.y); }
        var a = on ? (ending ? (Math.floor(s.time.now / 120) % 2 ? 0.45 : 1) : 1) : 0.16 + 0.06 * Math.sin(s.time.now / 300);
        c.imgs.forEach(function (im) { im.setAlpha(a); });
      });
    }
  };

  /* ---------- رواشن/دِرف خشبية تنفتح وتنغلق بتوقيت (جدة البلد) ---------- */
  var shutters = {
    build: function (s, list) {
      var t = T(), key = s.theme.tiles.shutter || s.theme.tiles.beam;
      s.shutterGroup = s.physics.add.staticGroup();
      s.shutterList = list.map(function (c) {
        var imgs = [];
        for (var i = 0; i < c.len; i++) imgs.push(s.add.image((c.col + i) * t, c.row * t, key).setOrigin(0).setDepth(2));
        var z = s.add.zone(c.col * t, c.row * t, c.len * t, 14).setOrigin(0);
        s.shutterGroup.add(z);
        return { imgs: imgs, zone: z, x: c.col * t, top: c.row * t, period: c.period || 4, open: c.open || 0.6, phase: c.phase || 0, t: 0, isOpen: true };
      });
      s.physics.add.collider(s.player, s.shutterGroup, null, function (pl) { return pl.body.velocity.y >= 0; });
    },
    phase: function (c) { return ((c.t / c.period + c.phase) % 1 + 1) % 1; },
    update: function (s, dt) {
      s.shutterList.forEach(function (c) {
        c.t += dt * (s.timeMul || 1);
        var ph = shutters.phase(c), open = ph < c.open, warn = open && ph > c.open - 0.6 / c.period;
        if (open !== c.isOpen) { c.isOpen = open; c.zone.body.enable = open; SA.Sound.play(s.theme.sounds && s.theme.sounds.shutter || 'stomp'); }
        c.imgs.forEach(function (im, i) {
          im.setScale(1, open ? 1 : 0.18);
          im.y = c.top + (open ? 0 : -12);
          im.x = c.x + i * T() + (warn ? (Math.floor(s.time.now / 60) % 2 ? 1 : -1) : 0);
          im.setAlpha(open ? 1 : 0.7);
        });
      });
    }
  };

  /* ---------- غروب تدريجي قرب نهاية المرحلة (مشهد فقط) ---------- */
  var sunset = {
    build: function (s, list) {
      var z = list[0], t = T();
      s.sunsetZ = { from: z.from * t, to: (z.to || s.L.finish.col) * t };
      s.sunsetImg = s.add.image(0, 0, s.theme.sunsetKey || 'sky').setOrigin(0).setScrollFactor(0).setDisplaySize(SA.WIDTH, SA.HEIGHT + SA.TOUCH_VIEW_EXTRA).setDepth(-8.5).setAlpha(0);
    },
    update: function (s, dt) {
      var k = (s.player.x - s.sunsetZ.from) / Math.max(1, s.sunsetZ.to - s.sunsetZ.from);
      s.sunsetImg.setAlpha(Math.max(0, Math.min(1, k)) * 0.95);
    }
  };

  var all2 = { water: water, jellies: jellies, foliage: foliage, secrets: secrets, shutters: shutters, sunset: sunset };
  Object.keys(all2).forEach(function (k) { all[k] = all2[k]; });
  // ترتيب البناء؛ وحدات من ملفات أخرى تُضاف بـ SA.Features.add قبل «relics»
  var ORDER = ['beams', 'quicksand', 'conveyors', 'springs', 'crumbles', 'secrets', 'shutters', 'creatures', 'winds', 'jumpers', 'tides', 'water', 'jellies', 'foliage', 'sunset', 'relics'];
  var EXTRA_RESET = [];

  return {
    // يبني الوحدات التي تذكرها المرحلة فقط
    build: function (s) {
      // المشهد نفسه يُعاد استخدامه بين المراحل: نمسح أي حالة من مرحلة سابقة
      ['crumbleGroup', 'crumbles', 'creatureGroup', 'creatureList', 'relicGroup', 'relicTotal', 'relicsGot',
       'shieldImg', 'absorbHit', 'effectOn', 'rescueFall', 'rescueReady', 'safePos', 'tideList', 'springList', 'jumperList', 'beltList', 'beamGroup', 'sands', 'sinkImg', 'windZones', 'streaks', 'windActive',
       'waterList', 'currentList', 'bubbleCols', 'bubbleFx', 'floatList', 'breathBar', 'controlHook', 'wallHook', 'airHook', 'jellyList', 'foliageList', 'secretList', 'secretGroup',
       'shutterList', 'shutterGroup', 'leapT', 'surfHold', 'jetT', 'jetV', 'kiteMeter', 'kiteImg', 'prevVy', 'wasDown', 'shrinkWarned', 'sunsetZ', 'sunsetImg', 'auraImgs', 'slowOverlay', 'calm', 'dolphin', 'waterWalkOn', 'revealOn', 'extraGround', 'swimming', 'waterWalking', 'dashUsed', 'tideT'].forEach(function (k) { s[k] = null; });
      s.timeMul = 1; s.breath = 1;
      if (s.player && s.player.body) { s.player.body.setAllowGravity(true); s.player.setAngle(0); s.player.setScale(1); s.player.body.setGravityY(0); }
      s.shield = false; s.effectT = 0; s.sinkT = 0; s.pushCd = 0;
      s.moveMul = 1; s.windX = 0; s.jumpMul = 1;
      s.features = [];
      EXTRA_RESET.forEach(function (fn) { fn(s); });
      ORDER.forEach(function (k) {
        var list = s.L[k];
        if (list && (list.length || (typeof list === 'object' && !Array.isArray(list)))) { all[k].build(s, list); s.features.push(all[k]); }
      });
    },
    update: function (s, dt) {
      s.moveMul = 1; s.windX = 0; s.jumpMul = 1; s.extraJumps = 0;   // تُحسب من جديد كل إطار
      // آثار القدرات على العالم تُحسب أول الإطار حتى تراها كل الوحدات (الريح، الكائنات، الماء...)
      var fx = s.effectT > 0 ? s.effectOn : null;
      s.calm = fx === 'calm'; s.timeMul = fx === 'slowtime' ? 0.5 : 1; s.dolphin = fx === 'dolphin'; s.waterWalkOn = fx === 'waterwalk'; s.revealOn = fx === 'reveal';
      s.heavy = fx === 'heavy';
      s.extraGround = false;
      for (var i = 0; i < s.features.length; i++) s.features[i].update(s, dt);
    },
    relics: relics,
    water: water,
    // تسجيل وحدة من ملف مستقل (مثل نظام الألغاز): تُبنى قبل وحدة العناصر، وreset يمسح حالتها عند تغيير المرحلة
    add: function (name, mod, reset) {
      all[name] = mod;
      if (ORDER.indexOf(name) < 0) ORDER.splice(ORDER.indexOf('relics'), 0, name);
      if (reset) EXTRA_RESET.push(reset);
    },
    helpers: { overlaps: overlaps, playerBox: playerBox, alive: alive }
  };
})();
