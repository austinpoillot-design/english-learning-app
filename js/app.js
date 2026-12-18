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
    tutor: () => window.Tutor.start(),
    progress: renderProgress
  };

  function currentLevel() {
    return window.Storage.load().level;
  }

  function refreshHeader() {
    const s = window.Storage.load();
    el("xp-value").textContent = s.xp;
    el("streak-value").textContent = s.streak;
    const bar = el("xp-bar");
    if (bar) bar.style.width = (s.xp % 100) + "%";
  }

  function renderLevelPicker() {
    const s = window.Storage.load();
    el("level-picker").innerHTML = window.CONTENT.levels
      .map(
        (l) => `
      <button class="level-pill ${l.id === s.level ? "active" : ""}" data-level="${l.id}" style="--level-color:${l.color}" title="${l.id} — ${l.name}">${l.id}</button>`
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
    const due = countDue(s.level);
    const hour = new Date().getHours();
    const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
    const pseudo = window.Auth && window.Auth.getPseudo ? window.Auth.getPseudo() : "";
    const wordsKnown = window.CONTENT.vocabulary.filter((w) => window.Storage.getSrsCard(w.en).box >= 3).length + s.customWords.length;
    const percent = Math.min(100, Math.round((wordsKnown / window.CONTENT.vocabulary.length) * 100));

    el("view").innerHTML = `
      <div class="hero">
        <div>
          <h2>${greeting}${pseudo ? ", " + esc(pseudo) : ""} 👋</h2>
          <p class="sub">Niveau <strong>${level.id}</strong> — ${level.name} · ${due} carte(s) à réviser aujourd'hui</p>
        </div>
        <div class="hero-badge">
          <div>
            <div class="score">${percent}<span style="font-size:1rem">%</span></div>
            <div class="score-label">mots acquis</div>
          </div>
        </div>
      </div>
      <div class="home-grid">
        <a class="card home-card acc-lav" href="#" data-go="dictionary">
          <span class="home-emoji">🔎</span>
          <span class="home-title">Dictionnaire</span>
          <span class="tag">audio natif · IPA</span>
        </a>
        <a class="card home-card acc-mint" href="#" data-go="vocab">
          <span class="home-emoji">🃏</span>
          <span class="home-title">Flashcards</span>
          <span class="tag">${cards} mots · révision espacée</span>
        </a>
        <a class="card home-card acc-sky" href="#" data-go="quiz">
          <span class="home-emoji">📝</span>
          <span class="home-title">Quiz</span>
          <span class="tag">QCM · trous · paires</span>
        </a>
        <a class="card home-card acc-peach" href="#" data-go="grammar">
          <span class="home-emoji">📚</span>
          <span class="home-title">Grammaire</span>
          <span class="tag">leçons + exercices</span>
        </a>
        <a class="card home-card acc-pink" href="#" data-go="listening">
          <span class="home-emoji">🎧</span>
          <span class="home-title">Écoute</span>
          <span class="tag">compréhension orale</span>
        </a>
        <a class="card home-card acc-butter" href="#" data-go="dictation">
          <span class="home-emoji">✍️</span>
          <span class="home-title">Dictée</span>
          <span class="tag">écris ce que tu entends</span>
        </a>
        <a class="card home-card acc-mint" href="#" data-go="speaking">
          <span class="home-emoji">🎤</span>
          <span class="home-title">Prononciation</span>
          <span class="tag">score de précision</span>
        </a>
        <a class="card home-card acc-sky" href="#" data-go="reading">
          <span class="home-emoji">📖</span>
          <span class="home-title">Lecture</span>
          <span class="tag">textes gradués</span>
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
    const sheetViews = ["grammar", "listening", "dictation", "speaking", "reading", "progress", "tutor"];
    document.querySelectorAll(".nav-btn").forEach((b) =>
      b.classList.toggle("active", b.dataset.view === view)
    );
    document.querySelectorAll(".tab-btn").forEach((b) =>
      b.classList.toggle("active", b.dataset.view === view || (b.dataset.view === "more" && sheetViews.includes(view)))
    );
    renderLevelPicker();
    (views[view] || renderHome)();
    window.scrollTo(0, 0);
  }

  function closeSheet() {
    el("more-sheet").classList.remove("open");
    el("tabbar-backdrop").classList.remove("open");
  }

  function init() {
    document.querySelectorAll(".nav-btn").forEach((btn) =>
      btn.addEventListener("click", () => go(btn.dataset.view))
    );
    document.querySelectorAll(".tab-btn").forEach((btn) =>
      btn.addEventListener("click", () => {
        if (btn.dataset.view === "more") {
          el("more-sheet").classList.add("open");
          el("tabbar-backdrop").classList.add("open");
        } else {
          closeSheet();
          go(btn.dataset.view);
        }
      })
    );
    document.querySelectorAll(".sheet-btn").forEach((btn) =>
      btn.addEventListener("click", () => {
        closeSheet();
        go(btn.dataset.view);
      })
    );
    el("tabbar-backdrop").addEventListener("click", closeSheet);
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
