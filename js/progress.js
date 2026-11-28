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

  // المرحلة القابلة للعب التالية في الرحلة (من js/worlds.js). null إذا كانت التالية «قادمة».
  function nextLevel(id) {
    if (SA.Worlds) {
      var st = SA.Worlds.ofLevel(id), nx = st && SA.Worlds.next(st.id);
      return nx && nx.levelId ? nx.levelId : null;
    }
    var i = SA.LEVEL_ORDER.indexOf(id);
    return i >= 0 && i + 1 < SA.LEVEL_ORDER.length ? SA.LEVEL_ORDER[i + 1] : null;
  }

  // ملخص ما فتحه اللاعب وأكمله (يُحفظ ويُزامَن مع هوية اللاعب)
  function journal(p) {
    if (!SA.Worlds) return;
    var stages = [], worlds = [];
    SA.Worlds.all().forEach(function (s) {
      var L = s.levelId && p.levels[s.levelId];
      if (L && L.wins > 0) stages.push(s.id);
    });
    SA.Regions.order.forEach(function (w) { if (SA.Worlds.worldState(w).unlocked) worlds.push(w); });
    p.completedStages = stages;
    p.unlockedWorlds = worlds;
  }

  return {
    get: read,
    // دمج تقدم محفوظ على السحابة مع تقدم الجهاز (لا يضيع أي إنجاز: الأعلى من كل قيمة)
    merge: function (remote) {
      if (!remote || typeof remote !== 'object') return read();
      var p = read();
      var rl = remote.levels || {};
      Object.keys(rl).forEach(function (id) {
        var a = p.levels[id] || { best: 0, bestCoins: 0, bestTime: 0, stars: 0, wins: 0, plays: 0 }, b = rl[id] || {};
        a.best = Math.max(a.best || 0, +b.best || 0);
        a.bestCoins = Math.max(a.bestCoins || 0, +b.bestCoins || 0);
        a.stars = Math.max(a.stars || 0, +b.stars || 0);
        a.wins = Math.max(a.wins || 0, +b.wins || 0);
        a.plays = Math.max(a.plays || 0, +b.plays || 0);
        if (b.badge) a.badge = true;
        var t1 = a.bestTime || 0, t2 = +b.bestTime || 0;
        a.bestTime = t1 && t2 ? Math.min(t1, t2) : (t1 || t2);
        p.levels[id] = a;
      });
      p.totalCoins = Math.max(p.totalCoins || 0, +remote.totalCoins || 0);
      p.wins = Math.max(p.wins || 0, +remote.wins || 0);
      if (remote.map && Array.isArray(remote.map.seen)) remote.map.seen.forEach(function (x) { if (p.map.seen.indexOf(x) < 0) p.map.seen.push(x); });
      if (!p.map.at && remote.map && remote.map.at) p.map.at = remote.map.at;
      p.updatedAt = Math.max(p.updatedAt || 0, +remote.updatedAt || 0);
      write(p);   // أولًا: حتى يقرأ منطق العوالم القيم المدموجة
      journal(p);
      write(p);
      return p;
    },
    // يمسح تقدّم هذا الجهاز (عند تسجيل الخروج، بعد التأكد من حفظه في الحساب)
    resetAll: function () { SA.Store.remove(KEY); SA.Store.remove(RUN_KEY); var p = read(); journal(p); write(p); return p; },
    refreshJournal: function () { var p = read(); journal(p); write(p); return p; },
    nextLevel: nextLevel,

    level: function (id) { return read().levels[id] || null; },

    isUnlocked: function (id) {
      if (SA.Worlds) {
        var st = SA.Worlds.ofLevel(id);
        if (!st) return false;
        var s = SA.Worlds.stageState(st).status;
        return s === 'open' || s === 'done';
      }
      return read().unlocked.indexOf(id) >= 0;
    },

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
        if (d.badge) L.badge = true; // وسام العالم (مثل «مستكشف طويق»)
        var nx = nextLevel(id);
        if (nx && p.unlocked.indexOf(nx) < 0) p.unlocked.push(nx);
      }
      L.best = Math.max(L.best, score);
      L.bestCoins = Math.max(L.bestCoins, d.coins || 0);
      p.levels[id] = L;
      p.updatedAt = Date.now();
      write(p);
      journal(p);
      write(p);
      if (SA.Profile) SA.Profile.changed();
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
