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
    { view: "vocab", label: "Révision", icon: "flashcards" },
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
    { view: "vocab", label: "Révision", icon: "flashcards" },
    { view: "quiz", label: "Quiz", icon: "quiz" }
  ];

  const SHEET_ITEMS = [
    { view: "grammar", label: "Grammaire", icon: "grammar", tl: "tl-mint" },
    { view: "listening", label: "Écoute", icon: "listening", tl: "tl-pink" },
    { view: "dictation", label: "Dictée", icon: "dictation", tl: "tl-peach" },
    { view: "speaking", label: "Voix", icon: "speaking", tl: "tl-teal" },
    { view: "reading", label: "Lecture", icon: "reading", tl: "tl-indigo" },
    { view: "tutor", label: "Tuteur IA · β", icon: "tutor", tl: "tl-accent" },
    { view: "progress", label: "Progrès", icon: "progress", tl: "tl-lav" },
    { view: "profile", label: "Profil", icon: "profile", tl: "tl-butter" }
  ];

  const HOME_MODULES = [
    { view: "dictionary", label: "Dictionnaire", icon: "dictionary", acc: "acc-lav", tag: "définitions · audio natif", tl: "tl-lav" },
    { view: "vocab", label: "Révision", icon: "flashcards", acc: "acc-mint", tag: "test auto-corrigé", tl: "tl-butter" },
    { view: "quiz", label: "Quiz", icon: "quiz", acc: "acc-sky", tag: "QCM · trous · paires", tl: "tl-sky" },
    { view: "grammar", label: "Grammaire", icon: "grammar", acc: "acc-peach", tag: "leçons + exercices", tl: "tl-mint" },
    { view: "listening", label: "Écoute", icon: "listening", acc: "acc-pink", tag: "compréhension orale", tl: "tl-pink" },
    { view: "dictation", label: "Dictée", icon: "dictation", acc: "acc-butter", tag: "écris ce que tu entends", tl: "tl-peach" },
    { view: "speaking", label: "Prononciation", icon: "speaking", acc: "acc-mint", tag: "score de précision", tl: "tl-teal" },
    { view: "reading", label: "Lecture", icon: "reading", acc: "acc-sky", tag: "textes gradués", tl: "tl-indigo" },
    { view: "tutor", label: "Tuteur IA", icon: "tutor", acc: "acc-peach", tag: "personnalisé · bêta", tl: "tl-accent" }
  ];

  const ACTIVITY_LABELS = {
    dictionary: "Dictionnaire", vocab: "Révision", quiz: "Quiz", grammar: "Grammaire",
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
      el("user-avatar").innerHTML = window.avatarHtml(s.profile.avatar);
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
        `<button class="sheet-btn ${s.tl}" data-view="${s.view}">${window.icon(s.icon)}<span>${s.label}</span></button>`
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

  function renderPageHead(view) {
    const head = el("page-head");
    if (!head) return;
    if (view === "home" || view === "onboarding") {
      head.innerHTML = "";
      head.classList.remove("show");
      return;
    }
    const noBack = view === "dictionary" || view === "vocab" || view === "quiz";
    const backBtn = noBack ? "" : `<button class="btn btn-ico head-back" id="head-back" title="Retour">←</button>`;
    head.innerHTML = `<div class="head-pill${noBack ? " head-solo" : ""}">${backBtn}<span class="head-title">${esc(ACTIVITY_LABELS[view] || view)}</span></div>`;
    head.classList.add("show");
    const back = el("head-back");
    if (back) {
      back.addEventListener("click", () => {
        if (view === "reading" && window.Reading) window.Reading.start(window.Storage.load().level);
        else go("home");
      });
    }
  }

  function insertModuleHero(view) {
    const viewEl = el("view");
    if (!viewEl) return;
    const old = viewEl.querySelector(".mod-hero");
    if (old) old.remove();
    const heroHtml = window.ModuleArt ? window.ModuleArt.hero(view) : "";
    if (heroHtml) viewEl.insertAdjacentHTML("afterbegin", heroHtml);
  }

  function maintenanceOn() {
    const m = window.MAINTENANCE;
    if (!m || !m.on) return false;
    return !m.matches(window.Auth.getEmail());
  }

  function renderMaintenance() {
    el("view").innerHTML = `
      <div class="card center" style="margin-top:26px">
        <p class="big">🛠️</p>
        <h3>Maintenance en cours</h3>
        <p class="muted">L'app fait peau neuve : le cours est en pleine refonte. Reviens très bientôt — ça va valoir le coup !</p>
      </div>`;
  }

  function go(view) {
    if (maintenanceOn()) {
      renderMaintenance();
      window.scrollTo(0, 0);
      return;
    }
    closeSheet();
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
    renderPageHead(view);
    insertModuleHero(view);
    window.scrollTo(0, 0);
  }

  function routeAfterAuth() {
    const s = window.Storage.load();
    if (window.Auth.getUserId() && !s.profile.onboarded && window.Auth.isFreshSignup()) {
      go("onboarding");
    } else {
      const last = s.lastActivity;
      go(views[last] ? last : "home");
    }
    maybeShowPrank();
    try { if (window.Push && window.Push.maybePrompt) window.Push.maybePrompt(); } catch (e) {}
  }

  function maybeShowPrank() {
    const p = window.PRANK;
    if (!p || !p.email || !p.message) return;
    const email = (window.Auth.getEmail() || "").toLowerCase();
    if (!email || email !== p.email.toLowerCase()) return;
    let seen = [];
    try {
      seen = JSON.parse(localStorage.getItem("prank-seen") || "[]");
    } catch (e) {}
    if (seen.includes(email)) return;
    seen.push(email);
    try {
      localStorage.setItem("prank-seen", JSON.stringify(seen));
    } catch (e) {}
    showPrankModal(p);
  }

  function showPrankModal(p) {
    const overlay = document.createElement("div");
    overlay.className = "prank-overlay";
    overlay.innerHTML = `
      <div class="prank-card">
        <div class="prank-pip pip-blink">${window.icon("pip")}</div>
        <h3 class="prank-title">${esc(p.title)}</h3>
        <p class="prank-msg">${p.message}</p>
        <button class="btn primary prank-btn">${esc(p.button || "Fermer")}</button>
      </div>`;
    const close = () => overlay.remove();
    overlay.querySelector(".prank-btn").addEventListener("click", close);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) close();
    });
    document.body.appendChild(overlay);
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

    el("view").innerHTML = `
      <div class="home-top">
        <span class="home-brand">Learn English</span>
        <div class="home-meta">
          <button class="lvl-pill" data-go="profile" title="Changer de niveau">Niveau ${level.id}</button>
          <span class="streak-pill">🔥 <strong>${s.streak}</strong> j</span>
          <button class="avatar-pill" data-go="profile" title="Mon profil">${window.avatarHtml(s.profile.avatar)}</button>
        </div>
      </div>

      <div class="hero-wrap">
        <span class="hero-pip pip-blink">${window.icon("pip")}</span>
        <div class="hero-card">
          <p class="hero-num" id="hero-num">${due}</p>
          <p class="hero-sub">${due > 0 ? (due > 1 ? "cartes t'attendent" : "carte t'attend") : "tout est à jour, bravo !"}</p>
          <a class="btn hero-btn" href="#" data-go="vocab">Commencer</a>
        </div>
        <div class="hero-stack"><span class="s1"></span><span class="s2"></span></div>
      </div>

      <div class="goal-row">
        <span>Objectif du jour</span>
        <span><strong>${daily}</strong> / ${goal} XP</span>
      </div>
      <div class="progress-line big"><div class="progress-fill" id="goal-bar" style="width:${pct}%"></div></div>

      ${pathCard(s)}

      <div class="tile-grid">
        ${HOME_MODULES.map(
          (m) => `
        <a class="tile ${m.tl}" href="#" data-go="${m.view}">
          <span class="tile-label">${m.label}</span>
          <span class="fold"></span>
        </a>`
        ).join("")}
      </div>`;
    document.querySelectorAll("[data-go]").forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        go(a.dataset.go);
      })
    );
    animateHome(due, pct);
  }

  function pathCard(s) {
    const level = s.level;
    const lessons = window.CONTENT.grammar.filter((l) => l.level === level);
    if (!lessons.length) {
      return `
      <div class="card path-card">
        <div class="row-between">
          <h4>📖 Parcours ${level}</h4>
          <span class="unit-badge">🛠 En préparation</span>
        </div>
        <p class="muted small">Le cours de ce niveau arrive bientôt. Les outils restent disponibles en attendant !</p>
      </div>`;
    }
    const prog = window.Storage.getProgress();
    const doneLessons = lessons.filter((l) => prog.lessons[level + ":" + l.order]).length;
    const exam = prog.exams[level];
    const pct = lessons.length ? Math.round((doneLessons / lessons.length) * 100) : 0;
    const next = lessons.find((l) => !prog.lessons[level + ":" + l.order]);
    return `
      <div class="card path-card">
        <div class="row-between">
          <h4>📖 Parcours ${level}</h4>
          <span class="unit-badge ${exam && exam.pct >= 80 ? "ok" : ""}">${exam && exam.pct >= 80 ? "✓ Examen validé" : doneLessons + "/" + lessons.length + " points"}</span>
        </div>
        <div class="progress-line slim"><div class="progress-fill" style="width:${pct}%"></div></div>
        <p class="muted small">${doneLessons}/${lessons.length} leçons · ${next ? `prochaine : ${next.title}` : "toutes les leçons terminées, bravo !"}</p>
        <div class="row-center" style="margin-top:8px">
          <button class="btn primary" data-go="grammar">${next ? "Continuer le parcours" : "Revoir le niveau"}</button>
        </div>
      </div>`;
  }

  function animateHome(target, pct) {
    const num = el("hero-num");
    if (num) {
      if (typeof requestAnimationFrame === "function" && target > 0) {
        num.textContent = "0";
        const t0 = Date.now();
        const step = () => {
          const p = Math.min(1, (Date.now() - t0) / 900);
          num.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      } else {
        num.textContent = String(target);
      }
    }
    const bar = el("goal-bar");
    if (bar) {
      bar.style.width = "0%";
      setTimeout(() => {
        bar.style.width = pct + "%";
      }, 120);
    }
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
        <div class="card stat"><p class="big">${st.flashcards}</p><p class="muted">révisions</p></div>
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
