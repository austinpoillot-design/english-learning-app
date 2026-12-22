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
    document.body.style.removeProperty("--rd-bg");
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

  const SCENES = {
    "My Day with Oscar": { s1: "#BFE8D9", s2: "#EAF8F0", ac: "#45C98B", mood: "#45C98B" },
    "A Trip to Brighton": { s1: "#8FC6F0", s2: "#EAF6FF", ac: "#2EC4B6", mood: "#FFCB1F" },
    "The Rise of Remote Work": { s1: "#5B7FF2", s2: "#232F6E", ac: "#5B7FF2", mood: "#5B7FF2" },
    "The Paradox of Choice": { s1: "#2EC4B6", s2: "#FDFBF5", ac: "#2EC4B6", mood: "#2EC4B6" },
    "The Economy of Attention": { s1: "#1D1D2E", s2: "#4A4A85", ac: "#F26B93", mood: "#F26B93" },
    "The Red Suitcase": { s1: "#FFD9A0", s2: "#FFF3E0", ac: "#F5882E", mood: "#F5882E" },
    "The Night Bus": { s1: "#101A38", s2: "#2A3A66", ac: "#FFCB1F", mood: "#2438B8" },
    "The Lighthouse Message": { s1: "#2C2A5C", s2: "#6A5CA8", ac: "#FFCB1F", mood: "#6A5CA8" },
    "The Museum of Lost Things": { s1: "#C9A97A", s2: "#F2E8D5", ac: "#C4314B", mood: "#C9A97A" },
    "The Weather Forecaster": { s1: "#7FA6C9", s2: "#D6E6F2", ac: "#2438B8", mood: "#4A7FB5" }
  };

  const FALLBACK_SCENE = { s1: "#CBB3E6", s2: "#F7F1E5", ac: "#2438B8", mood: "#CBB3E6" };

  function heroSvg(key) {
    const t = SCENES[key] || FALLBACK_SCENE;
    const gid = "rdg-" + key.toLowerCase().replace(/[^a-z]/g, "") + Math.floor(Math.random() * 1000);
    let art = "";
    if (key === "The Red Suitcase") {
      art = `<circle cx="336" cy="32" r="17" fill="#FFCB1F" class="rd-pulse"/>
      <g class="rd-drift" data-depth="0.12" fill="#FFFFFF" opacity="0.85"><ellipse cx="90" cy="34" rx="30" ry="11"/><ellipse cx="112" cy="30" rx="20" ry="9"/></g>
      <g class="rd-train" data-depth="0.35">
        <rect x="52" y="40" width="230" height="46" rx="11" fill="#F26B93"/>
        <rect x="66" y="50" width="34" height="22" rx="5" fill="#BFE3F7"/><rect x="110" y="50" width="34" height="22" rx="5" fill="#BFE3F7"/><rect x="154" y="50" width="34" height="22" rx="5" fill="#BFE3F7"/><rect x="198" y="50" width="34" height="22" rx="5" fill="#BFE3F7"/>
        <rect x="243" y="50" width="14" height="34" rx="4" fill="#2438B8"/>
        <circle cx="96" cy="88" r="8" fill="#161616"/><circle cx="238" cy="88" r="8" fill="#161616"/>
      </g>
      <g data-depth="0.6">
        <rect x="0" y="96" width="400" height="44" fill="#C58A4B"/>
        <rect x="0" y="96" width="400" height="6" fill="#A87448"/>
        <rect x="298" y="64" width="54" height="32" rx="9" fill="#D64545"/>
        <rect x="316" y="56" width="18" height="9" rx="4" fill="#8E2B2B"/>
        <rect x="311" y="72" width="28" height="5" rx="2.5" fill="#8E2B2B"/>
      </g>`;
    } else if (key === "The Night Bus") {
      art = `<circle cx="332" cy="30" r="14" fill="#F7F1E5" opacity="0.9"/>
      <g class="rd-rain" data-depth="0.1" stroke="#9CCBF2" stroke-width="2" stroke-linecap="round">
        <line x1="50" y1="18" x2="46" y2="30"/><line x1="120" y1="26" x2="116" y2="38"/><line x1="190" y1="16" x2="186" y2="28"/><line x1="260" y1="30" x2="256" y2="42"/><line x1="330" y1="52" x2="326" y2="64"/><line x1="80" y1="56" x2="76" y2="68"/><line x1="300" y1="14" x2="296" y2="26"/><line x1="20" y1="40" x2="16" y2="52"/>
      </g>
      <g data-depth="0.55">
        <rect x="0" y="112" width="400" height="28" fill="#0C1128"/>
        <g class="rd-float">
          <rect x="104" y="56" width="176" height="54" rx="11" fill="#3E6B4F"/>
          <rect x="118" y="66" width="27" height="19" rx="4" fill="#FFCB1F" class="rd-glow"/><rect x="152" y="66" width="27" height="19" rx="4" fill="#FFCB1F" class="rd-glow"/><rect x="186" y="66" width="27" height="19" rx="4" fill="#FFCB1F" class="rd-glow"/><rect x="220" y="66" width="27" height="19" rx="4" fill="#FFCB1F" class="rd-glow"/>
          <rect x="254" y="66" width="20" height="42" rx="4" fill="#2C4A38"/>
          <circle cx="132" cy="112" r="8" fill="#161616"/><circle cx="244" cy="112" r="8" fill="#161616"/>
          <circle cx="104" cy="100" r="5" fill="#FFF3B0"/>
        </g>
      </g>`;
    } else if (key === "The Lighthouse Message") {
      art = `<g class="rd-star" fill="#F7F1E5"><circle cx="40" cy="22" r="2"/><circle cx="96" cy="40" r="1.6"/><circle cx="160" cy="18" r="2"/><circle cx="230" cy="34" r="1.6"/><circle cx="300" cy="20" r="2"/><circle cx="360" cy="44" r="1.6"/></g>
      <g data-depth="0.4">
        <path d="M0 118 Q100 106 200 116 T400 114 V140 H0 Z" fill="#1B2C5C"/>
        <path d="M0 124 Q100 114 200 122 T400 120" fill="none" stroke="#4A5FA8" stroke-width="3" class="rd-wave"/>
      </g>
      <g class="rd-beam" data-depth="0.25"><polygon points="196,52 400,30 400,74" fill="#FFCB1F" opacity="0.4"/></g>
      <g data-depth="0.6">
        <polygon points="180,112 204,112 198,56 186,56" fill="#F7F1E5"/>
        <rect x="186" y="66" width="12" height="9" fill="#D64545"/><rect x="188" y="84" width="10" height="9" fill="#D64545"/>
        <rect x="184" y="46" width="16" height="12" rx="3" fill="#2438B8"/>
        <circle cx="192" cy="52" r="4" fill="#FFCB1F" class="rd-glow"/>
        <rect x="176" y="40" width="32" height="6" rx="3" fill="#D64545"/>
        <ellipse cx="192" cy="114" rx="30" ry="7" fill="#101A38"/>
      </g>`;
    } else if (key === "The Museum of Lost Things") {
      art = `<g data-depth="0.3">
        <rect x="40" y="58" width="320" height="8" rx="3" fill="#8A6A42"/>
        <rect x="40" y="106" width="320" height="8" rx="3" fill="#8A6A42"/>
      </g>
      <g data-depth="0.55">
        <path d="M96 56 Q96 30 120 30 Q144 30 144 56 Z" fill="#2438B8"/>
        <rect x="117" y="30" width="6" height="26" fill="#161616"/>
        <path d="M120 56 Q128 68 120 76 Q112 68 120 56" fill="none" stroke="#8A6A42" stroke-width="4"/>
        <rect x="196" y="76" width="40" height="30" rx="4" fill="#4A7FB5"/>
        <rect x="196" y="76" width="40" height="30" rx="4" fill="none" stroke="#2C5A8A" stroke-width="2"/>
        <line x1="204" y1="86" x2="228" y2="86" stroke="#D9E8F5" stroke-width="2"/><line x1="204" y1="93" x2="224" y2="93" stroke="#D9E8F5" stroke-width="2"/>
        <rect x="272" y="48" width="34" height="26" rx="3" fill="#F7F1E5" stroke="#8A6A42" stroke-width="2" transform="rotate(-4 289 61)"/>
        <rect x="60" y="118" width="280" height="4" rx="2" fill="#A87448" opacity="0.5"/>
      </g>`;
    } else if (key === "The Weather Forecaster") {
      art = `<circle cx="300" cy="44" r="20" fill="#FFCB1F" class="rd-pulse"/>
      <g data-depth="0.35">
        <ellipse cx="120" cy="58" rx="52" ry="22" fill="#FFFFFF" opacity="0.95"/>
        <ellipse cx="164" cy="50" rx="34" ry="17" fill="#FFFFFF" opacity="0.95"/>
        <ellipse cx="82" cy="52" rx="28" ry="15" fill="#F0F4F8" opacity="0.95"/>
      </g>
      <g class="rd-rain" data-depth="0.5" stroke="#4A7FB5" stroke-width="2.5" stroke-linecap="round">
        <line x1="92" y1="84" x2="88" y2="96"/><line x1="122" y1="88" x2="118" y2="100"/><line x1="152" y1="84" x2="148" y2="96"/><line x1="180" y1="88" x2="176" y2="100"/><line x1="106" y1="104" x2="102" y2="116"/><line x1="138" y1="106" x2="134" y2="118"/>
      </g>
      <g data-depth="0.6">
        <path d="M0 130 Q120 120 240 128 T400 126 V140 H0 Z" fill="#5E86AB"/>
      </g>`;
    } else if (key === "My Day with Oscar") {
      art = `<circle cx="330" cy="36" r="18" fill="#FFCB1F" class="rd-pulse"/>
      <g class="rd-drift" data-depth="0.12" fill="#FFFFFF" opacity="0.9"><ellipse cx="90" cy="30" rx="28" ry="10"/><ellipse cx="110" cy="26" rx="18" ry="8"/></g>
      <g data-depth="0.3"><ellipse cx="90" cy="132" rx="160" ry="36" fill="#45C98B"/><ellipse cx="330" cy="138" rx="170" ry="40" fill="#3AAE78"/></g>
      <g data-depth="0.55">
        <rect x="118" y="72" width="7" height="26" fill="#8A6A42"/><circle cx="121" cy="60" r="18" fill="#2E8B57"/>
        <g class="rd-float">
          <rect x="240" y="96" width="42" height="20" rx="10" fill="#F7F1E5"/>
          <circle cx="288" cy="98" r="11" fill="#F7F1E5"/>
          <polygon points="282,88 276,80 286,86" fill="#C9A97A"/>
          <rect x="244" y="86" width="8" height="12" rx="4" fill="#F7F1E5"/>
          <path d="M240 100 Q230 94 232 86" fill="none" stroke="#F7F1E5" stroke-width="5" stroke-linecap="round"/>
          <circle cx="304" cy="114" r="7" fill="#D64545" class="rd-pulse"/>
        </g>
      </g>`;
    } else if (key === "A Trip to Brighton") {
      art = `<circle cx="70" cy="34" r="17" fill="#FFCB1F" class="rd-pulse"/>
      <g class="rd-drift" data-depth="0.1" fill="#FFFFFF" opacity="0.8"><ellipse cx="250" cy="28" rx="30" ry="10"/><ellipse cx="272" cy="24" rx="18" ry="8"/></g>
      <path d="M0 96 Q100 88 200 96 T400 94 V140 H0 Z" fill="#2EC4B6" class="rd-wave" data-depth="0.3"/>
      <path d="M0 108 Q100 100 200 108 T400 106 V140 H0 Z" fill="#25A99C" class="rd-wave2" data-depth="0.45"/>
      <g data-depth="0.6">
        <rect x="0" y="122" width="400" height="18" fill="#FFD98A"/>
        <rect x="250" y="70" width="8" height="52" fill="#A87448"/><rect x="290" y="76" width="8" height="46" fill="#A87448"/><rect x="330" y="70" width="8" height="52" fill="#A87448"/>
        <rect x="240" y="64" width="110" height="8" rx="3" fill="#8A6A42"/>
        <path d="M160 46 q5 -6 10 0 M175 42 q5 -6 10 0" stroke="#161616" stroke-width="2" fill="none"/>
      </g>`;
    } else if (key === "The Rise of Remote Work") {
      art = `<g data-depth="0.2" fill="#3D53C4">
        <rect x="30" y="24" width="70" height="52" rx="6"/><rect x="120" y="24" width="70" height="52" rx="6"/><rect x="210" y="24" width="70" height="52" rx="6"/>
      </g>
      <g data-depth="0.3" fill="#8FA6FF" opacity="0.7">
        <rect x="38" y="32" width="54" height="36" rx="4"/><rect x="128" y="32" width="54" height="36" rx="4"/><rect x="218" y="32" width="54" height="36" rx="4"/>
      </g>
      <circle cx="366" cy="34" r="13" fill="#F7F1E5" opacity="0.9"/>
      <g data-depth="0.55">
        <rect x="0" y="104" width="400" height="36" fill="#1A2460"/>
        <rect x="150" y="66" width="86" height="52" rx="6" fill="#161616"/>
        <rect x="156" y="72" width="74" height="40" rx="3" fill="#9CCBF2"/>
        <path d="M140 118 L246 118 L252 126 L134 126 Z" fill="#2B2B2B"/>
        <rect x="290" y="92" width="22" height="16" rx="4" fill="#CBB3E6"/>
        <path d="M296 88 q3 -6 0 -10 M304 88 q3 -6 0 -10" stroke="#CBB3E6" stroke-width="2" fill="none" class="rd-steam"/>
      </g>`;
    } else if (key === "The Paradox of Choice") {
      art = `<g data-depth="0.3">
        <rect x="30" y="56" width="340" height="7" rx="3" fill="#1A8F85"/>
        <rect x="30" y="104" width="340" height="7" rx="3" fill="#1A8F85"/>
      </g>
      <g data-depth="0.55">
        <rect x="60" y="26" width="26" height="30" rx="8" fill="#CBB3E6"/><rect x="60" y="24" width="26" height="6" rx="3" fill="#161616"/>
        <rect x="96" y="30" width="26" height="26" rx="8" fill="#FFCB1F"/><rect x="96" y="28" width="26" height="6" rx="3" fill="#161616"/>
        <rect x="132" y="26" width="26" height="30" rx="8" fill="#9CCBF2"/><rect x="132" y="24" width="26" height="6" rx="3" fill="#161616"/>
        <rect x="168" y="30" width="26" height="26" rx="8" fill="#F26B93"/><rect x="168" y="28" width="26" height="6" rx="3" fill="#161616"/>
        <rect x="60" y="74" width="26" height="30" rx="8" fill="#45C98B"/><rect x="60" y="72" width="26" height="6" rx="3" fill="#161616"/>
        <rect x="96" y="78" width="26" height="26" rx="8" fill="#F5882E"/><rect x="96" y="76" width="26" height="6" rx="3" fill="#161616"/>
        <rect x="132" y="74" width="26" height="30" rx="8" fill="#5B7FF2"/><rect x="132" y="72" width="26" height="6" rx="3" fill="#161616"/>
        <rect x="230" y="78" width="42" height="26" rx="3" fill="#FDFBF5" transform="rotate(-5 251 91)"/>
        <line x1="238" y1="88" x2="262" y2="84" stroke="#161616" stroke-width="2" transform="rotate(-5 251 91)"/>
      </g>`;
    } else {
      art = `<g data-depth="0.35">
        <rect x="70" y="40" width="18" height="70" rx="4" fill="#F26B93" transform="rotate(-8 79 75)"/>
        <rect x="100" y="34" width="18" height="76" rx="4" fill="#45C98B"/>
        <rect x="130" y="44" width="18" height="66" rx="4" fill="#9CCBF2" transform="rotate(6 139 77)"/>
        <rect x="252" y="38" width="18" height="72" rx="4" fill="#FFCB1F" transform="rotate(7 261 74)"/>
        <rect x="282" y="46" width="18" height="64" rx="4" fill="#CBB3E6"/>
      </g>
      <g data-depth="0.6"><rect x="0" y="112" width="400" height="28" fill="#E4D9C4"/></g>`;
    }
    return `<div class="rd-hero" style="--rd-ac:${t.ac}">
      <svg viewBox="0 0 400 140" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration de l'histoire">
        <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.s1}"/><stop offset="1" stop-color="${t.s2}"/></linearGradient></defs>
        <rect width="400" height="140" fill="url(#${gid})"/>
        ${art}
      </svg>
    </div>`;
  }

  let rdScroll = null;

  function bindParallax() {
    if (rdScroll) window.removeEventListener("scroll", rdScroll);
    rdScroll = () => {
      const svg = document.querySelector(".rd-hero svg");
      if (!svg) return;
      const y = window.scrollY || 0;
      svg.querySelectorAll("[data-depth]").forEach((g) => {
        g.style.transform = "translateY(" + Math.min(26, y * Number(g.dataset.depth) * 0.14) + "px)";
      });
    };
    window.addEventListener("scroll", rdScroll, { passive: true });
  }

  function renderText(text, texts) {
    document.body.style.setProperty("--rd-bg", (SCENES[text.title] || FALLBACK_SCENE).mood);
    el("view").innerHTML = `
      <button class="btn link" id="rd-back">← Autres textes</button>
      ${heroSvg(text.title)}
      <h3 class="rd-title">${esc(text.title)}</h3>
      <div class="rd-body">
        <p class="reading-text">${text.text
          .split(" ")
          .map((w) => `<span class="word" data-word="${esc(w.replace(/[^A-Za-z'’-]/g, ""))}">${esc(w)}</span>`)
          .join(" ")}</p>
        <div class="row-center rd-actions">
          <button class="btn" id="rd-listen">🔊 Écouter</button>
          <button class="btn" id="rd-slow">🐢 Lentement</button>
        </div>
      </div>
      <h4>Questions de compréhension</h4>
      <div id="rd-questions"></div>
      <div id="rd-result"></div>`;

    el("rd-back").addEventListener("click", () => start(window.Storage.load().level));
    bindParallax();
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
