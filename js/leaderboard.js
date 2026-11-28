/*
  لوحة الأبطال (أفضل 10 نتائج لكل مرحلة) — Offline-first
  ------------------------------------------------------------
  - كل نتيجة تُحفظ على الجهاز أولًا (sa_scores_v1) فلا تضيع أبدًا.
  - إذا كان Supabase مفعّلًا (supabaseUrl و supabaseKey في js/config.js):
      * كل نتيجة لها رقم فريد client_id، وتدخل طابور الإرسال (sa_pending_v1).
      * الطابور يُرسل فورًا، وعند رجوع الإنترنت، وعند فتح التطبيق أو رجوعه من الخلفية، وكل دقيقة.
      * الإرسال "idempotent": قاعدة البيانات فيها قيد unique على client_id والطلب يتجاهل
        التكرار (on_conflict=client_id + resolution=ignore-duplicates)، فإعادة الإرسال
        بعد انقطاع لا تكرر النتيجة أبدًا. النتيجة تُحذف من الطابور فقط بعد تأكيد الخادم.
      * لوحة الأبطال تعرض النتائج العامة + نتائجك التي ما زالت في الطابور.
  - بدون Supabase: اللوحة على الجهاز فقط (كما كانت).
*/
window.SA = window.SA || {};

SA.Leaderboard = (function () {
  'use strict';

  var LOCAL_KEY = 'sa_scores_v1';
  var PENDING_KEY = 'sa_pending_v1';
  var NAME_KEY = 'sa_player_name';
  var TOP = 10;
  var TIMEOUT = 8000;
  var flushing = null;     // وعد الإرسال الجاري (يمنع إرسالين متوازيين)
  var timer = null;
  var listeners = [];

  /* ---------- حساب النقاط ---------- */
  // عملة = 10 | الوصول للبوابة = 500 | كل قلب متبقٍ عند الفوز = 100
  // مكافأة السرعة عند الفوز: 5 نقاط لكل ثانية تحت 3 دقائق
  // مكافأة الوسام (مثل جمع أحجار طويق الثلاثة) تُضاف عند الفوز
  function score(d) {
    var s = d.coins * 10;
    if (d.win) {
      s += 500 + d.lives * 100 + Math.max(0, 180 - Math.floor(d.time)) * 5 + (d.bonus || 0);
    }
    return s;
  }

  function cfg() {
    var c = SA.LEADERBOARD || {};
    var url = (c.supabaseUrl || '').replace(/\/+$/, '');
    return { url: url, key: c.supabaseKey || '', table: c.table || 'scores' };
  }

  function isOnline() {
    var c = cfg();
    return !!(c.url && c.key);
  }

  function cleanName(n) {
    return String(n || '').replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 16);
  }

  function uuid() {
    try { if (window.crypto && crypto.randomUUID) return crypto.randomUUID(); } catch (e) { /* */ }
    var b = new Uint8Array(16);
    try { crypto.getRandomValues(b); } catch (e) { for (var i = 0; i < 16; i++) b[i] = Math.floor(Math.random() * 256); }
    b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
    var h = Array.prototype.map.call(b, function (x) { return (x + 256).toString(16).slice(1); }).join('');
    return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
  }

  function levelOf(r) { return r.level_id || SA.LEVEL_ORDER[0]; }

  function sortRows(rows) {
    return rows.sort(function (a, b) { return (b.score - a.score) || (a.time_sec - b.time_sec); });
  }

  // كل اسم يظهر مرة واحدة بأفضل نتيجة له
  function bestPerName(rows) {
    var seen = {}, out = [];
    sortRows(rows.slice()).forEach(function (r) {
      var k = String(r.name).toLowerCase();
      if (seen[k]) return;
      seen[k] = true;
      out.push(r);
    });
    return out;
  }

  /* ---------- على الجهاز ---------- */
  function localRead() {
    var rows = SA.Store.getJSON(LOCAL_KEY, []);
    return Array.isArray(rows) ? rows : [];
  }

  function localAdd(row) {
    var rows = localRead();
    if (row.client_id && rows.some(function (r) { return r.client_id === row.client_id; })) return rows;
    rows = sortRows(rows.concat([row])).slice(0, 200);
    SA.Store.setJSON(LOCAL_KEY, rows);
    return rows;
  }

  function localTop(levelId) {
    return bestPerName(localRead().filter(function (r) { return levelOf(r) === levelId; })).slice(0, TOP);
  }

  /* ---------- طابور الإرسال ---------- */
  function pendingRead() {
    var q = SA.Store.getJSON(PENDING_KEY, []);
    return Array.isArray(q) ? q : [];
  }

  function pendingWrite(q) { SA.Store.setJSON(PENDING_KEY, q); }

  function enqueue(row) {
    var q = pendingRead();
    if (q.some(function (r) { return r.client_id === row.client_id; })) return;
    q.push(row);
    pendingWrite(q);
  }

  function dequeue(ids) {
    pendingWrite(pendingRead().filter(function (r) { return ids.indexOf(r.client_id) < 0; }));
  }

  function notify() { listeners.forEach(function (fn) { try { fn(pendingRead().length); } catch (e) { /* */ } }); }

  /* ---------- Supabase REST ---------- */
  function headers(extra) {
    var c = cfg();
    var h = { apikey: c.key, 'Content-Type': 'application/json' };
    // المفتاح القديم (anon) من نوع JWT يُرسل أيضًا في Authorization.
    // المفتاح الجديد (sb_publishable_...) ليس JWT، فيُرسل في apikey فقط (حسب توثيق Supabase).
    if (/^eyJ/.test(c.key)) h.Authorization = 'Bearer ' + c.key;
    for (var k in extra) h[k] = extra[k];
    return h;
  }

  function request(url, opts) {
    var ctrl = window.AbortController ? new AbortController() : null;
    var t = ctrl ? setTimeout(function () { ctrl.abort(); }, TIMEOUT) : null;
    if (ctrl) opts.signal = ctrl.signal;
    return fetch(url, opts).then(function (r) { clearTimeout(t); return r; }, function (e) { clearTimeout(t); throw e; });
  }

  function onlineTop(levelId) {
    var c = cfg();
    var q = '?select=name,score,coins,time_sec,character,win,client_id&level_id=eq.' + encodeURIComponent(levelId) +
      '&order=score.desc,time_sec.asc&limit=100';
    return request(c.url + '/rest/v1/' + c.table + q, { headers: headers({}) }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }

  // الحقول التي تُرسل للجدول فقط
  function wire(r) {
    return {
      client_id: r.client_id, level_id: levelOf(r), name: r.name, score: r.score, coins: r.coins,
      time_sec: r.time_sec, character: r.character, win: r.win
    };
  }

  // نتيجة طلب واحد: 'ok' (وصل أو مكرر) | 'rejected' (مرفوض نهائيًا) | يرمي خطأ (يُعاد لاحقًا)
  function send(rows) {
    var c = cfg();
    return request(c.url + '/rest/v1/' + c.table + '?on_conflict=client_id', {
      method: 'POST',
      headers: headers({ Prefer: 'resolution=ignore-duplicates,return=minimal' }),
      body: JSON.stringify(rows.map(wire))
    }).then(function (r) {
      if (r.ok || r.status === 409) return 'ok';
      var retry = r.status >= 500 || r.status === 401 || r.status === 403 || r.status === 408 || r.status === 429;
      if (!retry && r.status >= 400) return 'rejected';
      throw new Error('HTTP ' + r.status);
    });
  }

  // يرسل الطابور في طلب واحد؛ والتكرار يتجاهله الخادم بسبب client_id.
  // إذا رُفضت الدفعة بسبب نتيجة واحدة، تُرسل النتائج واحدة واحدة حتى لا تضيع البقية.
  function flush() {
    if (!isOnline()) return Promise.resolve({ sent: 0, left: 0, skipped: 'offline-mode' });
    if (flushing) return flushing;
    var q = pendingRead();
    if (!q.length) return Promise.resolve({ sent: 0, left: 0 });
    var res = { sent: 0, rejected: 0 };
    flushing = send(q).then(function (st) {
      if (st === 'ok') { dequeue(q.map(function (r) { return r.client_id; })); res.sent = q.length; return; }
      if (q.length === 1) { dequeue([q[0].client_id]); res.rejected = 1; return; }
      return q.reduce(function (chain, row) {
        return chain.then(function () {
          return send([row]).then(function (one) {
            dequeue([row.client_id]);
            if (one === 'ok') res.sent++; else res.rejected++;
          });
        });
      }, Promise.resolve());
    }).catch(function (err) {
      res.error = String(err && err.message || err);
    }).then(function () {
      res.left = pendingRead().length;
      flushing = null;
      notify();
      schedule();
      return res;
    });
    return flushing;
  }

  function schedule() {
    clearInterval(timer);
    timer = null;
    if (isOnline() && pendingRead().length) timer = setInterval(flush, 60000);
  }

  function init() {
    window.addEventListener('online', function () { flush(); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) flush(); });
    schedule();
    flush();
  }

  /* ---------- الواجهة العامة ---------- */
  return {
    TOP: TOP,
    score: score,
    isOnline: isOnline,
    cleanName: cleanName,
    init: init,
    flush: flush,
    pendingCount: function () { return pendingRead().length; },
    onPendingChange: function (fn) { listeners.push(fn); },

    lastName: function () {
      if (this._name) return this._name;
      return SA.Store.get(NAME_KEY) || '';
    },

    setName: function (name) {
      this._name = cleanName(name);
      SA.Store.set(NAME_KEY, this._name);
    },

    // يرجع { rows, online, pending, error }
    top: function (levelId) {
      levelId = levelId || SA.App.levelId || SA.LEVEL_ORDER[0];
      if (!isOnline()) return Promise.resolve({ rows: localTop(levelId), online: false, pending: 0 });
      var mine = pendingRead().filter(function (r) { return levelOf(r) === levelId; });
      return onlineTop(levelId).then(function (rows) {
        var have = {};
        rows.forEach(function (r) { if (r.client_id) have[r.client_id] = true; });
        mine.forEach(function (r) { if (!have[r.client_id]) rows.push(Object.assign({ pending: true }, r)); });
        return { rows: bestPerName(rows).slice(0, TOP), online: true, pending: mine.length };
      }).catch(function (err) {
        return { rows: localTop(levelId), online: false, pending: mine.length, error: String(err && err.message || err) };
      });
    },

    // يحفظ النتيجة على الجهاز، ويضعها في طابور الإرسال، ويرجع { rows, online, rank, best, queued }
    submit: function (name, d) {
      var row = {
        client_id: uuid(),
        level_id: d.levelId || SA.App.levelId || SA.LEVEL_ORDER[0],
        name: cleanName(name),
        score: score(d),
        coins: d.coins,
        time_sec: Math.max(1, Math.round(d.time)),
        character: d.character === 'girl' ? 'girl' : 'boy',
        win: !!d.win,
        at: Date.now()
      };
      SA.Store.set(NAME_KEY, row.name);
      localAdd(row);
      // ترتيب اللاعب = مكان اسمه في اللوحة، و best = أفضل نتيجة له فيها
      function withRank(res) {
        res.rank = 0;
        for (var i = 0; i < res.rows.length; i++) {
          if (String(res.rows[i].name).toLowerCase() === row.name.toLowerCase()) {
            res.rank = i + 1;
            res.best = res.rows[i].score;
            break;
          }
        }
        res.score = row.score;
        res.clientId = row.client_id;
        return res;
      }
      if (!isOnline()) return Promise.resolve(withRank({ rows: localTop(row.level_id), online: false }));
      enqueue(row);
      var self = this;
      return flush().then(function (f) {
        return self.top(row.level_id).then(function (res) {
          res.queued = pendingRead().some(function (r) { return r.client_id === row.client_id; });
          if (f.rejected) res.rejected = true;
          return withRank(res);
        });
      });
    }
  };
})();
