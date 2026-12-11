/*
  بيانات العوالم والمراحل — منفصلة تمامًا عن الواجهات
  ------------------------------------------------------------
  كل منطقة في خريطة المملكة (js/regions.js) = عالم مستقل له 3 إلى 5 مراحل.
  - id: رقم المرحلة الثابت (لا يتغير أبدًا؛ عليه يُحفظ التقدم).
  - levelId: ملف المرحلة القابل للعب (SA.Levels). null = «قادمة»: تظهر مقفلة ولا يمكن دخولها.
  - scene: مشهدها المصغّر (يُرسم بكود Pixel Art في js/scenes-art.js) من عناصر بيئتها الحقيقية فقط.

  ترتيب الرحلة: مراحل العالم بالترتيب، ثم العالم التالي في SA.Regions.order.
  المرحلة تُفتح عند إكمال التي قبلها، والمرحلة «القادمة» توقف التقدم حتى تُبنى.

  لإضافة مرحلة قابلة للعب: أنشئي ملفها (مثل js/level2.js) ثم ضعي levelId: 'level2' في المرحلة المطلوبة هنا.
  لإضافة مرحلة جديدة لعالم: أضيفي عنصرًا في stages بـ id جديد.
*/
window.SA = window.SA || {};

SA.WorldsData = {
  riyadh: {
    tagline: 'بيوت الطين والصحراء والنخيل',
    stages: [
      { id: 'riyadh-1', name: 'واحة النخيل', levelId: 'level1',
        desc: 'أول الرحلة: واحة نخيل وبيوت طينية تحت حافة طويق.',
        scene: { sky: ['#8fd0ee', '#f6e3b0'], far: { type: 'cliff', color: '#c98f52' }, ground: '#e0b066', props: ['palm', 'mudhouse', 'palm'] } },
      { id: 'riyadh-2', name: 'حافة طويق', levelId: 'level2',
        desc: 'جرف طويق الشاهق يمتد مئات الكيلومترات فوق الصحراء.',
        scene: { sky: ['#8acdea', '#f3dcaa'], far: { type: 'cliff', color: '#b67a45' }, ground: '#dca45e', props: ['rock', 'tree'] } },
      { id: 'riyadh-3', name: 'حي الطريف', levelId: 'level3',
        desc: 'أزقة طينية وقصور نجدية في الدرعية التاريخية.',
        scene: { sky: ['#94d2ee', '#f6e6be'], far: { type: 'plains', color: '#c9a06a' }, ground: '#d8ad70', props: ['mudhouse', 'mudhouse', 'palm'] } },
      { id: 'riyadh-4', name: 'رمال الدهناء', levelId: 'level4',
        desc: 'عروق رملية حمراء تقطع نجد من الشمال إلى الجنوب.',
        scene: { sky: ['#8ccdea', '#f7e0b4'], far: { type: 'dunes', color: '#d9874a' }, ground: '#e8a868', props: ['tent'] } }
    ]
  },
  makkah: {
    tagline: 'الورد والجبال والبحر الأحمر: الطائف، مكة، جدة، القنفذة',
    dests: {
      taif:      { name: 'الطائف', note: 'الورد والجبال والبساتين' },
      makkah:    { name: 'مكة المكرمة', note: 'الجبال والدروب القديمة' },
      jeddah:    { name: 'جدة', note: 'البلد والبحر الأحمر' },
      qunfudhah: { name: 'القنفذة', note: 'الساحل والمانجروف' }
    },
    stages: [
      { id: 'makkah-taif-1', dest: 'taif', name: 'حقول الورد', levelId: 'level14',
        desc: 'مدرجات الورد الطائفي وبتلات تتطاير مع الريح.',
        scene: { sky: ['#a8d8ee', '#f4e6ea'], far: { type: 'mountains', color: '#6f9a6a' }, ground: '#4f8a42', terraces: true, props: ['rose', 'rose', 'rose'] } },
      { id: 'makkah-taif-2', dest: 'taif', name: 'جبال الهدا', levelId: 'level15',
        desc: 'قمم شاهقة وضباب وتلفريك، وقرود بابون على المرتفعات.',
        scene: { sky: ['#b8d4e6', '#f2f4f4'], far: { type: 'mountains', color: '#5f6e72' }, ground: '#6e6a66', mist: true, props: ['rock', 'juniper'] } },
      { id: 'makkah-taif-3', dest: 'taif', name: 'بساتين الشفا', levelId: 'level16',
        desc: 'رمان وعنب وتين على مدرجات حجرية، وقنوات ري.',
        scene: { sky: ['#cde0ea', '#eef0e6'], far: { type: 'mountains', color: '#66765a' }, ground: '#6a8a4a', mist: true, terraces: true, props: ['tree', 'stonehouse', 'tree'] } },
      { id: 'makkah-makkah-1', dest: 'makkah', name: 'دروب مكة', levelId: 'level17',
        desc: 'جبال جرانيتية وأودية ودرج حجري وبيوت حجازية قديمة.',
        scene: { sky: ['#b4d2e6', '#f2dcb8'], far: { type: 'mountains', color: '#5a4c44' }, ground: '#8a7462', props: ['coralhouse', 'rock'] } },
      { id: 'makkah-jeddah-1', dest: 'jeddah', name: 'جدة البلد', levelId: 'level18',
        desc: 'بيوت الحجر المنقبي ورواشينها الملونة وأسواقها.',
        scene: { sky: ['#a8d0ea', '#f6e6c8'], far: { type: 'plains', color: '#d8d0bc' }, ground: '#c8b898', props: ['coralhouse', 'coralhouse', 'coralhouse'] } },
      { id: 'makkah-jeddah-2', dest: 'jeddah', name: 'عروس البحر الأحمر', levelId: 'level19',
        desc: 'الكورنيش والنافورة، وشعاب مرجانية تحت الماء.',
        scene: { sky: ['#8ccaf0', '#e8f4f6'], far: { type: 'island', color: '#d8c88a' }, ground: '#d8c8a8', water: 'sea', props: ['palm', 'dhow'] } },
      { id: 'makkah-qunfudhah-1', dest: 'qunfudhah', name: 'ساحل القنفذة', levelId: 'level20',
        desc: 'مد وجزر ومانجروف وجزر صغيرة وغروب.',
        scene: { sky: ['#f08a4a', '#f8d890'], far: { type: 'island', color: '#d8c88a' }, ground: '#d8c088', water: 'sea', props: ['mangrove', 'mangrove', 'dhow'] } }
    ]
  },
  madinah: {
    tagline: 'النخيل والحرّات والعُلا والبحر: المدينة المنورة، العُلا، ينبع',
    // وجهات العالم؛ يمكن إضافة وجهات لاحقًا (مثل بدر وخيبر) بإضافتها هنا وإضافة مراحلها بمعرّفات جديدة
    dests: {
      madinah: { name: 'المدينة المنورة', note: 'النخيل والحرّات' },
      alula:   { name: 'العُلا', note: 'الصخور والآثار' },
      yanbu:   { name: 'ينبع', note: 'التاريخ والبحر' }
    },
    stages: [
      { id: 'madinah-madinah-1', dest: 'madinah', name: 'بساتين العجوة', levelId: 'level21',
        desc: 'مزارع نخيل وآبار وبوابات ري تغيّر مسار المياه.',
        scene: { sky: ['#b8d8ec', '#ece2c8'], far: { type: 'mountains', color: '#6a5c54' }, ground: '#5f8a3e', props: ['palm', 'palm', 'palm'] } },
      { id: 'madinah-madinah-2', dest: 'madinah', name: 'الحرّة البركانية', levelId: 'level22',
        desc: 'صخور بازلتية سوداء ومخاريط خامدة وصخور تُدفع.',
        scene: { sky: ['#a8d0ea', '#f2e6c8'], far: { type: 'hills', color: '#2a262c' }, ground: '#3a3640', props: ['rock', 'rock'] } },
      { id: 'madinah-alula-1', dest: 'alula', name: 'جبل الفيل', levelId: 'level23',
        desc: 'جبل الفيل مع الغروب، ومنصات متوازنة وشقوق ضيقة.',
        scene: { sky: ['#c8789a', '#fad890'], far: { type: 'mesas', color: '#a85a44' }, ground: '#e8b868', props: ['arch', 'rock'] } },
      { id: 'madinah-alula-2', dest: 'alula', name: 'أسرار الحِجر', levelId: 'level24',
        desc: 'واجهات منحوتة تُحترم، وأحجار رموز تفتح الممرات.',
        scene: { sky: ['#b4d4ea', '#f2d6a8'], far: { type: 'mesas', color: '#c47a4e' }, ground: '#ecc888', props: ['tomb', 'rock'] } },
      { id: 'madinah-yanbu-1', dest: 'yanbu', name: 'ينبع التاريخية', levelId: 'level25',
        desc: 'أزقة مسائية وفوانيس تضيء ممرات فوق الماء.',
        scene: { sky: ['#6a4a7a', '#f4a868'], far: { type: 'plains', color: '#c8bca4' }, ground: '#a89a80', water: 'sea', props: ['coralhouse', 'dhow'] } },
      { id: 'madinah-yanbu-2', dest: 'yanbu', name: 'أعماق ينبع', levelId: 'level26',
        desc: 'غوص بين الشعاب والتيارات والسلاحف.',
        scene: { sky: ['#8ad0f0', '#dff4f8'], far: { type: 'island', color: '#e8d8a8' }, ground: '#e8d8a8', water: 'sea', props: ['dhow'] } }
    ]
  },
  asir: {
    tagline: 'الجبال والقرى الحجرية والمدرجات',
    stages: [
      { id: 'asir-1', name: 'المدرجات الزراعية', levelId: null,
        desc: 'مدرجات خضراء منحوتة في سفوح الجبال.',
        scene: { sky: ['#c9dde6', '#eef2ea'], far: { type: 'mountains', color: '#4f7f45' }, ground: '#79a85a', terraces: true, props: ['juniper', 'stonehouse'] } },
      { id: 'asir-2', name: 'رجال ألمع', levelId: null,
        desc: 'قرية حجرية متعددة الطوابق بنوافذ ملوّنة في وادٍ أخضر.',
        scene: { sky: ['#bfdbe8', '#eef2ea'], far: { type: 'mountains', color: '#5d7a4a' }, ground: '#7aa35c', props: ['stonehouse', 'stonehouse', 'juniper'] } },
      { id: 'asir-3', name: 'قمم السودة', levelId: null,
        desc: 'أعلى قمم المملكة، وضباب يغطي غابات العرعر.',
        scene: { sky: ['#d3e1e8', '#f1f4f0'], far: { type: 'mountains', color: '#4a6e44' }, ground: '#6f9a55', mist: true, props: ['juniper', 'juniper', 'juniper'] } }
    ]
  },
  jazan: {
    tagline: 'الجزر والسواحل والمزارع',
    stages: [
      { id: 'jazan-1', name: 'مزارع المانجو', levelId: null,
        desc: 'مزارع مانجو وخضرة في سهول جازان الخصبة.',
        scene: { sky: ['#8fd3ef', '#e9f4e4'], far: { type: 'hills', color: '#4c8f55' }, ground: '#7fae5a', props: ['mango', 'mango', 'mango'] } },
      { id: 'jazan-2', name: 'ساحل جازان', levelId: null,
        desc: 'شواطئ دافئة وأشجار شورى تنمو في المياه.',
        scene: { sky: ['#8bd2ef', '#eef4e6'], far: { type: 'plains', color: '#cfc08e' }, ground: '#e7d29a', water: 'sea', props: ['mangrove', 'mangrove'] } },
      { id: 'jazan-3', name: 'جزر فرسان', levelId: null,
        desc: 'أرخبيل في البحر الأحمر بشواطئ بيضاء وشعاب.',
        scene: { sky: ['#86cfee', '#f0f6ee'], far: { type: 'island', color: '#d9c48e' }, ground: '#3f86b0', water: 'open', props: ['dhow'] } },
      { id: 'jazan-4', name: 'جبال فيفاء', levelId: null,
        desc: 'بيوت على قمم شاهقة ومدرجات خضراء بين الغيوم.',
        scene: { sky: ['#c5dde7', '#eef3ec'], far: { type: 'mountains', color: '#4f8550' }, ground: '#6fa25a', terraces: true, mist: true, props: ['stonehouse', 'mango'] } }
    ]
  },
  qassim: {
    tagline: 'مزارع النخيل ومواسم التمور',
    stages: [
      { id: 'qassim-1', name: 'مزارع النخيل', levelId: null,
        desc: 'صفوف نخيل لا نهاية لها في سلة غذاء المملكة.',
        scene: { sky: ['#94d2ee', '#f4e6b8'], far: { type: 'dunes', color: '#d8b36a' }, ground: '#b9b264', props: ['palm', 'palm', 'palm', 'palm'] } },
      { id: 'qassim-2', name: 'سوق التمور', levelId: null,
        desc: 'موسم التمور وأسواقها العامرة بالأصناف.',
        scene: { sky: ['#98d2ec', '#f5e4bc'], far: { type: 'plains', color: '#c9a77a' }, ground: '#dcb47c', props: ['datestall', 'palm', 'datestall'] } },
      { id: 'qassim-3', name: 'بيوت عنيزة الطينية', levelId: null,
        desc: 'حارات طينية تراثية وأبواب خشبية منقوشة.',
        scene: { sky: ['#93d0ec', '#f4e1b8'], far: { type: 'dunes', color: '#d3a866' }, ground: '#d7ad74', props: ['mudhouse', 'palm', 'mudhouse'] } }
    ]
  },
  hail: {
    tagline: 'جبال أجا وسلمى ونقوش جبّة',
    stages: [
      { id: 'hail-1', name: 'جبال أجا', levelId: null,
        desc: 'كتل جرانيتية حمراء ضخمة تحرس مدينة حائل.',
        scene: { sky: ['#98d2ec', '#f2dcb6'], far: { type: 'mountains', color: '#a85f3f' }, ground: '#e3b27a', props: ['rock', 'palm'] } },
      { id: 'hail-2', name: 'نقوش جبّة', levelId: null,
        desc: 'رسوم صخرية عمرها آلاف السنين لجمال وصيّادين.',
        scene: { sky: ['#9ad3ec', '#f4e0b8'], far: { type: 'mesas', color: '#9a5a3c' }, ground: '#e0b27c', props: ['rockart', 'rock'] } },
      { id: 'hail-3', name: 'صحراء النفود', levelId: null,
        desc: 'كثبان حمراء عالية تمتد إلى الأفق.',
        scene: { sky: ['#8ccdea', '#f7dfb2'], far: { type: 'dunes', color: '#d77a45' }, ground: '#e59a60', props: ['tent'] } },
      { id: 'hail-4', name: 'قلعة أعيرف', levelId: null,
        desc: 'قلعة طينية تاريخية على تلّ يطل على حائل.',
        scene: { sky: ['#96d0ec', '#f3dfb8'], far: { type: 'hills', color: '#b07a50' }, ground: '#d9ac76', props: ['fort', 'palm'] } }
    ]
  },
  tabuk: {
    tagline: 'الجبال والتكوينات الصخرية',
    stages: [
      { id: 'tabuk-1', name: 'جبال حسمى', levelId: null,
        desc: 'جبال حمراء من الحجر الرملي في صحراء واسعة.',
        scene: { sky: ['#a9dcf2', '#f4e2c8'], far: { type: 'mesas', color: '#b55e3c' }, ground: '#e7a873', props: ['rock'] } },
      { id: 'tabuk-2', name: 'الأقواس الصخرية', levelId: null,
        desc: 'أقواس وأعمدة نحتتها الرياح عبر آلاف السنين.',
        scene: { sky: ['#a4d9f0', '#f5e2c6'], far: { type: 'plains', color: '#c98a5c' }, ground: '#e9b07c', props: ['arch', 'hoodoo'] } },
      { id: 'tabuk-3', name: 'وادي الديسة', levelId: null,
        desc: 'وادٍ أخضر بين جدران صخرية شاهقة وعيون ماء.',
        scene: { sky: ['#a0d6ef', '#f1e6cc'], far: { type: 'mesas', color: '#a8583a' }, ground: '#c9a272', water: 'spring', props: ['palm', 'palm'] } },
      { id: 'tabuk-4', name: 'ساحل حقل', levelId: null,
        desc: 'جبال تنحدر إلى خليج العقبة بمياهه الصافية.',
        scene: { sky: ['#9fd8f2', '#eef0e6'], far: { type: 'mountains', color: '#a86a4a' }, ground: '#e8cf9e', water: 'sea', props: ['rock'] } },
      { id: 'tabuk-5', name: 'قمة اللوز', levelId: null,
        desc: 'قمة عالية قد يكسوها الثلج في الشتاء.',
        scene: { sky: ['#c3dcea', '#f3f3ee'], far: { type: 'mountains', color: '#8f5a40' }, ground: '#d8b08a', snow: true, props: ['rock'] } }
    ]
  },
  jouf: {
    tagline: 'الزيتون وقلعة مارد',
    stages: [
      { id: 'jouf-1', name: 'بساتين الزيتون', levelId: null,
        desc: 'ملايين أشجار الزيتون في سهول الجوف.',
        scene: { sky: ['#a0d6ee', '#eee7c4'], far: { type: 'hills', color: '#a99a6a' }, ground: '#bdb67a', props: ['olive', 'olive', 'olive'] } },
      { id: 'jouf-2', name: 'قلعة مارد', levelId: null,
        desc: 'قلعة حجرية عتيقة تطل على دومة الجندل.',
        scene: { sky: ['#9cd4ee', '#efe4c2'], far: { type: 'hills', color: '#9a8a62' }, ground: '#c8b07a', props: ['fort', 'palm'] } },
      { id: 'jouf-3', name: 'بحيرة دومة الجندل', levelId: null,
        desc: 'بحيرة واسعة وسط الصحراء تحيط بها المزارع.',
        scene: { sky: ['#9bd4ee', '#eceac8'], far: { type: 'plains', color: '#b6a878' }, ground: '#c2b57e', water: 'lake', props: ['palm', 'olive'] } },
      { id: 'jouf-4', name: 'أعمدة الرجاجيل', levelId: null,
        desc: 'أعمدة حجرية قائمة منذ آلاف السنين قرب سكاكا.',
        scene: { sky: ['#a2d6ee', '#efe6c6'], far: { type: 'plains', color: '#b0a274' }, ground: '#c9b884', props: ['column', 'column', 'column'] } }
    ]
  },
  eastern: {
    tagline: 'البساتين والبحر والواحة: القطيف، الخبر والظهران، الدمام، الأحساء',
    // الوجهات داخل العالم بالترتيب (يمكن إضافة وجهات أو مراحل لاحقًا: أضيفي المرحلة في آخر وجهتها بمعرّف جديد)
    dests: {
      qatif:  { name: 'القطيف', note: 'البساتين والبحر' },
      khobar: { name: 'الخبر والظهران', note: 'الثقافة والبحر' },
      dammam: { name: 'الدمام', note: 'المدينة والميناء' },
      ahsa:   { name: 'الأحساء', note: 'الواحة والتراث' }
    },
    stages: [
      { id: 'eastern-qatif-1', dest: 'qatif', name: 'بساتين القطيف', levelId: 'level5',
        desc: 'بساتين نخيل وليمون ولوز وتوت تسقيها السواقي.',
        scene: { sky: ['#8fd0ee', '#eef4dc'], far: { type: 'plains', color: '#6f9a4a' }, ground: '#b9a46a', props: ['palm', 'tree', 'palm'] } },
      { id: 'eastern-qatif-2', dest: 'qatif', name: 'مرفأ الصيادين', levelId: 'level6',
        desc: 'قوارب الصيد تتمايل على الماء، وأسماك تقفز بين المراسي.',
        scene: { sky: ['#86cdee', '#f2efdc'], far: { type: 'plains', color: '#d9c99a' }, ground: '#e3cf9a', water: 'sea', props: ['dhow', 'palm'] } },
      { id: 'eastern-qatif-3', dest: 'qatif', name: 'أزقة القلعة', levelId: 'level7',
        desc: 'بيوت وأزقة ساحلية قديمة بين البساتين والبحر.',
        scene: { sky: ['#8ccdeb', '#f1e6cc'], far: { type: 'plains', color: '#c7ad7c' }, ground: '#d4b98a', props: ['coralhouse', 'palm'] } },
      { id: 'eastern-khobar-1', dest: 'khobar', name: 'واجهة إثراء', levelId: 'level8',
        desc: 'في الظهران: عمارة إثراء الحديثة بطبقاتها المميزة.',
        scene: { sky: ['#7cc3ea', '#eef3f2'], far: { type: 'plains', color: '#b8a88a' }, ground: '#d8cfb8', props: ['tower', 'palm'] } },
      { id: 'eastern-khobar-2', dest: 'khobar', name: 'كورنيش الخبر', levelId: 'level9',
        desc: 'الواجهة البحرية والشاطئ والمد والجزر.',
        scene: { sky: ['#7fc6ec', '#f3f1e2'], far: { type: 'plains', color: '#cfe3e8' }, ground: '#ecdcae', water: 'sea', props: ['palm', 'dhow'] } },
      { id: 'eastern-dammam-1', dest: 'dammam', name: 'ميناء الدمام', levelId: 'level10',
        desc: 'رافعات الميناء والحاويات والسفن على الأرصفة.',
        scene: { sky: ['#82c4e6', '#ecefe8'], far: { type: 'plains', color: '#9fb2bd' }, ground: '#b9b2a2', water: 'sea', props: ['dhow', 'tower'] } },
      { id: 'eastern-ahsa-1', dest: 'ahsa', name: 'عيون الأحساء', levelId: 'level11',
        desc: 'عيون ماء وجداول تسقي أكبر واحة نخيل في العالم.',
        scene: { sky: ['#8ccfeb', '#f1ead2'], far: { type: 'plains', color: '#86a35e' }, ground: '#b9b673', water: 'spring', props: ['palm', 'palm'] } },
      { id: 'eastern-ahsa-2', dest: 'ahsa', name: 'سوق القيصرية', levelId: 'level12',
        desc: 'سوق تراثي بأقواس ومظلات وبيوت أحسائية قديمة.',
        scene: { sky: ['#8acdea', '#f3e6c8'], far: { type: 'plains', color: '#c9a978' }, ground: '#d9be8e', props: ['datestall', 'mudhouse'] } },
      { id: 'eastern-ahsa-3', dest: 'ahsa', name: 'جبل القارة', levelId: 'level13',
        desc: 'جبل بكهوف باردة وأعمدة وممرات صخرية ضيّقة.',
        scene: { sky: ['#8fcfea', '#f3e6c8'], far: { type: 'mesas', color: '#c8a070' }, ground: '#dcc28e', props: ['cave', 'palm'] } }
    ]
  },
  najran: {
    tagline: 'الأبراج الطينية والوادي',
    stages: [
      { id: 'najran-1', name: 'الأبراج الطينية', levelId: null,
        desc: 'قصور طينية شاهقة بحواف بيضاء مميزة.',
        scene: { sky: ['#93d0ec', '#f4e1bb'], far: { type: 'mountains', color: '#a8774b' }, ground: '#dcae6e', props: ['tower', 'tower', 'palm'] } },
      { id: 'najran-2', name: 'وادي نجران', levelId: null,
        desc: 'وادٍ خصب بمزارع الحمضيات والنخيل.',
        scene: { sky: ['#95d2ee', '#eef0d6'], far: { type: 'mountains', color: '#8f7a52' }, ground: '#9fae66', props: ['tree', 'palm', 'tree'] } },
      { id: 'najran-3', name: 'الأخدود', levelId: null,
        desc: 'آثار مدينة قديمة بأحجار عليها نقوش.',
        scene: { sky: ['#97d1ec', '#f2dfba'], far: { type: 'hills', color: '#a07a52' }, ground: '#d4ab72', props: ['ruin', 'rockart'] } },
      { id: 'najran-4', name: 'حافة الربع الخالي', levelId: null,
        desc: 'حيث تبدأ الرمال الكبرى جنوب شرق نجران.',
        scene: { sky: ['#8ccde9', '#f7e3bb'], far: { type: 'dunes', color: '#df9a50' }, ground: '#e9b676', props: ['tent'] } }
    ]
  },
  northern: {
    tagline: 'السهول والمراعي ودرب زبيدة',
    stages: [
      { id: 'northern-1', name: 'السهول الربيعية', levelId: null,
        desc: 'سهول تكتسي بالعشب والزهور بعد أمطار الشتاء.',
        scene: { sky: ['#a2d6ee', '#efe9cc'], far: { type: 'plains', color: '#9faf70' }, ground: '#b5bf7c', props: ['tent', 'tree'] } },
      { id: 'northern-2', name: 'هضاب الحماد', levelId: null,
        desc: 'هضاب صخرية واسعة تمتد على الحدود الشمالية.',
        scene: { sky: ['#a6d6ec', '#eee6c8'], far: { type: 'mesas', color: '#9a8a66' }, ground: '#c4b585', props: ['rock', 'rock'] } },
      { id: 'northern-3', name: 'درب زبيدة', levelId: null,
        desc: 'طريق الحج التاريخي ببركه ومحطاته القديمة.',
        scene: { sky: ['#a0d4ec', '#efe4c4'], far: { type: 'plains', color: '#b6a878' }, ground: '#cdbd8a', water: 'lake', props: ['ruin', 'tent'] } }
    ]
  },
  bahah: {
    tagline: 'الغابات والقرى الحجرية والجبال',
    stages: [
      { id: 'bahah-1', name: 'غابة رغدان', levelId: null,
        desc: 'غابة عرعر كثيفة على قمم السروات.',
        scene: { sky: ['#bcd9e6', '#edf1e6'], far: { type: 'mountains', color: '#5f8a4a' }, ground: '#6f9a55', mist: true, props: ['juniper', 'juniper', 'juniper'] } },
      { id: 'bahah-2', name: 'قرية ذي عين', levelId: null,
        desc: 'قرية حجرية بيضاء معلّقة فوق جبل من المرمر.',
        scene: { sky: ['#b6d8e8', '#eef1e6'], far: { type: 'mountains', color: '#7a8f5e' }, ground: '#8fae6a', props: ['stonehouse', 'stonehouse', 'palm'] } },
      { id: 'bahah-3', name: 'قمم السراة', levelId: null,
        desc: 'منحدرات شاهقة وغيوم تمر بين القمم.',
        scene: { sky: ['#c7dce6', '#f0f3ee'], far: { type: 'mountains', color: '#566f48' }, ground: '#7a9a5c', mist: true, terraces: true, props: ['stonehouse', 'juniper'] } }
    ]
  }
};
