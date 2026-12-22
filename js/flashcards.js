window.Flashcards = (function () {
  let queue = [];
  let done = 0;
  let total = 0;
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
      .replace(/[.!?,;:"']/g, "")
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

  function buildSession(level) {
    const today = window.Storage.today();
    const words = allWords(level);
    const seen = words.filter((w) => window.Storage.getSrsCard(w.en).reviews > 0);
    const fresh = words.filter((w) => window.Storage.getSrsCard(w.en).reviews === 0);
    return shuffle(shuffle(fresh).slice(0, 5).concat(shuffle(seen).filter((w) => window.Storage.getSrsCard(w.en).due <= today).slice(0, 12)));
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
    current = { word, mode: missed.has(word.en) ? "type" : pickMode(), first: !missed.has(word.en) };
    feedback = null;
    render();
  }

  function render() {
    const word = current.word;
    const input = current.mode === "type";
    el("view").innerHTML = `
      <div class="progress-line"><div class="progress-fill" style="width:${total ? (done / total) * 100 : 100}%"></div></div>
      <p class="muted small">Révision ${done + 1}/${total} · ${input ? "traduis en anglais" : "choisis la bonne traduction"}</p>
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
      <div class="gr-options" id="fc-options">
        ${mcqOptions(word).map((o) => `<button class="btn opt" data-opt="${esc(o)}">${esc(o)}</button>`).join("")}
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
      el("fc-speak").addEventListener("click", () => window.Speech.speakSmart(word.en));
      el("fc-options").querySelectorAll("[data-opt]").forEach((b) =>
        b.addEventListener("click", () => grade(b.dataset.opt))
      );
    }
  }

  function renderFeedback() {
    const ok = feedback.correct;
    return `
      <div class="feedback ${ok ? "good" : "bad"}" style="padding:10px 14px">
        <p><strong>${ok ? "✓ Exact !" : "✗ Presque…"}</strong> <span class="pip-face">${window.icon(ok ? "pip" : "pip-wait")}</span></p>
        <p class="small"><strong>${esc(feedback.word.en)}</strong> — ${esc(feedback.word.fr)}</p>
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
      feedback = { correct: true, word };
    } else {
      window.Storage.addXp(current.first ? 2 : 0);
      missed.add(word.en);
      queue.push(word);
      total++;
      feedback = { correct: false, word };
    }
    render();
    window.App.refreshHeader();
  }

  function finishSession() {
    window.Storage.addXp(10);
    window.App.refreshHeader();
    const pct = attempts ? Math.round((firstTry / attempts) * 100) : 0;
    el("view").innerHTML = `
      <div class="card center">
        <p class="win-pip">${window.icon("pip-star")}</p>
        <h3 class="win-title">Séance terminée !</h3>
        <p class="muted">${done} carte(s) revues · ${firstTry}/${attempts} du premier coup (${pct}%)</p>
        <p class="muted small">Les mots ratés reviendront plus souvent — l'app a tout enregistré.</p>
      </div>`;
  }

  return { start };
})();
