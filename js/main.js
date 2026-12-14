(function () {
  "use strict";

  var data = window.PORTFOLIO_DATA;
  if (!data) return;

  var root = document.documentElement;
  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function svgIcon(symbolId, filled) {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", filled ? "s f" : "s");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    var use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    use.setAttribute("href", "#" + symbolId);
    svg.appendChild(use);
    return svg;
  }

  /* 1. Theme Toggle */
  var themeBtn = document.getElementById("tg");
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function syncThemeUI() {
    var isLight = root.getAttribute("data-theme") === "light";
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", isLight ? "true" : "false");
      themeBtn.textContent = isLight ? "Dark theme" : "Light theme";
    }
    if (themeMeta) {
      themeMeta.setAttribute("content", isLight ? "#f4f3f6" : "#13151c");
    }
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var isLight = root.getAttribute("data-theme") === "light";
      if (isLight) {
        root.removeAttribute("data-theme");
        try { localStorage.setItem("pm_theme", "dark"); } catch (e) {}
      } else {
        root.setAttribute("data-theme", "light");
        try { localStorage.setItem("pm_theme", "light"); } catch (e) {}
      }
      syncThemeUI();
    });
  }
  syncThemeUI();

  /* 2. Mobile Navigation Drawer */
  var menuBtn = document.getElementById("mbtn");
  var mobileNav = document.getElementById("mnav");

  function setMenuOpen(open) {
    if (!menuBtn || !mobileNav) return;
    mobileNav.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    var iconUse = menuBtn.querySelector("use");
    if (iconUse) iconUse.setAttribute("href", open ? "#i-close" : "#i-menu");
  }

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      setMenuOpen(mobileNav.hidden);
    });
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 760 && !mobileNav.hidden) {
        setMenuOpen(false);
      }
    });
  }

  /* 3. Render Projects */
  function createProjectCard(item) {
    var article = el("article", "card");

    var top = el("div", "top");
    var badge = el("span", "ic");
    badge.style.setProperty("--a", item.gradient[0]);
    badge.style.setProperty("--b", item.gradient[1]);
    badge.appendChild(svgIcon(item.icon || "i-orbit", false));
    top.appendChild(badge);

    if (item.demoUrl || item.repoUrl) {
      var links = el("div", "lk");
      if (item.demoUrl) {
        var demoA = el("a");
        demoA.href = item.demoUrl;
        demoA.target = "_blank";
        demoA.rel = "noopener noreferrer";
        demoA.setAttribute("aria-label", "Live demo of " + item.title);
        demoA.title = "Live demo";
        demoA.appendChild(svgIcon("i-ext", false));
        links.appendChild(demoA);
      }
      if (item.repoUrl) {
        var repoA = el("a");
        repoA.href = item.repoUrl;
        repoA.target = "_blank";
        repoA.rel = "noopener noreferrer";
        repoA.setAttribute("aria-label", item.title + " on GitHub");
        repoA.title = "View on GitHub";
        repoA.appendChild(svgIcon("i-gh", true));
        links.appendChild(repoA);
      }
      top.appendChild(links);
    }

    article.appendChild(top);
    article.appendChild(el("h3", "", item.title));
    article.appendChild(el("p", "", item.description));

    var chips = el("div", "chips");
    item.technologies.forEach(function (tech) {
      chips.appendChild(el("span", "", tech));
    });
    article.appendChild(chips);

    article.addEventListener("mousemove", function (e) {
      var rect = article.getBoundingClientRect();
      article.style.setProperty("--mx", (e.clientX - rect.left) + "px");
      article.style.setProperty("--my", (e.clientY - rect.top) + "px");
    });

    return article;
  }

  var aiGrid = document.getElementById("aig");
  var daGrid = document.getElementById("dag");
  if (aiGrid && daGrid) {
    data.projects.ai.forEach(function (p) {
      aiGrid.appendChild(createProjectCard(p));
    });
    data.projects.data.forEach(function (p) {
      daGrid.appendChild(createProjectCard(p));
    });
  }

  /* Track Switcher */
  var trackButtons = document.querySelectorAll(".sw button[data-t]");
  var projectSub = document.getElementById("ps");

  trackButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var track = btn.getAttribute("data-t");
      trackButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      if (aiGrid && daGrid) {
        aiGrid.hidden = track !== "ai";
        daGrid.hidden = track !== "data";
        var visibleGrid = track === "ai" ? aiGrid : daGrid;
        visibleGrid.querySelectorAll(".card").forEach(function (c) {
          c.classList.add("in");
        });
      }
      if (projectSub && data.trackSubtitles[track]) {
        projectSub.textContent = data.trackSubtitles[track];
      }
    });
  });

  /* 4. Render Achievements */
  var achContainer = document.getElementById("ach");
  if (achContainer) {
    data.achievements.forEach(function (item) {
      var card = el("div", item.featured ? "ct ft" : "ct");
      var badge = el("span", "ic");
      badge.style.setProperty("--a", item.gradient[0]);
      badge.style.setProperty("--b", item.gradient[1]);
      badge.appendChild(svgIcon(item.icon || "i-award", false));

      var body = el("div");
      body.appendChild(el("h3", "", item.title));
      body.appendChild(el("p", "by", item.meta));
      body.appendChild(el("p", "", item.description));

      card.appendChild(badge);
      card.appendChild(body);
      achContainer.appendChild(card);
    });
  }

  /* 5. Render Certifications */
  var certContainer = document.getElementById("cl");
  if (certContainer && data.certifications.length > 0) {
    data.certifications.forEach(function (cert) {
      var row = el("div", cert.featured ? "ct ft" : "ct");
      var badge = el("span", "ic");
      if (cert.featured) {
        badge.style.setProperty("--a", "#e7c77a");
        badge.style.setProperty("--b", "#c9a24f");
      } else {
        badge.style.setProperty("--a", "#8fb7c0");
        badge.style.setProperty("--b", "#6a98a6");
      }
      badge.appendChild(svgIcon("i-award", false));

      var body = el("div");
      body.appendChild(el("h3", "", cert.title));
      var byLine = cert.date ? cert.issuer + " · " + cert.date : cert.issuer;
      body.appendChild(el("p", "by", byLine));
      if (cert.description) {
        body.appendChild(el("p", "", cert.description));
      }

      row.appendChild(badge);
      row.appendChild(body);

      if (cert.credentialUrl) {
        var verifyLink = el("a", "v", "Verify");
        verifyLink.href = cert.credentialUrl;
        verifyLink.target = "_blank";
        verifyLink.rel = "noopener noreferrer";
        verifyLink.setAttribute("aria-label", "Verify credential for " + cert.title);
        row.appendChild(verifyLink);
      }

      certContainer.appendChild(row);
    });
  }

  /* 6. Render Skills */
  var skillsContainer = document.getElementById("sk");
  if (skillsContainer) {
    data.skills.forEach(function (group) {
      var box = el("div");
      box.appendChild(el("h3", "", group.category));
      var chips = el("div", "chips");
      group.items.forEach(function (skill) {
        chips.appendChild(el("span", "", skill));
      });
      box.appendChild(chips);
      skillsContainer.appendChild(box);
    });
  }

  /* 7. Scroll Reveal for Project Cards */
  var cards = document.querySelectorAll(".card");
  if (!prefersReduced && "IntersectionObserver" in window) {
    var revealObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    cards.forEach(function (c) {
      revealObs.observe(c);
    });
  } else {
    cards.forEach(function (c) {
      c.classList.add("in");
    });
  }

  /* 8. Active Navigation Section Highlighting */
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("nav a[href^='#']:not(.brand)"));

  function setActiveSection(id) {
    navLinks.forEach(function (a) {
      if (a.getAttribute("href") === "#" + id) {
        a.classList.add("active");
      } else {
        a.classList.remove("active");
      }
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var navObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach(function (sec) {
      navObs.observe(sec);
    });
  }

  /* 9. Typewriter Micro-Interaction */
  var ty = document.getElementById("ty");
  var phrases = data.typewriterPhrases;
  if (ty && phrases && phrases.length > 0 && !prefersReduced) {
    var pIdx = 0;
    var charIdx = phrases[0].length;
    var deleting = true;

    function tick() {
      var current = phrases[pIdx];
      if (!deleting) {
        charIdx++;
        ty.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
          deleting = true;
          setTimeout(tick, 2800);
          return;
        }
        setTimeout(tick, 38);
      } else {
        charIdx--;
        ty.textContent = current.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 18);
      }
    }

    setTimeout(tick, 3400);
  }

  /* 10. Constellation Background Canvas */
  var canvas = document.getElementById("bg");
  if (canvas && canvas.getContext && !prefersReduced) {
    var ctx = canvas.getContext("2d");
    var w = 0;
    var h = 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var nodes = [];
    var rafId = 0;

    function initCanvas() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var count = Math.max(24, Math.min(62, Math.floor((w * h) / 22000)));
      nodes = [];
      for (var i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          r: Math.random() * 1.4 + 0.9,
          alt: i % 3 === 0
        });
      }
    }

    function drawFrame() {
      var isLight = root.getAttribute("data-theme") === "light";
      var aiRgb = isLight ? "79, 90, 168" : "163, 173, 217";
      var daRgb = isLight ? "47, 125, 104" : "147, 191, 174";
      var maxDist = 145;

      ctx.clearRect(0, 0, w, h);

      // Soft ambient hero glow matching reference aesthetic
      var grad = ctx.createRadialGradient(w * 0.55, h * 0.22, 10, w * 0.55, h * 0.22, Math.max(w, h) * 0.48);
      grad.addColorStop(0, "rgba(" + aiRgb + ", " + (isLight ? "0.10" : "0.09") + ")");
      grad.addColorStop(1, "rgba(" + aiRgb + ", 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;

        for (var j = i + 1; j < nodes.length; j++) {
          var m = nodes[j];
          var dx = n.x - m.x;
          var dy = n.y - m.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            var alpha = (1 - dist / maxDist) * (isLight ? 0.22 : 0.18);
            ctx.strokeStyle = "rgba(" + (n.alt ? daRgb : aiRgb) + ", " + alpha.toFixed(3) + ")";
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = "rgba(" + (n.alt ? daRgb : aiRgb) + ", " + (isLight ? "0.52" : "0.45") + ")";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(drawFrame);
    }

    initCanvas();
    drawFrame();

    var resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (rafId) window.cancelAnimationFrame(rafId);
        initCanvas();
        drawFrame();
      }, 150);
    });
  }
})();
