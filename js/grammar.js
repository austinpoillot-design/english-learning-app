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
      <div id="gr-result"></div>`;

    el("gr-back").addEventListener("click", () => renderList(lessons));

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

  return { start };
})();
