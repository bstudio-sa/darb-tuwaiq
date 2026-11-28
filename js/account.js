/* شاشة «تقدّمي»: إحصاءات اللاعب، ورمز التقدّم، وحالة المزامنة، والاسترجاع من جهاز آخر (الواجهة فقط) */
window.SA = window.SA || {};

SA.Account = (function () {
  'use strict';

  var el = {}, built = false, ret = 'menu';

  var STATUS = {
    idle: 'جاهز', syncing: 'جاري المزامنة…', synced: 'متزامن ✓', pending: 'بانتظار الاتصال للمزامنة',
    offline: 'بدون اتصال: التقدم محفوظ على جهازك وسيُزامَن لاحقًا', off: 'المزامنة غير مفعّلة: التقدم محفوظ على جهازك',
    noserver: 'المزامنة غير مفعّلة على الخادم بعد: التقدم محفوظ على جهازك', error: 'تعذّرت المزامنة، سنحاول لاحقًا'
  };

  function build() {
    ['account', 'accStats', 'accCode', 'accCopy', 'accStatus', 'accRestoreInput', 'accRestore', 'accMsg', 'accBack']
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
    el.accStatus.textContent = txt;
    el.accStatus.className = 'acc-status s-' + st;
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

  return { open: open, back: back, isOpen: function () { return built && !el.account.hidden; } };
})();
