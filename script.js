(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- Theme toggle (remembers choice) ---------- */
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  if (saved) root.setAttribute("data-theme", saved);

  $("#themeToggle").addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  /* ---------- Mobile menu ---------- */
  const navLinks = $("#navLinks");
  $("#menuBtn").addEventListener("click", () => navLinks.classList.toggle("open"));
  $$("#navLinks a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));

  /* ---------- Typing effect ---------- */
  const phrases = [
    "event-driven microservices.",
    "scalable REST APIs.",
    "real-time fintech backends.",
    "AI-powered apps with LLMs.",
  ];
  const typedEl = $("#typed");
  let p = 0, c = 0, deleting = false;

  function type() {
    const word = phrases[p];
    typedEl.textContent = word.slice(0, c);
    if (!deleting && c < word.length) {
      c++;
      setTimeout(type, 65);
    } else if (!deleting) {
      deleting = true;
      setTimeout(type, 1500);
    } else if (c > 0) {
      c--;
      setTimeout(type, 32);
    } else {
      deleting = false;
      p = (p + 1) % phrases.length;
      setTimeout(type, 350);
    }
  }
  type();

  /* ---------- Scroll reveal ---------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  $$(".reveal").forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 70 + "ms";
    revealObserver.observe(el);
  });

  /* ---------- Count-up stats ---------- */
  function animateCount(el) {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const duration = 1400;
    const start = performance.now();

    function frame(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  const countObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          countObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );
  $$("[data-count]").forEach((el) => countObserver.observe(el));

  /* ---------- Project filters ---------- */
  const filterBtns = $$(".filter");
  const projects = $$(".project");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const f = btn.dataset.filter;
      projects.forEach((card) => {
        const match = f === "all" || card.dataset.cat.split(" ").includes(f);
        card.classList.toggle("hide", !match);
      });
    });
  });

  /* ---------- Nav: scrolled state, active link, back-to-top ---------- */
  const nav = $("#nav");
  const toTop = $("#toTop");
  const sections = $$("main section[id]");
  const links = $$("#navLinks a");

  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle("scrolled", y > 10);
    toTop.classList.toggle("show", y > 600);

    let current = "";
    sections.forEach((s) => {
      if (y >= s.offsetTop - 120) current = s.id;
    });
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- Footer year ---------- */
  $("#year").textContent = new Date().getFullYear();
})();