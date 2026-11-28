/*
  المرحلة الثالثة: حي الطريف (عالم الرياض ونجد)
  ------------------------------------------------------------
  بعد الجروف ننزل للدرعية التاريخية: التنقل بين أسطح البيوت الطينية والأزقة، الصعود على
  أخشاب الأثل البارزة من الجدران، طوب يتساقط من الشرفات، حواف أسطح متهالكة،
  وساقيات ماء بين البيوت (الحفر). الأزقة على الصف 14، والأسطح أعلى.
  هوية العالم في js/themes/turaif.js
*/
window.SA = window.SA || {};
SA.Levels = SA.Levels || {};

SA.Levels.level3 = {
  id: 'level3',
  name: 'حي الطريف',
  theme: 'turaif',
  winTitle: 'أحسنت! وصلت قصر سلوى في الطريف',
  width: 176,

  ground: [
    { from: 0,   to: 10,  top: 14 },  // مدخل الحي ونخيل وادي حنيفة
    { from: 11,  to: 17,  top: 10 },  // بيت (صعود بأخشاب الأثل)
    { from: 18,  to: 20,  top: 14 },  // زقاق
    { from: 21,  to: 28,  top: 9 },   // سطح أعلى
    { from: 29,  to: 31,  top: 14 },
    // ساقية 32–33
    { from: 34,  to: 36,  top: 14 },
    { from: 37,  to: 43,  top: 11 },
    { from: 44,  to: 47,  top: 13 },  // فناء
    { from: 48,  to: 55,  top: 8 },   // قصر عالٍ
    { from: 56,  to: 60,  top: 14 },  // زقاق
    // ساقية واسعة 61–67 (خشبة متحركة)
    { from: 68,  to: 75,  top: 10 },  // سطح تتساقط عليه الطوب
    { from: 76,  to: 92,  top: 14 },  // الساحة (نقطة الحفظ)
    { from: 93,  to: 99,  top: 11 },
    // سطح متهالك 100–104
    { from: 105, to: 112, top: 9 },   // قصر
    { from: 113, to: 116, top: 14 },
    { from: 117, to: 124, top: 12 },
    // ساقية 125–127
    { from: 128, to: 136, top: 10 },
    { from: 137, to: 141, top: 14 },
    { from: 142, to: 149, top: 9 },   // برج (صعود بالأخشاب)
    { from: 150, to: 156, top: 11 },
    { from: 157, to: 175, top: 14 }   // ساحة قصر سلوى
  ],

  blocks: [
    { col: 108, row: 4, len: 3 },     // فوق القصر: المسار الاختياري العلوي
    { col: 152, row: 8, len: 2 }
  ],

  // أخشاب الأثل البارزة (يُقفز إليها من تحت)
  beams: [
    { col: 8,   row: 12, len: 2 },
    { col: 45,  row: 11, len: 2 },
    { col: 46,  row: 9,  len: 2 },
    { col: 85,  row: 11, len: 2 },    // سلّم أخشاب اختياري فوق الساحة
    { col: 88,  row: 9,  len: 2 },
    { col: 91,  row: 7,  len: 2 },
    { col: 106, row: 6,  len: 2 },
    { col: 139, row: 12, len: 2 },
    { col: 140, row: 10, len: 2 }
  ],

  movers: [
    { fromCol: 61, toCol: 65, row: 12, len: 3, speed: 75 }
  ],

  crumbles: [
    { col: 100, row: 11, len: 2 },
    { col: 103, row: 10, len: 2 }
  ],

  // طوب طيني يتساقط من الشرفات
  rocks: [
    { col: 70 },
    { col: 73 },
    { col: 119 },
    { col: 131 },
    { col: 134 }
  ],

  // دلال القهوة: الأولى على الطريق، والثانية والثالثة في مسارات اختيارية
  relics: [
    { col: 25, row: 8 },    // أساسي: على السطح العالي
    { col: 92, row: 5 },    // اختياري: أعلى سلّم الأخشاب فوق الساحة
    { col: 109, row: 2 }    // اختياري: فوق القصر (أخشاب + قفزة مزدوجة)
  ],

  coins: [
    { col: 3,   row: 12, n: 4 },
    { col: 12,  row: 8,  n: 4 },
    { col: 18,  row: 7,  n: 3 },
    { col: 22,  row: 7,  n: 2 },
    { col: 29,  row: 12, n: 3 },
    { col: 32,  row: 11, n: 2 },
    { col: 38,  row: 9,  n: 4 },
    { col: 49,  row: 6,  n: 4 },
    { col: 57,  row: 12, n: 3 },
    { col: 62,  row: 10, n: 3 },
    { col: 69,  row: 8,  n: 4 },
    { col: 78,  row: 12, n: 4 },
    { col: 86,  row: 9,  n: 2 },
    { col: 94,  row: 9,  n: 3 },
    { col: 101, row: 9,  n: 3 },
    { col: 113, row: 12, n: 3 },
    { col: 118, row: 10, n: 4 },
    { col: 126, row: 10, n: 2 },
    { col: 130, row: 8,  n: 3 },
    { col: 143, row: 7,  n: 4 },
    { col: 151, row: 9,  n: 3 },
    { col: 159, row: 12, n: 4 }
  ],

  dates: [
    { col: 52, row: 6 }
  ],
  goldenDates: [],

  spikes: [
    { col: 30, len: 1 },
    { col: 59, len: 1 },
    { col: 81, len: 2 },
    { col: 122, len: 1 },
    { col: 147, len: 1 }
  ],

  enemies: [
    { col: 6 },
    { col: 26 },
    { col: 40 },
    { col: 79 },
    { col: 89 },
    { col: 97 },
    { col: 121 },
    { col: 133 },
    { col: 154 },
    { col: 165 }
  ],

  palms: [2, 5, 58, 115, 139],
  houses: [],
  decor: [
    { col: 14, key: 'tf_window', row: 12.5, depth: 1.5 },
    { col: 24.5, key: 'tf_window', row: 11.5, depth: 1.5 },
    { col: 40, key: 'tf_window', row: 13, depth: 1.5 },
    { col: 51.5, key: 'tf_window', row: 10.5, depth: 1.5 },
    { col: 52, key: 'tf_window', row: 13, depth: 1.5 },
    { col: 72, key: 'tf_window', row: 12.5, depth: 1.5 },
    { col: 96, key: 'tf_window', row: 13, depth: 1.5 },
    { col: 109, key: 'tf_window', row: 11.5, depth: 1.5 },
    { col: 121, key: 'tf_window', row: 13.5, depth: 1.5 },
    { col: 132, key: 'tf_window', row: 12.5, depth: 1.5 },
    { col: 146, key: 'tf_window', row: 11.5, depth: 1.5 },
    { col: 153.5, key: 'tf_window', row: 13, depth: 1.5 },
    { col: 9.5, key: 'tf_door', row: 14 },
    { col: 19, key: 'tf_jar' },
    { col: 30.5, key: 'tf_door' },
    { col: 44.5, key: 'tf_jar' },
    { col: 57.5, key: 'tf_door' },
    { col: 77, key: 'tf_jar' },
    { col: 90.5, key: 'tf_door' },
    { col: 114.5, key: 'tf_door' },
    { col: 138, key: 'tf_jar' },
    { col: 160, key: 'tf_jar' },
    { col: 162.5, key: 'tf_door' }
  ],

  start: { col: 2 },
  checkpoint: { col: 84 },
  finish: { col: 170 }
};
