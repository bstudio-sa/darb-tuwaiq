/* نقطة التشغيل: ينشئ اللعبة ويدير حالات الشاشات (قائمة / لعب / إيقاف / نتيجة)
   + حفظ المحاولة الجارية واسترجاعها، وأحداث تطبيق الجوال (Capacitor) */
window.SA = window.SA || {};

SA.App = {
  mode: 'menu', // menu | playing | paused | result
  game: null,
  character: 'boy', // boy | girl
  levelId: null,    // المرحلة الحالية (من SA.LEVEL_ORDER)
  lastSave: 0,
  started: false,

  setCharacter: function (ch, keepScene) {
    if (ch !== 'boy' && ch !== 'girl') return;
    this.character = ch;
    SA.Store.set('sa_character', ch);
    // تحديث الشخصية الظاهرة خلف شاشة البداية
    if (!keepScene && this.mode === 'menu' && this.game && this.game.scene.isActive('Game')) this.freshLevel();
  },

  init: function () {
    if (this.started) return;
    this.started = true;
    var self = this;
    if (!window.Phaser) {
      document.getElementById('loadError').hidden = false;
      document.getElementById('menu').hidden = true;
      return;
    }
    // ترتيب المراحل القابلة للعب يُستخرج من بيانات العوالم (js/worlds-data.js)
    if (SA.Worlds) SA.LEVEL_ORDER = SA.Worlds.levelOrder();
    this.levelId = SA.LEVEL_ORDER[0];
    var saved = SA.Store.get('sa_character');
    if (saved === 'boy' || saved === 'girl') this.character = saved;
    SA.Sound.load();
    SA.UI.init(this);
    SA.Controls.init();
    SA.Input.init({
      onPause: function () { self.togglePause(); },
      onKeyboardUsed: function () { if (SA.UI.keyboardUsed) SA.UI.keyboardUsed(); },
      isPlaying: function () { return self.mode === 'playing'; },
      onConfirm: function () {
        if (SA.Account.isOpen()) { SA.Account.back(); return true; }
        if (SA.Account.welcomeOpen()) { SA.Account.guest(); return true; }
        if (SA.World.isOpen()) return SA.World.confirm();
        if (SA.Map.isOpen()) return SA.Map.confirm();
        if (SA.Controls.isEditing()) { SA.Controls.finishEdit(); return true; }
        if (SA.Controls.isOpen()) { SA.Controls.back(); return true; }
        if (SA.UI.isBoardOpen()) { SA.UI.closeBoard(); return true; }
        if (self.mode === 'menu') { SA.UI.tryStart(self); return true; }
        if (self.mode === 'result') { self.restartLevel(); return true; }
        if (self.mode === 'paused') { self.resume(); return true; }
        return false;
      }
    });

    this.game = new Phaser.Game({
      type: Phaser.AUTO,
      parent: 'game',
      width: SA.WIDTH,
      height: SA.HEIGHT,
      backgroundColor: '#8fd0ee',
      pixelArt: true,
      roundPixels: true,
      input: { keyboard: false },
      physics: { default: 'arcade', arcade: { gravity: { y: SA.CONFIG.gravity }, debug: false } },
      scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
      scene: [SA.BootScene, SA.GameScene]
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { self.saveRun(); if (self.mode === 'playing') self.pause(); }
    });
    window.addEventListener('blur', function () {
      if (self.mode === 'playing') self.pause();
    });
    window.addEventListener('pagehide', function () { self.saveRun(); });

    SA.Leaderboard.init();
    SA.Progress.refreshJournal();
    SA.Auth.init();
    SA.Profile.init();
    SA.Account.initAuth(this);
    this.initNative();
  },

  /* ---------- تطبيق الجوال (Capacitor) ---------- */
  initNative: function () {
    var self = this, C = window.Capacitor;
    if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
    var App = null;
    try { App = (C.Plugins && C.Plugins.App) || (C.registerPlugin && C.registerPlugin('App')); } catch (e) { App = null; }
    if (!App || !App.addListener) return;
    // الخروج للخلفية: إيقاف مؤقت + حفظ. الرجوع: إرسال النتائج المعلقة
    App.addListener('appStateChange', function (st) {
      if (!st.isActive) { self.saveRun(); if (self.mode === 'playing') self.pause(); }
      else { SA.Leaderboard.flush(); SA.Profile.sync(); }
    });
    App.addListener('pause', function () { self.saveRun(); if (self.mode === 'playing') self.pause(); });
    App.addListener('resume', function () { SA.Leaderboard.flush(); });
    // زر الرجوع في Android: يرجع خطوة داخل اللعبة بدل إغلاقها فجأة
    App.addListener('backButton', function () {
      if (SA.Account.isOpen()) SA.Account.back();
      else if (SA.World.isOpen()) SA.World.back();
      else if (SA.Map.isOpen()) SA.Map.back();
      else if (SA.Controls.isEditing()) SA.Controls.finishEdit();
      else if (SA.Controls.isOpen()) SA.Controls.back();
      else if (SA.UI.isBoardOpen()) SA.UI.closeBoard();
      else if (self.mode === 'playing') self.pause();
      else if (self.mode === 'paused') self.resume();
      else if (self.mode === 'result') self.toMenu();
      else if (App.minimizeApp) App.minimizeApp();
    });
  },

  // عند ظهور/اختفاء أزرار اللمس يتعدل موضع الكاميرا
  onTouchModeChange: function (on) {
    var g = this.game && this.game.scene.getScene('Game');
    if (g && g.sys.isActive() && g.setTouchView) g.setTouchView(on);
  },

  onReady: function () {
    document.documentElement.classList.add('ready');
  },

  // المشهد الجاري، حتى لو كان متوقفًا مؤقتًا (الحفظ عند الإيقاف يحتاجه)
  scene: function () {
    var g = this.game && this.game.scene.getScene('Game');
    return g && g.sys && (g.sys.isActive() || g.sys.isPaused()) ? g : null;
  },

  // يعيد تشغيل المرحلة (data.resume = متابعة محاولة محفوظة)
  freshLevel: function (data) {
    var sm = this.game.scene;
    sm.stop('Game');
    sm.start('Game', data || { levelId: this.levelId });
  },

  /* ---------- حفظ المحاولة الجارية ---------- */
  saveRun: function () {
    if (this.mode !== 'playing' && this.mode !== 'paused') return false;
    var g = this.scene();
    if (!g || !g.snapshot || g.won || g.lives <= 0) return false;
    SA.Progress.saveRun(g.snapshot());
    this.lastSave = Date.now();
    return true;
  },

  hasRun: function () { return !!SA.Progress.loadRun(); },

  start: function (levelId) {
    if (levelId && SA.Levels[levelId]) this.levelId = levelId;
    SA.Progress.clearRun(); // محاولة جديدة تحل محل المحفوظة
    SA.Sound.unlock();
    SA.Input.clear();
    this.mode = 'playing';
    this.freshLevel({ levelId: this.levelId });
    SA.UI.show(null);
  },

  continueRun: function () {
    var r = SA.Progress.loadRun();
    if (!r) { this.start(); return; }
    this.levelId = r.levelId;
    this.setCharacter(r.character, true);
    SA.Sound.unlock();
    SA.Input.clear();
    this.mode = 'playing';
    this.freshLevel({ levelId: r.levelId, resume: r });
    SA.UI.show(null);
  },

  restartLevel: function () {
    this.start();
  },

  nextLevel: function () {
    var nx = SA.Progress.nextLevel(this.levelId);
    if (nx) this.start(nx);
  },

  pause: function () {
    SA.Music.want(null);
    if (this.mode !== 'playing') return;
    this.saveRun();
    this.mode = 'paused';
    this.game.scene.pause('Game');
    SA.Input.clear();
    this.saveRun();
    SA.UI.show('pause');
  },

  resume: function () {
    if (this.mode !== 'paused') return;
    SA.Input.clear();
    this.mode = 'playing';
    this.game.scene.resume('Game');
    SA.UI.show(null);
  },

  togglePause: function () {
    if (SA.Account.isOpen()) { SA.Account.back(); return; }
    if (SA.World.isOpen()) { SA.World.back(); return; }          // Esc داخل العالم = رجوع للخريطة
    if (SA.Map.isOpen()) { SA.Map.back(); return; }              // Esc داخل الخريطة = رجوع
    if (SA.Controls.isOpen() || SA.Controls.isEditing()) return; // داخل إعدادات التحكم
    if (this.mode === 'playing') this.pause();
    else if (this.mode === 'paused') this.resume();
  },

  // قائمة مراحل العالم الحالي (من شاشة النتيجة)
  toWorld: function () {
    var st = SA.Worlds.ofLevel(this.levelId);
    this.mode = 'menu';
    SA.Input.clear();
    this.freshLevel({ levelId: this.levelId });
    if (st) SA.World.open(st.worldId, this); else SA.Map.open(this);
  },

  // خريطة المملكة
  toMap: function () {
    this.mode = 'menu';
    SA.Input.clear();
    this.freshLevel({ levelId: this.levelId });
    SA.Map.open(this);
  },

  toMenu: function () {
    SA.Music.want(null);
    this.saveRun(); // الرجوع للقائمة من الإيقاف لا يضيّع المحاولة
    this.mode = 'menu';
    SA.Input.clear();
    this.freshLevel({ levelId: this.levelId });
    SA.UI.show('menu');
    if (SA.Updater) SA.Updater.applyIfPending(); // تحديث وصل أثناء اللعب: يُطبَّق الآن (المحاولة محفوظة)
  },

  onWin: function (data) {
    if (this.mode !== 'playing') return;
    SA.Music.want(null);
    this.mode = 'result';
    data.character = this.character;
    data.levelId = this.levelId;
    data.win = true;
    SA.Progress.clearRun();
    SA.Progress.record(this.levelId, data);
    SA.UI.showResult(true, data);
  },

  onGameOver: function (data) {
    if (this.mode !== 'playing') return;
    SA.Music.want(null);
    this.mode = 'result';
    data.character = this.character;
    data.levelId = this.levelId;
    data.win = false;
    SA.Progress.clearRun();
    SA.Progress.record(this.levelId, data);
    SA.UI.showResult(false, data);
  }
};

// يبدأ بعد تجهيز التخزين الدائم (في التطبيق: دمج Preferences)، مع حد أقصى للانتظار
window.addEventListener('load', function () {
  var go = function () { SA.App.init(); };
  var t = setTimeout(go, 1500);
  SA.Store.ready.then(function () { clearTimeout(t); go(); }, function () { clearTimeout(t); go(); });
});
