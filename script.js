(function () {
  const root = document.documentElement;
  const body = document.body;
  const reducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isDesktopPointer = () =>
    window.matchMedia &&
    window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;

  let motionPaused = reducedMotion;

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // =========================================================
  // 1. LCP-SAFE ARCHITECTURAL PRELOADER
  // =========================================================
  const preloader = document.getElementById("nxPreloader");
  const loaderPct = document.getElementById("nxLoaderPct");
  const loaderFill = document.getElementById("nxLoaderFill");

  function openPreloader() {
    if (!preloader || preloader.classList.contains("is-opening")) return;
    if (loaderPct) loaderPct.textContent = "100%";
    if (loaderFill) loaderFill.style.transform = "scaleX(1)";
    preloader.classList.add("is-opening");
    setTimeout(() => {
      preloader.classList.add("is-done");
    }, 410);
  }

  if (preloader && !reducedMotion) {
    const seen = sessionStorage.getItem("nx_seen") === "1";
    const sweepMs = seen ? 160 : 280;
    const start = performance.now();

    function stepLoader(now) {
      const p = Math.min(1, (now - start) / sweepMs);
      if (loaderPct) loaderPct.textContent = String(Math.round(p * 100)).padStart(2, "0") + "%";
      if (loaderFill) loaderFill.style.transform = "scaleX(" + p.toFixed(3) + ")";
      if (p < 1) {
        requestAnimationFrame(stepLoader);
      } else {
        sessionStorage.setItem("nx_seen", "1");
        openPreloader();
      }
    }
    requestAnimationFrame(stepLoader);
    setTimeout(openPreloader, 950);
  } else if (preloader) {
    preloader.classList.add("is-done");
  }

  window.addEventListener("pageshow", () => {
    if (preloader) {
      preloader.classList.add("is-opening", "is-done");
    }
  });

  // =========================================================
  // 2. TOAST + ONE-CLICK EMAIL COPY
  // =========================================================
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.copy || "sodharaj369@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast("COPIED // " + email);
      } catch {
        window.location.href = "mailto:" + email;
      }
    });
  }

  // =========================================================
  // 3. INTERACTIVE 3-LAYER VERIFICATION TERMINAL
  // =========================================================
  const scenarioBtns = document.querySelectorAll(".nx-scenario-btn");
  const termTitle = document.getElementById("termTitle");
  const termBody = document.getElementById("termBody");

  const scenarios = {
    payment: {
      title: "trace://payment-retry-audit",
      steps: [
        {
          layer: "[01 // CHECKOUT & RETRY FLOW]",
          detail: "Simulate gateway timeout during 3DS callback and execute controlled payment retry.",
        },
        {
          layer: "[02 // POSTMAN & SWAGGER REST]",
          detail: "Assert idempotency keys block duplicate debits; verify refund & settlement state transitions.",
        },
        {
          layer: "[03 // SQL SERVER RECONCILIATION]",
          detail: "Correlate transaction_id, net amount, and gateway status across ledger & audit tables.",
        },
        {
          layer: "[04 // AZURE APP INSIGHTS]",
          detail: "Confirm zero unhandled exceptions or orphaned retry jobs prior to release sign-off.",
        },
      ],
    },
    api: {
      title: "trace://integration-and-sql-sync",
      steps: [
        {
          layer: "[01 // 3RD-PARTY SYSTEM EXCHANGE]",
          detail: "Validate external webhooks, automated import/export file processing, and API contracts.",
        },
        {
          layer: "[02 // DATA MAPPING & DEDUPLICATION]",
          detail: "Verify record matching, config rules, boundary inputs, and duplicate record handling.",
        },
        {
          layer: "[03 // SQL SERVER INTEGRITY]",
          detail: "Query SQL Server directly to ensure persisted database state matches API payloads.",
        },
        {
          layer: "[04 // BROWSERSTACK CROSS-PLATFORM]",
          detail: "Confirm web & mobile UIs render synchronized backend truth across target browsers.",
        },
      ],
    },
    prod: {
      title: "trace://production-incident-rca",
      steps: [
        {
          layer: "[01 // APPLICATION INSIGHTS TELEMETRY]",
          detail: "Trace request IDs, dependency latencies, and API error payloads around incident timestamp.",
        },
        {
          layer: "[02 // DATA & REPRO CORRELATION]",
          detail: "Reconstruct failing payload and audit affected SQL Server records to isolate root cause.",
        },
        {
          layer: "[03 // REGRESSION SUITE UPDATE]",
          detail: "Codify edge case into structured API / Playwright / Appium regression checks.",
        },
        {
          layer: "[04 // AZURE DEVOPS RELEASE GATE]",
          detail: "Validate deployment pipeline and post-deploy smoke checks before production rollout.",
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
      const row = document.createElement("div");
      row.className = "nx-trace-row";

      const l = document.createElement("span");
      l.className = "nx-trace-layer";
      l.textContent = step.layer;

      const d = document.createElement("span");
      d.className = "nx-trace-detail";
      d.textContent = step.detail;

      row.append(l, d);
      termBody.appendChild(row);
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

  // =========================================================
  // 4. GPU CURSOR, RETICLE TILT, MAGNETIC CTA & SPECULAR CARDS
  // =========================================================
  const cursorAura = document.getElementById("nxCursorAura");
  const cursorRing = document.getElementById("nxCursorRing");
  const reticlePanel = document.getElementById("nxReticlePanel");
  const coordReadout = document.getElementById("nxCoordReadout");

  let targetX = -200;
  let targetY = -200;
  let ringX = -200;
  let ringY = -200;
  let auraX = -200;
  let auraY = -200;
  let cursorRaf = 0;

  function tickCursor() {
    ringX += (targetX - ringX) * 0.36;
    ringY += (targetY - ringY) * 0.36;
    auraX += (targetX - auraX) * 0.14;
    auraY += (targetY - auraY) * 0.14;

    if (cursorRing) {
      cursorRing.style.transform =
        "translate3d(" + ringX.toFixed(1) + "px," + ringY.toFixed(1) + "px,0)";
    }
    if (cursorAura) {
      cursorAura.style.transform =
        "translate3d(" + auraX.toFixed(1) + "px," + auraY.toFixed(1) + "px,0)";
    }

    const settled =
      Math.abs(targetX - ringX) < 0.2 &&
      Math.abs(targetY - ringY) < 0.2 &&
      Math.abs(targetX - auraX) < 0.2 &&
      Math.abs(targetY - auraY) < 0.2;

    if (!settled && !motionPaused) {
      cursorRaf = requestAnimationFrame(tickCursor);
    } else {
      cursorRaf = 0;
    }
  }

  if (isDesktopPointer() && !reducedMotion) {
    window.addEventListener(
      "pointermove",
      (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        body.classList.add("cursor-active");
        if (!motionPaused && !cursorRaf) {
          cursorRaf = requestAnimationFrame(tickCursor);
        }

        if (coordReadout) {
          coordReadout.textContent =
            "X: " +
            String(Math.round(e.clientX)).padStart(3, "0") +
            " · Y: " +
            String(Math.round(e.clientY)).padStart(3, "0");
        }
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      body.classList.remove("cursor-active");
    });

    document.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("mouseenter", () => body.classList.add("cursor-hover"));
      el.addEventListener("mouseleave", () => body.classList.remove("cursor-hover"));
    });

    // Specular card sheen
    document.querySelectorAll(".nx-specular").forEach((card) => {
      card.addEventListener(
        "pointermove",
        (e) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--mx", e.clientX - r.left + "px");
          card.style.setProperty("--my", e.clientY - r.top + "px");
        },
        { passive: true }
      );
    });

    // Magnetic CTA pull (clamped ±6px / ±5px)
    document.querySelectorAll(".nx-magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        if (motionPaused) return;
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 6;
        const dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 5;
        btn.style.setProperty("--mag-x", Math.max(-6, Math.min(6, dx)).toFixed(2) + "px");
        btn.style.setProperty("--mag-y", Math.max(-5, Math.min(5, dy)).toFixed(2) + "px");
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.setProperty("--mag-x", "0px");
        btn.style.setProperty("--mag-y", "0px");
      });
    });

    // Reticle 3D tilt
    if (reticlePanel) {
      reticlePanel.addEventListener("pointermove", (e) => {
        if (motionPaused) return;
        const r = reticlePanel.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        reticlePanel.style.setProperty("--tilt-x", (-ny * 6).toFixed(2) + "deg");
        reticlePanel.style.setProperty("--tilt-y", (nx * 6).toFixed(2) + "deg");
      });
      reticlePanel.addEventListener("mouseleave", () => {
        reticlePanel.style.setProperty("--tilt-x", "0deg");
        reticlePanel.style.setProperty("--tilt-y", "0deg");
      });
    }
  }

  // =========================================================
  // 5. SCROLL CHOREOGRAPHY (STICKY HERO, TRACK, SPLIT DOORS, HUD)
  // =========================================================
  const header = document.getElementById("nxHeader");
  const heroStage = document.getElementById("chapter-hero");
  const heroSticky = document.getElementById("nxHeroSticky");
  const casesSection = document.getElementById("chapter-cases");
  const trackStage = document.getElementById("chapter-builds");
  const trackEl = document.getElementById("nxTrack");
  const splitStage = document.getElementById("chapter-background");
  const chapters = Array.from(document.querySelectorAll(".nx-chapter"));
  const navLinks = Array.from(document.querySelectorAll(".nx-nav-link"));
  const hudCounter = document.getElementById("nxHudCounter");
  const hudLabel = document.getElementById("nxHudLabel");
  const hudTicks = document.getElementById("nxHudTicks");
  const motionToggle = document.getElementById("nxMotionToggle");
  const trackPrev = document.getElementById("trackPrev");
  const trackNext = document.getElementById("trackNext");

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  function safeWordTrim(text, maxLen) {
    const clean = String(text || "").trim();
    if (clean.length <= maxLen) return clean;
    const trimmed = clean.slice(0, maxLen).replace(/\s+\S*$/, "");
    return trimmed || clean.slice(0, maxLen);
  }

  // Build Chapter HUD Ticks
  const tickBtns = [];
  if (hudTicks && chapters.length) {
    chapters.forEach((ch, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nx-hud-tick" + (idx === 0 ? " active" : "");
      btn.setAttribute("aria-label", "Jump to " + (ch.dataset.label || "section"));
      btn.addEventListener("click", () => {
        if (idx === 0) {
          window.scrollTo({ top: 0, behavior: motionPaused ? "auto" : "smooth" });
        } else {
          ch.scrollIntoView({ behavior: motionPaused ? "auto" : "smooth" });
        }
      });
      hudTicks.appendChild(btn);
      tickBtns.push(btn);
    });
  }

  // Compute Horizontal Track Travel (--h-travel)
  function computeTrackTravel() {
    if (!trackEl) return;
    const cards = trackEl.querySelectorAll(".nx-track-card");
    if (!cards.length) return;
    const lastCard = cards[cards.length - 1];
    const trackRect = trackEl.getBoundingClientRect();
    const lastRect = lastCard.getBoundingClientRect();
    const padLeft = parseFloat(getComputedStyle(trackEl).paddingLeft) || 28;
    const travel = Math.max(0, lastRect.right - trackRect.left - (window.innerWidth - padLeft) + 28);
    root.style.setProperty("--h-travel", travel.toFixed(1) + "px");
  }

  window.addEventListener("load", computeTrackTravel);
  window.addEventListener("resize", computeTrackTravel);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(computeTrackTravel);
  }

  // Track Arrow Buttons
  function scrollTrackBy(dir) {
    if (!trackStage) return;
    if (window.innerWidth < 1024) {
      const vp = trackStage.querySelector(".nx-track-viewport");
      if (vp) vp.scrollBy({ left: dir * 320, behavior: "smooth" });
      return;
    }
    const maxScroll = Math.max(1, trackStage.offsetHeight - window.innerHeight);
    window.scrollBy({ top: dir * (maxScroll * 0.24), behavior: "smooth" });
  }

  if (trackPrev) trackPrev.addEventListener("click", () => scrollTrackBy(-1));
  if (trackNext) trackNext.addEventListener("click", () => scrollTrackBy(1));

  // Horizontal Wheel deltaX support when inside track stage
  if (trackStage) {
    trackStage.addEventListener(
      "wheel",
      (e) => {
        if (window.innerWidth < 1024 || motionPaused) return;
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
          e.preventDefault();
          window.scrollBy(0, e.deltaX);
        }
      },
      { passive: false }
    );
  }

  // Scroll Update Loop
  let lastScrollY = window.scrollY;
  let scrollRaf = 0;

  function updateScrollEffects() {
    scrollRaf = 0;
    const y = window.scrollY;
    const vh = window.innerHeight || 800;
    const isDesktop = window.innerWidth >= 1024;

    // 1. Smart Auto-Hide Header
    if (header) {
      if (isDesktop && y > 140 && y > lastScrollY + 4) {
        header.classList.add("is-hidden");
      } else if (y < lastScrollY - 2 || y <= 140) {
        header.classList.remove("is-hidden");
      }
    }
    lastScrollY = y;

    // 2. Sticky Hero Recede (scale 1 -> 0.88, brightness 1 -> 0.42)
    if (heroSticky && heroStage && casesSection && isDesktop && !motionPaused) {
      const casesTop = casesSection.getBoundingClientRect().top;
      const pHero = clamp01((vh - casesTop) / vh);
      const scale = 1 - pHero * 0.12;
      const bright = 1 - pHero * 0.58;
      heroSticky.style.transform = "scale(" + scale.toFixed(4) + ")";
      heroSticky.style.filter = "brightness(" + bright.toFixed(3) + ")";
    } else if (heroSticky) {
      heroSticky.style.transform = "";
      heroSticky.style.filter = "";
    }

    // 3. Pinned Horizontal Track Progress (--p-track finishes at 88%)
    if (trackStage && isDesktop) {
      const rect = trackStage.getBoundingClientRect();
      const total = Math.max(1, trackStage.offsetHeight - vh);
      const raw = clamp01(-rect.top / total);
      const pTrack = clamp01(raw / 0.88);
      root.style.setProperty("--p-track", pTrack.toFixed(4));
    } else {
      root.style.setProperty("--p-track", "0");
    }

    // 4. Twin Split-Door Curtain (58% -> 8% viewport)
    if (splitStage && isDesktop && !motionPaused) {
      const rect = splitStage.getBoundingClientRect();
      const pDoors = clamp01((vh * 0.58 - rect.top) / (vh * 0.5));
      root.style.setProperty("--p-doors", pDoors.toFixed(4));
    } else {
      root.style.setProperty("--p-doors", "1");
    }

    // 5. Chapter Telemetry HUD & Active Nav (Forward DOM order)
    let activeIdx = 0;
    chapters.forEach((ch, idx) => {
      const r = ch.getBoundingClientRect();
      if (r.top <= vh * 0.48) activeIdx = idx;
    });

    const activeCh = chapters[activeIdx];
    if (activeCh) {
      if (hudCounter) {
        hudCounter.textContent =
          String(activeIdx + 1).padStart(2, "0") +
          " / " +
          String(chapters.length).padStart(2, "0");
      }
      if (hudLabel) {
        hudLabel.textContent = safeWordTrim(activeCh.dataset.label || "Overview", 16);
      }
      tickBtns.forEach((t, i) => t.classList.toggle("active", i === activeIdx));

      const activeId = activeCh.getAttribute("id");
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + activeId);
      });
    }

    // 6. Sweep Masked Clip-Path Wipes on Scroll
    sweepWipes();
  }

  function requestScrollTick() {
    if (!scrollRaf) {
      scrollRaf = requestAnimationFrame(updateScrollEffects);
    }
  }

  window.addEventListener("scroll", requestScrollTick, { passive: true });
  window.addEventListener("resize", requestScrollTick, { passive: true });

  // =========================================================
  // 6. MASKED CLIP-PATH WIPES (threshold: 0 + bounding-box sweep)
  // =========================================================
  const wipeEls = Array.from(document.querySelectorAll(".nx-wipe"));

  function sweepWipes() {
    const vh = window.innerHeight || 800;
    wipeEls.forEach((el) => {
      if (el.classList.contains("is-revealed")) return;
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.94 && r.bottom > 0) {
        el.classList.add("is-revealed");
      }
    });
  }

  if (!reducedMotion && wipeEls.length) {
    body.classList.add("js-motion");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0 }
      );
      wipeEls.forEach((el) => io.observe(el));
    } else {
      wipeEls.forEach((el) => el.classList.add("is-revealed"));
    }
    sweepWipes();
  }

  // =========================================================
  // 7. KPI METRIC COUNT-UP (tabular-nums, SEO HTML preserved)
  // =========================================================
  const kpiVals = document.querySelectorAll(".nx-kpi-val[data-count]");
  if (!reducedMotion && "IntersectionObserver" in window && kpiVals.length) {
    const kpiIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          kpiIo.unobserve(el);
          const target = parseFloat(el.dataset.count || "0");
          const decimals = parseInt(el.dataset.decimals || "0", 10);
          const suffix = el.dataset.suffix || "";
          const start = performance.now();
          const dur = 650;

          function stepCount(now) {
            const t = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - t, 3);
            const val = (target * eased).toFixed(decimals);
            el.textContent = val + suffix;
            if (t < 1) {
              requestAnimationFrame(stepCount);
            } else {
              el.textContent = target.toFixed(decimals) + suffix;
            }
          }
          requestAnimationFrame(stepCount);
        });
      },
      { threshold: 0.2 }
    );
    kpiVals.forEach((el) => kpiIo.observe(el));
  }

  // =========================================================
  // 8. MOTION TOGGLE IN HUD
  // =========================================================
  function syncMotionState() {
    body.classList.toggle("motion-paused", motionPaused);
    if (motionToggle) {
      motionToggle.textContent = motionPaused ? "MOTION: PAUSED" : "MOTION: ON";
    }
    updateScrollEffects();
  }

  if (motionToggle) {
    motionToggle.addEventListener("click", () => {
      motionPaused = !motionPaused;
      syncMotionState();
    });
  }

  syncMotionState();
})();
