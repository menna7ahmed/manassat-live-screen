/* ============================================================
   شاشة منصات الحيّة
   ملف واحد: الحالة + طبقة التخزين + عرض الشاشة + لوحة التحكم
   لا يحتاج أي بناء (build) — يعمل من GitHub Pages مباشرة.
   ============================================================ */
'use strict';

/* ---------------------------- ثوابت ---------------------------- */

const DEPARTMENTS = [
  'البيع المباشر',
  'التمويل',
  'البيع على الخارطة',
  'التأجير السكني',
  'التأجير التجاري',
  'المزادات'
];

const WORK = {
  timeZone: 'Asia/Riyadh',
  days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu'],
  startMinutes: 8 * 60,        // 08:00
  endMinutes: 16 * 60 + 30     // 16:30
};

const STORAGE_KEY = 'manassat-live-screen:v1';

/* الحالة الافتراضية: كل الأرقام والنصوص تجريبية */
const DEFAULTS = {
  version: 1,
  updatedAt: null,
  guest: false,
  demoOverride: true,
  pinned: null,
  auctionAt: '2026-12-17T18:00',
  ticker: 'نبارك للفريق تحقيق هدف الشهر  •  أهلًا بالزملاء الجدد  •  المزاد القادم يقترب  •  شكرًا لعملائنا على ثقتهم',
  sales: {
    departments: [420000, 180000, 650000, 95000, 130000, 310000],
    month: 7850000,
    cumulative: 61400000
  },
  slides: [
    { id: 'employee', title: 'الموظف المثالي', body: 'اسم الموظف (تجريبي)\nلتحقيقه أعلى نسبة إنجاز هذا الشهر', visible: true, hideForDate: null, duration: 20, sensitive: false },
    { id: 'welcome', title: 'تهنئة وترحيب', body: 'نرحّب بالزملاء الجدد في فريق منصات\nكل عام وزميلتنا بخير بمناسبة عيد ميلادها', visible: true, hideForDate: null, duration: 20, sensitive: false },
    { id: 'project', title: 'مشروع جديد', body: 'اسم المشروع (تجريبي)\nوحدات متنوعة في موقع مميز', visible: true, hideForDate: null, duration: 25, sensitive: false },
    { id: 'auction', title: 'المزاد القادم', body: '', visible: true, hideForDate: null, duration: 25, sensitive: false },
    { id: 'ceo', title: 'نصيحة الرئيس التنفيذي', body: '«الثقة تُبنى بالالتزام بالمواعيد قبل الوعود.»', visible: true, hideForDate: null, duration: 25, sensitive: false },
    { id: 'news', title: 'أخبار العقار', body: 'عنوان خبر عقاري (تجريبي)\nملخص قصير من سطرين للخبر', visible: true, hideForDate: null, duration: 20, sensitive: false },
    { id: 'thanks', title: 'شكر العملاء', body: 'نشكر عملاءنا الكرام على ثقتهم\nرضاكم هو هدفنا', visible: true, hideForDate: null, duration: 15, sensitive: false },
    { id: 'records', title: 'إنجازات وأرقام قياسية', body: 'أعلى مبيعات يومية هذا الشهر (رقم تجريبي)', visible: true, hideForDate: null, duration: 20, sensitive: true }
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

/* أرقام بفواصل الآلاف، بدون عملة — العملة تُضاف كعنصر منفصل */
function formatNumber(value) {
  const n = Number(value) || 0;
  return n.toLocaleString('en-US', { maximumFractionDigits: 0 });
}

function formatDuration(seconds) {
  const s = Math.max(0, Math.round(Number(seconds) || 0));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}

/* تاريخ اليوم في الرياض بصيغة YYYY-MM-DD */
function todayKey() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: WORK.timeZone }).format(new Date());
}

function riyadhParts(date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: WORK.timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).formatToParts(date || new Date());
  const out = {};
  parts.forEach(p => { out[p.type] = p.value; });
  return {
    weekday: out.weekday,
    minutes: (Number(out.hour) % 24) * 60 + Number(out.minute)
  };
}

/* ساعات العمل: الأحد إلى الخميس، 8:00 ص – 4:30 م بتوقيت الرياض */
function isWorkingHours(now) {
  const p = riyadhParts(now);
  return WORK.days.indexOf(p.weekday) !== -1 &&
    p.minutes >= WORK.startMinutes &&
    p.minutes < WORK.endMinutes;
}

/* موعد المزاد يُدخل كوقت الرياض (UTC+3 بدون توقيت صيفي) */
function riyadhDate(value) {
  if (!value) return null;
  let s = String(value).trim();
  if (!s) return null;
  if (s.length === 16) s += ':00';
  const d = new Date(s + '+03:00');
  return isNaN(d.getTime()) ? null : d;
}

/* --------------------------- طبقة التخزين ---------------------------
   كل الحالة مستند JSON واحد. هذا الكائن هو المكان الوحيد الذي
   يتعامل مع التخزين، وفيه مكان محدد لربط Firebase Realtime Database.

   للربط بـ Firebase لاحقًا (شاشة واحدة على أكثر من جهاز):
   1) أضف سكربت Firebase في index.html قبل assets/app.js.
   2) استبدل هذا الكائن بـ FirebaseAdapter بالأسفل (الشيفرة الجاهزة
      موجودة كتعليق). لا يحتاج أي جزء آخر من الملف إلى تعديل.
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
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  },

  /* watch: يستدعى عند تغيير البيانات من تبويب آخر على نفس المتصفح */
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
     watch(callback) {
       onValue(docRef, snap => { if (snap.exists()) callback(snap.val()); });
     }
   };
   // ثم: استبدل Storage أعلاه بـ FirebaseAdapter (أو أضف
   //     const ActiveStorage = window.FIREBASE_CONFIG ? FirebaseAdapter : Storage)
   ---------------------------------------------------------- */

/* ----------------------------- الحالة ----------------------------- */

let state = clone(DEFAULTS);

function normalize(raw) {
  const s = clone(DEFAULTS);
  if (!raw || typeof raw !== 'object') return s;

  s.guest = !!raw.guest;
  s.demoOverride = raw.demoOverride !== false;
  s.pinned = raw.pinned ? String(raw.pinned) : null;
  s.auctionAt = typeof raw.auctionAt === 'string' && raw.auctionAt ? raw.auctionAt : DEFAULTS.auctionAt;
  s.ticker = typeof raw.ticker === 'string' ? raw.ticker : DEFAULTS.ticker;
  s.updatedAt = raw.updatedAt || null;

  const sales = raw.sales || {};
  const depts = Array.isArray(sales.departments) ? sales.departments : [];
  s.sales.departments = DEPARTMENTS.map((_, i) => Math.max(0, Number(depts[i]) || 0));
  s.sales.month = Math.max(0, Number(sales.month) || 0);
  s.sales.cumulative = Math.max(0, Number(sales.cumulative) || 0);

  if (Array.isArray(raw.slides) && raw.slides.length) {
    s.slides = raw.slides.map((item, i) => ({
      id: String(item.id || 'slide-' + i),
      title: String(item.title || ''),
      body: String(item.body || ''),
      visible: item.visible !== false,
      hideForDate: item.hideForDate ? String(item.hideForDate) : null,
      duration: Math.min(3600, Math.max(5, Number(item.duration) || 20)),
      sensitive: !!item.sensitive
    }));
  }
  return s;
}

/* ------------------------- عرض الشاشة (View 1) ------------------------- */

const view = {
  currentId: null,
  slideStart: 0,
  slideDuration: 20,
  rotateTimer: null,
  emptyTimer: null,
  adminBuilt: false,
  previewIndex: 0
};

function activeSlides() {
  const today = todayKey();
  return state.slides.filter(s =>
    s.visible &&
    s.hideForDate !== today &&
    !(state.guest && s.sensitive)
  );
}

function renderPanel() {
  const panel = $('#panel');
  panel.replaceChildren();

  if (state.guest) {
    panel.append(el('div', { class: 'guest' },
      el('b', { text: 'أهلًا بضيوفنا الكرام' }),
      el('span', { text: 'نسعد بزيارتكم في منصات العقارية' })
    ));
    return;
  }

  panel.append(el('h2', { text: 'مبيعات اليوم' }));

  const list = el('div', { class: 'depts' });
  DEPARTMENTS.forEach((name, i) => {
    list.append(el('div', { class: 'dept' },
      el('span', { class: 'name', text: name }),
      el('span', { class: 'val' },
        document.createTextNode(formatNumber(state.sales.departments[i])),
        el('i', { text: 'ر.س' })
      )
    ));
  });
  panel.append(list);

  panel.append(el('div', { class: 'totals' },
    el('div', { class: 'tot' },
      el('small', { text: 'الإجمالي الشهري' }),
      el('b', {},
        document.createTextNode(formatNumber(state.sales.month)),
        el('i', { text: 'ر.س' })
      )
    ),
    el('div', { class: 'tot cumulative' },
      el('small', { text: 'الإجمالي التراكمي' }),
      el('b', {},
        document.createTextNode(formatNumber(state.sales.cumulative)),
        el('i', { text: 'ر.س' })
      )
    )
  ));
}

function renderTicker() {
  const node = $('#tickerText');
  const text = (state.ticker || '').trim();
  node.textContent = text || 'منصات العقارية';
  node.classList.toggle('still', !text);
}

/* يرسم بندًا داخل أي حاوية (الشاشة أو المعاينة) */
function renderSlideInto(container, slide) {
  container.replaceChildren();

  if (!slide) {
    container.classList.add('empty');
    container.append(el('h2', { text: 'لا توجد بنود معروضة الآن' }));
    return;
  }
  container.classList.remove('empty');
  container.append(el('h2', { text: slide.title || ' ' }));

  if (slide.id === 'auction') {
    if (slide.body) {
      String(slide.body).split('\n').filter(Boolean).forEach(line => {
        container.append(el('p', { class: 'cd-note', text: line }));
      });
    }
    container.append(el('p', { class: 'cd-note', text: 'ينطلق المزاد القادم بعد' }));
    const box = el('div', { class: 'countdown', 'data-countdown': '1' });
    container.append(box);
    fillCountdown(box);
  } else {
    String(slide.body || '').split('\n').filter(Boolean).forEach(line => {
      container.append(el('p', { text: line }));
    });
  }
}

function fillCountdown(box) {
  const target = riyadhDate(state.auctionAt);
  const diff = target ? Math.max(0, target.getTime() - Date.now()) : 0;

  if (!target) {
    box.replaceChildren(el('span', { class: 'cd-note', text: 'لم يُحدَّد موعد المزاد بعد' }));
    return;
  }
  if (diff <= 0) {
    box.replaceChildren(el('span', { class: 'cd-note', text: 'موعد المزاد حان' }));
    return;
  }

  let rest = Math.floor(diff / 1000);
  const cells = [['يوم', 86400], ['ساعة', 3600], ['دقيقة', 60], ['ثانية', 1]];
  const nodes = cells.map(([label, unit]) => {
    const value = Math.floor(rest / unit);
    rest -= value * unit;
    return el('div', { class: 'cd-cell' },
      el('b', { text: String(value) }),
      el('small', { text: label })
    );
  });
  box.replaceChildren.apply(box, nodes);
}

function showSlide(slide) {
  view.currentId = slide.id;
  view.slideStart = Date.now();
  view.slideDuration = Math.min(3600, Math.max(5, Number(slide.duration) || 20));

  const node = $('#slide');
  renderSlideInto(node, slide);
  node.classList.remove('in');
  void node.offsetWidth;
  node.classList.add('in');
  updateProgress();
}

function renderEmpty() {
  view.currentId = null;
  renderSlideInto($('#slide'), null);
  const bar = $('#progress');
  bar.style.width = '0%';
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

/* إعادة بناء الشاشة بعد أي تغيير في الحالة.
   refresh=true يعني تحديث المحتوى دون إعادة ضبط مؤقّت البند. */
function syncDisplay(opts) {
  const options = opts || {};
  renderPanel();
  renderTicker();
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
    else if (options.refresh) renderSlideInto($('#slide'), pinned);
    updateProgress();
    return;
  }

  if (!list.some(s => s.id === view.currentId)) {
    nextSlide();
    return;
  }

  if (options.refresh) {
    const current = list.find(s => s.id === view.currentId);
    if (current) renderSlideInto($('#slide'), current);
  }
  ensureRotation();
}

/* يضمن استمرار التدوير بعد إلغاء التثبيت أو تغيير الحالة */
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

  if (state.pinned && state.pinned === view.currentId) {
    bar.style.width = '100%';
    return;
  }
  const elapsed = Date.now() - view.slideStart;
  const ratio = Math.max(0, Math.min(1, elapsed / (view.slideDuration * 1000)));
  bar.style.width = (ratio * 100).toFixed(2) + '%';
}

function applyWorkingHours() {
  const off = !state.demoOverride && !isWorkingHours();
  const box = $('#offHours');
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

  /* تغيّر ساعات العمل أثناء اليوم */
  applyWorkingHours();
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
  if (!view.adminBuilt) return;
  if (view.previewOpen) renderPreview();
}

function applyRemote(raw) {
  state = normalize(raw);
  if (!$('#admin').hidden && view.adminBuilt) buildAdmin();
  syncDisplay({ refresh: true });
  if (view.previewOpen) renderPreview();
}

/* ------------------------ لوحة التحكم (View 2) ------------------------ */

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
  quick.append(el('p', { class: 'hint', text: 'وضع الضيوف يستبدل الأرقام برسالة ترحيب ويخفي البنود الحساسة. «عرض تجريبي» يتجاهل ساعات العمل (الأحد–الخميس، ٨:٠٠ ص – ٤:٣٠ م).' }));
  root.append(quick);

  /* الأرقام */
  const numbers = el('section', { class: 'card' },
    el('h2', {}, document.createTextNode('مبيعات اليوم'), el('span', { text: 'تجريبي' }))
  );
  const grid = el('div', { class: 'grid' });
  const numInput = (value, handler) => el('input', {
    type: 'number', min: '0', step: '1000', inputmode: 'numeric',
    value: String(value),
    oninput: e => handler(Math.max(0, Number(e.target.value) || 0))
  });

  DEPARTMENTS.forEach((name, i) => {
    grid.append(el('label', { class: 'f' }, document.createTextNode(name),
      numInput(state.sales.departments[i], v => { state.sales.departments[i] = v; commit(); })));
  });
  grid.append(el('label', { class: 'f' }, document.createTextNode('الإجمالي الشهري'),
    numInput(state.sales.month, v => { state.sales.month = v; commit(); })));
  grid.append(el('label', { class: 'f' }, document.createTextNode('الإجمالي التراكمي'),
    numInput(state.sales.cumulative, v => { state.sales.cumulative = v; commit(); })));
  grid.append(el('label', { class: 'f' }, document.createTextNode('موعد المزاد القادم'),
    el('input', {
      type: 'datetime-local', value: state.auctionAt,
      oninput: e => { if (e.target.value) { state.auctionAt = e.target.value; commit(); } }
    })));
  grid.append(el('label', { class: 'f wide' }, document.createTextNode('الشريط السفلي'),
    el('input', {
      type: 'text', value: state.ticker,
      oninput: e => { state.ticker = e.target.value; commit(); }
    })));
  numbers.append(grid);
  root.append(numbers);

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
      el('span', { class: 'hint', style: 'margin:0', text: slide.id === 'auction' ? 'بند المزاد' : '' })
    ));

    row.append(el('input', {
      type: 'text', value: slide.title, 'aria-label': 'عنوان البند',
      oninput: e => { slide.title = e.target.value; commit(); }
    }));

    row.append(el('textarea', {
      'aria-label': 'نص البند', rows: 2, value: slide.body,
      oninput: e => { slide.body = e.target.value; commit(); }
    }));

    if (slide.id === 'auction') {
      row.append(el('p', { class: 'hint', text: 'العدّاد يُحسب من موعد المزاد في الأعلى، والنص أعلاه يظهر فوقه.' }));
    }

    row.append(el('div', { class: 'row-tools' },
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
    ));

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

/* تحديث نصوص الأزرار وحالة الصفوف دون إعادة بناء الحقول */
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
    if (badge) badge.hidden = !hiddenToday;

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
      el('div', { id: 'previewNote', style: 'font-size:11px;color:#8FB3B6;margin-top:2px' })
    ),
    el('button', { class: 'btn', type: 'button', text: 'إغلاق', onclick: closePreview })
  ));
  box.append(el('div', { class: 'preview-stage', id: 'previewStage' }));
  box.append(el('div', { class: 'preview-nav' },
    el('button', { class: 'btn', type: 'button', text: 'السابق', onclick: () => stepPreview(-1) }),
    el('button', { class: 'btn', type: 'button', text: 'التالي', onclick: () => stepPreview(1) })
  ));

  overlay.append(box);
  document.body.append(overlay);
}

function openPreview() {
  view.previewOpen = true;
  const list = activeSlides();
  const found = list.findIndex(s => s.id === view.currentId);
  view.previewIndex = found >= 0 ? found : 0;
  const overlay = $('#preview');
  if (overlay) overlay.hidden = false;
  renderPreview();
}

function closePreview() {
  view.previewOpen = false;
  const overlay = $('#preview');
  if (overlay) overlay.hidden = true;
}

function stepPreview(delta) {
  const list = activeSlides();
  if (!list.length) return;
  view.previewIndex = (view.previewIndex + delta + list.length) % list.length;
  renderPreview();
}

function renderPreview() {
  const stage = $('#previewStage');
  if (!stage) return;
  const note = $('#previewNote');
  const list = activeSlides();

  if (!list.length) {
    renderSlideInto(stage, null);
    if (note) note.textContent = 'لا توجد بنود معروضة';
    return;
  }
  if (view.previewIndex >= list.length) view.previewIndex = 0;
  const slide = list[view.previewIndex];
  renderSlideInto(stage, slide);
  if (note) {
    note.textContent = 'البند ' + (view.previewIndex + 1) + ' من ' + list.length +
      (state.pinned === slide.id ? ' · مثبّت على الشاشة' : '') +
      (state.guest && slide.sensitive ? ' · حساس (يُخفى في وضع الضيوف)' : '');
  }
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
  document.body.style.background = isAdmin ? '#F1EEE7' : '#0D1B25';
  window.scrollTo(0, 0);
}

/* ------------------------------ التشغيل ------------------------------ */

async function boot() {
  ensurePreview();

  const saved = await Storage.load();
  state = normalize(saved || DEFAULTS);

  window.addEventListener('hashchange', route);
  Storage.watch(raw => applyRemote(raw));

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
