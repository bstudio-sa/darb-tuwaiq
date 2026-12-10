/*
  هويات العوالم (البيئة + العناصر + العقبات + الكائنات + الموسيقى)
  ------------------------------------------------------------
  كل منطقة لها ملف هوية في js/themes/ يسجّل نفسه هنا: SA.Themes.register({...}).
  المرحلة تختار هويتها بـ theme: 'tuwaiq' في ملف بياناتها (js/level2.js مثلًا).
  المرحلة بدون theme تستخدم هوية «الواحة» الأصلية كما هي تمامًا (واحة النخيل).

  حقول الهوية (كلها اختيارية ما عدا id):
    art(scene)          يرسم رسومات العالم (تُولَّد مرة واحدة عند أول دخول)
    sky                 مفتاح السماء
    layers              طبقات الخلفية: [{ key, y, h, factor }]
    tiles               { top, fill, block, crumble, spikes } مفاتيح البلاطات
    pit                 ألوان عمق الحفر [فاتح، متوسط، داكن]
    finish              مفتاح بوابة النهاية
    heal                عنصر الشفاء بدل التمرة: { key, gain, full } (نص الرسالة مع قلب إضافي / بدونه)
    checkpoint          { base: مفتاح علامة تحت العلم، beacon: true لإضاءة نابضة حتى الوصول }
    creatures           { ibex: { frames: [...], graze: '...' } } رسومات الكائنات
    relic               عنصر الجمع الخاص: { key, name, badge, bonus, sound, shieldKey }
    sounds              مؤثرات العالم: { crumble: 'tw_crumble', ... } (تُسجّل في SA.Sound)
    music               رقم أغنية العالم في SA.Music (null = بدون موسيقى)
*/
window.SA = window.SA || {};

SA.Themes = (function () {
  'use strict';
  var list = {};

  // هوية الواحة الأصلية: نفس رسومات واحة النخيل بالضبط، بدون موسيقى
  list.oasis = {
    id: 'oasis',
    sky: 'sky',
    layers: [
      { key: 'bg_far', y: 214, h: 240, factor: 0.15 },
      { key: 'bg_village', y: 220, h: 270, factor: 0.35 }
    ],
    ground: 0xe6c286,
    tiles: { top: 't_sand', fill: 't_dirt', block: 't_brick', spikes: 'spikes' },
    pit: [0x7a4a26, 0x4a2a14, 0x2a160b],
    finish: 'gate',
    music: null
  };

  return {
    register: function (t) { list[t.id] = t; },
    get: function (id) { return list[id] || list.oasis; },
    of: function (level) { return list[(level && level.theme) || 'oasis'] || list.oasis; },
    all: function () { return Object.keys(list); }
  };
})();
