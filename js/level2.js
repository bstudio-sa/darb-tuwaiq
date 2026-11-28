/*
  المرحلة الثانية: حافة طويق (عالم الرياض ونجد)
  ------------------------------------------------------------
  تبدأ من حيث انتهت واحة النخيل (نخيل وبيوت طين)، ثم تتحول تدريجيًا إلى جروف طويق الجيرية.
  نفس نظام الإحداثيات بالبلاطات (32 بكسل). سطح الأرض العادي على الصف 14.
  هوية العالم (الرسومات والكائنات وحجر طويق والموسيقى) في js/themes/tuwaiq.js.
*/
window.SA = window.SA || {};
SA.Levels = SA.Levels || {};

SA.Levels.level2 = {
  id: 'level2',
  name: 'حافة طويق',
  theme: 'tuwaiq',
  winTitle: 'أحسنت! عبرت حافة طويق',
  width: 168,

  // انتقال الخلفية من الواحة إلى الجروف بين هذين العمودين
  transition: { from: 'oasis', fromCol: 16, toCol: 38 },
  // بلاطات الواحة في البداية، ثم رمل فوق صخر، ثم الحجر الجيري
  tileZones: [
    { from: 0, to: 21, top: 't_sand', fill: 't_dirt', block: 't_brick' },
    { from: 22, to: 27, top: 'tw_mix' }
  ],

  ground: [
    { from: 0,   to: 15,  top: 14 },
    // شق 16–17
    { from: 18,  to: 29,  top: 14 },
    { from: 30,  to: 36,  top: 13 },
    { from: 37,  to: 44,  top: 11 }, // صعود أول على الجرف
    // شق 45–47
    { from: 48,  to: 56,  top: 11 },
    // شق واسع 57–64 فوقه حواف هشّة
    { from: 65,  to: 74,  top: 12 },
    // شق 75–76
    { from: 77,  to: 90,  top: 14 }, // وادٍ في المنتصف (نقطة الحفظ)
    { from: 91,  to: 96,  top: 12 },
    { from: 97,  to: 102, top: 10 }, // هضبة عالية
    // فجوة كبيرة 103–109 فيها منصة صخرية تطلع وتنزل
    { from: 110, to: 120, top: 11 },
    // شق 121–123
    { from: 124, to: 134, top: 13 }, // ممر الصخور المتساقطة
    { from: 135, to: 140, top: 11 },
    // جسر صخري طبيعي 141–144
    { from: 145, to: 152, top: 12 },
    { from: 153, to: 167, top: 14 }
  ],

  blocks: [
    { col: 7,   row: 11, len: 3 },  // طوب طيني (آخر الواحة)
    { col: 33,  row: 10, len: 2 },
    { col: 99,  row: 6,  len: 3 },  // المسار الاختياري العلوي
    { col: 104, row: 4,  len: 3 },
    { col: 127, row: 8,  len: 3 },  // حافة اختيارية فوق ممر الصخور
    { col: 141, row: 11, len: 4 },  // الجسر الطبيعي
    { col: 158, row: 11, len: 2 }
  ],

  movers: [
    { axis: 'y', col: 104, fromRow: 13, toRow: 9, len: 3, speed: 55 }
  ],

  crumbles: [
    { col: 58, row: 11, len: 2 },
    { col: 61, row: 10, len: 2 }
  ],

  rocks: [
    { col: 41 },
    { col: 70 },
    { col: 126 },
    { col: 130 },
    { col: 133 }
  ],

  creatures: [
    { type: 'ibex', from: 83, to: 90 },
    { type: 'ibex', from: 111, to: 119 }
  ],

  // أحجار طويق: الأول على المسار الأساسي، والثاني والثالث في مسارات اختيارية
  relics: [
    { col: 52, row: 10 },   // أساسي: على الطريق فوق الهضبة
    { col: 105, row: 2 },   // اختياري: أعلى الطريق العلوي (قفزة مزدوجة)
    { col: 128, row: 6 }    // اختياري: فوق الحافة العالية في ممر الصخور
  ],

  coins: [
    { col: 3,   row: 12, n: 4 },
    { col: 7,   row: 9,  n: 3 },
    { col: 16,  row: 11, n: 2 },
    { col: 21,  row: 12, n: 4 },
    { col: 31,  row: 11, n: 3 },
    { col: 38,  row: 9,  n: 4 },
    { col: 45,  row: 8,  n: 3 },
    { col: 49,  row: 9,  n: 3 },
    { col: 58,  row: 8,  n: 2 },
    { col: 61,  row: 7,  n: 2 },
    { col: 66,  row: 10, n: 4 },
    { col: 75,  row: 10, n: 2 },
    { col: 79,  row: 12, n: 4 },
    { col: 92,  row: 10, n: 3 },
    { col: 98,  row: 8,  n: 3 },
    { col: 99,  row: 4,  n: 3 },
    { col: 107, row: 7,  n: 2 },
    { col: 112, row: 9,  n: 4 },
    { col: 121, row: 8,  n: 3 },
    { col: 125, row: 11, n: 2 },
    { col: 131, row: 11, n: 3 },
    { col: 136, row: 9,  n: 3 },
    { col: 141, row: 9,  n: 4 },
    { col: 146, row: 10, n: 3 },
    { col: 154, row: 12, n: 4 }
  ],

  // تمرة واحدة فقط في جزء الواحة (آخر ما تبقى من النخيل)
  dates: [
    { col: 8, row: 8 }
  ],
  goldenDates: [],

  spikes: [
    { col: 34, len: 2 },
    { col: 87, len: 2 },
    { col: 116, len: 1 },
    { col: 149, len: 1 }
  ],

  enemies: [
    { col: 25 },
    { col: 42 },
    { col: 71 },
    { col: 94 },
    { col: 160 }
  ],

  palms: [2, 5, 12, 19],
  houses: [
    { col: 13.5, type: 'house' }
  ],
  // زينة العالم: { col, key, row? (افتراضي: على سطح الأرض), depth? }
  decor: [
    { col: 24, key: 'tw_acacia' },
    { col: 28, key: 'tw_boulder' },
    { col: 50, key: 'tw_acacia' },
    { col: 68, key: 'tw_boulder' },
    { col: 80, key: 'tw_acacia' },
    { col: 89, key: 'tw_boulder' },
    { col: 114, key: 'tw_acacia' },
    { col: 138, key: 'tw_acacia' },
    { col: 141, row: 12, key: 'tw_bridge', ox: 0, oy: 0, under: true },
    { col: 151, key: 'tw_boulder' },
    { col: 156, key: 'tw_acacia' }
  ],

  start: { col: 3 },
  checkpoint: { col: 82 },
  finish: { col: 163 }
};
