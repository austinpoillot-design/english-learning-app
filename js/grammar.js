window.Grammar = (function () {
  let currentLevel = "A1";

  function el(id) {
    return document.getElementById(id);
  }

  function esc(s) {
    return String(s).replace(/[&<>\"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function lessonsFor(level) {
    return window.CONTENT.grammar.filter((l) => l.level === level);
  }

  function unitsFor(level) {
    return (window.CONTENT.units && window.CONTENT.units[level]) || [];
  }

  function lessonByOrder(level, order) {
    return lessonsFor(level).find((l) => l.order === order);
  }

  function isLessonDone(level, order) {
    return !!window.Storage.getProgress().lessons[level + ":" + order];
  }

  function start(level) {
    currentLevel = level || window.Storage.load().level;
    const lessons = lessonsFor(currentLevel);
    if (!lessons.length) {
      el("view").innerHTML = "<p class='muted'>Pas encore de leçon pour ce niveau.</p>";
      return;
    }
    renderUnits();
  }

  function renderUnits() {
    const units = unitsFor(currentLevel);
    const lessons = lessonsFor(currentLevel);
    const prog = window.Storage.getProgress();
    const exam = prog.exams[currentLevel];
    const doneLessons = lessons.filter((l) => isLessonDone(currentLevel, l.order)).length;

    const unitHtml = units.length
      ? units
          .map((u, i) => {
            const uLessons = u.lessons.map((o) => lessonByOrder(currentLevel, o)).filter(Boolean);
            const uDone = uLessons.filter((l) => isLessonDone(currentLevel, l.order)).length;
            const unitRec = prog.units[currentLevel + ":" + i];
            const pct = uLessons.length ? Math.round((uDone / uLessons.length) * 100) : 0;
            return `
        <div class="card unit-card">
          <div class="row-between">
            <h4 class="unit-title">Unité ${i + 1} · ${esc(u.title)}</h4>
            <span class="unit-badge ${unitRec ? "ok" : ""}">${unitRec ? "✓ " + unitRec.pct + "%" : uDone + "/" + uLessons.length}</span>
          </div>
          <div class="progress-line slim"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div class="lesson-list">
            ${uLessons
              .map(
                (l, j) => `
            <button class="card lesson-card" data-lv="${currentLevel}" data-order="${l.order}">
              <span class="lesson-title">${isLessonDone(currentLevel, l.order) ? "✓ " : ""}${esc(l.title)}</span>
              <span class="muted small">${l.exercises.length} exercice(s)</span>
            </button>`
              )
              .join("")}
          </div>
          <div class="row-center" style="margin-top:10px">
            <button class="btn ${unitRec ? "" : "primary"}" data-ueval="${i}">${unitRec ? "🔁 Refaire l'évaluation" : "🏁 Évaluation de l'unité"}</button>
          </div>
        </div>`;
          })
          .join("")
      : `
        <div class="lesson-list">
          ${lessons
            .map(
              (l) => `
          <button class="card lesson-card" data-lv="${currentLevel}" data-order="${l.order}">
            <span class="lesson-title">${isLessonDone(currentLevel, l.order) ? "✓ " : ""}${esc(l.title)}</span>
            <span class="muted small">${l.exercises.length} exercice(s)</span>
          </button>`
            )
            .join("")}
        </div>`;

    el("view").innerHTML = `
      <div class="card exam-card">
        <div class="row-between">
          <div>
            <h4>🎓 Examen du niveau ${currentLevel}</h4>
            <p class="muted small">${doneLessons}/${lessons.length} leçons terminées${exam ? ` · dernier essai : ${exam.pct}%` : " · 10 questions tirées de tout le niveau"}</p>
          </div>
          ${exam && exam.pct >= 80 ? `<span class="unit-badge ok">✓ Validé</span>` : ""}
        </div>
        <div class="row-center" style="margin-top:10px">
          <button class="btn primary" id="gr-exam">${exam ? "Repasser l'examen" : "Passer l'examen"}</button>
        </div>
      </div>
      ${unitHtml}`;

    document.querySelectorAll(".lesson-card").forEach((btn) =>
      btn.addEventListener("click", () => {
        const order = Number(btn.dataset.order);
        const idx = lessons.findIndex((l) => l.order === order);
        if (idx >= 0) renderLesson(lessons, idx);
      })
    );
    document.querySelectorAll("[data-ueval]").forEach((btn) =>
      btn.addEventListener("click", () => startUnitEval(Number(btn.dataset.ueval)))
    );
    el("gr-exam").addEventListener("click", startLevelExam);
  }

  function renderLesson(lessons, idx) {
    const lesson = lessons[idx];
    el("view").innerHTML = `
      <button class="btn link" id="gr-back">← Retour au parcours</button>
      <div class="card">
        <h3>${esc(lesson.title)}</h3>
        <p>${esc(lesson.explanation)}</p>
        <div class="examples">
          ${lesson.examples.map((ex) => `<p class="example">• ${esc(ex)}</p>`).join("")}
        </div>
      </div>
      <h4>Exercices</h4>
      <div id="gr-exercises"></div>
      <div class="row-center" style="margin-top:12px">
        <button class="btn primary" id="gr-quiz">🎯 Quiz de la leçon</button>
      </div>
      <div id="gr-result"></div>`;

    el("gr-back").addEventListener("click", () => renderUnits());
    el("gr-quiz").addEventListener("click", () =>
      runQuiz(lesson.title, shuffle(lesson.exercises), {
        onDone: (pct) => {
          if (pct >= 60) window.Storage.markLesson(currentLevel, lesson.order);
        },
        onAgain: () => renderLesson(lessons, idx)
      })
    );

    const exArea = el("gr-exercises");
    lesson.exercises.forEach((ex, i) => {
      const wrapper = document.createElement("div");
      wrapper.className = "card exercise";
      wrapper.dataset.i = i;
      if (ex.type === "mcq") {
        wrapper.innerHTML = `
          <p><strong>${i + 1}.</strong> ${esc(ex.question)}</p>
          <div class="options">
            ${ex.options.map((o) => `<button class="btn option" data-answer="${esc(o)}">${esc(o)}</button>`).join("")}
          </div>
          <p class="gr-hint muted small"></p>`;
      } else {
        wrapper.innerHTML = `
          <p><strong>${i + 1}.</strong> ${esc(ex.question)}</p>
          <form class="gr-form">
            <input type="text" class="text-input" placeholder="Ta réponse…" autocomplete="off" />
            <button type="submit" class="btn primary">Valider</button>
          </form>
          <p class="gr-hint muted small"></p>`;
      }
      exArea.appendChild(wrapper);
      wireExercise(wrapper, ex, lesson);
    });
  }

  function normalize(s) {
    return String(s).toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").trim();
  }

  function wireExercise(wrapper, ex, lesson) {
    const hint = wrapper.querySelector(".gr-hint");
    if (ex.type === "mcq") {
      wrapper.querySelectorAll(".option").forEach((btn) =>
        btn.addEventListener("click", () => {
          const ok = btn.dataset.answer === ex.answer;
          btn.classList.add(ok ? "correct" : "wrong");
          if (!ok) hint.textContent = `Réponse : ${ex.answer}. ${ex.hint || ""}`;
          else hint.textContent = ex.hint || "";
          record(ok, wrapper, ex, lesson);
        })
      );
    } else {
      wrapper.querySelector(".gr-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const input = wrapper.querySelector("input");
        const ok = normalize(input.value) === normalize(ex.answer);
        input.classList.add(ok ? "correct" : "wrong");
        input.disabled = true;
        hint.textContent = ok ? ex.hint || "" : `Réponse : ${ex.answer}. ${ex.hint || ""}`;
        record(ok, wrapper, ex, lesson);
      });
    }
  }

  function record(ok, wrapper, ex, lesson) {
    if (!ok && ex) {
      window.Storage.recordMistake("grammaire", ex.question + " → " + ex.answer);
    }
    wrapper.dataset.done = "true";
    wrapper.dataset.ok = ok ? "1" : "0";
    const all = document.querySelectorAll(".exercise");
    if (Array.from(all).every((w) => w.dataset.done === "true")) {
      const good = Array.from(all).filter((w) => w.dataset.ok === "1").length;
      const xp = good * 10;
      window.Storage.addXp(xp);
      window.Storage.addStat("grammar");
      window.Storage.markLesson(currentLevel, lesson.order);
      window.App.refreshHeader();
      el("gr-result").innerHTML = `
        <div class="card center">
          <p class="big">${good}/${all.length} réussis</p>
          <p class="muted">+${xp} XP — leçon marquée comme terminée ✓</p>
          <button class="btn primary" id="gr-again">Retour au parcours</button>
        </div>`;
      el("gr-again").addEventListener("click", () => renderUnits());
      el("gr-result").scrollIntoView({ behavior: "smooth" });
    }
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startUnitEval(unitIdx) {
    const unit = unitsFor(currentLevel)[unitIdx];
    if (!unit) return;
    const qs = [];
    unit.lessons.forEach((o) => {
      const l = lessonByOrder(currentLevel, o);
      if (l) qs.push(...l.exercises);
    });
    const picked = shuffle(qs).slice(0, Math.min(6, qs.length));
    runQuiz(`Évaluation · ${unit.title}`, picked, {
      onDone: (pct) => {
        window.Storage.markUnit(currentLevel, unitIdx, pct);
        if (pct >= 80) window.Storage.addXp(20);
      },
      onAgain: () => startUnitEval(unitIdx)
    });
  }

  function startLevelExam() {
    const lessons = lessonsFor(currentLevel);
    const ex = [];
    lessons.forEach((l) => ex.push(...l.exercises));
    const picked = shuffle(ex).slice(0, Math.min(10, ex.length));
    runQuiz(`Examen · niveau ${currentLevel}`, picked, {
      onDone: (pct) => {
        window.Storage.markExam(currentLevel, pct);
        if (pct >= 80) window.Storage.addXp(50);
      },
      onAgain: () => startLevelExam()
    });
  }

  function runQuiz(title, qs, opts) {
    let qi = 0;
    let score = 0;

    function renderQ() {
      const ex = qs[qi];
      let body;
      if (ex.type === "mcq") {
        body = ex.options
          .map((o) => `<button class="btn option" data-answer="${esc(o)}">${esc(o)}</button>`)
          .join("");
      } else {
        body = `
          <form id="lq-form">
            <input type="text" id="lq-input" class="text-input" placeholder="Ta réponse…" autocomplete="off" />
            <button type="submit" class="btn primary">Valider</button>
          </form>`;
      }
      el("view").innerHTML = `
        <div class="progress-line"><div class="progress-fill" style="width:${(qi / qs.length) * 100}%"></div></div>
        <p class="muted small">🎯 ${esc(title)} — Question ${qi + 1}/${qs.length} · Score : ${score}</p>
        <h3 class="question">${esc(ex.question)}</h3>
        <div class="options">${body}</div>
        <div id="lq-feedback"></div>`;
      wireQ(ex);
    }

    function wireQ(ex) {
      if (ex.type === "mcq") {
        document.querySelectorAll(".option").forEach((btn) =>
          btn.addEventListener("click", () => {
            const ok = btn.dataset.answer === ex.answer;
            btn.classList.add(ok ? "correct" : "wrong");
            done(ok, ex);
          })
        );
      } else {
        el("lq-form").addEventListener("submit", (e) => {
          e.preventDefault();
          const ok = normalize(el("lq-input").value) === normalize(ex.answer);
          el("lq-input").classList.add(ok ? "correct" : "wrong");
          el("lq-input").disabled = true;
          done(ok, ex);
        });
      }
    }

    function done(ok, ex) {
      if (ok) score++;
      else window.Storage.recordMistake("grammaire", ex.question + " → " + ex.answer);
      el("lq-feedback").innerHTML = `
        <div class="feedback ${ok ? "good" : "bad"}">
          <p><strong>${ok ? "✓ Correct !" : "✗ Presque…"}</strong></p>
          ${!ok ? `<p>Réponse : <strong>${esc(ex.answer)}</strong></p>` : ""}
          ${ex.hint ? `<p class="muted">${esc(ex.hint)}</p>` : ""}
        </div>
        <button class="btn primary" id="lq-next">${qi + 1 < qs.length ? "Question suivante →" : "Voir le résultat"}</button>`;
      el("lq-next").addEventListener("click", () => {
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
      window.App.refreshHeader();
      if (opts && opts.onDone) opts.onDone(pct);
      const passed = pct >= 80;
      const isEval = /^Évaluation/.test(title);
      const isExam = /^Examen/.test(title);
      const verdict = isExam
        ? passed
          ? `<p class="muted">Niveau validé ! +50 XP bonus 🎓</p>`
          : `<p class="muted">Il faut 80 % pour valider le niveau — mais rien n'est bloqué : tu peux continuer et repasser l'examen quand tu veux.</p>`
        : isEval
        ? passed
          ? `<p class="muted">Unité validée ! +20 XP bonus 🏁</p>`
          : `<p class="muted">80 % pour valider l'unité — refais les leçons puis retente quand tu veux.</p>`
        : "";
      el("view").innerHTML = `
        <div class="card center">
          <h3>${isExam ? "Examen terminé 🎓" : isEval ? "Évaluation terminée 🏁" : "Quiz terminé 🎯"}</h3>
          <p class="big">${score}/${qs.length} bonnes réponses (${pct}%)</p>
          <p class="muted">+${xp} XP — ${esc(title)}</p>
          ${verdict}
          <button class="btn primary" id="lq-again">Refaire</button>
          <button class="btn" id="lq-home">Retour au parcours</button>
        </div>`;
      el("lq-again").addEventListener("click", () => (opts && opts.onAgain ? opts.onAgain() : renderUnits()));
      el("lq-home").addEventListener("click", () => renderUnits());
    }

    renderQ();
  }

  return { start };
})();
