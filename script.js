(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const toastEl = document.getElementById("toast");
  const yearEl = document.getElementById("year");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const buildCards = document.querySelectorAll(".build-card");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const scenarioBtns = document.querySelectorAll(".scenario-btn");
  const termTitle = document.getElementById("termTitle");
  const termBody = document.getElementById("termBody");

  root.classList.add("js-ready");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Theme initialization
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") {
    root.setAttribute("data-theme", "light");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isLight = root.getAttribute("data-theme") === "light";
      const next = isLight ? "dark" : "light";
      if (next === "light") {
        root.setAttribute("data-theme", "light");
      } else {
        root.removeAttribute("data-theme");
      }
      localStorage.setItem("theme", next);
    });
  }

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2200);
  }

  // One-click copy email
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const value = copyEmailBtn.dataset.copy || "sodharaj369@gmail.com";
      try {
        await navigator.clipboard.writeText(value);
        showToast("Copied email: " + value);
      } catch {
        window.location.href = "mailto:" + value;
      }
    });
  }

  // Interactive Verification Trace Scenarios
  const scenarios = {
    payment: {
      title: "trace://payment-retry-audit",
      steps: [
        {
          layer: "[01 · UI & Checkout Flow]",
          detail: "Simulate interrupted network during 3DS / gateway callback and trigger controlled retry.",
        },
        {
          layer: "[02 · REST API (Postman / Swagger)]",
          detail: "Verify idempotency key prevents duplicate charge; assert status transitions & refund rules.",
        },
        {
          layer: "[03 · SQL Server Ledger]",
          detail: "Correlate transaction_id, settlement amount, and refund status across ledger & audit tables.",
        },
        {
          layer: "[04 · Azure App Insights]",
          detail: "Confirm zero unhandled exceptions or orphaned retry jobs before release sign-off.",
        },
      ],
    },
    api: {
      title: "trace://integration-and-sql-sync",
      steps: [
        {
          layer: "[01 · External System Exchange]",
          detail: "Validate third-party webhooks, file import/export pipelines, and Swagger/Postman contracts.",
        },
        {
          layer: "[02 · Data Mapping & Dedup Rules]",
          detail: "Test record matching, configuration flags, boundary inputs, and duplicate record handling.",
        },
        {
          layer: "[03 · SQL Server Integrity Check]",
          detail: "Query SQL Server directly to ensure synced records match API payloads with zero orphaned rows.",
        },
        {
          layer: "[04 · Cross-Platform UI Sync]",
          detail: "Verify web & mobile views on BrowserStack reflect final backend state consistently.",
        },
      ],
    },
    prod: {
      title: "trace://production-incident-rca",
      steps: [
        {
          layer: "[01 · Telemetry Triage]",
          detail: "Query Azure Application Insights logs, dependency failures, and exception timestamps.",
        },
        {
          layer: "[02 · Minimal Repro & Data Check]",
          detail: "Reconstruct exact request payload and inspect affected SQL records for root cause.",
        },
        {
          layer: "[03 · Regression Guardrail]",
          detail: "Convert root cause into repeatable API / Playwright / Appium test cases.",
        },
        {
          layer: "[04 · Azure DevOps Release Gate]",
          detail: "Validate deployment pipeline and smoke checks in staging before production rollout.",
        },
      ],
    },
  };

  function renderScenario(key) {
    const data = scenarios[key] || scenarios.payment;
    if (termTitle) termTitle.textContent = data.title;
    if (!termBody) return;

    termBody.replaceChildren();
    data.steps.forEach((step) => {
      const box = document.createElement("div");
      box.className = "trace-step";

      const layer = document.createElement("span");
      layer.className = "trace-layer";
      layer.textContent = step.layer;

      const detail = document.createElement("span");
      detail.className = "trace-detail";
      detail.textContent = step.detail;

      box.append(layer, detail);
      termBody.appendChild(box);
    });
  }

  renderScenario("payment");

  scenarioBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      scenarioBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderScenario(btn.dataset.scenario || "payment");
    });
  });

  // Builder Lab category filters
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      buildCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
        if (match) card.classList.add("in-view");
      });
    });
  });

  // Mouse spotlight glow on cards
  document.querySelectorAll(".spotlight").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - rect.left + "px");
      card.style.setProperty("--my", e.clientY - rect.top + "px");
    });
  });

  // Scroll-reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  // Active nav highlighting
  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === "#" + id);
            });
          }
        });
      },
      { threshold: 0.25, rootMargin: "-20% 0px -55% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }
})();
