(function () {
  function el(id) {
    return document.getElementById(id);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  const views = {
    home: renderHome,
    vocab: () => window.Flashcards.start(currentLevel()),
    quiz: () => window.Quiz.start(currentLevel()),
    grammar: () => window.Grammar.start(currentLevel()),
    listening: () => window.Listening.start(currentLevel(), "listen"),
    speaking: () => window.Listening.start(currentLevel(), "speak"),
    dictation: () => window.Dictation.start(currentLevel()),
    reading: () => window.Reading.start(currentLevel()),
    dictionary: () => window.Dictionary.start(),
    progress: renderProgress
  };

  function currentLevel() {
    return window.Storage.load().level;
  }

  function refreshHeader() {
    const s = window.Storage.load();
    el("xp-value").textContent = s.xp;
    el("streak-value").textContent = s.streak;
  }

  function renderLevelPicker() {
    const s = window.Storage.load();
    el("level-picker").innerHTML = window.CONTENT.levels
      .map(
        (l) => `
      <button class="level-pill ${l.id === s.level ? "active" : ""}" data-level="${l.id}" style="--level-color:${l.color}">
        <span class="lv-id">${l.id}</span><span class="lv-name">${l.name}</span>
      </button>`
      )
      .join("");
    document.querySelectorAll(".level-pill").forEach((btn) =>
      btn.addEventListener("click", () => {
        window.Storage.setLevel(btn.dataset.level);
        renderLevelPicker();
        go(el("nav").dataset.view || "home");
      })
    );
  }

  function renderHome() {
    const s = window.Storage.load();
    const level = window.CONTENT.levels.find((l) => l.id === s.level);
    const cards = window.CONTENT.vocabulary.filter((w) => w.level === s.level).length;
    const due = window.Flashcards && countDue(s.level);
    el("view").innerHTML = `
      <h2>Bonjour ! 👋</h2>
      <p class="muted">Niveau actuel : <strong style="color:${level.color}">${level.id} — ${level.name}</strong></p>
      <div class="home-grid">
        <a class="card home-card" href="#" data-go="dictionary">
          <span class="home-emoji">🔎</span>
          <span class="home-title">Dictionnaire</span>
          <span class="muted small">Définitions réelles, IPA, audio natif</span>
        </a>
        <a class="card home-card" href="#" data-go="vocab">
          <span class="home-emoji">🃏</span>
          <span class="home-title">Flashcards</span>
          <span class="muted small">${cards} mots · ${due} à réviser aujourd'hui</span>
        </a>
        <a class="card home-card" href="#" data-go="quiz">
          <span class="home-emoji">📝</span>
          <span class="home-title">Quiz</span>
          <span class="muted small">QCM, phrases à trous, appariement</span>
        </a>
        <a class="card home-card" href="#" data-go="grammar">
          <span class="home-emoji">📚</span>
          <span class="home-title">Grammaire</span>
          <span class="muted small">Leçons + exercices corrigés</span>
        </a>
        <a class="card home-card" href="#" data-go="listening">
          <span class="home-emoji">🎧</span>
          <span class="home-title">Écoute</span>
          <span class="muted small">Compréhension orale</span>
        </a>
        <a class="card home-card" href="#" data-go="dictation">
          <span class="home-emoji">✍️</span>
          <span class="home-title">Dictée</span>
          <span class="muted small">Écris ce que tu entends</span>
        </a>
        <a class="card home-card" href="#" data-go="speaking">
          <span class="home-emoji">🎤</span>
          <span class="home-title">Prononciation</span>
          <span class="muted small">Parle et suis ta précision</span>
        </a>
        <a class="card home-card" href="#" data-go="reading">
          <span class="home-emoji">📖</span>
          <span class="home-title">Lecture</span>
          <span class="muted small">Textes gradués + compréhension</span>
        </a>
        <a class="card home-card" href="#" data-go="progress">
          <span class="home-emoji">📈</span>
          <span class="home-title">Progrès</span>
          <span class="muted small">${s.xp} XP · série de ${s.streak} jour(s)</span>
        </a>
      </div>`;
    document.querySelectorAll("[data-go]").forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        go(a.dataset.go);
      })
    );
  }

  function countDue(level) {
    const today = window.Storage.today();
    return window.CONTENT.vocabulary
      .filter((w) => w.level === level)
      .concat(window.Storage.getCustomWords())
      .filter((w) => window.Storage.getSrsCard(w.en).due <= today).length;
  }

  function renderProgress() {
    const s = window.Storage.load();
    const st = s.stats;
    const total = Object.values(st).reduce((a, b) => a + b, 0);
    const nextLevelXp = Math.ceil((s.xp + 1) / 100) * 100;
    el("view").innerHTML = `
      <h2>Ta progression</h2>
      <div class="card">
        <p><strong>${s.xp} XP</strong> · prochaine palier à ${nextLevelXp} XP</p>
        <div class="progress-line big"><div class="progress-fill" style="width:${(s.xp % 100)}%"></div></div>
        <p class="muted">🔥 Série : ${s.streak} jour(s) consécutif(s)</p>
      </div>
      <div class="stat-grid">
        <div class="card stat"><p class="big">${st.quiz}</p><p class="muted">questions de quiz</p></div>
        <div class="card stat"><p class="big">${st.flashcards}</p><p class="muted">cartes révisées</p></div>
        <div class="card stat"><p class="big">${st.grammar}</p><p class="muted">exercices de grammaire/lecture</p></div>
        <div class="card stat"><p class="big">${st.listening}</p><p class="muted">exercices d'écoute/parole</p></div>
        <div class="card stat"><p class="big">${st.dictation || 0}</p><p class="muted">dictées</p></div>
        <div class="card stat"><p class="big">${s.customWords.length}</p><p class="muted">mots ajoutés au dico</p></div>
        <div class="card stat"><p class="big">${total}</p><p class="muted">activités au total</p></div>
      </div>
      <div class="card">
        <h3>Réinitialiser</h3>
        <p class="muted">Efface XP, série et avancement des flashcards.</p>
        <button class="btn danger" id="reset-progress">Tout réinitialiser</button>
      </div>`;
    el("reset-progress").addEventListener("click", () => {
      if (confirm("Effacer toute ta progression ?")) {
        window.Storage.resetProgress();
        refreshHeader();
        renderLevelPicker();
        go("home");
      }
    });
  }

  function go(view) {
    const nav = el("nav");
    nav.dataset.view = view;
    document.querySelectorAll(".nav-btn").forEach((b) =>
      b.classList.toggle("active", b.dataset.view === view)
    );
    renderLevelPicker();
    (views[view] || renderHome)();
    window.scrollTo(0, 0);
  }

  function init() {
    document.querySelectorAll(".nav-btn").forEach((btn) =>
      btn.addEventListener("click", () => go(btn.dataset.view))
    );
    refreshHeader();
    go("home");
    if (window.Speech.supportedSpeak()) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
    }
  }

  document.addEventListener("DOMContentLoaded", init);

  window.App = { refreshHeader, go };
})();
