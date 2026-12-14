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

/* الدوران داخل البند الواحد (الأخبار والمشاريع) كل ٨ ثوانٍ */
const INNER_ROTATE_MS = 8000;

/* صور جاهزة داخل المشروع: كارت الترحيب ومنشور منصات على X.
   تُعرض كصور بنود، ونصوصها لا تُعاد كتابتها. */
const WELCOME_IMAGE = 'assets/img/welcome-card.jpg';
const XP_KEY = 'x-post-2130651015883976934';
const X_POST_ITEM = {
  key: XP_KEY,
  title: 'منشور منصات عن تل الربوة',
  summary: 'تل الربوة.. قيمة تسكنها، ومستقبل تستثمر فيه.',
  image: 'assets/img/x-post.jpg'
};

/* كل الأرقام والنصوص تجريبية */
const DEFAULTS = {
  version: 3,
  updatedAt: null,
  guest: false,
  demoOverride: true,
  pinned: null,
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
    { id: 'kpi', kind: 'kpi', title: 'مبيعات اليوم', visible: true, hideForDate: null, duration: 25, sensitive: false, data: {} },
    {
      id: 'news', kind: 'news', title: 'أخبار اليوم', visible: true, hideForDate: null, duration: 22, sensitive: false,
      data: {
        items: [
          {
            key: XP_KEY,
            title: 'منشور منصات عن تل الربوة',
            summary: 'تل الربوة.. قيمة تسكنها، ومستقبل تستثمر فيه.',
            image: 'assets/img/x-post.jpg'
          },
          { title: 'عنوان خبر عقاري (تجريبي)', summary: 'ملخص قصير من سطرين يشرح الفكرة الأساسية للخبر، ويُكتب من لوحة التحكم.' },
          { title: 'عنوان خبر ثانٍ (تجريبي)', summary: 'ملخص قصير للخبر الثاني، ويُكتب من لوحة التحكم.' },
          { title: 'عنوان خبر ثالث (تجريبي)', summary: 'ملخص قصير للخبر الثالث، ويُكتب من لوحة التحكم.' }
        ]
      }
    },
    {
      id: 'projects', kind: 'projects', title: 'مشاريعنا الجديدة', visible: true, hideForDate: null, duration: 22, sensitive: false,
      data: {
        items: [
          { name: 'اسم المشروع (تجريبي)', note: 'وحدات متنوعة في موقع مميز، والتفاصيل تُكتب من لوحة التحكم.' },
          { name: 'مشروع تجريبي ثانٍ', note: 'سطر قصير يشرح المشروع.' },
          { name: 'مشروع تجريبي ثالث', note: 'سطر قصير يشرح المشروع.' }
        ]
      }
    },
    { id: 'employee', kind: 'employee', title: 'موظف الأسبوع', visible: true, hideForDate: null, duration: 20, sensitive: false, data: { name: 'اسم الموظف (تجريبي)', dept: 'القسم (تجريبي)', note: 'شكرًا لجهودك وتميّزك الدائم' } },
    { id: 'auction', kind: 'auction', title: 'المزاد القادم', visible: true, hideForDate: null, duration: 22, sensitive: false, data: { name: 'مزاد تجريبي', at: '2026-12-17T18:00' } },
    {
      id: 'ceo', kind: 'ceo', title: 'كلمة الرئيس التنفيذي', visible: true, hideForDate: null, duration: 25, sensitive: false,
      data: { quote: CEO.quote, by: CEO.name, byEn: CEO.nameEn, eyebrow: CEO.eyebrow, photo: CEO.photo }
    },
    { id: 'team', kind: 'team', title: 'الفريق', visible: true, hideForDate: null, duration: 20, sensitive: false, data: { text: 'مبارك لفريق المبيعات تحقيقه أهداف الشهر، وكل الشكر لكل من ساهم في هذا الإنجاز.' } },
    { id: 'ai', kind: 'ai', title: 'Menssat AI', visible: true, hideForDate: null, duration: 20, sensitive: false, data: { text: 'شريكك الذكي في العمل: تقارير أسرع وقرارات أدق.' } },
    { id: 'thanks', kind: 'thanks', title: 'شكرًا لعملائنا', visible: true, hideForDate: null, duration: 15, sensitive: false, data: { text: 'معكم.. نحقق المزيد.' } },
    { id: 'welcome', kind: 'welcome', title: 'تهنئة وترحيب', visible: true, hideForDate: null, duration: 20, sensitive: false, data: { text: 'نرحّب بالزملاء الجدد في فريق منصات.\nكل عام وزميلتنا بخير بمناسبة عيد ميلادها.', image: WELCOME_IMAGE } },
    { id: 'records', kind: 'records', title: 'إنجازات وأرقام قياسية', visible: true, hideForDate: null, duration: 20, sensitive: true, data: { value: '12', unit: 'صفقة', text: 'أعلى مبيعات يومية هذا الشهر (رقم تجريبي).' } }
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
  thanks: 'heart', welcome: 'heart', records: 'trophy'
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
    if ('BroadcastChannel' in window) {
      const ch = new BroadcastChannel(STORAGE_KEY);
      ch.onmessage = ev => { if (ev.data) callback(ev.data); };
    } else {
      window.addEventListener('storage', ev => {
        if (ev.key !== STORAGE_KEY || !ev.newValue) return;
        try { callback(JSON.parse(ev.newValue)); } catch (err) { /* تجاهل */ }
      });
    }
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
  s.version = 3;
  return s;
}

/* ------------------------------ العرض ------------------------------ */

const view = {
  currentId: null,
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
  return state.slides.filter(s => s.visible && s.hideForDate !== today && !(state.guest && s.sensitive));
}

function currentSlide() {
  return state.slides.find(s => s.id === view.currentId) || null;
}

/* ---------- بناء البند ---------- */

function slideHead(slide) {
  return el('div', { class: 's-head k-' + slide.kind },
    svgIcon(SLIDE_ICON[slide.kind] || 'star'),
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
  team: 'assets/img/interior.jpg',
  ai: 'assets/img/offices.jpg',
  thanks: 'assets/img/showroom.jpg'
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

function kpiBody() {
  if (state.guest) {
    return el('div', { class: 's-body' },
      el('div', { class: 'guest-card' },
        el('div', {}, el('b', { text: 'أهلًا بضيوفنا الكرام' }), el('span', { text: 'نسعد بزيارتكم في منصات العقارية' }))
      )
    );
  }

  const dataOf = kind => ((state.slides.find(s => s.kind === kind) || {}).data) || {};
  const total = state.sales.total;
  const newsItem = (dataOf('news').items || [])[0] || {};
  const projItem = (dataOf('projects').items || [])[0] || {};
  const emp = dataOf('employee');
  const auc = dataOf('auction');
  const ceo = dataOf('ceo');
  const team = dataOf('team');
  const ai = dataOf('ai');
  const thx = dataOf('thanks');

  /* ---------- الشريط العلوي: بطاقة الإجمالي + ستة أقسام ---------- */
  const chartIco = svgIcon('chart');
  chartIco.classList.add('chart-ico');

  const big = el('div', { class: 'kpi-big' },
    el('div', { class: 'top' },
      el('span', { class: 'name', text: 'إجمالي مبيعات اليوم' }),
      total.change ? el('span', { class: 'delta', text: '▲ ' + total.change }) : null
    ),
    el('div', { class: 'amount' },
      el('b', { text: formatNumber(total.value) }),
      el('span', { text: total.unit || 'ريال' })
    ),
    chartIco
  );

  const grid = el('div', { class: 'kpi-grid' });
  state.sales.departments.forEach((dept, i) => {
    const card = el('div', { class: 'kpi-card' },
      el('div', { class: 'name' }, svgIcon(DEPT_ICONS[i % DEPT_ICONS.length]), document.createTextNode(dept.name)),
      el('div', { class: 'val', text: formatNumber(dept.value) }),
      el('div', { class: 'unit', text: dept.unit || '' })
    );
    card.setAttribute('style', '--accent:' + DEPT_ACCENTS[i % DEPT_ACCENTS.length]);
    grid.append(card);
  });

  /* ---------- الشريط الأوسط ---------- */
  const cd = el('div', { class: 'countdown', 'data-countdown': '1' });
  fillCountdown(cd);

  const auctionCard = el('div', { class: 'm-card auc-card' },
    el('div', { class: 'mc-head' }, svgIcon('calendar'), el('span', { text: 'المزاد القادم' })),
    el('div', { class: 'auc-body' }, cd, photoBlock('gavel-ph', PHOTOS.auction))
  );

  const projCard = el('div', { class: 'm-card proj-card' },
    el('div', { class: 'mc-head' }, svgIcon('building'), el('span', { text: 'مشاريعنا الجديدة' })),
    el('div', { class: 'proj-body' },
      photoBlock('proj-ph', PHOTOS.projects),
      el('div', { class: 'proj-txt' },
        el('b', { text: projItem.name || '' }),
        el('span', { class: 'link', text: 'اكتشف المشروع ←' })
      )
    )
  );

  const hero = el('div', { class: 'news-hero' },
    photoBlock('hero-ph', PHOTOS.hero),
    el('div', { class: 'hero-body' },
      el('div', { class: 'hero-head' }, svgIcon('news'), el('span', { text: 'أخبار اليوم' })),
      el('h3', { class: 'hero-title', text: newsItem.title || '' }),
      el('p', { class: 'hero-sum', text: newsItem.summary || '' }),
      el('span', { class: 'more', text: 'المزيد ←' })
    ),
    el('div', { class: 'dots' }, el('i', { class: 'on' }), el('i', {}), el('i', {}), el('i', {}), el('i', {}))
  );

  const empCard = el('div', { class: 'm-card emp-card' },
    el('div', { class: 'mc-head' }, el('span', { text: 'موظف الأسبوع' }), svgIcon('star')),
    el('div', { class: 'emp-photo' }, svgIcon('person'), el('span', { class: 'ph', text: 'صورة تجريبية' })),
    el('div', { class: 'emp-name', text: emp.name || '' }),
    el('div', { class: 'emp-dept', text: emp.dept || '' }),
    emp.note ? el('span', { class: 'emp-note' }, svgIcon('heart'), document.createTextNode(emp.note)) : null
  );

  /* ---------- الشريط السفلي ---------- */
  const ceoCard = el('div', { class: 'bot-card' },
    el('div', { class: 'bc-col' },
      el('div', { class: 'bc-head' }, svgIcon('bulb'), el('span', { text: 'نصيحة الرئيس التنفيذي' })),
      el('p', { class: 'bc-text', text: ceo.quote || '' }),
      ceo.by ? el('span', { class: 'bc-by', text: '— ' + ceo.by }) : null
    ),
    photoBlock('ceo-ph', PHOTOS.ceo)
  );

  const teamCard = el('div', { class: 'bot-card' },
    el('div', { class: 'bc-col' },
      el('div', { class: 'bc-head' }, svgIcon('users'), el('span', { text: 'الفريق' })),
      el('p', { class: 'bc-text', text: team.text || '' }),
      el('span', { class: 'bc-badge' }, svgIcon('trophy'))
    ),
    photoBlock('team-ph', PHOTOS.team)
  );

  const aiCard = el('div', { class: 'bot-card' },
    el('div', { class: 'bc-col' },
      el('div', { class: 'bc-head' }, svgIcon('sparkle'), el('span', { text: 'Menssat AI' })),
      el('p', { class: 'bc-text', text: ai.text || '' }),
      el('span', { class: 'bc-btn', text: 'اكتشف المزيد +' })
    ),
    photoBlock('ai-ph', PHOTOS.ai)
  );

  const thxCard = el('div', { class: 'bot-card' },
    el('div', { class: 'bc-col' },
      el('div', { class: 'bc-head' }, svgIcon('heart'), el('span', { text: 'شكرًا لعملائنا' })),
      el('p', { class: 'bc-text', text: thx.text || '' })
    ),
    photoBlock('thx-ph', PHOTOS.thanks)
  );

  return el('div', { class: 's-body dash' },
    el('div', { class: 'band b-top' }, big, grid),
    el('div', { class: 'band b-mid' }, el('div', { class: 'mcol' }, auctionCard, projCard), hero, empCard),
    el('div', { class: 'band b-bot' }, ceoCard, teamCard, aiCard, thxCard)
  );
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

function newsBody(slide) {
  const items = itemsOf(slide);
  const item = items[rotIndex(slide)] || { title: '', summary: '' };
  const dots = el('div', { class: 'dots' });
  items.forEach((_, i) => dots.append(el('i', { class: i === rotIndex(slide) ? 'on' : '' })));

  return el('div', { class: 's-body' },
    el('div', { class: 'news-layout' + (item.summary ? '' : ' solo') },
      el('div', { class: 'news-text' },
        el('h3', { text: item.title || '' }),
        item.summary ? el('p', { text: item.summary }) : null,
        el('div', { class: 'news-foot' },
          dots,
          el('span', { class: 'more' }, document.createTextNode('المزيد'), svgIcon('arrow'))
        )
      ),
      photoBlock('news', item.image)
    )
  );
}

function projectsBody(slide) {
  const items = itemsOf(slide);
  const item = items[rotIndex(slide)] || { name: '', note: '' };
  const dots = el('div', { class: 'dots' });
  items.forEach((_, i) => dots.append(el('i', { class: i === rotIndex(slide) ? 'on' : '' })));

  return el('div', { class: 's-body' },
    el('div', { class: 'proj-layout' },
      el('div', { class: 'proj-text' },
        el('h3', { text: item.name || '' }),
        el('p', { text: item.note || '' }),
        el('span', { class: 'chip-link' }, document.createTextNode('اكتشف المشروع'), svgIcon('arrow')),
        dots
      ),
      photoBlock('building', item.image)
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
    el('div', { class: 'split-layout' }, textCol, photoBlock(iconName, d.image))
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

function slideBody(slide) {
  const img = imgOf(slide);
  switch (slide.kind) {
    case 'kpi': {
      const body = kpiBody();
      return img ? el('div', { class: 's-body with-side' }, sideImageBlock(img), body) : body;
    }
    case 'news': return newsBody(slide);
    case 'projects': return projectsBody(slide);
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
    default: return el('div', { class: 's-body' }, el('div', { class: 'empty-line', text: 'بند بدون محتوى' }));
  }
}

function renderSlideInto(container, slide, animate) {
  container.replaceChildren();
  container.classList.remove('in');

  if (!slide) {
    container.append(el('div', { class: 's-body' }, el('div', { class: 'empty-line', text: 'لا توجد بنود معروضة الآن' })));
    return;
  }

  if (slide.kind !== 'kpi') container.append(slideHead(slide));
  container.append(slideBody(slide));

  if (slide.kind === 'ceo') fitCeoQuote(container);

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

/* ---------- دوران البنود ---------- */

function stopInner() {
  clearInterval(view.innerTimer);
  view.innerTimer = null;
}

function startInner(slide) {
  stopInner();
  if (!slide || !itemsOf(slide).length || itemsOf(slide).length < 2) return;
  if (state.pinned === slide.id) return;
  view.innerTimer = setInterval(() => {
    const cur = currentSlide();
    if (!cur || cur.id !== slide.id) { stopInner(); return; }
    view.rot[slide.id] = (Number(view.rot[slide.id]) || 0) + 1;
    renderSlideInto($('#slide'), cur, false);
  }, INNER_ROTATE_MS);
}

/* ---------- التبديل بين البنود ---------- */

function showSlide(slide) {
  view.currentId = slide.id;
  view.slideStart = Date.now();
  view.slideDuration = Math.min(3600, Math.max(5, Number(slide.duration) || 20));

  renderSlideInto($('#slide'), slide, true);
  startInner(slide);
  updateProgress();
}

function renderEmpty() {
  view.currentId = null;
  stopInner();
  renderSlideInto($('#slide'), null, false);
  const bar = $('#progress');
  if (bar) bar.style.width = '0%';
  clearTimeout(view.emptyTimer);
  view.emptyTimer = setTimeout(() => syncDisplay(), 10000);
}

function nextSlide() {
  clearTimeout(view.rotateTimer);
  view.rotateTimer = null;

  const list = activeSlides();
  if (!list.length) { renderEmpty(); return; }

  if (state.pinned) {
    const pinned = list.find(s => s.id === state.pinned);
    if (pinned) {
      if (view.currentId !== pinned.id) showSlide(pinned);
      return;
    }
  }

  const index = list.findIndex(s => s.id === view.currentId);
  const next = list[(index + 1) % list.length];
  showSlide(next);
  view.rotateTimer = setTimeout(nextSlide, view.slideDuration * 1000);
}

function ensureRotation() {
  const list = activeSlides();
  if (!list.length) return;
  if (state.pinned && list.some(s => s.id === state.pinned)) return;
  if (view.rotateTimer) return;
  const remaining = Math.max(800, view.slideDuration * 1000 - (Date.now() - view.slideStart));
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
  if (dateNode) dateNode.textContent = date;

  document.querySelectorAll('[data-countdown]').forEach(fillCountdown);
  if (!$('#offHours').hidden) updateOffClock();
  if (!$('#display').hidden) updateProgress();
  applyWorkingHours();
}

/* ---------- مزامنة الشاشة بعد أي تغيير ---------- */

function syncDisplay(opts) {
  const options = opts || {};
  applyWorkingHours();
  refreshAdmin();

  const list = activeSlides();
  if (!list.length) {
    clearTimeout(view.rotateTimer);
    view.rotateTimer = null;
    renderEmpty();
    return;
  }

  const pinned = state.pinned ? list.find(s => s.id === state.pinned) : null;

  if (pinned) {
    clearTimeout(view.rotateTimer);
    view.rotateTimer = null;
    if (view.currentId !== pinned.id) showSlide(pinned);
    else {
      renderSlideInto($('#slide'), pinned, false);
      if (options.refresh) startInner(pinned);
    }
    updateProgress();
    return;
  }

  if (!list.some(s => s.id === view.currentId)) { nextSlide(); return; }

  if (options.refresh) {
    const cur = currentSlide();
    if (cur) { renderSlideInto($('#slide'), cur, false); startInner(cur); }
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
    parts.push(el('p', { class: 'hint', style: 'margin:0', text: 'أرقام هذا البند تُعدَّل من قسم «مبيعات اليوم» بالأعلى.' }));
    parts.push(ownImage());
    return parts;
  }

  if (slide.kind === 'news' || slide.kind === 'projects') {
    const isNews = slide.kind === 'news';
    const items = Array.isArray(d.items) ? d.items : (d.items = []);
    const block = el('div', { class: 'sub-block' },
      el('div', { class: 'sub-title', text: isNews ? 'عناصر الخبر — تتبدّل داخل البند' : 'المشاريع — تتبدّل داخل البند' })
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
      }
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
    el('button', { class: 'chip', id: 'tUnpin', type: 'button', onclick: () => { state.pinned = null; commit(); } }),
    el('button', { class: 'chip', id: 'btnPreview', type: 'button', text: 'معاينة', onclick: openPreview })
  ));
  quick.append(el('p', { class: 'hint', text: 'وضع الضيوف يخفي الأرقام والبنود الحساسة. «عرض تجريبي» يتجاهل ساعات العمل (الأحد–الخميس، ٨:٣٠ ص – ٤:٣٠ م).' }));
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

  /* البنود */
  const slidesCard = el('section', { class: 'card' },
    el('h2', {}, document.createTextNode('بنود الشاشة'), el('span', { text: 'الترتيب من أعلى إلى أسفل' }))
  );

  state.slides.forEach((slide, i) => {
    const row = el('div', { class: 'row', 'data-id': slide.id });
    const rotating = slide.kind === 'news' || slide.kind === 'projects';

    row.append(el('div', { class: 'row-head' },
      el('span', { class: 'idx', text: String(i + 1) }),
      el('span', { class: 'badge-today', text: 'مخفي اليوم', hidden: true }),
      el('span', { class: 'sp' }),
      slide.sensitive ? el('span', { class: 'badge-today', text: 'حساس' }) : null
    ));

    row.append(el('input', {
      type: 'text', value: slide.title, 'aria-label': 'عنوان البند',
      oninput: e => { slide.title = e.target.value; commit(); }
    }));

    slideFields(slide).forEach(node => row.append(node));

    const tools = el('div', { class: 'row-tools' },
      el('button', { class: 'btn', type: 'button', 'data-act': 'show', onclick: () => { slide.visible = !slide.visible; commit(); } }),
      el('button', { class: 'btn', type: 'button', 'data-act': 'today', onclick: () => {
        const t = todayKey();
        slide.hideForDate = slide.hideForDate === t ? null : t;
        commit();
      } }),
      rotating ? el('button', { class: 'btn', type: 'button', 'data-act': 'pin', onclick: () => {
        state.pinned = state.pinned === slide.id ? null : slide.id;
        commit();
      } }) : null,
      el('button', { class: 'btn', type: 'button', 'aria-label': 'تحريك لأعلى', text: '▲', onclick: () => moveSlide(i, -1) }),
      el('button', { class: 'btn', type: 'button', 'aria-label': 'تحريك لأسفل', text: '▼', onclick: () => moveSlide(i, 1) })
    );
    row.append(tools);

    row.append(el('div', { class: 'dur-wrap' },
      el('span', { text: 'المدة (ثانية)' }),
      el('input', {
        type: 'number', min: '5', max: '3600', step: '5', inputmode: 'numeric',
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
  const unpin = $('#tUnpin');
  if (unpin) {
    const pinnedSlide = state.pinned ? state.slides.find(s => s.id === state.pinned) : null;
    unpin.disabled = !pinnedSlide;
    unpin.textContent = pinnedSlide ? 'إلغاء تثبيت: ' + pinnedSlide.title : 'لا يوجد تثبيت';
    unpin.classList.toggle('on', !!pinnedSlide);
  }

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
    stopInner();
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

  window.addEventListener('hashchange', route);
  Storage.watch(raw => applyRemote(raw));

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const cur = currentSlide();
      if (cur && cur.kind === 'ceo') renderSlideInto($('#slide'), cur, false);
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
  setInterval(tickClock, 1000);
  route();
}

boot();
