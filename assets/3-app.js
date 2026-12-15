/* ============================================================
   شاشة منصات الحيّة
   الحالة + طبقة التخزين + عرض البنود + لوحة التحكم
   لا يحتاج أي بناء (build) — يعمل من GitHub Pages مباشرة.
   ============================================================ */
'use strict';

/* ---------------------------- ثوابت ---------------------------- */

const DEPARTMENTS = [
  { id: 'direct', name: 'البيع المباشر' },
  { id: 'finance', name: 'التمويل' },
  { id: 'offplan', name: 'البيع على الخارطة' },
  { id: 'rentres', name: 'التأجير السكني' },
  { id: 'rentcom', name: 'التأجير التجاري' },
  { id: 'auctions', name: 'المزادات' }
];

const WORK = {
  timeZone: 'Asia/Riyadh',
  days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu'],
  startMinutes: 8 * 60 + 30,   // 08:30
  endMinutes: 16 * 60 + 30     // 16:30
};

const STORAGE_KEY = 'manassat-live-screen:v2';

/* كلمة الرئيس التنفيذي — النص مأخوذ حرفيًا من بطاقة الرئيس المعتمدة */
const CEO = {
  eyebrow: 'منصات في كلمات',
  quote: 'في ظل هذه الثورة الهائلة في تكنولوجيا المعلومات والتي جعلت من العالم قرية صغيرة ورفعت من المستوى المعرفي والادراكي للمستثمر مما جعل امر تقديم الخدمات العقارية لهم أكثر صعوبة ويتطلب رفع مستوى المنافسة لتجاوز المنافسين المحليين الى المنافسين العالميين مما جعلنا نطبق أعلى معايير الجودة في تقديم الخدمات العقارية مستخدمين أحدث وسائل التكنولوجيا الحديثة التي يحتاجها عملائنا بدقة عالية وجودة وتطور مستمر.',
  name: 'خالد بن شاكر المبيض',
  nameEn: 'KHALED SHAKER ALMOBID',
  photo: 'assets/img/ceo-khaled.jpg',
  oldQuote: '«الثقة تُبنى بالالتزام بالمواعيد قبل الوعود.»'
};

/* صور جاهزة داخل المشروع: كارت الترحيب ومنشور منصات على X.
   تُعرض كصور بنود، ونصوصها لا تُعاد كتابتها. */
const WELCOME_IMAGE = 'assets/img/welcome-card.jpg';
const XP_KEY = 'x-post-2130651015883976934';
const LI_KEY = 'li-post-7535822716923371521';
const VAL_KEY = 'x-post-2125892369447076213';

/* البطاقتان المعتمدتان: منشور منصات على X، ومنشور منصات على LinkedIn.
   المصدر والرابط يظهران داخل البطاقة. */
const APPROVED_NEWS = [
  {
    key: XP_KEY,
    title: 'منشور منصات عن تل الربوة',
    summary: 'تل الربوة.. قيمة تسكنها، ومستقبل تستثمر فيه.',
    image: 'assets/img/x-post.jpg',
    source: 'X · @gomenassat · ٩ ديسمبر ٢٠٢٦',
    link: 'https://x.com/gomenassat/status/2130651015883976934'
  },
  {
    key: LI_KEY,
    title: 'قطاع الإنشاءات يسجل نمواً قوياً في نوفمبر',
    summary: 'الرئيس التنفيذي خالد المبيض: نشاط الإنشاءات فاق التوقعات، مدفوعاً بالطلب على الأراضي البيضاء في الرياض.',
    image: '1-linkedin-post.jpg',
    source: 'LinkedIn · منصات العقارية · ديسمبر ٢٠٢٦',
    link: 'https://ae.linkedin.com/posts/gomenassat_%D8%A7%D9%84%D8%A3%D8%B3%D9%88%D8%A7%D9%82%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9-%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9business-%D8%A3%D8%AE%D8%A8%D8%A7%D8%B1-activity-7535822716923371521-nnkw'
  },
  {
    key: VAL_KEY,
    title: 'معلومة من منصات للتقييم العقاري',
    summary: 'ما زلت تقارن الأسعار؟ قبل أن تقارن، اعرف قيمة العقار والعوامل المؤثرة فيها. قرار أوضح يبدأ بتقييم أدق.',
    image: '1-valuation-post.jpg',
    source: 'X · @gomenassatco · ٢٦ نوفمبر ٢٠٢٦',
    link: 'https://x.com/gomenassatco/status/2125892369447076213'
  }
];

const NEWS_QR = {
  'https://x.com/gomenassat/status/2130651015883976934': 'news0',
  'https://ae.linkedin.com/posts/gomenassat_%D8%A7%D9%84%D8%A3%D8%B3%D9%88%D8%A7%D9%82%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9-%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9business-%D8%A3%D8%AE%D8%A8%D8%A7%D8%B1-activity-7535822716923371521-nnkw': 'news1',
  'https://x.com/gomenassatco/status/2125892369447076213': 'news2'
};


const X_POST_ITEM = APPROVED_NEWS[0];

/* نصوص أخبار البداية كما كانت في الحالة الافتراضية. تُستخدم لتمييز البند
   الذي لم يعدّله أحد، حتى لا يُحذف أي بند كتبه المستخدم. */
/* عناوين مشحونة سابقًا لبطاقة X: تُصحَّح إلى العنوان المعتمد، وأي عنوان
   كتبه المستخدم يبقى كما هو. */
const SHIPPED_X_TITLES = ['منشور منصات عن تل الربوة', 'منصات على X: تل الربوة'];
const SHIPPED_X_SUMMARIES = ['تل الربوة.. قيمة تسكنها، ومستقبل تستثمر فيه.'];

/* المشروعان المعتمدان: تل الربوة 78 وعالي ريزيدنس، وكل بطاقة تفتح صفحة المشروع. */
const LEGACY_PROJECTS = [
  { name: 'اسم المشروع (تجريبي)', note: 'وحدات متنوعة في موقع مميز، والتفاصيل تُكتب من لوحة التحكم.' },
  { name: 'مشروع تجريبي ثانٍ', note: 'سطر قصير يشرح المشروع.' },
  { name: 'مشروع تجريبي ثالث', note: 'سطر قصير يشرح المشروع.' }
];

const LEGACY_NEWS = [
  { title: 'عنوان خبر عقاري (تجريبي)', summary: 'ملخص قصير من سطرين يشرح الفكرة الأساسية للخبر، ويُكتب من لوحة التحكم.' },
  { title: 'عنوان خبر ثانٍ (تجريبي)', summary: 'ملخص قصير للخبر الثاني، ويُكتب من لوحة التحكم.' },
  { title: 'عنوان خبر ثالث (تجريبي)', summary: 'ملخص قصير للخبر الثالث، ويُكتب من لوحة التحكم.' }
];

/* كل الأرقام والنصوص تجريبية */
const DEFAULTS = {
  version: 10,
  updatedAt: null,
  guest: false,
  demoOverride: true,
  motion: true,
  pinned: null,
  /* لوحة الأرقام: أرقام مبيعات (أمثلة قابلة للتعديل من لوحة التحكم) */
  dash: {
    today: 1875000,
    yesterday: 1600000,
    month: 7850000,
    target: 12600000,
    depts: [420000, 180000, 650000, 95000, 130000, 310000],
    real: false
  },
  sales: {
    total: { value: 1785000, unit: 'ريال', change: '+12%' },
    month: 7850000,
    cumulative: 61400000,
    departments: [
      { name: 'البيع المباشر', value: 420000, unit: 'ريال' },
      { name: 'التمويل', value: 180000, unit: 'ريال' },
      { name: 'البيع على الخارطة', value: 650000, unit: 'ريال' },
      { name: 'التأجير السكني', value: 95000, unit: 'ريال' },
      { name: 'التأجير التجاري', value: 130000, unit: 'ريال' },
      { name: 'المزادات', value: 310000, unit: 'ريال' }
    ]
  },
  slides: [
    { id: 'kpi', kind: 'kpi', title: 'إجمالي مبيعات اليوم', visible: true, hideForDate: null, duration: 5, sensitive: false, data: {} },
    { id: 'dept-0', kind: 'dept', title: 'البيع المباشر', visible: true, hideForDate: null, duration: 5, sensitive: true, data: { index: 0 } },
    { id: 'dept-1', kind: 'dept', title: 'التمويل', visible: true, hideForDate: null, duration: 5, sensitive: true, data: { index: 1 } },
    { id: 'dept-2', kind: 'dept', title: 'البيع على الخارطة', visible: true, hideForDate: null, duration: 5, sensitive: true, data: { index: 2 } },
    { id: 'dept-3', kind: 'dept', title: 'التأجير السكني', visible: true, hideForDate: null, duration: 5, sensitive: true, data: { index: 3 } },
    { id: 'dept-4', kind: 'dept', title: 'التأجير التجاري', visible: true, hideForDate: null, duration: 5, sensitive: true, data: { index: 4 } },
    { id: 'dept-5', kind: 'dept', title: 'المزادات', visible: true, hideForDate: null, duration: 5, sensitive: true, data: { index: 5 } },
    { id: 'dashboard', kind: 'dashboard', title: 'لوحة الأرقام', visible: true, hideForDate: null, duration: 6, sensitive: true, data: {} },
    {
      id: 'market', kind: 'market', title: 'مؤشر السوق', visible: true, hideForDate: null, duration: 6, sensitive: false,
      data: {
        eyebrow: 'مؤشر السوق',
        title: 'البورصة العقارية',
        label: 'الصفقات المباشرة والمؤشرات العقارية الرسمية',
        qr: 'bourse',
        note: 'امسح الرمز لفتح البورصة العقارية'
      }
    },
    {
      id: 'news', kind: 'news', title: 'أخبار اليوم', visible: true, hideForDate: null, duration: 5, sensitive: false,
      data: { items: clone(APPROVED_NEWS) }
    },
    {
      id: 'projects', kind: 'projects', title: 'مشاريعنا الجديدة', visible: true, hideForDate: null, duration: 5, sensitive: false,
      data: {
        items: [
          { name: 'تل الربوة 78', note: 'الرياض · حي الربوة — ٨ عمائر و٧١ وحدة سكنية بمساحات ٧٩–١٢٩ م²', image: '1-tal-al-rabwah.jpg', link: 'https://gomenassat.com/ar/project/tal-al-rabwah-78', qr: 'project' },
          { name: 'عالي ريزيدنس', note: 'الرياض · المرجان', image: '2-aaly-residences.jpg', link: 'https://gomenassat.com/ar/project/961ec235-6b99-4917-b6fe-9f5d244a8e05' }
        ]
      }
    },
    { id: 'employee', kind: 'employee', title: 'موظف الأسبوع', visible: true, hideForDate: null, duration: 5, sensitive: false, data: { name: 'اسم الموظف (تجريبي)', dept: 'القسم (تجريبي)', note: 'شكرًا لجهودك وتميّزك الدائم' } },
    { id: 'auction', kind: 'auction', title: 'المزاد القادم', visible: true, hideForDate: null, duration: 5, sensitive: false, data: { name: 'مزاد تجريبي', at: '2026-12-17T18:00' } },
    {
      id: 'ceo', kind: 'ceo', title: 'كلمة الرئيس التنفيذي', visible: true, hideForDate: null, duration: 5, sensitive: false,
      data: { quote: CEO.quote, by: CEO.name, byEn: CEO.nameEn, eyebrow: CEO.eyebrow, photo: CEO.photo }
    },
    { id: 'team', kind: 'team', title: 'الفريق', visible: true, hideForDate: null, duration: 5, sensitive: false, data: { text: 'مبارك لفريق المبيعات تحقيقه أهداف الشهر، وكل الشكر لكل من ساهم في هذا الإنجاز.' } },
    { id: 'ai', kind: 'ai', title: 'Menssat AI', visible: true, hideForDate: null, duration: 5, sensitive: false, data: { text: 'شريكك الذكي في العمل: تقارير أسرع وقرارات أدق.' } },
    { id: 'thanks', kind: 'thanks', title: 'شكرًا لعملائنا', visible: true, hideForDate: null, duration: 5, sensitive: false, data: { text: 'معكم.. نحقق المزيد.' } },
    { id: 'welcome', kind: 'welcome', title: 'تهنئة وترحيب', visible: true, hideForDate: null, duration: 5, sensitive: false, data: { text: 'نرحّب بالزملاء الجدد في فريق منصات.\nكل عام وزميلتنا بخير بمناسبة عيد ميلادها.', image: WELCOME_IMAGE } },
    { id: 'records', kind: 'records', title: 'إنجازات وأرقام قياسية', visible: true, hideForDate: null, duration: 5, sensitive: true, data: { value: '12', unit: 'صفقة', text: 'أعلى مبيعات يومية هذا الشهر (رقم تجريبي).' } },

    /* ---------- بطاقات من داتا موقع منصات (متحقَّق منها من gomenassat.com) ---------- */
    {
      id: 'numbers', kind: 'numbers', title: 'منصات بالأرقام', visible: true, hideForDate: null, duration: 6, sensitive: false,
      data: {
        items: [
          { value: '78,615', label: 'عقارًا في محفظة الشركة' },
          { value: '+200', label: 'كادرًا موزعين على 3 فروع' },
          { value: '3', label: 'فروع في المملكة' }
        ]
      }
    },
    {
      id: 'pfsize', kind: 'records', title: 'محفظة إدارة الأملاك', visible: true, hideForDate: null, duration: 6, sensitive: false,
      data: { value: '+9', unit: 'مليار ريال', text: 'محفظة إدارة الأملاك في منصات تتجاوز 9 مليارات ريال.' }
    },
    {
      id: 'branches', kind: 'branches', title: 'فروعنا في المملكة', visible: true, hideForDate: null, duration: 6, sensitive: false,
      data: {
        map: 'assets/img/18-ksa-map.svg',
        items: [
          { city: 'الرياض', note: 'الإدارة الرئيسية · حي الربوة', tag: 'المقر' },
          { city: 'الدمام', note: 'حي الراكة الشمالية · برج السعودون', tag: '' },
          { city: 'جدة', note: 'حي البغدادية الغربية', tag: '' }
        ]
      }
    },
    {
      id: 'auctions', kind: 'projects', title: 'أرشيف المزادات', visible: true, hideForDate: null, duration: 5, sensitive: false,
      data: {
        icon: 'gavel',
        items: [
          { name: 'مزاد كنوز نجد', note: '30 نوفمبر 2026 · 10:00 صباحًا — منتهٍ', image: 'assets/img/3-auct-knooz.jpg' },
          { name: 'مزاد مصايف الطائف', note: '24 نوفمبر 2026 · 2:42 مساءً — منتهٍ', image: 'assets/img/4-auct-taif.jpg' },
          { name: 'مزاد أصول طيبة', note: '19 أكتوبر 2026 · 10:00 صباحًا — منتهٍ', image: 'assets/img/5-auct-asool.jpg' },
          { name: 'مزاد الساحل الشرقي', note: '24 سبتمبر 2026 · 10:00 صباحًا — منتهٍ', image: 'assets/img/6-auct-east.jpg' },
          { name: 'جوهرة ضرماء', note: '28 أكتوبر 2025 · 4:00 مساءً — منتهٍ', image: 'assets/img/7-auct-jawhara.jpg' },
          { name: 'دار البدرية', note: '2 أكتوبر 2025 · 4:00 مساءً — منتهٍ', image: 'assets/img/8-auct-badriya.jpg' }
        ]
      }
    },
    {
      id: 'services', kind: 'services', title: 'خدمات تبني القرار', visible: true, hideForDate: null, duration: 6, sensitive: false,
      data: {
        items: [
          { name: 'الدراسات العقارية', note: 'تحليل السوق ودراسات الجدوى وأفضل استخدام للعقار.', image: 'assets/img/12-svc-studies.jpg', qr: 'studies' },
          { name: 'إدارة الأملاك والمرافق', note: 'تشغيل الأملاك والمرافق ومتابعة الإيجارات والحفاظ على قيمة الأصل.', image: 'assets/img/13-svc-management.jpg', qr: 'pm' },
          { name: 'التسويق العقاري', note: 'وسائل تسويق حديثة ومنصات للوصول لأكبر عدد من العملاء.', image: 'assets/img/14-svc-marketing.jpg', qr: 'marketing' },
          { name: 'المزادات العقارية', note: 'إدارة مزادات عقارية بكوادر متخصصة وأخلاقيات مهنية عالية.', image: 'assets/img/15-svc-auctions.jpg', qr: 'offers', fit: 'contain' }
        ]
      }
    },
    {
      id: 'licenses', kind: 'licenses', title: 'التراخيص النظامية', visible: true, hideForDate: null, duration: 6, sensitive: false,
      data: {
        note: 'تراخيص الهيئة العامة للعقار (فال) كما هي في ملف منصات التعريفي المنشور على الموقع.',
        items: [
          { name: 'فال للوساطة والتسويق', number: '1200014094' },
          { name: 'فال للمزادات العقارية', number: '4200000136' },
          { name: 'فال لإدارة الأملاك', number: '2200003259' },
          { name: 'فال لإدارة المرافق', number: '3200000617' }
        ]
      }
    },
    {
      id: 'profile', kind: 'profile', title: 'ملف منصات التعريفي', visible: true, hideForDate: null, duration: 6, sensitive: false,
      data: {
        head: 'ملف منصات التعريفي',
        text: 'امسح الرمز لفتح موقع منصات وملف الشركة على جوالك.',
        image: 'assets/img/16-profile-cover.jpg',
        qr: 'assets/img/17-qr-site.png',
        url: 'gomenassat.com'
      }
    },
    {
      id: 'vision', kind: 'vision', title: 'رؤيتنا', visible: true, hideForDate: null, duration: 6, sensitive: false,
      data: {
        text: 'شركة سعودية متخصصة في تقديم خدمات وحلول عقارية متكاملة ومبتكرة، نسعى لنكون الخيار الأول للعملاء من خلال خدمات عالية الجودة تعتمد على الاحترافية والابتكار وفهم السوق العقاري بشكل متطور.',
        slogan: 'مستقبل الخدمات العقارية'
      }
    },
    {
      id: 'offers', kind: 'projects', title: 'فرصة اليوم', visible: true, hideForDate: null, duration: 5, sensitive: false,
      data: {
        icon: 'home',
        items: [
          { name: 'فيلا الشفاء', note: 'الرياض · حي الشفاء', image: 'assets/img/9-offer-shifa.jpg', cta: 'المزيد من الفرص', link: 'https://gomenassat.com/ar/offers', qr: 'offers' },
          { name: 'أرض الجافورة', note: 'المزاحمية', image: 'assets/img/10-offer-jafurah.jpg', cta: 'المزيد من الفرص', link: 'https://gomenassat.com/ar/offers', qr: 'offers' },
          { name: 'أرض حي العكيشية', note: 'مكة المكرمة · حي الهجلة', image: 'assets/img/11-offer-okayshiya.jpg', cta: 'المزيد من الفرص', link: 'https://gomenassat.com/ar/offers', qr: 'offers' }
        ]
      }
    },
    {
      id: 'nextdoor', kind: 'projects', title: 'مشروع بجوارنا', visible: true, hideForDate: null, duration: 6, sensitive: false,
      data: {
        icon: 'building',
        items: [
          { name: 'تل الربوة 78', note: 'الرياض · حي الربوة — في نفس الحي اللي فيه مقر الشركة.', image: '1-tal-al-rabwah.jpg', link: 'https://gomenassat.com/ar/project/tal-al-rabwah-78', qr: 'project' }
        ]
      }
    },
    {
      id: 'fact', kind: 'fact', title: 'معلومة اليوم', visible: true, hideForDate: null, duration: 6, sensitive: false,
      data: {
        items: [
          { text: 'مزاد جوهرة ضرماء رُسّي بيعه بقيمة 115,000,000 ريال.', source: 'مدونة منصات · 25 ديسمبر 2025' },
          { text: 'مزاد دار البدرية اختُتم بقيمة إجمالية بلغت 70,000,000 ريال.', source: 'مدونة منصات · 5 أكتوبر 2025' },
          { text: 'بدأ تطبيق نظام تملّك غير السعوديين للعقار في المملكة، ويفتح فرصًا استثمارية جديدة.', source: 'مدونة منصات · 29 يونيو 2026' }
        ]
      }
    },
    { id: 'occasion', kind: 'occasion', title: 'مناسبة اليوم', visible: true, hideForDate: null, duration: 6, sensitive: false, data: {} }
  ]
};

/* ------------------------- أدوات مساعدة ------------------------- */

const $ = (sel, root) => (root || document).querySelector(sel);

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function el(tag, attrs) {
  const node = document.createElement(tag);
  if (attrs) {
    for (const key in attrs) {
      const val = attrs[key];
      if (val === undefined || val === null || val === false) continue;
      if (key === 'class') node.className = val;
      else if (key === 'text') node.textContent = val;
      else if (key === 'html') node.innerHTML = val;
      else if (key.slice(0, 2) === 'on' && typeof val === 'function') node.addEventListener(key.slice(2), val);
      else if (key in node) node[key] = val;
      else node.setAttribute(key, val);
    }
  }
  for (let i = 2; i < arguments.length; i++) {
    const child = arguments[i];
    if (child === null || child === undefined || child === false) continue;
    node.append(child);
  }
  return node;
}

const ICONS = {
  chart: '<path d="M4 19V10M10 19V4M16 19v-6"/><path d="M2 21h20"/>',
  news: '<path d="M3 11v2a2 2 0 0 0 2 2h1l3 4V5L6 9H5a2 2 0 0 0-2 2z"/><path d="M14 8a4 4 0 0 1 0 8"/><path d="M17 5a8 8 0 0 1 0 14"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',
  star: '<path d="M12 3l2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-3-5.3 3 1.1-6L3.4 9.4l6-.8z"/>',
  gavel: '<path d="M14 3l7 7-3 3-7-7z"/><path d="M10 7l7 7"/><path d="M3 21h11"/><path d="M5 17l4-4"/>',
  bulb: '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3 11v2h6v-2a6 6 0 0 0-3-11z"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M17 5.5a3 3 0 0 1 0 6"/><path d="M18 14a5 5 0 0 1 4 5"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z"/>',
  heart: '<path d="M12 20s-7-4.4-7-9.3A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7 3.7C19 15.6 12 20 12 20z"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 3"/><path d="M16 6h3a3 3 0 0 1-3 3"/><path d="M12 13v4"/><path d="M9 21h6"/><path d="M10 17h4"/>',
  person: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
  arrow: '<path d="M19 12H5"/><path d="M11 18l-6-6 6-6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',
  wallet: '<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18"/><circle cx="17" cy="14.5" r="1.2"/>',
  home: '<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7"/><path d="M3 12h18"/>'
};

/* شرائط لونية وأيقونات بطاقات الأقسام (بحسب ترتيب DEPARTMENTS) */
const DEPT_ACCENTS = ['#4F8BF7', '#18C4A8', '#F0559B', '#F59B3C', '#35C2C8', '#8E86C9'];
const DEPT_ICONS = ['chart', 'wallet', 'building', 'home', 'briefcase', 'gavel'];

const SLIDE_ICON = {
  kpi: 'chart', news: 'news', projects: 'building', employee: 'star',
  auction: 'gavel', ceo: 'bulb', team: 'users', ai: 'sparkle',
  thanks: 'heart', welcome: 'heart', records: 'trophy',
  numbers: 'chart', branches: 'building', services: 'briefcase',
  licenses: 'star', profile: 'image', vision: 'sparkle', fact: 'bulb',
  dashboard: 'chart', occasion: 'sparkle'
};

/* حقول عناصر البطاقات الجديدة داخل لوحة التحكم */
const ITEM_FIELDS = {
  numbers: [['value', 'الرقم'], ['label', 'الوصف']],
  branches: [['city', 'المدينة'], ['note', 'العنوان'], ['tag', 'وسم صغير (اختياري)']],
  services: [['name', 'الخدمة'], ['note', 'سطر التعريف']],
  licenses: [['name', 'النشاط'], ['number', 'رقم الرخصة']],
  fact: [['text', 'المعلومة'], ['source', 'المصدر']]
};

function svgIcon(name) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  node.setAttribute('viewBox', '0 0 24 24');
  node.setAttribute('aria-hidden', 'true');
  node.innerHTML = ICONS[name] || ICONS.star;
  return node;
}

function formatNumber(value) {
  const n = Number(value) || 0;
  return n.toLocaleString('en-US', { maximumFractionDigits: 0 });
}

/* أرقام كبيرة بصيغة مختصرة للملخص داخل البطاقة الكبيرة */
function formatShort(value) {
  const n = Number(value) || 0;
  if (n >= 1e6) return (n / 1e6).toFixed(n % 1e6 === 0 ? 0 : 1) + ' مليون';
  if (n >= 1e3) return (n / 1e3).toFixed(n % 1e3 === 0 ? 0 : 1) + ' ألف';
  return formatNumber(n);
}

function formatDuration(seconds) {
  const s = Math.max(0, Math.round(Number(seconds) || 0));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}

function todayKey() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: WORK.timeZone }).format(new Date());
}

function riyadhParts(date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: WORK.timeZone, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  }).formatToParts(date || new Date());
  const out = {};
  parts.forEach(p => { out[p.type] = p.value; });
  return { weekday: out.weekday, minutes: (Number(out.hour) % 24) * 60 + Number(out.minute) };
}

/* ساعات العمل: الأحد إلى الخميس، 8:30 ص – 4:30 م بتوقيت الرياض */
function isWorkingHours(now) {
  const p = riyadhParts(now);
  return WORK.days.indexOf(p.weekday) !== -1 && p.minutes >= WORK.startMinutes && p.minutes < WORK.endMinutes;
}

/* وقت الرياض (UTC+3 بدون توقيت صيفي) */
function riyadhDate(value) {
  if (!value) return null;
  let s = String(value).trim();
  if (!s) return null;
  if (s.length === 16) s += ':00';
  const d = new Date(s + '+03:00');
  return isNaN(d.getTime()) ? null : d;
}

function formatArabicDateTime(value) {
  const d = riyadhDate(value);
  if (!d) return 'لم يُحدَّد الموعد';
  return new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn', {
    timeZone: WORK.timeZone, weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit'
  }).format(d);
}

/* --------------------------- طبقة التخزين ---------------------------
   كل الحالة مستند JSON واحد. هذا الكائن هو المكان الوحيد الذي
   يتعامل مع التخزين، وفيه مكان محدد لربط Firebase Realtime Database.

   للربط بـ Firebase لاحقًا (شاشة واحدة على أكثر من جهاز):
   1) أضف سكربت Firebase في index.html قبل assets/app.js.
   2) استبدل هذا الكائن بـ FirebaseAdapter بالأسفل. لا يحتاج أي
      جزء آخر من الملف إلى تعديل.
   ------------------------------------------------------------------ */

const Storage = {
  label: 'محلي على هذا المتصفح (localStorage)',

  async load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      return null;
    }
  },

  async save(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      if (err && err.name === 'QuotaExceededError') {
        throw new Error('مساحة المتصفح امتلأت — استخدمي صورًا أصغر أو احذفي صورة قديمة');
      }
      throw err;
    }
  },

  watch(callback) {
    window.addEventListener('storage', ev => {
      if (ev.key !== STORAGE_KEY || !ev.newValue) return;
      try { callback(JSON.parse(ev.newValue)); } catch (err) { /* تجاهل */ }
    });
  }
};

/* ---------- FirebaseAdapter (جاهز للتفعيل لاحقًا) ----------
   import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
   import { getDatabase, ref, get, set, onValue } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js';

   const app = initializeApp({ databaseURL: 'https://<project>.firebaseio.com' });
   const db = getDatabase(app);
   const docRef = ref(db, 'screens/manassat/main');

   const FirebaseAdapter = {
     label: 'مشترك بين الأجهزة (Firebase)',
     async load() { const snap = await get(docRef); return snap.exists() ? snap.val() : null; },
     async save(state) { await set(docRef, state); },
     watch(callback) { onValue(docRef, snap => { if (snap.exists()) callback(snap.val()); }); }
   };
   // ثم استبدل Storage أعلاه بـ FirebaseAdapter
   ---------------------------------------------------------- */

/* ----------------------------- الحالة ----------------------------- */

let state = clone(DEFAULTS);

function normalize(raw) {
  const s = clone(DEFAULTS);
  if (!raw || typeof raw !== 'object') return s;

  s.guest = !!raw.guest;
  s.demoOverride = raw.demoOverride !== false;
  s.pinned = raw.pinned ? String(raw.pinned) : null;
  s.updatedAt = raw.updatedAt || null;
  s.motion = raw.motion !== false;

  /* لوحة الأرقام: أي رقم مش مدخل ياخد قيمة المثال، والعلم «real» يتحفظ */
  const dash = raw.dash || {};
  const dashNum = (v, fallback) => (v === null || v === undefined || v === '' ? fallback : Math.max(0, Number(v) || 0));
  const seed = DEFAULTS.dash;
  const dashDepts = Array.isArray(dash.depts) ? dash.depts : [];
  s.dash = {
    today: dashNum(dash.today, seed.today),
    yesterday: dashNum(dash.yesterday, seed.yesterday),
    month: dashNum(dash.month, seed.month),
    target: dashNum(dash.target, seed.target),
    depts: DEPARTMENTS.map((d, i) => dashNum(dashDepts[i], seed.depts[i])),
    real: dash.real === true
  };


  const sales = raw.sales || {};
  const total = sales.total || {};
  s.sales.total = {
    value: Math.max(0, Number(total.value) || 0),
    unit: typeof total.unit === 'string' ? total.unit : DEFAULTS.sales.total.unit,
    change: typeof total.change === 'string' ? total.change : DEFAULTS.sales.total.change
  };
  s.sales.month = Math.max(0, Number(sales.month) || 0);
  s.sales.cumulative = Math.max(0, Number(sales.cumulative) || 0);

  const depts = Array.isArray(sales.departments) ? sales.departments : [];
  s.sales.departments = DEPARTMENTS.map((dept, i) => {
    const item = depts[i] || {};
    return {
      name: typeof item.name === 'string' && item.name ? item.name : dept.name,
      value: Math.max(0, Number(item.value) || 0),
      unit: typeof item.unit === 'string' ? item.unit : 'ريال'
    };
  });

  if (Array.isArray(raw.slides) && raw.slides.length) {
    const defaults = {};
    DEFAULTS.slides.forEach(x => { defaults[x.id] = x; });
    s.slides = raw.slides.map((item, i) => {
      const base = defaults[item.id] || {};
      const kind = String(item.kind || base.kind || 'ceo');
      return {
        id: String(item.id || 'slide-' + i),
        kind: kind,
        title: String(item.title || base.title || ''),
        visible: item.visible !== false,
        hideForDate: item.hideForDate ? String(item.hideForDate) : null,
        duration: Math.min(3600, Math.max(5, Number(item.duration) || base.duration || 20)),
        sensitive: item.sensitive !== undefined ? !!item.sensitive : !!base.sensitive,
        data: Object.assign({}, clone(base.data || {}), item.data || {})
      };
    });
  }

  /* ترقية: إضافة بطاقة مؤشر السوق للأجهزة اللي عندها إعدادات محفوظة */
  if (!s.slides.some(x => x.id === 'market')) {
    const seed = DEFAULTS.slides.find(x => x.id === 'market');
    if (seed) {
      const card = {
        id: seed.id, kind: seed.kind, title: seed.title, visible: true, hideForDate: null,
        duration: seed.duration, sensitive: !!seed.sensitive, data: clone(seed.data || {})
      };
      const at = s.slides.findIndex(x => x.id === 'dashboard');
      if (at >= 0) s.slides.splice(at + 1, 0, card); else s.slides.push(card);
    }
  }

  /* ترقية: أي نص مؤقت قديم لنصيحة الرئيس يُستبدل بكلمة الرئيس المعتمدة */
  const ceoSlide = s.slides.find(x => x.kind === 'ceo');
  if (ceoSlide) {
    const quote = String((ceoSlide.data && ceoSlide.data.quote) || '').trim();
    if (!quote || quote === CEO.oldQuote) {
      ceoSlide.data.quote = CEO.quote;
      ceoSlide.data.by = CEO.name;
      ceoSlide.data.byEn = CEO.nameEn;
      ceoSlide.data.eyebrow = CEO.eyebrow;
      ceoSlide.data.photo = CEO.photo;
      if (!ceoSlide.title || ceoSlide.title === 'نصيحة الرئيس التنفيذي') ceoSlide.title = 'كلمة الرئيس التنفيذي';
    }
    if (!ceoSlide.data.photo) ceoSlide.data.photo = CEO.photo;
    if (!ceoSlide.data.eyebrow) ceoSlide.data.eyebrow = CEO.eyebrow;
  }


  /* ترقية البيانات المحفوظة قبل نسخة ٣: منشور منصات على X وصورة كارت الترحيب */
  if ((Number(raw.version) || 0) < 3) {
    const news = s.slides.find(x => x.kind === 'news');
    if (news) {
      const items = Array.isArray(news.data.items) ? news.data.items : (news.data.items = []);
      if (!items.some(i => i && i.key === XP_KEY)) items.unshift(clone(X_POST_ITEM));
    }
    const welcome = s.slides.find(x => x.kind === 'welcome');
    if (welcome && !welcome.data.image) welcome.data.image = WELCOME_IMAGE;
  }
  /* أي بند جديد في النسخة الحالية يُضاف للحالة المحفوظة في مكانه */
  const present = new Set(s.slides.map(x => x.id));
  DEFAULTS.slides.forEach((def, i) => {
    if (present.has(def.id)) return;
    let at = 0;
    for (let j = i - 1; j >= 0; j--) {
      const idx = s.slides.findIndex(x => x.id === DEFAULTS.slides[j].id);
      if (idx !== -1) { at = idx + 1; break; }
    }
    s.slides.splice(at, 0, clone(def));
    present.add(def.id);
  });

  /* نسخة ٤: بند واحد في كل شاشة، والمدة الافتراضية ٥ ثوانٍ */
  if ((Number(raw.version) || 0) < 4) {
    const legacy = {kpi:25, news:22, projects:22, employee:20, auction:22, ceo:25, team:20, ai:20, thanks:15, welcome:20, records:20};
    const salesSlide = s.slides.find(x => x.id === 'kpi');
    s.slides.forEach(x => {
      if (x.duration === legacy[x.id]) x.duration = 5;
      if (x.kind === 'dept' && salesSlide) {
        x.visible = salesSlide.visible;
        x.hideForDate = salesSlide.hideForDate;
      }
    });
  }

  /* نسخة ٥: بطاقتا X وLinkedIn تحلّان مكان أخبار البداية التي لم تُعدَّل.
     أي بند كتبه المستخدم أو عدّله يبقى كما هو، وكذلك الترتيب والمُدد والإعدادات. */
  const newsSlide = s.slides.find(x => x.kind === 'news');
  if (newsSlide) {
    const items = Array.isArray(newsSlide.data.items) ? newsSlide.data.items : (newsSlide.data.items = []);
    const isSeed = it => {
      if (!it || typeof it !== 'object') return true;
      if (it.key || it.source || it.link) return false;
      const t = String(it.title || '').trim();
      const m = String(it.summary || '').trim();
      if (LEGACY_NEWS.some(x => x.title === t && x.summary === m)) return true;
      return t.indexOf('(تجريبي)') !== -1 && m.indexOf('ملخص قصير') === 0;
    };
    let insertAt = -1;
    const kept = [];
    items.forEach(it => {
      if (isSeed(it)) { if (insertAt === -1) insertAt = kept.length; return; }
      kept.push(it);
    });
    APPROVED_NEWS.forEach(a => {
      const same = kept.find(it => it && it.key === a.key);
      if (same) {
        if (a.key === XP_KEY) {
          const t = String(same.title || '').trim();
          const m = String(same.summary || '').trim();
          if (!t || SHIPPED_X_TITLES.indexOf(t) !== -1) same.title = a.title;
          if (!m || SHIPPED_X_SUMMARIES.indexOf(m) !== -1) same.summary = a.summary;
        }
        if (!same.source) same.source = a.source;
        if (!same.link) same.link = a.link;
        if (!same.image) same.image = a.image;
        if (!same.title) same.title = a.title;
        if (!same.summary) same.summary = a.summary;
        return;
      }
      if (insertAt < 0) insertAt = kept.length;
      kept.splice(Math.min(insertAt, kept.length), 0, clone(a));
      insertAt += 1;
    });
    if (kept.length) newsSlide.data.items = kept;
  }

  /* نسخة ٨: مشروعان حقيقيان بدل بنود المشاريع التجريبية.
     أي مشروع كتبه المستخدم يبقى كما هو، والبنود التجريبية فقط تُستبدل. */
  const projSlide = s.slides.find(x => x.id === 'projects');
  if (projSlide) {
    const items = Array.isArray(projSlide.data.items) ? projSlide.data.items : (projSlide.data.items = []);
    const isDemo = it => {
      if (!it || typeof it !== 'object') return true;
      if (it.link) return false;
      const n = String(it.name || '').trim();
      if (n.indexOf('(تجريبي)') !== -1) return true;
      return LEGACY_PROJECTS.some(x => x.name === n);
    };
    const kept = [];
    items.forEach(it => { if (!isDemo(it)) kept.push(it); });
    const seedProjects = (DEFAULTS.slides.find(x => x.kind === 'projects') || { data: { items: [] } }).data.items;
    seedProjects.forEach(a => {
      const same = kept.find(it => it && String(it.name || '').trim() === a.name);
      if (same) {
        if (!same.link) same.link = a.link;
        if (!same.image) same.image = a.image;
        if (!same.note) same.note = a.note;
        return;
      }
      kept.push(clone(a));
    });
    if (kept.length) projSlide.data.items = kept;
  }

  s.version = 10;
  return s;
}

/* ------------------------------ العرض ------------------------------ */

const view = {
  currentId: null,
  currentKey: null,
  currentItem: null,
  slideStart: 0,
  slideDuration: 20,
  rotateTimer: null,
  innerTimer: null,
  emptyTimer: null,
  adminBuilt: false,
  rot: {},
  previewOpen: false
};

function activeSlides() {
  const today = todayKey();
  return state.slides.filter(s => {
    if (!s.visible || s.hideForDate === today) return false;
    if (state.guest && s.sensitive) return false;
    /* بطاقة المناسبة تظهر في يومها بس، وتبقى بره الدوران باقي الأيام */
    if (s.kind === 'occasion' && !occasionToday(s)) return false;
    return true;
  });
}

function currentSlide() {
  return state.slides.find(s => s.id === view.currentId) || null;
}

/* ---------- بناء البند ---------- */

function slideHead(slide) {
  return el('div', { class: 's-head k-' + slide.kind },
    svgIcon((slide.data && slide.data.icon) || SLIDE_ICON[slide.kind] || 'star'),
    el('h2', { text: slide.title || '' })
  );
}

function photoBlock(iconName) {
  return el('div', { class: 'photo' },
    el('div', { class: 'ph-wrap' }, svgIcon(iconName || 'image'), el('span', { class: 'ph', text: 'صورة تجريبية' }))
  );
}

function skylineSVG() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 400 120');
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.classList.add('sky');
  const heights = [38, 60, 28, 78, 50, 96, 42, 68, 32, 56, 86, 44, 64, 36, 72];
  let x = 0;
  heights.forEach((h, i) => {
    const r = document.createElementNS(ns, 'rect');
    r.setAttribute('x', x); r.setAttribute('y', 120 - h);
    r.setAttribute('width', 21); r.setAttribute('height', h);
    r.setAttribute('rx', 1.5);
    r.setAttribute('opacity', String(0.16 + (i % 3) * 0.07));
    svg.append(r);
    x += 24;
  });
  for (let i = 0; i < 15; i++) {
    const r = document.createElementNS(ns, 'rect');
    r.setAttribute('x', i * 24 + 5); r.setAttribute('y', 120 - heights[i] + 8);
    r.setAttribute('width', 11); r.setAttribute('height', 2.5);
    r.setAttribute('opacity', '0.22');
    svg.append(r);
  }
  return svg;
}

/* صور المشاريع: مقتطعة من منشورات منصات العامة، بلا نصوص أو شعارات مدمجة */
const PHOTOS = {
  hero: 'assets/img/villa.jpg',
  projects: 'assets/img/project.jpg',
  auction: 'assets/img/farmland.jpg',
  ceo: 'assets/img/ceo-khaled.jpg',
  team: 'assets/img/team-celebration.svg',
  ai: 'assets/img/ai-insight.svg',
  thanks: 'assets/img/thanks-clients.svg'
};

function photoBlock(cls, src) {
  if (!src) return phBlock(cls);
  return el('div', { class: 'ph-img ph-photo ' + (cls || '') },
    el('img', { src: src, alt: '', loading: 'lazy' })
  );
}

function phBlock(cls) {
  const box = el('div', { class: 'ph-img ' + (cls || '') },
    svgIcon('image'),
    el('span', { class: 'ph', text: 'صورة تجريبية' })
  );
  box.append(skylineSVG());
  return box;
}

/* صورة البند: مسار داخل المشروع أو صورة رفعتها الإدارة (data URL) */
function imgOf(slide) {
  return slide && slide.data && typeof slide.data.image === 'string' ? slide.data.image : '';
}

function avatarBlock(cls, src) {
  if (src) return el('div', { class: 'avatar photo ' + (cls || '') }, el('img', { src: src, alt: '' }));
  return el('div', { class: 'avatar ' + (cls || '') }, svgIcon('person'), el('span', { class: 'ph', text: 'صورة تجريبية' }));
}

/* بند يعرض صورته كبيرة بدل النص (كارت الترحيب مثلًا) */
function imageOnlyBody(src) {
  return el('div', { class: 's-body' },
    el('div', { class: 'big-img' }, el('img', { src: src, alt: '' }))
  );
}

function sideImageBlock(src) {
  return el('div', { class: 'side-img' }, el('img', { src: src, alt: '' }));
}

function guestBody() {
  return el('div', { class: 's-body' },
    el('div', { class: 'guest-card' },
      el('div', {}, el('b', { text: 'أهلًا بضيوفنا الكرام' }), el('span', { text: 'نسعد بزيارتكم في منصات العقارية' }))
    )
  );
}

/* بند الإجمالي: رقم واحد يملأ الشاشة */
function totalBody(slide) {
  if (state.guest) return guestBody();

  const total = state.sales.total;
  const ico = svgIcon('chart');
  ico.classList.add('hero-ico');

  return el('div', { class: 's-body' },
    el('div', { class: 'hero-card total-card' },
      el('div', { class: 'hero-top' },
        el('span', { class: 'hero-label', text: slide.title || 'إجمالي مبيعات اليوم' }),
        total.change ? el('span', { class: 'hero-delta', text: '▲ ' + total.change }) : null
      ),
      el('div', { class: 'hero-amount' },
        el('b', { 'data-count': String(total.value), text: formatNumber(total.value) }),
        el('span', { text: total.unit || 'ريال' })
      ),
      ico
    )
  );
}

/* بند القسم: اسم القسم ورقمه، بحجم تلفزيون */
function deptBody(slide) {
  if (state.guest) return guestBody();

  const raw = Number(slide.data && slide.data.index);
  const i = Math.max(0, Math.min(DEPARTMENTS.length - 1, isNaN(raw) ? 0 : raw));
  const dept = state.sales.departments[i] || { name: DEPARTMENTS[i].name, value: 0, unit: 'ريال' };

  const ico = svgIcon(DEPT_ICONS[i % DEPT_ICONS.length]);
  ico.classList.add('hero-ico');

  const card = el('div', { class: 'hero-card dept-card' },
    el('div', { class: 'hero-top' },
      el('span', { class: 'hero-label', text: dept.name })
    ),
    el('div', { class: 'hero-amount' },
      el('b', { 'data-count': String(dept.value), text: formatNumber(dept.value) }),
      dept.unit ? el('span', { text: dept.unit }) : null
    ),
    ico
  );
  card.setAttribute('style', '--accent:' + DEPT_ACCENTS[i % DEPT_ACCENTS.length]);
  return el('div', { class: 's-body' }, card);
}

function itemsOf(slide) {
  return slide.data && Array.isArray(slide.data.items) ? slide.data.items : [];
}

function rotIndex(slide) {
  const items = itemsOf(slide);
  if (!items.length) return 0;
  const i = Number(view.rot[slide.id]) || 0;
  return i % items.length;
}

function newsBody(slide, index) {
  const items = itemsOf(slide);
  const at = Number.isInteger(index) ? Math.abs(index) % Math.max(1, items.length) : rotIndex(slide);
  const item = items[at] || { title: '', summary: '' };
  const dots = el('div', { class: 'dots' });
  items.forEach((_, i) => dots.append(el('i', { class: i === at ? 'on' : '' })));

  const srcStyle = 'display:flex;align-items:center;gap:.6em;font-size:clamp(12px,1.05vw,20px);color:#7A89A8;font-weight:500;flex-wrap:wrap';
  const linkStyle = 'color:#0E9E90;text-decoration:none;font-weight:700;border-bottom:1px solid rgba(14,158,144,.35)';

  const src = item.source
    ? el('div', { class: 'news-src', style: srcStyle },
        el('b', { text: 'المصدر:', style: 'color:#0A2A7F;font-weight:800' }),
        document.createTextNode(' ' + item.source)
      )
    : null;

  const qrKey = item.link ? NEWS_QR[item.link] : null;
  const more = qrKey
    ? el('div', { class: 'news-qr' },
        qrNode(qrKey, 'qr-code news-qr-code', 'رمز QR لفتح المنشور الأصلي'),
        el('span', { class: 'qr-note', text: 'امسح الرمز لفتح المنشور' })
      )
    : null;

  return el('div', { class: 's-body' },
    el('div', { class: 'news-layout' + (item.summary ? '' : ' solo') },
      el('div', { class: 'news-text' },
        el('h3', { text: item.title || '' }),
        item.summary ? el('p', { text: item.summary }) : null,
        src,
        el('div', { class: 'news-foot' }, dots, more)
      ),
      photoBlock('news', item.image || PHOTOS.hero)
    )
  );
}

/* ---------- رموز QR لصفحات الموقع (مولّدة ومتحقّق منها) ---------- */
const QR_SVG = {
  site: { n: 33, d: 'M4 4h1v1h-1zM5 4h1v1h-1zM6 4h1v1h-1zM7 4h1v1h-1zM8 4h1v1h-1zM9 4h1v1h-1zM10 4h1v1h-1zM13 4h1v1h-1zM14 4h1v1h-1zM16 4h1v1h-1zM17 4h1v1h-1zM22 4h1v1h-1zM23 4h1v1h-1zM24 4h1v1h-1zM25 4h1v1h-1zM26 4h1v1h-1zM27 4h1v1h-1zM28 4h1v1h-1zM4 5h1v1h-1zM10 5h1v1h-1zM12 5h1v1h-1zM15 5h1v1h-1zM16 5h1v1h-1zM18 5h1v1h-1zM20 5h1v1h-1zM22 5h1v1h-1zM28 5h1v1h-1zM4 6h1v1h-1zM6 6h1v1h-1zM7 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM13 6h1v1h-1zM14 6h1v1h-1zM15 6h1v1h-1zM19 6h1v1h-1zM22 6h1v1h-1zM24 6h1v1h-1zM25 6h1v1h-1zM26 6h1v1h-1zM28 6h1v1h-1zM4 7h1v1h-1zM6 7h1v1h-1zM7 7h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM12 7h1v1h-1zM13 7h1v1h-1zM14 7h1v1h-1zM15 7h1v1h-1zM16 7h1v1h-1zM17 7h1v1h-1zM18 7h1v1h-1zM20 7h1v1h-1zM22 7h1v1h-1zM24 7h1v1h-1zM25 7h1v1h-1zM26 7h1v1h-1zM28 7h1v1h-1zM4 8h1v1h-1zM6 8h1v1h-1zM7 8h1v1h-1zM8 8h1v1h-1zM10 8h1v1h-1zM13 8h1v1h-1zM15 8h1v1h-1zM16 8h1v1h-1zM17 8h1v1h-1zM20 8h1v1h-1zM22 8h1v1h-1zM24 8h1v1h-1zM25 8h1v1h-1zM26 8h1v1h-1zM28 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM13 9h1v1h-1zM14 9h1v1h-1zM15 9h1v1h-1zM17 9h1v1h-1zM18 9h1v1h-1zM20 9h1v1h-1zM22 9h1v1h-1zM28 9h1v1h-1zM4 10h1v1h-1zM5 10h1v1h-1zM6 10h1v1h-1zM7 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM10 10h1v1h-1zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM23 10h1v1h-1zM24 10h1v1h-1zM25 10h1v1h-1zM26 10h1v1h-1zM27 10h1v1h-1zM28 10h1v1h-1zM12 11h1v1h-1zM13 11h1v1h-1zM14 11h1v1h-1zM15 11h1v1h-1zM16 11h1v1h-1zM19 11h1v1h-1zM4 12h1v1h-1zM10 12h1v1h-1zM12 12h1v1h-1zM13 12h1v1h-1zM14 12h1v1h-1zM17 12h1v1h-1zM18 12h1v1h-1zM19 12h1v1h-1zM20 12h1v1h-1zM21 12h1v1h-1zM22 12h1v1h-1zM25 12h1v1h-1zM26 12h1v1h-1zM27 12h1v1h-1zM5 13h1v1h-1zM6 13h1v1h-1zM7 13h1v1h-1zM8 13h1v1h-1zM11 13h1v1h-1zM12 13h1v1h-1zM15 13h1v1h-1zM16 13h1v1h-1zM18 13h1v1h-1zM19 13h1v1h-1zM23 13h1v1h-1zM24 13h1v1h-1zM25 13h1v1h-1zM26 13h1v1h-1zM27 13h1v1h-1zM6 14h1v1h-1zM9 14h1v1h-1zM10 14h1v1h-1zM11 14h1v1h-1zM12 14h1v1h-1zM14 14h1v1h-1zM16 14h1v1h-1zM17 14h1v1h-1zM19 14h1v1h-1zM20 14h1v1h-1zM21 14h1v1h-1zM23 14h1v1h-1zM24 14h1v1h-1zM25 14h1v1h-1zM27 14h1v1h-1zM28 14h1v1h-1zM5 15h1v1h-1zM7 15h1v1h-1zM8 15h1v1h-1zM13 15h1v1h-1zM14 15h1v1h-1zM16 15h1v1h-1zM18 15h1v1h-1zM19 15h1v1h-1zM21 15h1v1h-1zM23 15h1v1h-1zM25 15h1v1h-1zM28 15h1v1h-1zM6 16h1v1h-1zM7 16h1v1h-1zM10 16h1v1h-1zM12 16h1v1h-1zM14 16h1v1h-1zM16 16h1v1h-1zM19 16h1v1h-1zM22 16h1v1h-1zM23 16h1v1h-1zM28 16h1v1h-1zM4 17h1v1h-1zM7 17h1v1h-1zM8 17h1v1h-1zM11 17h1v1h-1zM12 17h1v1h-1zM13 17h1v1h-1zM17 17h1v1h-1zM19 17h1v1h-1zM20 17h1v1h-1zM23 17h1v1h-1zM27 17h1v1h-1zM4 18h1v1h-1zM8 18h1v1h-1zM10 18h1v1h-1zM14 18h1v1h-1zM15 18h1v1h-1zM16 18h1v1h-1zM17 18h1v1h-1zM18 18h1v1h-1zM19 18h1v1h-1zM20 18h1v1h-1zM21 18h1v1h-1zM23 18h1v1h-1zM24 18h1v1h-1zM25 18h1v1h-1zM27 18h1v1h-1zM28 18h1v1h-1zM4 19h1v1h-1zM6 19h1v1h-1zM7 19h1v1h-1zM8 19h1v1h-1zM12 19h1v1h-1zM13 19h1v1h-1zM15 19h1v1h-1zM20 19h1v1h-1zM21 19h1v1h-1zM22 19h1v1h-1zM23 19h1v1h-1zM25 19h1v1h-1zM26 19h1v1h-1zM28 19h1v1h-1zM4 20h1v1h-1zM6 20h1v1h-1zM7 20h1v1h-1zM10 20h1v1h-1zM11 20h1v1h-1zM13 20h1v1h-1zM15 20h1v1h-1zM16 20h1v1h-1zM17 20h1v1h-1zM18 20h1v1h-1zM19 20h1v1h-1zM20 20h1v1h-1zM21 20h1v1h-1zM22 20h1v1h-1zM23 20h1v1h-1zM24 20h1v1h-1zM26 20h1v1h-1zM12 21h1v1h-1zM13 21h1v1h-1zM14 21h1v1h-1zM16 21h1v1h-1zM17 21h1v1h-1zM20 21h1v1h-1zM24 21h1v1h-1zM4 22h1v1h-1zM5 22h1v1h-1zM6 22h1v1h-1zM7 22h1v1h-1zM8 22h1v1h-1zM9 22h1v1h-1zM10 22h1v1h-1zM14 22h1v1h-1zM15 22h1v1h-1zM16 22h1v1h-1zM17 22h1v1h-1zM20 22h1v1h-1zM22 22h1v1h-1zM24 22h1v1h-1zM28 22h1v1h-1zM4 23h1v1h-1zM10 23h1v1h-1zM13 23h1v1h-1zM14 23h1v1h-1zM15 23h1v1h-1zM16 23h1v1h-1zM18 23h1v1h-1zM19 23h1v1h-1zM20 23h1v1h-1zM24 23h1v1h-1zM27 23h1v1h-1zM28 23h1v1h-1zM4 24h1v1h-1zM6 24h1v1h-1zM7 24h1v1h-1zM8 24h1v1h-1zM10 24h1v1h-1zM14 24h1v1h-1zM17 24h1v1h-1zM19 24h1v1h-1zM20 24h1v1h-1zM21 24h1v1h-1zM22 24h1v1h-1zM23 24h1v1h-1zM24 24h1v1h-1zM26 24h1v1h-1zM4 25h1v1h-1zM6 25h1v1h-1zM7 25h1v1h-1zM8 25h1v1h-1zM10 25h1v1h-1zM14 25h1v1h-1zM15 25h1v1h-1zM17 25h1v1h-1zM18 25h1v1h-1zM21 25h1v1h-1zM22 25h1v1h-1zM27 25h1v1h-1zM28 25h1v1h-1zM4 26h1v1h-1zM6 26h1v1h-1zM7 26h1v1h-1zM8 26h1v1h-1zM10 26h1v1h-1zM14 26h1v1h-1zM17 26h1v1h-1zM18 26h1v1h-1zM20 26h1v1h-1zM25 26h1v1h-1zM26 26h1v1h-1zM28 26h1v1h-1zM4 27h1v1h-1zM10 27h1v1h-1zM13 27h1v1h-1zM14 27h1v1h-1zM16 27h1v1h-1zM18 27h1v1h-1zM20 27h1v1h-1zM21 27h1v1h-1zM22 27h1v1h-1zM23 27h1v1h-1zM24 27h1v1h-1zM28 27h1v1h-1zM4 28h1v1h-1zM5 28h1v1h-1zM6 28h1v1h-1zM7 28h1v1h-1zM8 28h1v1h-1zM9 28h1v1h-1zM10 28h1v1h-1zM12 28h1v1h-1zM14 28h1v1h-1zM15 28h1v1h-1zM16 28h1v1h-1zM20 28h1v1h-1zM22 28h1v1h-1zM25 28h1v1h-1zM28 28h1v1h-1z' },
  bourse: { n: 33, d: 'M4 4h1v1h-1zM5 4h1v1h-1zM6 4h1v1h-1zM7 4h1v1h-1zM8 4h1v1h-1zM9 4h1v1h-1zM10 4h1v1h-1zM12 4h1v1h-1zM13 4h1v1h-1zM15 4h1v1h-1zM17 4h1v1h-1zM18 4h1v1h-1zM22 4h1v1h-1zM23 4h1v1h-1zM24 4h1v1h-1zM25 4h1v1h-1zM26 4h1v1h-1zM27 4h1v1h-1zM28 4h1v1h-1zM4 5h1v1h-1zM10 5h1v1h-1zM12 5h1v1h-1zM15 5h1v1h-1zM22 5h1v1h-1zM28 5h1v1h-1zM4 6h1v1h-1zM6 6h1v1h-1zM7 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM17 6h1v1h-1zM18 6h1v1h-1zM22 6h1v1h-1zM24 6h1v1h-1zM25 6h1v1h-1zM26 6h1v1h-1zM28 6h1v1h-1zM4 7h1v1h-1zM6 7h1v1h-1zM7 7h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM14 7h1v1h-1zM15 7h1v1h-1zM17 7h1v1h-1zM19 7h1v1h-1zM20 7h1v1h-1zM22 7h1v1h-1zM24 7h1v1h-1zM25 7h1v1h-1zM26 7h1v1h-1zM28 7h1v1h-1zM4 8h1v1h-1zM6 8h1v1h-1zM7 8h1v1h-1zM8 8h1v1h-1zM10 8h1v1h-1zM12 8h1v1h-1zM13 8h1v1h-1zM15 8h1v1h-1zM16 8h1v1h-1zM17 8h1v1h-1zM18 8h1v1h-1zM22 8h1v1h-1zM24 8h1v1h-1zM25 8h1v1h-1zM26 8h1v1h-1zM28 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM15 9h1v1h-1zM16 9h1v1h-1zM17 9h1v1h-1zM18 9h1v1h-1zM20 9h1v1h-1zM22 9h1v1h-1zM28 9h1v1h-1zM4 10h1v1h-1zM5 10h1v1h-1zM6 10h1v1h-1zM7 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM10 10h1v1h-1zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM23 10h1v1h-1zM24 10h1v1h-1zM25 10h1v1h-1zM26 10h1v1h-1zM27 10h1v1h-1zM28 10h1v1h-1zM13 11h1v1h-1zM15 11h1v1h-1zM17 11h1v1h-1zM19 11h1v1h-1zM4 12h1v1h-1zM7 12h1v1h-1zM8 12h1v1h-1zM9 12h1v1h-1zM10 12h1v1h-1zM11 12h1v1h-1zM12 12h1v1h-1zM13 12h1v1h-1zM14 12h1v1h-1zM16 12h1v1h-1zM18 12h1v1h-1zM20 12h1v1h-1zM21 12h1v1h-1zM24 12h1v1h-1zM26 12h1v1h-1zM27 12h1v1h-1zM28 12h1v1h-1zM4 13h1v1h-1zM5 13h1v1h-1zM7 13h1v1h-1zM8 13h1v1h-1zM12 13h1v1h-1zM14 13h1v1h-1zM19 13h1v1h-1zM21 13h1v1h-1zM23 13h1v1h-1zM24 13h1v1h-1zM25 13h1v1h-1zM26 13h1v1h-1zM27 13h1v1h-1zM5 14h1v1h-1zM6 14h1v1h-1zM10 14h1v1h-1zM11 14h1v1h-1zM12 14h1v1h-1zM16 14h1v1h-1zM17 14h1v1h-1zM19 14h1v1h-1zM20 14h1v1h-1zM21 14h1v1h-1zM22 14h1v1h-1zM23 14h1v1h-1zM25 14h1v1h-1zM28 14h1v1h-1zM4 15h1v1h-1zM9 15h1v1h-1zM12 15h1v1h-1zM15 15h1v1h-1zM16 15h1v1h-1zM19 15h1v1h-1zM21 15h1v1h-1zM25 15h1v1h-1zM26 15h1v1h-1zM27 15h1v1h-1zM28 15h1v1h-1zM8 16h1v1h-1zM10 16h1v1h-1zM13 16h1v1h-1zM18 16h1v1h-1zM20 16h1v1h-1zM22 16h1v1h-1zM28 16h1v1h-1zM4 17h1v1h-1zM5 17h1v1h-1zM7 17h1v1h-1zM8 17h1v1h-1zM11 17h1v1h-1zM12 17h1v1h-1zM13 17h1v1h-1zM16 17h1v1h-1zM18 17h1v1h-1zM19 17h1v1h-1zM20 17h1v1h-1zM24 17h1v1h-1zM27 17h1v1h-1zM4 18h1v1h-1zM5 18h1v1h-1zM6 18h1v1h-1zM8 18h1v1h-1zM9 18h1v1h-1zM10 18h1v1h-1zM12 18h1v1h-1zM13 18h1v1h-1zM14 18h1v1h-1zM18 18h1v1h-1zM19 18h1v1h-1zM21 18h1v1h-1zM22 18h1v1h-1zM24 18h1v1h-1zM25 18h1v1h-1zM26 18h1v1h-1zM27 18h1v1h-1zM28 18h1v1h-1zM4 19h1v1h-1zM6 19h1v1h-1zM13 19h1v1h-1zM14 19h1v1h-1zM16 19h1v1h-1zM18 19h1v1h-1zM21 19h1v1h-1zM22 19h1v1h-1zM23 19h1v1h-1zM25 19h1v1h-1zM26 19h1v1h-1zM28 19h1v1h-1zM4 20h1v1h-1zM8 20h1v1h-1zM10 20h1v1h-1zM12 20h1v1h-1zM13 20h1v1h-1zM15 20h1v1h-1zM16 20h1v1h-1zM17 20h1v1h-1zM20 20h1v1h-1zM21 20h1v1h-1zM22 20h1v1h-1zM23 20h1v1h-1zM24 20h1v1h-1zM26 20h1v1h-1zM27 20h1v1h-1zM12 21h1v1h-1zM15 21h1v1h-1zM18 21h1v1h-1zM20 21h1v1h-1zM24 21h1v1h-1zM26 21h1v1h-1zM27 21h1v1h-1zM4 22h1v1h-1zM5 22h1v1h-1zM6 22h1v1h-1zM7 22h1v1h-1zM8 22h1v1h-1zM9 22h1v1h-1zM10 22h1v1h-1zM12 22h1v1h-1zM14 22h1v1h-1zM16 22h1v1h-1zM18 22h1v1h-1zM20 22h1v1h-1zM22 22h1v1h-1zM24 22h1v1h-1zM28 22h1v1h-1zM4 23h1v1h-1zM10 23h1v1h-1zM12 23h1v1h-1zM13 23h1v1h-1zM15 23h1v1h-1zM17 23h1v1h-1zM19 23h1v1h-1zM20 23h1v1h-1zM24 23h1v1h-1zM28 23h1v1h-1zM4 24h1v1h-1zM6 24h1v1h-1zM7 24h1v1h-1zM8 24h1v1h-1zM10 24h1v1h-1zM12 24h1v1h-1zM13 24h1v1h-1zM14 24h1v1h-1zM15 24h1v1h-1zM16 24h1v1h-1zM18 24h1v1h-1zM19 24h1v1h-1zM20 24h1v1h-1zM21 24h1v1h-1zM22 24h1v1h-1zM23 24h1v1h-1zM24 24h1v1h-1zM4 25h1v1h-1zM6 25h1v1h-1zM7 25h1v1h-1zM8 25h1v1h-1zM10 25h1v1h-1zM12 25h1v1h-1zM14 25h1v1h-1zM16 25h1v1h-1zM18 25h1v1h-1zM21 25h1v1h-1zM22 25h1v1h-1zM27 25h1v1h-1zM28 25h1v1h-1zM4 26h1v1h-1zM6 26h1v1h-1zM7 26h1v1h-1zM8 26h1v1h-1zM10 26h1v1h-1zM15 26h1v1h-1zM18 26h1v1h-1zM20 26h1v1h-1zM21 26h1v1h-1zM24 26h1v1h-1zM25 26h1v1h-1zM26 26h1v1h-1zM27 26h1v1h-1zM28 26h1v1h-1zM4 27h1v1h-1zM10 27h1v1h-1zM18 27h1v1h-1zM23 27h1v1h-1zM24 27h1v1h-1zM26 27h1v1h-1zM27 27h1v1h-1zM28 27h1v1h-1zM4 28h1v1h-1zM5 28h1v1h-1zM6 28h1v1h-1zM7 28h1v1h-1zM8 28h1v1h-1zM9 28h1v1h-1zM10 28h1v1h-1zM12 28h1v1h-1zM13 28h1v1h-1zM14 28h1v1h-1zM16 28h1v1h-1zM18 28h1v1h-1zM19 28h1v1h-1zM20 28h1v1h-1zM22 28h1v1h-1zM25 28h1v1h-1zM28 28h1v1h-1z' },
  project: { n: 41, d: 'M4 4h1v1h-1zM5 4h1v1h-1zM6 4h1v1h-1zM7 4h1v1h-1zM8 4h1v1h-1zM9 4h1v1h-1zM10 4h1v1h-1zM16 4h1v1h-1zM17 4h1v1h-1zM20 4h1v1h-1zM21 4h1v1h-1zM22 4h1v1h-1zM23 4h1v1h-1zM24 4h1v1h-1zM25 4h1v1h-1zM27 4h1v1h-1zM30 4h1v1h-1zM31 4h1v1h-1zM32 4h1v1h-1zM33 4h1v1h-1zM34 4h1v1h-1zM35 4h1v1h-1zM36 4h1v1h-1zM4 5h1v1h-1zM10 5h1v1h-1zM13 5h1v1h-1zM14 5h1v1h-1zM17 5h1v1h-1zM18 5h1v1h-1zM19 5h1v1h-1zM20 5h1v1h-1zM21 5h1v1h-1zM24 5h1v1h-1zM26 5h1v1h-1zM28 5h1v1h-1zM30 5h1v1h-1zM36 5h1v1h-1zM4 6h1v1h-1zM6 6h1v1h-1zM7 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM13 6h1v1h-1zM15 6h1v1h-1zM16 6h1v1h-1zM17 6h1v1h-1zM20 6h1v1h-1zM21 6h1v1h-1zM22 6h1v1h-1zM23 6h1v1h-1zM24 6h1v1h-1zM25 6h1v1h-1zM26 6h1v1h-1zM27 6h1v1h-1zM30 6h1v1h-1zM32 6h1v1h-1zM33 6h1v1h-1zM34 6h1v1h-1zM36 6h1v1h-1zM4 7h1v1h-1zM6 7h1v1h-1zM7 7h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM12 7h1v1h-1zM18 7h1v1h-1zM20 7h1v1h-1zM23 7h1v1h-1zM24 7h1v1h-1zM26 7h1v1h-1zM27 7h1v1h-1zM30 7h1v1h-1zM32 7h1v1h-1zM33 7h1v1h-1zM34 7h1v1h-1zM36 7h1v1h-1zM4 8h1v1h-1zM6 8h1v1h-1zM7 8h1v1h-1zM8 8h1v1h-1zM10 8h1v1h-1zM12 8h1v1h-1zM13 8h1v1h-1zM15 8h1v1h-1zM17 8h1v1h-1zM19 8h1v1h-1zM21 8h1v1h-1zM22 8h1v1h-1zM25 8h1v1h-1zM27 8h1v1h-1zM30 8h1v1h-1zM32 8h1v1h-1zM33 8h1v1h-1zM34 8h1v1h-1zM36 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM13 9h1v1h-1zM15 9h1v1h-1zM16 9h1v1h-1zM17 9h1v1h-1zM19 9h1v1h-1zM20 9h1v1h-1zM24 9h1v1h-1zM25 9h1v1h-1zM28 9h1v1h-1zM30 9h1v1h-1zM36 9h1v1h-1zM4 10h1v1h-1zM5 10h1v1h-1zM6 10h1v1h-1zM7 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM10 10h1v1h-1zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM28 10h1v1h-1zM30 10h1v1h-1zM31 10h1v1h-1zM32 10h1v1h-1zM33 10h1v1h-1zM34 10h1v1h-1zM35 10h1v1h-1zM36 10h1v1h-1zM12 11h1v1h-1zM19 11h1v1h-1zM25 11h1v1h-1zM26 11h1v1h-1zM27 11h1v1h-1zM28 11h1v1h-1zM4 12h1v1h-1zM6 12h1v1h-1zM7 12h1v1h-1zM8 12h1v1h-1zM9 12h1v1h-1zM10 12h1v1h-1zM14 12h1v1h-1zM16 12h1v1h-1zM17 12h1v1h-1zM18 12h1v1h-1zM19 12h1v1h-1zM21 12h1v1h-1zM22 12h1v1h-1zM26 12h1v1h-1zM28 12h1v1h-1zM30 12h1v1h-1zM31 12h1v1h-1zM32 12h1v1h-1zM33 12h1v1h-1zM34 12h1v1h-1zM6 13h1v1h-1zM11 13h1v1h-1zM13 13h1v1h-1zM15 13h1v1h-1zM20 13h1v1h-1zM22 13h1v1h-1zM23 13h1v1h-1zM24 13h1v1h-1zM25 13h1v1h-1zM26 13h1v1h-1zM27 13h1v1h-1zM30 13h1v1h-1zM31 13h1v1h-1zM33 13h1v1h-1zM34 13h1v1h-1zM36 13h1v1h-1zM4 14h1v1h-1zM5 14h1v1h-1zM6 14h1v1h-1zM8 14h1v1h-1zM10 14h1v1h-1zM11 14h1v1h-1zM12 14h1v1h-1zM19 14h1v1h-1zM22 14h1v1h-1zM24 14h1v1h-1zM25 14h1v1h-1zM32 14h1v1h-1zM34 14h1v1h-1zM4 15h1v1h-1zM8 15h1v1h-1zM11 15h1v1h-1zM15 15h1v1h-1zM18 15h1v1h-1zM23 15h1v1h-1zM25 15h1v1h-1zM26 15h1v1h-1zM29 15h1v1h-1zM32 15h1v1h-1zM33 15h1v1h-1zM34 15h1v1h-1zM4 16h1v1h-1zM7 16h1v1h-1zM8 16h1v1h-1zM10 16h1v1h-1zM11 16h1v1h-1zM12 16h1v1h-1zM13 16h1v1h-1zM14 16h1v1h-1zM16 16h1v1h-1zM19 16h1v1h-1zM22 16h1v1h-1zM26 16h1v1h-1zM28 16h1v1h-1zM29 16h1v1h-1zM31 16h1v1h-1zM32 16h1v1h-1zM33 16h1v1h-1zM35 16h1v1h-1zM6 17h1v1h-1zM7 17h1v1h-1zM8 17h1v1h-1zM9 17h1v1h-1zM12 17h1v1h-1zM15 17h1v1h-1zM18 17h1v1h-1zM19 17h1v1h-1zM20 17h1v1h-1zM21 17h1v1h-1zM24 17h1v1h-1zM25 17h1v1h-1zM27 17h1v1h-1zM30 17h1v1h-1zM33 17h1v1h-1zM35 17h1v1h-1zM36 17h1v1h-1zM5 18h1v1h-1zM6 18h1v1h-1zM7 18h1v1h-1zM8 18h1v1h-1zM9 18h1v1h-1zM10 18h1v1h-1zM11 18h1v1h-1zM12 18h1v1h-1zM16 18h1v1h-1zM17 18h1v1h-1zM18 18h1v1h-1zM21 18h1v1h-1zM23 18h1v1h-1zM29 18h1v1h-1zM30 18h1v1h-1zM33 18h1v1h-1zM35 18h1v1h-1zM4 19h1v1h-1zM9 19h1v1h-1zM11 19h1v1h-1zM12 19h1v1h-1zM13 19h1v1h-1zM14 19h1v1h-1zM15 19h1v1h-1zM16 19h1v1h-1zM17 19h1v1h-1zM18 19h1v1h-1zM20 19h1v1h-1zM23 19h1v1h-1zM24 19h1v1h-1zM25 19h1v1h-1zM26 19h1v1h-1zM28 19h1v1h-1zM29 19h1v1h-1zM30 19h1v1h-1zM32 19h1v1h-1zM33 19h1v1h-1zM34 19h1v1h-1zM9 20h1v1h-1zM10 20h1v1h-1zM13 20h1v1h-1zM14 20h1v1h-1zM15 20h1v1h-1zM16 20h1v1h-1zM17 20h1v1h-1zM20 20h1v1h-1zM21 20h1v1h-1zM23 20h1v1h-1zM26 20h1v1h-1zM28 20h1v1h-1zM29 20h1v1h-1zM31 20h1v1h-1zM32 20h1v1h-1zM33 20h1v1h-1zM36 20h1v1h-1zM5 21h1v1h-1zM7 21h1v1h-1zM8 21h1v1h-1zM11 21h1v1h-1zM13 21h1v1h-1zM14 21h1v1h-1zM18 21h1v1h-1zM20 21h1v1h-1zM21 21h1v1h-1zM22 21h1v1h-1zM23 21h1v1h-1zM24 21h1v1h-1zM26 21h1v1h-1zM27 21h1v1h-1zM30 21h1v1h-1zM31 21h1v1h-1zM33 21h1v1h-1zM34 21h1v1h-1zM35 21h1v1h-1zM36 21h1v1h-1zM6 22h1v1h-1zM8 22h1v1h-1zM9 22h1v1h-1zM10 22h1v1h-1zM11 22h1v1h-1zM14 22h1v1h-1zM15 22h1v1h-1zM17 22h1v1h-1zM19 22h1v1h-1zM21 22h1v1h-1zM25 22h1v1h-1zM29 22h1v1h-1zM30 22h1v1h-1zM31 22h1v1h-1zM32 22h1v1h-1zM34 22h1v1h-1zM35 22h1v1h-1zM13 23h1v1h-1zM14 23h1v1h-1zM16 23h1v1h-1zM17 23h1v1h-1zM18 23h1v1h-1zM19 23h1v1h-1zM21 23h1v1h-1zM22 23h1v1h-1zM23 23h1v1h-1zM24 23h1v1h-1zM25 23h1v1h-1zM31 23h1v1h-1zM32 23h1v1h-1zM33 23h1v1h-1zM34 23h1v1h-1zM35 23h1v1h-1zM36 23h1v1h-1zM5 24h1v1h-1zM7 24h1v1h-1zM9 24h1v1h-1zM10 24h1v1h-1zM13 24h1v1h-1zM15 24h1v1h-1zM16 24h1v1h-1zM17 24h1v1h-1zM18 24h1v1h-1zM19 24h1v1h-1zM20 24h1v1h-1zM23 24h1v1h-1zM27 24h1v1h-1zM28 24h1v1h-1zM31 24h1v1h-1zM32 24h1v1h-1zM33 24h1v1h-1zM4 25h1v1h-1zM7 25h1v1h-1zM8 25h1v1h-1zM9 25h1v1h-1zM11 25h1v1h-1zM13 25h1v1h-1zM15 25h1v1h-1zM16 25h1v1h-1zM19 25h1v1h-1zM22 25h1v1h-1zM25 25h1v1h-1zM27 25h1v1h-1zM30 25h1v1h-1zM31 25h1v1h-1zM33 25h1v1h-1zM34 25h1v1h-1zM36 25h1v1h-1zM4 26h1v1h-1zM7 26h1v1h-1zM8 26h1v1h-1zM10 26h1v1h-1zM11 26h1v1h-1zM12 26h1v1h-1zM13 26h1v1h-1zM14 26h1v1h-1zM18 26h1v1h-1zM19 26h1v1h-1zM20 26h1v1h-1zM22 26h1v1h-1zM28 26h1v1h-1zM29 26h1v1h-1zM31 26h1v1h-1zM34 26h1v1h-1zM35 26h1v1h-1zM4 27h1v1h-1zM8 27h1v1h-1zM13 27h1v1h-1zM14 27h1v1h-1zM19 27h1v1h-1zM25 27h1v1h-1zM26 27h1v1h-1zM27 27h1v1h-1zM28 27h1v1h-1zM29 27h1v1h-1zM30 27h1v1h-1zM32 27h1v1h-1zM33 27h1v1h-1zM34 27h1v1h-1zM36 27h1v1h-1zM4 28h1v1h-1zM6 28h1v1h-1zM7 28h1v1h-1zM8 28h1v1h-1zM9 28h1v1h-1zM10 28h1v1h-1zM15 28h1v1h-1zM18 28h1v1h-1zM19 28h1v1h-1zM20 28h1v1h-1zM21 28h1v1h-1zM23 28h1v1h-1zM26 28h1v1h-1zM28 28h1v1h-1zM29 28h1v1h-1zM30 28h1v1h-1zM31 28h1v1h-1zM32 28h1v1h-1zM12 29h1v1h-1zM13 29h1v1h-1zM17 29h1v1h-1zM18 29h1v1h-1zM20 29h1v1h-1zM23 29h1v1h-1zM28 29h1v1h-1zM32 29h1v1h-1zM34 29h1v1h-1zM36 29h1v1h-1zM4 30h1v1h-1zM5 30h1v1h-1zM6 30h1v1h-1zM7 30h1v1h-1zM8 30h1v1h-1zM9 30h1v1h-1zM10 30h1v1h-1zM14 30h1v1h-1zM15 30h1v1h-1zM18 30h1v1h-1zM19 30h1v1h-1zM20 30h1v1h-1zM22 30h1v1h-1zM25 30h1v1h-1zM26 30h1v1h-1zM27 30h1v1h-1zM28 30h1v1h-1zM30 30h1v1h-1zM32 30h1v1h-1zM34 30h1v1h-1zM35 30h1v1h-1zM4 31h1v1h-1zM10 31h1v1h-1zM12 31h1v1h-1zM15 31h1v1h-1zM18 31h1v1h-1zM20 31h1v1h-1zM24 31h1v1h-1zM25 31h1v1h-1zM26 31h1v1h-1zM27 31h1v1h-1zM28 31h1v1h-1zM32 31h1v1h-1zM33 31h1v1h-1zM34 31h1v1h-1zM35 31h1v1h-1zM4 32h1v1h-1zM6 32h1v1h-1zM7 32h1v1h-1zM8 32h1v1h-1zM10 32h1v1h-1zM12 32h1v1h-1zM18 32h1v1h-1zM22 32h1v1h-1zM24 32h1v1h-1zM28 32h1v1h-1zM29 32h1v1h-1zM30 32h1v1h-1zM31 32h1v1h-1zM32 32h1v1h-1zM33 32h1v1h-1zM35 32h1v1h-1zM4 33h1v1h-1zM6 33h1v1h-1zM7 33h1v1h-1zM8 33h1v1h-1zM10 33h1v1h-1zM12 33h1v1h-1zM13 33h1v1h-1zM15 33h1v1h-1zM18 33h1v1h-1zM19 33h1v1h-1zM20 33h1v1h-1zM23 33h1v1h-1zM25 33h1v1h-1zM26 33h1v1h-1zM27 33h1v1h-1zM29 33h1v1h-1zM32 33h1v1h-1zM34 33h1v1h-1zM35 33h1v1h-1zM36 33h1v1h-1zM4 34h1v1h-1zM6 34h1v1h-1zM7 34h1v1h-1zM8 34h1v1h-1zM10 34h1v1h-1zM12 34h1v1h-1zM13 34h1v1h-1zM14 34h1v1h-1zM15 34h1v1h-1zM16 34h1v1h-1zM18 34h1v1h-1zM21 34h1v1h-1zM22 34h1v1h-1zM24 34h1v1h-1zM25 34h1v1h-1zM27 34h1v1h-1zM30 34h1v1h-1zM31 34h1v1h-1zM33 34h1v1h-1zM34 34h1v1h-1zM4 35h1v1h-1zM10 35h1v1h-1zM15 35h1v1h-1zM16 35h1v1h-1zM18 35h1v1h-1zM20 35h1v1h-1zM22 35h1v1h-1zM23 35h1v1h-1zM24 35h1v1h-1zM25 35h1v1h-1zM26 35h1v1h-1zM27 35h1v1h-1zM29 35h1v1h-1zM30 35h1v1h-1zM32 35h1v1h-1zM33 35h1v1h-1zM34 35h1v1h-1zM4 36h1v1h-1zM5 36h1v1h-1zM6 36h1v1h-1zM7 36h1v1h-1zM8 36h1v1h-1zM9 36h1v1h-1zM10 36h1v1h-1zM12 36h1v1h-1zM13 36h1v1h-1zM14 36h1v1h-1zM16 36h1v1h-1zM17 36h1v1h-1zM18 36h1v1h-1zM21 36h1v1h-1zM22 36h1v1h-1zM24 36h1v1h-1zM26 36h1v1h-1zM27 36h1v1h-1zM28 36h1v1h-1zM29 36h1v1h-1zM31 36h1v1h-1zM35 36h1v1h-1z' },
  offers: { n: 37, d: 'M4 4h1v1h-1zM5 4h1v1h-1zM6 4h1v1h-1zM7 4h1v1h-1zM8 4h1v1h-1zM9 4h1v1h-1zM10 4h1v1h-1zM12 4h1v1h-1zM14 4h1v1h-1zM15 4h1v1h-1zM16 4h1v1h-1zM21 4h1v1h-1zM22 4h1v1h-1zM24 4h1v1h-1zM26 4h1v1h-1zM27 4h1v1h-1zM28 4h1v1h-1zM29 4h1v1h-1zM30 4h1v1h-1zM31 4h1v1h-1zM32 4h1v1h-1zM4 5h1v1h-1zM10 5h1v1h-1zM16 5h1v1h-1zM20 5h1v1h-1zM21 5h1v1h-1zM23 5h1v1h-1zM26 5h1v1h-1zM32 5h1v1h-1zM4 6h1v1h-1zM6 6h1v1h-1zM7 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM13 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM17 6h1v1h-1zM19 6h1v1h-1zM20 6h1v1h-1zM21 6h1v1h-1zM22 6h1v1h-1zM24 6h1v1h-1zM26 6h1v1h-1zM28 6h1v1h-1zM29 6h1v1h-1zM30 6h1v1h-1zM32 6h1v1h-1zM4 7h1v1h-1zM6 7h1v1h-1zM7 7h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM12 7h1v1h-1zM13 7h1v1h-1zM18 7h1v1h-1zM19 7h1v1h-1zM20 7h1v1h-1zM22 7h1v1h-1zM23 7h1v1h-1zM26 7h1v1h-1zM28 7h1v1h-1zM29 7h1v1h-1zM30 7h1v1h-1zM32 7h1v1h-1zM4 8h1v1h-1zM6 8h1v1h-1zM7 8h1v1h-1zM8 8h1v1h-1zM10 8h1v1h-1zM12 8h1v1h-1zM13 8h1v1h-1zM14 8h1v1h-1zM15 8h1v1h-1zM17 8h1v1h-1zM18 8h1v1h-1zM20 8h1v1h-1zM22 8h1v1h-1zM26 8h1v1h-1zM28 8h1v1h-1zM29 8h1v1h-1zM30 8h1v1h-1zM32 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM13 9h1v1h-1zM15 9h1v1h-1zM16 9h1v1h-1zM17 9h1v1h-1zM18 9h1v1h-1zM19 9h1v1h-1zM22 9h1v1h-1zM23 9h1v1h-1zM26 9h1v1h-1zM32 9h1v1h-1zM4 10h1v1h-1zM5 10h1v1h-1zM6 10h1v1h-1zM7 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM10 10h1v1h-1zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM27 10h1v1h-1zM28 10h1v1h-1zM29 10h1v1h-1zM30 10h1v1h-1zM31 10h1v1h-1zM32 10h1v1h-1zM12 11h1v1h-1zM13 11h1v1h-1zM15 11h1v1h-1zM18 11h1v1h-1zM21 11h1v1h-1zM22 11h1v1h-1zM23 11h1v1h-1zM24 11h1v1h-1zM4 12h1v1h-1zM8 12h1v1h-1zM10 12h1v1h-1zM11 12h1v1h-1zM12 12h1v1h-1zM13 12h1v1h-1zM15 12h1v1h-1zM16 12h1v1h-1zM17 12h1v1h-1zM18 12h1v1h-1zM19 12h1v1h-1zM20 12h1v1h-1zM21 12h1v1h-1zM24 12h1v1h-1zM25 12h1v1h-1zM26 12h1v1h-1zM27 12h1v1h-1zM28 12h1v1h-1zM29 12h1v1h-1zM32 12h1v1h-1zM5 13h1v1h-1zM6 13h1v1h-1zM7 13h1v1h-1zM9 13h1v1h-1zM14 13h1v1h-1zM15 13h1v1h-1zM26 13h1v1h-1zM27 13h1v1h-1zM28 13h1v1h-1zM29 13h1v1h-1zM30 13h1v1h-1zM31 13h1v1h-1zM32 13h1v1h-1zM5 14h1v1h-1zM7 14h1v1h-1zM8 14h1v1h-1zM10 14h1v1h-1zM11 14h1v1h-1zM12 14h1v1h-1zM14 14h1v1h-1zM17 14h1v1h-1zM18 14h1v1h-1zM19 14h1v1h-1zM24 14h1v1h-1zM32 14h1v1h-1zM4 15h1v1h-1zM5 15h1v1h-1zM6 15h1v1h-1zM8 15h1v1h-1zM14 15h1v1h-1zM16 15h1v1h-1zM17 15h1v1h-1zM19 15h1v1h-1zM20 15h1v1h-1zM21 15h1v1h-1zM23 15h1v1h-1zM25 15h1v1h-1zM29 15h1v1h-1zM31 15h1v1h-1zM32 15h1v1h-1zM4 16h1v1h-1zM5 16h1v1h-1zM9 16h1v1h-1zM10 16h1v1h-1zM11 16h1v1h-1zM12 16h1v1h-1zM13 16h1v1h-1zM14 16h1v1h-1zM15 16h1v1h-1zM17 16h1v1h-1zM21 16h1v1h-1zM22 16h1v1h-1zM23 16h1v1h-1zM24 16h1v1h-1zM25 16h1v1h-1zM31 16h1v1h-1zM4 17h1v1h-1zM7 17h1v1h-1zM9 17h1v1h-1zM11 17h1v1h-1zM13 17h1v1h-1zM14 17h1v1h-1zM16 17h1v1h-1zM17 17h1v1h-1zM18 17h1v1h-1zM20 17h1v1h-1zM21 17h1v1h-1zM22 17h1v1h-1zM26 17h1v1h-1zM27 17h1v1h-1zM28 17h1v1h-1zM29 17h1v1h-1zM30 17h1v1h-1zM31 17h1v1h-1zM32 17h1v1h-1zM4 18h1v1h-1zM6 18h1v1h-1zM7 18h1v1h-1zM8 18h1v1h-1zM9 18h1v1h-1zM10 18h1v1h-1zM11 18h1v1h-1zM12 18h1v1h-1zM15 18h1v1h-1zM16 18h1v1h-1zM20 18h1v1h-1zM22 18h1v1h-1zM25 18h1v1h-1zM26 18h1v1h-1zM29 18h1v1h-1zM30 18h1v1h-1zM32 18h1v1h-1zM6 19h1v1h-1zM7 19h1v1h-1zM8 19h1v1h-1zM9 19h1v1h-1zM11 19h1v1h-1zM16 19h1v1h-1zM18 19h1v1h-1zM21 19h1v1h-1zM22 19h1v1h-1zM23 19h1v1h-1zM24 19h1v1h-1zM26 19h1v1h-1zM28 19h1v1h-1zM31 19h1v1h-1zM32 19h1v1h-1zM4 20h1v1h-1zM5 20h1v1h-1zM6 20h1v1h-1zM7 20h1v1h-1zM8 20h1v1h-1zM10 20h1v1h-1zM12 20h1v1h-1zM13 20h1v1h-1zM17 20h1v1h-1zM18 20h1v1h-1zM19 20h1v1h-1zM21 20h1v1h-1zM24 20h1v1h-1zM25 20h1v1h-1zM31 20h1v1h-1zM4 21h1v1h-1zM5 21h1v1h-1zM6 21h1v1h-1zM8 21h1v1h-1zM9 21h1v1h-1zM12 21h1v1h-1zM13 21h1v1h-1zM15 21h1v1h-1zM16 21h1v1h-1zM21 21h1v1h-1zM22 21h1v1h-1zM24 21h1v1h-1zM25 21h1v1h-1zM26 21h1v1h-1zM27 21h1v1h-1zM28 21h1v1h-1zM29 21h1v1h-1zM31 21h1v1h-1zM32 21h1v1h-1zM6 22h1v1h-1zM8 22h1v1h-1zM10 22h1v1h-1zM13 22h1v1h-1zM14 22h1v1h-1zM15 22h1v1h-1zM17 22h1v1h-1zM18 22h1v1h-1zM19 22h1v1h-1zM22 22h1v1h-1zM25 22h1v1h-1zM26 22h1v1h-1zM28 22h1v1h-1zM30 22h1v1h-1zM32 22h1v1h-1zM8 23h1v1h-1zM9 23h1v1h-1zM11 23h1v1h-1zM16 23h1v1h-1zM17 23h1v1h-1zM20 23h1v1h-1zM21 23h1v1h-1zM22 23h1v1h-1zM24 23h1v1h-1zM28 23h1v1h-1zM31 23h1v1h-1zM32 23h1v1h-1zM4 24h1v1h-1zM5 24h1v1h-1zM6 24h1v1h-1zM7 24h1v1h-1zM8 24h1v1h-1zM9 24h1v1h-1zM10 24h1v1h-1zM11 24h1v1h-1zM12 24h1v1h-1zM14 24h1v1h-1zM17 24h1v1h-1zM20 24h1v1h-1zM21 24h1v1h-1zM23 24h1v1h-1zM24 24h1v1h-1zM25 24h1v1h-1zM26 24h1v1h-1zM27 24h1v1h-1zM28 24h1v1h-1zM29 24h1v1h-1zM32 24h1v1h-1zM12 25h1v1h-1zM14 25h1v1h-1zM17 25h1v1h-1zM18 25h1v1h-1zM19 25h1v1h-1zM20 25h1v1h-1zM22 25h1v1h-1zM24 25h1v1h-1zM28 25h1v1h-1zM32 25h1v1h-1zM4 26h1v1h-1zM5 26h1v1h-1zM6 26h1v1h-1zM7 26h1v1h-1zM8 26h1v1h-1zM9 26h1v1h-1zM10 26h1v1h-1zM12 26h1v1h-1zM16 26h1v1h-1zM19 26h1v1h-1zM20 26h1v1h-1zM22 26h1v1h-1zM23 26h1v1h-1zM24 26h1v1h-1zM26 26h1v1h-1zM28 26h1v1h-1zM29 26h1v1h-1zM30 26h1v1h-1zM32 26h1v1h-1zM4 27h1v1h-1zM10 27h1v1h-1zM15 27h1v1h-1zM16 27h1v1h-1zM18 27h1v1h-1zM20 27h1v1h-1zM21 27h1v1h-1zM23 27h1v1h-1zM24 27h1v1h-1zM28 27h1v1h-1zM31 27h1v1h-1zM32 27h1v1h-1zM4 28h1v1h-1zM6 28h1v1h-1zM7 28h1v1h-1zM8 28h1v1h-1zM10 28h1v1h-1zM12 28h1v1h-1zM15 28h1v1h-1zM17 28h1v1h-1zM18 28h1v1h-1zM20 28h1v1h-1zM21 28h1v1h-1zM23 28h1v1h-1zM24 28h1v1h-1zM25 28h1v1h-1zM26 28h1v1h-1zM27 28h1v1h-1zM28 28h1v1h-1zM29 28h1v1h-1zM4 29h1v1h-1zM6 29h1v1h-1zM7 29h1v1h-1zM8 29h1v1h-1zM10 29h1v1h-1zM14 29h1v1h-1zM15 29h1v1h-1zM17 29h1v1h-1zM19 29h1v1h-1zM20 29h1v1h-1zM22 29h1v1h-1zM24 29h1v1h-1zM25 29h1v1h-1zM32 29h1v1h-1zM4 30h1v1h-1zM6 30h1v1h-1zM7 30h1v1h-1zM8 30h1v1h-1zM10 30h1v1h-1zM13 30h1v1h-1zM14 30h1v1h-1zM15 30h1v1h-1zM19 30h1v1h-1zM22 30h1v1h-1zM29 30h1v1h-1zM30 30h1v1h-1zM31 30h1v1h-1zM32 30h1v1h-1zM4 31h1v1h-1zM10 31h1v1h-1zM15 31h1v1h-1zM16 31h1v1h-1zM18 31h1v1h-1zM19 31h1v1h-1zM21 31h1v1h-1zM24 31h1v1h-1zM25 31h1v1h-1zM26 31h1v1h-1zM28 31h1v1h-1zM29 31h1v1h-1zM31 31h1v1h-1zM32 31h1v1h-1zM4 32h1v1h-1zM5 32h1v1h-1zM6 32h1v1h-1zM7 32h1v1h-1zM8 32h1v1h-1zM9 32h1v1h-1zM10 32h1v1h-1zM12 32h1v1h-1zM13 32h1v1h-1zM15 32h1v1h-1zM16 32h1v1h-1zM18 32h1v1h-1zM21 32h1v1h-1zM24 32h1v1h-1zM25 32h1v1h-1zM26 32h1v1h-1zM27 32h1v1h-1zM28 32h1v1h-1zM29 32h1v1h-1zM31 32h1v1h-1z' },
  studies: { n: 41, d: 'M4 4h1v1h-1zM5 4h1v1h-1zM6 4h1v1h-1zM7 4h1v1h-1zM8 4h1v1h-1zM9 4h1v1h-1zM10 4h1v1h-1zM13 4h1v1h-1zM14 4h1v1h-1zM15 4h1v1h-1zM16 4h1v1h-1zM20 4h1v1h-1zM22 4h1v1h-1zM23 4h1v1h-1zM24 4h1v1h-1zM25 4h1v1h-1zM27 4h1v1h-1zM30 4h1v1h-1zM31 4h1v1h-1zM32 4h1v1h-1zM33 4h1v1h-1zM34 4h1v1h-1zM35 4h1v1h-1zM36 4h1v1h-1zM4 5h1v1h-1zM10 5h1v1h-1zM14 5h1v1h-1zM15 5h1v1h-1zM19 5h1v1h-1zM20 5h1v1h-1zM22 5h1v1h-1zM24 5h1v1h-1zM28 5h1v1h-1zM30 5h1v1h-1zM36 5h1v1h-1zM4 6h1v1h-1zM6 6h1v1h-1zM7 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM13 6h1v1h-1zM15 6h1v1h-1zM18 6h1v1h-1zM19 6h1v1h-1zM23 6h1v1h-1zM24 6h1v1h-1zM25 6h1v1h-1zM26 6h1v1h-1zM27 6h1v1h-1zM30 6h1v1h-1zM32 6h1v1h-1zM33 6h1v1h-1zM34 6h1v1h-1zM36 6h1v1h-1zM4 7h1v1h-1zM6 7h1v1h-1zM7 7h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM12 7h1v1h-1zM13 7h1v1h-1zM15 7h1v1h-1zM19 7h1v1h-1zM22 7h1v1h-1zM23 7h1v1h-1zM25 7h1v1h-1zM27 7h1v1h-1zM30 7h1v1h-1zM32 7h1v1h-1zM33 7h1v1h-1zM34 7h1v1h-1zM36 7h1v1h-1zM4 8h1v1h-1zM6 8h1v1h-1zM7 8h1v1h-1zM8 8h1v1h-1zM10 8h1v1h-1zM12 8h1v1h-1zM13 8h1v1h-1zM17 8h1v1h-1zM18 8h1v1h-1zM19 8h1v1h-1zM20 8h1v1h-1zM21 8h1v1h-1zM24 8h1v1h-1zM25 8h1v1h-1zM27 8h1v1h-1zM30 8h1v1h-1zM32 8h1v1h-1zM33 8h1v1h-1zM34 8h1v1h-1zM36 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM13 9h1v1h-1zM15 9h1v1h-1zM18 9h1v1h-1zM23 9h1v1h-1zM25 9h1v1h-1zM30 9h1v1h-1zM36 9h1v1h-1zM4 10h1v1h-1zM5 10h1v1h-1zM6 10h1v1h-1zM7 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM10 10h1v1h-1zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM28 10h1v1h-1zM30 10h1v1h-1zM31 10h1v1h-1zM32 10h1v1h-1zM33 10h1v1h-1zM34 10h1v1h-1zM35 10h1v1h-1zM36 10h1v1h-1zM12 11h1v1h-1zM14 11h1v1h-1zM20 11h1v1h-1zM23 11h1v1h-1zM24 11h1v1h-1zM25 11h1v1h-1zM26 11h1v1h-1zM4 12h1v1h-1zM6 12h1v1h-1zM7 12h1v1h-1zM8 12h1v1h-1zM9 12h1v1h-1zM10 12h1v1h-1zM13 12h1v1h-1zM18 12h1v1h-1zM21 12h1v1h-1zM22 12h1v1h-1zM23 12h1v1h-1zM26 12h1v1h-1zM28 12h1v1h-1zM30 12h1v1h-1zM31 12h1v1h-1zM32 12h1v1h-1zM33 12h1v1h-1zM34 12h1v1h-1zM4 13h1v1h-1zM6 13h1v1h-1zM8 13h1v1h-1zM13 13h1v1h-1zM14 13h1v1h-1zM15 13h1v1h-1zM16 13h1v1h-1zM17 13h1v1h-1zM18 13h1v1h-1zM20 13h1v1h-1zM21 13h1v1h-1zM22 13h1v1h-1zM23 13h1v1h-1zM24 13h1v1h-1zM26 13h1v1h-1zM27 13h1v1h-1zM30 13h1v1h-1zM31 13h1v1h-1zM33 13h1v1h-1zM34 13h1v1h-1zM35 13h1v1h-1zM36 13h1v1h-1zM5 14h1v1h-1zM10 14h1v1h-1zM12 14h1v1h-1zM14 14h1v1h-1zM15 14h1v1h-1zM17 14h1v1h-1zM18 14h1v1h-1zM19 14h1v1h-1zM20 14h1v1h-1zM21 14h1v1h-1zM24 14h1v1h-1zM26 14h1v1h-1zM32 14h1v1h-1zM34 14h1v1h-1zM35 14h1v1h-1zM5 15h1v1h-1zM7 15h1v1h-1zM11 15h1v1h-1zM12 15h1v1h-1zM14 15h1v1h-1zM17 15h1v1h-1zM19 15h1v1h-1zM20 15h1v1h-1zM21 15h1v1h-1zM22 15h1v1h-1zM23 15h1v1h-1zM29 15h1v1h-1zM30 15h1v1h-1zM32 15h1v1h-1zM33 15h1v1h-1zM34 15h1v1h-1zM35 15h1v1h-1zM36 15h1v1h-1zM6 16h1v1h-1zM8 16h1v1h-1zM10 16h1v1h-1zM13 16h1v1h-1zM14 16h1v1h-1zM18 16h1v1h-1zM19 16h1v1h-1zM20 16h1v1h-1zM24 16h1v1h-1zM25 16h1v1h-1zM26 16h1v1h-1zM28 16h1v1h-1zM29 16h1v1h-1zM32 16h1v1h-1zM33 16h1v1h-1zM6 17h1v1h-1zM9 17h1v1h-1zM12 17h1v1h-1zM13 17h1v1h-1zM15 17h1v1h-1zM17 17h1v1h-1zM19 17h1v1h-1zM21 17h1v1h-1zM22 17h1v1h-1zM25 17h1v1h-1zM27 17h1v1h-1zM29 17h1v1h-1zM30 17h1v1h-1zM33 17h1v1h-1zM34 17h1v1h-1zM35 17h1v1h-1zM36 17h1v1h-1zM4 18h1v1h-1zM5 18h1v1h-1zM7 18h1v1h-1zM9 18h1v1h-1zM10 18h1v1h-1zM13 18h1v1h-1zM15 18h1v1h-1zM18 18h1v1h-1zM19 18h1v1h-1zM20 18h1v1h-1zM21 18h1v1h-1zM24 18h1v1h-1zM29 18h1v1h-1zM30 18h1v1h-1zM32 18h1v1h-1zM34 18h1v1h-1zM35 18h1v1h-1zM4 19h1v1h-1zM5 19h1v1h-1zM6 19h1v1h-1zM7 19h1v1h-1zM8 19h1v1h-1zM9 19h1v1h-1zM12 19h1v1h-1zM17 19h1v1h-1zM18 19h1v1h-1zM19 19h1v1h-1zM25 19h1v1h-1zM26 19h1v1h-1zM28 19h1v1h-1zM29 19h1v1h-1zM30 19h1v1h-1zM32 19h1v1h-1zM33 19h1v1h-1zM34 19h1v1h-1zM4 20h1v1h-1zM6 20h1v1h-1zM7 20h1v1h-1zM9 20h1v1h-1zM10 20h1v1h-1zM11 20h1v1h-1zM12 20h1v1h-1zM14 20h1v1h-1zM15 20h1v1h-1zM19 20h1v1h-1zM21 20h1v1h-1zM26 20h1v1h-1zM27 20h1v1h-1zM28 20h1v1h-1zM29 20h1v1h-1zM31 20h1v1h-1zM32 20h1v1h-1zM36 20h1v1h-1zM4 21h1v1h-1zM9 21h1v1h-1zM12 21h1v1h-1zM14 21h1v1h-1zM15 21h1v1h-1zM17 21h1v1h-1zM20 21h1v1h-1zM22 21h1v1h-1zM23 21h1v1h-1zM24 21h1v1h-1zM25 21h1v1h-1zM26 21h1v1h-1zM27 21h1v1h-1zM30 21h1v1h-1zM31 21h1v1h-1zM33 21h1v1h-1zM34 21h1v1h-1zM35 21h1v1h-1zM36 21h1v1h-1zM6 22h1v1h-1zM7 22h1v1h-1zM10 22h1v1h-1zM11 22h1v1h-1zM12 22h1v1h-1zM14 22h1v1h-1zM18 22h1v1h-1zM19 22h1v1h-1zM22 22h1v1h-1zM25 22h1v1h-1zM29 22h1v1h-1zM31 22h1v1h-1zM32 22h1v1h-1zM34 22h1v1h-1zM35 22h1v1h-1zM5 23h1v1h-1zM6 23h1v1h-1zM9 23h1v1h-1zM13 23h1v1h-1zM14 23h1v1h-1zM16 23h1v1h-1zM18 23h1v1h-1zM23 23h1v1h-1zM24 23h1v1h-1zM25 23h1v1h-1zM26 23h1v1h-1zM31 23h1v1h-1zM32 23h1v1h-1zM33 23h1v1h-1zM34 23h1v1h-1zM35 23h1v1h-1zM8 24h1v1h-1zM9 24h1v1h-1zM10 24h1v1h-1zM12 24h1v1h-1zM14 24h1v1h-1zM15 24h1v1h-1zM19 24h1v1h-1zM22 24h1v1h-1zM23 24h1v1h-1zM25 24h1v1h-1zM27 24h1v1h-1zM28 24h1v1h-1zM29 24h1v1h-1zM33 24h1v1h-1zM35 24h1v1h-1zM4 25h1v1h-1zM6 25h1v1h-1zM7 25h1v1h-1zM15 25h1v1h-1zM17 25h1v1h-1zM19 25h1v1h-1zM20 25h1v1h-1zM24 25h1v1h-1zM25 25h1v1h-1zM26 25h1v1h-1zM27 25h1v1h-1zM29 25h1v1h-1zM30 25h1v1h-1zM34 25h1v1h-1zM36 25h1v1h-1zM4 26h1v1h-1zM6 26h1v1h-1zM7 26h1v1h-1zM10 26h1v1h-1zM11 26h1v1h-1zM13 26h1v1h-1zM18 26h1v1h-1zM22 26h1v1h-1zM23 26h1v1h-1zM28 26h1v1h-1zM29 26h1v1h-1zM33 26h1v1h-1zM34 26h1v1h-1zM35 26h1v1h-1zM4 27h1v1h-1zM6 27h1v1h-1zM8 27h1v1h-1zM9 27h1v1h-1zM11 27h1v1h-1zM12 27h1v1h-1zM15 27h1v1h-1zM16 27h1v1h-1zM17 27h1v1h-1zM20 27h1v1h-1zM23 27h1v1h-1zM24 27h1v1h-1zM25 27h1v1h-1zM26 27h1v1h-1zM29 27h1v1h-1zM30 27h1v1h-1zM33 27h1v1h-1zM34 27h1v1h-1zM35 27h1v1h-1zM4 28h1v1h-1zM7 28h1v1h-1zM8 28h1v1h-1zM10 28h1v1h-1zM11 28h1v1h-1zM16 28h1v1h-1zM20 28h1v1h-1zM21 28h1v1h-1zM23 28h1v1h-1zM26 28h1v1h-1zM28 28h1v1h-1zM29 28h1v1h-1zM30 28h1v1h-1zM31 28h1v1h-1zM32 28h1v1h-1zM33 28h1v1h-1zM35 28h1v1h-1zM36 28h1v1h-1zM12 29h1v1h-1zM13 29h1v1h-1zM15 29h1v1h-1zM18 29h1v1h-1zM20 29h1v1h-1zM21 29h1v1h-1zM23 29h1v1h-1zM28 29h1v1h-1zM32 29h1v1h-1zM34 29h1v1h-1zM36 29h1v1h-1zM4 30h1v1h-1zM5 30h1v1h-1zM6 30h1v1h-1zM7 30h1v1h-1zM8 30h1v1h-1zM9 30h1v1h-1zM10 30h1v1h-1zM14 30h1v1h-1zM16 30h1v1h-1zM17 30h1v1h-1zM19 30h1v1h-1zM20 30h1v1h-1zM21 30h1v1h-1zM26 30h1v1h-1zM27 30h1v1h-1zM28 30h1v1h-1zM30 30h1v1h-1zM32 30h1v1h-1zM34 30h1v1h-1zM35 30h1v1h-1zM4 31h1v1h-1zM10 31h1v1h-1zM12 31h1v1h-1zM20 31h1v1h-1zM21 31h1v1h-1zM22 31h1v1h-1zM24 31h1v1h-1zM27 31h1v1h-1zM28 31h1v1h-1zM32 31h1v1h-1zM33 31h1v1h-1zM34 31h1v1h-1zM35 31h1v1h-1zM36 31h1v1h-1zM4 32h1v1h-1zM6 32h1v1h-1zM7 32h1v1h-1zM8 32h1v1h-1zM10 32h1v1h-1zM12 32h1v1h-1zM15 32h1v1h-1zM16 32h1v1h-1zM20 32h1v1h-1zM24 32h1v1h-1zM25 32h1v1h-1zM26 32h1v1h-1zM28 32h1v1h-1zM29 32h1v1h-1zM30 32h1v1h-1zM31 32h1v1h-1zM32 32h1v1h-1zM33 32h1v1h-1zM35 32h1v1h-1zM36 32h1v1h-1zM4 33h1v1h-1zM6 33h1v1h-1zM7 33h1v1h-1zM8 33h1v1h-1zM10 33h1v1h-1zM12 33h1v1h-1zM13 33h1v1h-1zM14 33h1v1h-1zM15 33h1v1h-1zM19 33h1v1h-1zM22 33h1v1h-1zM25 33h1v1h-1zM27 33h1v1h-1zM29 33h1v1h-1zM32 33h1v1h-1zM33 33h1v1h-1zM34 33h1v1h-1zM36 33h1v1h-1zM4 34h1v1h-1zM6 34h1v1h-1zM7 34h1v1h-1zM8 34h1v1h-1zM10 34h1v1h-1zM12 34h1v1h-1zM14 34h1v1h-1zM15 34h1v1h-1zM16 34h1v1h-1zM18 34h1v1h-1zM19 34h1v1h-1zM20 34h1v1h-1zM21 34h1v1h-1zM22 34h1v1h-1zM24 34h1v1h-1zM25 34h1v1h-1zM27 34h1v1h-1zM30 34h1v1h-1zM31 34h1v1h-1zM34 34h1v1h-1zM4 35h1v1h-1zM10 35h1v1h-1zM14 35h1v1h-1zM15 35h1v1h-1zM16 35h1v1h-1zM19 35h1v1h-1zM22 35h1v1h-1zM25 35h1v1h-1zM26 35h1v1h-1zM29 35h1v1h-1zM32 35h1v1h-1zM33 35h1v1h-1zM34 35h1v1h-1zM4 36h1v1h-1zM5 36h1v1h-1zM6 36h1v1h-1zM7 36h1v1h-1zM8 36h1v1h-1zM9 36h1v1h-1zM10 36h1v1h-1zM12 36h1v1h-1zM13 36h1v1h-1zM15 36h1v1h-1zM17 36h1v1h-1zM19 36h1v1h-1zM21 36h1v1h-1zM22 36h1v1h-1zM24 36h1v1h-1zM26 36h1v1h-1zM27 36h1v1h-1zM28 36h1v1h-1zM29 36h1v1h-1zM31 36h1v1h-1zM35 36h1v1h-1z' },
  pm: { n: 41, d: 'M4 4h1v1h-1zM5 4h1v1h-1zM6 4h1v1h-1zM7 4h1v1h-1zM8 4h1v1h-1zM9 4h1v1h-1zM10 4h1v1h-1zM13 4h1v1h-1zM18 4h1v1h-1zM20 4h1v1h-1zM22 4h1v1h-1zM23 4h1v1h-1zM24 4h1v1h-1zM25 4h1v1h-1zM27 4h1v1h-1zM30 4h1v1h-1zM31 4h1v1h-1zM32 4h1v1h-1zM33 4h1v1h-1zM34 4h1v1h-1zM35 4h1v1h-1zM36 4h1v1h-1zM4 5h1v1h-1zM10 5h1v1h-1zM13 5h1v1h-1zM16 5h1v1h-1zM19 5h1v1h-1zM20 5h1v1h-1zM22 5h1v1h-1zM24 5h1v1h-1zM25 5h1v1h-1zM26 5h1v1h-1zM28 5h1v1h-1zM30 5h1v1h-1zM36 5h1v1h-1zM4 6h1v1h-1zM6 6h1v1h-1zM7 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM23 6h1v1h-1zM24 6h1v1h-1zM25 6h1v1h-1zM27 6h1v1h-1zM30 6h1v1h-1zM32 6h1v1h-1zM33 6h1v1h-1zM34 6h1v1h-1zM36 6h1v1h-1zM4 7h1v1h-1zM6 7h1v1h-1zM7 7h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM12 7h1v1h-1zM14 7h1v1h-1zM15 7h1v1h-1zM16 7h1v1h-1zM22 7h1v1h-1zM23 7h1v1h-1zM25 7h1v1h-1zM27 7h1v1h-1zM30 7h1v1h-1zM32 7h1v1h-1zM33 7h1v1h-1zM34 7h1v1h-1zM36 7h1v1h-1zM4 8h1v1h-1zM6 8h1v1h-1zM7 8h1v1h-1zM8 8h1v1h-1zM10 8h1v1h-1zM12 8h1v1h-1zM13 8h1v1h-1zM14 8h1v1h-1zM18 8h1v1h-1zM19 8h1v1h-1zM20 8h1v1h-1zM21 8h1v1h-1zM24 8h1v1h-1zM25 8h1v1h-1zM27 8h1v1h-1zM30 8h1v1h-1zM32 8h1v1h-1zM33 8h1v1h-1zM34 8h1v1h-1zM36 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM13 9h1v1h-1zM14 9h1v1h-1zM16 9h1v1h-1zM23 9h1v1h-1zM25 9h1v1h-1zM28 9h1v1h-1zM30 9h1v1h-1zM36 9h1v1h-1zM4 10h1v1h-1zM5 10h1v1h-1zM6 10h1v1h-1zM7 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM10 10h1v1h-1zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM28 10h1v1h-1zM30 10h1v1h-1zM31 10h1v1h-1zM32 10h1v1h-1zM33 10h1v1h-1zM34 10h1v1h-1zM35 10h1v1h-1zM36 10h1v1h-1zM12 11h1v1h-1zM13 11h1v1h-1zM16 11h1v1h-1zM20 11h1v1h-1zM23 11h1v1h-1zM24 11h1v1h-1zM25 11h1v1h-1zM26 11h1v1h-1zM27 11h1v1h-1zM4 12h1v1h-1zM6 12h1v1h-1zM7 12h1v1h-1zM8 12h1v1h-1zM9 12h1v1h-1zM10 12h1v1h-1zM16 12h1v1h-1zM17 12h1v1h-1zM18 12h1v1h-1zM21 12h1v1h-1zM22 12h1v1h-1zM23 12h1v1h-1zM26 12h1v1h-1zM27 12h1v1h-1zM28 12h1v1h-1zM30 12h1v1h-1zM31 12h1v1h-1zM32 12h1v1h-1zM33 12h1v1h-1zM34 12h1v1h-1zM4 13h1v1h-1zM5 13h1v1h-1zM8 13h1v1h-1zM9 13h1v1h-1zM11 13h1v1h-1zM14 13h1v1h-1zM15 13h1v1h-1zM17 13h1v1h-1zM20 13h1v1h-1zM21 13h1v1h-1zM22 13h1v1h-1zM23 13h1v1h-1zM24 13h1v1h-1zM26 13h1v1h-1zM27 13h1v1h-1zM30 13h1v1h-1zM31 13h1v1h-1zM33 13h1v1h-1zM34 13h1v1h-1zM35 13h1v1h-1zM36 13h1v1h-1zM6 14h1v1h-1zM10 14h1v1h-1zM11 14h1v1h-1zM12 14h1v1h-1zM14 14h1v1h-1zM17 14h1v1h-1zM18 14h1v1h-1zM19 14h1v1h-1zM21 14h1v1h-1zM24 14h1v1h-1zM26 14h1v1h-1zM32 14h1v1h-1zM34 14h1v1h-1zM35 14h1v1h-1zM5 15h1v1h-1zM7 15h1v1h-1zM8 15h1v1h-1zM13 15h1v1h-1zM14 15h1v1h-1zM15 15h1v1h-1zM16 15h1v1h-1zM17 15h1v1h-1zM21 15h1v1h-1zM22 15h1v1h-1zM23 15h1v1h-1zM29 15h1v1h-1zM32 15h1v1h-1zM33 15h1v1h-1zM34 15h1v1h-1zM4 16h1v1h-1zM6 16h1v1h-1zM7 16h1v1h-1zM10 16h1v1h-1zM12 16h1v1h-1zM13 16h1v1h-1zM16 16h1v1h-1zM18 16h1v1h-1zM19 16h1v1h-1zM20 16h1v1h-1zM24 16h1v1h-1zM25 16h1v1h-1zM26 16h1v1h-1zM28 16h1v1h-1zM29 16h1v1h-1zM31 16h1v1h-1zM32 16h1v1h-1zM33 16h1v1h-1zM35 16h1v1h-1zM4 17h1v1h-1zM5 17h1v1h-1zM6 17h1v1h-1zM8 17h1v1h-1zM9 17h1v1h-1zM12 17h1v1h-1zM13 17h1v1h-1zM14 17h1v1h-1zM16 17h1v1h-1zM17 17h1v1h-1zM19 17h1v1h-1zM21 17h1v1h-1zM22 17h1v1h-1zM25 17h1v1h-1zM27 17h1v1h-1zM30 17h1v1h-1zM35 17h1v1h-1zM36 17h1v1h-1zM4 18h1v1h-1zM5 18h1v1h-1zM7 18h1v1h-1zM8 18h1v1h-1zM9 18h1v1h-1zM10 18h1v1h-1zM11 18h1v1h-1zM12 18h1v1h-1zM15 18h1v1h-1zM18 18h1v1h-1zM19 18h1v1h-1zM20 18h1v1h-1zM21 18h1v1h-1zM24 18h1v1h-1zM29 18h1v1h-1zM30 18h1v1h-1zM31 18h1v1h-1zM32 18h1v1h-1zM33 18h1v1h-1zM34 18h1v1h-1zM35 18h1v1h-1zM5 19h1v1h-1zM6 19h1v1h-1zM7 19h1v1h-1zM9 19h1v1h-1zM12 19h1v1h-1zM13 19h1v1h-1zM15 19h1v1h-1zM16 19h1v1h-1zM19 19h1v1h-1zM25 19h1v1h-1zM26 19h1v1h-1zM29 19h1v1h-1zM30 19h1v1h-1zM32 19h1v1h-1zM33 19h1v1h-1zM34 19h1v1h-1zM6 20h1v1h-1zM10 20h1v1h-1zM11 20h1v1h-1zM14 20h1v1h-1zM15 20h1v1h-1zM16 20h1v1h-1zM17 20h1v1h-1zM18 20h1v1h-1zM19 20h1v1h-1zM20 20h1v1h-1zM21 20h1v1h-1zM26 20h1v1h-1zM28 20h1v1h-1zM29 20h1v1h-1zM31 20h1v1h-1zM32 20h1v1h-1zM33 20h1v1h-1zM34 20h1v1h-1zM36 20h1v1h-1zM5 21h1v1h-1zM6 21h1v1h-1zM7 21h1v1h-1zM8 21h1v1h-1zM11 21h1v1h-1zM12 21h1v1h-1zM14 21h1v1h-1zM16 21h1v1h-1zM17 21h1v1h-1zM20 21h1v1h-1zM22 21h1v1h-1zM23 21h1v1h-1zM24 21h1v1h-1zM25 21h1v1h-1zM26 21h1v1h-1zM27 21h1v1h-1zM30 21h1v1h-1zM31 21h1v1h-1zM33 21h1v1h-1zM34 21h1v1h-1zM35 21h1v1h-1zM36 21h1v1h-1zM4 22h1v1h-1zM5 22h1v1h-1zM9 22h1v1h-1zM10 22h1v1h-1zM11 22h1v1h-1zM14 22h1v1h-1zM19 22h1v1h-1zM22 22h1v1h-1zM25 22h1v1h-1zM29 22h1v1h-1zM31 22h1v1h-1zM32 22h1v1h-1zM34 22h1v1h-1zM35 22h1v1h-1zM5 23h1v1h-1zM6 23h1v1h-1zM7 23h1v1h-1zM8 23h1v1h-1zM9 23h1v1h-1zM11 23h1v1h-1zM12 23h1v1h-1zM14 23h1v1h-1zM15 23h1v1h-1zM16 23h1v1h-1zM17 23h1v1h-1zM19 23h1v1h-1zM23 23h1v1h-1zM24 23h1v1h-1zM25 23h1v1h-1zM26 23h1v1h-1zM29 23h1v1h-1zM30 23h1v1h-1zM31 23h1v1h-1zM32 23h1v1h-1zM33 23h1v1h-1zM34 23h1v1h-1zM36 23h1v1h-1zM4 24h1v1h-1zM5 24h1v1h-1zM8 24h1v1h-1zM9 24h1v1h-1zM10 24h1v1h-1zM12 24h1v1h-1zM15 24h1v1h-1zM16 24h1v1h-1zM17 24h1v1h-1zM18 24h1v1h-1zM19 24h1v1h-1zM22 24h1v1h-1zM23 24h1v1h-1zM25 24h1v1h-1zM27 24h1v1h-1zM28 24h1v1h-1zM29 24h1v1h-1zM31 24h1v1h-1zM32 24h1v1h-1zM33 24h1v1h-1zM4 25h1v1h-1zM6 25h1v1h-1zM7 25h1v1h-1zM9 25h1v1h-1zM11 25h1v1h-1zM12 25h1v1h-1zM15 25h1v1h-1zM16 25h1v1h-1zM17 25h1v1h-1zM18 25h1v1h-1zM19 25h1v1h-1zM20 25h1v1h-1zM24 25h1v1h-1zM25 25h1v1h-1zM26 25h1v1h-1zM27 25h1v1h-1zM30 25h1v1h-1zM33 25h1v1h-1zM36 25h1v1h-1zM4 26h1v1h-1zM6 26h1v1h-1zM8 26h1v1h-1zM9 26h1v1h-1zM10 26h1v1h-1zM12 26h1v1h-1zM13 26h1v1h-1zM15 26h1v1h-1zM17 26h1v1h-1zM22 26h1v1h-1zM23 26h1v1h-1zM29 26h1v1h-1zM33 26h1v1h-1zM35 26h1v1h-1zM4 27h1v1h-1zM6 27h1v1h-1zM8 27h1v1h-1zM11 27h1v1h-1zM13 27h1v1h-1zM18 27h1v1h-1zM20 27h1v1h-1zM23 27h1v1h-1zM24 27h1v1h-1zM25 27h1v1h-1zM26 27h1v1h-1zM29 27h1v1h-1zM30 27h1v1h-1zM31 27h1v1h-1zM33 27h1v1h-1zM34 27h1v1h-1zM35 27h1v1h-1zM4 28h1v1h-1zM6 28h1v1h-1zM7 28h1v1h-1zM9 28h1v1h-1zM10 28h1v1h-1zM12 28h1v1h-1zM15 28h1v1h-1zM16 28h1v1h-1zM17 28h1v1h-1zM18 28h1v1h-1zM20 28h1v1h-1zM21 28h1v1h-1zM23 28h1v1h-1zM26 28h1v1h-1zM27 28h1v1h-1zM28 28h1v1h-1zM29 28h1v1h-1zM30 28h1v1h-1zM31 28h1v1h-1zM32 28h1v1h-1zM35 28h1v1h-1zM36 28h1v1h-1zM12 29h1v1h-1zM13 29h1v1h-1zM17 29h1v1h-1zM20 29h1v1h-1zM21 29h1v1h-1zM23 29h1v1h-1zM28 29h1v1h-1zM32 29h1v1h-1zM34 29h1v1h-1zM35 29h1v1h-1zM36 29h1v1h-1zM4 30h1v1h-1zM5 30h1v1h-1zM6 30h1v1h-1zM7 30h1v1h-1zM8 30h1v1h-1zM9 30h1v1h-1zM10 30h1v1h-1zM16 30h1v1h-1zM19 30h1v1h-1zM20 30h1v1h-1zM21 30h1v1h-1zM26 30h1v1h-1zM27 30h1v1h-1zM28 30h1v1h-1zM30 30h1v1h-1zM32 30h1v1h-1zM34 30h1v1h-1zM35 30h1v1h-1zM4 31h1v1h-1zM10 31h1v1h-1zM12 31h1v1h-1zM17 31h1v1h-1zM18 31h1v1h-1zM20 31h1v1h-1zM21 31h1v1h-1zM22 31h1v1h-1zM24 31h1v1h-1zM27 31h1v1h-1zM28 31h1v1h-1zM32 31h1v1h-1zM33 31h1v1h-1zM34 31h1v1h-1zM35 31h1v1h-1zM4 32h1v1h-1zM6 32h1v1h-1zM7 32h1v1h-1zM8 32h1v1h-1zM10 32h1v1h-1zM12 32h1v1h-1zM13 32h1v1h-1zM14 32h1v1h-1zM16 32h1v1h-1zM18 32h1v1h-1zM20 32h1v1h-1zM24 32h1v1h-1zM25 32h1v1h-1zM26 32h1v1h-1zM28 32h1v1h-1zM29 32h1v1h-1zM30 32h1v1h-1zM31 32h1v1h-1zM32 32h1v1h-1zM33 32h1v1h-1zM35 32h1v1h-1zM4 33h1v1h-1zM6 33h1v1h-1zM7 33h1v1h-1zM8 33h1v1h-1zM10 33h1v1h-1zM12 33h1v1h-1zM14 33h1v1h-1zM15 33h1v1h-1zM18 33h1v1h-1zM19 33h1v1h-1zM22 33h1v1h-1zM25 33h1v1h-1zM27 33h1v1h-1zM29 33h1v1h-1zM32 33h1v1h-1zM33 33h1v1h-1zM36 33h1v1h-1zM4 34h1v1h-1zM6 34h1v1h-1zM7 34h1v1h-1zM8 34h1v1h-1zM10 34h1v1h-1zM12 34h1v1h-1zM13 34h1v1h-1zM16 34h1v1h-1zM17 34h1v1h-1zM18 34h1v1h-1zM19 34h1v1h-1zM20 34h1v1h-1zM21 34h1v1h-1zM22 34h1v1h-1zM24 34h1v1h-1zM25 34h1v1h-1zM27 34h1v1h-1zM30 34h1v1h-1zM31 34h1v1h-1zM33 34h1v1h-1zM34 34h1v1h-1zM4 35h1v1h-1zM10 35h1v1h-1zM18 35h1v1h-1zM19 35h1v1h-1zM22 35h1v1h-1zM25 35h1v1h-1zM26 35h1v1h-1zM29 35h1v1h-1zM32 35h1v1h-1zM33 35h1v1h-1zM34 35h1v1h-1zM4 36h1v1h-1zM5 36h1v1h-1zM6 36h1v1h-1zM7 36h1v1h-1zM8 36h1v1h-1zM9 36h1v1h-1zM10 36h1v1h-1zM12 36h1v1h-1zM13 36h1v1h-1zM14 36h1v1h-1zM15 36h1v1h-1zM18 36h1v1h-1zM19 36h1v1h-1zM21 36h1v1h-1zM22 36h1v1h-1zM24 36h1v1h-1zM26 36h1v1h-1zM27 36h1v1h-1zM28 36h1v1h-1zM29 36h1v1h-1zM31 36h1v1h-1zM35 36h1v1h-1z' },
  marketing: { n: 37, d: 'M4 4h1v1h-1zM5 4h1v1h-1zM6 4h1v1h-1zM7 4h1v1h-1zM8 4h1v1h-1zM9 4h1v1h-1zM10 4h1v1h-1zM15 4h1v1h-1zM19 4h1v1h-1zM20 4h1v1h-1zM21 4h1v1h-1zM22 4h1v1h-1zM23 4h1v1h-1zM26 4h1v1h-1zM27 4h1v1h-1zM28 4h1v1h-1zM29 4h1v1h-1zM30 4h1v1h-1zM31 4h1v1h-1zM32 4h1v1h-1zM4 5h1v1h-1zM10 5h1v1h-1zM13 5h1v1h-1zM14 5h1v1h-1zM16 5h1v1h-1zM21 5h1v1h-1zM24 5h1v1h-1zM26 5h1v1h-1zM32 5h1v1h-1zM4 6h1v1h-1zM6 6h1v1h-1zM7 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM13 6h1v1h-1zM14 6h1v1h-1zM15 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM24 6h1v1h-1zM26 6h1v1h-1zM28 6h1v1h-1zM29 6h1v1h-1zM30 6h1v1h-1zM32 6h1v1h-1zM4 7h1v1h-1zM6 7h1v1h-1zM7 7h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM12 7h1v1h-1zM13 7h1v1h-1zM14 7h1v1h-1zM15 7h1v1h-1zM16 7h1v1h-1zM21 7h1v1h-1zM23 7h1v1h-1zM26 7h1v1h-1zM28 7h1v1h-1zM29 7h1v1h-1zM30 7h1v1h-1zM32 7h1v1h-1zM4 8h1v1h-1zM6 8h1v1h-1zM7 8h1v1h-1zM8 8h1v1h-1zM10 8h1v1h-1zM12 8h1v1h-1zM13 8h1v1h-1zM14 8h1v1h-1zM16 8h1v1h-1zM17 8h1v1h-1zM18 8h1v1h-1zM19 8h1v1h-1zM22 8h1v1h-1zM23 8h1v1h-1zM24 8h1v1h-1zM26 8h1v1h-1zM28 8h1v1h-1zM29 8h1v1h-1zM30 8h1v1h-1zM32 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM13 9h1v1h-1zM15 9h1v1h-1zM17 9h1v1h-1zM18 9h1v1h-1zM19 9h1v1h-1zM20 9h1v1h-1zM22 9h1v1h-1zM24 9h1v1h-1zM26 9h1v1h-1zM32 9h1v1h-1zM4 10h1v1h-1zM5 10h1v1h-1zM6 10h1v1h-1zM7 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM10 10h1v1h-1zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM27 10h1v1h-1zM28 10h1v1h-1zM29 10h1v1h-1zM30 10h1v1h-1zM31 10h1v1h-1zM32 10h1v1h-1zM12 11h1v1h-1zM14 11h1v1h-1zM17 11h1v1h-1zM20 11h1v1h-1zM23 11h1v1h-1zM24 11h1v1h-1zM4 12h1v1h-1zM6 12h1v1h-1zM7 12h1v1h-1zM8 12h1v1h-1zM9 12h1v1h-1zM10 12h1v1h-1zM13 12h1v1h-1zM14 12h1v1h-1zM18 12h1v1h-1zM19 12h1v1h-1zM21 12h1v1h-1zM23 12h1v1h-1zM26 12h1v1h-1zM27 12h1v1h-1zM28 12h1v1h-1zM29 12h1v1h-1zM30 12h1v1h-1zM7 13h1v1h-1zM8 13h1v1h-1zM14 13h1v1h-1zM16 13h1v1h-1zM20 13h1v1h-1zM23 13h1v1h-1zM24 13h1v1h-1zM25 13h1v1h-1zM26 13h1v1h-1zM27 13h1v1h-1zM28 13h1v1h-1zM32 13h1v1h-1zM8 14h1v1h-1zM10 14h1v1h-1zM13 14h1v1h-1zM16 14h1v1h-1zM19 14h1v1h-1zM21 14h1v1h-1zM22 14h1v1h-1zM24 14h1v1h-1zM26 14h1v1h-1zM27 14h1v1h-1zM28 14h1v1h-1zM4 15h1v1h-1zM6 15h1v1h-1zM7 15h1v1h-1zM14 15h1v1h-1zM15 15h1v1h-1zM18 15h1v1h-1zM20 15h1v1h-1zM22 15h1v1h-1zM23 15h1v1h-1zM25 15h1v1h-1zM26 15h1v1h-1zM27 15h1v1h-1zM28 15h1v1h-1zM29 15h1v1h-1zM31 15h1v1h-1zM4 16h1v1h-1zM6 16h1v1h-1zM8 16h1v1h-1zM9 16h1v1h-1zM10 16h1v1h-1zM11 16h1v1h-1zM14 16h1v1h-1zM15 16h1v1h-1zM16 16h1v1h-1zM21 16h1v1h-1zM22 16h1v1h-1zM29 16h1v1h-1zM30 16h1v1h-1zM6 17h1v1h-1zM7 17h1v1h-1zM8 17h1v1h-1zM11 17h1v1h-1zM12 17h1v1h-1zM13 17h1v1h-1zM16 17h1v1h-1zM17 17h1v1h-1zM18 17h1v1h-1zM20 17h1v1h-1zM21 17h1v1h-1zM22 17h1v1h-1zM23 17h1v1h-1zM24 17h1v1h-1zM25 17h1v1h-1zM26 17h1v1h-1zM27 17h1v1h-1zM28 17h1v1h-1zM32 17h1v1h-1zM4 18h1v1h-1zM5 18h1v1h-1zM7 18h1v1h-1zM9 18h1v1h-1zM10 18h1v1h-1zM15 18h1v1h-1zM17 18h1v1h-1zM18 18h1v1h-1zM19 18h1v1h-1zM20 18h1v1h-1zM21 18h1v1h-1zM25 18h1v1h-1zM27 18h1v1h-1zM28 18h1v1h-1zM29 18h1v1h-1zM30 18h1v1h-1zM5 19h1v1h-1zM9 19h1v1h-1zM14 19h1v1h-1zM15 19h1v1h-1zM16 19h1v1h-1zM17 19h1v1h-1zM19 19h1v1h-1zM23 19h1v1h-1zM24 19h1v1h-1zM27 19h1v1h-1zM31 19h1v1h-1zM4 20h1v1h-1zM6 20h1v1h-1zM7 20h1v1h-1zM8 20h1v1h-1zM9 20h1v1h-1zM10 20h1v1h-1zM13 20h1v1h-1zM18 20h1v1h-1zM21 20h1v1h-1zM23 20h1v1h-1zM29 20h1v1h-1zM30 20h1v1h-1zM4 21h1v1h-1zM5 21h1v1h-1zM6 21h1v1h-1zM9 21h1v1h-1zM13 21h1v1h-1zM15 21h1v1h-1zM20 21h1v1h-1zM21 21h1v1h-1zM22 21h1v1h-1zM23 21h1v1h-1zM26 21h1v1h-1zM27 21h1v1h-1zM28 21h1v1h-1zM30 21h1v1h-1zM32 21h1v1h-1zM4 22h1v1h-1zM6 22h1v1h-1zM8 22h1v1h-1zM10 22h1v1h-1zM11 22h1v1h-1zM14 22h1v1h-1zM15 22h1v1h-1zM16 22h1v1h-1zM19 22h1v1h-1zM25 22h1v1h-1zM27 22h1v1h-1zM30 22h1v1h-1zM4 23h1v1h-1zM7 23h1v1h-1zM8 23h1v1h-1zM11 23h1v1h-1zM14 23h1v1h-1zM15 23h1v1h-1zM16 23h1v1h-1zM18 23h1v1h-1zM19 23h1v1h-1zM20 23h1v1h-1zM24 23h1v1h-1zM26 23h1v1h-1zM27 23h1v1h-1zM31 23h1v1h-1zM4 24h1v1h-1zM7 24h1v1h-1zM8 24h1v1h-1zM10 24h1v1h-1zM12 24h1v1h-1zM13 24h1v1h-1zM14 24h1v1h-1zM16 24h1v1h-1zM19 24h1v1h-1zM20 24h1v1h-1zM21 24h1v1h-1zM24 24h1v1h-1zM25 24h1v1h-1zM26 24h1v1h-1zM27 24h1v1h-1zM28 24h1v1h-1zM30 24h1v1h-1zM31 24h1v1h-1zM32 24h1v1h-1zM12 25h1v1h-1zM13 25h1v1h-1zM17 25h1v1h-1zM18 25h1v1h-1zM20 25h1v1h-1zM22 25h1v1h-1zM23 25h1v1h-1zM24 25h1v1h-1zM28 25h1v1h-1zM29 25h1v1h-1zM30 25h1v1h-1zM31 25h1v1h-1zM32 25h1v1h-1zM4 26h1v1h-1zM5 26h1v1h-1zM6 26h1v1h-1zM7 26h1v1h-1zM8 26h1v1h-1zM9 26h1v1h-1zM10 26h1v1h-1zM15 26h1v1h-1zM16 26h1v1h-1zM17 26h1v1h-1zM18 26h1v1h-1zM19 26h1v1h-1zM20 26h1v1h-1zM22 26h1v1h-1zM23 26h1v1h-1zM24 26h1v1h-1zM26 26h1v1h-1zM28 26h1v1h-1zM29 26h1v1h-1zM30 26h1v1h-1zM4 27h1v1h-1zM10 27h1v1h-1zM12 27h1v1h-1zM13 27h1v1h-1zM14 27h1v1h-1zM15 27h1v1h-1zM17 27h1v1h-1zM19 27h1v1h-1zM20 27h1v1h-1zM23 27h1v1h-1zM24 27h1v1h-1zM28 27h1v1h-1zM32 27h1v1h-1zM4 28h1v1h-1zM6 28h1v1h-1zM7 28h1v1h-1zM8 28h1v1h-1zM10 28h1v1h-1zM12 28h1v1h-1zM13 28h1v1h-1zM16 28h1v1h-1zM18 28h1v1h-1zM19 28h1v1h-1zM21 28h1v1h-1zM24 28h1v1h-1zM25 28h1v1h-1zM26 28h1v1h-1zM27 28h1v1h-1zM28 28h1v1h-1zM30 28h1v1h-1zM31 28h1v1h-1zM4 29h1v1h-1zM6 29h1v1h-1zM7 29h1v1h-1zM8 29h1v1h-1zM10 29h1v1h-1zM12 29h1v1h-1zM13 29h1v1h-1zM14 29h1v1h-1zM17 29h1v1h-1zM20 29h1v1h-1zM23 29h1v1h-1zM29 29h1v1h-1zM30 29h1v1h-1zM31 29h1v1h-1zM32 29h1v1h-1zM4 30h1v1h-1zM6 30h1v1h-1zM7 30h1v1h-1zM8 30h1v1h-1zM10 30h1v1h-1zM12 30h1v1h-1zM17 30h1v1h-1zM18 30h1v1h-1zM19 30h1v1h-1zM20 30h1v1h-1zM21 30h1v1h-1zM22 30h1v1h-1zM26 30h1v1h-1zM27 30h1v1h-1zM28 30h1v1h-1zM29 30h1v1h-1zM30 30h1v1h-1zM31 30h1v1h-1zM4 31h1v1h-1zM10 31h1v1h-1zM13 31h1v1h-1zM15 31h1v1h-1zM22 31h1v1h-1zM24 31h1v1h-1zM25 31h1v1h-1zM27 31h1v1h-1zM29 31h1v1h-1zM31 31h1v1h-1zM4 32h1v1h-1zM5 32h1v1h-1zM6 32h1v1h-1zM7 32h1v1h-1zM8 32h1v1h-1zM9 32h1v1h-1zM10 32h1v1h-1zM12 32h1v1h-1zM18 32h1v1h-1zM21 32h1v1h-1zM23 32h1v1h-1zM26 32h1v1h-1zM27 32h1v1h-1zM28 32h1v1h-1zM30 32h1v1h-1z' },
  news0: { n: 41, d: 'M4 4h1v1h-1zM5 4h1v1h-1zM6 4h1v1h-1zM7 4h1v1h-1zM8 4h1v1h-1zM9 4h1v1h-1zM10 4h1v1h-1zM12 4h1v1h-1zM13 4h1v1h-1zM15 4h1v1h-1zM16 4h1v1h-1zM18 4h1v1h-1zM20 4h1v1h-1zM23 4h1v1h-1zM24 4h1v1h-1zM25 4h1v1h-1zM27 4h1v1h-1zM28 4h1v1h-1zM30 4h1v1h-1zM31 4h1v1h-1zM32 4h1v1h-1zM33 4h1v1h-1zM34 4h1v1h-1zM35 4h1v1h-1zM36 4h1v1h-1zM4 5h1v1h-1zM10 5h1v1h-1zM12 5h1v1h-1zM13 5h1v1h-1zM14 5h1v1h-1zM16 5h1v1h-1zM18 5h1v1h-1zM21 5h1v1h-1zM25 5h1v1h-1zM26 5h1v1h-1zM27 5h1v1h-1zM28 5h1v1h-1zM30 5h1v1h-1zM36 5h1v1h-1zM4 6h1v1h-1zM6 6h1v1h-1zM7 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM13 6h1v1h-1zM15 6h1v1h-1zM16 6h1v1h-1zM17 6h1v1h-1zM18 6h1v1h-1zM22 6h1v1h-1zM28 6h1v1h-1zM30 6h1v1h-1zM32 6h1v1h-1zM33 6h1v1h-1zM34 6h1v1h-1zM36 6h1v1h-1zM4 7h1v1h-1zM6 7h1v1h-1zM7 7h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM12 7h1v1h-1zM13 7h1v1h-1zM19 7h1v1h-1zM22 7h1v1h-1zM25 7h1v1h-1zM27 7h1v1h-1zM30 7h1v1h-1zM32 7h1v1h-1zM33 7h1v1h-1zM34 7h1v1h-1zM36 7h1v1h-1zM4 8h1v1h-1zM6 8h1v1h-1zM7 8h1v1h-1zM8 8h1v1h-1zM10 8h1v1h-1zM16 8h1v1h-1zM20 8h1v1h-1zM21 8h1v1h-1zM22 8h1v1h-1zM25 8h1v1h-1zM26 8h1v1h-1zM27 8h1v1h-1zM30 8h1v1h-1zM32 8h1v1h-1zM33 8h1v1h-1zM34 8h1v1h-1zM36 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM17 9h1v1h-1zM18 9h1v1h-1zM19 9h1v1h-1zM20 9h1v1h-1zM21 9h1v1h-1zM25 9h1v1h-1zM28 9h1v1h-1zM30 9h1v1h-1zM36 9h1v1h-1zM4 10h1v1h-1zM5 10h1v1h-1zM6 10h1v1h-1zM7 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM10 10h1v1h-1zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM28 10h1v1h-1zM30 10h1v1h-1zM31 10h1v1h-1zM32 10h1v1h-1zM33 10h1v1h-1zM34 10h1v1h-1zM35 10h1v1h-1zM36 10h1v1h-1zM12 11h1v1h-1zM13 11h1v1h-1zM19 11h1v1h-1zM20 11h1v1h-1zM21 11h1v1h-1zM22 11h1v1h-1zM23 11h1v1h-1zM26 11h1v1h-1zM27 11h1v1h-1zM4 12h1v1h-1zM6 12h1v1h-1zM7 12h1v1h-1zM9 12h1v1h-1zM10 12h1v1h-1zM11 12h1v1h-1zM13 12h1v1h-1zM16 12h1v1h-1zM18 12h1v1h-1zM19 12h1v1h-1zM21 12h1v1h-1zM22 12h1v1h-1zM24 12h1v1h-1zM25 12h1v1h-1zM30 12h1v1h-1zM33 12h1v1h-1zM35 12h1v1h-1zM36 12h1v1h-1zM6 13h1v1h-1zM7 13h1v1h-1zM12 13h1v1h-1zM13 13h1v1h-1zM15 13h1v1h-1zM17 13h1v1h-1zM18 13h1v1h-1zM20 13h1v1h-1zM21 13h1v1h-1zM22 13h1v1h-1zM23 13h1v1h-1zM24 13h1v1h-1zM25 13h1v1h-1zM27 13h1v1h-1zM30 13h1v1h-1zM31 13h1v1h-1zM33 13h1v1h-1zM34 13h1v1h-1zM35 13h1v1h-1zM7 14h1v1h-1zM9 14h1v1h-1zM10 14h1v1h-1zM11 14h1v1h-1zM12 14h1v1h-1zM16 14h1v1h-1zM17 14h1v1h-1zM20 14h1v1h-1zM22 14h1v1h-1zM27 14h1v1h-1zM28 14h1v1h-1zM30 14h1v1h-1zM31 14h1v1h-1zM32 14h1v1h-1zM33 14h1v1h-1zM4 15h1v1h-1zM8 15h1v1h-1zM9 15h1v1h-1zM12 15h1v1h-1zM13 15h1v1h-1zM15 15h1v1h-1zM20 15h1v1h-1zM21 15h1v1h-1zM23 15h1v1h-1zM27 15h1v1h-1zM28 15h1v1h-1zM29 15h1v1h-1zM31 15h1v1h-1zM33 15h1v1h-1zM36 15h1v1h-1zM5 16h1v1h-1zM7 16h1v1h-1zM8 16h1v1h-1zM10 16h1v1h-1zM11 16h1v1h-1zM15 16h1v1h-1zM16 16h1v1h-1zM18 16h1v1h-1zM19 16h1v1h-1zM20 16h1v1h-1zM24 16h1v1h-1zM26 16h1v1h-1zM27 16h1v1h-1zM28 16h1v1h-1zM31 16h1v1h-1zM33 16h1v1h-1zM35 16h1v1h-1zM5 17h1v1h-1zM7 17h1v1h-1zM12 17h1v1h-1zM13 17h1v1h-1zM14 17h1v1h-1zM17 17h1v1h-1zM18 17h1v1h-1zM21 17h1v1h-1zM24 17h1v1h-1zM28 17h1v1h-1zM29 17h1v1h-1zM30 17h1v1h-1zM33 17h1v1h-1zM35 17h1v1h-1zM4 18h1v1h-1zM6 18h1v1h-1zM10 18h1v1h-1zM11 18h1v1h-1zM15 18h1v1h-1zM16 18h1v1h-1zM23 18h1v1h-1zM24 18h1v1h-1zM25 18h1v1h-1zM27 18h1v1h-1zM30 18h1v1h-1zM31 18h1v1h-1zM32 18h1v1h-1zM33 18h1v1h-1zM4 19h1v1h-1zM6 19h1v1h-1zM8 19h1v1h-1zM11 19h1v1h-1zM12 19h1v1h-1zM14 19h1v1h-1zM15 19h1v1h-1zM17 19h1v1h-1zM19 19h1v1h-1zM25 19h1v1h-1zM26 19h1v1h-1zM29 19h1v1h-1zM30 19h1v1h-1zM31 19h1v1h-1zM34 19h1v1h-1zM4 20h1v1h-1zM8 20h1v1h-1zM10 20h1v1h-1zM12 20h1v1h-1zM14 20h1v1h-1zM22 20h1v1h-1zM24 20h1v1h-1zM25 20h1v1h-1zM26 20h1v1h-1zM29 20h1v1h-1zM30 20h1v1h-1zM32 20h1v1h-1zM33 20h1v1h-1zM4 21h1v1h-1zM6 21h1v1h-1zM7 21h1v1h-1zM8 21h1v1h-1zM9 21h1v1h-1zM11 21h1v1h-1zM12 21h1v1h-1zM13 21h1v1h-1zM18 21h1v1h-1zM19 21h1v1h-1zM22 21h1v1h-1zM24 21h1v1h-1zM26 21h1v1h-1zM27 21h1v1h-1zM28 21h1v1h-1zM30 21h1v1h-1zM32 21h1v1h-1zM33 21h1v1h-1zM35 21h1v1h-1zM36 21h1v1h-1zM4 22h1v1h-1zM6 22h1v1h-1zM7 22h1v1h-1zM8 22h1v1h-1zM9 22h1v1h-1zM10 22h1v1h-1zM11 22h1v1h-1zM12 22h1v1h-1zM16 22h1v1h-1zM17 22h1v1h-1zM19 22h1v1h-1zM22 22h1v1h-1zM25 22h1v1h-1zM31 22h1v1h-1zM32 22h1v1h-1zM34 22h1v1h-1zM36 22h1v1h-1zM4 23h1v1h-1zM7 23h1v1h-1zM9 23h1v1h-1zM11 23h1v1h-1zM12 23h1v1h-1zM13 23h1v1h-1zM14 23h1v1h-1zM15 23h1v1h-1zM18 23h1v1h-1zM20 23h1v1h-1zM21 23h1v1h-1zM22 23h1v1h-1zM23 23h1v1h-1zM29 23h1v1h-1zM30 23h1v1h-1zM32 23h1v1h-1zM36 23h1v1h-1zM4 24h1v1h-1zM5 24h1v1h-1zM6 24h1v1h-1zM7 24h1v1h-1zM10 24h1v1h-1zM11 24h1v1h-1zM12 24h1v1h-1zM15 24h1v1h-1zM17 24h1v1h-1zM18 24h1v1h-1zM20 24h1v1h-1zM26 24h1v1h-1zM30 24h1v1h-1zM31 24h1v1h-1zM33 24h1v1h-1zM34 24h1v1h-1zM35 24h1v1h-1zM4 25h1v1h-1zM8 25h1v1h-1zM11 25h1v1h-1zM12 25h1v1h-1zM13 25h1v1h-1zM17 25h1v1h-1zM19 25h1v1h-1zM20 25h1v1h-1zM24 25h1v1h-1zM29 25h1v1h-1zM33 25h1v1h-1zM34 25h1v1h-1zM36 25h1v1h-1zM9 26h1v1h-1zM10 26h1v1h-1zM11 26h1v1h-1zM14 26h1v1h-1zM17 26h1v1h-1zM18 26h1v1h-1zM19 26h1v1h-1zM21 26h1v1h-1zM22 26h1v1h-1zM23 26h1v1h-1zM24 26h1v1h-1zM25 26h1v1h-1zM26 26h1v1h-1zM33 26h1v1h-1zM34 26h1v1h-1zM35 26h1v1h-1zM36 26h1v1h-1zM5 27h1v1h-1zM6 27h1v1h-1zM8 27h1v1h-1zM11 27h1v1h-1zM13 27h1v1h-1zM14 27h1v1h-1zM15 27h1v1h-1zM16 27h1v1h-1zM19 27h1v1h-1zM24 27h1v1h-1zM27 27h1v1h-1zM29 27h1v1h-1zM36 27h1v1h-1zM4 28h1v1h-1zM6 28h1v1h-1zM7 28h1v1h-1zM8 28h1v1h-1zM10 28h1v1h-1zM12 28h1v1h-1zM14 28h1v1h-1zM15 28h1v1h-1zM16 28h1v1h-1zM17 28h1v1h-1zM18 28h1v1h-1zM20 28h1v1h-1zM21 28h1v1h-1zM22 28h1v1h-1zM23 28h1v1h-1zM26 28h1v1h-1zM27 28h1v1h-1zM28 28h1v1h-1zM29 28h1v1h-1zM30 28h1v1h-1zM31 28h1v1h-1zM32 28h1v1h-1zM34 28h1v1h-1zM35 28h1v1h-1zM36 28h1v1h-1zM12 29h1v1h-1zM13 29h1v1h-1zM14 29h1v1h-1zM17 29h1v1h-1zM18 29h1v1h-1zM19 29h1v1h-1zM20 29h1v1h-1zM23 29h1v1h-1zM25 29h1v1h-1zM27 29h1v1h-1zM28 29h1v1h-1zM32 29h1v1h-1zM33 29h1v1h-1zM4 30h1v1h-1zM5 30h1v1h-1zM6 30h1v1h-1zM7 30h1v1h-1zM8 30h1v1h-1zM9 30h1v1h-1zM10 30h1v1h-1zM12 30h1v1h-1zM17 30h1v1h-1zM21 30h1v1h-1zM22 30h1v1h-1zM23 30h1v1h-1zM24 30h1v1h-1zM25 30h1v1h-1zM27 30h1v1h-1zM28 30h1v1h-1zM30 30h1v1h-1zM32 30h1v1h-1zM35 30h1v1h-1zM4 31h1v1h-1zM10 31h1v1h-1zM12 31h1v1h-1zM14 31h1v1h-1zM15 31h1v1h-1zM17 31h1v1h-1zM18 31h1v1h-1zM21 31h1v1h-1zM22 31h1v1h-1zM24 31h1v1h-1zM27 31h1v1h-1zM28 31h1v1h-1zM32 31h1v1h-1zM33 31h1v1h-1zM34 31h1v1h-1zM35 31h1v1h-1zM36 31h1v1h-1zM4 32h1v1h-1zM6 32h1v1h-1zM7 32h1v1h-1zM8 32h1v1h-1zM10 32h1v1h-1zM13 32h1v1h-1zM14 32h1v1h-1zM16 32h1v1h-1zM17 32h1v1h-1zM18 32h1v1h-1zM20 32h1v1h-1zM21 32h1v1h-1zM22 32h1v1h-1zM26 32h1v1h-1zM27 32h1v1h-1zM28 32h1v1h-1zM29 32h1v1h-1zM30 32h1v1h-1zM31 32h1v1h-1zM32 32h1v1h-1zM34 32h1v1h-1zM36 32h1v1h-1zM4 33h1v1h-1zM6 33h1v1h-1zM7 33h1v1h-1zM8 33h1v1h-1zM10 33h1v1h-1zM12 33h1v1h-1zM13 33h1v1h-1zM16 33h1v1h-1zM17 33h1v1h-1zM18 33h1v1h-1zM20 33h1v1h-1zM21 33h1v1h-1zM23 33h1v1h-1zM25 33h1v1h-1zM26 33h1v1h-1zM28 33h1v1h-1zM29 33h1v1h-1zM31 33h1v1h-1zM4 34h1v1h-1zM6 34h1v1h-1zM7 34h1v1h-1zM8 34h1v1h-1zM10 34h1v1h-1zM12 34h1v1h-1zM13 34h1v1h-1zM14 34h1v1h-1zM15 34h1v1h-1zM16 34h1v1h-1zM18 34h1v1h-1zM19 34h1v1h-1zM20 34h1v1h-1zM21 34h1v1h-1zM24 34h1v1h-1zM25 34h1v1h-1zM26 34h1v1h-1zM27 34h1v1h-1zM30 34h1v1h-1zM31 34h1v1h-1zM34 34h1v1h-1zM4 35h1v1h-1zM10 35h1v1h-1zM13 35h1v1h-1zM14 35h1v1h-1zM15 35h1v1h-1zM16 35h1v1h-1zM17 35h1v1h-1zM18 35h1v1h-1zM21 35h1v1h-1zM22 35h1v1h-1zM24 35h1v1h-1zM26 35h1v1h-1zM30 35h1v1h-1zM31 35h1v1h-1zM32 35h1v1h-1zM33 35h1v1h-1zM36 35h1v1h-1zM4 36h1v1h-1zM5 36h1v1h-1zM6 36h1v1h-1zM7 36h1v1h-1zM8 36h1v1h-1zM9 36h1v1h-1zM10 36h1v1h-1zM12 36h1v1h-1zM15 36h1v1h-1zM17 36h1v1h-1zM21 36h1v1h-1zM22 36h1v1h-1zM23 36h1v1h-1zM25 36h1v1h-1zM27 36h1v1h-1zM29 36h1v1h-1zM30 36h1v1h-1zM32 36h1v1h-1zM33 36h1v1h-1z' },
  news1: { n: 65, d: 'M4 4h1v1h-1zM5 4h1v1h-1zM6 4h1v1h-1zM7 4h1v1h-1zM8 4h1v1h-1zM9 4h1v1h-1zM10 4h1v1h-1zM13 4h1v1h-1zM15 4h1v1h-1zM18 4h1v1h-1zM19 4h1v1h-1zM20 4h1v1h-1zM23 4h1v1h-1zM29 4h1v1h-1zM31 4h1v1h-1zM32 4h1v1h-1zM33 4h1v1h-1zM34 4h1v1h-1zM35 4h1v1h-1zM47 4h1v1h-1zM48 4h1v1h-1zM50 4h1v1h-1zM51 4h1v1h-1zM54 4h1v1h-1zM55 4h1v1h-1zM56 4h1v1h-1zM57 4h1v1h-1zM58 4h1v1h-1zM59 4h1v1h-1zM60 4h1v1h-1zM4 5h1v1h-1zM10 5h1v1h-1zM12 5h1v1h-1zM18 5h1v1h-1zM19 5h1v1h-1zM20 5h1v1h-1zM22 5h1v1h-1zM24 5h1v1h-1zM25 5h1v1h-1zM28 5h1v1h-1zM32 5h1v1h-1zM33 5h1v1h-1zM34 5h1v1h-1zM37 5h1v1h-1zM39 5h1v1h-1zM44 5h1v1h-1zM45 5h1v1h-1zM47 5h1v1h-1zM48 5h1v1h-1zM49 5h1v1h-1zM51 5h1v1h-1zM54 5h1v1h-1zM60 5h1v1h-1zM4 6h1v1h-1zM6 6h1v1h-1zM7 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM13 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM21 6h1v1h-1zM23 6h1v1h-1zM25 6h1v1h-1zM26 6h1v1h-1zM27 6h1v1h-1zM28 6h1v1h-1zM29 6h1v1h-1zM35 6h1v1h-1zM36 6h1v1h-1zM37 6h1v1h-1zM39 6h1v1h-1zM41 6h1v1h-1zM45 6h1v1h-1zM50 6h1v1h-1zM51 6h1v1h-1zM54 6h1v1h-1zM56 6h1v1h-1zM57 6h1v1h-1zM58 6h1v1h-1zM60 6h1v1h-1zM4 7h1v1h-1zM6 7h1v1h-1zM7 7h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM13 7h1v1h-1zM14 7h1v1h-1zM15 7h1v1h-1zM16 7h1v1h-1zM18 7h1v1h-1zM22 7h1v1h-1zM24 7h1v1h-1zM25 7h1v1h-1zM26 7h1v1h-1zM28 7h1v1h-1zM29 7h1v1h-1zM30 7h1v1h-1zM33 7h1v1h-1zM35 7h1v1h-1zM37 7h1v1h-1zM38 7h1v1h-1zM39 7h1v1h-1zM40 7h1v1h-1zM41 7h1v1h-1zM42 7h1v1h-1zM43 7h1v1h-1zM44 7h1v1h-1zM45 7h1v1h-1zM46 7h1v1h-1zM51 7h1v1h-1zM54 7h1v1h-1zM56 7h1v1h-1zM57 7h1v1h-1zM58 7h1v1h-1zM60 7h1v1h-1zM4 8h1v1h-1zM6 8h1v1h-1zM7 8h1v1h-1zM8 8h1v1h-1zM10 8h1v1h-1zM12 8h1v1h-1zM13 8h1v1h-1zM14 8h1v1h-1zM16 8h1v1h-1zM17 8h1v1h-1zM18 8h1v1h-1zM19 8h1v1h-1zM23 8h1v1h-1zM25 8h1v1h-1zM27 8h1v1h-1zM30 8h1v1h-1zM31 8h1v1h-1zM32 8h1v1h-1zM33 8h1v1h-1zM34 8h1v1h-1zM35 8h1v1h-1zM36 8h1v1h-1zM41 8h1v1h-1zM42 8h1v1h-1zM45 8h1v1h-1zM46 8h1v1h-1zM49 8h1v1h-1zM51 8h1v1h-1zM54 8h1v1h-1zM56 8h1v1h-1zM57 8h1v1h-1zM58 8h1v1h-1zM60 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM15 9h1v1h-1zM18 9h1v1h-1zM20 9h1v1h-1zM22 9h1v1h-1zM23 9h1v1h-1zM25 9h1v1h-1zM27 9h1v1h-1zM29 9h1v1h-1zM30 9h1v1h-1zM34 9h1v1h-1zM35 9h1v1h-1zM38 9h1v1h-1zM40 9h1v1h-1zM41 9h1v1h-1zM42 9h1v1h-1zM48 9h1v1h-1zM50 9h1v1h-1zM54 9h1v1h-1zM60 9h1v1h-1zM4 10h1v1h-1zM5 10h1v1h-1zM6 10h1v1h-1zM7 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM10 10h1v1h-1zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM28 10h1v1h-1zM30 10h1v1h-1zM32 10h1v1h-1zM34 10h1v1h-1zM36 10h1v1h-1zM38 10h1v1h-1zM40 10h1v1h-1zM42 10h1v1h-1zM44 10h1v1h-1zM46 10h1v1h-1zM48 10h1v1h-1zM50 10h1v1h-1zM52 10h1v1h-1zM54 10h1v1h-1zM55 10h1v1h-1zM56 10h1v1h-1zM57 10h1v1h-1zM58 10h1v1h-1zM59 10h1v1h-1zM60 10h1v1h-1zM13 11h1v1h-1zM16 11h1v1h-1zM17 11h1v1h-1zM19 11h1v1h-1zM21 11h1v1h-1zM23 11h1v1h-1zM24 11h1v1h-1zM27 11h1v1h-1zM28 11h1v1h-1zM29 11h1v1h-1zM30 11h1v1h-1zM34 11h1v1h-1zM37 11h1v1h-1zM38 11h1v1h-1zM39 11h1v1h-1zM40 11h1v1h-1zM44 11h1v1h-1zM47 11h1v1h-1zM49 11h1v1h-1zM51 11h1v1h-1zM4 12h1v1h-1zM6 12h1v1h-1zM8 12h1v1h-1zM10 12h1v1h-1zM14 12h1v1h-1zM15 12h1v1h-1zM16 12h1v1h-1zM18 12h1v1h-1zM26 12h1v1h-1zM27 12h1v1h-1zM28 12h1v1h-1zM30 12h1v1h-1zM31 12h1v1h-1zM32 12h1v1h-1zM33 12h1v1h-1zM34 12h1v1h-1zM36 12h1v1h-1zM37 12h1v1h-1zM39 12h1v1h-1zM40 12h1v1h-1zM41 12h1v1h-1zM45 12h1v1h-1zM47 12h1v1h-1zM49 12h1v1h-1zM50 12h1v1h-1zM51 12h1v1h-1zM56 12h1v1h-1zM59 12h1v1h-1zM5 13h1v1h-1zM9 13h1v1h-1zM13 13h1v1h-1zM14 13h1v1h-1zM16 13h1v1h-1zM17 13h1v1h-1zM24 13h1v1h-1zM29 13h1v1h-1zM31 13h1v1h-1zM32 13h1v1h-1zM34 13h1v1h-1zM35 13h1v1h-1zM39 13h1v1h-1zM41 13h1v1h-1zM43 13h1v1h-1zM51 13h1v1h-1zM52 13h1v1h-1zM53 13h1v1h-1zM54 13h1v1h-1zM57 13h1v1h-1zM59 13h1v1h-1zM60 13h1v1h-1zM4 14h1v1h-1zM7 14h1v1h-1zM8 14h1v1h-1zM9 14h1v1h-1zM10 14h1v1h-1zM12 14h1v1h-1zM18 14h1v1h-1zM19 14h1v1h-1zM20 14h1v1h-1zM21 14h1v1h-1zM23 14h1v1h-1zM25 14h1v1h-1zM28 14h1v1h-1zM31 14h1v1h-1zM35 14h1v1h-1zM37 14h1v1h-1zM40 14h1v1h-1zM42 14h1v1h-1zM44 14h1v1h-1zM45 14h1v1h-1zM46 14h1v1h-1zM47 14h1v1h-1zM48 14h1v1h-1zM51 14h1v1h-1zM52 14h1v1h-1zM54 14h1v1h-1zM56 14h1v1h-1zM57 14h1v1h-1zM4 15h1v1h-1zM5 15h1v1h-1zM6 15h1v1h-1zM11 15h1v1h-1zM12 15h1v1h-1zM16 15h1v1h-1zM17 15h1v1h-1zM18 15h1v1h-1zM19 15h1v1h-1zM20 15h1v1h-1zM25 15h1v1h-1zM26 15h1v1h-1zM29 15h1v1h-1zM30 15h1v1h-1zM34 15h1v1h-1zM38 15h1v1h-1zM39 15h1v1h-1zM40 15h1v1h-1zM41 15h1v1h-1zM45 15h1v1h-1zM47 15h1v1h-1zM49 15h1v1h-1zM50 15h1v1h-1zM53 15h1v1h-1zM55 15h1v1h-1zM57 15h1v1h-1zM60 15h1v1h-1zM4 16h1v1h-1zM9 16h1v1h-1zM10 16h1v1h-1zM15 16h1v1h-1zM18 16h1v1h-1zM22 16h1v1h-1zM23 16h1v1h-1zM25 16h1v1h-1zM28 16h1v1h-1zM29 16h1v1h-1zM32 16h1v1h-1zM34 16h1v1h-1zM35 16h1v1h-1zM36 16h1v1h-1zM37 16h1v1h-1zM39 16h1v1h-1zM40 16h1v1h-1zM42 16h1v1h-1zM48 16h1v1h-1zM49 16h1v1h-1zM51 16h1v1h-1zM52 16h1v1h-1zM54 16h1v1h-1zM57 16h1v1h-1zM58 16h1v1h-1zM59 16h1v1h-1zM5 17h1v1h-1zM6 17h1v1h-1zM7 17h1v1h-1zM9 17h1v1h-1zM11 17h1v1h-1zM12 17h1v1h-1zM14 17h1v1h-1zM15 17h1v1h-1zM16 17h1v1h-1zM17 17h1v1h-1zM18 17h1v1h-1zM20 17h1v1h-1zM21 17h1v1h-1zM22 17h1v1h-1zM23 17h1v1h-1zM25 17h1v1h-1zM28 17h1v1h-1zM30 17h1v1h-1zM33 17h1v1h-1zM34 17h1v1h-1zM36 17h1v1h-1zM39 17h1v1h-1zM40 17h1v1h-1zM41 17h1v1h-1zM42 17h1v1h-1zM46 17h1v1h-1zM49 17h1v1h-1zM50 17h1v1h-1zM52 17h1v1h-1zM53 17h1v1h-1zM57 17h1v1h-1zM58 17h1v1h-1zM59 17h1v1h-1zM60 17h1v1h-1zM5 18h1v1h-1zM6 18h1v1h-1zM8 18h1v1h-1zM9 18h1v1h-1zM10 18h1v1h-1zM15 18h1v1h-1zM16 18h1v1h-1zM17 18h1v1h-1zM18 18h1v1h-1zM22 18h1v1h-1zM25 18h1v1h-1zM26 18h1v1h-1zM32 18h1v1h-1zM34 18h1v1h-1zM35 18h1v1h-1zM36 18h1v1h-1zM37 18h1v1h-1zM39 18h1v1h-1zM43 18h1v1h-1zM48 18h1v1h-1zM49 18h1v1h-1zM52 18h1v1h-1zM53 18h1v1h-1zM54 18h1v1h-1zM57 18h1v1h-1zM59 18h1v1h-1zM60 18h1v1h-1zM6 19h1v1h-1zM8 19h1v1h-1zM11 19h1v1h-1zM14 19h1v1h-1zM19 19h1v1h-1zM21 19h1v1h-1zM24 19h1v1h-1zM26 19h1v1h-1zM28 19h1v1h-1zM30 19h1v1h-1zM31 19h1v1h-1zM37 19h1v1h-1zM38 19h1v1h-1zM39 19h1v1h-1zM43 19h1v1h-1zM44 19h1v1h-1zM45 19h1v1h-1zM46 19h1v1h-1zM47 19h1v1h-1zM50 19h1v1h-1zM52 19h1v1h-1zM53 19h1v1h-1zM57 19h1v1h-1zM58 19h1v1h-1zM4 20h1v1h-1zM5 20h1v1h-1zM6 20h1v1h-1zM7 20h1v1h-1zM8 20h1v1h-1zM9 20h1v1h-1zM10 20h1v1h-1zM15 20h1v1h-1zM16 20h1v1h-1zM18 20h1v1h-1zM20 20h1v1h-1zM21 20h1v1h-1zM24 20h1v1h-1zM25 20h1v1h-1zM26 20h1v1h-1zM27 20h1v1h-1zM30 20h1v1h-1zM31 20h1v1h-1zM32 20h1v1h-1zM37 20h1v1h-1zM41 20h1v1h-1zM42 20h1v1h-1zM44 20h1v1h-1zM45 20h1v1h-1zM49 20h1v1h-1zM50 20h1v1h-1zM53 20h1v1h-1zM55 20h1v1h-1zM58 20h1v1h-1zM4 21h1v1h-1zM6 21h1v1h-1zM7 21h1v1h-1zM9 21h1v1h-1zM11 21h1v1h-1zM12 21h1v1h-1zM20 21h1v1h-1zM23 21h1v1h-1zM24 21h1v1h-1zM25 21h1v1h-1zM26 21h1v1h-1zM27 21h1v1h-1zM28 21h1v1h-1zM29 21h1v1h-1zM31 21h1v1h-1zM32 21h1v1h-1zM33 21h1v1h-1zM37 21h1v1h-1zM39 21h1v1h-1zM40 21h1v1h-1zM41 21h1v1h-1zM43 21h1v1h-1zM44 21h1v1h-1zM48 21h1v1h-1zM49 21h1v1h-1zM50 21h1v1h-1zM53 21h1v1h-1zM57 21h1v1h-1zM58 21h1v1h-1zM60 21h1v1h-1zM4 22h1v1h-1zM5 22h1v1h-1zM6 22h1v1h-1zM9 22h1v1h-1zM10 22h1v1h-1zM12 22h1v1h-1zM13 22h1v1h-1zM16 22h1v1h-1zM19 22h1v1h-1zM20 22h1v1h-1zM21 22h1v1h-1zM22 22h1v1h-1zM23 22h1v1h-1zM24 22h1v1h-1zM25 22h1v1h-1zM26 22h1v1h-1zM28 22h1v1h-1zM29 22h1v1h-1zM30 22h1v1h-1zM31 22h1v1h-1zM33 22h1v1h-1zM34 22h1v1h-1zM35 22h1v1h-1zM37 22h1v1h-1zM40 22h1v1h-1zM41 22h1v1h-1zM42 22h1v1h-1zM43 22h1v1h-1zM48 22h1v1h-1zM49 22h1v1h-1zM50 22h1v1h-1zM53 22h1v1h-1zM57 22h1v1h-1zM4 23h1v1h-1zM5 23h1v1h-1zM7 23h1v1h-1zM9 23h1v1h-1zM13 23h1v1h-1zM17 23h1v1h-1zM19 23h1v1h-1zM20 23h1v1h-1zM21 23h1v1h-1zM23 23h1v1h-1zM25 23h1v1h-1zM27 23h1v1h-1zM31 23h1v1h-1zM32 23h1v1h-1zM34 23h1v1h-1zM35 23h1v1h-1zM36 23h1v1h-1zM38 23h1v1h-1zM43 23h1v1h-1zM44 23h1v1h-1zM46 23h1v1h-1zM49 23h1v1h-1zM50 23h1v1h-1zM56 23h1v1h-1zM57 23h1v1h-1zM59 23h1v1h-1zM8 24h1v1h-1zM9 24h1v1h-1zM10 24h1v1h-1zM11 24h1v1h-1zM12 24h1v1h-1zM13 24h1v1h-1zM14 24h1v1h-1zM15 24h1v1h-1zM18 24h1v1h-1zM22 24h1v1h-1zM23 24h1v1h-1zM25 24h1v1h-1zM26 24h1v1h-1zM28 24h1v1h-1zM29 24h1v1h-1zM35 24h1v1h-1zM36 24h1v1h-1zM42 24h1v1h-1zM43 24h1v1h-1zM44 24h1v1h-1zM47 24h1v1h-1zM49 24h1v1h-1zM50 24h1v1h-1zM53 24h1v1h-1zM55 24h1v1h-1zM56 24h1v1h-1zM57 24h1v1h-1zM59 24h1v1h-1zM60 24h1v1h-1zM5 25h1v1h-1zM9 25h1v1h-1zM11 25h1v1h-1zM13 25h1v1h-1zM14 25h1v1h-1zM20 25h1v1h-1zM21 25h1v1h-1zM22 25h1v1h-1zM23 25h1v1h-1zM26 25h1v1h-1zM28 25h1v1h-1zM29 25h1v1h-1zM30 25h1v1h-1zM32 25h1v1h-1zM34 25h1v1h-1zM36 25h1v1h-1zM37 25h1v1h-1zM38 25h1v1h-1zM39 25h1v1h-1zM40 25h1v1h-1zM41 25h1v1h-1zM45 25h1v1h-1zM49 25h1v1h-1zM50 25h1v1h-1zM55 25h1v1h-1zM57 25h1v1h-1zM58 25h1v1h-1zM59 25h1v1h-1zM60 25h1v1h-1zM5 26h1v1h-1zM6 26h1v1h-1zM7 26h1v1h-1zM8 26h1v1h-1zM10 26h1v1h-1zM11 26h1v1h-1zM12 26h1v1h-1zM13 26h1v1h-1zM14 26h1v1h-1zM15 26h1v1h-1zM16 26h1v1h-1zM17 26h1v1h-1zM21 26h1v1h-1zM23 26h1v1h-1zM24 26h1v1h-1zM29 26h1v1h-1zM30 26h1v1h-1zM32 26h1v1h-1zM34 26h1v1h-1zM35 26h1v1h-1zM37 26h1v1h-1zM39 26h1v1h-1zM40 26h1v1h-1zM42 26h1v1h-1zM44 26h1v1h-1zM45 26h1v1h-1zM47 26h1v1h-1zM48 26h1v1h-1zM49 26h1v1h-1zM50 26h1v1h-1zM51 26h1v1h-1zM56 26h1v1h-1zM58 26h1v1h-1zM59 26h1v1h-1zM6 27h1v1h-1zM9 27h1v1h-1zM13 27h1v1h-1zM14 27h1v1h-1zM15 27h1v1h-1zM18 27h1v1h-1zM20 27h1v1h-1zM22 27h1v1h-1zM24 27h1v1h-1zM26 27h1v1h-1zM31 27h1v1h-1zM34 27h1v1h-1zM35 27h1v1h-1zM37 27h1v1h-1zM38 27h1v1h-1zM39 27h1v1h-1zM41 27h1v1h-1zM46 27h1v1h-1zM47 27h1v1h-1zM48 27h1v1h-1zM52 27h1v1h-1zM54 27h1v1h-1zM59 27h1v1h-1zM6 28h1v1h-1zM7 28h1v1h-1zM9 28h1v1h-1zM10 28h1v1h-1zM17 28h1v1h-1zM20 28h1v1h-1zM23 28h1v1h-1zM24 28h1v1h-1zM26 28h1v1h-1zM27 28h1v1h-1zM31 28h1v1h-1zM33 28h1v1h-1zM35 28h1v1h-1zM38 28h1v1h-1zM39 28h1v1h-1zM40 28h1v1h-1zM41 28h1v1h-1zM43 28h1v1h-1zM44 28h1v1h-1zM45 28h1v1h-1zM47 28h1v1h-1zM48 28h1v1h-1zM50 28h1v1h-1zM51 28h1v1h-1zM52 28h1v1h-1zM57 28h1v1h-1zM4 29h1v1h-1zM5 29h1v1h-1zM6 29h1v1h-1zM15 29h1v1h-1zM16 29h1v1h-1zM17 29h1v1h-1zM18 29h1v1h-1zM19 29h1v1h-1zM20 29h1v1h-1zM21 29h1v1h-1zM22 29h1v1h-1zM25 29h1v1h-1zM27 29h1v1h-1zM30 29h1v1h-1zM31 29h1v1h-1zM32 29h1v1h-1zM35 29h1v1h-1zM36 29h1v1h-1zM37 29h1v1h-1zM39 29h1v1h-1zM40 29h1v1h-1zM43 29h1v1h-1zM49 29h1v1h-1zM50 29h1v1h-1zM51 29h1v1h-1zM52 29h1v1h-1zM53 29h1v1h-1zM55 29h1v1h-1zM58 29h1v1h-1zM60 29h1v1h-1zM4 30h1v1h-1zM7 30h1v1h-1zM8 30h1v1h-1zM9 30h1v1h-1zM10 30h1v1h-1zM11 30h1v1h-1zM12 30h1v1h-1zM17 30h1v1h-1zM18 30h1v1h-1zM20 30h1v1h-1zM21 30h1v1h-1zM22 30h1v1h-1zM25 30h1v1h-1zM30 30h1v1h-1zM31 30h1v1h-1zM32 30h1v1h-1zM33 30h1v1h-1zM34 30h1v1h-1zM35 30h1v1h-1zM37 30h1v1h-1zM39 30h1v1h-1zM44 30h1v1h-1zM45 30h1v1h-1zM46 30h1v1h-1zM50 30h1v1h-1zM51 30h1v1h-1zM52 30h1v1h-1zM53 30h1v1h-1zM54 30h1v1h-1zM55 30h1v1h-1zM56 30h1v1h-1zM4 31h1v1h-1zM5 31h1v1h-1zM7 31h1v1h-1zM8 31h1v1h-1zM12 31h1v1h-1zM13 31h1v1h-1zM15 31h1v1h-1zM18 31h1v1h-1zM19 31h1v1h-1zM22 31h1v1h-1zM25 31h1v1h-1zM26 31h1v1h-1zM29 31h1v1h-1zM30 31h1v1h-1zM34 31h1v1h-1zM40 31h1v1h-1zM42 31h1v1h-1zM43 31h1v1h-1zM44 31h1v1h-1zM45 31h1v1h-1zM46 31h1v1h-1zM47 31h1v1h-1zM52 31h1v1h-1zM56 31h1v1h-1zM58 31h1v1h-1zM60 31h1v1h-1zM4 32h1v1h-1zM6 32h1v1h-1zM7 32h1v1h-1zM8 32h1v1h-1zM10 32h1v1h-1zM12 32h1v1h-1zM15 32h1v1h-1zM16 32h1v1h-1zM17 32h1v1h-1zM18 32h1v1h-1zM20 32h1v1h-1zM25 32h1v1h-1zM26 32h1v1h-1zM27 32h1v1h-1zM30 32h1v1h-1zM32 32h1v1h-1zM34 32h1v1h-1zM35 32h1v1h-1zM36 32h1v1h-1zM37 32h1v1h-1zM39 32h1v1h-1zM40 32h1v1h-1zM41 32h1v1h-1zM42 32h1v1h-1zM43 32h1v1h-1zM45 32h1v1h-1zM47 32h1v1h-1zM48 32h1v1h-1zM49 32h1v1h-1zM50 32h1v1h-1zM52 32h1v1h-1zM54 32h1v1h-1zM56 32h1v1h-1zM58 32h1v1h-1zM5 33h1v1h-1zM6 33h1v1h-1zM8 33h1v1h-1zM12 33h1v1h-1zM13 33h1v1h-1zM15 33h1v1h-1zM17 33h1v1h-1zM18 33h1v1h-1zM20 33h1v1h-1zM23 33h1v1h-1zM25 33h1v1h-1zM26 33h1v1h-1zM30 33h1v1h-1zM34 33h1v1h-1zM36 33h1v1h-1zM37 33h1v1h-1zM40 33h1v1h-1zM43 33h1v1h-1zM44 33h1v1h-1zM47 33h1v1h-1zM49 33h1v1h-1zM51 33h1v1h-1zM52 33h1v1h-1zM56 33h1v1h-1zM58 33h1v1h-1zM60 33h1v1h-1zM4 34h1v1h-1zM5 34h1v1h-1zM7 34h1v1h-1zM8 34h1v1h-1zM9 34h1v1h-1zM10 34h1v1h-1zM11 34h1v1h-1zM12 34h1v1h-1zM13 34h1v1h-1zM15 34h1v1h-1zM16 34h1v1h-1zM17 34h1v1h-1zM19 34h1v1h-1zM23 34h1v1h-1zM25 34h1v1h-1zM26 34h1v1h-1zM27 34h1v1h-1zM28 34h1v1h-1zM29 34h1v1h-1zM30 34h1v1h-1zM31 34h1v1h-1zM32 34h1v1h-1zM33 34h1v1h-1zM34 34h1v1h-1zM35 34h1v1h-1zM36 34h1v1h-1zM38 34h1v1h-1zM39 34h1v1h-1zM41 34h1v1h-1zM46 34h1v1h-1zM52 34h1v1h-1zM53 34h1v1h-1zM54 34h1v1h-1zM55 34h1v1h-1zM56 34h1v1h-1zM58 34h1v1h-1zM59 34h1v1h-1zM4 35h1v1h-1zM5 35h1v1h-1zM6 35h1v1h-1zM8 35h1v1h-1zM11 35h1v1h-1zM16 35h1v1h-1zM18 35h1v1h-1zM19 35h1v1h-1zM22 35h1v1h-1zM23 35h1v1h-1zM24 35h1v1h-1zM26 35h1v1h-1zM27 35h1v1h-1zM29 35h1v1h-1zM30 35h1v1h-1zM32 35h1v1h-1zM33 35h1v1h-1zM34 35h1v1h-1zM35 35h1v1h-1zM37 35h1v1h-1zM39 35h1v1h-1zM40 35h1v1h-1zM45 35h1v1h-1zM46 35h1v1h-1zM47 35h1v1h-1zM49 35h1v1h-1zM54 35h1v1h-1zM56 35h1v1h-1zM59 35h1v1h-1zM8 36h1v1h-1zM9 36h1v1h-1zM10 36h1v1h-1zM13 36h1v1h-1zM14 36h1v1h-1zM15 36h1v1h-1zM16 36h1v1h-1zM17 36h1v1h-1zM18 36h1v1h-1zM22 36h1v1h-1zM23 36h1v1h-1zM24 36h1v1h-1zM27 36h1v1h-1zM28 36h1v1h-1zM29 36h1v1h-1zM30 36h1v1h-1zM34 36h1v1h-1zM35 36h1v1h-1zM36 36h1v1h-1zM37 36h1v1h-1zM39 36h1v1h-1zM40 36h1v1h-1zM41 36h1v1h-1zM42 36h1v1h-1zM43 36h1v1h-1zM46 36h1v1h-1zM49 36h1v1h-1zM51 36h1v1h-1zM57 36h1v1h-1zM60 36h1v1h-1zM4 37h1v1h-1zM5 37h1v1h-1zM6 37h1v1h-1zM9 37h1v1h-1zM14 37h1v1h-1zM20 37h1v1h-1zM21 37h1v1h-1zM22 37h1v1h-1zM23 37h1v1h-1zM24 37h1v1h-1zM25 37h1v1h-1zM27 37h1v1h-1zM29 37h1v1h-1zM34 37h1v1h-1zM39 37h1v1h-1zM40 37h1v1h-1zM41 37h1v1h-1zM43 37h1v1h-1zM45 37h1v1h-1zM46 37h1v1h-1zM47 37h1v1h-1zM49 37h1v1h-1zM51 37h1v1h-1zM52 37h1v1h-1zM55 37h1v1h-1zM57 37h1v1h-1zM59 37h1v1h-1zM60 37h1v1h-1zM6 38h1v1h-1zM9 38h1v1h-1zM10 38h1v1h-1zM12 38h1v1h-1zM13 38h1v1h-1zM15 38h1v1h-1zM16 38h1v1h-1zM18 38h1v1h-1zM20 38h1v1h-1zM24 38h1v1h-1zM27 38h1v1h-1zM28 38h1v1h-1zM30 38h1v1h-1zM31 38h1v1h-1zM32 38h1v1h-1zM37 38h1v1h-1zM39 38h1v1h-1zM43 38h1v1h-1zM46 38h1v1h-1zM47 38h1v1h-1zM49 38h1v1h-1zM50 38h1v1h-1zM51 38h1v1h-1zM52 38h1v1h-1zM53 38h1v1h-1zM56 38h1v1h-1zM60 38h1v1h-1zM4 39h1v1h-1zM5 39h1v1h-1zM6 39h1v1h-1zM7 39h1v1h-1zM9 39h1v1h-1zM12 39h1v1h-1zM13 39h1v1h-1zM16 39h1v1h-1zM21 39h1v1h-1zM24 39h1v1h-1zM26 39h1v1h-1zM27 39h1v1h-1zM29 39h1v1h-1zM42 39h1v1h-1zM43 39h1v1h-1zM44 39h1v1h-1zM47 39h1v1h-1zM48 39h1v1h-1zM52 39h1v1h-1zM55 39h1v1h-1zM59 39h1v1h-1zM6 40h1v1h-1zM7 40h1v1h-1zM8 40h1v1h-1zM10 40h1v1h-1zM11 40h1v1h-1zM12 40h1v1h-1zM16 40h1v1h-1zM17 40h1v1h-1zM18 40h1v1h-1zM23 40h1v1h-1zM26 40h1v1h-1zM27 40h1v1h-1zM30 40h1v1h-1zM32 40h1v1h-1zM33 40h1v1h-1zM34 40h1v1h-1zM35 40h1v1h-1zM36 40h1v1h-1zM37 40h1v1h-1zM40 40h1v1h-1zM41 40h1v1h-1zM42 40h1v1h-1zM43 40h1v1h-1zM44 40h1v1h-1zM45 40h1v1h-1zM46 40h1v1h-1zM47 40h1v1h-1zM48 40h1v1h-1zM49 40h1v1h-1zM51 40h1v1h-1zM52 40h1v1h-1zM53 40h1v1h-1zM54 40h1v1h-1zM55 40h1v1h-1zM56 40h1v1h-1zM57 40h1v1h-1zM58 40h1v1h-1zM60 40h1v1h-1zM5 41h1v1h-1zM7 41h1v1h-1zM8 41h1v1h-1zM9 41h1v1h-1zM11 41h1v1h-1zM14 41h1v1h-1zM15 41h1v1h-1zM16 41h1v1h-1zM24 41h1v1h-1zM27 41h1v1h-1zM29 41h1v1h-1zM30 41h1v1h-1zM32 41h1v1h-1zM36 41h1v1h-1zM40 41h1v1h-1zM47 41h1v1h-1zM48 41h1v1h-1zM49 41h1v1h-1zM56 41h1v1h-1zM60 41h1v1h-1zM4 42h1v1h-1zM5 42h1v1h-1zM6 42h1v1h-1zM9 42h1v1h-1zM10 42h1v1h-1zM11 42h1v1h-1zM12 42h1v1h-1zM14 42h1v1h-1zM16 42h1v1h-1zM17 42h1v1h-1zM18 42h1v1h-1zM21 42h1v1h-1zM22 42h1v1h-1zM23 42h1v1h-1zM24 42h1v1h-1zM25 42h1v1h-1zM26 42h1v1h-1zM28 42h1v1h-1zM30 42h1v1h-1zM34 42h1v1h-1zM39 42h1v1h-1zM40 42h1v1h-1zM41 42h1v1h-1zM47 42h1v1h-1zM48 42h1v1h-1zM51 42h1v1h-1zM53 42h1v1h-1zM55 42h1v1h-1zM56 42h1v1h-1zM58 42h1v1h-1zM60 42h1v1h-1zM4 43h1v1h-1zM7 43h1v1h-1zM9 43h1v1h-1zM11 43h1v1h-1zM17 43h1v1h-1zM18 43h1v1h-1zM19 43h1v1h-1zM20 43h1v1h-1zM21 43h1v1h-1zM24 43h1v1h-1zM29 43h1v1h-1zM30 43h1v1h-1zM32 43h1v1h-1zM34 43h1v1h-1zM35 43h1v1h-1zM36 43h1v1h-1zM37 43h1v1h-1zM38 43h1v1h-1zM40 43h1v1h-1zM41 43h1v1h-1zM43 43h1v1h-1zM46 43h1v1h-1zM48 43h1v1h-1zM53 43h1v1h-1zM54 43h1v1h-1zM57 43h1v1h-1zM58 43h1v1h-1zM59 43h1v1h-1zM60 43h1v1h-1zM5 44h1v1h-1zM7 44h1v1h-1zM9 44h1v1h-1zM10 44h1v1h-1zM11 44h1v1h-1zM15 44h1v1h-1zM17 44h1v1h-1zM21 44h1v1h-1zM26 44h1v1h-1zM27 44h1v1h-1zM28 44h1v1h-1zM29 44h1v1h-1zM30 44h1v1h-1zM33 44h1v1h-1zM34 44h1v1h-1zM36 44h1v1h-1zM37 44h1v1h-1zM38 44h1v1h-1zM40 44h1v1h-1zM42 44h1v1h-1zM43 44h1v1h-1zM44 44h1v1h-1zM47 44h1v1h-1zM48 44h1v1h-1zM49 44h1v1h-1zM50 44h1v1h-1zM51 44h1v1h-1zM52 44h1v1h-1zM56 44h1v1h-1zM57 44h1v1h-1zM4 45h1v1h-1zM5 45h1v1h-1zM8 45h1v1h-1zM13 45h1v1h-1zM14 45h1v1h-1zM18 45h1v1h-1zM20 45h1v1h-1zM21 45h1v1h-1zM22 45h1v1h-1zM24 45h1v1h-1zM25 45h1v1h-1zM28 45h1v1h-1zM29 45h1v1h-1zM30 45h1v1h-1zM31 45h1v1h-1zM32 45h1v1h-1zM33 45h1v1h-1zM36 45h1v1h-1zM37 45h1v1h-1zM39 45h1v1h-1zM41 45h1v1h-1zM43 45h1v1h-1zM44 45h1v1h-1zM50 45h1v1h-1zM51 45h1v1h-1zM52 45h1v1h-1zM53 45h1v1h-1zM54 45h1v1h-1zM56 45h1v1h-1zM59 45h1v1h-1zM60 45h1v1h-1zM9 46h1v1h-1zM10 46h1v1h-1zM12 46h1v1h-1zM15 46h1v1h-1zM16 46h1v1h-1zM19 46h1v1h-1zM20 46h1v1h-1zM21 46h1v1h-1zM22 46h1v1h-1zM23 46h1v1h-1zM25 46h1v1h-1zM29 46h1v1h-1zM31 46h1v1h-1zM36 46h1v1h-1zM37 46h1v1h-1zM39 46h1v1h-1zM42 46h1v1h-1zM43 46h1v1h-1zM44 46h1v1h-1zM45 46h1v1h-1zM46 46h1v1h-1zM48 46h1v1h-1zM50 46h1v1h-1zM51 46h1v1h-1zM52 46h1v1h-1zM54 46h1v1h-1zM55 46h1v1h-1zM56 46h1v1h-1zM58 46h1v1h-1zM60 46h1v1h-1zM4 47h1v1h-1zM7 47h1v1h-1zM8 47h1v1h-1zM13 47h1v1h-1zM14 47h1v1h-1zM17 47h1v1h-1zM18 47h1v1h-1zM19 47h1v1h-1zM21 47h1v1h-1zM25 47h1v1h-1zM27 47h1v1h-1zM30 47h1v1h-1zM31 47h1v1h-1zM33 47h1v1h-1zM34 47h1v1h-1zM37 47h1v1h-1zM39 47h1v1h-1zM42 47h1v1h-1zM43 47h1v1h-1zM44 47h1v1h-1zM45 47h1v1h-1zM46 47h1v1h-1zM47 47h1v1h-1zM48 47h1v1h-1zM53 47h1v1h-1zM54 47h1v1h-1zM55 47h1v1h-1zM4 48h1v1h-1zM5 48h1v1h-1zM7 48h1v1h-1zM10 48h1v1h-1zM12 48h1v1h-1zM13 48h1v1h-1zM15 48h1v1h-1zM16 48h1v1h-1zM17 48h1v1h-1zM18 48h1v1h-1zM22 48h1v1h-1zM23 48h1v1h-1zM24 48h1v1h-1zM25 48h1v1h-1zM34 48h1v1h-1zM36 48h1v1h-1zM37 48h1v1h-1zM38 48h1v1h-1zM41 48h1v1h-1zM43 48h1v1h-1zM45 48h1v1h-1zM47 48h1v1h-1zM48 48h1v1h-1zM49 48h1v1h-1zM50 48h1v1h-1zM53 48h1v1h-1zM54 48h1v1h-1zM55 48h1v1h-1zM57 48h1v1h-1zM60 48h1v1h-1zM4 49h1v1h-1zM6 49h1v1h-1zM9 49h1v1h-1zM11 49h1v1h-1zM13 49h1v1h-1zM14 49h1v1h-1zM15 49h1v1h-1zM18 49h1v1h-1zM19 49h1v1h-1zM21 49h1v1h-1zM22 49h1v1h-1zM24 49h1v1h-1zM25 49h1v1h-1zM31 49h1v1h-1zM32 49h1v1h-1zM38 49h1v1h-1zM40 49h1v1h-1zM43 49h1v1h-1zM44 49h1v1h-1zM47 49h1v1h-1zM50 49h1v1h-1zM52 49h1v1h-1zM53 49h1v1h-1zM54 49h1v1h-1zM58 49h1v1h-1zM59 49h1v1h-1zM60 49h1v1h-1zM4 50h1v1h-1zM6 50h1v1h-1zM9 50h1v1h-1zM10 50h1v1h-1zM13 50h1v1h-1zM14 50h1v1h-1zM16 50h1v1h-1zM17 50h1v1h-1zM19 50h1v1h-1zM20 50h1v1h-1zM22 50h1v1h-1zM23 50h1v1h-1zM25 50h1v1h-1zM26 50h1v1h-1zM27 50h1v1h-1zM32 50h1v1h-1zM34 50h1v1h-1zM36 50h1v1h-1zM38 50h1v1h-1zM40 50h1v1h-1zM46 50h1v1h-1zM47 50h1v1h-1zM50 50h1v1h-1zM51 50h1v1h-1zM52 50h1v1h-1zM53 50h1v1h-1zM56 50h1v1h-1zM58 50h1v1h-1zM59 50h1v1h-1zM60 50h1v1h-1zM4 51h1v1h-1zM5 51h1v1h-1zM6 51h1v1h-1zM7 51h1v1h-1zM8 51h1v1h-1zM17 51h1v1h-1zM18 51h1v1h-1zM22 51h1v1h-1zM25 51h1v1h-1zM29 51h1v1h-1zM30 51h1v1h-1zM35 51h1v1h-1zM38 51h1v1h-1zM39 51h1v1h-1zM40 51h1v1h-1zM44 51h1v1h-1zM45 51h1v1h-1zM46 51h1v1h-1zM48 51h1v1h-1zM50 51h1v1h-1zM51 51h1v1h-1zM53 51h1v1h-1zM54 51h1v1h-1zM59 51h1v1h-1zM10 52h1v1h-1zM11 52h1v1h-1zM12 52h1v1h-1zM14 52h1v1h-1zM15 52h1v1h-1zM19 52h1v1h-1zM21 52h1v1h-1zM22 52h1v1h-1zM26 52h1v1h-1zM30 52h1v1h-1zM31 52h1v1h-1zM32 52h1v1h-1zM33 52h1v1h-1zM34 52h1v1h-1zM35 52h1v1h-1zM36 52h1v1h-1zM40 52h1v1h-1zM44 52h1v1h-1zM47 52h1v1h-1zM48 52h1v1h-1zM51 52h1v1h-1zM52 52h1v1h-1zM53 52h1v1h-1zM54 52h1v1h-1zM55 52h1v1h-1zM56 52h1v1h-1zM57 52h1v1h-1zM59 52h1v1h-1zM12 53h1v1h-1zM14 53h1v1h-1zM15 53h1v1h-1zM16 53h1v1h-1zM17 53h1v1h-1zM19 53h1v1h-1zM20 53h1v1h-1zM24 53h1v1h-1zM26 53h1v1h-1zM30 53h1v1h-1zM34 53h1v1h-1zM38 53h1v1h-1zM43 53h1v1h-1zM44 53h1v1h-1zM45 53h1v1h-1zM47 53h1v1h-1zM48 53h1v1h-1zM52 53h1v1h-1zM56 53h1v1h-1zM58 53h1v1h-1zM59 53h1v1h-1zM60 53h1v1h-1zM4 54h1v1h-1zM5 54h1v1h-1zM6 54h1v1h-1zM7 54h1v1h-1zM8 54h1v1h-1zM9 54h1v1h-1zM10 54h1v1h-1zM16 54h1v1h-1zM21 54h1v1h-1zM23 54h1v1h-1zM24 54h1v1h-1zM25 54h1v1h-1zM26 54h1v1h-1zM27 54h1v1h-1zM30 54h1v1h-1zM32 54h1v1h-1zM34 54h1v1h-1zM38 54h1v1h-1zM39 54h1v1h-1zM45 54h1v1h-1zM48 54h1v1h-1zM51 54h1v1h-1zM52 54h1v1h-1zM54 54h1v1h-1zM56 54h1v1h-1zM58 54h1v1h-1zM60 54h1v1h-1zM4 55h1v1h-1zM10 55h1v1h-1zM13 55h1v1h-1zM14 55h1v1h-1zM15 55h1v1h-1zM17 55h1v1h-1zM18 55h1v1h-1zM19 55h1v1h-1zM21 55h1v1h-1zM25 55h1v1h-1zM27 55h1v1h-1zM29 55h1v1h-1zM30 55h1v1h-1zM34 55h1v1h-1zM35 55h1v1h-1zM36 55h1v1h-1zM39 55h1v1h-1zM40 55h1v1h-1zM42 55h1v1h-1zM43 55h1v1h-1zM44 55h1v1h-1zM46 55h1v1h-1zM47 55h1v1h-1zM50 55h1v1h-1zM52 55h1v1h-1zM56 55h1v1h-1zM57 55h1v1h-1zM60 55h1v1h-1zM4 56h1v1h-1zM6 56h1v1h-1zM7 56h1v1h-1zM8 56h1v1h-1zM10 56h1v1h-1zM12 56h1v1h-1zM13 56h1v1h-1zM16 56h1v1h-1zM18 56h1v1h-1zM19 56h1v1h-1zM20 56h1v1h-1zM21 56h1v1h-1zM24 56h1v1h-1zM25 56h1v1h-1zM28 56h1v1h-1zM29 56h1v1h-1zM30 56h1v1h-1zM31 56h1v1h-1zM32 56h1v1h-1zM33 56h1v1h-1zM34 56h1v1h-1zM35 56h1v1h-1zM36 56h1v1h-1zM38 56h1v1h-1zM39 56h1v1h-1zM40 56h1v1h-1zM41 56h1v1h-1zM42 56h1v1h-1zM43 56h1v1h-1zM47 56h1v1h-1zM50 56h1v1h-1zM52 56h1v1h-1zM53 56h1v1h-1zM54 56h1v1h-1zM55 56h1v1h-1zM56 56h1v1h-1zM57 56h1v1h-1zM59 56h1v1h-1zM4 57h1v1h-1zM6 57h1v1h-1zM7 57h1v1h-1zM8 57h1v1h-1zM10 57h1v1h-1zM13 57h1v1h-1zM15 57h1v1h-1zM16 57h1v1h-1zM17 57h1v1h-1zM18 57h1v1h-1zM19 57h1v1h-1zM20 57h1v1h-1zM22 57h1v1h-1zM23 57h1v1h-1zM24 57h1v1h-1zM25 57h1v1h-1zM26 57h1v1h-1zM28 57h1v1h-1zM31 57h1v1h-1zM32 57h1v1h-1zM34 57h1v1h-1zM36 57h1v1h-1zM39 57h1v1h-1zM43 57h1v1h-1zM44 57h1v1h-1zM45 57h1v1h-1zM51 57h1v1h-1zM53 57h1v1h-1zM54 57h1v1h-1zM56 57h1v1h-1zM57 57h1v1h-1zM59 57h1v1h-1zM4 58h1v1h-1zM6 58h1v1h-1zM7 58h1v1h-1zM8 58h1v1h-1zM10 58h1v1h-1zM12 58h1v1h-1zM14 58h1v1h-1zM16 58h1v1h-1zM19 58h1v1h-1zM20 58h1v1h-1zM23 58h1v1h-1zM25 58h1v1h-1zM30 58h1v1h-1zM33 58h1v1h-1zM34 58h1v1h-1zM35 58h1v1h-1zM36 58h1v1h-1zM37 58h1v1h-1zM39 58h1v1h-1zM40 58h1v1h-1zM46 58h1v1h-1zM47 58h1v1h-1zM49 58h1v1h-1zM51 58h1v1h-1zM53 58h1v1h-1zM54 58h1v1h-1zM56 58h1v1h-1zM58 58h1v1h-1zM60 58h1v1h-1zM4 59h1v1h-1zM10 59h1v1h-1zM14 59h1v1h-1zM15 59h1v1h-1zM16 59h1v1h-1zM17 59h1v1h-1zM18 59h1v1h-1zM19 59h1v1h-1zM20 59h1v1h-1zM21 59h1v1h-1zM22 59h1v1h-1zM26 59h1v1h-1zM28 59h1v1h-1zM29 59h1v1h-1zM32 59h1v1h-1zM35 59h1v1h-1zM36 59h1v1h-1zM39 59h1v1h-1zM40 59h1v1h-1zM41 59h1v1h-1zM43 59h1v1h-1zM44 59h1v1h-1zM48 59h1v1h-1zM50 59h1v1h-1zM55 59h1v1h-1zM56 59h1v1h-1zM57 59h1v1h-1zM59 59h1v1h-1zM4 60h1v1h-1zM5 60h1v1h-1zM6 60h1v1h-1zM7 60h1v1h-1zM8 60h1v1h-1zM9 60h1v1h-1zM10 60h1v1h-1zM12 60h1v1h-1zM14 60h1v1h-1zM16 60h1v1h-1zM19 60h1v1h-1zM21 60h1v1h-1zM23 60h1v1h-1zM24 60h1v1h-1zM25 60h1v1h-1zM28 60h1v1h-1zM30 60h1v1h-1zM32 60h1v1h-1zM37 60h1v1h-1zM38 60h1v1h-1zM42 60h1v1h-1zM43 60h1v1h-1zM44 60h1v1h-1zM46 60h1v1h-1zM47 60h1v1h-1zM48 60h1v1h-1zM49 60h1v1h-1zM50 60h1v1h-1zM51 60h1v1h-1zM52 60h1v1h-1zM53 60h1v1h-1zM54 60h1v1h-1zM58 60h1v1h-1zM59 60h1v1h-1zM60 60h1v1h-1z' },
  news2: { n: 41, d: 'M4 4h1v1h-1zM5 4h1v1h-1zM6 4h1v1h-1zM7 4h1v1h-1zM8 4h1v1h-1zM9 4h1v1h-1zM10 4h1v1h-1zM12 4h1v1h-1zM16 4h1v1h-1zM17 4h1v1h-1zM18 4h1v1h-1zM21 4h1v1h-1zM25 4h1v1h-1zM26 4h1v1h-1zM28 4h1v1h-1zM30 4h1v1h-1zM31 4h1v1h-1zM32 4h1v1h-1zM33 4h1v1h-1zM34 4h1v1h-1zM35 4h1v1h-1zM36 4h1v1h-1zM4 5h1v1h-1zM10 5h1v1h-1zM12 5h1v1h-1zM15 5h1v1h-1zM17 5h1v1h-1zM18 5h1v1h-1zM22 5h1v1h-1zM23 5h1v1h-1zM30 5h1v1h-1zM36 5h1v1h-1zM4 6h1v1h-1zM6 6h1v1h-1zM7 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM13 6h1v1h-1zM14 6h1v1h-1zM15 6h1v1h-1zM17 6h1v1h-1zM18 6h1v1h-1zM19 6h1v1h-1zM25 6h1v1h-1zM26 6h1v1h-1zM30 6h1v1h-1zM32 6h1v1h-1zM33 6h1v1h-1zM34 6h1v1h-1zM36 6h1v1h-1zM4 7h1v1h-1zM6 7h1v1h-1zM7 7h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM13 7h1v1h-1zM14 7h1v1h-1zM16 7h1v1h-1zM18 7h1v1h-1zM20 7h1v1h-1zM22 7h1v1h-1zM24 7h1v1h-1zM25 7h1v1h-1zM26 7h1v1h-1zM27 7h1v1h-1zM28 7h1v1h-1zM30 7h1v1h-1zM32 7h1v1h-1zM33 7h1v1h-1zM34 7h1v1h-1zM36 7h1v1h-1zM4 8h1v1h-1zM6 8h1v1h-1zM7 8h1v1h-1zM8 8h1v1h-1zM10 8h1v1h-1zM12 8h1v1h-1zM14 8h1v1h-1zM15 8h1v1h-1zM19 8h1v1h-1zM20 8h1v1h-1zM21 8h1v1h-1zM26 8h1v1h-1zM27 8h1v1h-1zM30 8h1v1h-1zM32 8h1v1h-1zM33 8h1v1h-1zM34 8h1v1h-1zM36 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM13 9h1v1h-1zM14 9h1v1h-1zM16 9h1v1h-1zM19 9h1v1h-1zM20 9h1v1h-1zM22 9h1v1h-1zM23 9h1v1h-1zM25 9h1v1h-1zM28 9h1v1h-1zM30 9h1v1h-1zM36 9h1v1h-1zM4 10h1v1h-1zM5 10h1v1h-1zM6 10h1v1h-1zM7 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM10 10h1v1h-1zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM28 10h1v1h-1zM30 10h1v1h-1zM31 10h1v1h-1zM32 10h1v1h-1zM33 10h1v1h-1zM34 10h1v1h-1zM35 10h1v1h-1zM36 10h1v1h-1zM14 11h1v1h-1zM17 11h1v1h-1zM19 11h1v1h-1zM20 11h1v1h-1zM26 11h1v1h-1zM27 11h1v1h-1zM4 12h1v1h-1zM7 12h1v1h-1zM8 12h1v1h-1zM9 12h1v1h-1zM10 12h1v1h-1zM11 12h1v1h-1zM12 12h1v1h-1zM13 12h1v1h-1zM14 12h1v1h-1zM15 12h1v1h-1zM18 12h1v1h-1zM21 12h1v1h-1zM24 12h1v1h-1zM27 12h1v1h-1zM28 12h1v1h-1zM29 12h1v1h-1zM32 12h1v1h-1zM34 12h1v1h-1zM35 12h1v1h-1zM36 12h1v1h-1zM7 13h1v1h-1zM9 13h1v1h-1zM13 13h1v1h-1zM15 13h1v1h-1zM16 13h1v1h-1zM17 13h1v1h-1zM19 13h1v1h-1zM21 13h1v1h-1zM22 13h1v1h-1zM23 13h1v1h-1zM25 13h1v1h-1zM26 13h1v1h-1zM27 13h1v1h-1zM32 13h1v1h-1zM33 13h1v1h-1zM34 13h1v1h-1zM6 14h1v1h-1zM7 14h1v1h-1zM10 14h1v1h-1zM11 14h1v1h-1zM14 14h1v1h-1zM17 14h1v1h-1zM19 14h1v1h-1zM20 14h1v1h-1zM25 14h1v1h-1zM27 14h1v1h-1zM29 14h1v1h-1zM30 14h1v1h-1zM32 14h1v1h-1zM33 14h1v1h-1zM34 14h1v1h-1zM36 14h1v1h-1zM4 15h1v1h-1zM5 15h1v1h-1zM7 15h1v1h-1zM8 15h1v1h-1zM11 15h1v1h-1zM12 15h1v1h-1zM15 15h1v1h-1zM16 15h1v1h-1zM17 15h1v1h-1zM19 15h1v1h-1zM20 15h1v1h-1zM22 15h1v1h-1zM31 15h1v1h-1zM34 15h1v1h-1zM35 15h1v1h-1zM36 15h1v1h-1zM5 16h1v1h-1zM10 16h1v1h-1zM11 16h1v1h-1zM12 16h1v1h-1zM17 16h1v1h-1zM19 16h1v1h-1zM21 16h1v1h-1zM23 16h1v1h-1zM25 16h1v1h-1zM26 16h1v1h-1zM28 16h1v1h-1zM31 16h1v1h-1zM35 16h1v1h-1zM36 16h1v1h-1zM4 17h1v1h-1zM7 17h1v1h-1zM9 17h1v1h-1zM11 17h1v1h-1zM13 17h1v1h-1zM14 17h1v1h-1zM15 17h1v1h-1zM16 17h1v1h-1zM17 17h1v1h-1zM18 17h1v1h-1zM22 17h1v1h-1zM23 17h1v1h-1zM24 17h1v1h-1zM26 17h1v1h-1zM27 17h1v1h-1zM28 17h1v1h-1zM29 17h1v1h-1zM30 17h1v1h-1zM32 17h1v1h-1zM34 17h1v1h-1zM5 18h1v1h-1zM9 18h1v1h-1zM10 18h1v1h-1zM12 18h1v1h-1zM13 18h1v1h-1zM14 18h1v1h-1zM17 18h1v1h-1zM19 18h1v1h-1zM22 18h1v1h-1zM23 18h1v1h-1zM24 18h1v1h-1zM28 18h1v1h-1zM30 18h1v1h-1zM34 18h1v1h-1zM5 19h1v1h-1zM13 19h1v1h-1zM20 19h1v1h-1zM24 19h1v1h-1zM27 19h1v1h-1zM28 19h1v1h-1zM29 19h1v1h-1zM32 19h1v1h-1zM36 19h1v1h-1zM4 20h1v1h-1zM5 20h1v1h-1zM6 20h1v1h-1zM8 20h1v1h-1zM9 20h1v1h-1zM10 20h1v1h-1zM12 20h1v1h-1zM14 20h1v1h-1zM15 20h1v1h-1zM17 20h1v1h-1zM19 20h1v1h-1zM20 20h1v1h-1zM24 20h1v1h-1zM26 20h1v1h-1zM27 20h1v1h-1zM28 20h1v1h-1zM29 20h1v1h-1zM30 20h1v1h-1zM31 20h1v1h-1zM32 20h1v1h-1zM33 20h1v1h-1zM14 21h1v1h-1zM15 21h1v1h-1zM17 21h1v1h-1zM18 21h1v1h-1zM19 21h1v1h-1zM21 21h1v1h-1zM23 21h1v1h-1zM24 21h1v1h-1zM26 21h1v1h-1zM29 21h1v1h-1zM30 21h1v1h-1zM32 21h1v1h-1zM34 21h1v1h-1zM35 21h1v1h-1zM36 21h1v1h-1zM4 22h1v1h-1zM6 22h1v1h-1zM8 22h1v1h-1zM9 22h1v1h-1zM10 22h1v1h-1zM11 22h1v1h-1zM12 22h1v1h-1zM13 22h1v1h-1zM17 22h1v1h-1zM18 22h1v1h-1zM19 22h1v1h-1zM21 22h1v1h-1zM22 22h1v1h-1zM23 22h1v1h-1zM24 22h1v1h-1zM25 22h1v1h-1zM26 22h1v1h-1zM27 22h1v1h-1zM29 22h1v1h-1zM31 22h1v1h-1zM33 22h1v1h-1zM34 22h1v1h-1zM36 22h1v1h-1zM4 23h1v1h-1zM5 23h1v1h-1zM8 23h1v1h-1zM11 23h1v1h-1zM12 23h1v1h-1zM13 23h1v1h-1zM16 23h1v1h-1zM18 23h1v1h-1zM19 23h1v1h-1zM20 23h1v1h-1zM27 23h1v1h-1zM28 23h1v1h-1zM32 23h1v1h-1zM33 23h1v1h-1zM34 23h1v1h-1zM36 23h1v1h-1zM4 24h1v1h-1zM5 24h1v1h-1zM6 24h1v1h-1zM7 24h1v1h-1zM8 24h1v1h-1zM10 24h1v1h-1zM11 24h1v1h-1zM13 24h1v1h-1zM14 24h1v1h-1zM15 24h1v1h-1zM16 24h1v1h-1zM17 24h1v1h-1zM20 24h1v1h-1zM22 24h1v1h-1zM25 24h1v1h-1zM26 24h1v1h-1zM29 24h1v1h-1zM30 24h1v1h-1zM31 24h1v1h-1zM33 24h1v1h-1zM4 25h1v1h-1zM5 25h1v1h-1zM6 25h1v1h-1zM8 25h1v1h-1zM12 25h1v1h-1zM13 25h1v1h-1zM17 25h1v1h-1zM18 25h1v1h-1zM25 25h1v1h-1zM26 25h1v1h-1zM27 25h1v1h-1zM28 25h1v1h-1zM30 25h1v1h-1zM31 25h1v1h-1zM33 25h1v1h-1zM34 25h1v1h-1zM4 26h1v1h-1zM7 26h1v1h-1zM8 26h1v1h-1zM10 26h1v1h-1zM11 26h1v1h-1zM12 26h1v1h-1zM13 26h1v1h-1zM15 26h1v1h-1zM17 26h1v1h-1zM21 26h1v1h-1zM23 26h1v1h-1zM24 26h1v1h-1zM26 26h1v1h-1zM27 26h1v1h-1zM35 26h1v1h-1zM36 26h1v1h-1zM4 27h1v1h-1zM6 27h1v1h-1zM8 27h1v1h-1zM13 27h1v1h-1zM14 27h1v1h-1zM19 27h1v1h-1zM21 27h1v1h-1zM22 27h1v1h-1zM23 27h1v1h-1zM24 27h1v1h-1zM28 27h1v1h-1zM31 27h1v1h-1zM32 27h1v1h-1zM33 27h1v1h-1zM35 27h1v1h-1zM4 28h1v1h-1zM5 28h1v1h-1zM6 28h1v1h-1zM10 28h1v1h-1zM13 28h1v1h-1zM16 28h1v1h-1zM17 28h1v1h-1zM18 28h1v1h-1zM20 28h1v1h-1zM24 28h1v1h-1zM27 28h1v1h-1zM28 28h1v1h-1zM29 28h1v1h-1zM30 28h1v1h-1zM31 28h1v1h-1zM32 28h1v1h-1zM34 28h1v1h-1zM35 28h1v1h-1zM36 28h1v1h-1zM12 29h1v1h-1zM14 29h1v1h-1zM19 29h1v1h-1zM21 29h1v1h-1zM22 29h1v1h-1zM28 29h1v1h-1zM32 29h1v1h-1zM34 29h1v1h-1zM4 30h1v1h-1zM5 30h1v1h-1zM6 30h1v1h-1zM7 30h1v1h-1zM8 30h1v1h-1zM9 30h1v1h-1zM10 30h1v1h-1zM12 30h1v1h-1zM13 30h1v1h-1zM15 30h1v1h-1zM17 30h1v1h-1zM18 30h1v1h-1zM19 30h1v1h-1zM21 30h1v1h-1zM23 30h1v1h-1zM24 30h1v1h-1zM27 30h1v1h-1zM28 30h1v1h-1zM30 30h1v1h-1zM32 30h1v1h-1zM34 30h1v1h-1zM4 31h1v1h-1zM10 31h1v1h-1zM12 31h1v1h-1zM17 31h1v1h-1zM19 31h1v1h-1zM21 31h1v1h-1zM22 31h1v1h-1zM26 31h1v1h-1zM27 31h1v1h-1zM28 31h1v1h-1zM32 31h1v1h-1zM33 31h1v1h-1zM34 31h1v1h-1zM36 31h1v1h-1zM4 32h1v1h-1zM6 32h1v1h-1zM7 32h1v1h-1zM8 32h1v1h-1zM10 32h1v1h-1zM12 32h1v1h-1zM14 32h1v1h-1zM15 32h1v1h-1zM16 32h1v1h-1zM18 32h1v1h-1zM20 32h1v1h-1zM21 32h1v1h-1zM24 32h1v1h-1zM25 32h1v1h-1zM27 32h1v1h-1zM28 32h1v1h-1zM29 32h1v1h-1zM30 32h1v1h-1zM31 32h1v1h-1zM32 32h1v1h-1zM35 32h1v1h-1zM36 32h1v1h-1zM4 33h1v1h-1zM6 33h1v1h-1zM7 33h1v1h-1zM8 33h1v1h-1zM10 33h1v1h-1zM12 33h1v1h-1zM13 33h1v1h-1zM15 33h1v1h-1zM16 33h1v1h-1zM17 33h1v1h-1zM20 33h1v1h-1zM21 33h1v1h-1zM22 33h1v1h-1zM25 33h1v1h-1zM26 33h1v1h-1zM27 33h1v1h-1zM31 33h1v1h-1zM33 33h1v1h-1zM34 33h1v1h-1zM36 33h1v1h-1zM4 34h1v1h-1zM6 34h1v1h-1zM7 34h1v1h-1zM8 34h1v1h-1zM10 34h1v1h-1zM13 34h1v1h-1zM16 34h1v1h-1zM18 34h1v1h-1zM19 34h1v1h-1zM22 34h1v1h-1zM23 34h1v1h-1zM24 34h1v1h-1zM25 34h1v1h-1zM29 34h1v1h-1zM31 34h1v1h-1zM32 34h1v1h-1zM34 34h1v1h-1zM35 34h1v1h-1zM36 34h1v1h-1zM4 35h1v1h-1zM10 35h1v1h-1zM14 35h1v1h-1zM16 35h1v1h-1zM23 35h1v1h-1zM24 35h1v1h-1zM26 35h1v1h-1zM27 35h1v1h-1zM28 35h1v1h-1zM29 35h1v1h-1zM31 35h1v1h-1zM32 35h1v1h-1zM34 35h1v1h-1zM35 35h1v1h-1zM36 35h1v1h-1zM4 36h1v1h-1zM5 36h1v1h-1zM6 36h1v1h-1zM7 36h1v1h-1zM8 36h1v1h-1zM9 36h1v1h-1zM10 36h1v1h-1zM12 36h1v1h-1zM13 36h1v1h-1zM14 36h1v1h-1zM16 36h1v1h-1zM19 36h1v1h-1zM20 36h1v1h-1zM21 36h1v1h-1zM23 36h1v1h-1zM27 36h1v1h-1zM29 36h1v1h-1zM31 36h1v1h-1zM32 36h1v1h-1zM34 36h1v1h-1z' }
};

function qrNode(key, cls, label) {
  const q = QR_SVG[key];
  if (!q) return null;
  const ns = 'http://www.w3.org/2000/svg';
  const s = document.createElementNS(ns, 'svg');
  s.setAttribute('viewBox', '0 0 ' + q.n + ' ' + q.n);
  s.setAttribute('class', cls || 'qr-code');
  s.setAttribute('shape-rendering', 'crispEdges');
  s.setAttribute('role', 'img');
  s.setAttribute('aria-label', label || 'رمز QR');
  const bg = document.createElementNS(ns, 'rect');
  bg.setAttribute('x', '0');
  bg.setAttribute('y', '0');
  bg.setAttribute('width', String(q.n));
  bg.setAttribute('height', String(q.n));
  bg.setAttribute('fill', '#FFFFFF');
  s.appendChild(bg);
  const p = document.createElementNS(ns, 'path');
  p.setAttribute('d', q.d);
  p.setAttribute('fill', '#0A2A7F');
  p.setAttribute('stroke', 'none');
  s.appendChild(p);
  return s;
}

function projectsBody(slide, index) {
  const items = itemsOf(slide);
  const at = Number.isInteger(index) ? Math.abs(index) % Math.max(1, items.length) : rotIndex(slide);
  const item = items[at] || { name: '', note: '' };
  const dots = el('div', { class: 'dots' });
  items.forEach((_, i) => dots.append(el('i', { class: i === at ? 'on' : '' })));

  return el('div', { class: 's-body' },
    el('div', { class: 'proj-layout' },
      el('div', { class: 'proj-text' },
        el('h3', { text: item.name || '' }),
        el('p', { text: item.note || '' }),
        item.qr ? el('div', { class: 'proj-qr' },
          qrNode(item.qr, 'qr-code proj-qr-code', 'رمز QR يفتح الصفحة على الموقع'),
          el('span', { class: 'qr-note', text: 'امسح الرمز لفتح الصفحة' })
        ) : null,
        dots
      ),
      photoBlock('building', item.image || PHOTOS.projects)
    )
  );
}

function employeeBody(slide) {
  const d = slide.data || {};
  return el('div', { class: 's-body' },
    el('div', { class: 'emp-layout' },
      avatarBlock('', d.image),
      el('div', { class: 'emp-info' },
        el('div', { class: 'nm', text: d.name || '' }),
        el('div', { class: 'dp', text: d.dept || '' }),
        d.note ? el('span', { class: 'note' }, svgIcon('heart'), document.createTextNode(d.note)) : null
      )
    )
  );
}

function auctionBody(slide) {
  const d = slide.data || {};
  const box = el('div', { class: 'countdown', 'data-countdown': '1' });
  const body = el('div', { class: 's-body' },
    el('div', { class: 'auction-layout' },
      el('div', { class: 'auction-top' },
        el('span', { class: 'aname', text: d.name || '' }),
        el('span', { class: 'adate' }, svgIcon('calendar'), document.createTextNode(formatArabicDateTime(d.at)))
      ),
      box
    )
  );
  fillCountdown(box);
  return body;
}

function ceoBody(slide) {
  const d = slide.data || {};

  /* صورة البند (لو رفعتها الإدارة) تسبق الصورة الافتراضية للرئيس */
  const portraitSrc = d.image || d.photo;

  const portrait = el('div', { class: 'ceo-portrait' });
  if (portraitSrc) portrait.append(el('img', { src: portraitSrc, alt: d.by || 'الرئيس التنفيذي', loading: 'eager' }));
  else portrait.append(svgIcon('person'), el('span', { class: 'ph', text: 'صورة الرئيس' }));

  const figure = el('div', { class: 'ceo-figure' },
    portrait,
    d.by ? el('div', { class: 'ceo-name', text: d.by }) : null,
    d.byEn ? el('div', { class: 'ceo-name-en', text: d.byEn }) : null  );

  const textCol = el('div', { class: 'ceo-text' });
  if (d.eyebrow) {
    textCol.append(el('div', { class: 'ceo-eyebrow' },
      el('span', { class: 'ceo-mark', text: '”' }),
      el('span', { text: d.eyebrow })
    ));
  }
  textCol.append(el('blockquote', { class: 'ceo-quote', text: d.quote || '' }));

  return el('div', { class: 's-body' },
    el('div', { class: 'ceo-layout' }, textCol, figure)
  );
}

/* يضبط خط الكلمة لتمتلئ المساحة المتاحة: يكبّر حتى أقصى حد ثم يصغّر حتى تدخل كاملة */
function fitCeoQuote(scope) {
  const quote = scope.querySelector('.ceo-quote');
  if (!quote || !quote.clientHeight) return;
  const max = Math.max(16, Math.min(60, Math.round(window.innerWidth * 0.032)));
  const min = 12;
  let size = max;
  quote.style.fontSize = size + 'px';
  let guard = 0;
  while (size > min && quote.scrollHeight > quote.clientHeight + 1 && guard++ < 120) {
    size -= 1;
    quote.style.fontSize = size + 'px';
  }
}

/* رقم البند يكبّر ليملأ العرض، ويصغر تلقائيًا لو الرقم طويل */
function fitHeroAmount(scope) {
  const box = scope.querySelector('.hero-amount');
  if (!box) return;
  const num = box.querySelector('b');
  if (!num) return;
  num.style.whiteSpace = 'nowrap';
  const avail = box.clientWidth;
  let size = parseFloat(window.getComputedStyle(num).fontSize) || 100;
  let guard = 0;
  while (box.scrollWidth > avail + 1 && size > 34 && guard++ < 240) {
    size -= 2;
    num.style.fontSize = size + 'px';
  }
}

function splitBody(slide, iconName, chipLabel) {
  const d = slide.data || {};
  const body = String(d.text || '').trim();
  /* بند بلا نص وصورته موجودة: الصورة تملأ البند */
  if (d.image && !body) return imageOnlyBody(d.image);
  const lines = body.split('\n').filter(Boolean);

  const textCol = el('div', { class: 'split-text' });
  lines.forEach((line, i) => {
    textCol.append(el(i === 0 ? 'div' : 'p', { class: i === 0 ? 'big-line' : 'soft-line', text: line }));
  });
  if (chipLabel) {
    textCol.append(el('span', { class: 'chip-link' }, document.createTextNode(chipLabel), svgIcon('arrow')));
  }

  return el('div', { class: 's-body' },
    el('div', { class: 'split-layout' }, textCol, photoBlock(iconName, d.image || PHOTOS[slide.kind] || ''))
  );
}

function recordsBody(slide) {
  const d = slide.data || {};
  return el('div', { class: 's-body' },
    el('div', { class: 'record-layout' },
      el('div', { class: 'record-value', text: d.value || '' }),
      d.unit ? el('div', { class: 'record-unit', text: d.unit }) : null,
      d.text ? el('div', { class: 'record-text', text: d.text }) : null
    )
  );
}

/* ---------- بطاقات المحتوى الجديدة ---------- */

/* منصات بالأرقام: ثلاث خانات، كل رقم بحجم يُقرأ من بعيد */
function statsBody(slide) {
  const box = el('div', { class: 'stats-layout' });
  itemsOf(slide).forEach(it => {
    box.append(el('div', { class: 'stat-tile' },
      el('b', { text: it.value || '' }),
      el('span', { text: it.label || '' })
    ));
  });
  return el('div', { class: 's-body' }, box);
}

/* الفروع: قائمة الفروع مع خريطة المملكة */
function branchesBody(slide) {
  const d = slide.data || {};
  const list = el('div', { class: 'branch-list' });
  (Array.isArray(d.items) ? d.items : []).forEach(it => {
    list.append(el('div', { class: 'branch-row' },
      el('span', { class: 'b-city', text: it.city || '' }),
      el('span', { class: 'b-line', text: it.note || '' }),
      it.tag ? el('em', { class: 'b-tag', text: it.tag }) : null
    ));
  });
  const map = el('div', { class: 'branch-map' });
  if (d.map) map.append(el('img', { src: d.map, alt: '' }));
  return el('div', { class: 's-body' }, el('div', { class: 'branch-layout' }, list, map));
}

/* الخدمات الأربع: شبكة ٢×٢ بصورة وسطر لكل خدمة */
function servicesBody(slide) {
  const grid = el('div', { class: 'svc-grid' });
  itemsOf(slide).forEach(it => {
    const code = it.qr ? qrNode(it.qr, 'qr-code svc-qr', 'رمز QR لصفحة ' + (it.name || '')) : null;
    grid.append(el('div', { class: 'svc-tile' + (code ? ' has-qr' : '') },
      el('div', { class: 'svc-img' + (it.fit === 'contain' ? ' white' : '') }, it.image ? el('img', { src: it.image, alt: '', class: it.fit === 'contain' ? 'contain' : '' }) : null),
      el('div', { class: 'svc-text' },
        el('div', { class: 'svc-name', text: it.name || '' }),
        it.note ? el('p', { class: 'svc-note', text: it.note }) : null
      ),
      code ? el('div', { class: 'svc-qr-wrap' }, code, el('span', { class: 'qr-note', text: 'امسح الرمز للتفاصيل' })) : null
    ));
  });
  return el('div', { class: 's-body' }, grid);
}

/* التراخيص النظامية: نشاط + رقم رخصة */
function licensesBody(slide) {
  const d = slide.data || {};
  const grid = el('div', { class: 'lic-grid' });
  itemsOf(slide).forEach(it => {
    grid.append(el('div', { class: 'lic-tile' },
      el('span', { class: 'lic-badge', text: 'فال' }),
      el('div', { class: 'lic-name', text: it.name || '' }),
      it.number ? el('div', { class: 'lic-num', text: it.number }) : null
    ));
  });
  return el('div', { class: 's-body' },
    el('div', { class: 'lic-card' },
      grid,
      d.note ? el('div', { class: 'lic-note', text: d.note }) : null
    ));
}

/* ملف الشركة: غلاف الملف مع رمز QR */
function profileBody(slide) {
  const d = slide.data || {};
  const cover = el('div', { class: 'profile-cover' }, d.image ? el('img', { src: d.image, alt: '' }) : null);
  const side = el('div', { class: 'profile-side' },
    d.head ? el('div', { class: 'profile-head', text: d.head }) : null,
    d.text ? el('p', { class: 'profile-sub', text: d.text }) : null,
    qrNode('site', 'qr-code profile-qr', 'رمز QR لموقع منصات')
  );
  return el('div', { class: 's-body' }, el('div', { class: 'profile-layout' }, cover, side));
}

/* رؤية الشركة والشعار */
function visionBody(slide) {
  const d = slide.data || {};
  return el('div', { class: 's-body' },
    el('div', { class: 'vision-card' },
      el('p', { class: 'vision-text', text: d.text || '' }),
      d.slogan ? el('div', { class: 'vision-slogan', text: d.slogan }) : null
    ));
}

/* معلومة اليوم: عناصر تتبدّل كل واحد في شاشة */
function factBody(slide, index) {
  const items = itemsOf(slide);
  const at = Number.isInteger(index) ? Math.abs(index) % Math.max(1, items.length) : rotIndex(slide);
  const item = items[at] || {};
  const dots = el('div', { class: 'dots' });
  items.forEach((_, i) => dots.append(el('i', { class: i === at ? 'on' : '' })));
  return el('div', { class: 's-body' },
    el('div', { class: 'fact-card' },
      svgIcon('bulb'),
      el('p', { class: 'fact-text', text: item.text || '' }),
      item.source ? el('div', { class: 'fact-src', text: item.source }) : null,
      dots
    ));
}

/* ---------- لوحة الأرقام: من أرقام الموقع المتحققة فقط ---------- */

function motionOn() {
  return state.motion !== false && !document.documentElement.classList.contains('no-motion');
}

/* الرقم يظهر بقيمته النهائية زي ما هي — مفيش عدّاد تصاعدي (طلب منّة) */
function animateNumbers(scope) {
  scope.querySelectorAll('[data-count]').forEach(node => {
    node.textContent = formatNumber(Number(node.getAttribute('data-count')) || 0);
  });
}

/* ---------- لوحة الأرقام: مبيعات (أمثلة قابلة للتعديل من لوحة التحكم) ---------- */

/* أمثلة البداية — أي رقم يساوي قيمته هنا يعتبر «مثال» وتظهر عليه العلامة */
const DASH_SEED = {
  today: 1875000,
  yesterday: 1600000,
  month: 7850000,
  target: 12600000,
  depts: [420000, 180000, 650000, 95000, 130000, 310000]
};

/* هل الأرقام المعروضة لسه أمثلة؟ */
function dashIsExample() {
  const d = state.dash || {};
  if (d.real === true) return false;
  if (d.today === DASH_SEED.today || d.yesterday === DASH_SEED.yesterday) return true;
  if (d.month === DASH_SEED.month || d.target === DASH_SEED.target) return true;
  return (d.depts || []).some((v, i) => v === DASH_SEED.depts[i]);
}

function dashboardBody() {
  const d = state.dash || DASH_SEED;
  const today = Number(d.today) || 0;
  const yest = Number(d.yesterday) || 0;
  const month = Number(d.month) || 0;
  const target = Number(d.target) || 0;
  const delta = yest > 0 ? ((today - yest) / yest) * 100 : null;
  const progress = target > 0 ? (month / target) * 100 : null;
  const remaining = target > 0 ? Math.max(0, target - month) : null;

  const depts = DEPARTMENTS.map((dept, i) => ({ name: dept.name, value: Number((d.depts || [])[i]) || 0 }));
  const maxDept = Math.max.apply(null, depts.map(x => x.value).concat([1]));
  let best = null;
  depts.forEach(x => { if (x.value > 0 && (!best || x.value > best.value)) best = x; });

  const hero = el('div', { class: 'dash-hero' },
    el('div', { class: 'dash-cap', text: 'مبيعات اليوم' }),
    el('div', { class: 'dash-amount' },
      el('b', { text: formatNumber(today) }),
      el('span', { text: 'ريال' })
    ),
    delta === null
      ? el('div', { class: 'dash-sub', text: 'لا توجد مبيعات أمس للمقارنة' })
      : el('div', { class: 'dash-delta ' + (delta >= 0 ? 'up' : 'down') },
          document.createTextNode((delta >= 0 ? '▲ ' : '▼ ') + Math.abs(delta).toFixed(1) + '% مقارنة بأمس'))
  );

  const targetBox = el('div', { class: 'dash-target' },
    progress === null
      ? el('div', { class: 'dash-none', text: 'لم يُحدَّد المستهدف الشهري' })
      : el('div', { class: 'dash-ring-wrap' }, dashRing(progress), el('div', { class: 'dash-ring-num', text: Math.round(progress) + '%' })),
    el('div', { class: 'dash-cap', text: 'من المستهدف الشهري' }),
    el('div', { class: 'dash-sub', text: formatNumber(month) + ' من ' + formatNumber(target) })
  );

  const tiles = el('div', { class: 'dash-depts' },
    el('div', { class: 'dash-dept' },
      el('span', { class: 'dd-name', text: 'إجمالي الشهر' }),
      el('b', { class: 'dd-val', text: formatNumber(month) })
    ),
    el('div', { class: 'dash-dept' },
      el('span', { class: 'dd-name', text: 'المستهدف الشهري' }),
      el('b', { class: 'dd-val', text: formatNumber(target) })
    ),
    el('div', { class: 'dash-dept' },
      el('span', { class: 'dd-name', text: 'المتبقي للمستهدف' }),
      el('b', { class: 'dd-val', text: remaining === null ? '—' : formatNumber(remaining) })
    ),
    el('div', { class: 'dash-dept best' },
      el('span', { class: 'dd-name', text: 'أفضل قسم اليوم' }),
      el('b', { class: 'dd-val', text: best ? best.name : '—' }),
      best ? el('span', { class: 'dd-star', text: formatNumber(best.value) + ' ريال' }) : null
    )
  );

  const bars = el('div', { class: 'dash-bars' },
    el('div', { class: 'dash-cap', text: 'الأقسام' }),
    ...depts.map(x => el('div', { class: 'dash-bar' + (best && x.name === best.name ? ' best' : '') },
      el('span', { class: 'bar-label', text: x.name }),
      el('span', { class: 'bar-track' }, el('i', { style: 'width:' + Math.round((x.value / maxDept) * 100) + '%' })),
      el('b', { class: 'bar-value', text: formatNumber(x.value) }),
      best && x.name === best.name ? el('span', { class: 'dd-star', text: 'الأفضل اليوم' }) : null
    ))
  );

  return el('div', { class: 's-body' },
    el('div', { class: 'dash-card' },
      el('div', { class: 'dash-top' }, hero, targetBox),
      tiles,
      bars
    )
  );
}

/* ---------- شريط البيانات المتحرك أسفل الشاشة ---------- */
/* نفس أرقام لوحة الأرقام: مبيعات اليوم، الشهر، المستهدف، المتبقي، أفضل قسم */

function tickerFigures() {
  const d = state.dash || DASH_SEED;
  const today = Number(d.today) || 0;
  const month = Number(d.month) || 0;
  const target = Number(d.target) || 0;
  const remaining = target > 0 ? Math.max(0, target - month) : null;
  const depts = DEPARTMENTS.map((dept, i) => ({ name: dept.name, value: Number((d.depts || [])[i]) || 0 }));
  let best = null;
  depts.forEach(x => { if (x.value > 0 && (!best || x.value > best.value)) best = x; });
  return [
    { label: 'مبيعات اليوم', value: formatNumber(today) + ' ريال' },
    { label: 'إجمالي الشهر', value: formatNumber(month) + ' ريال' },
    { label: 'المستهدف الشهري', value: formatNumber(target) + ' ريال' },
    { label: 'المتبقي للمستهدف', value: remaining === null ? '—' : formatNumber(remaining) + ' ريال' },
    { label: 'أفضل قسم اليوم', value: best ? (best.name + ' · ' + formatNumber(best.value) + ' ريال') : '—' }
  ];
}

/* يبني الشريط مرتين لحركة متصلة، والسرعة ثابتة بالبكسل */
function renderTicker() {
  const track = document.getElementById('aboutTrack');
  if (!track) return;
  const build = () => {
    const seq = el('div', { class: 'about-seq' });
    tickerFigures().forEach((row, i) => {
      if (i) seq.appendChild(el('span', { class: 'about-dot', 'aria-hidden': 'true' }));
      seq.appendChild(el('span', { class: 'about-item' },
        el('b', { text: row.label }),
        el('span', { class: 'num', text: row.value })
      ));
    });
    return seq;
  };
  track.textContent = '';
  const seq = build();
  const copy = build();
  copy.setAttribute('aria-hidden', 'true');
  track.appendChild(seq);
  track.appendChild(copy);

  const setSpeed = () => {
    const half = seq.getBoundingClientRect().width || 1;
    const speed = Math.max(38, Math.min(70, half / 90));
    track.style.setProperty('--about-duration', (half / speed).toFixed(1) + 's');
  };
  setSpeed();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setSpeed);
}

/* حلقة نسبة المستهدف */
function dashRing(percent) {
  const pct = Math.max(0, Math.min(100, Number(percent) || 0));
  const r = 52;
  const c = 2 * Math.PI * r;
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 120 120');
  svg.classList.add('dash-ring');
  const track = document.createElementNS(ns, 'circle');
  track.setAttribute('cx', '60'); track.setAttribute('cy', '60'); track.setAttribute('r', String(r));
  track.classList.add('ring-track');
  const bar = document.createElementNS(ns, 'circle');
  bar.setAttribute('cx', '60'); bar.setAttribute('cy', '60'); bar.setAttribute('r', String(r));
  bar.classList.add('ring-bar');
  bar.setAttribute('stroke-dasharray', c.toFixed(2));
  bar.setAttribute('stroke-dashoffset', c.toFixed(2));
  bar.setAttribute('transform', 'rotate(-90 60 60)');
  svg.append(track, bar);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    bar.style.strokeDashoffset = (c * (1 - pct / 100)).toFixed(2);
  }));
  return svg;
}

/* ---------- بطاقة المناسبة: تظهر في يومها بس ---------- */

const OCCASIONS = [
  { id: 'founding', name: 'يوم التأسيس', line: 'نعتز بجذور الوطن ومسيرته', dateLabel: '22 فبراير',
    match: g => g.month === 2 && g.day === 22 },
  { id: 'national', name: 'اليوم الوطني السعودي', line: 'نحتفل معًا بيوم الوطن', dateLabel: '23 سبتمبر',
    match: g => g.month === 9 && g.day === 23 },
  { id: 'fitr', name: 'عيد الفطر المبارك', line: 'كل عام وأنتم بخير', dateLabel: '١ شوال',
    match: (g, h) => h.month === 10 && h.day === 1 },
  { id: 'adha', name: 'عيد الأضحى المبارك', line: 'كل عام وأنتم بخير', dateLabel: '١٠ ذو الحجة',
    match: (g, h) => h.month === 12 && h.day === 10 }
];

function riyadhGregorianParts(now) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: WORK.timeZone, year: 'numeric', month: '2-digit', day: '2-digit'
  }).formatToParts(now || new Date());
  const out = {};
  parts.forEach(p => { out[p.type] = Number(p.value); });
  return { year: out.year, month: out.month, day: out.day };
}

function riyadhHijriParts(now) {
  try {
    const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
      timeZone: WORK.timeZone, day: 'numeric', month: 'numeric', year: 'numeric'
    }).formatToParts(now || new Date());
    const out = {};
    parts.forEach(p => { if (p.type !== 'literal') out[p.type] = Number(p.value); });
    return { year: out.year, month: out.month, day: out.day };
  } catch (err) { return { year: 0, month: 0, day: 0 }; }
}

/* المناسبة النهارده، أو null لو يوم عادي */
function occasionToday(slide) {
  const force = slide && slide.data && slide.data.force;
  if (force && force !== 'auto') {
    const picked = OCCASIONS.find(o => o.id === force);
    if (picked) return picked;
  }
  const now = new Date();
  const g = riyadhGregorianParts(now);
  const h = riyadhHijriParts(now);
  return OCCASIONS.find(o => o.match(g, h)) || null;
}

function occasionBody(slide) {
  const occ = occasionToday(slide);
  if (!occ) return el('div', { class: 's-body' }, el('div', { class: 'empty-line', text: 'لا توجد مناسبة اليوم' }));

  return el('div', { class: 's-body' },
    el('div', { class: 'occ-card' },
      el('div', { class: 'occ-mark' }, svgIcon('sparkle')),
      el('div', { class: 'occ-name', text: occ.name }),
      el('div', { class: 'occ-date', text: occ.dateLabel }),
      el('div', { class: 'occ-line', text: occ.line }),
      el('div', { class: 'occ-brand', text: 'منصات العقارية' })
    )
  );
}

function marketBody(slide) {
  const d = slide.data || {};
  const code = d.qr ? qrNode(d.qr, 'qr-code market-fallback-code', 'رمز QR يفتح البورصة العقارية') : null;
  return el('div', { class: 's-body' },
    el('div', { class: 'market-card' },
      el('div', { class: 'market-top' },
        el('span', { class: 'market-eyebrow', text: d.eyebrow || 'مؤشر السوق' })
      ),
      d.title ? el('div', { class: 'market-title', text: d.title }) : null,
      d.label ? el('div', { class: 'market-label', text: d.label }) : null,
      el('div', { class: 'market-qr' }, code, d.note ? el('span', { class: 'qr-note', text: d.note }) : null)
    )
  );
}

function slideBody(slide, index) {
  const img = imgOf(slide);
  switch (slide.kind) {
    case 'kpi': {
      const body = totalBody(slide);
      return img && !state.guest ? el('div', { class: 's-body with-side' }, sideImageBlock(img), body) : body;
    }
    case 'dept': return deptBody(slide);
    case 'news': return newsBody(slide, index);
    case 'projects': return projectsBody(slide, index);
    case 'employee': return employeeBody(slide);
    case 'auction': {
      const body = auctionBody(slide);
      return img ? el('div', { class: 's-body with-side' }, sideImageBlock(img), body) : body;
    }
    case 'ceo': return ceoBody(slide);
    case 'team': return splitBody(slide, 'users', null);
    case 'ai': return splitBody(slide, 'sparkle', 'اكتشف المزيد');
    case 'thanks': return splitBody(slide, 'heart', null);
    case 'welcome': return img ? imageOnlyBody(img) : splitBody(slide, 'heart', null);
    case 'records': {
      const body = recordsBody(slide);
      return img ? el('div', { class: 's-body with-side' }, sideImageBlock(img), body) : body;
    }
    case 'dashboard': return dashboardBody();
    case 'market': return marketBody(slide);
    case 'occasion': return occasionBody(slide);
    case 'numbers': return statsBody(slide);
    case 'branches': return branchesBody(slide);
    case 'services': return servicesBody(slide);
    case 'licenses': return licensesBody(slide);
    case 'profile': return profileBody(slide);
    case 'vision': return visionBody(slide);
    case 'fact': return factBody(slide, index);
    default: return el('div', { class: 's-body' }, el('div', { class: 'empty-line', text: 'بند بدون محتوى' }));
  }
}

function renderSlideInto(container, slide, animate, index) {
  container.replaceChildren();
  container.classList.remove('in');

  if (!slide) {
    container.append(el('div', { class: 's-body' }, el('div', { class: 'empty-line', text: 'لا توجد بنود معروضة الآن' })));
    return;
  }

  if (slide.kind !== 'kpi' && slide.kind !== 'dept') container.append(slideHead(slide));
  container.append(slideBody(slide, index));

  if (slide.kind === 'ceo') fitCeoQuote(container);
  if (slide.kind === 'kpi' || slide.kind === 'dept') fitHeroAmount(container);
  animateNumbers(container);

  if (animate) {
    void container.offsetWidth;
    container.classList.add('in');
  }
}

/* ---------- العدّاد ---------- */

function fillCountdown(box) {
  const slide = state.slides.find(s => s.id === 'auction');
  const target = slide ? riyadhDate(slide.data && slide.data.at) : null;

  if (!target) {
    box.replaceChildren(el('div', { class: 'cd-cell' },
      el('b', { text: '—' }), el('small', { text: 'لم يُحدَّد موعد المزاد' })));
    return;
  }

  const diff = Math.max(0, target.getTime() - Date.now());
  const totalMinutes = Math.floor(diff / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  const cells = [['أيام', days], ['ساعات', hours], ['دقائق', minutes]];
  box.replaceChildren.apply(box, cells.map(([label, value]) =>
    el('div', { class: 'cd-cell' }, el('b', { text: String(value) }), el('small', { text: label }))
  ));
}

/* ---------- قائمة العرض: بند واحد في كل شاشة ---------- */

/* كل بند يظهر وحده على الشاشة ويتبدّل بعد المدة المكتوبة في لوحة التحكم.
   البنود اللي فيها عناصر متعددة (أخبار/مشاريع) كل عنصر فيها شاشة مستقلة. */
function playlist() {
  const out = [];
  activeSlides().forEach(slide => {
    if (slide.kind === 'news' || slide.kind === 'projects' || slide.kind === 'fact') {
      const items = itemsOf(slide);
      if (items.length) items.forEach((_, i) => out.push({ slide: slide, item: i, key: slide.id + '#' + i }));
      else out.push({ slide: slide, item: 0, key: slide.id + '#0' });
      return;
    }
    out.push({ slide: slide, item: null, key: slide.id });
  });
  return out;
}

function entryDuration(slide, index) {
  const item = index == null ? null : itemsOf(slide)[index];
  return Math.min(3600, Math.max(5, Number(item?.duration) || Number(slide.duration) || 5));
}

function showEntry(entry) {
  view.currentKey = entry.key;
  view.currentId = entry.slide.id;
  view.currentItem = entry.item;
  view.slideStart = Date.now();
  view.slideDuration = entryDuration(entry.slide, entry.item);

  renderSlideInto($('#slide'), entry.slide, true, entry.item);
  updateProgress();
}

function renderEmpty() {
  view.currentKey = null;
  view.currentId = null;
  renderSlideInto($('#slide'), null, false);
  const bar = $('#progress');
  if (bar) bar.style.width = '0%';
  clearTimeout(view.emptyTimer);
  view.emptyTimer = setTimeout(() => syncDisplay(), 10000);
}

function nextSlide() {
  clearTimeout(view.rotateTimer);
  view.rotateTimer = null;

  const list = playlist();
  if (!list.length) { renderEmpty(); return; }

  if (state.pinned) {
    const pinned = list.find(e => e.slide.id === state.pinned);
    if (pinned) {
      if (view.currentKey !== pinned.key) showEntry(pinned);
      return;
    }
  }

  const index = list.findIndex(e => e.key === view.currentKey);
  const next = list[(index + 1) % list.length];
  showEntry(next);
  view.rotateTimer = setTimeout(nextSlide, view.slideDuration * 1000);
}

function ensureRotation() {
  const list = playlist();
  if (!list.length) return;
  if (state.pinned && list.some(e => e.slide.id === state.pinned)) return;
  if (view.rotateTimer) return;
  const remaining = Math.max(400, view.slideDuration * 1000 - (Date.now() - view.slideStart));
  view.rotateTimer = setTimeout(nextSlide, remaining);
}

function updateProgress() {
  const bar = $('#progress');
  if (!bar) return;
  bar.style.transition = 'width 0.9s linear';

  if (state.pinned && state.pinned === view.currentId) { bar.style.width = '100%'; return; }
  const elapsed = Date.now() - view.slideStart;
  const ratio = Math.max(0, Math.min(1, elapsed / (view.slideDuration * 1000)));
  bar.style.width = (ratio * 100).toFixed(2) + '%';
}

function applyWorkingHours() {
  const off = !state.demoOverride && !isWorkingHours();
  const box = $('#offHours');
  if (!box) return;
  box.hidden = !off;
  if (off) updateOffClock();
}

function updateOffClock() {
  const node = $('#offClock');
  if (!node) return;
  const time = new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn', {
    timeZone: WORK.timeZone, hour: '2-digit', minute: '2-digit'
  }).format(new Date());
  node.textContent = 'الوقت الآن ' + time + ' بتوقيت الرياض';
}

/* ---------- مواقيت الصلاة (حساب أم القرى داخل الصفحة، بلا أي API) ---------- */

const PRAYER_CITIES = [
  { id: 'riyadh', name: 'الرياض', lat: 24.7136, lng: 46.6753 },
  { id: 'dammam', name: 'الدمام', lat: 26.4207, lng: 50.0888 },
  { id: 'jeddah', name: 'جدة', lat: 21.4858, lng: 39.1925 }
];

/* ترتيب اليوم */
const PRAYER_ORDER = [
  ['fajr', 'الفجر'],
  ['sunrise', 'الشروق'],
  ['dhuhr', 'الظهر'],
  ['asr', 'العصر'],
  ['maghrib', 'المغرب'],
  ['isha', 'العشاء']
];

const DEG = Math.PI / 180;
const RAD = 180 / Math.PI;
const fixAngle = a => { a = a - 360 * Math.floor(a / 360); return a < 0 ? a + 360 : a; };
const fixHour = a => { a = a - 24 * Math.floor(a / 24); return a < 0 ? a + 24 : a; };

/* موضع الشمس: الميل ومعادلة الزمن */
function sunPosition(jd) {
  const D = jd - 2451545.0;
  const g = fixAngle(357.529 + 0.98560028 * D);
  const q = fixAngle(280.459 + 0.98564736 * D);
  const L = fixAngle(q + 1.915 * Math.sin(g * DEG) + 0.020 * Math.sin(2 * g * DEG));
  const e = 23.439 - 0.00000036 * D;
  const RA = fixHour(Math.atan2(Math.cos(e * DEG) * Math.sin(L * DEG), Math.cos(L * DEG)) * RAD / 15);
  const dec = Math.asin(Math.sin(e * DEG) * Math.sin(L * DEG)) * RAD;
  return { dec: dec, EqT: q / 15 - RA };
}

/* أم القرى: الفجر ١٨.٥°، العشاء بعد المغرب ٩٠ دقيقة، العصر (الشافعي) */
function prayerTimesFor(y, m, d, lat, lng, tz) {
  const jd = Date.UTC(y, m - 1, d) / 86400000 + 2440587.5;
  const sp = sunPosition(jd);
  const dec = sp.dec;
  const dhuhr = fixHour(12 + tz - lng / 15 - sp.EqT);

  const hourAngle = altitude => {
    const cosH = (Math.sin(altitude * DEG) - Math.sin(lat * DEG) * Math.sin(dec * DEG)) /
      (Math.cos(lat * DEG) * Math.cos(dec * DEG));
    if (cosH > 1 || cosH < -1) return null;
    return Math.acos(cosH) * RAD / 15;
  };

  const asrAltitude = Math.atan(1 / (1 + Math.tan(Math.abs(lat - dec) * DEG))) * RAD;
  const fajr = hourAngle(-18.5);
  const rise = hourAngle(-0.833);
  const asr = hourAngle(asrAltitude);
  if (fajr === null || rise === null || asr === null) return null;

  return {
    fajr: dhuhr - fajr,
    sunrise: dhuhr - rise,
    dhuhr: dhuhr,
    asr: dhuhr + asr,
    maghrib: dhuhr + rise,
    isha: dhuhr + rise + 1.5
  };
}

/* ساعة بصيغة ٤:٠٧ م */
function prayerClock(hours) {
  const total = Math.round(fixHour(hours) * 60);
  const h24 = Math.floor(total / 60) % 24;
  const mm = total % 60;
  const suffix = h24 < 12 ? 'ص' : 'م';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return h12 + ':' + String(mm).padStart(2, '0') + ' ' + suffix;
}

/* التاريخ الهجري (تقويم أم القرى) */
function hijriToday() {
  try {
    return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-latn', {
      timeZone: WORK.timeZone, day: 'numeric', month: 'long', year: 'numeric'
    }).format(new Date());
  } catch (err) { return ''; }
}

/* أقرب صلاة جاية لكل مدينة */
function nextPrayerFor(city, nowMinutes) {
  const p = riyadhParts();
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: WORK.timeZone }).format(new Date()).split('-');
  const t = prayerTimesFor(Number(parts[0]), Number(parts[1]), Number(parts[2]), city.lat, city.lng, 3);
  if (!t) return null;
  let chosen = null;
  PRAYER_ORDER.forEach(([key, label]) => {
    if (chosen) return;
    const minutes = Math.round(t[key] * 60);
    if (minutes >= nowMinutes) chosen = { key: key, label: label, minutes: minutes, hours: t[key] };
  });
  if (!chosen) chosen = { key: 'fajr', label: 'الفجر', minutes: Math.round(t.fajr * 60) + 1440, hours: t.fajr, tomorrow: true };
  return chosen;
}

let prayerStamp = '';

/* ---------- تنبيه الصلاة: كارت يطلع لحظة دخول الوقت، ثم يختفي ---------- */

/* مدة بقاء الكارت على الشاشة (ملي ثانية) */
const PRAYER_ALARM_MS = 90 * 1000;

const PRAYER_ALARM_NAMES = [
  ['fajr', 'الفجر'],
  ['dhuhr', 'الظهر'],
  ['asr', 'العصر'],
  ['maghrib', 'المغرب'],
  ['isha', 'العشاء']
];

let prayerAlarmShown = '';
let prayerAlarmTimer = null;

/* صوت الأذان: ملف من ويكيميديا بترخيص CC0 — File:Beautiful adhan.ogg */
const ADHAN_SRC = 'assets/1-adhan.ogg';
const ADHAN_KEY = 'manassat-adhan-unlocked';
let adhanAudio = null;

function adhanUnlocked() {
  try { return localStorage.getItem(ADHAN_KEY) === '1'; } catch (err) { return false; }
}

function adhanElement() {
  if (!adhanAudio) {
    adhanAudio = new Audio(ADHAN_SRC);
    adhanAudio.preload = 'auto';
  }
  return adhanAudio;
}

function showAdhanUnlock() {
  if (adhanUnlocked()) return;
  const host = document.querySelector('.when') || document.querySelector('.hd');
  if (!host || $('#adhanUnlock')) return;
  const btn = el('button', { class: 'chip adhan-unlock', id: 'adhanUnlock', type: 'button',
    title: 'اضغط مرة واحدة للسماح بصوت الأذان' },
    'تفعيل صوت الأذان'
  );
  btn.addEventListener('click', () => {
    const a = adhanElement();
    a.volume = 0;
    a.play().then(() => {
      a.pause();
      a.currentTime = 0;
      a.volume = 1;
      try { localStorage.setItem(ADHAN_KEY, '1'); } catch (err) {}
      btn.remove();
    }).catch(() => {
      a.volume = 1;
      btn.textContent = 'تعذر تفعيل الصوت';
    });
  });
  host.appendChild(btn);
}

function playAdhan() {
  if (!adhanUnlocked()) return;
  const a = adhanElement();
  try {
    a.currentTime = 0;
    const p = a.play();
    if (p && p.catch) p.catch(() => {});
  } catch (err) {}
}

/* أوقات الرياض النهاردة بالدقيقة */
function riyadhPrayerMinutes() {
  const rd = riyadhGregorianParts();
  const city = PRAYER_CITIES[0];
  const t = prayerTimesFor(rd.year, rd.month, rd.day, city.lat, city.lng, 3);
  if (!t) return [];
  return PRAYER_ALARM_NAMES.map(pair => ({
    key: pair[0],
    label: pair[1],
    minutes: Math.round(t[pair[0]] * 60),
    clock: prayerClock(t[pair[0]])
  }));
}

function showPrayerAlarm(prayer) {
  const box = $('#prayerAlarm');
  if (!box) return;
  box.replaceChildren(
    el('div', { class: 'pa-inner' },
      el('div', { class: 'pa-icon', html: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>' }),
      el('div', { class: 'pa-cap', text: 'حان الآن وقت صلاة' }),
      el('div', { class: 'pa-name', text: prayer.label }),
      el('div', { class: 'pa-meta', text: prayer.clock + ' · الرياض' })
    )
  );
  box.hidden = false;
  box.classList.add('on');
  playAdhan();
  clearTimeout(prayerAlarmTimer);
  prayerAlarmTimer = setTimeout(() => {
    box.classList.remove('on');
    setTimeout(() => { box.hidden = true; }, 500);
  }, PRAYER_ALARM_MS);
}

/* كل ثانية: لو دخل وقت صلاة الرياض الآن ولم يكن اتعرض النهاردة */
function checkPrayerAlarm() {
  if (!motionOn()) { /* التنبيه معلومة مهمة، يطلع حتى لو الحركة متوقفة */ }
  const now = riyadhParts();
  const list = riyadhPrayerMinutes();
  for (let i = 0; i < list.length; i++) {
    const p = list[i];
    const stamp = todayKey() + ':' + p.key;
    if (stamp === prayerAlarmShown) return;
    if (now.minutes >= p.minutes && now.minutes < p.minutes + 2) {
      prayerAlarmShown = stamp;
      try {
        if (localStorage.getItem('manassat-prayer-seen') === stamp) return;
        localStorage.setItem('manassat-prayer-seen', stamp);
      } catch (err) {}
      showPrayerAlarm(p);
      return;
    }
  }
}

function renderPrayers() {
  const box = $('#prayerRow');
  if (!box) return;
  const now = riyadhParts();
  const key = todayKey() + ':' + Math.floor(now.minutes / 5);
  if (key === prayerStamp) return;
  prayerStamp = key;

  box.replaceChildren();
  PRAYER_CITIES.forEach(city => {
    const next = nextPrayerFor(city, now.minutes);
    if (!next) return;
    box.append(el('span', { class: 'prayer-chip' },
      el('b', { text: city.name }),
      el('span', { text: next.label }),
      el('em', { text: prayerClock(next.hours) })
    ));
  });
}

function tickClock() {
  const now = new Date();
  const time = new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn', {
    timeZone: WORK.timeZone, hour: '2-digit', minute: '2-digit'
  }).format(now);
  const date = new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn', {
    timeZone: WORK.timeZone, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  }).format(now);

  const timeNode = $('#clockTime');
  if (timeNode) timeNode.textContent = time;
  const dateNode = $('#clockDate');
  if (dateNode) {
    const hijri = hijriToday();
    dateNode.textContent = hijri ? date + ' · ' + hijri : date;
  }
  renderPrayers();
  checkPrayerAlarm();
  showAdhanUnlock();

  document.querySelectorAll('[data-countdown]').forEach(fillCountdown);
  if (!$('#offHours').hidden) updateOffClock();
  if (!$('#display').hidden) updateProgress();
  applyWorkingHours();
}

/* ---------- مزامنة الشاشة بعد أي تغيير ---------- */

function applyMotion() {
  const on = state.motion !== false;
  document.documentElement.classList.toggle('no-motion', !on);
  const btn = $('#tMotion');
  if (btn) {
    btn.textContent = on ? 'الحركة: مفعّلة' : 'الحركة: متوقفة';
    btn.classList.toggle('on', on);
  }
}

function syncDisplay(opts) {
  const options = opts || {};
  applyMotion();
  applyWorkingHours();
  refreshAdmin();
  renderTicker();
  if ($('#display').hidden) return;

  const list = playlist();
  if (!list.length) {
    clearTimeout(view.rotateTimer);
    view.rotateTimer = null;
    renderEmpty();
    return;
  }

  const pinned = state.pinned ? list.find(e => e.slide.id === state.pinned) : null;

  if (pinned) {
    clearTimeout(view.rotateTimer);
    view.rotateTimer = null;
    if (view.currentKey !== pinned.key) showEntry(pinned);
    else renderSlideInto($('#slide'), pinned.slide, false, pinned.item);
    updateProgress();
    return;
  }

  if (!list.some(e => e.key === view.currentKey)) { nextSlide(); return; }

  if (options.refresh) {
    const cur = list.find(e => e.key === view.currentKey);
    if (cur) {
      const duration = entryDuration(cur.slide, cur.item);
      if (duration !== view.slideDuration) {
        view.slideDuration = duration;
        clearTimeout(view.rotateTimer);
        view.rotateTimer = null;
      }
      renderSlideInto($('#slide'), cur.slide, false, cur.item);
    }
  }
  ensureRotation();
}

/* ------------------------------ الحفظ ------------------------------ */

let saveTimer = null;

function setStatus(text) {
  const node = $('#saveStatus');
  if (node) node.textContent = 'الحفظ: ' + text;
}

function commit() {
  state.updatedAt = new Date().toISOString();
  setStatus('جارٍ الحفظ…');
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    Storage.save(state)
      .then(() => setStatus(Storage.label + ' · آخر حفظ ' + new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
        timeZone: WORK.timeZone, hour: '2-digit', minute: '2-digit'
      }).format(new Date())))
      .catch(err => setStatus('تعذّر الحفظ — ' + err.message));
  }, 350);

  syncDisplay({ refresh: true });
}

function applyRemote(raw) {
  state = normalize(raw);
  if (!$('#admin').hidden && view.adminBuilt) buildAdmin();
  syncDisplay({ refresh: true });
}

/* ------------------------ لوحة التحكم (View 2) ------------------------ */

function field(label, value, oninput, opts) {
  const options = opts || {};
  return el('label', { class: 'f' + (options.wide ? ' wide' : '') },
    document.createTextNode(label),
    el('input', {
      type: options.type || 'text',
      value: value === undefined || value === null ? '' : String(value),
      oninput: e => oninput(e.target.value)
    })
  );
}

function numberField(label, value, oninput) {
  return el('label', { class: 'f' },
    document.createTextNode(label),
    el('input', {
      type: 'number', min: '0', step: '1', inputmode: 'numeric', value: String(value),
      oninput: e => oninput(Math.max(0, Number(e.target.value) || 0))
    })
  );
}

function areaField(label, value, oninput, opts) {
  const options = opts || {};
  return el('label', { class: 'f' + (options.wide ? ' wide' : '') },
    document.createTextNode(label),
    el('textarea', { rows: options.rows || 2, value: value || '', oninput: e => oninput(e.target.value) })
  );
}

/* ---------- صورة البند: رفع / معاينة / إزالة ---------- */

const IMG_MAX_EDGE = 1200;

function readImageFile(file, done) {
  if (!file) return;
  if (!/^image\//.test(file.type || '')) { window.alert('اختاري ملف صورة (JPG أو PNG).'); return; }
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, IMG_MAX_EDGE / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));
      const cv = document.createElement('canvas');
      cv.width = w; cv.height = h;
      cv.getContext('2d').drawImage(img, 0, 0, w, h);
      try { done(cv.toDataURL('image/jpeg', 0.82)); }
      catch (err) { window.alert('تعذّر تجهيز الصورة: ' + err.message); }
    };
    img.onerror = () => window.alert('تعذّر قراءة الصورة.');
    img.src = String(reader.result);
  };
  reader.onerror = () => window.alert('تعذّر قراءة الملف.');
  reader.readAsDataURL(file);
}

function imageField(label, getSrc, setSrc) {
  const src = getSrc() || '';
  const box = el('div', { class: 'img-box' });

  if (src) box.append(el('img', { class: 'img-prev', src: src, alt: '' }));
  else box.append(el('span', { class: 'img-empty', text: 'بدون صورة' }));

  box.append(el('input', {
    type: 'file', accept: 'image/*', 'aria-label': label,
    onchange: e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      readImageFile(file, dataUrl => { setSrc(dataUrl); commit(); buildAdmin(); });
    }
  }));

  if (src) {
    box.append(el('button', {
      class: 'btn ghost', type: 'button', text: 'إزالة الصورة',
      onclick: () => { setSrc(''); commit(); buildAdmin(); }
    }));
  }

  return el('label', { class: 'f wide img-field' }, document.createTextNode(label), box);
}

function slideFields(slide) {
  const d = slide.data || (slide.data = {});
  const parts = [];
  const ownImage = () => imageField('صورة البند', () => d.image, v => { d.image = v; commit(); });

  if (slide.kind === 'kpi') {
    parts.push(el('p', { class: 'hint', style: 'margin:0', text: 'بند الرقم الكبير: الأرقام تُعدَّل من قسم «مبيعات اليوم» بالأعلى.' }));
    parts.push(ownImage());
    return parts;
  }

  if (slide.kind === 'dept') {
    const i = Number(d.index) || 0;
    const dept = state.sales.departments[i] || {};
    parts.push(el('p', { class: 'hint', style: 'margin:0', text: 'بند القسم «' + (dept.name || '') + '»: الاسم والرقم والوحدة تُعدَّل من قسم «مبيعات اليوم» بالأعلى.' }));
    return parts;
  }

  if (slide.kind === 'occasion') {
    const current = (d.force && d.force !== 'auto') ? d.force : 'auto';
    const select = el('select', {
      onchange: e => { d.force = e.target.value; commit(); }
    });
    [['auto', 'تلقائي — تظهر في يوم المناسبة بس'],
     ['founding', 'معاينة: يوم التأسيس'],
     ['national', 'معاينة: اليوم الوطني'],
     ['fitr', 'معاينة: عيد الفطر'],
     ['adha', 'معاينة: عيد الأضحى']].forEach(([value, label]) => {
      select.append(el('option', { value: value, text: label, selected: value === current }));
    });
    parts.push(el('label', { class: 'f wide' }, document.createTextNode('حالة البطاقة'), select));
    parts.push(el('p', { class: 'hint', style: 'margin:0', text: 'على «تلقائي» البطاقة تظهر في يومها فقط: 22 فبراير (يوم التأسيس)، 23 سبتمبر (اليوم الوطني)، 1 شوال (الفطر)، 10 ذو الحجة (الأضحى). باقي الأيام ما تدخلش الدوران خالص. وضع المعاينة يخليها تظهر النهارده للتجربة.' }));
    return parts;
  }

  if (slide.kind === 'news' || slide.kind === 'projects') {
    const isNews = slide.kind === 'news';
    const items = Array.isArray(d.items) ? d.items : (d.items = []);
    const block = el('div', { class: 'sub-block' },
      el('div', { class: 'sub-title', text: isNews ? 'الأخبار — كل خبر يظهر في شاشة مستقلة، ويمكن تغيير مدته' : 'المشاريع — كل مشروع يظهر في شاشة مستقلة، ويمكن تغيير مدته' })
    );

    items.forEach((item, i) => {
      const card = el('div', { class: 'sub-item' });
      card.append(el('div', { class: 'sub-head' },
        el('span', { class: 'sub-num', text: '#' + (i + 1) }),
        el('span', { class: 'sp' }),
        el('button', { class: 'btn ghost', type: 'button', text: 'حذف العنصر',
          onclick: () => { items.splice(i, 1); commit(); buildAdmin(); } })
      ));
      if (isNews) {
        card.append(field('عنوان الخبر ' + (i + 1), item.title, v => { item.title = v; commit(); }));
        card.append(areaField('ملخص الخبر ' + (i + 1), item.summary, v => { item.summary = v; commit(); }, { wide: true }));
      } else {
        card.append(field('اسم المشروع ' + (i + 1), item.name, v => { item.name = v; commit(); }));
        card.append(areaField('سطر المشروع ' + (i + 1), item.note, v => { item.note = v; commit(); }, { wide: true }));
        card.append(field('رابط المشروع ' + (i + 1), item.link, v => { item.link = v; commit(); }, { wide: true }));
        card.append(field('نص زر المشروع ' + (i + 1), item.cta, v => { item.cta = v; commit(); }));
      }
      card.append(el('label', { class: 'f' }, document.createTextNode('مدة العنصر (ثانية)'), el('input', {
        type: 'number', min: '5', max: '3600', step: '1', placeholder: String(slide.duration), value: item.duration || '',
        onchange: e => {
          if (!e.target.value) delete item.duration;
          else e.target.value = item.duration = Math.min(3600, Math.max(5, Number(e.target.value) || 5));
          commit();
        }
      })));
      card.append(imageField('صورة العنصر ' + (i + 1), () => item.image, v => { item.image = v; commit(); }));
      block.append(card);
    });

    block.append(el('button', { class: 'btn ghost', type: 'button', text: '+ إضافة عنصر',
      onclick: () => { items.push(isNews ? { title: '', summary: '' } : { name: '', note: '' }); commit(); buildAdmin(); } }));

    parts.push(block);
    return parts;
  }

  if (slide.kind === 'employee') {
    parts.push(field('اسم الموظف', d.name, v => { d.name = v; commit(); }));
    parts.push(field('القسم', d.dept, v => { d.dept = v; commit(); }));
    parts.push(field('سطر الشكر', d.note, v => { d.note = v; commit(); }, { wide: true }));
    parts.push(ownImage());
    return parts;
  }

  if (slide.kind === 'auction') {
    parts.push(field('اسم المزاد', d.name, v => { d.name = v; commit(); }, { wide: true }));
    parts.push(field('موعد المزاد', d.at, v => { if (v) { d.at = v; commit(); } }, { type: 'datetime-local' }));
    parts.push(ownImage());
    return parts;
  }

  if (slide.kind === 'ceo') {
    parts.push(areaField('النص', d.quote, v => { d.quote = v; commit(); }, { wide: true, rows: 3 }));
    parts.push(field('التوقيع', d.by, v => { d.by = v; commit(); }));
    parts.push(imageField('صورة الرئيس', () => d.image || d.photo, v => { d.image = v; commit(); }));
    return parts;
  }

  if (slide.kind === 'records') {
    parts.push(field('الرقم', d.value, v => { d.value = v; commit(); }));
    parts.push(field('الوحدة', d.unit, v => { d.unit = v; commit(); }));
    parts.push(areaField('السطر التوضيحي', d.text, v => { d.text = v; commit(); }, { wide: true }));
    parts.push(ownImage());
    return parts;
  }

  if (ITEM_FIELDS[slide.kind]) {
    const items = Array.isArray(d.items) ? d.items : (d.items = []);
    const block = el('div', { class: 'sub-block' },
      el('div', { class: 'sub-title', text: 'عناصر البطاقة' })
    );
    items.forEach((item, i) => {
      const card = el('div', { class: 'sub-item' });
      card.append(el('div', { class: 'sub-head' },
        el('span', { class: 'sub-num', text: '#' + (i + 1) }),
        el('span', { class: 'sp' }),
        el('button', { class: 'btn ghost', type: 'button', text: 'حذف العنصر',
          onclick: () => { items.splice(i, 1); commit(); buildAdmin(); } })
      ));
      ITEM_FIELDS[slide.kind].forEach(pair => {
        const key = pair[0], label = pair[1];
        card.append(field(label + ' ' + (i + 1), item[key], v => { item[key] = v; commit(); }, { wide: key === 'text' || key === 'note' }));
      });
      if (slide.kind === 'services') {
        card.append(imageField('صورة العنصر ' + (i + 1), () => item.image, v => { item.image = v; commit(); }));
      }
      block.append(card);
    });
    block.append(el('button', { class: 'btn ghost', type: 'button', text: '+ إضافة عنصر',
      onclick: () => { items.push({}); commit(); buildAdmin(); } }));
    if (slide.kind === 'branches') {
      block.append(field('مسار صورة الخريطة', d.map, v => { d.map = v; commit(); }, { wide: true }));
    }
    if (slide.kind === 'licenses') {
      block.append(areaField('ملاحظة أسفل البطاقة', d.note, v => { d.note = v; commit(); }, { wide: true }));
    }
    parts.push(block);
    return parts;
  }

  if (slide.kind === 'vision') {
    parts.push(areaField('نص الرؤية', d.text, v => { d.text = v; commit(); }, { wide: true, rows: 4 }));
    parts.push(field('الشعار', d.slogan, v => { d.slogan = v; commit(); }, { wide: true }));
    return parts;
  }

  if (slide.kind === 'profile') {
    parts.push(field('العنوان', d.head, v => { d.head = v; commit(); }, { wide: true }));
    parts.push(areaField('السطر', d.text, v => { d.text = v; commit(); }, { wide: true }));
    parts.push(field('الرابط أسفل الرمز', d.url, v => { d.url = v; commit(); }));
    parts.push(imageField('غلاف الملف', () => d.image, v => { d.image = v; commit(); }));
    parts.push(field('مسار صورة رمز QR', d.qr, v => { d.qr = v; commit(); }, { wide: true }));
    return parts;
  }

  if (slide.kind === 'welcome') {
    parts.push(areaField('النص', d.text, v => { d.text = v; commit(); }, { wide: true, rows: 3 }));
    parts.push(ownImage());
    parts.push(el('p', { class: 'hint', style: 'margin:0', text: 'لو في صورة، الشاشة تعرض الصورة وحدها بدل النص.' }));
    return parts;
  }

  parts.push(areaField('النص', d.text, v => { d.text = v; commit(); }, { wide: true, rows: 3 }));
  parts.push(ownImage());
  return parts;
}

function buildAdmin() {
  const root = $('#admin');
  root.replaceChildren();

  root.append(el('div', { class: 'top' },
    el('h1', { text: 'لوحة التحكم' }),
    el('a', { class: 'btn primary', href: '#display', text: 'فتح الشاشة' })
  ));
  root.append(el('p', { class: 'status', id: 'saveStatus', text: 'الحفظ: ' + Storage.label }));

  /* التحكم السريع */
  const quick = el('section', { class: 'card' }, el('h2', { text: 'التحكم السريع' }));
  quick.append(el('div', { class: 'chips' },
    el('button', { class: 'chip', id: 'tGuest', type: 'button', onclick: () => { state.guest = !state.guest; commit(); } }),
    el('button', { class: 'chip', id: 'tDemo', type: 'button', onclick: () => { state.demoOverride = !state.demoOverride; commit(); } }),
    el('button', { class: 'chip', id: 'tMotion', type: 'button', onclick: () => { state.motion = state.motion === false; commit(); } }),
    el('button', { class: 'chip', id: 'tUnpin', type: 'button', onclick: () => { state.pinned = null; commit(); } }),
    el('button', { class: 'chip', id: 'btnPreview', type: 'button', text: 'معاينة', onclick: openPreview })
  ));
  quick.append(el('p', { class: 'hint', text: 'وضع الضيوف يخفي الأرقام والبنود الحساسة. «عرض تجريبي» يتجاهل ساعات العمل (الأحد–الخميس، ٨:٣٠ ص – ٤:٣٠ م). «الحركة» توقف خلفية الشاشة المتحركة واللمعة على الأجهزة الضعيفة.' }));
  root.append(quick);

  /* الأرقام */
  const numbers = el('section', { class: 'card' },
    el('h2', {}, document.createTextNode('مبيعات اليوم'), el('span', { text: 'تجريبي' }))
  );
  const grid = el('div', { class: 'grid' });

  grid.append(numberField('إجمالي مبيعات اليوم', state.sales.total.value, v => { state.sales.total.value = v; commit(); }));
  grid.append(field('وحدة الإجمالي', state.sales.total.unit, v => { state.sales.total.unit = v; commit(); }));
  grid.append(field('نسبة التغيّر', state.sales.total.change, v => { state.sales.total.change = v; commit(); }));
  grid.append(numberField('الإجمالي الشهري', state.sales.month, v => { state.sales.month = v; commit(); }));
  grid.append(numberField('الإجمالي التراكمي', state.sales.cumulative, v => { state.sales.cumulative = v; commit(); }));

  state.sales.departments.forEach(dept => {
    grid.append(numberField(dept.name, dept.value, v => { dept.value = v; commit(); }));
    grid.append(field('وحدة: ' + dept.name, dept.unit, v => { dept.unit = v; commit(); }));
  });
  numbers.append(grid);
  numbers.append(el('p', { class: 'hint', text: 'وحدة كل بطاقة قابلة للتعديل: اكتب «ريال» لعرض مبلغ، أو «عملية اليوم» لعرض عدد عمليات.' }));
  root.append(numbers);

  /* لوحة الأرقام: أرقام المبيعات (أمثلة قابلة للتعديل) */
  const dashCard = el('section', { class: 'card' },
    el('h2', {}, document.createTextNode('لوحة الأرقام'), el('span', { text: 'أرقام المبيعات' }))
  );
  const dashGrid = el('div', { class: 'grid' });
  const dashField = (label, get, set) => el('label', { class: 'f' },
    document.createTextNode(label),
    el('input', {
      type: 'number', min: '0', step: '1', inputmode: 'numeric', placeholder: '—',
      value: String(get()),
      oninput: e => { const v = e.target.value; set(v === '' ? 0 : Math.max(0, Number(v) || 0)); commit(); }
    })
  );
  dashGrid.append(dashField('مبيعات اليوم', () => state.dash.today, v => { state.dash.today = v; }));
  dashGrid.append(dashField('مبيعات أمس', () => state.dash.yesterday, v => { state.dash.yesterday = v; }));
  dashGrid.append(dashField('إجمالي الشهر', () => state.dash.month, v => { state.dash.month = v; }));
  dashGrid.append(dashField('المستهدف الشهري', () => state.dash.target, v => { state.dash.target = v; }));
  DEPARTMENTS.forEach((dept, i) => {
    dashGrid.append(dashField('قسم: ' + dept.name, () => state.dash.depts[i], v => { state.dash.depts[i] = v; }));
  });
  dashCard.append(dashGrid);
  dashCard.append(el('p', { class: 'hint', id: 'dashHint', text: '' }));
  dashCard.append(el('div', { class: 'chips' },
    el('button', { class: 'chip', id: 'dashReal', type: 'button', text: 'تأكيد إن الأرقام حقيقية',
      onclick: () => { state.dash.real = true; commit(); refreshAdmin(); } })
  ));
  root.append(dashCard);

  /* البنود */
  const slidesCard = el('section', { class: 'card' },
    el('h2', {}, document.createTextNode('بنود الشاشة'), el('span', { text: 'الترتيب من أعلى إلى أسفل' }))
  );

  state.slides.forEach((slide, i) => {
    const row = el('div', { class: 'row', 'data-id': slide.id });
    row.append(el('div', { class: 'row-head' },
      el('span', { class: 'idx', text: String(i + 1) }),
      el('span', { class: 'badge-today', text: 'مخفي اليوم', hidden: true }),
      el('span', { class: 'sp' }),
      slide.sensitive ? el('span', { class: 'badge-today', text: 'حساس' }) : null
    ));

    if (slide.kind === 'dept') {
      const i = Number(slide.data && slide.data.index) || 0;
      const dept = state.sales.departments[i] || {};
      row.append(el('span', { class: 'row-title', text: dept.name || slide.title }));
    } else {
      row.append(el('input', {
        type: 'text', value: slide.title, 'aria-label': 'عنوان البند',
        oninput: e => { slide.title = e.target.value; commit(); }
      }));
    }

    slideFields(slide).forEach(node => row.append(node));

    const tools = el('div', { class: 'row-tools' },
      el('button', { class: 'btn', type: 'button', 'data-act': 'show', onclick: () => { slide.visible = !slide.visible; commit(); } }),
      el('button', { class: 'btn', type: 'button', 'data-act': 'today', onclick: () => {
        const t = todayKey();
        slide.hideForDate = slide.hideForDate === t ? null : t;
        commit();
      } }),
      el('button', { class: 'btn', type: 'button', 'data-act': 'pin', onclick: () => {
        state.pinned = state.pinned === slide.id ? null : slide.id;
        commit();
      } }),
      el('button', { class: 'btn', type: 'button', 'aria-label': 'تحريك لأعلى', text: '▲', onclick: () => moveSlide(i, -1) }),
      el('button', { class: 'btn', type: 'button', 'aria-label': 'تحريك لأسفل', text: '▼', onclick: () => moveSlide(i, 1) })
    );
    row.append(tools);

    row.append(el('div', { class: 'dur-wrap' },
      el('span', { text: 'المدة (ثانية)' }),
      el('input', {
        type: 'number', min: '5', max: '3600', step: '1', inputmode: 'numeric',
        value: String(slide.duration),
        oninput: e => {
          slide.duration = Math.min(3600, Math.max(5, Number(e.target.value) || 5));
          commit();
        }
      }),
      el('span', { class: 'dur-label', text: formatDuration(slide.duration) + ' د' })
    ));

    slidesCard.append(row);
  });

  slidesCard.append(el('p', { class: 'hint', id: 'cycleNote', text: cycleText() }));
  root.append(slidesCard);

  /* التخزين */
  root.append(el('section', { class: 'card' },
    el('h2', { text: 'البيانات والتخزين' }),
    el('p', { class: 'hint', text: 'الحالة كلها مستند JSON واحد محفوظ على هذا المتصفح (localStorage)، وأي تغيير هنا يظهر على الشاشة في نفس المتصفح فورًا. لتشغيل شاشة واحدة على أكثر من جهاز بنفس البيانات، اربط Firebase Realtime Database — المكان المحدد في assets/app.js داخل Storage.' }),
    el('button', { class: 'btn ghost', type: 'button', text: 'إعادة تعيين البيانات التجريبية', onclick: resetData })
  ));

  root.append(el('p', { class: 'footer-note', text: 'شاشة منصات الحيّة · بيانات تجريبية · منصات العقارية' }));

  view.adminBuilt = true;
  refreshAdmin();
}

function cycleText() {
  const total = playlist().reduce((sum, e) => sum + entryDuration(e.slide, e.item), 0);
  return 'كل بند يظهر وحده على الشاشة ويتبدّل بعد المدة المكتوبة له (٥ ثوانٍ افتراضيًا). الدورة الكاملة على كل البنود الظاهرة: ' + formatDuration(total) + ' دقيقة.';
}

function moveSlide(index, delta) {
  const target = index + delta;
  if (target < 0 || target >= state.slides.length) return;
  const list = state.slides;
  const tmp = list[index];
  list[index] = list[target];
  list[target] = tmp;
  commit();
  buildAdmin();
}

function resetData() {
  if (!window.confirm('إعادة تعيين كل الأرقام والبنود إلى البيانات التجريبية؟')) return;
  state = clone(DEFAULTS);
  commit();
  buildAdmin();
}

function refreshAdmin() {
  if (!view.adminBuilt) return;

  const guest = $('#tGuest');
  if (guest) {
    guest.textContent = state.guest ? 'وضع الضيوف: مفعّل' : 'وضع الضيوف: متوقف';
    guest.classList.toggle('on', state.guest);
  }
  const demo = $('#tDemo');
  if (demo) {
    demo.textContent = state.demoOverride ? 'عرض تجريبي: مفعّل' : 'عرض تجريبي: متوقف';
    demo.classList.toggle('on', state.demoOverride);
  }
  applyMotion();
  const unpin = $('#tUnpin');
  if (unpin) {
    const pinnedSlide = state.pinned ? state.slides.find(s => s.id === state.pinned) : null;
    unpin.disabled = !pinnedSlide;
    unpin.textContent = pinnedSlide ? 'إلغاء تثبيت: ' + pinnedSlide.title : 'لا يوجد تثبيت';
    unpin.classList.toggle('on', !!pinnedSlide);
  }

  const dashHint = $('#dashHint');
  if (dashHint) {
    dashHint.textContent = 'أرقام لوحة المبيعات: عدّليها من هنا وبتظهر على الشاشة فورًا. القيم الحالية أمثلة لحد ما تكتبي أرقامك.';
  }
  const dashRealBtn = $('#dashReal');
  if (dashRealBtn) {
    dashRealBtn.textContent = state.dash.real ? 'الأرقام مؤكدة كحقيقية' : 'تأكيد إن الأرقام حقيقية';
    dashRealBtn.classList.toggle('on', !!state.dash.real);
  }

  const cycle = $('#cycleNote');
  if (cycle) cycle.textContent = cycleText();

  const today = todayKey();
  document.querySelectorAll('#admin .row').forEach(row => {
    const slide = state.slides.find(s => s.id === row.dataset.id);
    if (!slide) return;
    const hiddenToday = slide.hideForDate === today;

    row.classList.toggle('pinned', state.pinned === slide.id);
    row.classList.toggle('hidden-row', !slide.visible);

    const showBtn = row.querySelector('[data-act="show"]');
    if (showBtn) {
      showBtn.textContent = slide.visible ? 'ظاهر' : 'مخفي';
      showBtn.classList.toggle('tog-on', slide.visible);
    }
    const todayBtn = row.querySelector('[data-act="today"]');
    if (todayBtn) {
      todayBtn.textContent = hiddenToday ? 'إظهار اليوم' : 'إخفاء اليوم';
      todayBtn.classList.toggle('tog-on', hiddenToday);
    }
    const pinBtn = row.querySelector('[data-act="pin"]');
    if (pinBtn) {
      pinBtn.textContent = state.pinned === slide.id ? 'مثبّت' : 'تثبيت';
      pinBtn.classList.toggle('tog-on', state.pinned === slide.id);
    }
    const badge = row.querySelector('.badge-today');
    if (badge && badge.textContent === 'مخفي اليوم') badge.hidden = !hiddenToday;

    const durLabel = row.querySelector('.dur-label');
    if (durLabel) durLabel.textContent = formatDuration(slide.duration) + ' د';
  });
}

/* ------------------------------ المعاينة ------------------------------ */

function ensurePreview() {
  if ($('#preview')) return;

  const overlay = el('div', { class: 'preview', id: 'preview', hidden: true });
  const box = el('div', { class: 'preview-box' });

  box.append(el('header', {},
    el('div', {},
      el('b', { text: 'معاينة الشاشة' }),
      el('div', { style: 'font-size:11px;color:#8FB3B6;margin-top:2px', text: 'تعرض البند الحالي وتتبدّل مع الشاشة' })
    ),
    el('button', { class: 'btn', type: 'button', text: 'إغلاق', onclick: closePreview })
  ));

  const frame = el('div', { class: 'preview-frame' });
  frame.append(el('iframe', { src: './?preview=1#display', title: 'معاينة الشاشة' }));
  box.append(frame);

  overlay.append(box);
  document.body.append(overlay);
}

function openPreview() {
  view.previewOpen = true;
  const overlay = $('#preview');
  if (overlay) overlay.hidden = false;
}

function closePreview() {
  view.previewOpen = false;
  const overlay = $('#preview');
  if (overlay) overlay.hidden = true;
}

/* ------------------------------ التوجيه ------------------------------ */

function route() {
  const isAdmin = location.hash === '#admin';
  const display = $('#display');
  const admin = $('#admin');

  display.hidden = isAdmin;
  admin.hidden = !isAdmin;

  if (isAdmin) {
    clearTimeout(view.rotateTimer);
    view.rotateTimer = null;
    ensurePreview();
    if (!view.adminBuilt) buildAdmin();
    refreshAdmin();
  } else {
    closePreview();
    syncDisplay({ refresh: true });
  }
  document.body.style.background = isAdmin ? '#F3F6FD' : '#D9E3FD';
  window.scrollTo(0, 0);
}

/* ------------------------------ التشغيل ------------------------------ */

async function boot() {
  ensurePreview();

  const saved = await Storage.load();
  state = normalize(saved || DEFAULTS);
  /* إذا كانت النسخة المحفوظة قديمة، تُحفظ النتيجة المرقّاة مرة واحدة.
     لا تصفير ولا حذف: نفس البنود والإعدادات، مع البطاقتين المعتمدتين. */
  if (saved && Number(saved.version || 0) !== state.version) {
    try { await Storage.save(state); } catch (err) { /* التخزين لا يمنع تشغيل الشاشة */ }
  }

  window.addEventListener('hashchange', route);
  Storage.watch(raw => applyRemote(raw));

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const cur = currentSlide();
      if (cur && (cur.kind === 'ceo' || cur.kind === 'kpi' || cur.kind === 'dept')) {
        const entry = playlist().find(e => e.key === view.currentKey);
        renderSlideInto($('#slide'), cur, false, entry ? entry.item : null);
      }
    }, 200);
  });

  const fsBtn = $('#fsBtn');
  if (fsBtn) {
    fsBtn.addEventListener('click', () => {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
    });
  }

  document.addEventListener('keydown', ev => {
    if (ev.key === 'Escape' && view.previewOpen) closePreview();
  });

  tickClock();
  applyMotion();
  setInterval(tickClock, 1000);
  route();
}

boot();
