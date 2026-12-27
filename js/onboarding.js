window.Onboarding = (function () {
  const TOTAL_STEPS = 5;
  let step = 0;
  let draft = { avatar: "renard", objective: "", dailyMinutes: 10, themes: [], level: "A1" };

  const OBJECTIVES = [
    { id: "voyage", label: "Voyager", icon: "suitcase", desc: "Partir à l'étranger sereinement" },
    { id: "travail", label: "Travailler en anglais", icon: "briefcase", desc: "CV, réunions, emails" },
    { id: "examens", label: "Réussir un examen", icon: "grammar", desc: "TOEIC, TOEFL, IELTS…" },
    { id: "culture", label: "Culture & séries", icon: "film", desc: "Films, séries, musique en VO" }
  ];
  const MINUTES = [
    { value: 5, label: "5 min", desc: "Léger mais régulier" },
    { value: 10, label: "10 min", desc: "Le bon rythme" },
    { value: 20, label: "20 min", desc: "Motivé(e)" },
    { value: 30, label: "30+ min", desc: "Progression rapide" }
  ];
  const THEMES = [
    { id: "cuisine", label: "Cuisine", icon: "utensils" },
    { id: "sport", label: "Sport", icon: "dumbbell" },
    { id: "musique", label: "Musique", icon: "music" },
    { id: "tech", label: "Tech", icon: "cpu" },
    { id: "animaux", label: "Animaux", icon: "paw" },
    { id: "voyage", label: "Voyage", icon: "suitcase" },
    { id: "films", label: "Films & séries", icon: "film" },
    { id: "travail", label: "Business", icon: "briefcase" }
  ];
  const LEVELS = [
    { id: "A1", desc: "Je débute tout juste" },
    { id: "A2", desc: "Je connais les bases simples" },
    { id: "B1", desc: "Je me débrouille au quotidien" },
    { id: "B2", desc: "Je suis à l'aise, même sur des sujets complexes" },
    { id: "C1", desc: "Je veux perfectionner ma nuance" }
  ];

  let levelStep = "intro";

  function el(id) {
    return document.getElementById(id);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function start() {
    const saved = window.Storage.load().profile;
    draft = Object.assign(draft, {
      avatar: window.avatarId(saved.avatar) || draft.avatar,
      objective: saved.objective || "",
      dailyMinutes: saved.dailyMinutes || 10,
      themes: saved.themes || [],
      level: window.Storage.load().level || "A1"
    });
    step = 0;
    levelStep = "intro";
    render();
  }

  function render() {
    const total = TOTAL_STEPS;
    el("view").innerHTML = `
      <div class="ob-wrap">
        <div class="ob-dots">${Array.from({ length: total }, (_, i) => `<span class="ob-dot ${i <= step ? "on" : ""}"></span>`).join("")}</div>
        <h2>${title()}</h2>
        <div id="ob-body"></div>
        <div class="row-center">
          ${step > 0 ? '<button class="btn" id="ob-prev">← Retour</button>' : ""}
          <button class="btn primary" id="ob-next">${step === total - 1 ? "Terminer ✨" : "Continuer →"}</button>
        </div>
        <button class="btn link ob-skip" id="ob-skip">Passer — je configurerai plus tard dans le profil</button>
      </div>`;

    renderBody();
    el("ob-next").addEventListener("click", next);
    el("ob-skip").addEventListener("click", finish);
    const prev = el("ob-prev");
    if (prev) prev.addEventListener("click", () => { step--; render(); });

    if (step === 4 && levelStep !== "manual") {
      el("ob-next").style.display = "none";
      if (prev) prev.style.display = "none";
      el("ob-skip").textContent = "Passer le test";
    } else {
      el("ob-next").style.display = "";
      if (prev) prev.style.display = "";
      el("ob-skip").textContent = "Passer — je configurerai plus tard dans le profil";
    }
  }

  function title() {
    if (step === 4) {
      return levelStep === "manual" ? "Évalue ton niveau actuel" : "On calibre ton niveau";
    }
    return [
      "Bienvenue ! Choisis ton avatar",
      "Pourquoi apprends-tu l'anglais ?",
      "Combien de temps par jour ?",
      "Tes thèmes préférés",
      ""
    ][step];
  }

  function renderBody() {
    const body = el("ob-body");
    if (step === 0) {
      body.innerHTML = `
        <p class="muted">Il te suivra partout dans l'app.</p>
        <div class="ob-grid avatars">
          ${window.AVATARS.map((a) => `<button class="ob-avatar ${draft.avatar === a.id ? "selected" : ""}" data-v="${a.id}" title="${a.label}"><img src="${a.img}" alt="${a.label}" draggable="false"></button>`).join("")}
        </div>`;
      body.querySelectorAll(".ob-avatar").forEach((b) =>
        b.addEventListener("click", () => { draft.avatar = b.dataset.v; renderBody(); })
      );
    } else if (step === 1) {
      body.innerHTML = `
        <p class="muted">Le tuteur et les exercices s'adapteront à ton objectif.</p>
        <div class="ob-grid">
          ${OBJECTIVES.map((o) => `
            <button class="card sel-card ${draft.objective === o.id ? "selected" : ""}" data-v="${o.id}">
              <span class="sel-ico">${window.icon(o.icon)}</span>
              <span><span class="sel-title">${o.label}</span><span class="muted small sel-desc">${o.desc}</span></span>
            </button>`).join("")}
        </div>`;
      body.querySelectorAll(".sel-card").forEach((b) =>
        b.addEventListener("click", () => { draft.objective = b.dataset.v; renderBody(); })
      );
    } else if (step === 2) {
      body.innerHTML = `
        <p class="muted">Cela définit ton objectif XP quotidien. Modifiable à tout moment.</p>
        <div class="ob-grid">
          ${MINUTES.map((m) => `
            <button class="card sel-card ${draft.dailyMinutes === m.value ? "selected" : ""}" data-v="${m.value}">
              <span class="sel-ico">${window.icon("clock")}</span>
              <span><span class="sel-title">${m.label}/jour</span><span class="muted small sel-desc">${m.desc}</span></span>
            </button>`).join("")}
        </div>`;
      body.querySelectorAll(".sel-card").forEach((b) =>
        b.addEventListener("click", () => { draft.dailyMinutes = Number(b.dataset.v); renderBody(); })
      );
    } else if (step === 3) {
      body.innerHTML = `
        <p class="muted">Sélectionne ce qui te plaît (optionnel) — le vocabulaire et le tuteur s'en inspireront.</p>
        <div class="chip-cloud">
          ${THEMES.map((t) => `<button class="theme-chip ${draft.themes.includes(t.id) ? "selected" : ""}" data-v="${t.id}">${window.icon(t.icon)} ${t.label}</button>`).join("")}
        </div>`;
      body.querySelectorAll(".theme-chip").forEach((b) =>
        b.addEventListener("click", () => {
          const id = b.dataset.v;
          draft.themes = draft.themes.includes(id) ? draft.themes.filter((t) => t !== id) : draft.themes.concat(id);
          renderBody();
        })
      );
    } else {
      if (levelStep === "intro") {
        body.innerHTML = `
          <p class="muted">Quelques questions, 2 minutes, pas de score et pas de stress. On ajuste automatiquement : trop facile ou trop dur, le test s'adapte.</p>
          <div class="card center ob-test-card">
            <p class="big">🎯</p>
            <p><strong>8 à 12 questions</strong> tirées du niveau A1 au C1</p>
            <p class="muted small">Ton niveau restera modifiable à tout moment dans le profil.</p>
          </div>
          <div class="row-center" style="margin-top:14px">
            <button class="btn primary" id="ob-test-start">C'est parti</button>
          </div>
          <div class="row-center" style="margin-top:8px">
            <button class="btn link" id="ob-test-manual">Je préfère choisir moi-même</button>
          </div>`;
        el("ob-test-start").addEventListener("click", () => { levelStep = "test"; renderBody(); });
        el("ob-test-manual").addEventListener("click", () => { levelStep = "manual"; render(); });
      } else if (levelStep === "manual") {
        body.innerHTML = `
          <p class="muted">Sois honnête : on ajustera automatiquement selon tes résultats.</p>
          <div class="ob-grid ob-rows">
            ${LEVELS.map((l) => `
              <button class="card sel-card ${draft.level === l.id ? "selected" : ""}" data-v="${l.id}">
                <span class="lv-badge">${l.id}</span>
                <span><span class="sel-title">${l.desc}</span></span>
              </button>`).join("")}
          </div>`;
        body.querySelectorAll(".sel-card").forEach((b) =>
          b.addEventListener("click", () => { draft.level = b.dataset.v; renderBody(); })
        );
      } else {
        body.innerHTML = `<div id="ob-test"></div>`;
        window.Placement.start(el("ob-test"), (lvl) => {
          draft.level = lvl;
          finish();
        });
      }
    }
  }

  function saveDraft() {
    window.Storage.updateProfile({
      avatar: draft.avatar,
      objective: draft.objective,
      dailyMinutes: draft.dailyMinutes,
      themes: draft.themes,
      onboarded: true
    });
    window.Storage.setLevel(draft.level);
  }

  function finish() {
    saveDraft();
    window.App.refreshHeader();
    window.App.go("home");
  }

  function next() {
    if (step === 0 && !draft.avatar) return;
    if (step === TOTAL_STEPS - 1) {
      saveDraft();
      window.App.refreshHeader();
      window.App.go("home");
      return;
    }
    step++;
    if (step === 4) levelStep = "intro";
    render();
  }

  return { start };
})();
