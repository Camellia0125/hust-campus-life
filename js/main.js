/* =========================================================
   喻园日记 · main.js  —— 全站交互
   ========================================================= */
(function () {
  "use strict";

  /* ---------- 1. 导航：滚动变实体 + 移动端菜单 ---------- */
  var nav = document.querySelector(".nav");
  var ghost = nav && nav.classList.contains("nav--ghost");

  function onScrollNav() {
    if (!nav) return;
    if (!ghost) return;
    if (window.scrollY > 60) {
      nav.classList.add("nav--solid");
      nav.classList.remove("nav--ghost");
    } else {
      nav.classList.remove("nav--solid");
      nav.classList.add("nav--ghost");
    }
  }
  onScrollNav();
  window.addEventListener("scroll", onScrollNav, { passive: true });

  var toggle = document.querySelector(".nav__toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      nav.classList.toggle("is-open");
      document.body.style.overflow = nav.classList.contains("is-open") ? "hidden" : "";
    });
    document.querySelectorAll(".nav__link").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("is-open");
        document.body.style.overflow = "";
      });
    });
  }

  /* ---------- 2. 滚动入场 ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- 3. 数字滚动 ---------- */
  var counters = document.querySelectorAll("[data-count]");
  if (counters.length && "IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        var target = parseFloat(el.getAttribute("data-count"));
        var dur = 1400, t0 = null;
        function step(ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased);
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        cio.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { cio.observe(c); });
  }

  /* ---------- 4. 标签页 ---------- */
  document.querySelectorAll("[data-tabs]").forEach(function (group) {
    var btns = group.querySelectorAll(".tab");
    var panels = group.querySelectorAll(".tab-panel");
    btns.forEach(function (btn, i) {
      btn.addEventListener("click", function () {
        btns.forEach(function (b) { b.classList.remove("is-on"); });
        panels.forEach(function (p) { p.classList.remove("is-on"); });
        btn.classList.add("is-on");
        if (panels[i]) panels[i].classList.add("is-on");
      });
    });
  });

  /* ---------- 5. 灯箱 ---------- */
  var items = document.querySelectorAll(".g-item");
  if (items.length) {
    var box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML =
      '<button class="lightbox__close" aria-label="关闭">×</button>' +
      '<img alt="">' +
      '<div class="lightbox__cap"></div>';
    document.body.appendChild(box);

    var boxImg = box.querySelector("img");
    var boxCap = box.querySelector(".lightbox__cap");

    function openBox(src, cap) {
      boxImg.src = src;
      boxCap.textContent = cap || "";
      box.classList.add("is-on");
      document.body.style.overflow = "hidden";
    }
    function closeBox() {
      box.classList.remove("is-on");
      document.body.style.overflow = "";
    }

    items.forEach(function (it) {
      it.addEventListener("click", function () {
        var img = it.querySelector("img");
        var cap = it.querySelector("figcaption");
        openBox(img.getAttribute("src"), cap ? cap.textContent : "");
      });
    });
    box.addEventListener("click", function (e) {
      if (e.target === box || e.target.classList.contains("lightbox__close")) closeBox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeBox();
    });
  }

  /* ---------- 6. 返回顶部 ---------- */
  var top = document.createElement("button");
  top.className = "to-top";
  top.setAttribute("aria-label", "返回顶部");
  top.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  document.body.appendChild(top);
  top.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  window.addEventListener("scroll", function () {
    top.classList.toggle("is-on", window.scrollY > 600);
  }, { passive: true });

  /* ---------- 7. 图片懒加载占位 ---------- */
  document.querySelectorAll("img").forEach(function (img) {
    img.setAttribute("loading", img.closest(".hero") || img.closest(".page-hero") ? "eager" : "lazy");
    img.setAttribute("decoding", "async");
    img.addEventListener("error", function () {
      img.style.background = "linear-gradient(135deg,#123c69,#7fa6c9)";
      img.style.minHeight = "180px";
    });
  });

  /* ---------- 8. 年份 ---------- */
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();
})();
