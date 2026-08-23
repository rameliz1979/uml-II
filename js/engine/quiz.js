/* ══════════════════════════════════════════════════════════════
   ENGINE — Quiz & Module Completion
   ══════════════════════════════════════════════════════════════ */
"use strict";

// ─────────────────────────────────────────────
//  QUIZ
// ─────────────────────────────────────────────
let quizState = { modId: null, stepIdx: null, selected: null, locked: false };

function openQuiz(mod, stepIdx) {
  const step = mod.steps[stepIdx];
  const q = step.quiz;
  quizState = { modId: mod.id, stepIdx, selected: null, locked: false };

  $("quizQ").textContent = q.q;
  const opts = $("quizOpts");
  opts.innerHTML = "";
  const letters = ["A", "B", "C", "D"];
  q.opts.forEach((opt, i) => {
    const li = document.createElement("li");
    li.className = "quiz-opt";
    li.setAttribute("role", "radio");
    li.setAttribute("aria-checked", "false");
    li.dataset.i = i;
    li.innerHTML = `<span class="opt-letter">${letters[i]}</span><span>${opt}</span>`;
    li.addEventListener("click", () => selectOpt(li, i));
    opts.appendChild(li);
  });

  hide($("quizFb"));
  $("quizFb").className = "quiz-fb hidden";
  show($("btnVerify"));
  hide($("btnContinueQ"));

  show($("quizBd"));
  document.body.style.overflow = "hidden";
}

function selectOpt(el, idx) {
  if (quizState.locked) return;
  document.querySelectorAll(".quiz-opt").forEach((o) => {
    o.classList.remove("selected");
    o.setAttribute("aria-checked", "false");
  });
  el.classList.add("selected");
  el.setAttribute("aria-checked", "true");
  quizState.selected = idx;
}

function verifyQuiz() {
  if (quizState.selected === null) return;
  const mod = state.currentModule;
  const step = mod.steps[quizState.stepIdx];
  const correct = quizState.selected === step.quiz.ans;
  quizState.locked = true;

  document.querySelectorAll(".quiz-opt").forEach((o, i) => {
    o.classList.add("locked");
    if (i === step.quiz.ans) o.classList.add("correct");
    else if (i === quizState.selected && !correct) o.classList.add("wrong");
  });

  const fb = $("quizFb");
  fb.className = `quiz-fb ${correct ? "correct-fb" : "wrong-fb"}`;
  $("fbIcon").textContent = correct ? "✅" : "❌";
  $("fbText").textContent = step.quiz.exp;
  show(fb);

  hide($("btnVerify"));
  show($("btnContinueQ"));

  // Save answer
  state.quizAnswers[`${mod.id}-${quizState.stepIdx}`] = correct;
  saveState();
}

function closeQuiz() {
  hide($("quizBd"));
  document.body.style.overflow = "";
  // Refresh quiz trigger state
  renderStep();
}

// ─────────────────────────────────────────────
//  MODULE COMPLETE
// ─────────────────────────────────────────────
function finishModule() {
  const mod = state.currentModule;
  // Mark all steps done
  mod.steps.forEach((_, i) => markStepDone(mod.id, i));
  renderSidebar();
  renderWelcome(); // update stats if returning

  const quizCount = mod.steps.filter((s) => s.quiz).length;
  const quizCorrect = mod.steps.filter(
    (s, i) => s.quiz && state.quizAnswers[`${mod.id}-${i}`] === true,
  ).length;

  $("completeTitle").textContent = `¡${mod.icon} ${mod.title} Completado!`;
  $("completeDesc").textContent =
    `Has recorrido todos los pasos de este módulo y reforzado tu aprendizaje.`;
  $("completeScore").textContent =
    quizCount > 0
      ? `🎯 Quiz: ${quizCorrect} / ${quizCount} correctas`
      : "¡Módulo completado!";

  const nextModIdx = MODULES.findIndex((m) => m.id === mod.id) + 1;
  const nextBtn = $("btnCompleteNext");
  if (nextModIdx < MODULES.length) {
    nextBtn.textContent = `Siguiente: ${MODULES[nextModIdx].title} →`;
    nextBtn.onclick = () => {
      hide($("completeBd"));
      document.body.style.overflow = "";
      openModule(MODULES[nextModIdx]);
    };
  } else {
    nextBtn.textContent = "🏆 Ver todos los módulos";
    nextBtn.onclick = () => {
      hide($("completeBd"));
      document.body.style.overflow = "";
      showView("welcome");
      renderWelcome();
      state.currentModule = null;
      renderSidebar();
    };
  }

  show($("completeBd"));
  document.body.style.overflow = "hidden";
}
