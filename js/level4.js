/*
  المرحلة الرابعة: رمال الدهناء (خاتمة عالم الرياض ونجد)
  ------------------------------------------------------------
  كثبان حمراء تصعد وتنزل، رمال متحركة في المنخفضات، هبّات رياح رملية (معاكسة غالبًا)،
  ألواح صخر رملي فوق الفجوات، الضب الخجول، والعقارب السوداء. النهاية: مخيم بادية.
  هوية العالم في js/themes/dahna.js
*/
window.SA = window.SA || {};
SA.Levels = SA.Levels || {};

SA.Levels.level4 = {
  id: 'level4',
  name: 'رمال الدهناء',
  theme: 'dahna',
  winTitle: 'أحسنت! عبرت رمال الدهناء وأكملت عالم نجد',
  width: 190,

  ground: [
    { from: 0,   to: 9,   top: 14 },
    { from: 10,  to: 13,  top: 13 },
    { from: 14,  to: 17,  top: 12 },
    { from: 18,  to: 22,  top: 11 },  // قمة أول كثيب
    { from: 23,  to: 26,  top: 12 },
    { from: 27,  to: 30,  top: 13 },
    { from: 31,  to: 38,  top: 14 },  // منخفض فيه رمال متحركة
    { from: 39,  to: 42,  top: 13 },
    { from: 43,  to: 46,  top: 12 },
    { from: 47,  to: 52,  top: 10 },  // عرق عالٍ (رياح معاكسة)
    // فجوة 53–56
    { from: 57,  to: 62,  top: 11 },
    { from: 63,  to: 66,  top: 12 },
    { from: 67,  to: 74,  top: 14 },  // منخفض + ضب
    { from: 75,  to: 78,  top: 12 },
    { from: 79,  to: 84,  top: 10 },
    { from: 85,  to: 95,  top: 13 },  // نار المخيم (نقطة الحفظ)
    { from: 96,  to: 99,  top: 12 },
    { from: 100, to: 103, top: 11 },
    // فجوة 104–108 فيها ألواح صخر رملي
    { from: 109, to: 114, top: 11 },
    { from: 115, to: 118, top: 12 },
    { from: 119, to: 126, top: 14 },  // منخفض واسع رماله متحركة
    { from: 127, to: 130, top: 12 },
    { from: 131, to: 136, top: 10 },
    { from: 137, to: 140, top: 9 },   // أعلى عرق
    // فجوة 141–145 (رياح معاكسة + قفزة مزدوجة)
    { from: 146, to: 152, top: 11 },
    { from: 153, to: 156, top: 12 },
    { from: 157, to: 166, top: 14 },
    { from: 167, to: 170, top: 13 },
    { from: 171, to: 189, top: 13 }   // المخيم
  ],

  blocks: [
    { col: 80,  row: 6,  len: 3 },    // لوح عالٍ: المسار الاختياري
    { col: 105, row: 10, len: 1 },    // ألواح فوق الفجوة
    { col: 107, row: 9,  len: 1 },
    { col: 143, row: 8,  len: 1 }     // لوح نجاة صغير وسط الفجوة الأخيرة
  ],

  quicksand: [
    { from: 33, to: 36 },
    { from: 69, to: 72 },
    { from: 120, to: 125 },
    { from: 159, to: 161 }
  ],

  winds: [
    { from: 47, to: 62, dir: -1, force: 105 },
    { from: 100, to: 114, dir: 1, force: 90 },
    { from: 131, to: 152, dir: -1, force: 115 }
  ],

  creatures: [
    { type: 'dhub', from: 67, to: 74 },
    { type: 'dhub', from: 157, to: 166 },
    { type: 'dhub', from: 86, to: 94 }
  ],

  // حبات الفقع: الأولى على الطريق، والثانية والثالثة اختيارية
  relics: [
    { col: 41, row: 12 },   // أساسي
    { col: 81, row: 4 },    // اختياري: فوق اللوح العالي
    { col: 122, row: 13 }   // اختياري ومخاطرة: وسط الرمال المتحركة
  ],

  coins: [
    { col: 3,   row: 13, n: 4 },
    { col: 11,  row: 12, n: 3 },
    { col: 18,  row: 8,  n: 4 },
    { col: 27,  row: 12, n: 3 },
    { col: 32,  row: 11, n: 4 },
    { col: 43,  row: 10, n: 3 },
    { col: 48,  row: 9,  n: 4 },
    { col: 54,  row: 8,  n: 2 },
    { col: 58,  row: 10,  n: 3 },
    { col: 68,  row: 13, n: 3 },
    { col: 76,  row: 10, n: 3 },
    { col: 86,  row: 12, n: 4 },
    { col: 97,  row: 10, n: 3 },
    { col: 105, row: 8,  n: 3 },
    { col: 110, row: 10,  n: 3 },
    { col: 127, row: 11, n: 3 },
    { col: 132, row: 8,  n: 4 },
    { col: 142, row: 6,  n: 3 },
    { col: 147, row: 10,  n: 3 },
    { col: 158, row: 13, n: 3 },
    { col: 172, row: 12, n: 4 }
  ],

  // قِرَب ماء (قلب إضافي): قبل نقطة الحفظ، وبعدها، وقبل الفجوة الأخيرة — على مستوى اللاعب
  dates: [
    { col: 64,  row: 11 },
    { col: 113, row: 10 },
    { col: 151, row: 10 }
  ],
  goldenDates: [],

  spikes: [
    { col: 25, len: 1 },
    { col: 45, len: 1 },
    { col: 77, len: 1 },
    { col: 98, len: 1 },
    { col: 117, len: 1 },
    { col: 134, len: 2 },
    { col: 155, len: 1 }
  ],

  enemies: [
    { col: 12 },
    { col: 21 },
    { col: 40 },
    { col: 60 },
    { col: 83 },
    { col: 102 },
    { col: 112 },
    { col: 129 },
    { col: 149 },
    { col: 164 },
    { col: 176 }
  ],

  palms: [],
  houses: [],
  decor: [
    { col: 5, key: 'dh_arta' },
    { col: 16, key: 'dh_ghada' },
    { col: 29, key: 'dh_arta' },
    { col: 44, key: 'dh_ghada' },
    { col: 65, key: 'dh_arta' },
    { col: 88, key: 'dh_tent' },
    { col: 98.5, key: 'dh_arta' },
    { col: 116, key: 'dh_ghada' },
    { col: 128.5, key: 'dh_arta' },
    { col: 154, key: 'dh_ghada' },
    { col: 168.5, key: 'dh_arta' },
    { col: 178, key: 'dh_tent' }
  ],

  start: { col: 2 },
  checkpoint: { col: 91 },
  finish: { col: 184 }
};
