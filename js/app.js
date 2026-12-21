(function () {
  function el(id) {
    return document.getElementById(id);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  const NAV_ITEMS = [
    { view: "home", label: "Accueil", icon: "home" },
    { view: "dictionary", label: "Dictionnaire", icon: "dictionary" },
    { view: "vocab", label: "Flashcards", icon: "flashcards" },
    { view: "quiz", label: "Quiz", icon: "quiz" },
    { view: "grammar", label: "Grammaire", icon: "grammar" },
    { view: "listening", label: "Écoute", icon: "listening" },
    { view: "dictation", label: "Dictée", icon: "dictation" },
    { view: "speaking", label: "Prononciation", icon: "speaking" },
    { view: "reading", label: "Lecture", icon: "reading" },
    { view: "tutor", label: "Tuteur IA · β", icon: "tutor" },
    { view: "progress", label: "Progrès", icon: "progress" },
    { view: "profile", label: "Profil", icon: "profile" }
  ];

  const TABS = [
    { view: "home", label: "Accueil", icon: "home" },
    { view: "dictionary", label: "Dico", icon: "dictionary" },
    { view: "vocab", label: "Cartes", icon: "flashcards" },
    { view: "quiz", label: "Quiz", icon: "quiz" }
  ];

  const SHEET_ITEMS = [
    { view: "grammar", label: "Grammaire", icon: "grammar", acc: "acc-peach" },
    { view: "listening", label: "Écoute", icon: "listening", acc: "acc-pink" },
    { view: "dictation", label: "Dictée", icon: "dictation", acc: "acc-butter" },
    { view: "speaking", label: "Voix", icon: "speaking", acc: "acc-mint" },
    { view: "reading", label: "Lecture", icon: "reading", acc: "acc-sky" },
    { view: "tutor", label: "Tuteur IA · β", icon: "tutor", acc: "acc-peach" },
    { view: "progress", label: "Progrès", icon: "progress", acc: "acc-lav" },
    { view: "profile", label: "Profil", icon: "profile", acc: "acc-sky" }
  ];

  const HOME_MODULES = [
    { view: "dictionary", label: "Dictionnaire", icon: "dictionary", acc: "acc-lav", tag: "définitions · audio natif" },
    { view: "vocab", label: "Flashcards", icon: "flashcards", acc: "acc-mint", tag: "révision espacée" },
    { view: "quiz", label: "Quiz", icon: "quiz", acc: "acc-sky", tag: "QCM · trous · paires" },
    { view: "grammar", label: "Grammaire", icon: "grammar", acc: "acc-peach", tag: "leçons + exercices" },
    { view: "listening", label: "Écoute", icon: "listening", acc: "acc-pink", tag: "compréhension orale" },
    { view: "dictation", label: "Dictée", icon: "dictation", acc: "acc-butter", tag: "écris ce que tu entends" },
    { view: "speaking", label: "Prononciation", icon: "speaking", acc: "acc-mint", tag: "score de précision" },
    { view: "reading", label: "Lecture", icon: "reading", acc: "acc-sky", tag: "textes gradués" },
    { view: "tutor", label: "Tuteur IA", icon: "tutor", acc: "acc-peach", tag: "personnalisé · bêta" }
  ];

  const ACTIVITY_LABELS = {
    dictionary: "Dictionnaire", vocab: "Flashcards", quiz: "Quiz", grammar: "Grammaire",
    listening: "Écoute", dictation: "Dictée", speaking: "Prononciation", reading: "Lecture",
    tutor: "Tuteur IA", progress: "Progrès", profile: "Profil", home: "Accueil"
  };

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
    onboarding: () => window.Onboarding.start(),
    profile: () => window.Profile.start(),
    progress: renderProgress
  };

  function currentLevel() {
    return window.Storage.load().level;
  }

  function refreshHeader() {
    const s = window.Storage.load();
    const daily = s.dailyXp && s.dailyXp.date === window.Storage.today() ? s.dailyXp.xp : 0;
    const goal = window.Storage.dailyGoalXp();
    el("xp-value").textContent = daily;
    el("xp-goal").textContent = goal;
    el("streak-value").textContent = s.streak;
    const bar = el("xp-bar");
    if (bar) bar.style.width = Math.min(100, Math.round((daily / goal) * 100)) + "%";
    const chip = el("user-chip");
    if (chip) {
      chip.style.display = "flex";
      el("user-pseudo").textContent = window.Auth.getPseudo() || "Apprenant";
      el("user-avatar").textContent = s.profile.avatar || "🙂";
    }
  }

  function renderLevelPills(containerId, current) {
    const c = el(containerId);
    if (!c) return;
    c.innerHTML = window.CONTENT.levels
      .map(
        (l) =>
          `<button class="level-pill ${l.id === current ? "active" : ""}" data-level="${l.id}" style="--level-color:${l.color}" title="${l.name}">${l.id}</button>`
      )
      .join("");
    c.querySelectorAll(".level-pill").forEach((btn) =>
      btn.addEventListener("click", () => {
        window.Storage.setLevel(btn.dataset.level);
        refreshHeader();
        go(el("nav").dataset.view || "home");
      })
    );
  }

  function buildNav() {
    const nav = el("nav");
    nav.innerHTML = NAV_ITEMS.map(
      (item) =>
        `<button class="nav-btn" data-view="${item.view}"><span class="nav-ico">${window.icon(item.icon)}</span> ${item.label}</button>`
    ).join("");
    nav.querySelectorAll(".nav-btn").forEach((btn) =>
      btn.addEventListener("click", () => go(btn.dataset.view))
    );
  }

  function buildTabbar() {
    const tabbar = el("tabbar");
    tabbar.innerHTML = TABS.map(
      (t) =>
        `<button class="tab-btn" data-view="${t.view}"><span class="tab-ico">${window.icon(t.icon)}</span><span class="tab-label">${t.label}</span></button>`
    ).join("") +
      `<button class="tab-btn tab-more" data-view="more"><span class="tab-ico">${window.icon("sparkles")}</span><span class="tab-label">Plus</span></button>`;
    tabbar.querySelectorAll(".tab-btn").forEach((btn) =>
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

    const sheet = el("more-sheet");
    sheet.querySelector(".sheet-grid").innerHTML = SHEET_ITEMS.map(
      (s) =>
        `<button class="sheet-btn ${s.acc}" data-view="${s.view}">${window.icon(s.icon)}<span>${s.label}</span></button>`
    ).join("");
    sheet.querySelectorAll(".sheet-btn").forEach((btn) =>
      btn.addEventListener("click", () => {
        closeSheet();
        go(btn.dataset.view);
      })
    );
    el("tabbar-backdrop").addEventListener("click", closeSheet);
  }

  function closeSheet() {
    el("more-sheet").classList.remove("open");
    el("tabbar-backdrop").classList.remove("open");
  }

  function go(view) {
    const nav = el("nav");
    nav.dataset.view = view;
    document.body.dataset.view = view;
    const sheetViews = SHEET_ITEMS.map((s) => s.view);
    document.querySelectorAll(".nav-btn, .tab-btn").forEach((b) => {
      if (b.dataset.view === "more") return;
      const active = b.dataset.view === view || (b.dataset.view === "more" && false);
      b.classList.toggle("active", active);
    });
    const moreActive = sheetViews.includes(view);
    const moreBtn = document.querySelector(".tab-more");
    if (moreBtn) moreBtn.classList.toggle("active", moreActive);
    if (view !== "onboarding") window.Storage.setLastActivity(view);
    (views[view] || renderHome)();
    window.scrollTo(0, 0);
  }

  function routeAfterAuth() {
    const s = window.Storage.load();
    if (window.Auth.getUserId() && !s.profile.onboarded && window.Auth.isFreshSignup()) go("onboarding");
    else go("home");
  }

  function countDue(level) {
    const today = window.Storage.today();
    return window.CONTENT.vocabulary
      .filter((w) => w.level === level)
      .concat(window.Storage.getCustomWords())
      .filter((w) => window.Storage.getSrsCard(w.en).due <= today).length;
  }

  function wordsKnown() {
    const s = window.Storage.load();
    return (
      window.CONTENT.vocabulary.filter((w) => window.Storage.getSrsCard(w.en).box >= 3).length +
      s.customWords.filter((w) => window.Storage.getSrsCard(w.en).box >= 3).length
    );
  }

  function renderHome() {
    const s = window.Storage.load();
    const level = window.CONTENT.levels.find((l) => l.id === s.level);
    const due = countDue(s.level);
    const daily = s.dailyXp && s.dailyXp.date === window.Storage.today() ? s.dailyXp.xp : 0;
    const goal = window.Storage.dailyGoalXp();
    const pct = Math.min(100, Math.round((daily / goal) * 100));
    const hour = new Date().getHours();
    const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
    const pseudo = window.Auth.getPseudo() || "apprenant";
    const known = wordsKnown();
    const totalActivities = Object.values(s.stats).reduce((a, b) => a + b, 0);
    const last = s.lastActivity && ACTIVITY_LABELS[s.lastActivity] && s.lastActivity !== "home" ? s.lastActivity : null;
    const objectiveNames = { voyage: "Voyager", travail: "Travailler en anglais", examens: "Réussir un examen", culture: "Culture & séries" };

    const pileColors = ["lav", "butter", "sky", "lav", "butter"];
    const pileHtml = window.CONTENT.levels
      .map((l, i) => {
        const inLevel = window.CONTENT.vocabulary.filter((w) => w.level === l.id);
        const acquired = inLevel.filter((w) => window.Storage.getSrsCard(w.en).box >= 3).length;
        return `
        <a class="pile" href="#" data-go="vocab" title="Réviser ${l.id}">
          <span class="sheet s3"></span><span class="sheet s2"></span><span class="sheet"></span>
          <span class="top acc-${pileColors[i % pileColors.length]}">
            <span class="t">${l.id} ${l.name}</span>
            <span class="n">${acquired}/${inLevel.length} mots</span>
            <span class="fold"></span>
          </span>
        </a>`;
      })
      .join("") + `
        <a class="pile" href="#" data-go="dictionary" title="Mes mots ajoutés">
          <span class="sheet s3"></span><span class="sheet s2"></span><span class="sheet"></span>
          <span class="top acc-peach">
            <span class="t">Mes mots</span>
            <span class="n">${s.customWords.length} mots</span>
            <span class="fold"></span>
          </span>
        </a>`;

    el("view").innerHTML = `
      <div class="hero acc-lav">
        <div class="hero-left">
          <div class="hero-avatar">${s.profile.avatar || "🙂"}</div>
          <div>
            <h2 class="home-big">Ta pile <span class="hl">s'épaissit</span></h2>
            <p class="sub">${greeting}, ${esc(pseudo)} · Niveau <strong>${level.id}</strong> · ${due} carte(s) à réviser</p>
          </div>
        </div>
        <div class="goal-ring" style="--pct:${pct}">
          <div class="goal-ring-inner">
            <div class="score">${daily}<span class="goal-sub">/${goal} XP</span></div>
            <div class="score-label">aujourd'hui</div>
          </div>
        </div>
      </div>

      <div class="pile-grid">${pileHtml}</div>

      <a class="btn primary home-cta" href="#" data-go="vocab">${window.icon("flashcards")} Réviser 5 minutes</a>

      ${last ? `
      <a class="card continue-card" href="#" data-go="${last}">
        ${window.icon("refresh", "cont-ico")}
        <span><strong>Continuer : ${ACTIVITY_LABELS[last]}</strong><span class="muted small"> — reprends où tu t'es arrêté(e)</span></span>
        <span class="cont-arrow">→</span>
      </a>` : ""}

      <div class="stat-grid">
        <div class="card stat"><p class="big">🔥 ${s.streak}</p><p class="muted">jour(s) de série</p></div>
        <div class="card stat"><p class="big">🧠 ${known}</p><p class="muted">mots acquis</p></div>
        <div class="card stat"><p class="big">⚡ ${s.xp}</p><p class="muted">XP au total</p></div>
        <div class="card stat"><p class="big">🎯 ${totalActivities}</p><p class="muted">activités</p></div>
      </div>

      <h4 class="home-sub">Exercices</h4>
      <div class="home-grid">
        ${HOME_MODULES.map(
          (m) => `
        <a class="card home-card ${m.acc}" href="#" data-go="${m.view}">
          <span class="home-ico">${window.icon(m.icon)}</span>
          <span class="home-title">${m.label}</span>
          <span class="tag">${m.tag}</span>
        </a>`
        ).join("")}
      </div>`;
    document.querySelectorAll("[data-go]").forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        go(a.dataset.go);
      })
    );
  }

  function renderProgress() {
    const s = window.Storage.load();
    const st = s.stats;
    const total = Object.values(st).reduce((a, b) => a + b, 0);
    const nextLevelXp = Math.ceil((s.xp + 1) / 100) * 100;
    el("view").innerHTML = `
      <h2>Ta progression</h2>
      <div class="card">
        <p><strong>${s.xp} XP</strong> au total · prochain palier à ${nextLevelXp} XP</p>
        <div class="progress-line big"><div class="progress-fill" style="width:${s.xp % 100}%"></div></div>
        <p class="muted">🔥 Série : ${s.streak} jour(s) consécutif(s) · Objectif du jour : ${s.dailyXp && s.dailyXp.date === window.Storage.today() ? s.dailyXp.xp : 0}/${window.Storage.dailyGoalXp()} XP</p>
      </div>
      <div class="stat-grid">
        <div class="card stat"><p class="big">${st.quiz}</p><p class="muted">questions de quiz</p></div>
        <div class="card stat"><p class="big">${st.flashcards}</p><p class="muted">cartes révisées</p></div>
        <div class="card stat"><p class="big">${st.grammar}</p><p class="muted">exos grammaire/lecture</p></div>
        <div class="card stat"><p class="big">${st.listening}</p><p class="muted">écoute/prononciation</p></div>
        <div class="card stat"><p class="big">${st.dictation || 0}</p><p class="muted">dictées</p></div>
        <div class="card stat"><p class="big">${s.customWords.length}</p><p class="muted">mots ajoutés</p></div>
        <div class="card stat"><p class="big">${total}</p><p class="muted">activités au total</p></div>
      </div>
      <div class="card">
        <h3>Zone sensible</h3>
        <p class="muted">Efface XP, série, flashcards et paramètres.</p>
        <button class="btn danger" id="reset-progress">Tout réinitialiser</button>
      </div>`;
    el("reset-progress").addEventListener("click", () => {
      if (confirm("Effacer toute ta progression ?")) {
        window.Storage.resetProgress();
        refreshHeader();
        go("home");
      }
    });
  }

  function closeSheetIfOpen() {
    closeSheet();
  }

  function init() {
    buildNav();
    buildTabbar();
    el("user-chip").addEventListener("click", () => go("profile"));
    const logoutBtn = el("logout-btn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        window.Auth.signOut();
      });
    }
    refreshHeader();
    routeAfterAuth();
    if (window.Speech.supportedSpeak()) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
    }
  }

  document.addEventListener("DOMContentLoaded", init);

  window.App = { refreshHeader, go, routeAfterAuth };
})();
