/*
  التقدم المحفوظ على الجهاز
  ------------------------------------------------------------
  sa_progress_v1: لكل مرحلة أفضل نتيجة وأفضل وقت وعدد مرات الفوز، ومجموع العملات،
                  والمراحل المفتوحة.
  sa_run_v1:      المحاولة الجارية (لمتابعتها بعد إغلاق التطبيق):
                  المرحلة، الشخصية، القلوب، العملات، الوقت، نقطة الحفظ، القدرة،
                  والأشياء المأخوذة (عملات/تمر/تمر ذهبي) والعقارب المهزومة.
*/
window.SA = window.SA || {};

SA.Progress = (function () {
  'use strict';

  var KEY = 'sa_progress_v1';
  var RUN_KEY = 'sa_run_v1';
  var RUN_VERSION = 1;

  function blank() { return { levels: {}, totalCoins: 0, wins: 0, unlocked: [SA.LEVEL_ORDER[0]] }; }

  function read() {
    var p = SA.Store.getJSON(KEY, null);
    if (!p || typeof p !== 'object') p = blank();
    if (!p.levels) p.levels = {};
    if (!Array.isArray(p.unlocked) || !p.unlocked.length) p.unlocked = [SA.LEVEL_ORDER[0]];
    if (typeof p.totalCoins !== 'number') p.totalCoins = 0;
    if (typeof p.wins !== 'number') p.wins = 0;
    if (!p.map || typeof p.map !== 'object') p.map = { at: null, seen: [] };
    if (!Array.isArray(p.map.seen)) p.map.seen = [];
    return p;
  }

  function write(p) { SA.Store.setJSON(KEY, p); }

  function nextLevel(id) {
    var i = SA.LEVEL_ORDER.indexOf(id);
    return i >= 0 && i + 1 < SA.LEVEL_ORDER.length ? SA.LEVEL_ORDER[i + 1] : null;
  }

  return {
    get: read,
    nextLevel: nextLevel,

    level: function (id) { return read().levels[id] || null; },

    isUnlocked: function (id) { return read().unlocked.indexOf(id) >= 0; },

    // تُستدعى عند الفوز أو انتهاء المحاولات
    record: function (id, d) {
      var p = read();
      var L = p.levels[id] || { best: 0, bestCoins: 0, bestTime: 0, stars: 0, wins: 0, plays: 0 };
      var score = SA.Leaderboard.score(d);
      L.plays++;
      p.totalCoins += d.coins || 0;
      if (d.win) {
        L.wins++;
        p.wins++;
        if (!L.bestTime || d.time < L.bestTime) L.bestTime = Math.round(d.time * 10) / 10;
        var ratio = d.total ? d.coins / d.total : 0;
        L.stars = Math.max(L.stars, ratio >= 1 ? 3 : ratio >= 0.6 ? 2 : 1);
        var nx = nextLevel(id);
        if (nx && p.unlocked.indexOf(nx) < 0) p.unlocked.push(nx);
      }
      L.best = Math.max(L.best, score);
      L.bestCoins = Math.max(L.bestCoins, d.coins || 0);
      p.levels[id] = L;
      write(p);
      return L;
    },

    /* ---------- المحاولة الجارية ---------- */
    saveRun: function (snap) {
      snap.v = RUN_VERSION;
      snap.savedAt = Date.now();
      SA.Store.setJSON(RUN_KEY, snap);
    },

    loadRun: function () {
      var r = SA.Store.getJSON(RUN_KEY, null);
      if (!r || r.v !== RUN_VERSION || !SA.Levels[r.levelId] || !(r.lives > 0)) return null;
      return r;
    },

    clearRun: function () { SA.Store.remove(RUN_KEY); },

    /* ---------- خريطة المملكة ---------- */
    // مكان مطلق ونورة على الخريطة (آخر منطقة لُعبت أو اختيرت)
    mapAt: function () { return read().map.at; },
    setMapAt: function (regionId) { var p = read(); p.map.at = regionId; write(p); },
    // المناطق التي ظهرت مفتوحة للاعب من قبل (لعرض حركة «فُتحت منطقة جديدة» مرة واحدة)
    seen: function () { return read().map.seen.slice(); },
    markSeen: function (ids) {
      var p = read();
      ids.forEach(function (id) { if (p.map.seen.indexOf(id) < 0) p.map.seen.push(id); });
      write(p);
    }
  };
})();
