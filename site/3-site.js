/* ============================================================
   شاشة منصات الحيّة — صفحة المنتج
   سلوكيات حقيقية: ترويسة عند التمرير، قائمة الجوال، تبديل مشاهد
   الشاشة، ساعة الرياض، تجربة وضع الضيوف، ظهور تدريجي للأقسام.
   ============================================================ */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* لا تُخفى الأقسام إلا لو السكربت اشتغل فعلًا */
  document.documentElement.classList.add("reveal-armed");

  /* ---------- الترويسة عند التمرير ---------- */
  var head = document.getElementById("head");
  function onScroll() {
    if (window.scrollY > 12) head.classList.add("scrolled");
    else head.classList.remove("scrolled");
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- قائمة الجوال ---------- */
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- ساعة الرياض ---------- */
  var timeEl = document.getElementById("tvTime");
  var fmt = null;
  try {
    fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Riyadh",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  } catch (e) {
    fmt = null;
  }
  function tick() {
    if (!timeEl) return;
    var d = new Date();
    if (fmt) timeEl.textContent = fmt.format(d);
    else {
      var h = String(d.getHours()).padStart(2, "0");
      var m = String(d.getMinutes()).padStart(2, "0");
      timeEl.textContent = h + ":" + m;
    }
  }
  tick();
  setInterval(tick, 20000);

  /* ---------- تبديل مشاهد الشاشة ---------- */
  var scenes = Array.prototype.slice.call(document.querySelectorAll(".scene"));
  var dots = Array.prototype.slice.call(document.querySelectorAll(".dot"));
  var current = 0;
  var timer = null;

  function show(i) {
    current = (i + scenes.length) % scenes.length;
    scenes.forEach(function (s, k) {
      s.classList.toggle("on", k === current);
    });
    dots.forEach(function (d, k) {
      d.classList.toggle("on", k === current);
      d.setAttribute("aria-selected", k === current ? "true" : "false");
    });
  }
  function start() {
    if (reduce || scenes.length < 2) return;
    stop();
    timer = setInterval(function () {
      show(current + 1);
    }, 6500);
  }
  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }
  dots.forEach(function (d) {
    d.addEventListener("click", function () {
      show(Number(d.getAttribute("data-go")) || 0);
      start();
    });
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop();
    else start();
  });
  show(0);
  start();

  /* ---------- تجربة وضع الضيوف ---------- */
  var guestBtn = document.getElementById("guestBtn");
  var guestDemo = document.getElementById("guestDemo");
  if (guestBtn && guestDemo) {
    guestBtn.addEventListener("click", function () {
      var on = guestBtn.getAttribute("aria-checked") !== "true";
      guestBtn.setAttribute("aria-checked", on ? "true" : "false");
      guestDemo.classList.toggle("on", on);
    });
  }

  /* ---------- الظهور التدريجي ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) {
      el.classList.add("in");
    });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  }
})();
