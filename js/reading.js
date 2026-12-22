window.Reading = (function () {
  function el(id) {
    return document.getElementById(id);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function textsFor(level) {
    return window.CONTENT.reading.filter((t) => t.level === level);
  }

  function start(level) {
    const texts = textsFor(level);
    if (!texts.length) {
      el("view").innerHTML = `
        <h2>📖 Lecture</h2>
        <div class="card center">
          <h3>Pas encore de texte pour le niveau ${level}</h3>
          <p class="muted">Les lectures pour ce niveau arrivent bientôt. En attendant, essaie les quiz, la grammaire ou les dictées !</p>
        </div>`;
      return;
    }
    el("view").innerHTML = `
      <h2>📖 Lecture</h2>
      <p class="muted">Lis le texte, puis réponds aux questions de compréhension. Clique sur un mot pour le chercher dans le dictionnaire.</p>
      <div class="lesson-list">
        ${texts
          .map(
            (t, i) => `
          <button class="card lesson-card" data-i="${i}">
            <span class="lesson-title">📄 ${esc(t.title)}</span>
            <span class="muted small">${t.questions.length} questions · niveau ${t.level}</span>
          </button>`
          )
          .join("")}
      </div>`;
    document.querySelectorAll(".lesson-card").forEach((btn) =>
      btn.addEventListener("click", () => renderText(texts[Number(btn.dataset.i)], texts))
    );
  }

  function renderText(text, texts) {
    el("view").innerHTML = `
      <button class="btn link" id="rd-back">← Autres textes</button>
      <div class="card">
        <h3>${esc(text.title)}</h3>
        <p class="reading-text">${text.text
          .split(" ")
          .map((w) => `<span class="word" data-word="${esc(w.replace(/[^A-Za-z'’-]/g, ""))}">${esc(w)}</span>`)
          .join(" ")}</p>
        <div class="row-center">
          <button class="btn" id="rd-listen">🔊 Écouter le texte</button>
          <button class="btn" id="rd-slow">🐢 Lentement</button>
        </div>
      </div>
      <h4>Questions de compréhension</h4>
      <div id="rd-questions"></div>
      <div id="rd-result"></div>`;

    el("rd-back").addEventListener("click", () => start(window.Storage.load().level));
    el("rd-listen").addEventListener("click", () => window.Speech.speakChunks(text.text));
    el("rd-slow").addEventListener("click", () => window.Speech.speakChunks(text.text, null, 0.65));

    document.querySelectorAll(".word").forEach((span) => {
      span.addEventListener("click", () => {
        const w = span.dataset.word;
        if (w && w.length > 1) openWordPop(w);
      });
    });

    const qArea = el("rd-questions");
    let answered = 0;
    let correct = 0;

    text.questions.forEach((q, qi) => {
      const card = document.createElement("div");
      card.className = "card exercise";
      card.innerHTML = `
        <p><strong>${qi + 1}.</strong> ${esc(q.question)}</p>
        <div class="options">
          ${q.options.map((o) => `<button class="btn option" data-answer="${esc(o)}">${esc(o)}</button>`).join("")}
        </div>
        <p class="rd-hint muted small"></p>`;
      qArea.appendChild(card);

      card.querySelectorAll(".option").forEach((btn) =>
        btn.addEventListener("click", () => {
          if (card.dataset.done === "true") return;
          const ok = btn.dataset.answer === q.answer;
          card.dataset.done = "true";
          card.dataset.ok = ok ? "1" : "0";
          btn.classList.add(ok ? "correct" : "wrong");
          if (!ok) {
            card.querySelectorAll(".option").forEach((b) => {
              if (b.dataset.answer === q.answer) b.classList.add("correct");
            });
            card.querySelector(".rd-hint").textContent = `Bonne réponse : ${q.answer}`;
          }
          answered++;
          if (ok) correct++;
          if (answered === text.questions.length) finish(text, correct);
        })
      );
    });
  }

  function finish(text, correct) {
    const xp = correct * 15;
    window.Storage.addXp(xp);
    window.Storage.addStat("grammar");
    window.App.refreshHeader();
    el("rd-result").innerHTML = `
      <div class="card center">
        <p class="big">${correct}/${text.questions.length} bonnes réponses</p>
        <p class="muted">+${xp} XP</p>
        <button class="btn primary" id="rd-again">Autre texte</button>
      </div>`;
    el("rd-again").addEventListener("click", () => start(window.Storage.load().level));
    el("rd-result").scrollIntoView({ behavior: "smooth" });
  }

  function openWordPop(word) {
    const old = document.getElementById("word-pop-backdrop");
    if (old) old.remove();
    const overlay = document.createElement("div");
    overlay.className = "word-pop-backdrop";
    overlay.id = "word-pop-backdrop";
    overlay.innerHTML = `
      <div class="word-pop" role="dialog" title="Définition">
        <button class="wp-close" title="Fermer">✕</button>
        <div class="wp-body"><p class="muted small wp-loading">🔎 Recherche de « <strong>${esc(word)}</strong> »<span class="tdot"></span><span class="tdot"></span><span class="tdot"></span></p></div>
      </div>`;
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    const close = () => {
      document.removeEventListener("keydown", onKey);
      overlay.classList.add("closing");
      setTimeout(() => overlay.remove(), 160);
    };
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) close();
    });
    overlay.querySelector(".wp-close").addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    document.body.appendChild(overlay);

    window.Speech.lookupAudio(word);
    window.Dictionary.lookup(word).then((d) => {
      const body = overlay.querySelector(".wp-body");
      if (!body) return;
      if (!d) {
        body.innerHTML = `
          <p>😕 Aucune définition trouvée pour « <strong>${esc(word)}</strong> ».</p>
          <div class="wp-actions"><button class="btn small-btn" id="wp-full">Ouvrir dans le dico</button></div>`;
        wireFooter(body, close, word);
        return;
      }
      body.innerHTML = `
        <div class="wp-head">
          <div>
            <p class="dict-word">${esc(d.word)}</p>
            ${d.phonetic ? `<p class="ipa">${esc(d.phonetic)}</p>` : ""}
            ${d.fr ? `<p class="translation">🇫🇷 ${esc(d.fr)}</p>` : `<p class="muted small">Traduction indisponible (connexion ?).</p>`}
          </div>
          ${window.Speech.supportedSpeak() ? `<button class="btn btn-ico" id="wp-speak" title="Prononcer">🔊</button>` : ""}
        </div>
        ${d.definitions.map((x) => `
        <div class="wp-def">
          ${x.pos ? `<p class="pos">${esc(x.pos)}</p>` : ""}
          <p>${esc(x.def)}</p>
          ${x.example ? `<p class="example">« ${esc(x.example)} »</p>` : ""}
        </div>`).join("")}
        ${d.synonyms.length ? `<p class="muted small">Synonymes : ${d.synonyms.map((t) => esc(t)).join(", ")}</p>` : ""}
        ${d.alternatives.length ? `<p class="muted small">Autres traductions : ${d.alternatives.map((t) => esc(t)).join(", ")}</p>` : ""}
        <div class="wp-actions">
          ${d.fr ? `<button class="btn success small-btn" id="wp-add">＋ Ajouter aux flashcards</button>` : ""}
          <button class="btn small-btn" id="wp-full">Ouvrir dans le dico</button>
        </div>`;
      wireFooter(body, close, d.word, d.fr);
    });
  }

  function wireFooter(body, close, word, fr) {
    const sp = body.querySelector("#wp-speak");
    if (sp) sp.addEventListener("click", () => window.Speech.speakSmart(word));
    const add = body.querySelector("#wp-add");
    if (add) {
      add.addEventListener("click", () => {
        window.Storage.addCustomWord({ en: word, fr: fr || word });
        add.textContent = "✓ Ajouté !";
        add.disabled = true;
      });
    }
    const full = body.querySelector("#wp-full");
    if (full) {
      full.addEventListener("click", () => {
        close();
        window.App.go("dictionary");
        window.Dictionary.search(word);
      });
    }
  }

  return { start };
})();
