window.Quiz = (function () {
  let current = null;
  let index = 0;
  let score = 0;
  let results = [];

  function el(id) {
    return document.getElementById(id);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function start(level) {
    const pool = window.CONTENT.quiz.filter((q) => q.level === level);
    current = shuffle(pool).slice(0, Math.min(6, pool.length));
    index = 0;
    score = 0;
    results = [];
    if (!current.length) {
      el("view").innerHTML = "<p class='muted'>Pas encore de questions pour ce niveau.</p>";
      return;
    }
    render();
  }

  function render() {
    const q = current[index];
    const area = el("view");
    let body = "";

    if (q.type === "mcq" || q.type === "blank" && q.options) {
      body = q.options
        .map((opt) => `<button class="btn option" data-answer="${esc(opt)}">${esc(opt)}</button>`)
        .join("");
    } else if (q.type === "blank") {
      body = `
        <form id="blank-form">
          <input type="text" id="blank-input" class="text-input" placeholder="Ta réponse…" autocomplete="off" />
          <button type="submit" class="btn primary">Valider</button>
        </form>`;
    } else if (q.type === "match") {
      const left = shuffle(q.pairs.map((p) => p[0]));
      const right = shuffle(q.pairs.map((p) => p[1]));
      body = `
        <div class="match-grid" id="match-grid">
          <div class="match-col">${left.map((l) => `<button class="btn option match-left" data-word="${esc(l)}">${esc(l)}</button>`).join("")}</div>
          <div class="match-col">${right.map((r) => `<button class="btn option match-right" data-word="${esc(r)}">${esc(r)}</button>`).join("")}</div>
        </div>
        <p class="muted">Clique un mot anglais puis sa traduction.</p>`;
    }

    area.innerHTML = `
      <div class="progress-line"><div class="progress-fill" style="width:${(index / current.length) * 100}%"></div></div>
      <p class="muted small">Question ${index + 1}/${current.length} · Score : ${score}</p>
      <h3 class="question">${esc(q.question || "Relie chaque mot anglais à sa traduction.")}</h3>
      <div class="options">${body}</div>
      <div id="quiz-feedback"></div>
    `;

    wire(q);
  }

  function wire(q) {
    if (q.type === "mcq" || (q.type === "blank" && q.options)) {
      document.querySelectorAll(".option").forEach((btn) =>
        btn.addEventListener("click", () => answer(btn.dataset.answer === q.answer, btn, q))
      );
    } else if (q.type === "blank") {
      el("blank-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const value = el("blank-input").value.trim();
        const ok = normalize(value) === normalize(q.answer);
        answer(ok, el("blank-input"), q, q.answer);
      });
    } else if (q.type === "match") {
      let selectedLeft = null;
      let matched = 0;
      document.querySelectorAll(".match-left").forEach((btn) =>
        btn.addEventListener("click", () => {
          document.querySelectorAll(".match-left").forEach((b) => b.classList.remove("selected"));
          btn.classList.add("selected");
          selectedLeft = btn;
        })
      );
      document.querySelectorAll(".match-right").forEach((btn) =>
        btn.addEventListener("click", () => {
          if (!selectedLeft) return;
          const en = selectedLeft.dataset.word;
          const pair = q.pairs.find((p) => p[0] === en);
          if (pair && pair[1] === btn.dataset.word) {
            selectedLeft.classList.add("correct");
            btn.classList.add("correct");
            selectedLeft.disabled = true;
            btn.disabled = true;
            matched++;
            if (matched === q.pairs.length) {
              score++;
              results.push(true);
              finishQuestion(true, null, q);
            }
          } else {
            selectedLeft.classList.add("wrong");
            btn.classList.add("wrong");
            setTimeout(() => {
              selectedLeft && selectedLeft.classList.remove("wrong", "selected");
              btn.classList.remove("wrong");
            }, 500);
          }
          selectedLeft = null;
        })
      );
    }
  }

  function answer(ok, node, q, expected) {
    score += ok ? 1 : 0;
    results.push(ok);
    if (node && node.classList) node.classList.add(ok ? "correct" : "wrong");
    finishQuestion(ok, expected, q);
  }

  function finishQuestion(ok, expected, q) {
    if (!ok) {
      window.Storage.recordMistake("quiz", (q.question || "appariement de mots") + " → " + (expected || q.answer || ""));
    }
    const fb = el("quiz-feedback");
    fb.innerHTML = `
      <div class="feedback ${ok ? "good" : "bad"}">
        <p><strong>${ok ? "✓ Correct !" : "✗ Presque…"}</strong> <span class="pip-face">${window.icon(ok ? "pip" : "pip-wait")}</span></p>
        ${!ok && expected ? `<p>Réponse attendue : <strong>${esc(expected)}</strong></p>` : ""}
        ${!ok && !expected && q.answer ? `<p>Réponse : <strong>${esc(q.answer)}</strong></p>` : ""}
        ${q.hint ? `<p class="muted">${esc(q.hint)}</p>` : ""}
      </div>
      <button class="btn primary" id="quiz-next">${index + 1 < current.length ? "Question suivante →" : "Voir le résultat"}</button>
    `;
    el("quiz-next").addEventListener("click", () => {
      index++;
      if (index < current.length) render();
      else finish();
    });
  }

  function finish() {
    const xp = score * 10;
    window.Storage.addXp(xp);
    window.Storage.addStat("quiz");
    window.App.refreshHeader();
    el("view").innerHTML = `
      <div class="card center">
        <p class="win-pip">${window.icon("pip-star")}</p>
        <h3 class="win-title">Nice one!</h3>
        <p class="big">${score}/${current.length} bonnes réponses</p>
        <p class="muted">+${xp} XP — ta pile s'épaissit.</p>
        <button class="btn primary" id="quiz-restart">Refaire un quiz</button>
      </div>`;
    el("quiz-restart").addEventListener("click", () => start(window.Storage.load().level));
  }

  function normalize(s) {
    return s.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").trim();
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  return { start };
})();
