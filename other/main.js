/* ============================================================
 * MAIN.JS —— 交互与数据渲染
 * 一般无需改动。内容都在 data.js 里；开关在 data.js 的 settings。
 * ============================================================ */
(function () {
  "use strict";

  var D = (typeof SITE_DATA !== "undefined") ? SITE_DATA : (window.SITE_DATA || null);
  var page = document.body.getAttribute("data-page") || "home";
  var S = D && D.settings ? D.settings : {};

  function $(id) { return document.getElementById(id); }
  function setText(id, val) { var n = $(id); if (n) n.textContent = val == null ? "" : val; }
  function safe(s) { return String(s == null ? "" : s); }

  if (!D) { console.warn("data.js 未加载"); return; }

  /* ---------- 主题：预设色 + 浅/深切换（记住选择） ---------- */
  var THEME_COLORS = {
    green: ["#3F6B5E", "#C8794A", "#1B2420"],
    blue:  ["#3A6EA5", "#E08E45", "#16212E"],
    red:   ["#A63A3A", "#C9A227", "#1E1414"],
    purple:["#6B5AA6", "#C8799A", "#1D1828"],
    orange:["#C26A2C", "#3F6B5E", "#241A14"]
  };
  function applyPreset() {
    var c = THEME_COLORS[S.themeColor] || THEME_COLORS.green;
    var r = document.documentElement.style;
    r.setProperty("--accent", c[0]);
    r.setProperty("--accent-2", c[1]);
    r.setProperty("--dark", c[2]);
  }
  function initTheme() {
    applyPreset();
    var saved = null;
    try { saved = localStorage.getItem("portfolio-theme"); } catch (e) {}
    if (saved === "dark") document.documentElement.setAttribute("data-theme", "dark");
    var btn = $("theme-toggle");
    if (!btn) return;
    if (S.allowThemeSwitch === false) { btn.style.display = "none"; return; }
    btn.addEventListener("click", function () {
      var isDark = document.documentElement.getAttribute("data-theme") === "dark";
      if (isDark) document.documentElement.removeAttribute("data-theme");
      else document.documentElement.setAttribute("data-theme", "dark");
      try { localStorage.setItem("portfolio-theme", isDark ? "light" : "dark"); } catch (e) {}
      btn.textContent = isDark ? "◐" : "☀";
    });
    if (document.documentElement.getAttribute("data-theme") === "dark") btn.textContent = "☀";
  }

  /* ---------- 导航 / 进度条 / 返回顶部 ---------- */
  function initNav() {
    var nav = document.querySelector(".nav");
    var toggle = document.querySelector(".nav-toggle");
    var links = document.querySelector(".nav .links");
    var bar = $("progress-bar");
    var back = $("back-top");

    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      if (nav) nav.classList.toggle("scrolled", y > 30);
      if (bar && S.showProgress !== false) {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
      }
      if (back && S.showBackTop !== false) back.classList.toggle("show", y > 500);
    }, { passive: true });

    if (toggle && links) {
      toggle.addEventListener("click", function () { links.classList.toggle("open"); });
      links.addEventListener("click", function (e) {
        if (e.target.tagName === "A") links.classList.remove("open");
      });
    }
    if (back) back.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- 滚动揭示 ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (n) { n.classList.add("in"); }); return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (n) { io.observe(n); });
  }

  /* ---------- 打字机标语 ---------- */
  function initTyping() {
    var el = $("hero-tagline");
    var cursor = $("typing-cursor");
    if (!el || S.typing === false) { if (cursor) cursor.style.display = "none"; return; }
    var text = el.textContent || "";
    el.textContent = "";
    var i = 0;
    function tick() {
      if (i <= text.length) { el.textContent = text.slice(0, i); i++; setTimeout(tick, 60); }
      else if (cursor) { setTimeout(function () { cursor.style.opacity = "0"; }, 600); setTimeout(function () { cursor.style.opacity = "1"; cursor.style.display = "none"; }, 1200); }
    }
    setTimeout(tick, 400);
  }

  /* ---------- 公共字段 ---------- */
  function renderCommon() {
    var p = D.profile || {};
    setText("nav-name", (p.name || "个人") + "的作品集");
    setText("foot-name", p.name);
    setText("foot-id", p.studentId);
    var gh = $("contact-github");
    if (gh) {
      var url = safe((D.contact || {}).github);
      if (/^https?:\/\//.test(url)) { gh.href = url; gh.style.display = ""; }
      else gh.style.display = "none";
    }
  }

  /* ---------- 统计条（数字滚动动画） ---------- */
  function renderStats() {
    var box = $("stats-wrap");
    if (!box) return;
    if (S.showStats === false) { box.style.display = "none"; return; }
    var grid = $("stats-grid");
    grid.innerHTML = (D.stats || []).map(function (s) {
      return '<div class="stat-item"><div class="stat-num"><span class="stat-target">' +
        Number(s.num || 0) + '</span>' + safe(s.suffix) + '</div><div class="stat-label">' +
        safe(s.label) + "</div></div>";
    }).join("");
    var targets = grid.querySelectorAll(".stat-target");
    if (!("IntersectionObserver" in window)) { return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var node = en.target, end = Number(node.textContent), start = 0;
        var t = setInterval(function () {
          start += Math.max(1, Math.ceil(end / 20));
          if (start >= end) { node.textContent = end; clearInterval(t); }
          else node.textContent = start;
        }, 40);
        io.unobserve(node);
      });
    }, { threshold: 0.5 });
    targets.forEach(function (n) { n.textContent = "0"; io.observe(n); });
  }

  /* ---------- 首页渲染 ---------- */
  function renderHome() {
    var p = D.profile || {};
    setText("hero-name", p.name);
    setText("hero-en", p.englishName);
    setText("hero-tagline", p.tagline);
    setText("hero-major", p.major);
    setText("hero-id", p.studentId);
    setText("hero-status", p.status);
    setText("hero-years", p.years);
    setText("about-intro-title", p.name);

    var introBox = $("about-intro");
    if (introBox && Array.isArray(p.intro)) {
      introBox.innerHTML = p.intro.map(function (t) { return "<p>" + safe(t) + "</p>"; }).join("");
    }

    var facts = $("about-facts");
    if (facts) {
      var f = [["学号", p.studentId], ["方向", p.major], ["城市", p.location], ["状态", p.status]];
      facts.innerHTML = f.map(function (x) {
        return '<span class="fact"><b>' + safe(x[0]) + "</b> · " + safe(x[1]) + "</span>";
      }).join("");
    }

    var sk = $("skill-list");
    if (sk && Array.isArray(D.skills)) {
      sk.innerHTML = D.skills.map(function (s, idx) {
        return '<div class="skill-row reveal" data-skill="' + idx + '" tabindex="0">' +
          '<div class="skill-name">' + safe(s.name) + ' <span class="skill-arrow">＋</span></div>' +
          '<div class="skill-bar"><i data-level="' + Number(s.level || 0) + '"></i></div>' +
          '<div class="skill-note">' + safe(s.note) + "</div></div>";
      }).join("");
      // 技能行点击：展开/收起说明
      Array.prototype.forEach.call(sk.querySelectorAll(".skill-row"), function (row) {
        function toggle() { row.classList.toggle("expanded"); }
        row.addEventListener("click", toggle);
        row.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
        });
      });
    }

    var wg = $("works-grid");
    if (wg && Array.isArray(D.works)) {
      wg.innerHTML = D.works.map(function (w) {
        var cover = w.cover
          ? '<div class="work-cover"><img src="' + safe(w.cover) + '" alt="' + safe(w.title) +
            '"><span class="work-num">WORK ' + safe(w.number) + "</span></div>"
          : '<div class="work-cover placeholder" style="--c1:' + safe(w.color) + ';--c2:#2B3731">' +
            "<span>" + safe(w.number || "0") + "</span>" +
            '<span class="work-num">WORK ' + safe(w.number) + "</span></div>";
        var tags = (w.tags || []).map(function (t) { return '<span class="tag">' + safe(t) + "</span>"; }).join("");
        var cat = safe(w.category);
        var detailBtn = '<a class="work-more" href="' +
          safe(w.link || ("index0" + w.number + ".html")) + '">查看作品 →</a>';
        var siteBtn = w.siteUrl
          ? '<a class="work-more site" href="' + safe(w.siteUrl) +
            '" target="_blank" rel="noopener">' + safe(w.siteLabel || "打开原作业网页") + " ↗</a>" : "";
        var extBtn = w.external && w.externalUrl
          ? '<a class="work-more ext" href="' + safe(w.externalUrl) +
            '" target="_blank" rel="noopener">访问线上站点 ↗</a>' : "";
        return '<article class="work-card reveal" data-cat="' + cat + '">' + cover +
          '<div class="work-body"><div class="work-cat">' + cat + " · " + safe(w.year) + "</div>" +
          "<h3>" + safe(w.title) + "</h3>" +
          '<div class="sub">' + safe(w.subtitle) + "</div>" +
          '<div class="desc">' + safe(w.summary) + "</div>" +
          '<div class="tags">' + tags + "</div>" +
          '<div class="work-actions">' + detailBtn + siteBtn + extBtn + "</div></div></article>";
      }).join("");
      // 作品筛选
      var fb = $("filter-bar");
      if (fb && S.showFilter !== false) {
        var btns = fb.querySelectorAll(".filter-btn");
        Array.prototype.forEach.call(btns, function (b) {
          b.addEventListener("click", function () {
            Array.prototype.forEach.call(btns, function (x) { x.classList.remove("active"); });
            b.classList.add("active");
            var f = b.getAttribute("data-filter");
            Array.prototype.forEach.call(wg.querySelectorAll(".work-card"), function (card) {
              var show = f === "all" || card.getAttribute("data-cat").indexOf(f) >= 0;
              card.style.display = show ? "" : "none";
            });
          });
        });
      } else if (fb) { fb.style.display = "none"; }
      setText("count-all", D.works.length);
    }

    var tl = $("timeline");
    if (tl && Array.isArray(D.timeline)) {
      tl.innerHTML = D.timeline.map(function (t) {
        return '<div class="tl-item reveal"><div class="tl-year">' + safe(t.year) + "</div>" +
          "<h3>" + safe(t.title) + "</h3><p>" + safe(t.desc) + "</p></div>";
      }).join("");
    }

    var c = D.contact || {};
    setText("contact-title", c.title);
    setText("contact-desc", c.desc);
    setText("contact-btn", c.buttonText);
    var btn = $("contact-btn-link");
    if (btn) btn.href = "mailto:" + safe(p.email || "82649233@qq.com");
    setText("contact-email", p.email);
    var copy = $("copy-email");
    if (copy) copy.addEventListener("click", function () {
      var mail = safe(p.email);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(mail).then(showToast, showToast);
      } else { showToast(); }
      function showToast() {
        var t = $("toast"); if (!t) return;
        t.classList.add("show");
        setTimeout(function () { t.classList.remove("show"); }, 1800);
      }
    });
  }

  /* ---------- 详情页渲染 ---------- */
  function renderDetail() {
    var num = page.replace("index", "").replace(".html", "");
    var w = null;
    (D.works || []).forEach(function (x) { if (x.id === num || x.number === num) w = x; });
    if (!w) { setText("detail-title", "作品未找到"); return; }
    var p = D.profile || {};
    var d = w.detail || {};

    setText("detail-cat", w.category);
    setText("detail-title", w.title);
    setText("detail-subtitle", w.subtitle);
    document.title = w.title + " | " + (p.name || "个人作品集");

    var tags = $("detail-tags");
    if (tags) tags.innerHTML = (w.tags || []).map(function (t) {
      return '<span class="tag">' + safe(t) + "</span>";
    }).join("");

    var cover = $("detail-cover");
    if (cover) {
      cover.innerHTML = w.cover
        ? '<img src="' + safe(w.cover) + '" alt="' + safe(w.title) + '">'
        : '<div class="detail-cover ph" style="background:linear-gradient(135deg,' +
          safe(w.color) + ',#2B3731)">' + safe(w.number) + " · " + safe(w.category) + "</div>";
    }

    var body = $("detail-body");
    if (body) {
      var html = "";
      // 顶部直达入口：原作业网页 / 线上站点
      var visitUrl = w.siteUrl || (w.external && w.externalUrl);
      var visitLabel = w.siteUrl
        ? (w.siteLabel || "打开原作业网页")
        : (w.externalLabel || "访问线上站点");
      if (visitUrl) {
        html += '<section class="detail-block reveal detail-visit">' +
          '<p class="visit-note">作品原网页已随本站打包，点击即可在新标签页直接查看完整效果。</p>' +
          '<a class="btn" href="' + safe(visitUrl) + '" target="_blank" rel="noopener">' +
          safe(visitLabel) + " ↗</a></section>";
      }
      function block(title, text) {
        if (!text) return "";
        return '<section class="detail-block reveal"><h2>' + safe(title) + "</h2><p>" + safe(text) + "</p></section>";
      }
      html += block("项目背景", d.background);
      html += block("目标与思路", d.goal);
      if (Array.isArray(d.process) && d.process.length) {
        html += '<section class="detail-block reveal"><h2>制作过程</h2>' +
          d.process.map(function (s, i) {
            return '<div class="step reveal"><span class="step-num">' + (i + 1) + "</span><div><h3>" +
              safe(s.label) + "</h3><p>" + safe(s.text) + "</p></div></div>";
          }).join("") + "</section>";
      }
      html += block("成果", d.result);
      if (d.reflection) {
        html += '<section class="detail-block reveal"><h2>复盘</h2><div class="detail-quote">' +
          safe(d.reflection) + "</div></section>";
      }
      var works = D.works || [];
      var idx = works.indexOf(w);
      var prev = idx > 0 ? works[idx - 1] : null;
      var next = idx < works.length - 1 ? works[idx + 1] : null;
      html += '<nav class="detail-nav">' +
        (prev ? '<a href="' + safe(prev.link) + '">← ' + safe(prev.title) + "</a>"
              : '<span class="muted">已是第一篇</span>') +
        (next ? '<a href="' + safe(next.link) + '">' + safe(next.title) + " →</a>"
              : '<span class="muted">已是最后一篇</span>') +
        "</nav>";
      body.innerHTML = html;
    }
  }

  /* ---------- 技能条动画 ---------- */
  function initSkillBars() {
    var bars = document.querySelectorAll(".skill-bar i[data-level]");
    if (!bars.length) return;
    if (!("IntersectionObserver" in window)) {
      bars.forEach(function (n) { n.style.width = n.getAttribute("data-level") + "%"; }); return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.style.width = en.target.getAttribute("data-level") + "%";
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.4 });
    bars.forEach(function (n) { io.observe(n); });
  }

  /* ---------- Canvas 粒子背景（离线可用） ---------- */
  function initParticles() {
    var canvas = $("hero-canvas");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var W = 0, H = 0, pts = [], mouse = { x: -9999, y: -9999 };
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.min(90, Math.max(35, Math.floor(W / 14)));
      pts = [];
      for (var i = 0; i < count; i++) pts.push({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - .5) * .32, vy: (Math.random() - .5) * .32,
        r: Math.random() * 1.6 + .8
      });
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      pts.forEach(function (p) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        var dx = p.x - mouse.x, dy = p.y - mouse.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120 && dist > 0) { p.x += dx / dist * .8; p.y += dy / dist * .8; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(198,224,211,.8)"; ctx.fill();
      });
      for (var i = 0; i < pts.length; i++) {
        for (var j = i + 1; j < pts.length; j++) {
          var a = pts[i], b = pts[j];
          var d = Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y));
          if (d < 120) {
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = "rgba(159,196,181," + (0.18 * (1 - d / 120)) + ")";
            ctx.lineWidth = 1; ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    window.addEventListener("resize", resize);
    canvas.addEventListener("mousemove", function (e) {
      var r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    canvas.addEventListener("mouseleave", function () { mouse.x = mouse.y = -9999; });
    resize(); draw();
  }

  /* ---------- 启动 ---------- */
  initTheme();
  initNav();
  renderCommon();
  if (page === "home") { renderHome(); renderStats(); initTyping(); }
  else renderDetail();
  initReveal();
  initSkillBars();
  initParticles();
})();
