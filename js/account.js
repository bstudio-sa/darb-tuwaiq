/* شاشة «تقدّمي» وشاشة الدخول أول مرة: الحساب (Google / Apple)، والإحصاءات، ورمز التقدّم، والمزامنة (الواجهة فقط) */
window.SA = window.SA || {};

SA.Account = (function () {
  'use strict';

  var el = {}, built = false, ret = 'menu', app = null;

  var STATUS = {
    idle: 'جاهز', syncing: 'جاري المزامنة…', synced: 'متزامن ✓', pending: 'بانتظار الاتصال للمزامنة',
    offline: 'بدون اتصال: التقدم محفوظ على جهازك وسيُزامَن لاحقًا', off: 'المزامنة غير مفعّلة: التقدم محفوظ على جهازك',
    noserver: 'المزامنة غير مفعّلة على الخادم بعد: التقدم محفوظ على جهازك', error: 'تعذّرت المزامنة، سنحاول لاحقًا'
  };

  function build() {
    ['account', 'accAuth', 'accSignedOut', 'accSignedIn', 'accUser', 'accSignOut', 'accStatusAcct', 'accCodeBox', 'accRestoreBox', 'accStats', 'accCode', 'accCopy', 'accStatus', 'accRestoreInput', 'accRestore', 'accMsg', 'accBack']
      .forEach(function (id) { el[id] = document.getElementById(id); });
    el.accBack.addEventListener('click', function (e) { e.preventDefault(); back(); });
    el.accCopy.addEventListener('click', function (e) {
      e.preventDefault();
      var code = SA.Profile.code();
      var done = function () { say('تم نسخ الرمز', true); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done, select);
      else select();
    });
    el.accRestore.addEventListener('click', function (e) {
      e.preventDefault();
      el.accRestore.disabled = true;
      say('جاري البحث عن تقدّمك…', true);
      SA.Profile.restore(el.accRestoreInput.value).then(function (res) {
        el.accRestore.disabled = false;
        if (res.ok) { el.accRestoreInput.value = ''; render(); }
        say(res.msg, res.ok);
      });
    });
    el.accSignOut.addEventListener('click', function (e) {
      e.preventDefault();
      el.accSignOut.disabled = true;
      say('جاري حفظ تقدّمك…', true);
      SA.Auth.signOut().then(function (res) {
        el.accSignOut.disabled = false;
        render(); say(res.msg, res.ok);
        if (res.ok && SA.Map && SA.Map.refresh) SA.Map.refresh();
      });
    });
    SA.Profile.onStatus(function () { if (!el.account.hidden) renderStatus(); });
    built = true;
  }

  function select() {
    var r = document.createRange(); r.selectNodeContents(el.accCode);
    var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
    say('حدّد الرمز وانسخه', true);
  }

  function say(msg, ok) { el.accMsg.textContent = msg; el.accMsg.className = 'acc-msg ' + (ok ? 'ok' : 'bad'); }

  function renderStatus() {
    var st = SA.Profile.status(), last = SA.Profile.lastSync();
    var txt = STATUS[st] || st;
    if (st === 'synced' && last) txt += ' · ' + new Date(last).toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
    var acct = SA.Auth.signedIn();
    [el.accStatus, el.accStatusAcct].forEach(function (n) { n.textContent = txt; n.className = 'acc-status s-' + st; });
    el.accStatusAcct.hidden = !acct;
  }

  // أزرار المزوّدين: تظهر المفعّلة فقط (Apple يظهر تلقائيًا عند تفعيله في Supabase)
  function renderProviders(root) {
    var list = SA.Auth.providers();
    root.querySelectorAll('.prov').forEach(function (b) { b.hidden = list.indexOf(b.getAttribute('data-provider')) < 0; });
    return list.length;
  }

  function renderAuth() {
    var acct = SA.Auth.signedIn(), n = renderProviders(el.accAuth);
    el.accAuth.hidden = !acct && !n;
    el.accSignedIn.hidden = !acct;
    el.accSignedOut.hidden = acct;
    if (acct) {
      var u = SA.Auth.user() || {};
      el.accUser.textContent = (u.name ? u.name + ' · ' : '') + (u.email || '') + (u.provider ? ' (' + ({ google: 'Google', apple: 'Apple' }[u.provider] || u.provider) + ')' : '');
    }
    // برمز التقدّم يتعامل الضيف فقط؛ صاحب الحساب تقدّمه مربوط بحسابه
    el.accCodeBox.hidden = acct;
    el.accRestoreBox.hidden = acct;
  }

  function render() {
    var p = SA.Progress.get(), all = SA.Worlds.all();
    var done = all.filter(function (s) { return SA.Worlds.stageState(s).status === 'done'; }).length;
    var worlds = SA.Regions.order.filter(function (w) { return SA.Worlds.worldState(w).unlocked; }).length;
    el.accStats.innerHTML =
      '<div><b>' + done + '</b><span>من ' + all.length + ' مرحلة مكتملة</span></div>' +
      '<div><b>' + worlds + '</b><span>من ' + SA.Regions.order.length + ' منطقة مفتوحة</span></div>' +
      '<div><b>' + (p.totalCoins || 0) + '</b><span>عملة جمعتها</span></div>';
    el.accCode.textContent = SA.Profile.code();
    el.accMsg.textContent = '';
    renderAuth();
    renderStatus();
  }

  function open(from) {
    if (!built) build();
    ret = from || 'menu';
    render();
    SA.UI.show('account');
    SA.Profile.sync();
  }

  function back() { SA.UI.show(ret); }

  /* ---------- شاشة الدخول أول مرة ---------- */
  var welcome = null;
  function guest() { SA.Auth.guest(); SA.UI.show('menu'); }
  function initAuth(a) {
    app = a;
    welcome = document.getElementById('welcome');
    document.querySelectorAll('.prov').forEach(function (b) {
      b.addEventListener('click', function (e) { e.preventDefault(); SA.Auth.signIn(b.getAttribute('data-provider')); });
    });
    document.getElementById('btnGuest').addEventListener('click', function (e) { e.preventDefault(); guest(); });
    SA.Auth.onChange(function () {
      renderProviders(welcome);
      if (built && !el.account.hidden) { renderAuth(); render(); }
      var f = SA.Auth.takeFlash();
      if (f) SA.UI.toast(f.msg);
    });
    // تظهر فقط إذا كانت القائمة الرئيسية ظاهرة ولم يبدأ اللاعب شيئًا
    SA.Auth.ready.then(function () {
      var menu = document.getElementById('menu');
      if (SA.Auth.needsWelcome() && !menu.hidden && app.mode === 'menu') {
        renderProviders(welcome);
        SA.UI.show('welcome');
      }
    });
  }

  return {
    open: open, back: back, guest: guest, initAuth: initAuth,
    isOpen: function () { return built && !el.account.hidden; },
    welcomeOpen: function () { return !!welcome && !welcome.hidden; }
  };
})();
