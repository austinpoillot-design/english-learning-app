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

  const PLACEMENT = {
    start: 2,
    maxAsked: 10,
    questions: [
      { q: "___ your name?", options: ["What's", "What", "How's"], answer: "What's" },
      { q: "They ___ my friends.", options: ["is", "am", "are"], answer: "are" },
      { q: "Yesterday, I ___ to the cinema.", options: ["go", "went", "gone"], answer: "went" },
      { q: "How ___ sugar do you want?", options: ["much", "many", "lot"], answer: "much" },
      { q: "I have lived here ___ 2019.", options: ["since", "for", "during"], answer: "since" },
      { q: "If it rains, we ___ inside.", options: ["stay", "will stay", "stayed"], answer: "will stay" },
      { q: "The book ___ I read was great.", options: ["who", "which", "where"], answer: "which" },
      { q: "If I ___ earlier, I wouldn't have missed the train.", options: ["left", "had left", "would leave"], answer: "had left" },
      { q: "The report ___ by the committee last week.", options: ["approved", "was approved", "has approved"], answer: "was approved" },
      { q: "I look forward ___ from you.", options: ["to hearing", "hearing", "to hear"], answer: "to hearing" },
      { q: "Rarely ___ such dedication.", options: ["I have seen", "have I seen", "I saw"], answer: "have I seen" },
      { q: "The scheme was ambitious; its execution, ___, was flawed.", options: ["moreover", "however", "although"], answer: "however" }
    ],
    results: {
      A1: "On commence par les bases — en douceur.",
      A2: "Les bases sont là. On attaque le quotidien.",
      B1: "Bon niveau ! On approfondit les structures.",
      B2: "Solide. On travaille le style et la nuance.",
      C1: "Excellent. Place à la finesse : emphase, registres, nuance."
    }
  };

  let test = null;

  function startTest() {
    test = { phase: "intro", pos: PLACEMENT.start, asked: 0, lastIdx: -1 };
  }

  function testLevel(pos) {
    return pos < 2.4 ? "A1" : pos < 4.8 ? "A2" : pos < 7.2 ? "B1" : pos < 9.6 ? "B2" : "C1";
  }

  function nextQuestionIndex() {
    let idx = Math.max(0, Math.min(11, Math.round(test.pos)));
    if (idx === test.lastIdx) idx = idx > 0 ? idx - 1 : idx + 1;
    test.lastIdx = idx;
    return idx;
  }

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
    test = null;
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

    if (step === 4 && test && test.phase !== "manual") {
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
      if (!test || test.phase === "intro" || test.phase === "q") return "On calibre ton niveau";
      if (test.phase === "result") return "Ton point de départ";
      return "Évalue ton niveau actuel";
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
      if (!test) startTest();

      if (test.phase === "intro") {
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
        el("ob-test-start").addEventListener("click", () => { test.phase = "q"; renderBody(); });
        el("ob-test-manual").addEventListener("click", () => { test.phase = "manual"; render(); });
      } else if (test.phase === "manual") {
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
      } else if (test.phase === "q") {
        const idx = nextQuestionIndex();
        const q = PLACEMENT.questions[idx];
        body.innerHTML = `
          <div class="progress-line slim"><div class="progress-fill" style="width:${(test.asked / PLACEMENT.maxAsked) * 100}%"></div></div>
          <p class="muted small">Question ${test.asked + 1} · ${test.asked + 1}/${PLACEMENT.maxAsked}</p>
          <p class="ob-q">${esc(q.q)}</p>
          <div class="options">
            ${q.options.map((o) => `<button class="btn option" data-o="${esc(o)}">${esc(o)}</button>`).join("")}
          </div>`;
        body.querySelectorAll(".option").forEach((btn) =>
          btn.addEventListener("click", () => {
            body.querySelectorAll(".option").forEach((b) => { b.disabled = true; b.classList.remove("selected"); });
            btn.classList.add("selected");
            const ok = btn.dataset.o === q.answer;
            setTimeout(() => {
              test.asked++;
              test.pos = Math.max(0, Math.min(11, test.pos + (ok ? 1.3 : -1.3)));
              const finished =
                test.asked >= PLACEMENT.maxAsked ||
                (test.asked >= 6 && (test.pos >= 11 || test.pos <= 0.45));
              if (finished) {
                test.phase = "result";
                test.result = testLevel(test.pos);
                render();
              } else {
                renderBody();
              }
            }, 320);
          })
        );
      } else {
        body.innerHTML = `
          <div class="card center ob-test-card">
            <p class="muted small">D'après tes réponses :</p>
            <p class="ob-result">${test.result}</p>
            <p class="muted">${PLACEMENT.results[test.result]}</p>
            <p class="muted small" style="margin-top:8px">Modifiable à tout moment dans le profil.</p>
          </div>
          <div class="row-center" style="margin-top:14px">
            <button class="btn primary" id="ob-test-go">C'est parti ✨</button>
          </div>`;
        el("ob-test-go").addEventListener("click", () => {
          draft.level = test.result;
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
    if (step === 4) startTest();
    render();
  }

  return { start };
})();
