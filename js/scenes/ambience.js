/*
  وحدات الأجواء (مستقلة وقابلة لإعادة الاستخدام):
    night:    عتمة مسائية تُضاء حول اللاعب والفوانيس المشتعلة ومصادر ضوء ثابتة   { alpha, color, lights: [{ col, row, r }] }
    rays:     أشعة شمس تتسلل في الماء                                              [{ from, to }]
    swimmers: كائنات بحرية مسالمة تسبح ذهابًا وإيابًا (سلاحف) — لا تُهزم ولا تضر   [{ type, from, to, row }]
*/
window.SA = window.SA || {};

(function () {
  'use strict';
  var T = function () { return SA.TILE; };

  var night = {
    build: function (s, N) {
      var W = SA.WIDTH, H = SA.HEIGHT + SA.TOUCH_VIEW_EXTRA;
      s.nightCfg = { alpha: N.alpha || 0.55, color: N.color || 0x140c24, lights: (N.lights || []).map(function (l) { return { x: l.col * T() + 16, y: l.row * T() + 16, r: l.r || 2 }; }) };
      // نصف الدقة ثم تكبير ×2: نفس الشكل (الضوء ناعم أصلًا) بربع العمل على الأجهزة الضعيفة
      s.nightRT = s.add.renderTexture(0, 0, Math.ceil(W / 2), Math.ceil(H / 2)).setOrigin(0).setScrollFactor(0).setDepth(16).setScale(2);
      s.nightLight = s.make.image({ key: 'pz_light', add: false });
      if (!s.textures.exists('pz_light') && SA.ThemeKit) SA.ThemeKit.lowRes(s, 'pz_light', 64, 64, 2, function (c) { for (var y = 0; y < 64; y++) for (var x = 0; x < 64; x++) { var d = Math.hypot(x - 31.5, y - 31.5) / 32; if (d < 1) SA.ThemeKit.px(c, 'rgba(255,255,255,' + (1 - d * d).toFixed(3) + ')', x, y); } });
      s.nightLight.setTexture('pz_light');
    },
    update: function (s, dt) {
      var cam = s.cameras.main, rt = s.nightRT, L = s.nightLight, C = s.nightCfg;
      rt.clear(); rt.fill(C.color, C.alpha);
      function hole(x, y, rTiles) {
        var sx = x - cam.scrollX, sy = y - cam.scrollY, d = rTiles * T() * 2;
        if (sx < -d || sx > SA.WIDTH + d || sy < -d || sy > SA.HEIGHT + SA.TOUCH_VIEW_EXTRA + d) return;
        L.setDisplaySize(d, d); rt.erase(L, sx / 2, sy / 2);
      }
      var glow = s.effectOn === 'glow' && s.effectT > 0;
      hole(s.player.x, s.player.y, glow ? 4.2 : 2.2);
      (s.pzLamps || []).forEach(function (l) { if (l.lit) hole(l.x, l.y, 2.6); });
      C.lights.forEach(function (l) { hole(l.x, l.y, l.r); });
    }
  };

  var rays = {
    build: function (s, list) {
      var t = T();
      s.rayList = list.map(function (r) {
        var w = (r.to - r.from + 1) * t;
        var img = s.add.tileSprite(r.from * t, 0, w, s.worldH, s.theme.tiles.rays || 'pz_light').setOrigin(0).setDepth(11).setAlpha(0.2);
        img.setBlendMode(Phaser.BlendModes.ADD);
        return { img: img };
      });
    },
    update: function (s, dt) {
      s.rayList.forEach(function (r) { r.img.tilePositionX += dt * 6; r.img.setAlpha(0.16 + 0.05 * Math.sin(s.time.now / 900)); });
    }
  };

  var swimmers = {
    build: function (s, list) {
      var t = T(), art = s.theme.swimmers || {};
      s.swimList = list.map(function (w, i) {
        var a = art[w.type] || {};
        var img = s.add.image(w.from * t, w.row * t, (a.frames || ['dust'])[0]).setDepth(10);
        return { img: img, a: a, x0: w.from * t, x1: w.to * t, y: w.row * t, dir: 1, x: w.from * t + (i * 97 % Math.max(1, (w.to - w.from) * t)), t: i, speed: w.speed || a.speed || 40 };
      });
    },
    update: function (s, dt) {
      s.swimList.forEach(function (w) {
        w.t += dt; w.x += w.dir * w.speed * dt * (s.timeMul || 1);
        if (w.x > w.x1) w.dir = -1; else if (w.x < w.x0) w.dir = 1;
        var f = w.a.frames || [];
        if (f.length > 1) w.img.setTexture(f[Math.floor(w.t * 3) % f.length]);
        w.img.setPosition(w.x, w.y + Math.sin(w.t * 1.4) * 8).setFlipX(w.dir < 0);
      });
    }
  };

  SA.Features.add('night', night, function (s) { s.nightRT = null; s.nightLight = null; s.nightCfg = null; });
  SA.Features.add('rays', rays, function (s) { s.rayList = null; });
  SA.Features.add('swimmers', swimmers, function (s) { s.swimList = null; });
})();
