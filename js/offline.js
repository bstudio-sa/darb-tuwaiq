/* تسجيل Service Worker لنسخة الويب فقط (التطبيق لا يحتاجه لأن ملفاته داخله) */
(function () {
  'use strict';
  var native = window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform();
  if (native || !('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').catch(function () { /* اللعبة تعمل بدونه */ });
  });
})();
