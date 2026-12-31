window.Profile = (function () {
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

  const THEME_COLORS = {
    cuisine: ["#FFCB1F", "#161616"],
    sport: ["#F5882E", "#F7F1E5"],
    musique: ["#CBB3E6", "#161616"],
    tech: ["#9CCBF2", "#161616"],
    animaux: ["#45C98B", "#161616"],
    voyage: ["#2438B8", "#F7F1E5"],
    films: ["#D64545", "#F7F1E5"],
    travail: ["#161616", "#F7F1E5"]
  };

  function start() {
    const s = window.Storage.load();
    const p = s.profile;
    const level = window.CONTENT.levels.find((l) => l.id === s.level);
    const objective = OBJECTIVES.find((o) => o.id === p.objective);
    const themes = (p.themes || []).map((id) => (THEMES.find((t) => t.id === id) || {}).label).filter(Boolean);

    el("view").innerHTML = `
      <h2>Profil</h2>
      <div class="profile-head" style="--lvl:${level ? level.color : "#CBB3E6"}">
        <div class="pc-main">
          <div class="profile-avatar" id="profile-avatar-btn" role="button" tabindex="0" title="Changer d'avatar">${window.avatarHtml(p.avatar)}<span class="pa-edit">✎</span></div>
          <div class="profile-head-txt">
            <p class="profile-name">${esc(window.Auth.getPseudo() || "Apprenant")}</p>
            <p class="pc-mail">${esc(window.Auth.getEmail() || "")}</p>
          </div>
          <div class="profile-stats">
            <div class="pstat"><strong>${s.xp}</strong><span>XP</span></div>
            <div class="pstat"><strong>${s.streak}</strong><span>jours 🔥</span></div>
          </div>
        </div>
        <div class="pc-badge">${level ? level.id + " — " + level.name : ""}</div>
      </div>

      <div class="pf-card">
        <h4>${window.icon("progress")} Niveau</h4>
        <div id="profile-level" class="level-picker"></div>
        <div class="row-center" style="margin-top:10px">
          <button class="btn" id="pf-level-test">🎯 Calibrer mon niveau (test)</button>
        </div>
      </div>

      <div class="pf-card">
        <h4>${window.icon("target")} Parcours ${s.level}</h4>
        ${pathHtml(s)}
      </div>

      <div class="pf-card">
        <h4>${window.icon("target")} Objectif</h4>
        <div class="chip-cloud">
          ${OBJECTIVES.map((o) => `<button class="theme-chip ${p.objective === o.id ? "selected" : ""}" style="--chip-c:var(--accent);--chip-t:#F7F1E5" data-obj="${o.id}">${window.icon(o.icon)} ${o.label}</button>`).join("")}
          ${!p.objective ? '<span class="muted small">Non défini — choisis-en un ici</span>' : ""}
        </div>
      </div>

      <div class="pf-card">
        <h4>${window.icon("clock")} Temps par jour</h4>
        <div class="chip-cloud">
          ${MINUTES.map((m) => `<button class="theme-chip ${p.dailyMinutes === m.value ? "selected" : ""}" style="--chip-c:#F5882E;--chip-t:#F7F1E5" data-min="${m.value}">${m.label}</button>`).join("")}
        </div>
      </div>

      <div class="pf-card">
        <h4>${window.icon("sparkles")} Thèmes préférés</h4>
        <div class="chip-cloud">
          ${THEMES.map((t) => {
            const c = THEME_COLORS[t.id] || ["#CBB3E6", "#161616"];
            return `<button class="theme-chip ${(p.themes || []).includes(t.id) ? "selected" : ""}" style="--chip-c:${c[0]};--chip-t:${c[1]}" data-theme="${t.id}">${window.icon(t.icon)} ${t.label}</button>`;
          }).join("")}
        </div>
        ${themes.length ? `<p class="muted small pf-note">Le tuteur IA utilisera : ${esc(themes.join(", "))}.</p>` : ""}
      </div>

      <div class="pf-card">
        <h4>${window.icon("trash")} Pip</h4>
        <div class="row-center" style="margin:6px 0 0">
          <button class="btn btn-pip" id="pf-pip-clear">Effacer ma conversation avec Pip</button>
        </div>
        <p class="muted small center" style="margin:8px 0 0" id="pf-pip-clear-info"></p>
      </div>

      <div class="pf-card">
        <h4>${window.icon("progress")} Sauvegarde cloud</h4>
        <div id="pf-sync-card"></div>
      </div>

      <div class="pf-card">
        <h4>${window.icon("sparkles")} Apparence</h4>
        <div class="chip-cloud">
          ${["auto", "light", "dark"].map((m) => `<button class="theme-chip ${getThemeMode() === m ? "selected" : ""}" data-app="${m}">${m === "auto" ? "Auto (système)" : m === "light" ? "Clair" : "Sombre"}</button>`).join("")}
        </div>
      </div>

      ${(window.MAINTENANCE && window.MAINTENANCE.matches && window.MAINTENANCE.matches(window.Auth.getEmail())) ? `
      <div class="pf-card">
        <h4>🎛️ Dashboard admin</h4>
        <div class="row-center" style="margin:6px 0 0">
          <a class="btn" href="admin.html" style="text-decoration:none">🎛️ Ouvrir le dashboard</a>
        </div>
      </div>` : ""}

      <div class="pf-card">
        <h4>${window.icon("logout")} Compte</h4>
        <div id="pf-security-zone">
          <input type="password" id="pf-new-pass" class="pf-pass" placeholder="Nouveau mot de passe (6 caractères min.)" autocomplete="new-password" />
          <div class="row-center" style="margin:8px 0 0">
            <button class="btn" id="pf-pass-save">🔒 Changer le mot de passe</button>
            <button class="btn btn-danger-line" id="pf-other-devices">📱 Déconnecter les autres appareils</button>
          </div>
          <p class="muted small center" style="margin:8px 0 0" id="pf-pass-info"></p>
        </div>
        <div class="row-center" style="margin:12px 0 0">
          <button class="btn btn-danger-line" id="pf-logout">Se déconnecter</button>
          <button class="btn danger" id="pf-delete">Supprimer mon compte</button>
        </div>
        <div id="pf-delete-zone" hidden style="margin-top:12px">
          <input type="password" id="pf-delete-pass" class="pf-pass" placeholder="Ton mot de passe pour confirmer" autocomplete="current-password" />
          <div class="row-center" style="margin:8px 0 0">
            <button class="btn danger" id="pf-delete-confirm">Confirmer la suppression</button>
            <button class="btn" id="pf-delete-cancel">Annuler</button>
          </div>
          <p class="muted small center" style="margin:8px 0 0" id="pf-delete-info"></p>
        </div>
        <p class="muted small center" style="margin:8px 0 0">Pseudo et email sont gérés par ton compte Supabase.</p>
      </div>`;

    renderLevelPicker(s.level);

    const avBtn = el("profile-avatar-btn");
    if (avBtn) avBtn.addEventListener("click", () => openAvatarPicker(p.avatar));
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
    el("pf-pip-clear").addEventListener("click", () => {
      window.Tutor.clearHistory();
      el("pf-pip-clear-info").textContent = "Conversation effacée ✓ — Pip repart de zéro à ta prochaine visite.";
    });
    el("pf-logout").addEventListener("click", () => window.Auth.signOut());
    el("pf-pass-save").addEventListener("click", async () => {
      const pass = el("pf-new-pass").value;
      const info = el("pf-pass-info");
      if (pass.length < 6) {
        info.textContent = "Mot de passe trop court (6 caractères minimum).";
        return;
      }
      const btn = el("pf-pass-save");
      btn.disabled = true;
      btn.textContent = "Enregistrement…";
      const res = await window.Auth.changePassword(pass);
      btn.disabled = false;
      btn.textContent = "🔒 Changer le mot de passe";
      if (res.ok) {
        el("pf-new-pass").value = "";
        info.textContent = "✓ Mot de passe changé. Les autres appareils connectés à ton compte seront déconnectés d'ici une heure.";
      } else {
        info.textContent = "Échec : " + res.message;
      }
    });
    el("pf-other-devices").addEventListener("click", async () => {
      if (!confirm("Déconnecter les autres appareils connectés à ton compte ?\n(Ton appareil actuel reste connecté.)")) return;
      const btn = el("pf-other-devices");
      const info = el("pf-pass-info");
      btn.disabled = true;
      const res = await window.Auth.signOutOthers();
      btn.disabled = false;
      info.textContent = res.ok
        ? "✓ Les autres appareils connectés à ton compte seront déconnectés d'ici une heure. Ton appareil reste connecté."
        : "Échec : " + res.message;
    });
    el("pf-delete").addEventListener("click", () => {
      const zone = el("pf-delete-zone");
      zone.hidden = !zone.hidden;
      if (!zone.hidden) el("pf-delete-pass").focus();
    });
    el("pf-delete-cancel").addEventListener("click", () => {
      el("pf-delete-zone").hidden = true;
      el("pf-delete-info").textContent = "";
      el("pf-delete-pass").value = "";
    });
    el("pf-delete-confirm").addEventListener("click", async () => {
      const pass = el("pf-delete-pass").value;
      const info = el("pf-delete-info");
      if (!pass) {
        info.textContent = "Saisis ton mot de passe pour confirmer.";
        return;
      }
      const btn = el("pf-delete-confirm");
      btn.disabled = true;
      btn.textContent = "Suppression…";
      info.textContent = "";
      const res = await window.Auth.deleteAccount(pass);
      if (!res || !res.ok) {
        btn.disabled = false;
        btn.textContent = "Confirmer la suppression";
        info.textContent = res && res.reason === "wrong-password"
          ? "Mot de passe incorrect — suppression annulée."
          : "Erreur — réessaie.";
        el("pf-delete-pass").value = "";
        return;
      }
      window.App.refreshHeader();
      window.App.go("home");
    });
  }

  function renderSyncStatus() {
    const st = window.Sync.getStatus();
    const box = el("pf-sync-card");
    let line;
    if (st.tableMissing) {
      line = `<p class="small">☁️ Synchronisation prête, en attente de la table Supabase. Progression conservée en mémoire pour l'instant.</p><p class="muted small">Crée la table <strong>progress</strong> dans le SQL Editor de Supabase pour activer la synchro entre appareils.</p>`;
    } else if (st.lastError) {
      line = `<p class="small">⚠️ Synchronisation en échec : ${esc(st.lastError)}</p>`;
    } else if (!st.active) {
      line = `<p class="muted small">Chargement de ta progression depuis le cloud…</p>`;
    } else if (st.lastSync) {
      const h = st.lastSync.getHours().toString().padStart(2, "0");
      const m = st.lastSync.getMinutes().toString().padStart(2, "0");
      line = `<p class="small">✅ Progression sauvegardée dans le cloud à ${h}:${m}</p><p class="muted small">Synchronisée automatiquement sur tous tes appareils (quelques secondes après chaque activité).</p>`;
    } else {
      line = `<p class="small">☁️ Synchronisation activée — premier envoi en cours…</p>`;
    }
    box.innerHTML = `${line}${st.active && !st.tableMissing ? `<div class="row-center" style="margin:8px 0 0"><button class="btn btn-ink" id="pf-sync-btn">Synchroniser maintenant</button></div>` : ""}`;
    const btn = el("pf-sync-btn");
    if (btn) btn.disabled = false;
  }

  function pathHtml(s) {
    const level = s.level;
    const lessons = window.CONTENT.grammar.filter((l) => l.level === level);
    if (!lessons.length) {
      return `<p class="muted small">Le cours de ce niveau est en préparation 🛠 — les autres modules restent disponibles.</p>`;
    }
    const prog = window.Storage.getProgress();
    const doneLessons = lessons.filter((l) => prog.lessons[level + ":" + l.order]).length;
    const pct = lessons.length ? Math.round((doneLessons / lessons.length) * 100) : 0;
    const exam = prog.exams[level];
    return `
      <div class="progress-line slim"><div class="progress-fill" style="width:${pct}%"></div></div>
      <p class="muted small">${doneLessons}/${lessons.length} points terminés${exam ? ` · Bilan : ${exam.pct}% ${exam.pct >= 80 ? "✓" : ""}` : ""}</p>
      <p class="muted small" style="margin-top:6px">Le parcours est libre : tout reste accessible, la progression est juste là pour te guider.</p>`;
  }

  function getThemeMode() {
    try {
      const s = window.Storage.load();
      if (s.profile && s.profile.themeMode) return s.profile.themeMode;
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
    window.Storage.updateProfile({ themeMode: mode });
    if (mode === "auto") document.documentElement.removeAttribute("data-app-theme");
    else document.documentElement.setAttribute("data-app-theme", mode);
    if (typeof window.__applyTheme === "function") window.__applyTheme();
  }

  function applyThemeFromState() {
    try {
      const m = window.Storage.load().profile.themeMode;
      if (m === "light" || m === "dark") {
        document.documentElement.setAttribute("data-app-theme", m);
        localStorage.setItem("color-theme", m);
      } else if (m === "auto") {
        document.documentElement.removeAttribute("data-app-theme");
        localStorage.removeItem("color-theme");
      }
    } catch (e) {}
  }

  function renderLevelPicker(current) {
    const wrap = el("profile-level");
    wrap.innerHTML = window.CONTENT.levels
      .map(
        (l) =>
          `<button class="level-pill ${l.id === current ? "active" : ""}" data-level="${l.id}" style="--level-color:${l.color}" title="${l.name}">${l.id}</button>`
      )
      .join("");
    wrap.querySelectorAll(".level-pill").forEach((btn) =>
      btn.addEventListener("click", () => {
        window.Storage.setLevel(btn.dataset.level);
        start();
        window.App.refreshHeader();
      })
    );
    const testBtn = el("pf-level-test");
    if (testBtn) {
      testBtn.style.display = "";
      testBtn.addEventListener("click", () => {
        testBtn.style.display = "none";
        wrap.innerHTML = "";
        window.Placement.start(wrap, (lvl) => {
          window.Storage.setLevel(lvl);
          window.App.refreshHeader();
          start();
        }, { doneLabel: "Appliquer ce niveau" });
      });
    }
  }

  function openAvatarPicker(current) {
    const n = window.AVATARS.length;
    let idx = Math.max(0, window.AVATARS.findIndex((a) => a.id === window.avatarId(current)));
    const overlay = document.createElement("div");
    overlay.className = "avatar-picker";
    document.body.appendChild(overlay);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function close() {
      document.removeEventListener("keydown", onKey);
      overlay.classList.add("closing");
      setTimeout(() => overlay.remove(), 180);
      document.body.style.overflow = prevOverflow;
    }

    function onKey(e) {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
    }

    function move(d) {
      idx = (idx + d + n) % n;
      renderStage(d > 0 ? "ap-right" : "ap-left");
    }

    function renderStage(anim) {
      const a = window.AVATARS[idx];
      overlay.innerHTML = `
        <div class="ap-top">
          <button class="btn btn-ico" id="ap-close" title="Fermer">←</button>
          <span class="head-title">Ton avatar</span>
        </div>
        <div class="ap-stage">
          <button class="btn btn-ico ap-arrow" id="ap-prev" title="Précédent">←</button>
          <div class="ap-big ${anim || ""}"><img src="${a.img}" alt="${a.label}" draggable="false"></div>
          <button class="btn btn-ico ap-arrow" id="ap-next" title="Suivant">→</button>
        </div>
        <p class="ap-name">${a.label}</p>
        <div class="ap-strip">
          ${window.AVATARS.map((x, i) => `<button class="ap-thumb ${i === idx ? "selected" : ""}" data-i="${i}" title="${x.label}"><img src="${x.img}" alt="${x.label}" draggable="false"></button>`).join("")}
        </div>
        <div class="row-center ap-actions">
          <button class="btn primary" id="ap-choose">Choisir cet avatar</button>
        </div>`;

      el("ap-close").addEventListener("click", close);
      el("ap-prev").addEventListener("click", () => move(-1));
      el("ap-next").addEventListener("click", () => move(1));
      el("ap-choose").addEventListener("click", () => {
        window.Storage.updateProfile({ avatar: window.AVATARS[idx].id });
        close();
        start();
        window.App.refreshHeader();
      });
      overlay.querySelectorAll(".ap-thumb").forEach((t) =>
        t.addEventListener("click", () => {
          idx = Number(t.dataset.i);
          renderStage("ap-right");
        })
      );
      const sel = overlay.querySelector(".ap-thumb.selected");
      if (sel && sel.scrollIntoView) sel.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }

    let touchX = null;
    overlay.addEventListener("touchstart", (e) => {
      touchX = e.touches && e.touches[0] ? e.touches[0].clientX : null;
    }, { passive: true });
    overlay.addEventListener("touchend", (e) => {
      if (touchX === null) return;
      const endX = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientX : touchX;
      const d = endX - touchX;
      if (Math.abs(d) > 40) move(d < 0 ? 1 : -1);
      touchX = null;
    }, { passive: true });

    document.addEventListener("keydown", onKey);
    renderStage("ap-right");
  }

  return { start, applyThemeFromState };
})();
