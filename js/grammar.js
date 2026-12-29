window.Grammar = (function () {
  let currentLevel = "A1";
  let currentLesson = null;
  let phase = 0;

  const PHASES = ["Approche large", "Point de grammaire", "Leçon", "Exercices", "Quiz"];

  function el(id) {
    return document.getElementById(id);
  }

  function esc(s) {
    return String(s).replace(/[&<>\"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function md(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  }

  function normalize(s) {
    return String(s).toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").replace(/[?.!]+$/, "").trim();
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function lessonsFor(level) {
    return (window.CONTENT.grammar || []).filter((l) => l.level === level);
  }

  function bilanFor(level) {
    return ((window.CONTENT.bilans || {})[level]) || null;
  }

  function isDone(level, order) {
    return !!window.Storage.getProgress().lessons[level + ":" + order];
  }

  function start(level) {
    currentLevel = level || window.Storage.load().level;
    renderList();
  }

  function renderList() {
    const lessons = lessonsFor(currentLevel);
    if (!lessons.length) {
      el("view").innerHTML = `
        <div class="card center">
          <p class="big">🛠️</p>
          <h3>Contenu en préparation</h3>
          <p class="muted">Le cours de ce niveau arrive bientôt. En attendant, les autres modules restent disponibles !</p>
        </div>`;
      return;
    }
    const prog = window.Storage.getProgress();
    const bilan = bilanFor(currentLevel);
    const exam = prog.exams[currentLevel];
    const done = lessons.filter((l) => isDone(currentLevel, l.order)).length;
    const next = lessons.find((l) => !isDone(currentLevel, l.order));

    el("view").innerHTML = `
      <div class="gr-steps" style="margin-bottom:14px">
        ${PHASES.map((p, i) => `<span class="gr-step ${i === 0 ? "on" : ""}">${p}</span>`).join("")}
      </div>
      ${bilan ? `
      <div class="card exam-card">
        <div class="row-between">
          <div>
            <h4>🎓 Bilan ${currentLevel}</h4>
            <p class="muted small">${done}/${lessons.length} points terminés${exam ? ` · dernier essai : ${exam.pct}%` : ""} · validé à 8/10</p>
          </div>
          ${exam && exam.pct >= 80 ? `<span class="unit-badge ok">✓ Validé</span>` : ""}
        </div>
        <div class="row-center" style="margin-top:10px">
          <button class="btn primary" id="gr-bilan">${exam ? "Repasser le bilan" : "Passer le bilan"}</button>
        </div>
      </div>` : ""}
      <div class="lesson-list">
        ${lessons
          .map(
            (l) => `
          <button class="card lesson-card" data-order="${l.order}">
            <span class="lesson-title">${isDone(currentLevel, l.order) ? "✓ " : ""}${l.order}. ${esc(l.title)}</span>
            <span class="muted small">${next && next.order === l.order ? "→ à faire" : l.quiz.length + " questions de quiz"}</span>
          </button>`
          )
          .join("")}
      </div>`;

    document.querySelectorAll(".lesson-card").forEach((btn) =>
      btn.addEventListener("click", () => {
        const order = Number(btn.dataset.order);
        const lesson = lessons.find((l) => l.order === order);
        if (lesson) openPoint(lesson);
      })
    );
    if (bilan) el("gr-bilan").addEventListener("click", startBilan);
  }

  function openPoint(lesson) {
    currentLesson = lesson;
    phase = 0;
    renderPhase();
  }

  function chrome(body) {
    const l = currentLesson;
    el("view").innerHTML = `
      <button class="btn link" id="gr-back">← Tous les points</button>
      <div class="gr-steps">
        ${PHASES.map((p, i) => `<span class="gr-step ${i === phase ? "on" : ""}">${i + 1}. ${p}</span>`).join("")}
      </div>
      <h3>${esc(l.title)}</h3>
      <div id="gr-phase">${body}</div>`;
    el("gr-back").addEventListener("click", renderList);
  }

  function renderPhase() {
    const l = currentLesson;

    if (phase === 0) {
      chrome(`
        <div class="card">
          <p class="muted small">Approche large</p>
          <p class="gr-discovery">« ${md(l.discovery.text)} »</p>
          ${l.discovery.prompt ? `<p class="muted">${esc(l.discovery.prompt)}</p>` : ""}
        </div>
        <div class="row-center" style="margin-top:12px">
          <button class="btn" id="gr-prev">← Retour</button>
          <button class="btn primary" id="gr-next">Continuer →</button>
        </div>`);
      if (phase === 0) el("gr-prev").addEventListener("click", renderList);
      else el("gr-prev").addEventListener("click", () => { phase--; renderPhase(); });
      el("gr-next").addEventListener("click", () => { phase = 1; renderPhase(); });
    } else if (phase === 1) {
      const tables = l.tables
        .map(
          (t) => `
        <table class="gr-table">
          <thead><tr>${t.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
          <tbody>${t.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
        </table>`
        )
        .join("");
      chrome(`
        <div class="card">
          <p class="muted small">Point de grammaire</p>
          ${tables}
        </div>
        <div class="row-center" style="margin-top:12px">
          <button class="btn" id="gr-prev">← Retour</button>
          <button class="btn primary" id="gr-next">Continuer →</button>
        </div>`);
      el("gr-prev").addEventListener("click", () => { phase--; renderPhase(); });
      el("gr-next").addEventListener("click", () => { phase = 2; renderPhase(); });
    } else if (phase === 2) {
      chrome(`
        <div class="card">
          <p class="muted small">Leçon</p>
          <p>${esc(l.lesson.intro)}</p>
          <div class="examples">
            ${l.lesson.points.map((p) => `<p class="example">• ${esc(p)}</p>`).join("")}
          </div>
        </div>
        <div class="row-center" style="margin-top:12px">
          <button class="btn" id="gr-prev">← Retour</button>
          <button class="btn primary" id="gr-next">Continuer →</button>
        </div>`);
      el("gr-prev").addEventListener("click", () => { phase--; renderPhase(); });
      el("gr-next").addEventListener("click", () => { phase = 3; renderPhase(); });
    } else if (phase === 3) {
      chrome(`
        <div class="row-center" style="margin-bottom:8px">
          <button class="btn" id="gr-prev">← Retour à la leçon</button>
        </div>
        <p class="muted small">Réponds à chaque exercice, puis passe au quiz.</p>
        <div id="gr-exercises"></div>
        <div id="gr-result"></div>`);
      el("gr-prev").addEventListener("click", () => { phase = 2; renderPhase(); });
      const exArea = el("gr-exercises");
      l.exercises.forEach((ex, i) => {
        const wrapper = document.createElement("div");
        wrapper.className = "card exercise";
        wrapper.innerHTML = `
          <p><strong>${i + 1}.</strong> ${esc(ex.question)}</p>
          <form class="gr-form">
            <input type="text" class="text-input" placeholder="Ta réponse…" autocomplete="off" />
            <button type="submit" class="btn primary">Valider</button>
          </form>
          <p class="gr-hint muted small"></p>`;
        exArea.appendChild(wrapper);
        wireExercise(wrapper, ex);
      });
    } else {
      startQuiz();
    }
  }

  function wireExercise(wrapper, ex) {
    const hint = wrapper.querySelector(".gr-hint");
    wrapper.querySelector(".gr-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = wrapper.querySelector("input");
      const ok = normalize(input.value) === normalize(ex.answer);
      input.classList.add(ok ? "correct" : "wrong");
      input.disabled = true;
      wrapper.dataset.done = "true";
      wrapper.dataset.ok = ok ? "1" : "0";
      hint.textContent = ok ? ex.hint || "" : `Réponse : ${ex.answer}. ${ex.hint || ""}`;
      if (!ok) window.Storage.recordMistake("grammaire", ex.question + " → " + ex.answer);
      const all = document.querySelectorAll(".exercise");
      if (Array.from(all).every((w) => w.dataset.done === "true")) {
        const good = Array.from(all).filter((w) => w.dataset.ok === "1").length;
        const xp = good * 10;
        window.Storage.addXp(xp);
        window.Storage.addStat("grammar");
        window.App.refreshHeader();
        el("gr-result").innerHTML = `
          <div class="card center">
            <p class="big">${good}/${all.length} réussis</p>
            <p class="muted">+${xp} XP</p>
            <button class="btn primary" id="gr-toquiz">Continuer vers le quiz →</button>
          </div>`;
        el("gr-toquiz").addEventListener("click", () => { phase = 4; renderPhase(); });
        el("gr-result").scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  function startQuiz() {
    const l = currentLesson;
    const qs = l.quiz;
    let qi = 0;
    let score = 0;

    chrome(`<div class="row-center" style="margin-bottom:8px">
        <button class="btn" id="gr-prev">← Retour aux exercices</button>
      </div>
      <div id="gr-quiz"></div>`);
    el("gr-prev").addEventListener("click", () => { phase = 3; renderPhase(); });
    const area = el("gr-quiz");
    renderQ();

    function renderQ() {
      const q = qs[qi];
      area.innerHTML = `
        <div class="progress-line"><div class="progress-fill" style="width:${(qi / qs.length) * 100}%"></div></div>
        <p class="muted small">Quiz — Question ${qi + 1}/${qs.length} · Score : ${score}</p>
        <h3 class="question">${esc(q.question)}</h3>
        <div class="options">
          ${q.options.map((o) => `<button class="btn option" data-answer="${esc(o)}">${esc(o)}</button>`).join("")}
        </div>
        <div id="gr-qfeedback"></div>`;
      area.querySelectorAll(".option").forEach((btn) =>
        btn.addEventListener("click", () => {
          const ok = btn.dataset.answer === q.answer;
          btn.classList.add(ok ? "correct" : "wrong");
          done(ok, q);
        })
      );
    }

    function done(ok, q) {
      if (ok) score++;
      else window.Storage.recordMistake("grammaire", q.question + " → " + q.answer);
      el("gr-qfeedback").innerHTML = `
        <div class="feedback ${ok ? "good" : "bad"}">
          <p><strong>${ok ? "✓ Correct !" : "✗ Presque…"}</strong></p>
          ${!ok ? `<p>Réponse : <strong>${esc(q.answer)}</strong> — ${esc(q.hint || "")}</p>` : ""}
        </div>
        <button class="btn primary" id="gr-qnext">${qi + 1 < qs.length ? "Question suivante →" : "Voir le résultat"}</button>`;
      el("gr-qnext").addEventListener("click", () => {
        qi++;
        if (qi < qs.length) renderQ();
        else finish();
      });
    }

    function finish() {
      const pct = Math.round((score / qs.length) * 100);
      const xp = score * 10;
      window.Storage.addXp(xp);
      window.Storage.addStat("grammar");
      const validated = score >= 7;
      if (validated) window.Storage.markLesson(currentLevel, currentLesson.order);
      window.App.refreshHeader();
      area.innerHTML = `
        <div class="card center">
          <h3>${validated ? "Point validé ✓" : "Presque !"}</h3>
          <p class="big">${score}/${qs.length} (${pct}%)</p>
          <p class="muted">+${xp} XP — ${validated ? "validation à 7/8 atteinte" : "il faut 7/8 pour valider ce point"}</p>
          ${validated
            ? `<button class="btn primary" id="gr-qdone">Retour au parcours</button>`
            : `<button class="btn primary" id="gr-qretry">Refaire le quiz</button>
               <button class="btn" id="gr-qdone">Retour au parcours</button>`}
        </div>`;
      el("gr-qdone").addEventListener("click", renderList);
      const retry = el("gr-qretry");
      if (retry) retry.addEventListener("click", startQuiz);
    }
  }

  function startBilan() {
    const qs = shuffle(bilanFor(currentLevel));
    let qi = 0;
    let score = 0;

    function renderQ() {
      const q = qs[qi];
      el("view").innerHTML = `
        <button class="btn link" id="gr-bback">← Retour au parcours</button>
        <div class="progress-line"><div class="progress-fill" style="width:${(qi / qs.length) * 100}%"></div></div>
        <p class="muted small">🎓 Bilan ${currentLevel} — Question ${qi + 1}/${qs.length} · Score : ${score}</p>
        <h3 class="question">${esc(q.question)}</h3>
        <div class="options">
          ${q.options.map((o) => `<button class="btn option" data-answer="${esc(o)}">${esc(o)}</button>`).join("")}
        </div>
        <div id="gr-bfeedback"></div>`;
      el("gr-bback").addEventListener("click", renderList);
      document.querySelectorAll(".option").forEach((btn) =>
        btn.addEventListener("click", () => {
          const ok = btn.dataset.answer === q.answer;
          btn.classList.add(ok ? "correct" : "wrong");
          done(ok, q);
        })
      );
    }

    function done(ok, q) {
      if (ok) score++;
      else window.Storage.recordMistake("grammaire", q.question + " → " + q.answer);
      el("gr-bfeedback").innerHTML = `
        <div class="feedback ${ok ? "good" : "bad"}">
          <p><strong>${ok ? "✓ Correct !" : "✗ Presque…"}</strong></p>
          ${!ok ? `<p>Réponse : <strong>${esc(q.answer)}</strong> — ${esc(q.hint || "")}</p>` : ""}
        </div>
        <button class="btn primary" id="gr-bnext">${qi + 1 < qs.length ? "Question suivante →" : "Voir le résultat"}</button>`;
      el("gr-bnext").addEventListener("click", () => {
        qi++;
        if (qi < qs.length) renderQ();
        else finish();
      });
    }

    function finish() {
      const pct = Math.round((score / qs.length) * 100);
      const xp = score * 10;
      window.Storage.addXp(xp);
      window.Storage.addStat("grammar");
      const validated = score >= 8;
      if (validated) window.Storage.markExam(currentLevel, pct);
      window.App.refreshHeader();
      el("view").innerHTML = `
        <div class="card center">
          <h3>${validated ? "Niveau validé 🎓" : "Presque !"}</h3>
          <p class="big">${score}/${qs.length} (${pct}%)</p>
          <p class="muted">+${xp} XP — ${validated ? "bilan réussi à 8/10 !" : "il faut 8/10 pour valider le niveau"}</p>
          <button class="btn primary" id="gr-bagain">Refaire le bilan</button>
          <button class="btn" id="gr-bhome">Retour au parcours</button>
        </div>`;
      el("gr-bagain").addEventListener("click", startBilan);
      el("gr-bhome").addEventListener("click", renderList);
    }

    renderQ();
  }

  return { start };
})();
