// Sviluppo AI — logica della piattaforma didattica.
// Stato salvato in localStorage: lezioni completate, risposte quiz,
// ultimo punto raggiunto (per riprendere) e tema.
const STATE_KEY = "sviluppo-ai-progress-v2";
const TOTAL_LESSONS = MODULES.reduce((n, m) => n + m.lessons.length, 0);
const TOTAL_QUIZ = MODULES.reduce((n, m) => n + m.quiz.length, 0);
const MILESTONES = [
  [25, "Primo quarto: le basi sono in mano"],
  [50, "Metà percorso: sai usare modelli e API"],
  [75, "Tre quarti: RAG e agenti compresi"],
  [100, "Percorso completato: costruisci la tua AI"]
];

let state = loadState();
let openModule = null;

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STATE_KEY) || "{}");
    return {
      lessons: raw.lessons || {},
      quiz: raw.quiz || {},
      last: raw.last || null
    };
  } catch (e) {
    return { lessons: {}, quiz: {}, last: null };
  }
}
function saveState() { localStorage.setItem(STATE_KEY, JSON.stringify(state)); }
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function lessonKey(mi, li) { return mi + "-" + li; }
function quizKey(mi, qi) { return mi + "-" + qi; }
function moduleProgress(mi) {
  const m = MODULES[mi];
  const lessons = m.lessons.filter((_, li) => state.lessons[lessonKey(mi, li)]).length;
  const quiz = m.quiz.filter((q, qi) => state.quiz[quizKey(mi, qi)] === q[2]).length;
  const total = m.lessons.length + m.quiz.length;
  return { lessons, quiz, total, done: lessons + quiz, percent: Math.round((lessons + quiz) / total * 100) };
}
function overall() {
  const lessons = Object.values(state.lessons).filter(Boolean).length;
  let quiz = 0;
  MODULES.forEach((m, mi) => m.quiz.forEach((q, qi) => { if (state.quiz[quizKey(mi, qi)] === q[2]) quiz++; }));
  const modulesDone = MODULES.filter((_, mi) => moduleProgress(mi).percent === 100).length;
  const percent = Math.round((lessons + quiz) / (TOTAL_LESSONS + TOTAL_QUIZ) * 100);
  return { lessons, quiz, modulesDone, percent };
}
function nextStep() {
  // Riprende dall'ultimo punto raggiunto se non è completato,
  // altrimenti propone la prima lezione non completata in ordine.
  if (state.last) {
    const { module: mi, lesson: li } = state.last;
    if (MODULES[mi] && !state.lessons[lessonKey(mi, li)]) return { mi, li, resume: true };
  }
  for (let mi = 0; mi < MODULES.length; mi++) {
    for (let li = 0; li < MODULES[mi].lessons.length; li++) {
      if (!state.lessons[lessonKey(mi, li)]) return { mi, li, resume: false };
    }
  }
  return null;
}

function renderHome() {
  const o = overall();
  document.getElementById("overallPercent").textContent = o.percent + "%";
  document.getElementById("overallBar").style.width = o.percent + "%";
  document.getElementById("doneCount").textContent = o.modulesDone + "/8";
  document.getElementById("lessonCount").textContent = o.lessons + "/" + TOTAL_LESSONS;
  document.getElementById("quizCount").textContent = o.quiz + "/" + TOTAL_QUIZ;

  const next = nextStep();
  const resumeBtn = document.getElementById("resumeBtn");
  if (next) {
    const m = MODULES[next.mi];
    document.getElementById("nextIcon").textContent = String(next.mi + 1).padStart(2, "0");
    document.getElementById("nextLabel").textContent = next.resume ? "RIPRENDI DA DOVE TI SEI FERMATO" : (o.lessons === 0 ? "PRIMO PASSO" : "PROSSIMO PASSO");
    document.getElementById("nextTitle").textContent = m.lessons[next.li][0];
    document.getElementById("nextDesc").textContent = "Modulo " + (next.mi + 1) + " · " + m.title + " — lezione " + (next.li + 1) + " di " + m.lessons.length;
    resumeBtn.innerHTML = (o.lessons === 0 && !next.resume ? "Inizia il percorso" : "Continua da dove ti sei fermato") + " <span>↗</span>";
    resumeBtn.onclick = e => { e.preventDefault(); openModuleView(next.mi, next.li); };
    document.getElementById("nextCard").onclick = () => openModuleView(next.mi, next.li);
  } else {
    document.getElementById("nextLabel").textContent = "PERCORSO COMPLETATO";
    document.getElementById("nextTitle").textContent = "Hai completato tutte le lezioni";
    document.getElementById("nextDesc").textContent = "Ora tocca ai progetti: metti insieme le competenze.";
    resumeBtn.innerHTML = "Vai ai progetti <span>↗</span>";
    resumeBtn.onclick = null;
    resumeBtn.href = "#progetti";
    document.getElementById("nextCard").onclick = () => document.getElementById("progetti").scrollIntoView({ behavior: "smooth" });
  }

  document.getElementById("milestones").innerHTML = MILESTONES.map(([pct, label]) =>
    '<span class="milestone' + (o.percent >= pct ? " reached" : "") + '" title="' + esc(label) + '">' + (o.percent >= pct ? "✓ " : "") + pct + "%</span>"
  ).join("");

  document.getElementById("roadmap").innerHTML = MODULES.map((m, mi) => {
    const p = moduleProgress(mi);
    const cls = p.percent === 100 ? "done" : (p.done > 0 ? "started" : "");
    return '<li class="road-step ' + cls + '"><button type="button" data-open="' + mi + '" aria-label="Apri modulo ' + (mi + 1) + ': ' + esc(m.title) + '"><span class="road-dot">' + (p.percent === 100 ? "✓" : (mi + 1)) + '</span><span class="road-label">' + esc(m.title.split(":")[0]) + '</span><span class="road-pct">' + p.percent + '%</span></button></li>';
  }).join("");

  document.getElementById("moduleGrid").innerHTML = MODULES.map((m, mi) => {
    const p = moduleProgress(mi);
    const status = p.percent === 100 ? "COMPLETATO" : (p.done > 0 ? "IN CORSO · " + p.percent + "%" : "DA INIZIARE");
    return '<article class="module-card">' +
      '<div class="module-top"><span class="module-no">FASE ' + String(mi + 1).padStart(2, "0") + '</span><span class="status' + (p.percent === 100 ? " done" : "") + '">' + status + '</span></div>' +
      '<h3>' + esc(m.title) + '</h3><p>' + esc(m.desc) + '</p>' +
      '<div class="module-bottom"><small>' + esc(m.level) + ' · ' + esc(m.duration) + '</small></div>' +
      '<div class="module-progress"><span style="width:' + p.percent + '%"></span></div>' +
      '<div class="module-meta"><span>' + p.lessons + '/' + m.lessons.length + ' lezioni</span><span>' + p.quiz + '/' + m.quiz.length + ' quiz</span></div>' +
      '<button class="btn primary module-open" type="button" data-open="' + mi + '">' + (p.done > 0 && p.percent < 100 ? "Continua il modulo" : "Apri il modulo") + ' <span>→</span></button>' +
      '<a class="card-link" href="modules/' + m.id + '.md">Programma del modulo (.md) ↗</a>' +
      '</article>';
  }).join("");

  document.querySelectorAll("[data-open]").forEach(el =>
    el.addEventListener("click", () => openModuleView(Number(el.dataset.open))));
}

function openModuleView(mi, focusLesson) {
  openModule = mi;
  const m = MODULES[mi];
  const p = moduleProgress(mi);
  if (focusLesson === undefined) {
    focusLesson = m.lessons.findIndex((_, li) => !state.lessons[lessonKey(mi, li)]);
    if (focusLesson < 0) focusLesson = 0;
  }
  state.last = { module: mi, lesson: focusLesson };
  saveState();

  const lessonsHtml = m.lessons.map((lesson, li) => {
    const done = !!state.lessons[lessonKey(mi, li)];
    return '<article class="lesson' + (done ? " done" : "") + '" id="lesson-' + li + '">' +
      '<button class="lesson-head" type="button" data-lesson-toggle="' + li + '" aria-expanded="' + (li === focusLesson) + '">' +
      '<span class="lesson-check">' + (done ? "✓" : (li + 1)) + '</span>' +
      '<span class="lesson-title">' + esc(lesson[0]) + '</span>' +
      '<span class="lesson-state">' + (done ? "Completata" : "Da completare") + '</span></button>' +
      '<div class="lesson-body"' + (li === focusLesson ? "" : " hidden") + '>' +
      '<p>' + esc(lesson[1]) + '</p>' +
      '<pre><code>' + esc(lesson[2]) + '</code></pre>' +
      '<p class="key-point"><b>Punto chiave.</b> ' + esc(lesson[3]) + '</p>' +
      '<label class="complete-label"><input type="checkbox" data-lesson-done="' + li + '"' + (done ? " checked" : "") + '> Segna la lezione come completata</label>' +
      '</div></article>';
  }).join("");

  const ex = m.exercise;
  const exerciseHtml =
    '<section class="exercise"><p class="eyebrow">ESERCIZIO PRATICO</p><h3>Metti in pratica</h3>' +
    '<p>' + esc(ex.task) + '</p>' +
    '<p class="hint"><b>Indizio.</b> ' + esc(ex.hint) + '</p>' +
    '<button class="btn primary" type="button" id="solutionBtn">Mostra la soluzione spiegata</button>' +
    '<div id="solution" hidden><p>' + esc(ex.solution) + '</p><pre><code>' + esc(ex.code) + '</code></pre></div></section>';

  const quizHtml = '<section class="quiz"><p class="eyebrow">VERIFICA</p><h3>Quiz del modulo</h3>' +
    '<p class="muted">Rispondi senza cercare online: la correzione è immediata, con la spiegazione.</p>' +
    m.quiz.map((q, qi) => {
      const chosen = state.quiz[quizKey(mi, qi)];
      const answered = chosen !== undefined;
      const options = q[1].map((opt, oi) => {
        let cls = "quiz-option";
        if (answered && oi === q[2]) cls += " correct";
        else if (answered && oi === chosen) cls += " wrong";
        return '<button type="button" class="' + cls + '" data-quiz="' + qi + '" data-option="' + oi + '">' + esc(opt) + '</button>';
      }).join("");
      const feedback = answered
        ? '<p class="quiz-feedback ' + (chosen === q[2] ? "ok" : "ko") + '">' + (chosen === q[2] ? "✓ Corretto. " : "✗ Non è questa. ") + esc(q[3]) + '</p>'
        : "";
      return '<div class="quiz-q"><p><b>' + (qi + 1) + '.</b> ' + esc(q[0]) + '</p><div class="quiz-options">' + options + '</div>' + feedback + '</div>';
    }).join("") + '</section>';

  const resourcesHtml = '<section class="module-resources"><p class="eyebrow">RISORSE GRATUITE DEL MODULO</p><div class="resource-list">' +
    m.resources.map(r => '<a href="' + esc(r[1]) + '" target="_blank" rel="noopener"><b>' + esc(r[0]) + '</b><span class="out">↗</span></a>').join("") +
    '</div></section>';

  const navHtml = '<div class="module-nav">' +
    (mi > 0 ? '<button class="btn" type="button" data-open="' + (mi - 1) + '">← Modulo precedente</button>' : '<span></span>') +
    (mi < MODULES.length - 1 ? '<button class="btn primary" type="button" data-open="' + (mi + 1) + '">Modulo successivo →</button>' : '<a class="btn primary" href="#progetti">Vai ai progetti →</a>') +
    '</div>';

  document.getElementById("moduleContent").innerHTML =
    '<p class="eyebrow">FASE ' + String(mi + 1).padStart(2, "0") + ' · ' + esc(m.level).toUpperCase() + ' · ' + esc(m.duration).toUpperCase() + '</p>' +
    '<h2>' + esc(m.title) + '</h2>' +
    '<p class="module-goal">' + esc(m.goal) + '</p>' +
    '<div class="module-progress big"><span style="width:' + p.percent + '%"></span></div>' +
    '<p class="muted">Avanzamento modulo: <b>' + p.percent + '%</b> · ' + p.lessons + '/' + m.lessons.length + ' lezioni · ' + p.quiz + '/' + m.quiz.length + ' quiz superati</p>' +
    '<div class="lessons">' + lessonsHtml + '</div>' +
    exerciseHtml + quizHtml + resourcesHtml + navHtml;

  const view = document.getElementById("modulo");
  view.hidden = false;
  view.scrollIntoView({ behavior: "smooth", block: "start" });

  view.querySelectorAll("[data-lesson-toggle]").forEach(btn =>
    btn.addEventListener("click", () => {
      const li = Number(btn.dataset.lessonToggle);
      const body = btn.nextElementSibling;
      body.hidden = !body.hidden;
      btn.setAttribute("aria-expanded", String(!body.hidden));
      if (!body.hidden) { state.last = { module: mi, lesson: li }; saveState(); }
    }));
  view.querySelectorAll("[data-lesson-done]").forEach(box =>
    box.addEventListener("change", () => {
      const li = Number(box.dataset.lessonDone);
      state.lessons[lessonKey(mi, li)] = box.checked;
      state.last = { module: mi, lesson: li };
      saveState();
      renderHome();
      openModuleView(mi, li);
    }));
  const solBtn = document.getElementById("solutionBtn");
  if (solBtn) solBtn.addEventListener("click", () => {
    const sol = document.getElementById("solution");
    sol.hidden = !sol.hidden;
    solBtn.textContent = sol.hidden ? "Mostra la soluzione spiegata" : "Nascondi la soluzione";
  });
  view.querySelectorAll("[data-quiz]").forEach(btn =>
    btn.addEventListener("click", () => {
      const qi = Number(btn.dataset.quiz);
      state.quiz[quizKey(mi, qi)] = Number(btn.dataset.option);
      saveState();
      renderHome();
      openModuleView(mi, focusLesson);
      const quizEl = document.querySelector(".quiz");
      if (quizEl) quizEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }));
  view.querySelectorAll("[data-open]").forEach(el =>
    el.addEventListener("click", () => openModuleView(Number(el.dataset.open))));
}

document.getElementById("backBtn").addEventListener("click", () => {
  document.getElementById("modulo").hidden = true;
  openModule = null;
  document.getElementById("percorso").scrollIntoView({ behavior: "smooth" });
});

const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("sviluppo-ai-theme", document.body.classList.contains("dark") ? "dark" : "light");
});
if (localStorage.getItem("sviluppo-ai-theme") === "dark") document.body.classList.add("dark");

renderHome();
