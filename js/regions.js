/*
  بيانات «خريطة المملكة» — منفصلة عن كود الواجهة (js/map.js)
  ------------------------------------------------------------
  - order: ترتيب الرحلة. المناطق تُفتح بهذا الترتيب كلما فاز اللاعب بالمرحلة المرتبطة بها.
  - levelId: المرحلة القابلة للعب في هذه المنطقة (من SA.Levels). null = لم تُنفّذ بعد، فتبقى مقفلة («قريبًا»).
  - code: رمز المنطقة في js/map-geo.js (ISO 3166-2). الحدود الجغرافية من بيانات Natural Earth.
  - map: ألوان المنطقة على الخريطة وزخرفتها (palm نخيل | dune كثبان | mount جبال | tree أشجار | rock صخور | olive زيتون).
  - thumb: المشهد المصغّر في بطاقة المنطقة.
  - label: مكان اسم المنطقة حول علامتها (bottom | top | left | right).

  لإضافة مرحلة جديدة لمنطقة: أنشئي ملف المرحلة (انظري README ← إضافة مرحلة جديدة)،
  ثم ضعي اسمها في levelId للمنطقة، وأضيفيها إلى SA.LEVEL_ORDER بنفس ترتيب الرحلة.
*/
window.SA = window.SA || {};

SA.Regions = {
  order: ['riyadh', 'makkah', 'madinah', 'asir', 'jazan', 'qassim', 'hail', 'tabuk', 'jouf', 'eastern', 'najran', 'northern', 'bahah'],

  list: {
    riyadh: {
      code: 'SA-01', name: 'منطقة الرياض ونجد', short: 'الرياض ونجد', levelId: 'level1', label: 'bottom',
      desc: 'قلب نجد: كثبان ذهبية وواحات نخيل، وجبال طويق تمتد شامخة بين القرى الطينية.',
      map: { fill: '#e6b964', dark: '#c4954a', decor: 'palm' },
      thumb: { sky: ['#8fd0ee', '#f6e3b0'], far: { type: 'cliff', color: '#c98f52' }, ground: '#e0b066', props: ['palm', 'house', 'palm'] }
    },
    makkah: {
      code: 'SA-02', name: 'منطقة مكة المكرمة', short: 'مكة المكرمة', levelId: null, label: 'left',
      desc: 'جبال السروات الشاهقة تنحدر إلى سهول تهامة وشواطئ البحر الأحمر المرجانية.',
      map: { fill: '#d39a62', dark: '#a8703f', decor: 'mount' },
      thumb: { sky: ['#9fd6f0', '#f3e2c0'], far: { type: 'mountains', color: '#9c6a45' }, ground: '#d9a873', sea: true, props: ['rock', 'palm'] }
    },
    madinah: {
      code: 'SA-03', name: 'منطقة المدينة المنورة', short: 'المدينة المنورة', levelId: null, label: 'left',
      desc: 'نخيل وفير بين الحرّات البركانية السوداء، وسهول خضراء تحيط بها الجبال.',
      map: { fill: '#b9a27a', dark: '#5e4d43', decor: 'rock' },
      thumb: { sky: ['#a6d8ef', '#efe0bf'], far: { type: 'hills', color: '#4e423d' }, ground: '#c7ad80', props: ['palm', 'palm', 'palm'] }
    },
    asir: {
      code: 'SA-14', name: 'منطقة عسير', short: 'عسير', levelId: null, label: 'right',
      desc: 'قمم خضراء يكسوها الضباب، ومدرجات زراعية وقرى حجرية ملوّنة على الجبال.',
      map: { fill: '#7fae5f', dark: '#567f3f', decor: 'tree' },
      thumb: { sky: ['#c9dde6', '#eef2ea'], far: { type: 'mountains', color: '#4f7f45' }, ground: '#79a85a', mist: true, props: ['tree', 'tower', 'tree'] }
    },
    jazan: {
      code: 'SA-09', name: 'منطقة جازان', short: 'جازان', levelId: null, label: 'left',
      desc: 'سهول خصبة ومزارع مانجو، وجزر فرسان الهادئة في البحر الأحمر.',
      map: { fill: '#5fa86a', dark: '#3f7f4c', decor: 'tree' },
      thumb: { sky: ['#8fd3ef', '#e9f4e4'], far: { type: 'hills', color: '#4c8f55' }, ground: '#e7d29a', sea: true, props: ['tree', 'tree'] }
    },
    qassim: {
      code: 'SA-05', name: 'منطقة القصيم', short: 'القصيم', levelId: null, label: 'bottom',
      desc: 'سلة غذاء المملكة: مزارع نخيل واسعة، وأشهر مواسم التمور وأسواقها.',
      map: { fill: '#c7bd6a', dark: '#93893f', decor: 'palm' },
      thumb: { sky: ['#94d2ee', '#f4e6b8'], far: { type: 'dunes', color: '#d8b36a' }, ground: '#b9b264', props: ['palm', 'palm', 'palm', 'palm'] }
    },
    hail: {
      code: 'SA-06', name: 'منطقة حائل', short: 'حائل', levelId: null, label: 'top',
      desc: 'جبال أجا وسلمى الجرانيتية، ونقوش صخرية قديمة، وبوابة صحراء النفود.',
      map: { fill: '#c98a5c', dark: '#9a5f3a', decor: 'mount' },
      thumb: { sky: ['#98d2ec', '#f2dcb6'], far: { type: 'mountains', color: '#a85f3f' }, ground: '#e3b27a', props: ['rock', 'palm'] }
    },
    tabuk: {
      code: 'SA-07', name: 'منطقة تبوك', short: 'تبوك', levelId: null, label: 'bottom',
      desc: 'جبال حسمى الحمراء وأودية رملية، وقمم قد يزورها الثلج شتاءً، وساحل البحر الأحمر.',
      map: { fill: '#d98d62', dark: '#a85f3c', decor: 'mount' },
      thumb: { sky: ['#a9dcf2', '#f4e2c8'], far: { type: 'mountains', color: '#b55e3c' }, ground: '#e7a873', snow: true, props: ['rock'] }
    },
    jouf: {
      code: 'SA-12', name: 'منطقة الجوف', short: 'الجوف', levelId: null, label: 'bottom',
      desc: 'بساتين زيتون ممتدة، وقلعة مارد التاريخية في دومة الجندل.',
      map: { fill: '#b3b273', dark: '#7f7f4a', decor: 'olive' },
      thumb: { sky: ['#a0d6ee', '#eee7c4'], far: { type: 'hills', color: '#a99a6a' }, ground: '#bdb67a', props: ['olive', 'fort', 'olive'] }
    },
    eastern: {
      code: 'SA-04', name: 'المنطقة الشرقية', short: 'الشرقية', levelId: null, label: 'bottom',
      desc: 'شواطئ الخليج العربي، وواحة الأحساء من أكبر واحات النخيل في العالم، ورمال الربع الخالي.',
      map: { fill: '#eac27e', dark: '#c99a54', decor: 'dune' },
      thumb: { sky: ['#8acdea', '#f7ead0'], far: { type: 'dunes', color: '#e0a85c' }, ground: '#efd59c', sea: true, props: ['palm', 'palm'] }
    },
    najran: {
      code: 'SA-10', name: 'منطقة نجران', short: 'نجران', levelId: null, label: 'bottom',
      desc: 'بيوت طينية شاهقة ومزارع حمضيات في الوادي، على حافة الربع الخالي.',
      map: { fill: '#dba35c', dark: '#b07a3c', decor: 'dune' },
      thumb: { sky: ['#93d0ec', '#f4e1bb'], far: { type: 'mountains', color: '#a8774b' }, ground: '#dcae6e', props: ['tower', 'tree', 'tower'] }
    },
    northern: {
      code: 'SA-08', name: 'منطقة الحدود الشمالية', short: 'الحدود الشمالية', levelId: null, label: 'bottom',
      desc: 'سهول وهضاب واسعة، ومراعٍ ربيعية تمتد على طول الحدود الشمالية.',
      map: { fill: '#cfc38f', dark: '#9f9363', decor: 'rock' },
      thumb: { sky: ['#a2d6ee', '#efe9cc'], far: { type: 'plains', color: '#b6a878' }, ground: '#c9c08a', props: ['rock', 'tree'] }
    },
    bahah: {
      code: 'SA-11', name: 'منطقة الباحة', short: 'الباحة', levelId: null, label: 'left',
      desc: 'غابات عرعر كثيفة على قمم السروات، وقرى حجرية أثرية معلّقة فوق الأودية مثل قرية ذي عين.',
      map: { fill: '#8fb066', dark: '#62853f', decor: 'tree' },
      thumb: { sky: ['#bcd9e6', '#edf1e6'], far: { type: 'mountains', color: '#5f8a4a' }, ground: '#8fae6a', mist: true, props: ['tree', 'tower', 'tree'] }
    }
  },

  // مناطق تظهر على الخريطة بدون علامة مرحلة (فارغة الآن: كل مناطق المملكة الـ13 لها علامات)
  extra: {}
};
