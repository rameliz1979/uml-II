/* ══════════════════════════════════════════════════════════════
   ENGINE — State & Persistence
   ══════════════════════════════════════════════════════════════ */
"use strict";

// ─────────────────────────────────────────────
//  STATE
// ─────────────────────────────────────────────
let state = {
  currentModule: null,
  currentStep: 0,
  progress: {}, // { modId: { completed: Set([stepIndexes]) } }
  quizAnswers: {}, // { `${modId}-${stepIdx}`: boolean }
};

// ─────────────────────────────────────────────
//  PERSISTENCE
// ─────────────────────────────────────────────
const STORAGE_KEY = "uml2_progress_v2";

function saveState() {
  const serial = {
    progress: Object.fromEntries(
      Object.entries(state.progress).map(([k, v]) => [
        k,
        { completed: [...v.completed] },
      ]),
    ),
    quizAnswers: state.quizAnswers,
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(serial));
  } catch (_) {}
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    state.progress = Object.fromEntries(
      Object.entries(parsed.progress || {}).map(([k, v]) => [
        k,
        { completed: new Set(v.completed) },
      ]),
    );
    state.quizAnswers = parsed.quizAnswers || {};
  } catch (_) {}
}

// ─────────────────────────────────────────────
//  PROGRESS HELPERS
// ─────────────────────────────────────────────
function getModProgress(mod) {
  const p = state.progress[mod.id];
  if (!p) return 0;
  return (p.completed.size / mod.steps.length) * 100;
}

function isStepDone(modId, stepIdx) {
  return state.progress[modId]?.completed.has(stepIdx) ?? false;
}

function markStepDone(modId, stepIdx) {
  if (!state.progress[modId]) state.progress[modId] = { completed: new Set() };
  state.progress[modId].completed.add(stepIdx);
  saveState();
}

function globalStats() {
  const totalSteps = MODULES.reduce((s, m) => s + m.steps.length, 0);
  const doneSteps = MODULES.reduce((s, m) => {
    return s + (state.progress[m.id]?.completed.size || 0);
  }, 0);
  const totalQuiz = MODULES.reduce(
    (s, m) => s + m.steps.filter((st) => st.quiz).length,
    0,
  );
  const doneQuiz = Object.keys(state.quizAnswers).length;
  const pct = totalSteps ? Math.round((doneSteps / totalSteps) * 100) : 0;
  return { totalSteps, doneSteps, totalQuiz, doneQuiz, pct };
}
