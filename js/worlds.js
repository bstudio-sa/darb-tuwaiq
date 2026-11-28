/*
  منطق العوالم والمراحل (بدون أي واجهة)
  يقرأ البيانات من SA.Regions (الخريطة) و SA.WorldsData (المراحل)، والتقدم من SA.Progress.
*/
window.SA = window.SA || {};

SA.Worlds = (function () {
  'use strict';

  var flat = null, byId = null, byLevel = null;

  function index() {
    if (flat) return;
    flat = []; byId = {}; byLevel = {};
    SA.Regions.order.forEach(function (wid) {
      var w = SA.WorldsData[wid];
      if (!w) return;
      w.stages.forEach(function (s, i) {
        var st = { id: s.id, worldId: wid, n: i + 1, data: s, levelId: s.levelId && SA.Levels[s.levelId] ? s.levelId : null };
        st.flat = flat.length;
        flat.push(st);
        byId[s.id] = st;
        if (st.levelId) byLevel[st.levelId] = st;
      });
    });
  }

  function stage(id) { index(); return byId[id] || null; }
  function ofLevel(levelId) { index(); return byLevel[levelId] || null; }

  function completed(st) {
    if (!st || !st.levelId) return false;
    var L = SA.Progress.level(st.levelId);
    return !!(L && L.wins > 0);
  }

  // تُفتح المرحلة إذا كانت أول مرحلة في الرحلة، أو أُكملت التي قبلها
  function reachable(st) {
    return st.flat === 0 || completed(flat[st.flat - 1]);
  }

  /* حالة المرحلة: done مكتملة | open مفتوحة | soon قادمة (لم تُبنى بعد) | locked مقفلة */
  function stageState(id) {
    var st = typeof id === 'string' ? stage(id) : id;
    var out = { id: st.id, status: 'locked', playable: !!st.levelId, best: null, stars: 0, bestTime: 0, reason: '' };
    var L = st.levelId ? SA.Progress.level(st.levelId) : null;
    if (L && L.plays) { out.best = L.best; out.stars = L.stars || 0; out.bestTime = L.bestTime || 0; out.badge = !!L.badge; }
    if (completed(st)) { out.status = 'done'; return out; }
    var prevOk = reachable(st);
    if (!st.levelId) {
      out.status = 'soon';
      out.reason = 'قادمة قريبًا';
    } else if (prevOk) {
      out.status = 'open';
    } else {
      var prev = flat[st.flat - 1];
      out.reason = 'أكمل «' + prev.data.name + '» أولًا';
    }
    return out;
  }

  function stagesOf(worldId) {
    index();
    return flat.filter(function (s) { return s.worldId === worldId; });
  }

  /* حالة العالم (المنطقة): مفتوح إذا وصل اللاعب لأول مرحلة فيه */
  function worldState(worldId) {
    var list = stagesOf(worldId);
    var out = { id: worldId, total: list.length, done: 0, playable: 0, unlocked: false, complete: false, open: 0, reason: '' };
    if (!list.length) return out;
    list.forEach(function (s) {
      var ss = stageState(s);
      if (ss.status === 'done') out.done++;
      if (ss.status === 'open') out.open++;
      if (s.levelId) out.playable++;
    });
    out.unlocked = reachable(list[0]) && !!list[0].levelId || out.done > 0;
    out.complete = out.done === out.total;
    if (!out.unlocked) {
      var first = list[0];
      var prevWorld = first.flat > 0 ? flat[first.flat - 1].worldId : null;
      if (reachable(first) && !first.levelId) out.reason = 'مغامرات هذه المنطقة قادمة قريبًا';
      else out.reason = prevWorld ? 'تُفتح بعد إكمال مراحل «' + SA.Regions.list[prevWorld].short + '»' : 'مقفلة';
    }
    return out;
  }

  // المرحلة التالية في الرحلة (قد تكون «قادمة»)
  function next(id) {
    var st = stage(id);
    return st && st.flat + 1 < flat.length ? flat[st.flat + 1] : null;
  }

  // المرحلة التي يلعب فيها اللاعب الآن: أول مرحلة مفتوحة غير مكتملة، وإلا آخر مرحلة مكتملة
  function current() {
    index();
    for (var i = 0; i < flat.length; i++) if (stageState(flat[i]).status === 'open') return flat[i];
    var lastDone = null;
    flat.forEach(function (s) { if (completed(s)) lastDone = s; });
    return lastDone || flat[0];
  }

  // ترتيب المراحل القابلة للعب (يستخدمه حفظ التقدم ولوحة الأبطال)
  function levelOrder() {
    index();
    return flat.filter(function (s) { return s.levelId; }).map(function (s) { return s.levelId; });
  }

  return {
    stage: stage,
    ofLevel: ofLevel,
    stagesOf: stagesOf,
    stageState: stageState,
    worldState: worldState,
    next: next,
    current: current,
    levelOrder: levelOrder,
    all: function () { index(); return flat.slice(); },
    reset: function () { flat = null; } // بعد إضافة مراحل وقت التشغيل (للاختبار)
  };
})();
