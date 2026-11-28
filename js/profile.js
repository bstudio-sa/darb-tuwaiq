/*
  هوية اللاعب ومزامنة التقدم (Offline-first)
  ------------------------------------------------------------
  - كل لاعب له «رمز تقدّم» سري (مثل XXXX-XXXX-XXXX) يُنشأ على جهازه أول مرة.
  - التقدم يُحفظ على الجهاز دائمًا أولًا (SA.Progress)، ثم يُزامَن مع Supabase عند توفر الاتصال
    (عند الفتح، وبعد كل فوز، وعند رجوع الإنترنت أو رجوع التطبيق من الخلفية).
  - المزامنة دمج لا يضيّع شيئًا: يُؤخذ الأعلى من كل قيمة (المراحل المكتملة، أعلى نتيجة، أسرع وقت...).
  - بنفس الرمز يسترجع اللاعب تقدّمه على أي جهاز آخر.
  - الخادم: دالتان في supabase/schema.sql (get_progress و put_progress). الجدول نفسه غير مكشوف للقراءة،
    ويُخزَّن الرمز مُشفّرًا (SHA-256). إذا لم تُنشأ الدالتان بعد، تبقى اللعبة تعمل والتقدم محفوظ على الجهاز.
*/
window.SA = window.SA || {};

SA.Profile = (function () {
  'use strict';

  var KEY = 'sa_profile_v1';
  var DIRTY = 'sa_progress_dirty';
  var ALPHA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // بدون حروف متشابهة (O/0، I/1، L)
  var TIMEOUT = 9000;
  var status = 'idle';     // idle | syncing | synced | pending | offline | off | noserver | error
  var busy = null, timer = null, listeners = [];
  var noserver = { code: false, account: false }; // الدوال غير منشأة على الخادم بعد: لا نكرر حتى الفتح القادم

  function newCode() {
    var b = new Uint8Array(12);
    try { crypto.getRandomValues(b); } catch (e) { for (var i = 0; i < 12; i++) b[i] = Math.floor(Math.random() * 256); }
    var s = '';
    for (var j = 0; j < 12; j++) { s += ALPHA[b[j] % ALPHA.length]; if (j === 3 || j === 7) s += '-'; }
    return s;
  }

  function normalize(code) {
    var c = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (c.length !== 12) return null;
    for (var i = 0; i < 12; i++) if (ALPHA.indexOf(c[i]) < 0) return null;
    return c.slice(0, 4) + '-' + c.slice(4, 8) + '-' + c.slice(8);
  }

  function profile() {
    var p = SA.Store.getJSON(KEY, null);
    if (!p || !normalize(p.code)) {
      p = { code: newCode(), createdAt: Date.now(), lastSync: 0 };
      SA.Store.setJSON(KEY, p);
    }
    return p;
  }

  function saveProfile(p) { SA.Store.setJSON(KEY, p); }

  function setStatus(s) { status = s; listeners.forEach(function (fn) { try { fn(s); } catch (e) { /* */ } }); }

  function cfg() {
    var c = SA.LEADERBOARD || {};
    return { url: (c.supabaseUrl || '').replace(/\/+$/, ''), key: c.supabaseKey || '' };
  }

  function rpc(name, body, token) {
    var c = cfg();
    var h = { apikey: c.key, 'Content-Type': 'application/json' };
    if (token) h.Authorization = 'Bearer ' + token;
    else if (/^eyJ/.test(c.key)) h.Authorization = 'Bearer ' + c.key;
    var ctrl = window.AbortController ? new AbortController() : null;
    var t = ctrl ? setTimeout(function () { ctrl.abort(); }, TIMEOUT) : null;
    return fetch(c.url + '/rest/v1/rpc/' + name, { method: 'POST', headers: h, body: JSON.stringify(body), signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) {
        clearTimeout(t);
        if (r.status === 404) { var e = new Error('noserver'); e.noserver = true; throw e; }
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text().then(function (txt) { return txt ? JSON.parse(txt) : null; });
      }, function (e) { clearTimeout(t); throw e; });
  }

  // ما يُرفع: التقدم فقط (لا محاولة جارية ولا إعدادات الجهاز)
  function payload() {
    var p = SA.Progress.get();
    return {
      v: 1, levels: p.levels, totalCoins: p.totalCoins, wins: p.wins,
      completedStages: p.completedStages || [], unlockedWorlds: p.unlockedWorlds || [],
      map: { seen: p.map.seen }, updatedAt: p.updatedAt || 0
    };
  }

  function sync() {
    var c = cfg();
    if (!c.url || !c.key) { setStatus('off'); return Promise.resolve(status); }
    if (busy) return busy;
    // مسجّل دخول: التقدم مربوط بالحساب. ضيف: مربوط برمز التقدّم
    var acct = !!(SA.Auth && SA.Auth.signedIn()), mode = acct ? 'account' : 'code';
    if (noserver[mode]) { setStatus('noserver'); return Promise.resolve(status); }
    var me = profile();
    setStatus('syncing');
    busy = (acct ? SA.Auth.token() : Promise.resolve(null))
      .then(function (tok) {
        if (acct && !tok) { var e = new Error('auth'); e.auth = true; throw e; } // الجلسة انتهت: يرجع ضيفًا
        var name = SA.Leaderboard.lastName() || '';
        return (acct ? rpc('get_my_progress', {}, tok) : rpc('get_progress', { p_code: me.code }))
          .then(function (remote) {
            if (remote && typeof remote === 'object') SA.Progress.merge(remote);
            return acct ? rpc('put_my_progress', { p_name: name, p_data: payload() }, tok)
              : rpc('put_progress', { p_code: me.code, p_name: name, p_data: payload() });
          });
      })
      .then(function () {
        SA.Store.remove(DIRTY);
        me = profile(); me.lastSync = Date.now(); saveProfile(me);
        setStatus('synced');
        if (SA.Map && SA.Map.refresh) SA.Map.refresh();
      })
      .catch(function (e) {
        if (e && e.noserver) { noserver[mode] = true; setStatus('noserver'); }
        else if (e && e.auth) setStatus('pending');
        else setStatus(navigator.onLine === false ? 'offline' : (SA.Store.get(DIRTY) ? 'pending' : 'error'));
      })
      .then(function () { busy = null; return status; });
    return busy;
  }

  return {
    init: function () {
      profile();
      if (SA.Auth) SA.Auth.onChange(function () { setTimeout(sync, 0); });
      window.addEventListener('online', function () { sync(); });
      document.addEventListener('visibilitychange', function () { if (!document.hidden) sync(); });
      sync();
    },
    code: function () { return profile().code; },
    status: function () { return status; },
    lastSync: function () { return profile().lastSync || 0; },
    pending: function () { return !!SA.Store.get(DIRTY); },
    onStatus: function (fn) { listeners.push(fn); },
    sync: sync,
    mode: function () { return SA.Auth && SA.Auth.signedIn() ? 'account' : 'code'; },
    // بعد تسجيل الخروج: رمز ضيف جديد لهذا الجهاز
    resetCode: function () { SA.Store.setJSON(KEY, { code: newCode(), createdAt: Date.now(), lastSync: 0 }); SA.Store.remove(DIRTY); },
    normalize: normalize,

    // يُستدعى بعد كل تغيير في التقدم: يُعلَّم للمزامنة ويُرسل بعد لحظة
    changed: function () {
      SA.Store.set(DIRTY, '1');
      if (status === 'synced' || status === 'idle') setStatus('pending');
      clearTimeout(timer);
      timer = setTimeout(sync, 1200);
    },

    // استرجاع التقدم من جهاز آخر بالرمز: يُدمج مع تقدم هذا الجهاز (لا يُمسح شيء)
    restore: function (input) {
      var code = normalize(input);
      if (!code) return Promise.resolve({ ok: false, msg: 'الرمز غير صحيح. شكله: XXXX-XXXX-XXXX' });
      var c = cfg();
      if (!c.url || !c.key) return Promise.resolve({ ok: false, msg: 'المزامنة غير مفعّلة في هذه النسخة' });
      return rpc('get_progress', { p_code: code }).then(function (remote) {
        if (!remote || typeof remote !== 'object') return { ok: false, msg: 'لم نجد تقدمًا محفوظًا بهذا الرمز' };
        SA.Progress.merge(remote);
        var me = profile(); me.code = code; saveProfile(me);
        noserver.code = false;
        return sync().then(function () { return { ok: true, msg: 'تم استرجاع تقدّمك ودمجه مع هذا الجهاز' }; });
      }, function (e) {
        return { ok: false, msg: e && e.noserver ? 'خدمة المزامنة غير مفعّلة بعد على الخادم' : 'تعذّر الاتصال. جرّب عند توفر الإنترنت' };
      });
    }
  };
})();
