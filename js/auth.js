/*
  تسجيل الدخول (اختياري): Google / Apple / المتابعة كضيف
  ------------------------------------------------------------
  - يستخدم Supabase Auth مباشرة (بدون مكتبات خارجية): يُحوَّل اللاعب لصفحة الدخول، ثم يرجع للعبة
    ومعه الجلسة في رابط الصفحة (#access_token=...)، فتُحفظ على الجهاز ويُمسح الرابط.
  - أزرار المزوّدين تظهر فقط إذا كانت مفعّلة في Supabase (Authentication → Providers)،
    فزر Apple يظهر تلقائيًا يوم تفعيله، بدون تعديل الكود.
  - الضيف يلعب بدون حساب وتقدّمه محفوظ على جهازه (وبرمز التقدّم). إذا سجّل لاحقًا يُدمج تقدّمه بحسابه.
  - داخل تطبيق الجوال (Capacitor) الدخول غير مفعّل بعد: يحتاج إعداد رجوع للتطبيق عند تجهيزه للمتاجر.
*/
window.SA = window.SA || {};

SA.Auth = (function () {
  'use strict';

  var SESSION = 'sa_auth_v1', PROVIDERS = 'sa_auth_providers', CHOICE = 'sa_auth_choice';
  var KNOWN = ['google', 'apple'];
  var listeners = [], refreshing = null, flash = null, readyResolve;
  var ready = new Promise(function (r) { readyResolve = r; });

  function cfg() {
    var c = SA.LEADERBOARD || {};
    return { url: (c.supabaseUrl || '').replace(/\/+$/, ''), key: c.supabaseKey || '' };
  }
  function native() { return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()); }
  function emit() { listeners.forEach(function (fn) { try { fn(); } catch (e) { /* */ } }); }
  function session() { var s = SA.Store.getJSON(SESSION, null); return s && s.access_token && s.refresh_token ? s : null; }
  function headers(token) {
    var c = cfg(), h = { apikey: c.key, 'Content-Type': 'application/json' };
    if (token) h.Authorization = 'Bearer ' + token;
    else if (/^eyJ/.test(c.key)) h.Authorization = 'Bearer ' + c.key;
    return h;
  }
  function timed(url, opts) {
    var ctrl = window.AbortController ? new AbortController() : null;
    var t = ctrl ? setTimeout(function () { ctrl.abort(); }, 9000) : null;
    if (ctrl) opts.signal = ctrl.signal;
    return fetch(url, opts).then(function (r) { clearTimeout(t); return r; }, function (e) { clearTimeout(t); throw e; });
  }

  function userInfo(u) {
    u = u || {};
    var m = u.user_metadata || {}, app = u.app_metadata || {};
    return { id: u.id, email: u.email || m.email || '', name: m.full_name || m.name || '', provider: app.provider || '' };
  }

  function store(data) {
    var s = {
      access_token: data.access_token, refresh_token: data.refresh_token,
      expires_at: +data.expires_at || Math.floor(Date.now() / 1000) + (+data.expires_in || 3600),
      user: data.user ? userInfo(data.user) : (session() || {}).user || null
    };
    SA.Store.setJSON(SESSION, s);
    return s;
  }

  // الرجوع من صفحة الدخول: الجلسة في رابط الصفحة
  function fromRedirect() {
    var h = location.hash || '';
    if (!/access_token=|error_description=/.test(h)) return Promise.resolve();
    var q = {};
    h.replace(/^#/, '').split('&').forEach(function (kv) { var i = kv.indexOf('='); if (i > 0) q[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' ')); });
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; }
    if (q.error_description || !q.access_token) {
      flash = { ok: false, msg: 'لم يكتمل تسجيل الدخول. جرّب مرة ثانية.' };
      return Promise.resolve();
    }
    store(q);
    return timed(cfg().url + '/auth/v1/user', { headers: headers(q.access_token) })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (u) {
        var s = session();
        if (u && s) { s.user = userInfo(u); SA.Store.setJSON(SESSION, s); }
        var who = s && s.user && (s.user.name || s.user.email);
        flash = { ok: true, msg: 'أهلًا' + (who ? ' ' + who.split(' ')[0] : '') + '! تقدّمك صار محفوظًا في حسابك' };
      }, function () { flash = { ok: true, msg: 'تم تسجيل الدخول' }; });
  }

  // المزوّدون المفعّلون في Supabase (تُحفظ آخر نتيجة لتعمل الشاشة بدون إنترنت)
  function loadProviders() {
    var c = cfg();
    if (!c.url || !c.key || native()) return Promise.resolve();
    return timed(c.url + '/auth/v1/settings', { headers: headers() })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (s) {
        if (!s || !s.external) return;
        var p = {};
        KNOWN.forEach(function (k) { p[k] = !!s.external[k]; });
        SA.Store.setJSON(PROVIDERS, p);
        emit();
      }, function () { /* بدون إنترنت: نستخدم آخر نتيجة محفوظة */ });
  }

  function providers() {
    if (native() || !cfg().url) return [];
    var p = SA.Store.getJSON(PROVIDERS, {}) || {};
    return KNOWN.filter(function (k) { return p[k]; });
  }

  // رمز دخول صالح (يُجدَّد تلقائيًا). null = لا يوجد حساب. يرفض عند انقطاع الإنترنت.
  function token() {
    var s = session();
    if (!s) return Promise.resolve(null);
    if (s.expires_at - 60 > Date.now() / 1000) return Promise.resolve(s.access_token);
    if (refreshing) return refreshing;
    refreshing = timed(cfg().url + '/auth/v1/token?grant_type=refresh_token', {
      method: 'POST', headers: headers(), body: JSON.stringify({ refresh_token: s.refresh_token })
    }).then(function (r) {
      if (r.status === 400 || r.status === 401 || r.status === 403) { SA.Store.remove(SESSION); emit(); return null; } // الجلسة انتهت
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json().then(function (d) { return store(d).access_token; });
    }).then(function (t) { refreshing = null; return t; }, function (e) { refreshing = null; throw e; });
    return refreshing;
  }

  return {
    ready: ready,
    init: function () {
      fromRedirect().then(function () { emit(); });
      var done = false, fin = function () { if (!done) { done = true; readyResolve(); } };
      setTimeout(fin, 2500);
      loadProviders().then(fin, fin);
    },
    providers: providers,
    signedIn: function () { return !!session(); },
    user: function () { var s = session(); return s ? s.user : null; },
    token: token,
    onChange: function (fn) { listeners.push(fn); },
    takeFlash: function () { var f = flash; flash = null; return f; },
    // أول فتح: شاشة الاختيار (إذا كان عندنا مزوّد مفعّل ولم يختر اللاعب بعد)
    needsWelcome: function () { return !session() && !SA.Store.get(CHOICE) && providers().length > 0; },
    guest: function () { SA.Store.set(CHOICE, 'guest'); },

    signIn: function (provider) {
      if (providers().indexOf(provider) < 0) return false;
      if (navigator.onLine === false) { SA.UI.toast('تحتاج اتصال إنترنت لتسجيل الدخول'); return false; }
      SA.Store.set(CHOICE, provider);
      if (SA.App && SA.App.saveRun) SA.App.saveRun();
      var back = location.origin + location.pathname;
      location.assign(cfg().url + '/auth/v1/authorize?provider=' + provider + '&redirect_to=' + encodeURIComponent(back));
      return true;
    },

    // الخروج: يُرفع آخر تقدّم أولًا، ثم يُمسح تقدّم الحساب من هذا الجهاز (يبقى محفوظًا في الحساب)
    signOut: function () {
      if (!session()) return Promise.resolve({ ok: true });
      return SA.Profile.sync().then(function (st) {
        if (st !== 'synced') return { ok: false, msg: 'اتصل بالإنترنت أولًا حتى يُحفظ آخر تقدّمك في حسابك' };
        var s = session();
        timed(cfg().url + '/auth/v1/logout', { method: 'POST', headers: headers(s.access_token) }).catch(function () { /* */ });
        SA.Store.remove(SESSION);
        SA.Store.set(CHOICE, 'guest');
        SA.Progress.resetAll();
        SA.Profile.resetCode();
        emit();
        return { ok: true, msg: 'تم تسجيل الخروج. تقدّمك محفوظ في حسابك' };
      });
    }
  };
})();
