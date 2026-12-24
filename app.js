(function () {
  const data = PORTFOLIO_DATA;

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getProjectVisualSvg(type) {
    switch (type) {
      case "ml-curve":
        return `
          <svg viewBox="0 0 400 140" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 120 H380" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
            <path d="M20 20 V120" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
            <path class="svg-draw" d="M20 120 C80 115, 110 35, 180 30 C250 25, 300 22, 380 20" stroke="#e62e6b" stroke-width="3" stroke-linecap="round"/>
            <path d="M20 120 L380 20" stroke="rgba(107,127,215,0.35)" stroke-dasharray="5 5" stroke-width="1.5"/>
            <circle class="svg-pulse" cx="180" cy="30" r="5" fill="#f28b66"/>
            <text x="200" y="55" fill="#a996aa" font-family="JetBrains Mono" font-size="11">ROC / RISK CLASSIFIER</text>
          </svg>`;
      case "bi-chart":
        return `
          <svg viewBox="0 0 400 140" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="40" y="72" width="28" height="48" rx="4" fill="rgba(107,127,215,0.45)"/>
            <rect x="88" y="48" width="28" height="72" rx="4" fill="rgba(230,46,107,0.65)"/>
            <rect x="136" y="60" width="28" height="60" rx="4" fill="rgba(107,127,215,0.45)"/>
            <rect x="184" y="32" width="28" height="88" rx="4" fill="#e62e6b"/>
            <rect x="232" y="44" width="28" height="76" rx="4" fill="rgba(242,139,102,0.85)"/>
            <rect x="280" y="22" width="28" height="98" rx="4" fill="#f28b66"/>
            <path class="svg-draw" d="M54 66 L102 42 L150 54 L198 26 L246 38 L294 18" stroke="#f6eef2" stroke-width="2" stroke-linecap="round"/>
            <text x="325" y="35" fill="#a996aa" font-family="JetBrains Mono" font-size="10">SQL+BI</text>
          </svg>`;
      case "pose-mesh":
        return `
          <svg viewBox="0 0 400 140" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="200" cy="24" r="10" stroke="#f28b66" stroke-width="2.5"/>
            <line x1="200" y1="34" x2="200" y2="78" stroke="#e62e6b" stroke-width="2.5"/>
            <line x1="200" y1="48" x2="155" y2="66" stroke="#6b7fd7" stroke-width="2.5"/>
            <line x1="200" y1="48" x2="245" y2="38" stroke="#6b7fd7" stroke-width="2.5"/>
            <line x1="200" y1="78" x2="175" y2="120" stroke="#e62e6b" stroke-width="2.5"/>
            <line x1="200" y1="78" x2="225" y2="120" stroke="#e62e6b" stroke-width="2.5"/>
            <circle class="svg-pulse" cx="155" cy="66" r="4" fill="#f28b66"/>
            <circle class="svg-pulse" cx="245" cy="38" r="4" fill="#f28b66"/>
            <circle class="svg-pulse" cx="175" cy="120" r="4" fill="#f28b66"/>
            <circle class="svg-pulse" cx="225" cy="120" r="4" fill="#f28b66"/>
            <text x="275" y="116" fill="#a996aa" font-family="JetBrains Mono" font-size="10">KEYPOINTS</text>
          </svg>`;
      default:
        return `
          <svg viewBox="0 0 400 140" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="24" y="20" width="352" height="100" rx="8" stroke="rgba(107,127,215,0.35)" fill="rgba(7,5,10,0.6)"/>
            <text x="40" y="45" fill="#6b7fd7" font-family="JetBrains Mono" font-size="11">[INFO] 192.168.1.14 GET /api/data 200</text>
            <text x="40" y="68" fill="#e62e6b" font-family="JetBrains Mono" font-size="11">[ALERT] 45.33.xx.xx POST /login 401 (x18)</text>
            <text x="40" y="91" fill="#f28b66" font-family="JetBrains Mono" font-size="11">[FLAG] Brute-force pattern detected</text>
          </svg>`;
    }
  }

  function runPreloader(onDone) {
    const preloader = document.getElementById("preloader");
    const counter = document.getElementById("preloaderCounter");
    const fill = document.getElementById("preloaderFill");
    if (!preloader || !counter || !fill) {
      if (onDone) onDone();
      return;
    }

    let pct = 0;
    const timer = setInterval(() => {
      pct = Math.min(100, pct + Math.floor(Math.random() * 18) + 12);
      counter.textContent = `${String(pct).padStart(2, "0")}%`;
      fill.style.width = `${pct}%`;

      if (pct >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          preloader.classList.add("done");
          if (onDone) onDone();
        }, 160);
      }
    }, 55);
  }

  function initHeroCanvas() {
    const canvas = document.getElementById("heroCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let w = 0;
    let h = 0;
    let mouse = { x: -9999, y: -9999 };
    const count = window.innerWidth < 768 ? 28 : 56;
    const nodes = [];

    function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 2 + 1
      });
    }

    const hero = document.getElementById("heroSection");
    if (hero) {
      hero.addEventListener("mousemove", (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
      });
      hero.addEventListener("mouseleave", () => {
        mouse.x = -9999;
        mouse.y = -9999;
      });
    }

    function draw() {
      if (!document.hidden) {
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < nodes.length; i++) {
          const a = nodes[i];
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > w) a.vx *= -1;
          if (a.y < 0 || a.y > h) a.vy *= -1;

          ctx.beginPath();
          ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
          ctx.fillStyle = i % 2 === 0 ? "rgba(230, 46, 107, 0.55)" : "rgba(107, 127, 215, 0.55)";
          ctx.fill();

          for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j];
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < 130) {
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = `rgba(230, 46, 107, ${(1 - dist / 130) * 0.16})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }

          const mDist = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          if (mDist < 170) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(242, 139, 102, ${(1 - mDist / 170) * 0.35})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  function initCustomCursor() {
    const dot = document.getElementById("cursorDot");
    const ring = document.getElementById("cursorRing");
    if (!dot || !ring || window.matchMedia("(hover: none)").matches) return;

    let rx = 0;
    let ry = 0;
    let mx = 0;
    let my = 0;

    window.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.opacity = "1";
      ring.style.opacity = "1";
      dot.style.left = `${mx}px`;
      dot.style.top = `${my}px`;
    });

    function follow() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      requestAnimationFrame(follow);
    }
    follow();

    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(".interactive-target, a, button, .ed-project-card")) {
        ring.classList.add("active");
      } else {
        ring.classList.remove("active");
      }
    });
  }

  function renderProfile() {
    const p = data.profile;
    setText("statusBadge", p.statusBadge);
    setText("heroTagline", p.tagline);
    setText("emailDisplay", p.email);

    ["githubBtn", "contactGithub"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = p.github;
    });
    const liEl = document.getElementById("contactLinkedin");
    if (liEl) liEl.href = p.linkedin;
  }

  function renderMetrics() {
    const grid = document.getElementById("metricsGrid");
    if (!grid) return;

    grid.innerHTML = data.metrics
      .map(
        (m) => `
        <div class="metric-item">
          <div class="metric-num">${escapeHtml(m.value)}<span>${escapeHtml(m.suffix)}</span></div>
          <div class="metric-label">${escapeHtml(m.label)}</div>
          <div class="metric-sub">${escapeHtml(m.sub)}</div>
        </div>
      `
      )
      .join("");
  }

  function renderProjects(filter = "all") {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;

    const list = filter === "all" ? data.projects : data.projects.filter((p) => p.filter === filter);

    grid.innerHTML = list
      .map((proj) => {
        const statusCls = proj.status === "Completed" ? "status-done" : "status-planned";
        const linkHtml = proj.repoUrl
          ? `<a class="ed-link interactive-target" href="${escapeHtml(proj.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
          : `<span class="mono" style="font-size: 0.78rem; color: #a996aa;">In 8-Week Queue</span>`;

        const xrayLabel = proj.filter === "security"
          ? "SEC-PIPELINE // REGEX + ALERTING"
          : `DATA-PIPELINE // ${proj.tech[0].toUpperCase()}`;

        return `
          <article class="ed-project-card" data-id="${escapeHtml(proj.id)}">
            <div class="card-visual-preview">
              <span class="xray-overlay-tag">${escapeHtml(xrayLabel)}</span>
              ${getProjectVisualSvg(proj.visualType)}
            </div>
            <div class="card-content-pad">
              <div>
                <div class="ed-card-top">
                  <span class="ed-cat">${escapeHtml(proj.category)}</span>
                  <span class="status-tag ${statusCls}">${escapeHtml(proj.status)}</span>
                </div>
                <h3 class="ed-title">${escapeHtml(proj.title)}</h3>
                <p class="ed-desc">${escapeHtml(proj.description)}</p>
              </div>
              <div>
                <div class="ed-tags">
                  ${proj.tech.map((t) => `<span class="ed-tag">${escapeHtml(t)}</span>`).join("")}
                </div>
                <div class="card-footer-actions">
                  ${linkHtml}
                  <button class="inspect-btn interactive-target" data-inspect="${escapeHtml(proj.id)}" type="button">Inspect Case Study</button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    bindCardInteractions();
    animateProjectCards(filter !== "all");
  }

  function animateProjectCards(immediate = false) {
    if (typeof gsap === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }

    const cards = document.querySelectorAll("#projectsGrid .ed-project-card");
    cards.forEach((card, idx) => {
      const fromX = idx % 2 === 0 ? -75 : 75;
      const animProps = {
        x: fromX,
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "transform"
      };

      if (!immediate && typeof ScrollTrigger !== "undefined") {
        animProps.scrollTrigger = {
          trigger: card,
          start: "top 86%",
          once: true
        };
      } else {
        animProps.delay = idx * 0.08;
      }

      gsap.from(card, animProps);
    });
  }

  function initProjectFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderProjects(btn.getAttribute("data-filter"));
      });
    });
  }

  function initCaseModal() {
    const modal = document.getElementById("caseModal");
    const closeBtn = document.getElementById("closeCaseBtn");
    const backdrop = document.getElementById("caseBackdrop");
    if (!modal) return;

    function closeCase() {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }

    if (closeBtn) closeBtn.addEventListener("click", closeCase);
    if (backdrop) backdrop.addEventListener("click", closeCase);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) closeCase();
    });

    window.openCaseStudy = function (id) {
      const proj = data.projects.find((p) => p.id === id);
      if (!proj) return;

      setText("caseCategory", `${proj.category} • ${proj.status}`);
      setText("caseTitle", proj.title);
      setText("caseOverview", proj.overview);
      document.getElementById("caseVisual").innerHTML = getProjectVisualSvg(proj.visualType);
      document.getElementById("caseImpact").innerHTML = proj.impact.map((i) => `<li>${escapeHtml(i)}</li>`).join("");
      document.getElementById("caseTags").innerHTML = proj.tech.map((t) => `<span class="ed-tag">${escapeHtml(t)}</span>`).join("");
      document.getElementById("caseActions").innerHTML = proj.repoUrl
        ? `<a href="${escapeHtml(proj.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-lime interactive-target"><span class="btn-bg"></span><span class="btn-label">Open GitHub Repository ↗</span></a>`
        : `<span class="mono" style="color: #a996aa; font-size: 0.85rem;">Scheduled in upcoming 8-week cybersecurity build queue.</span>`;

      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    };
  }

  function bindCardInteractions() {
    document.querySelectorAll("[data-inspect]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.openCaseStudy(btn.getAttribute("data-inspect"));
      });
    });

    if (window.innerWidth > 820 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll(".ed-project-card, .pillar-card").forEach((card) => {
        card.addEventListener("mousemove", (e) => {
          const rect = card.getBoundingClientRect();
          const px = e.clientX - rect.left;
          const py = e.clientY - rect.top;
          card.style.setProperty("--mx", `${px}px`);
          card.style.setProperty("--my", `${py}px`);

          const x = px / rect.width - 0.5;
          const y = py / rect.height - 0.5;
          card.style.transform = `perspective(900px) rotateX(${(-y * 4.5).toFixed(2)}deg) rotateY(${(x * 4.5).toFixed(2)}deg) translateY(-5px)`;
        });
        card.addEventListener("mouseleave", () => {
          card.style.transform = "";
        });
      });
    }
  }

  function renderSkills() {
    const grid = document.getElementById("skillsGrid");
    if (!grid) return;

    grid.innerHTML = Object.entries(data.skills)
      .map(
        ([group, info], idx) => `
        <article class="pillar-card">
          <span class="pillar-num">0${idx + 1} /</span>
          <h3 class="pillar-title">${escapeHtml(group)}</h3>
          <p class="pillar-summary">${escapeHtml(info.summary)}</p>
          <div class="pillar-pills">
            ${info.items.map((skill) => `<span class="pillar-pill">${escapeHtml(skill)}</span>`).join("")}
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderJourney() {
    const expEl = document.getElementById("experienceList");
    if (expEl) {
      expEl.innerHTML = data.experience
        .map(
          (item) => `
          <article class="journey-card">
            <span class="journey-label">Experience • ${escapeHtml(item.period)}</span>
            <h3 class="journey-role">${escapeHtml(item.title)}</h3>
            <p class="journey-org">${escapeHtml(item.org)}</p>
            <p style="color: #a996aa; font-size: 0.95rem;">${escapeHtml(item.description)}</p>
            <ul class="journey-list">
              ${item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
          </article>
        `
        )
        .join("");
    }

    const eduEl = document.getElementById("educationList");
    if (eduEl) {
      eduEl.innerHTML = data.education
        .map(
          (edu) => `
          <article class="journey-card">
            <span class="journey-label">Education • ${escapeHtml(edu.period)} • ${escapeHtml(edu.score)}</span>
            <h3 class="journey-role">${escapeHtml(edu.degree)}</h3>
            <p class="journey-org">${escapeHtml(edu.institution)}</p>
            <ul class="journey-list">
              ${edu.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
          </article>
        `
        )
        .join("");
    }
  }

  function renderGoals() {
    const grid = document.getElementById("goalsGrid");
    if (!grid) return;

    const tracks = [
      { ...data.goals.primaryTrack, cls: "accent-lime", kickerCls: "kicker-lime" },
      { ...data.goals.secondaryTrack, cls: "accent-lilac", kickerCls: "kicker-lilac" }
    ];

    grid.innerHTML = tracks
      .map(
        (track) => `
        <article class="goal-card ${track.cls}">
          <span class="${track.kickerCls}">${escapeHtml(track.subtitle.toUpperCase())}</span>
          <h3 class="goal-title">${escapeHtml(track.title)}</h3>
          <ul class="goal-list">
            ${track.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
        </article>
      `
      )
      .join("");
  }

  function initAnimations() {
    const progressEl = document.getElementById("scrollProgress");
    if (progressEl) {
      window.addEventListener(
        "scroll",
        () => {
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
          progressEl.style.width = `${Math.min(100, Math.max(0, pct))}%`;
        },
        { passive: true }
      );
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const heroSection = document.getElementById("heroSection");
    const heroGlow = document.getElementById("heroGlow");
    if (heroSection && heroGlow) {
      heroSection.addEventListener("mousemove", (e) => {
        const rect = heroSection.getBoundingClientRect();
        heroGlow.style.left = `${e.clientX - rect.left}px`;
        heroGlow.style.top = `${e.clientY - rect.top}px`;
      });
    }

    document.querySelectorAll(".btn-pill").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - rect.left - rect.width / 2) * 0.22;
        const dy = (e.clientY - rect.top - rect.height / 2) * 0.22;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });

    if (typeof gsap === "undefined") return;
    if (typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }

    gsap.from(".reveal-hero", {
      y: 36,
      opacity: 0,
      duration: 0.85,
      stagger: 0.14,
      ease: "power3.out",
      clearProps: "transform"
    });

    const groups = [
      { container: "#metricsGrid", items: ".metric-item" },
      { container: "#skillsGrid", items: ".pillar-card" },
      { container: "#journey", items: ".journey-card" },
      { container: "#goalsGrid", items: ".goal-card" }
    ];

    groups.forEach(({ container, items }) => {
      const parent = document.querySelector(container);
      const targets = parent ? parent.querySelectorAll(items) : [];
      if (!parent || !targets.length) return;

      gsap.from(targets, {
        y: 36,
        opacity: 0,
        duration: 0.72,
        stagger: 0.11,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: parent,
          start: "top 84%",
          once: true
        }
      });
    });
  }

  function initTerminalModal() {
    const modal = document.getElementById("terminalModal");
    const openBtn = document.getElementById("openTerminalBtn");
    const closeBtn = document.getElementById("closeTerminalBtn");
    const backdrop = document.getElementById("terminalBackdrop");
    const form = document.getElementById("terminalForm");
    const input = document.getElementById("terminalInput");
    const output = document.getElementById("terminalOutput");
    const quickBtns = document.querySelectorAll(".cmd-chip");

    if (!modal || !form || !input || !output) return;

    const history = [];
    let histIdx = -1;
    let initialized = false;

    function appendLine(html, cls = "") {
      const div = document.createElement("div");
      div.className = `term-line ${cls}`.trim();
      div.innerHTML = html;
      output.appendChild(div);
      output.scrollTop = output.scrollHeight;
    }

    function runCommand(rawCmd) {
      const cmd = rawCmd.trim().toLowerCase();
      if (!cmd) return;

      history.unshift(rawCmd.trim());
      histIdx = -1;
      appendLine(`<span class="term-accent">navid@sys:~$</span> ${escapeHtml(rawCmd.trim())}`);

      switch (cmd) {
        case "help":
          appendLine(
            `Commands:\n` +
            `  <span class="term-cyan">whoami</span>      — Bio, degree & role\n` +
            `  <span class="term-cyan">experience</span>  — Infostack PM experience\n` +
            `  <span class="term-cyan">projects</span>    — GitHub & upcoming builds\n` +
            `  <span class="term-cyan">skills</span>      — Data, AI, PM & Cyber toolkit\n` +
            `  <span class="term-cyan">goals</span>       — DA career + Cyber roadmap\n` +
            `  <span class="term-cyan">clear</span>       — Clear output`
          );
          break;
        case "whoami":
          appendLine(
            `<span class="term-accent">${escapeHtml(data.profile.fullName)}</span> (@${escapeHtml(data.profile.handle)})\n` +
            `Role:     ${escapeHtml(data.profile.role)}\n` +
            `Edu:      B.Tech AI & Data Science (Aug 2026 • 7.0 CGPA)\n` +
            `Location: ${escapeHtml(data.profile.location)}`
          );
          break;
        case "experience":
          data.experience.forEach((e) => {
            appendLine(`<span class="term-accent">${escapeHtml(e.title)}</span> @ ${escapeHtml(e.org)}\n${escapeHtml(e.description)}`);
          });
          break;
        case "projects":
          data.projects.forEach((p, idx) => {
            appendLine(`<span class="term-cyan">[${idx + 1}] ${escapeHtml(p.title)}</span> (${escapeHtml(p.status)})\n    ${escapeHtml(p.tech.join(", "))}`);
          });
          break;
        case "skills":
          Object.entries(data.skills).forEach(([cat, info]) => {
            appendLine(`<span class="term-accent">${escapeHtml(cat)}:</span> ${escapeHtml(info.items.join(" • "))}`);
          });
          break;
        case "goals":
          appendLine(`<span class="term-accent">[Primary]</span> ${escapeHtml(data.goals.primaryTrack.title)}`);
          data.goals.primaryTrack.items.forEach((i) => appendLine(`  • ${escapeHtml(i)}`, "term-muted"));
          appendLine(`<span class="term-cyan">[Learning]</span> ${escapeHtml(data.goals.secondaryTrack.title)}`);
          data.goals.secondaryTrack.items.forEach((i) => appendLine(`  • ${escapeHtml(i)}`, "term-muted"));
          break;
        case "clear":
          output.innerHTML = "";
          break;
        default:
          appendLine(`Unknown command: ${escapeHtml(cmd)}. Try <span class="term-accent">help</span>.`, "term-muted");
      }
    }

    function openModal() {
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      if (!initialized) {
        initialized = true;
        appendLine(`Welcome to Naveed's interactive shell. Type <span class="term-accent">help</span> or click a chip below.`, "term-muted");
        runCommand("whoami");
      }
      setTimeout(() => input.focus(), 50);
    }

    function closeModal() {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }

    if (openBtn) openBtn.addEventListener("click", openModal);
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (backdrop) backdrop.addEventListener("click", closeModal);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      runCommand(input.value);
      input.value = "";
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp" && histIdx + 1 < history.length) {
        e.preventDefault();
        histIdx += 1;
        input.value = history[histIdx];
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (histIdx > 0) {
          histIdx -= 1;
          input.value = history[histIdx];
        } else {
          histIdx = -1;
          input.value = "";
        }
      }
    });

    quickBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        runCommand(btn.getAttribute("data-cmd"));
        input.focus();
      });
    });
  }

  function initSmoothNavigation() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const headerHeight = 76;

    function smoothScrollTo(targetY, duration = 850) {
      if (prefersReduced) {
        window.scrollTo(0, targetY);
        return;
      }

      const startY = window.scrollY;
      const diff = targetY - startY;
      const startTime = performance.now();

      function easeInOutQuart(t) {
        return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
      }

      function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        window.scrollTo(0, startY + diff * easeInOutQuart(progress));
        if (progress < 1) requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const href = anchor.getAttribute("href");
        if (!href || href === "#") return;
        const targetEl = document.querySelector(href);
        if (!targetEl) return;

        e.preventDefault();
        const rect = targetEl.getBoundingClientRect();
        const targetY = href === "#top" ? 0 : Math.max(0, rect.top + window.scrollY - headerHeight);
        smoothScrollTo(targetY, 880);

        if (href !== "#top") {
          targetEl.classList.remove("section-arrive");
          void targetEl.offsetWidth;
          targetEl.classList.add("section-arrive");
          setTimeout(() => targetEl.classList.remove("section-arrive"), 1150);
        }
      });
    });
  }

  function initAiCopilot() {
    const fab = document.getElementById("aiFabBtn");
    const drawer = document.getElementById("aiDrawer");
    const closeBtn = document.getElementById("closeAiBtn");
    const messages = document.getElementById("aiMessages");
    const form = document.getElementById("aiForm");
    const input = document.getElementById("aiInput");
    const chips = document.querySelectorAll(".ai-chip");

    if (!fab || !drawer || !messages || !form || !input) return;

    let welcomed = false;

    function resolveAnswer(q) {
      const s = q.toLowerCase();
      if (s.includes("infostack") || s.includes("pm") || s.includes("manager") || s.includes("experience")) {
        return {
          text: "Naveed is currently a Project Manager at Infostack Software Development Training and Research Centre in Solapur. He coordinates software delivery timelines, mentors trainees on Python/SQL/Web builds, and bridges technical execution with research goals.",
          link: "#journey",
          linkLabel: "View Experience →"
        };
      }
      if (s.includes("cyber") || s.includes("security") || s.includes("burp") || s.includes("owasp") || s.includes("roadmap")) {
        return {
          text: "While Naveed's primary career focus is Data Analytics, he is actively pursuing an 8-week (56-hour) Web App Penetration Testing roadmap—covering HTTP & Burp Suite, SQLi, XSS, IDOR, OWASP Juice Shop, and an upcoming Python Security Log Analyzer.",
          link: "#goals",
          linkLabel: "See Cyber Roadmap →"
        };
      }
      if (s.includes("ai") || s.includes("diabetes") || s.includes("pose") || s.includes("vision") || s.includes("cv")) {
        return {
          text: "On the AI & Engineering side, Naveed built an AI-Based Diabetes Risk Prediction system (B.Tech capstone) and a real-time Human Pose Estimation Project in Python for exercise posture tracking.",
          link: "#work",
          linkLabel: "Inspect Projects →"
        };
      }
      if (s.includes("data") || s.includes("da") || s.includes("sql") || s.includes("power") || s.includes("hire")) {
        return {
          text: "Naveed combines a B.Tech in AI & Data Science (7.0 CGPA, Aug 2026) with hands-on Python (Pandas, NumPy, Matplotlib), SQL, and Power BI dashboarding—plus real leadership experience as a PM at Infostack.",
          link: "#work",
          linkLabel: "Explore Data Work →"
        };
      }
      if (s.includes("cgpa") || s.includes("btech") || s.includes("college") || s.includes("edu")) {
        return {
          text: "Naveed completed his B.Tech in Artificial Intelligence & Data Science from N.K. Orchid College of Engineering & Technology, Solapur in August 2026 with a 7.0 CGPA.",
          link: "#journey",
          linkLabel: "View Education →"
        };
      }
      if (s.includes("contact") || s.includes("email") || s.includes("linkedin") || s.includes("github")) {
        return {
          text: `You can reach Naveed at ${data.profile.email}, check his code on GitHub (@Navid-Shaikh), or connect on LinkedIn.`,
          link: "#contact",
          linkLabel: "Go to Contact →"
        };
      }
      return {
        text: "Naveed Mohd Hanif Shaikh is a B.Tech AI & Data Science graduate (7.0 CGPA) and Project Manager at Infostack, building his career in Data Analytics while learning Cybersecurity. Ask me about his Infostack PM role, Power BI/SQL work, AI projects, or Cyber roadmap!",
        link: "#work",
        linkLabel: "Explore Selected Work →"
      };
    }

    function addUserMsg(text) {
      const div = document.createElement("div");
      div.className = "ai-msg ai-msg-user";
      div.textContent = text;
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
    }

    function streamBotMsg(reply) {
      const div = document.createElement("div");
      div.className = "ai-msg ai-msg-bot";
      const span = document.createElement("span");
      div.appendChild(span);
      messages.appendChild(div);

      const words = reply.text.split(" ");
      let i = 0;
      const timer = setInterval(() => {
        span.textContent += (i === 0 ? "" : " ") + words[i];
        i++;
        messages.scrollTop = messages.scrollHeight;
        if (i >= words.length) {
          clearInterval(timer);
          if (reply.link) {
            const a = document.createElement("a");
            a.className = "ai-action-link";
            a.href = reply.link;
            a.textContent = reply.linkLabel;
            a.addEventListener("click", () => {
              drawer.classList.remove("open");
              drawer.setAttribute("aria-hidden", "true");
            });
            div.appendChild(document.createElement("br"));
            div.appendChild(a);
            messages.scrollTop = messages.scrollHeight;
          }
        }
      }, 28);
    }

    function ask(query) {
      const q = query.trim();
      if (!q) return;
      addUserMsg(q);
      const reply = resolveAnswer(q);
      setTimeout(() => streamBotMsg(reply), 180);
    }

    fab.addEventListener("click", () => {
      const isOpen = drawer.classList.toggle("open");
      drawer.setAttribute("aria-hidden", String(!isOpen));
      if (isOpen && !welcomed) {
        welcomed = true;
        streamBotMsg({
          text: "Hi! I'm Naveed's AI Copilot. Ask me anything about his Data Analytics work, Infostack PM role, B.Tech AI & DS degree, or Cybersecurity roadmap."
        });
      }
      if (isOpen) setTimeout(() => input.focus(), 80);
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        drawer.classList.remove("open");
        drawer.setAttribute("aria-hidden", "true");
      });
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      ask(input.value);
      input.value = "";
    });

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        ask(chip.getAttribute("data-q"));
      });
    });
  }

  function initUIHelpers() {
    const navToggle = document.getElementById("navToggle");
    const navLinks = document.getElementById("navLinks");
    if (navToggle && navLinks) {
      navToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
      });
      navLinks.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          navLinks.classList.remove("open");
          navToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    const copyBtn = document.getElementById("copyEmailBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(data.profile.email);
          const original = copyBtn.innerHTML;
          copyBtn.textContent = "Copied to clipboard!";
          setTimeout(() => {
            copyBtn.innerHTML = original;
          }, 1800);
        } catch {
          window.location.href = `mailto:${data.profile.email}`;
        }
      });
    }
  }

  function initHeroStage() {
    const hero = document.getElementById("heroSection");
    const cards = Array.from(document.querySelectorAll("#stageCardsTrack .stage-card"));
    const line1 = document.getElementById("backdropLine1");
    const line2 = document.getElementById("backdropLine2");
    const traitsEl = document.getElementById("stageTraits");
    const prevBtn = document.getElementById("stagePrevBtn");
    const nextBtn = document.getElementById("stageNextBtn");
    const pauseBtn = document.getElementById("stagePauseBtn");

    if (!hero || !cards.length) return;

    const states = [
      { theme: "data", w1: "DATA", w2: "NOIR", traits: ["Python & Pandas", "SQL Queries", "Power BI"] },
      { theme: "pm", w1: "LEAD", w2: "SHIP", traits: ["Infostack PM", "Team Delivery", "Mentoring"] },
      { theme: "ai", w1: "AI &", w2: "VISION", traits: ["ML Models", "Pose Tracking", "7.0 CGPA"] },
      { theme: "cyber", w1: "CYBER", w2: "TRACK", traits: ["Burp Suite", "OWASP Top 10", "Nmap Labs"] }
    ];

    let active = 0;
    let paused = false;

    function updateStage() {
      const total = cards.length;
      cards.forEach((card, i) => {
        const diff = (i - active + total) % total;
        if (diff === 0) card.setAttribute("data-pos", "center");
        else if (diff === 1) card.setAttribute("data-pos", "right");
        else if (diff === total - 1) card.setAttribute("data-pos", "left");
        else card.setAttribute("data-pos", "back");
      });

      const st = states[active];
      hero.setAttribute("data-theme", st.theme);
      if (line1) line1.textContent = st.w1;
      if (line2) line2.textContent = st.w2;
      if (traitsEl) {
        traitsEl.innerHTML = st.traits.map((t) => `<span class="trait-chip">${escapeHtml(t)}</span>`).join("");
      }
    }

    function next() {
      active = (active + 1) % cards.length;
      updateStage();
    }

    function prev() {
      active = (active - 1 + cards.length) % cards.length;
      updateStage();
    }

    if (prevBtn) prevBtn.addEventListener("click", prev);
    if (nextBtn) nextBtn.addEventListener("click", next);
    if (pauseBtn) {
      pauseBtn.addEventListener("click", () => {
        paused = !paused;
        pauseBtn.textContent = paused ? "Play" : "Pause";
        pauseBtn.classList.toggle("active", paused);
      });
    }

    cards.forEach((card, i) => {
      card.addEventListener("click", () => {
        active = i;
        updateStage();
      });
    });

    // Touch-swipe on mobile without blocking vertical page scroll
    const track = document.getElementById("stageCardsTrack");
    if (track) {
      let startX = 0;
      let startY = 0;
      track.addEventListener(
        "touchstart",
        (e) => {
          startX = e.touches[0].clientX;
          startY = e.touches[0].clientY;
        },
        { passive: true }
      );
      track.addEventListener(
        "touchend",
        (e) => {
          const dx = e.changedTouches[0].clientX - startX;
          const dy = e.changedTouches[0].clientY - startY;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            if (dx < 0) next();
            else prev();
          }
        },
        { passive: true }
      );
    }

    updateStage();

    if (window.innerWidth > 768 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInterval(() => {
        if (!paused && !document.hidden) next();
      }, 3600);
    }
  }

  function initPlayground() {
    const tabs = document.querySelectorAll(".pg-tab");
    const pgData = document.getElementById("pgData");
    const pgCyber = document.getElementById("pgCyber");
    const chartEl = document.getElementById("pgChart");
    const insightEl = document.getElementById("pgInsight");
    const sqlBtns = document.querySelectorAll(".sql-btn");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        const mode = tab.getAttribute("data-pg");
        if (pgData && pgCyber) {
          pgData.classList.toggle("active", mode === "data");
          pgCyber.classList.toggle("active", mode === "cyber");
        }
      });
    });

    const datasets = {
      diabetes: {
        insight: "> 768 clinical rows queried • High-risk cohort flagged for early ML screening.",
        bars: [
          { label: "Low Risk Cohort", val: "420 rows", pct: 72 },
          { label: "Moderate Risk", val: "214 rows", pct: 48 },
          { label: "High Risk (Flagged)", val: "134 rows", pct: 32 }
        ]
      },
      skills: {
        insight: "> Core stack ranked by active project & Infostack PM deployment.",
        bars: [
          { label: "Python / Pandas / NumPy", val: "92%", pct: 92 },
          { label: "SQL & Power BI", val: "88%", pct: 88 },
          { label: "Project Management", val: "90%", pct: 90 },
          { label: "Cybersecurity (Learning)", val: "35%", pct: 35 }
        ]
      },
      cyber: {
        insight: "> 8-week (56-hour) practical roadmap • PortSwigger + OWASP Juice Shop.",
        bars: [
          { label: "W1–W2: HTTP & Burp Suite", val: "14 hrs", pct: 25 },
          { label: "W3–W5: SQLi, XSS & IDOR", val: "21 hrs", pct: 60 },
          { label: "W6–W8: Juice Shop & Report", val: "21 hrs", pct: 95 }
        ]
      }
    };

    function renderChart(key) {
      const ds = datasets[key];
      if (!ds || !chartEl) return;
      if (insightEl) insightEl.textContent = ds.insight;
      chartEl.innerHTML = ds.bars
        .map(
          (b) => `
          <div class="pg-bar-row">
            <div class="pg-bar-meta">
              <span>${escapeHtml(b.label)}</span>
              <span style="color: var(--amber-glow);">${escapeHtml(b.val)}</span>
            </div>
            <div class="pg-bar-track">
              <div class="pg-bar-fill" style="width: 0%;" data-pct="${b.pct}"></div>
            </div>
          </div>
        `
        )
        .join("");
      requestAnimationFrame(() => {
        chartEl.querySelectorAll(".pg-bar-fill").forEach((bar) => {
          bar.style.width = `${bar.getAttribute("data-pct")}%`;
        });
      });
    }

    sqlBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        sqlBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderChart(btn.getAttribute("data-query"));
      });
    });

    renderChart("diabetes");

    // Inline Cyber Shell
    const out = document.getElementById("inlineTermOutput");
    const form = document.getElementById("inlineTermForm");
    const inp = document.getElementById("inlineTermInput");
    const chips = document.querySelectorAll(".inline-cmd-chip");
    if (!out || !form || !inp) return;

    function addLine(html, cls = "") {
      const d = document.createElement("div");
      d.className = `term-line ${cls}`.trim();
      d.innerHTML = html;
      out.appendChild(d);
      out.scrollTop = out.scrollHeight;
    }

    function execInline(raw) {
      const cmd = raw.trim().toLowerCase();
      if (!cmd) return;
      addLine(`<span class="term-accent">navid@noir:~$</span> ${escapeHtml(raw.trim())}`);

      if (cmd === "whoami") {
        addLine(`${escapeHtml(data.profile.fullName)} • Project Manager @ Infostack • B.Tech AI & DS (7.0 CGPA)`);
      } else if (cmd === "nmap localhost") {
        addLine(
          `Starting Nmap 7.95 scan on 127.0.0.1...\n` +
          `PORT     STATE  SERVICE\n` +
          `80/tcp   <span class="term-accent">open</span>   python-data-analytics\n` +
          `443/tcp  <span class="term-accent">open</span>   infostack-pm-lead\n` +
          `8080/tcp <span class="term-cyan">open</span>   burp-learning-proxy`
        );
      } else if (cmd === "projects") {
        data.projects.forEach((p, i) => addLine(`[${i + 1}] ${escapeHtml(p.title)} (${escapeHtml(p.status)})`));
      } else if (cmd === "skills") {
        Object.entries(data.skills).forEach(([k, v]) => addLine(`<span class="term-cyan">${escapeHtml(k)}:</span> ${escapeHtml(v.items.join(", "))}`));
      } else if (cmd === "goals") {
        addLine(`Primary: ${escapeHtml(data.goals.primaryTrack.title)} | Next: ${escapeHtml(data.goals.secondaryTrack.title)}`);
      } else if (cmd === "clear") {
        out.innerHTML = "";
      } else {
        addLine(`Try: whoami, nmap localhost, projects, skills, goals, clear`, "term-muted");
      }
    }

    addLine(`Ready. Click a command or type <span class="term-accent">nmap localhost</span>`, "term-muted");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      execInline(inp.value);
      inp.value = "";
    });
    chips.forEach((c) => c.addEventListener("click", () => execInline(c.getAttribute("data-cmd"))));
  }

  function initXrayMode() {
    const btn = document.getElementById("xrayToggleBtn");
    const hudCursor = document.getElementById("hudCursor");
    const hudScroll = document.getElementById("hudScroll");
    const hudViewport = document.getElementById("hudViewport");
    if (!btn) return;

    function updateViewport() {
      if (hudViewport) hudViewport.textContent = `${window.innerWidth}x${window.innerHeight}`;
    }
    updateViewport();
    window.addEventListener("resize", updateViewport);

    window.addEventListener("mousemove", (e) => {
      if (hudCursor && document.body.classList.contains("xray-active")) {
        hudCursor.textContent = `${e.clientX}, ${e.clientY}`;
      }
    });

    window.addEventListener(
      "scroll",
      () => {
        if (hudScroll && document.body.classList.contains("xray-active")) {
          const h = document.documentElement.scrollHeight - window.innerHeight;
          const pct = h > 0 ? Math.round((window.scrollY / h) * 100) : 0;
          hudScroll.textContent = `${pct}%`;
        }
      },
      { passive: true }
    );

    btn.addEventListener("click", () => {
      const active = document.body.classList.toggle("xray-active");
      btn.classList.toggle("active", active);
      btn.textContent = active ? "⚡ X-RAY: ON" : "⚡ X-RAY";
      updateViewport();
    });
  }

  function initSkillConstellation() {
    const canvas = document.getElementById("skillGraphCanvas");
    const titleEl = document.getElementById("nodeTitle");
    const descEl = document.getElementById("nodeDesc");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;

    const nodeSpecs = [
      { id: "Python", group: "data", r: 28, desc: "Core language for Data Analytics (Pandas/NumPy), ML, CV & Security scripts." },
      { id: "SQL", group: "data", r: 24, desc: "Structured querying, joins, aggregations & raw data cleaning (MySQL)." },
      { id: "Power BI", group: "data", r: 24, desc: "Interactive KPI dashboards & executive visual storytelling." },
      { id: "Infostack PM", group: "pm", r: 27, desc: "Project Manager leading dev training, milestones & research delivery." },
      { id: "ML & AI", group: "ai", r: 24, desc: "B.Tech AI & DS foundation — classification, NLP & predictive modeling." },
      { id: "Comp. Vision", group: "ai", r: 22, desc: "Real-time Human Pose Estimation & posture tracking pipelines." },
      { id: "Burp Suite", group: "sec", r: 21, desc: "Web traffic interception & Repeater testing (8-week Cyber track)." },
      { id: "Nmap", group: "sec", r: 19, desc: "Network discovery & service enumeration for authorized labs." },
      { id: "OWASP", group: "sec", r: 20, desc: "SQLi, XSS, IDOR & OWASP Juice Shop security assessment track." }
    ];

    const edges = [
      [0, 1], [0, 2], [0, 4], [0, 5], [0, 6],
      [1, 2], [3, 0], [3, 2], [4, 5], [6, 7], [6, 8], [7, 8]
    ];

    let nodes = [];
    let selected = 0;
    let dragging = null;

    function initPositions() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
      const mobileScale = w < 520 ? 0.82 : 1;
      nodes = nodeSpecs.map((spec, i) => {
        const r = Math.round(spec.r * mobileScale);
        const angle = (i / nodeSpecs.length) * Math.PI * 2;
        const radX = Math.max(40, Math.min(w * 0.32, 220));
        const radY = Math.max(35, Math.min(h * 0.32, 95));
        return {
          ...spec,
          r,
          x: Math.max(r + 18, Math.min(w - r - 18, w / 2 + Math.cos(angle) * radX)),
          y: Math.max(r + 14, Math.min(h - r - 14, h / 2 + Math.sin(angle) * radY)),
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35
        };
      });
    }

    initPositions();
    window.addEventListener("resize", initPositions);

    function getPointerPos(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return { x: clientX - rect.left, y: clientY - rect.top };
    }

    function onDown(e) {
      const pos = getPointerPos(e);
      for (let i = nodes.length - 1; i >= 0; i--) {
        if (Math.hypot(nodes[i].x - pos.x, nodes[i].y - pos.y) <= nodes[i].r + 8) {
          dragging = nodes[i];
          selected = i;
          if (titleEl) titleEl.textContent = nodes[i].id;
          if (descEl) descEl.textContent = nodes[i].desc;
          break;
        }
      }
    }

    function onMove(e) {
      if (!dragging) return;
      if (e.cancelable) e.preventDefault();
      const pos = getPointerPos(e);
      dragging.x = Math.max(dragging.r, Math.min(w - dragging.r, pos.x));
      dragging.y = Math.max(dragging.r, Math.min(h - dragging.r, pos.y));
      dragging.vx = 0;
      dragging.vy = 0;
    }

    function onUp() {
      dragging = null;
    }

    canvas.addEventListener("mousedown", onDown);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    canvas.addEventListener("touchstart", onDown, { passive: true });
    canvas.addEventListener("touchmove", onMove, { passive: false });
    canvas.addEventListener("touchend", onUp);

    function colorFor(group) {
      if (group === "data") return "#e62e6b";
      if (group === "pm") return "#f28b66";
      if (group === "ai") return "#9d4edd";
      return "#6b7fd7";
    }

    function tick() {
      if (!document.hidden && nodes.length) {
        ctx.clearRect(0, 0, w, h);

        // Gentle repulsion & bounds
        for (let i = 0; i < nodes.length; i++) {
          const a = nodes[i];
          if (a !== dragging) {
            a.x += a.vx;
            a.y += a.vy;
            const padX = a.r + 18;
            const padY = a.r + 14;
            if (a.x < padX) { a.x = padX; a.vx = Math.abs(a.vx); }
            if (a.x > w - padX) { a.x = w - padX; a.vx = -Math.abs(a.vx); }
            if (a.y < padY) { a.y = padY; a.vy = Math.abs(a.vy); }
            if (a.y > h - padY) { a.y = h - padY; a.vy = -Math.abs(a.vy); }
          }
          for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy) || 1;
            const minDist = a.r + b.r + 36;
            if (dist < minDist) {
              const push = (minDist - dist) * 0.015;
              const nx = (dx / dist) * push;
              const ny = (dy / dist) * push;
              if (a !== dragging) { a.x -= nx; a.y -= ny; }
              if (b !== dragging) { b.x += nx; b.y += ny; }
            }
          }
        }

        // Draw edges
        edges.forEach(([i, j]) => {
          const a = nodes[i];
          const b = nodes[j];
          const isHot = i === selected || j === selected;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = isHot ? "rgba(242, 139, 102, 0.7)" : "rgba(246, 238, 242, 0.12)";
          ctx.lineWidth = isHot ? 1.8 : 1;
          ctx.stroke();
        });

        // Draw nodes
        nodes.forEach((n, idx) => {
          const isSel = idx === selected;
          const col = colorFor(n.group);
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fillStyle = isSel ? col : "#150e1d";
          ctx.fill();
          ctx.lineWidth = isSel ? 2.5 : 1.5;
          ctx.strokeStyle = col;
          ctx.stroke();

          ctx.fillStyle = isSel ? "#07050a" : "#f6eef2";
          ctx.font = "600 11px 'JetBrains Mono', monospace";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(n.id, n.x, n.y);
        });
      }
      requestAnimationFrame(tick);
    }
    tick();
  }

  renderProfile();
  renderMetrics();
  renderProjects();
  renderSkills();
  renderJourney();
  renderGoals();
  initProjectFilters();
  initCaseModal();
  initTerminalModal();
  initAiCopilot();
  initSmoothNavigation();
  initUIHelpers();
  initHeroCanvas();
  initCustomCursor();
  initHeroStage();
  initPlayground();
  initXrayMode();
  initSkillConstellation();

  runPreloader(() => {
    initAnimations();
  });
})();
