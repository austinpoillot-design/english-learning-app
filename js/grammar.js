window.Grammar = (function () {
  let lessonIndex = 0;

  function el(id) {
    return document.getElementById(id);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function lessonsFor(level) {
    return window.CONTENT.grammar.filter((l) => l.level === level);
  }

  function start(level) {
    const lessons = lessonsFor(level);
    if (!lessons.length) {
      el("view").innerHTML = "<p class='muted'>Pas encore de leçon pour ce niveau.</p>";
      return;
    }
    lessonIndex = 0;
    renderList(lessons);
  }

  function renderList(lessons) {
    el("view").innerHTML = `
      <div class="lesson-list">
        ${lessons
          .map(
            (l, i) => `
          <button class="card lesson-card" data-i="${i}">
            <span class="lesson-title">${esc(l.title)}</span>
            <span class="muted small">${l.exercises.length} exercice(s)</span>
          </button>`
          )
          .join("")}
      </div>`;
    document.querySelectorAll(".lesson-card").forEach((btn) =>
      btn.addEventListener("click", () => {
        lessonIndex = Number(btn.dataset.i);
        renderLesson(lessons);
      })
    );
  }

  function renderLesson(lessons) {
    const lesson = lessons[lessonIndex];
    el("view").innerHTML = `
      <button class="btn link" id="gr-back">← Toutes les leçons</button>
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

    el("gr-back").addEventListener("click", () => renderList(lessons));
    el("gr-quiz").addEventListener("click", () => startLessonQuiz(lesson));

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
      wireExercise(wrapper, ex);
    });
  }

  function normalize(s) {
    return String(s).toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").trim();
  }

  function wireExercise(wrapper, ex) {
    const hint = wrapper.querySelector(".gr-hint");
    if (ex.type === "mcq") {
      wrapper.querySelectorAll(".option").forEach((btn) =>
        btn.addEventListener("click", () => {
          const ok = btn.dataset.answer === ex.answer;
          btn.classList.add(ok ? "correct" : "wrong");
          if (!ok) hint.textContent = `Réponse : ${ex.answer}. ${ex.hint || ""}`;
          else hint.textContent = ex.hint || "";
          record(ok, wrapper, ex);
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
        record(ok, wrapper, ex);
      });
    }
  }

  function record(ok, wrapper, ex) {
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
      window.App.refreshHeader();
      el("gr-result").innerHTML = `
        <div class="card center">
          <p class="big">${good}/${all.length} réussis</p>
          <p class="muted">+${xp} XP</p>
          <button class="btn primary" id="gr-again">Autre leçon</button>
        </div>`;
      el("gr-again").addEventListener("click", () => start(window.Storage.load().level));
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

  function startLessonQuiz(lesson) {
    const qs = shuffle(lesson.exercises);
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
        <p class="muted small">🎯 ${esc(lesson.title)} — Question ${qi + 1}/${qs.length} · Score : ${score}</p>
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
      const xp = score * 10;
      window.Storage.addXp(xp);
      window.Storage.addStat("grammar");
      window.App.refreshHeader();
      el("view").innerHTML = `
        <div class="card center">
          <h3>Quiz terminé 🎯</h3>
          <p class="big">${score}/${qs.length} bonnes réponses</p>
          <p class="muted">+${xp} XP — ${esc(lesson.title)}</p>
          <button class="btn primary" id="lq-again">Refaire le quiz</button>
        </div>`;
      el("lq-again").addEventListener("click", () => startLessonQuiz(lesson));
    }

    renderQ();
  }

  return { start };
})();
