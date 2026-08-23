/* ══════════════════════════════════════════════════════════════
   ENGINE — Render (DOM helpers, views, sidebar, step)
   ══════════════════════════════════════════════════════════════ */
"use strict";

// ─────────────────────────────────────────────
//  DOM HELPERS
// ─────────────────────────────────────────────
const $ = (id) => document.getElementById(id);
const show = (el) => el.classList.remove("hidden");
const hide = (el) => el.classList.add("hidden");

function showView(name) {
  document
    .querySelectorAll(".view")
    .forEach((v) => v.classList.remove("active"));
  const v = name === "welcome" ? $("viewWelcome") : $("viewLearn");
  v.classList.add("active");
}

// ─────────────────────────────────────────────
//  SIDEBAR RENDER
// ─────────────────────────────────────────────
function renderSidebar() {
  const nav = $("sidebarNav");
  nav.innerHTML = "";
  MODULES.forEach((mod) => {
    const pct = getModProgress(mod);
    const done = pct === 100;
    const active = state.currentModule?.id === mod.id;
    const item = document.createElement("div");
    item.className = `mod-nav-item${active ? " active" : ""}${done ? " completed" : ""}`;
    item.innerHTML = `
      <span class="mod-nav-icon">${mod.icon}</span>
      <span class="mod-nav-label">${mod.title}</span>
      <span class="mod-nav-check">✓</span>
      <div class="mod-nav-mini-bar"><div class="mod-nav-mini-fill" style="width:${pct}%"></div></div>
    `;
    item.addEventListener("click", () => {
      openModule(mod);
      closeSidebar();
    });
    nav.appendChild(item);
  });
}

// ─────────────────────────────────────────────
//  WELCOME RENDER
// ─────────────────────────────────────────────
function renderWelcome() {
  const { totalSteps, doneSteps, totalQuiz, doneQuiz, pct } = globalStats();
  $("hTotalSteps").textContent = totalSteps;
  $("hTotalQuiz").textContent = totalQuiz;
  $("hDone").textContent = pct + " %";
  $("globalPct").textContent = pct + " %";
  $("globalFill").style.width = pct + "%";
  $("globalStepsTxt").textContent =
    `${doneSteps} / ${totalSteps} pasos completados`;

  const grid = $("modsGrid");
  grid.innerHTML = "";
  MODULES.forEach((mod, idx) => {
    const pctMod = Math.round(getModProgress(mod));
    const card = document.createElement("div");
    card.className = "mod-card";
    card.style.setProperty("--card-color", mod.color);
    card.innerHTML = `
      <div class="mod-card-head">
        <div class="mod-card-icon">${mod.icon}</div>
        <div class="mod-card-meta">
          <div class="mod-card-num">Módulo ${String(idx + 1).padStart(2, "0")}</div>
          <div class="mod-card-title">${mod.title}</div>
        </div>
      </div>
      <p class="mod-card-desc">${mod.desc}</p>
      <div class="mod-card-footer">
        <div class="mod-card-progress">
          <div class="mcp-track"><div class="mcp-fill" style="width:${pctMod}%"></div></div>
          <span class="mcp-pct">${pctMod}%</span>
        </div>
        <span class="mod-card-badge">${mod.steps.length} pasos</span>
      </div>
    `;
    card.addEventListener("click", () => openModule(mod));
    grid.appendChild(card);
  });
}

// ─────────────────────────────────────────────
//  MODULE / STEP NAVIGATION
// ─────────────────────────────────────────────
function openModule(mod, stepIdx = 0) {
  state.currentModule = mod;
  state.currentStep = stepIdx;
  showView("learn");
  renderLearnHeader();
  renderStep();
  renderSidebar();
}

function renderLearnHeader() {
  const mod = state.currentModule;
  $("bcMod").textContent = mod.title;
}

function renderStep() {
  const mod = state.currentModule;
  const step = mod.steps[state.currentStep];
  const total = mod.steps.length;
  const idx = state.currentStep;

  $("bcStep").textContent = step.title;
  $("learnTitle").textContent = step.title;
  $("stepNum").textContent = `${idx + 1} / ${total}`;
  $("stepFill").style.width = ((idx + 1) / total) * 100 + "%";

  // Render content
  const body = $("learnBody");
  body.innerHTML = step.html();
  applyTooltips(body);
  window.scrollTo({ top: 0, behavior: "instant" });

  // Init symbol tabs (used in componentes / despliegue modules)
  body.querySelectorAll(".sym-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.closest(".sym-tabs");
      group
        .querySelectorAll(".sym-tab-btn")
        .forEach((b) => b.classList.remove("active"));
      group
        .querySelectorAll(".sym-tab-panel")
        .forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      group
        .querySelector(`.sym-tab-panel[data-tab="${btn.dataset.tab}"]`)
        .classList.add("active");
    });
  });

  // Attach quiz trigger if step has quiz
  if (step.quiz) {
    const quizDone = state.quizAnswers[`${mod.id}-${idx}`] !== undefined;
    const trigger = document.createElement("button");
    trigger.className = `quiz-trigger${quizDone ? " done" : ""}`;
    trigger.setAttribute("aria-label", "Abrir quiz de verificación");
    trigger.innerHTML = `
      <div class="qt-left">
        <div class="qt-icon">${quizDone ? "✅" : "🎯"}</div>
        <div class="qt-text">
          <strong>${quizDone ? "¡Quiz completado!" : "Verificar comprensión"}</strong>
          <small>${quizDone ? "Haz clic para repasar" : "Responde la pregunta antes de continuar"}</small>
        </div>
      </div>
      <span class="qt-arrow">→</span>
    `;
    trigger.addEventListener("click", () => openQuiz(mod, idx));
    body.querySelector(".step-content").appendChild(trigger);
  }

  // Dots
  const dots = $("stepDots");
  dots.innerHTML = "";
  mod.steps.forEach((_, i) => {
    const d = document.createElement("div");
    const done = isStepDone(mod.id, i);
    d.className = `s-dot${i === idx ? " current" : ""}${done ? " done" : ""}`;
    d.setAttribute("aria-label", `Paso ${i + 1}`);
    d.addEventListener("click", () => {
      state.currentStep = i;
      renderStep();
    });
    dots.appendChild(d);
  });

  // Prev/Next
  const prev = $("btnPrev");
  const next = $("btnNext");
  prev.disabled = idx === 0;
  if (idx === total - 1) {
    next.textContent = "Finalizar Módulo ✓";
  } else {
    next.textContent = "Siguiente →";
  }
}

// ─────────────────────────────────────────────
//  MOBILE SIDEBAR
// ─────────────────────────────────────────────
function openSidebar() {
  $("sidebar").classList.add("open");
  $("overlay").classList.add("visible");
  $("hamburger").classList.add("open");
}

function closeSidebar() {
  $("sidebar").classList.remove("open");
  $("overlay").classList.remove("visible");
  $("hamburger").classList.remove("open");
}

// ─────────────────────────────────────────────
//  FIRST INCOMPLETE STEP
// ─────────────────────────────────────────────
function findFirstIncomplete() {
  for (const mod of MODULES) {
    for (let i = 0; i < mod.steps.length; i++) {
      if (!isStepDone(mod.id, i)) return { mod, stepIdx: i };
    }
  }
  return { mod: MODULES[0], stepIdx: 0 };
}
