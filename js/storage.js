/*
  التخزين الدائم (Offline-first)
  ------------------------------------------------------------
  - كل بيانات اللعبة تمر من هنا: SA.Store.get / set / remove (+ getJSON / setJSON).
  - في المتصفح: localStorage.
  - في تطبيق Capacitor (Android / iOS): نفس localStorage للقراءة السريعة، ونسخة دائمة في
    Capacitor Preferences (SharedPreferences في Android و UserDefaults في iOS)،
    لأن iOS قد يمسح تخزين المتصفح الداخلي عند امتلاء المساحة.
  - عند فتح التطبيق: تُدمج النسختان (الأحدث لكل مفتاح يفوز) قبل بدء اللعبة (SA.Store.ready).
  - المفاتيح نفسها القديمة (sa_scores_v1 ...) فلا تضيع بيانات اللاعبين الحاليين.
*/
window.SA = window.SA || {};

SA.Store = (function () {
  'use strict';

  var PREFIX = 'sa_';
  var META = 'sa__ts'; // وقت آخر كتابة لكل مفتاح (لاختيار الأحدث عند الدمج)
  var mem = {};
  var ts = {};
  var hasLS = false;
  var prefs = null;

  try {
    var t = '__sa_test__';
    localStorage.setItem(t, '1');
    localStorage.removeItem(t);
    hasLS = true;
  } catch (e) { hasLS = false; }

  function lsGet(k) { try { return hasLS ? localStorage.getItem(k) : null; } catch (e) { return null; } }
  function lsSet(k, v) { try { if (hasLS) localStorage.setItem(k, v); } catch (e) { /* ممتلئ أو ممنوع */ } }
  function lsDel(k) { try { if (hasLS) localStorage.removeItem(k); } catch (e) { /* */ } }

  // تحميل ما في localStorage إلى الذاكرة (فوري)
  (function loadLocal() {
    if (!hasLS) return;
    try { ts = JSON.parse(localStorage.getItem(META) || '{}') || {}; } catch (e) { ts = {}; }
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k && k.indexOf(PREFIX) === 0 && k !== META) mem[k] = localStorage.getItem(k);
    }
  })();

  function saveMeta() { lsSet(META, JSON.stringify(ts)); }

  /* ---------- Capacitor Preferences (التطبيق فقط) ---------- */
  function isNative() {
    var C = window.Capacitor;
    return !!(C && typeof C.isNativePlatform === 'function' && C.isNativePlatform());
  }

  function getPrefs() {
    if (prefs) return prefs;
    var C = window.Capacitor;
    if (!C) return null;
    try {
      if (C.Plugins && C.Plugins.Preferences) prefs = C.Plugins.Preferences;
      else if (typeof C.registerPlugin === 'function') prefs = C.registerPlugin('Preferences');
    } catch (e) { prefs = null; }
    return prefs;
  }

  // كل قيمة في Preferences محفوظة كغلاف {v: القيمة، t: وقت الكتابة}
  function prefsWrite(k, v, t) {
    var P = getPrefs();
    if (!P) return;
    var p = v === null ? P.remove({ key: k }) : P.set({ key: k, value: JSON.stringify({ v: v, t: t }) });
    if (p && p.catch) p.catch(function () { /* يُعاد في الكتابة التالية */ });
  }

  function hydrate() {
    var P = isNative() ? getPrefs() : null;
    if (!P) return Promise.resolve('local');
    return P.keys().then(function (res) {
      var keys = (res && res.keys || []).filter(function (k) { return k.indexOf(PREFIX) === 0; });
      return Promise.all(keys.map(function (k) {
        return P.get({ key: k }).then(function (r) { return [k, r && r.value]; });
      }));
    }).then(function (pairs) {
      var seen = {};
      pairs.forEach(function (pair) {
        var k = pair[0], env = null;
        seen[k] = true;
        try { env = JSON.parse(pair[1]); } catch (e) { env = null; }
        if (!env || typeof env.t !== 'number') return;
        var localT = ts[k] || 0;
        // القيمة الدائمة أحدث، أو المفتاح مفقود محليًا (مثل مسح iOS للتخزين) → نسترجعها
        if (env.t > localT || !(k in mem)) {
          if (env.v === null) { delete mem[k]; lsDel(k); }
          else { mem[k] = env.v; lsSet(k, env.v); }
          ts[k] = env.t;
        }
      });
      // مفاتيح محلية أحدث أو غير موجودة في Preferences → نكتبها هناك
      Object.keys(mem).forEach(function (k) {
        if (!seen[k]) prefsWrite(k, mem[k], ts[k] || Date.now());
      });
      saveMeta();
      return 'native';
    }).catch(function () { return 'local'; });
  }

  var api = {
    get: function (k) { return Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : null; },
    set: function (k, v) {
      v = String(v);
      var t = Date.now();
      mem[k] = v; ts[k] = t;
      lsSet(k, v); saveMeta();
      if (isNative()) prefsWrite(k, v, t);
    },
    remove: function (k) {
      var t = Date.now();
      delete mem[k]; ts[k] = t;
      lsDel(k); saveMeta();
      if (isNative()) prefsWrite(k, null, t);
    },
    getJSON: function (k, def) {
      var raw = api.get(k);
      if (raw === null) return def;
      try { var v = JSON.parse(raw); return v === null || v === undefined ? def : v; } catch (e) { return def; }
    },
    setJSON: function (k, obj) { api.set(k, JSON.stringify(obj)); },
    isNative: isNative,
    persistent: function () { return hasLS || isNative(); },
    ready: null
  };
  api.ready = hydrate();
  return api;
})();
