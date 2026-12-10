/* تسجيل Service Worker لنسخة الويب فقط (التطبيق لا يحتاجه لأن ملفاته داخله)
   التحديثات: اللعبة تُفتح من النسخة المحفوظة (تعمل بدون إنترنت)، والنسخة الجديدة تُحمَّل في الخلفية.
   عند وصولها تُعاد تحميل الصفحة مرة واحدة تلقائيًا إذا كان اللاعب في القوائم،
   وإذا كان يلعب ننتظر حتى يرجع للقائمة (لا نقطع عليه المحاولة). */
(function () {
  'use strict';
  var native = window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform();
  if (native || !('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;

  var sw = navigator.serviceWorker;
  var hadController = !!sw.controller; // أول زيارة: لا يوجد تحديث، فلا نعيد التحميل
  var reloading = false;

  function reload() { if (reloading) return; reloading = true; location.reload(); }

  window.SA = window.SA || {};
  SA.Updater = {
    pending: false,
    // تُستدعى عند الرجوع للقائمة: تطبّق التحديث المنتظر
    applyIfPending: function () { if (this.pending) { setTimeout(reload, 60); return true; } return false; }
  };

  sw.addEventListener('controllerchange', function () {
    if (!hadController) { hadController = true; return; }
    var app = SA.App, busy = app && (app.mode === 'playing' || app.mode === 'paused' || app.mode === 'result');
    if (!busy) return reload();
    SA.Updater.pending = true;
    if (SA.UI && SA.UI.toast) SA.UI.toast('تحديث جديد للعبة جاهز: يُطبَّق عند الرجوع للقائمة');
  });

  window.addEventListener('load', function () {
    sw.register('sw.js').then(function (reg) {
      // فحص التحديثات عند رجوع اللاعب للعبة بعد غياب
      document.addEventListener('visibilitychange', function () { if (!document.hidden) reg.update().catch(function () {}); });
    }).catch(function () { /* اللعبة تعمل بدونه */ });
  });
})();
