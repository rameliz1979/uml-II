/* ══════════════════════════════════════════════════════════════
   ENGINE — Events & App Init
   ══════════════════════════════════════════════════════════════ */
"use strict";

function init() {
  loadState();
  renderWelcome();
  renderSidebar();

  /* ── Welcome buttons ── */
  $("btnStart").addEventListener("click", () => openModule(MODULES[0], 0));
  $("btnContinue").addEventListener("click", () => {
    const { mod, stepIdx } = findFirstIncomplete();
    openModule(mod, stepIdx);
  });

  /* ── Back button ── */
  $("btnBack").addEventListener("click", () => {
    if (state.currentModule)
      markStepDone(state.currentModule.id, state.currentStep);
    showView("welcome");
    renderWelcome();
    state.currentModule = null;
    renderSidebar();
  });

  /* ── Prev / Next ── */
  $("btnPrev").addEventListener("click", () => {
    if (state.currentStep > 0) {
      markStepDone(state.currentModule.id, state.currentStep);
      state.currentStep--;
      renderStep();
      renderSidebar();
    }
  });

  $("btnNext").addEventListener("click", () => {
    const mod = state.currentModule;
    markStepDone(mod.id, state.currentStep);
    if (state.currentStep < mod.steps.length - 1) {
      state.currentStep++;
      renderStep();
      renderSidebar();
    } else {
      finishModule();
    }
  });

  /* ── Quiz controls ── */
  $("btnVerify").addEventListener("click", verifyQuiz);
  $("btnContinueQ").addEventListener("click", closeQuiz);
  $("btnCloseQuiz").addEventListener("click", closeQuiz);
  $("quizBd").addEventListener("click", (e) => {
    if (e.target === $("quizBd")) closeQuiz();
  });

  /* ── Complete modal ── */
  $("btnCompleteHome").addEventListener("click", () => {
    hide($("completeBd"));
    document.body.style.overflow = "";
    showView("welcome");
    renderWelcome();
    state.currentModule = null;
    renderSidebar();
  });

  /* ── Reset ── */
  $("btnReset").addEventListener("click", () => {
    if (
      !confirm("¿Reiniciar todo el progreso? Esta acción no se puede deshacer.")
    )
      return;
    state.progress = {};
    state.quizAnswers = {};
    saveState();
    renderWelcome();
    renderSidebar();
    if (state.currentModule) renderStep();
  });

  /* ── Hamburger / Overlay ── */
  $("hamburger").addEventListener("click", () => {
    $("sidebar").classList.contains("open") ? closeSidebar() : openSidebar();
  });
  $("overlay").addEventListener("click", closeSidebar);

  /* ── Keyboard accessibility ── */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!$("quizBd").classList.contains("hidden")) closeQuiz();
      if (!$("completeBd").classList.contains("hidden")) {
        hide($("completeBd"));
        document.body.style.overflow = "";
      }
    }
    if (!$("viewLearn").classList.contains("active")) return;
    if (e.key === "ArrowRight") $("btnNext").click();
    if (e.key === "ArrowLeft" && !$("btnPrev").disabled) $("btnPrev").click();
  });
}

document.addEventListener("DOMContentLoaded", init);
