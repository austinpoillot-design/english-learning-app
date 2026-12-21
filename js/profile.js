window.Profile = (function () {
  const AVATARS = ["🦊", "🐼", "🐸", "🦉", "🐳", "🦄", "🐨", "🦋"];
  const OBJECTIVES = [
    { id: "voyage", label: "Voyager", icon: "suitcase" },
    { id: "travail", label: "Travailler", icon: "briefcase" },
    { id: "examens", label: "Examens", icon: "grammar" },
    { id: "culture", label: "Culture", icon: "film" }
  ];
  const MINUTES = [
    { value: 5, label: "5 min/jour" },
    { value: 10, label: "10 min/jour" },
    { value: 20, label: "20 min/jour" },
    { value: 30, label: "30+ min/jour" }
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

  function el(id) {
    return document.getElementById(id);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function start() {
    const s = window.Storage.load();
    const p = s.profile;
    const level = window.CONTENT.levels.find((l) => l.id === s.level);
    const objective = OBJECTIVES.find((o) => o.id === p.objective);
    const themes = (p.themes || []).map((id) => (THEMES.find((t) => t.id === id) || {}).label).filter(Boolean);

    el("view").innerHTML = `
      <h2>Profil</h2>
      <div class="card profile-head">
        <div class="profile-avatar">${p.avatar || "🙂"}</div>
        <div>
          <p class="profile-name">${esc(window.Auth.getPseudo() || "Apprenant")}</p>
          <p class="muted small">${esc(window.Auth.getEmail() || "")}</p>
          <span class="tag">${level ? level.id + " — " + level.name : ""}</span>
        </div>
      </div>

      <h4>${window.icon("profile")} Avatar</h4>
      <div class="chip-cloud">
        ${AVATARS.map((a) => `<button class="theme-chip avatar-chip ${p.avatar === a ? "selected" : ""}" data-avatar="${a}">${a}</button>`).join("")}
      </div>

      <h4>${window.icon("progress")} Niveau</h4>
      <div id="profile-level" class="level-picker"></div>

      <h4>${window.icon("target")} Objectif</h4>
      <div class="chip-cloud">
        ${OBJECTIVES.map((o) => `<button class="theme-chip ${p.objective === o.id ? "selected" : ""}" data-obj="${o.id}">${window.icon(o.icon)} ${o.label}</button>`).join("")}
        ${!p.objective ? '<span class="muted small">Non défini — choisis-en un ici</span>' : ""}
      </div>

      <h4>${window.icon("clock")} Temps par jour</h4>
      <div class="chip-cloud">
        ${MINUTES.map((m) => `<button class="theme-chip ${p.dailyMinutes === m.value ? "selected" : ""}" data-min="${m.value}">${m.label}</button>`).join("")}
      </div>

      <h4>${window.icon("sparkles")} Thèmes préférés</h4>
      <div class="chip-cloud">
        ${THEMES.map((t) => `<button class="theme-chip ${(p.themes || []).includes(t.id) ? "selected" : ""}" data-theme="${t.id}">${window.icon(t.icon)} ${t.label}</button>`).join("")}
      </div>
      ${themes.length ? `<p class="muted small">Le tuteur IA utilisera : ${esc(themes.join(", "))}.</p>` : ""}

      <h4>${window.icon("key")} Clé IA (Gemini)</h4>
      <div class="card acc-${window.AI.hasKey() ? "mint" : "butter"}" style="padding:12px 16px">
        <p class="small ${window.AI.hasKey() ? "" : "muted"}">${
          window.AI.hasKey()
            ? "✅ Clé Gemini connectée sur cet appareil"
            : "Aucune clé — le tuteur IA est en attente (https://aistudio.google.com/apikey)"
        }
        <button class="btn link" id="pf-key-edit">${window.AI.hasKey() ? "modifier" : "coller une clé"}</button></p>
        <div id="pf-key-form"></div>
      </div>

      <h4>${window.icon("progress")} Sauvegarde cloud</h4>
      <div class="card" id="pf-sync-card"></div>

      <h4>${window.icon("sparkles")} Apparence</h4>
      <div class="chip-cloud">
        ${["auto", "light", "dark"].map((m) => `<button class="theme-chip ${getThemeMode() === m ? "selected" : ""}" data-app="${m}">${m === "auto" ? "Auto (système)" : m === "light" ? "Clair" : "Sombre"}</button>`).join("")}
      </div>

      <h4>${window.icon("logout")} Compte</h4>
      <div class="card">
        <div class="row-center" style="margin:0">
          <button class="btn" id="pf-logout">Se déconnecter</button>
          <button class="btn danger" id="pf-reset">Réinitialiser ma progression</button>
        </div>
        <p class="muted small center" style="margin-top:8px">Pseudo et email sont gérés par ton compte Supabase.</p>
      </div>`;

    renderLevelPicker(s.level);

    el("view").querySelectorAll("[data-avatar]").forEach((b) =>
      b.addEventListener("click", () => {
        window.Storage.updateProfile({ avatar: b.dataset.avatar });
        start();
        window.App.refreshHeader();
      })
    );
    el("view").querySelectorAll("[data-obj]").forEach((b) =>
      b.addEventListener("click", () => {
        window.Storage.updateProfile({ objective: b.dataset.obj });
        start();
      })
    );
    el("view").querySelectorAll("[data-min]").forEach((b) =>
      b.addEventListener("click", () => {
        window.Storage.updateProfile({ dailyMinutes: Number(b.dataset.min) });
        start();
        window.App.refreshHeader();
      })
    );
    el("view").querySelectorAll("[data-theme]").forEach((b) =>
      b.addEventListener("click", () => {
        const id = b.dataset.theme;
        const cur = window.Storage.load().profile.themes || [];
        window.Storage.updateProfile({ themes: cur.includes(id) ? cur.filter((t) => t !== id) : cur.concat(id) });
        start();
      })
    );

    el("view").querySelectorAll("[data-app]").forEach((b) =>
      b.addEventListener("click", () => {
        setThemeMode(b.dataset.app);
        start();
      })
    );

    renderSyncStatus();
    const syncBtn = el("pf-sync-btn");
    if (syncBtn) {
      syncBtn.addEventListener("click", async () => {
        syncBtn.disabled = true;
        syncBtn.textContent = "Synchronisation…";
        await window.Sync.push();
        renderSyncStatus();
      });
    }
    el("pf-key-edit").addEventListener("click", openKeyForm);
    el("pf-logout").addEventListener("click", () => window.Auth.signOut());
    el("pf-reset").addEventListener("click", () => {
      if (confirm("Effacer toute ta progression (XP, série, flashcards) ?")) {
        window.Storage.resetProgress();
        window.App.refreshHeader();
        window.App.go("home");
      }
    });
  }

  function renderSyncStatus() {
    const st = window.Sync.getStatus();
    const box = el("pf-sync-card");
    let line;
    if (!st.active) {
      line = `<p class="muted small">Connecte-toi pour sauvegarder ta progression dans le cloud.</p>`;
    } else if (st.tableMissing) {
      line = `<p class="small">☁️ Synchronisation prête, en attente de la table Supabase. Progression locale uniquement pour l'instant.</p><p class="muted small">Crée la table <strong>progress</strong> dans le SQL Editor de Supabase pour activer la synchro entre appareils.</p>`;
    } else if (st.lastError) {
      line = `<p class="small">⚠️ Synchronisation en échec : ${esc(st.lastError)}</p>`;
    } else if (st.lastSync) {
      const h = st.lastSync.getHours().toString().padStart(2, "0");
      const m = st.lastSync.getMinutes().toString().padStart(2, "0");
      line = `<p class="small">✅ Progression sauvegardée dans le cloud à ${h}:${m}</p><p class="muted small">Synchronisée automatiquement sur tous tes appareils (quelques secondes après chaque activité).</p>`;
    } else {
      line = `<p class="small">☁️ Synchronisation activée — premier envoi en cours…</p>`;
    }
    box.innerHTML = `${line}${st.active && !st.tableMissing ? `<div class="row-center" style="margin:8px 0 0"><button class="btn" id="pf-sync-btn">Synchroniser maintenant</button></div>` : ""}`;
    const btn = el("pf-sync-btn");
    if (btn) btn.disabled = false;
  }

  function getThemeMode() {
    try {
      return localStorage.getItem("color-theme") || "auto";
    } catch (e) {
      return "auto";
    }
  }

  function setThemeMode(mode) {
    try {
      if (mode === "auto") localStorage.removeItem("color-theme");
      else localStorage.setItem("color-theme", mode);
    } catch (e) {}
    if (mode === "auto") document.documentElement.removeAttribute("data-app-theme");
    else document.documentElement.setAttribute("data-app-theme", mode);
    if (typeof window.__applyTheme === "function") window.__applyTheme();
  }

  function renderLevelPicker(current) {
    el("profile-level").innerHTML = window.CONTENT.levels
      .map(
        (l) =>
          `<button class="level-pill ${l.id === current ? "active" : ""}" data-level="${l.id}" style="--level-color:${l.color}" title="${l.name}">${l.id}</button>`
      )
      .join("");
    el("profile-level").querySelectorAll(".level-pill").forEach((btn) =>
      btn.addEventListener("click", () => {
        window.Storage.setLevel(btn.dataset.level);
        start();
        window.App.refreshHeader();
      })
    );
  }

  function openKeyForm() {
    el("pf-key-form").innerHTML = `
      <form id="pf-key-set" class="gr-form">
        <input type="password" id="pf-key-input" class="text-input" placeholder="Colle ta clé Gemini (AIza…)" autocomplete="off" />
        <button type="submit" class="btn primary">Enregistrer</button>
      </form>
      <p class="muted small">Gratuite sur aistudio.google.com/apikey — stockée sur cet appareil uniquement.</p>`;
    el("pf-key-set").addEventListener("submit", (e) => {
      e.preventDefault();
      const key = el("pf-key-input").value.trim();
      if (!key) return;
      window.AI.setKey(key, "gemini");
      start();
    });
  }

  return { start };
})();
