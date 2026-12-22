window.Flashcards = (function () {
  let queue = [];
  let done = 0;
  let total = 0;
  let poolTotal = 0;
  let curLevel = "A1";
  let firstTry = 0;
  let attempts = 0;
  let current = null;
  let feedback = null;
  let missed = new Set();

  function el(id) {
    return document.getElementById(id);
  }

  function esc(s) {
    return String(s).replace(/[&<>\"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function normalize(s) {
    return String(s)
      .toLowerCase()
      .trim()
      .replace(/[.!?,;:\"']/g, "")
      .replace(/\s+/g, " ");
  }

  function accepts(entry, input) {
    const n = normalize(input);
    if (!n) return false;
    const full = normalize(entry.en);
    const bare = full.replace(/^to /, "");
    return n === full || (bare && n === bare);
  }

  function allWords(level) {
    return window.CONTENT.vocabulary
      .filter((w) => w.level === level)
      .concat(window.Storage.getCustomWords());
  }

  function dueWords(level) {
    const today = window.Storage.today();
    return allWords(level).filter((w) => window.Storage.getSrsCard(w.en).due <= today);
  }

  function buildSession(level) {
    const pool = dueWords(level);
    return shuffle(pool).slice(0, 5);
  }

  function pickMode() {
    return Math.random() < 0.5 ? "type" : "mcq";
  }

  function mcqOptions(word) {
    const distractors = shuffle(allWords(window.Storage.load().level).filter((w) => w.en !== word.en && w.fr !== word.fr))
      .slice(0, 3)
      .map((w) => w.fr);
    return shuffle([word.fr].concat(distractors));
  }

  function start(level) {
    curLevel = level;
    poolTotal = dueWords(level).length;
    queue = buildSession(level);
    missed = new Set();
    done = 0;
    total = queue.length;
    firstTry = 0;
    attempts = 0;
    feedback = null;
    if (!queue.length) {
      el("view").innerHTML = `
        <div class="card center">
          <h3>Aucune révision aujourd'hui 🎉</h3>
          <p class="muted">Tout est à jour pour ce niveau. Reviens demain, ou travaille avec le quiz, la grammaire ou Pip !</p>
        </div>`;
      return;
    }
    next();
  }

  function next() {
    if (!queue.length) return finishSession();
    const word = queue.shift();
    const options = current && current.word.en === word.en ? current.options : null;
    current = { word, mode: missed.has(word.en) ? "type" : pickMode(), first: !missed.has(word.en), options };
    feedback = null;
    render();
  }

  function render() {
    const word = current.word;
    const input = current.mode === "type";
    el("view").innerHTML = `
      <div class="progress-line"><div class="progress-fill" style="width:${total ? (done / total) * 100 : 100}%"></div></div>
      <p class="muted small"><strong>${total} carte${total > 1 ? "s" : ""} sur ${poolTotal}</strong> à revoir aujourd'hui · Révision ${done + 1}/${total} · ${input ? "traduis en anglais" : "choisis la bonne traduction"}</p>
      <div class="flashcard" id="fc-card">
        ${input
          ? `<p class="fc-fr">${esc(word.fr)}</p><p class="fc-hint muted">Écris le mot anglais</p>`
          : `<p class="fc-en">${esc(word.en)}</p><p class="fc-hint muted">Que signifie ce mot ?</p>`}
      </div>
      <div class="row-center">
        ${input ? "" : `<button class="btn btn-ico" id="fc-speak" title="Écouter">🔊</button>`}
      </div>
      ${feedback ? renderFeedback() : input ? `
      <form id="fc-form" class="chat-form">
        <input type="text" id="fc-input" class="text-input wide" placeholder="Ta réponse…" autocomplete="off" autocapitalize="off" spellcheck="false" />
        <button type="submit" class="btn primary">Valider</button>
      </form>` : `
      <div class="gr-options fc-options" id="fc-options">
        ${(current.options || mcqOptions(word)).map((o) => `<button class="btn opt" data-opt="${esc(o)}">${esc(o)}</button>`).join("")}
      </div>`}
      <p class="muted small center">${total - done} carte(s) restante(s)</p>`;

    if (feedback) {
      el("fc-next").addEventListener("click", () => next());
    } else if (input) {
      el("fc-form").addEventListener("submit", (e) => {
        e.preventDefault();
        grade(el("fc-input").value);
      });
      el("fc-input").focus();
    } else {
      if (!current.options) current.options = mcqOptions(word);
      el("fc-speak").addEventListener("click", () => window.Speech.speakSmart(word.en));
      el("fc-options").querySelectorAll("[data-opt]").forEach((b) =>
        b.addEventListener("click", () => grade(b.dataset.opt))
      );
    }
  }

  function renderFeedback() {
    const ok = feedback.correct;
    const word = feedback.word;
    let cardHtml;
    if (ok) {
      cardHtml = `<div class="flashcard fc-good"><p class="fc-en">${esc(word.en)}</p><p class="fc-fr">🇫🇷 ${esc(word.fr)}</p></div>`;
    } else if (feedback.mode === "mcq") {
      cardHtml = `<div class="fc-options no-interact">${(feedback.options || []).map((o) => {
        const isGood = normalize(o) === normalize(word.fr);
        const picked = normalize(o) === normalize(feedback.picked || "");
        return `<button class="btn ${isGood ? "opt-good" : picked ? "opt-bad" : ""}">${esc(o)}</button>`;
      }).join("")}</div>`;
    } else {
      cardHtml = `<div class="flashcard fc-shake"><p class="fc-fr">${esc(word.fr)}</p><p class="fc-hint muted">Réponse : <strong>${esc(word.en)}</strong></p></div>`;
    }
    return `
      ${cardHtml}
      <div class="feedback ${ok ? "good" : "bad"}" style="padding:10px 14px">
        <p><strong>${ok ? "✓ Exact !" : "✗ Presque…"}</strong> <span class="pip-face">${window.icon(ok ? "pip" : "pip-wait")}</span></p>
        <p class="small"><strong>${esc(word.en)}</strong> — ${esc(word.fr)}</p>
      </div>
      <div class="row-center" style="margin-top:10px">
        <button class="btn primary" id="fc-next">Suivant →</button>
      </div>`;
  }

  function grade(answer) {
    const word = current.word;
    const ok = current.mode === "mcq"
      ? normalize(answer) === normalize(word.fr)
      : accepts(word, answer);
    attempts++;
    if (ok && current.first) firstTry++;
    window.Storage.updateSrsCard(word.en, ok);
    if (ok) {
      window.Storage.addXp(current.first ? 5 : 2);
      done++;
      window.Storage.addStat("flashcards");
      feedback = { correct: true, word, mode: current.mode, options: current.options };
    } else {
      window.Storage.addXp(current.first ? 2 : 0);
      missed.add(word.en);
      queue.push(word);
      total++;
      feedback = { correct: false, word, mode: current.mode, options: current.options, picked: answer };
    }
    render();
    window.App.refreshHeader();
  }

  function finishSession() {
    window.Storage.addXp(10);
    window.App.refreshHeader();
    const pct = attempts ? Math.round((firstTry / attempts) * 100) : 0;
    const remaining = dueWords(curLevel).length;
    el("view").innerHTML = `
      <div class="card center">
        <p class="win-pip pip-jump">${window.icon("pip-star")}</p>
        <h3 class="win-title">Séance terminée !</h3>
        <p class="muted">${done} carte(s) revues · ${firstTry}/${attempts} du premier coup (${pct}%)</p>
        <p class="muted small">Les mots ratés reviendront plus souvent — l'app a tout enregistré.</p>
        ${remaining > 0 ? `
        <div class="row-center" style="margin-top:12px">
          <button class="btn primary" id="fc-more">Continuer (${Math.min(5, remaining)} de plus)</button>
        </div>` : `<p class="muted small">Tout est à jour pour ce niveau, bravo ! 🎉</p>`}
      </div>`;
    const more = el("fc-more");
    if (more) more.addEventListener("click", () => start(curLevel));
  }

  return { start };
})();
