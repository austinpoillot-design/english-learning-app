window.Admin = (function () {
  const ADMIN_SQL_EMAIL = "austin.poillot@icloud.com";
  const REPO = "austinpoillot-design/english-learning-app";
  const CONTENT_PATH = "js/data/content.js";
  const GH_TOKEN_KEY = "le_gh_token";
  const LEVELS = ["A1", "A2", "B1", "B2", "C1"];
  let client = null;
  let tab = "maintenance";
  let CONTENT = null;
  let dirty = false;
  let editing = null;
  let accountsRows = [];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function root() { return document.getElementById("adm-tab-body") || document.getElementById("admin-root"); }
  function who(text) {
    const el = document.getElementById("admin-who");
    if (el) el.textContent = text;
  }
  function isAdminEmail(email) {
    return !!(window.MAINTENANCE && window.MAINTENANCE.matches && window.MAINTENANCE.matches(email));
  }
  function ghToken() {
    try { return localStorage.getItem(GH_TOKEN_KEY) || ""; } catch (e) { return ""; }
  }
  function markDirty() { dirty = true; }
  function cloneContent() { CONTENT = JSON.parse(JSON.stringify(window.CONTENT)); }

  function card(title, body, extraClass) {
    return `<div class="adm-card ${extraClass || ""}"><h3>${title}</h3>${body}</div>`;
  }

  // ============ AUTH ============

  function renderLogin() {
    who("Connexion requise");
    root().innerHTML = `
      <div class="adm-login">
        ${card(`Connexion admin`, `
          <p class="adm-desc">Connecte-toi avec ton compte admin pour accéder au dashboard.</p>
          <form id="adm-login-form">
            <input type="email" id="adm-email" class="adm-input" placeholder="Email" autocomplete="email" />
            <input type="password" id="adm-pass" class="adm-input" placeholder="Mot de passe" autocomplete="current-password" />
            <button type="submit" class="adm-btn full">Se connecter</button>
            <p class="adm-msg err" id="adm-login-err" style="display:none"></p>
          </form>
          <p class="adm-desc" style="margin:14px 0 0">Pas encore de compte ? <a href="index.html">Crée-le sur l'app</a>. Accès strictement réservé au compte admin.</p>
        `)}
      </div>`;

    document.getElementById("adm-login-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const errEl = document.getElementById("adm-login-err");
      errEl.style.display = "none";
      try {
        const { error } = await client.auth.signInWithPassword({
          email: document.getElementById("adm-email").value.trim(),
          password: document.getElementById("adm-pass").value,
        });
        if (error) throw error;
        boot();
      } catch (err) {
        errEl.textContent = err.message || "Connexion impossible";
        errEl.style.display = "block";
      }
    });
  }

  function renderDenied(email) {
    who("Accès refusé");
    root().innerHTML = `
      <div class="adm-login">
        ${card(`⛔ Accès réservé`, `
          <p class="adm-desc">Ce dashboard est réservé au compte admin.<br />Connecté : <strong>${esc(email)}</strong></p>
          <div class="adm-actions">
            <button class="adm-btn ghost" id="adm-logout">Se déconnecter</button>
            <a class="adm-btn" href="index.html">Retour à l'app</a>
          </div>
        `)}
      </div>`;
    document.getElementById("adm-logout").addEventListener("click", async () => {
      await client.auth.signOut();
      boot();
    });
  }

  // ============ MAINTENANCE ============

  async function readMaintenance() {
    const { data, error } = await client
      .from("app_settings")
      .select("value")
      .eq("key", "maintenance")
      .maybeSingle();
    if (error) throw error;
    if (data && typeof data.value === "boolean") return data.value;
    return !!(window.MAINTENANCE && window.MAINTENANCE.on);
  }

  function maintenanceSqlHint(err) {
    return `
      <p class="adm-msg err">Erreur : ${esc(err.message || err)}</p>
      <p class="adm-desc" style="margin-top:8px">Si l'erreur parle de table absente ou de permission, exécute ce SQL dans Supabase → SQL Editor :</p>
      <div class="adm-sql">create table if not exists public.app_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.app_settings enable row level security;
create policy "app_settings_read" on public.app_settings for select using (true);
create policy "app_settings_update" on public.app_settings
  for update using (auth.jwt() ->> 'email' = '${esc(ADMIN_SQL_EMAIL)}')
  with check (auth.jwt() ->> 'email' = '${esc(ADMIN_SQL_EMAIL)}');
create policy "app_settings_insert" on public.app_settings
  for insert with check (auth.jwt() ->> 'email' = '${esc(ADMIN_SQL_EMAIL)}');
insert into public.app_settings (key, value)
values ('maintenance', 'false'::jsonb) on conflict (key) do nothing;</div>`;
  }

  async function renderMaintenanceTab() {
    let current = null;
    let loadErr = null;
    try { current = await readMaintenance(); } catch (err) { loadErr = err; }

    root().innerHTML = `
      ${card(`🛠️ Maintenance <span class="adm-state ${current ? "on" : "off"}" id="adm-state">${current ? "● ACTIVÉE" : "○ DÉSACTIVÉE"}</span>`, `
        <p class="adm-desc">Active la maintenance : tous les comptes sauf <strong>ton compte admin</strong> voient l'écran de maintenance, et les visiteurs ne peuvent plus se connecter. Effet immédiat à la prochaine visite de chaque élève (aucun redéploiement).</p>
        <div class="adm-actions">
          <button class="adm-switch ${current ? "checked" : ""}" id="adm-switch" title="Basculer la maintenance"></button>
          <span class="muted small" id="adm-switch-label">${current ? "App fermée pour les élèves" : "App ouverte à tous"}</span>
        </div>
        <div id="adm-maint-msg"></div>
        ${loadErr ? maintenanceSqlHint(loadErr) : ""}
      `)}
      ${card("Quand la maintenance est active", `
        <div class="adm-row"><span class="adm-row-title">Comptes élèves</span><span class="adm-row-title"><strong>Écran de maintenance</strong></span></div>
        <div class="adm-row"><span class="adm-row-title">Visiteurs</span><span class="adm-row-title"><strong>Connexion impossible</strong></span></div>
        <div class="adm-row"><span class="adm-row-title">Ton compte admin</span><span class="adm-row-title"><strong>Accès normal</strong></span></div>
        <p class="adm-desc" style="margin-top:10px">Effet à la prochaine visite de chaque élève, sans redéploiement.</p>
      `)}
    `;
    document.getElementById("adm-switch").addEventListener("click", () => toggleMaintenance(!current));
  }

  async function toggleMaintenance(on) {
    const msg = document.getElementById("adm-maint-msg");
    const sw = document.getElementById("adm-switch");
    msg.innerHTML = "";
    sw.disabled = true;
    try {
      const { error } = await client
        .from("app_settings")
        .upsert({ key: "maintenance", value: on, updated_at: new Date().toISOString() });
      if (error) throw error;
      renderMaintenanceTab();
    } catch (err) {
      sw.disabled = false;
      msg.innerHTML = maintenanceSqlHint(err);
    }
  }

  // ============ CONTENU : LISTE ============

  function renderContentTab() {
    const byLevel = {};
    (CONTENT.grammar || []).forEach((p) => {
      (byLevel[p.level] = byLevel[p.level] || []).push(p);
    });
    LEVELS.forEach((l) => byLevel[l] = byLevel[l] || []);

    const levelBlocks = LEVELS.map((lv) => {
      const pts = byLevel[lv].sort((a, b) => a.order - b.order);
      const bilan = (CONTENT.bilans && CONTENT.bilans[lv]) || [];
      const rows = pts.map((p, i) => `
        <div class="adm-row">
          <span class="adm-row-title">${p.order}. ${esc(p.title)}</span>
          <span class="adm-row-actions">
            ${i > 0 ? `<button class="adm-mini" data-act="up" data-lv="${lv}" data-i="${i}" title="Monter">↑</button>` : ""}
            ${i < pts.length - 1 ? `<button class="adm-mini" data-act="down" data-lv="${lv}" data-i="${i}" title="Descendre">↓</button>` : ""}
            <button class="adm-mini" data-act="edit" data-lv="${lv}" data-order="${p.order}">✏️</button>
            <button class="adm-mini danger" data-act="del" data-lv="${lv}" data-order="${p.order}" title="Supprimer">🗑</button>
          </span>
        </div>`).join("");
      return card(`📗 Niveau ${lv} <span class="adm-badge">${pts.length} point(s) · bilan : ${bilan.length} question(s)</span>`, `
        ${rows || '<p class="adm-desc">Aucun point pour ce niveau.</p>'}
        <div class="adm-actions">
          <button class="adm-btn" data-act="add" data-lv="${lv}">➕ Ajouter un point</button>
          <button class="adm-btn ghost" data-act="bilan" data-lv="${lv}">🎓 Bilan ${lv} (${bilan.length})</button>
          <button class="adm-btn ghost" data-act="import" data-lv="${lv}">📥 Importer avec l'IA</button>
        </div>
      `);
    }).join("");

    root().innerHTML = `
      ${dirty ? `<div class="adm-card" style="border-color:#C4324B"><p class="adm-desc" style="margin:0">⚠️ <strong>Modifications non publiées.</strong> Pense à publier, sinon elles seront perdues en rechargeant la page.</p></div>` : ""}
      ${card("🚀 Publication", `
        <p class="adm-desc">Envoie le contenu modifié vers GitHub → Cloudflare redéploie l'app en ~30 secondes.</p>
        <div class="adm-actions">
          <button class="adm-btn" id="adm-publish">🚀 Publier maintenant</button>
          <button class="adm-btn ghost" id="adm-download">💾 Télécharger content.js (secours)</button>
          <a class="adm-btn ghost" href="#settings" data-act="tab-settings">⚙️ Token GitHub</a>
        </div>
        <div id="adm-publish-msg"></div>
      `)}
      ${card("📥 Importer du contenu avec l'IA", `
        <p class="adm-desc">Dépose un fichier (PDF, .txt, .md) ou colle ton texte : l'IA le structure au format du cours (approche large, tableaux, leçon, 8 exercices, 8 quiz) et tu pourras le corriger avant publication.</p>
        <div class="adm-actions">
          <select id="adm-import-level" class="adm-input" style="width:auto;margin:0">
            ${LEVELS.map((l) => `<option value="${l}">Niveau ${l}</option>`).join("")}
          </select>
          <button class="adm-btn" data-act="import">📥 Ouvrir l'import</button>
        </div>
      `)}
      ${levelBlocks}
    `;

    root().querySelectorAll("[data-act]").forEach((b) => {
      b.addEventListener("click", () => {
        const act = b.dataset.act;
        const lv = b.dataset.lv;
        if (act === "edit") {
          const p = (CONTENT.grammar || []).find((x) => x.level === lv && x.order === Number(b.dataset.order));
          if (p) openPointEditor(p, false);
        } else if (act === "add") {
          const maxOrder = (CONTENT.grammar || []).filter((x) => x.level === lv).reduce((m, x) => Math.max(m, x.order), 0);
          openPointEditor(emptyPoint(lv, maxOrder + 1), true);
        } else if (act === "import") {
          const sel = document.getElementById("adm-import-level");
          openImport(b.dataset.importLevel || lv || (sel ? sel.value : "A1"));
        } else if (act === "bilan") {
          openBilan(lv);
        } else if (act === "del") {
          const p = (CONTENT.grammar || []).find((x) => x.level === lv && x.order === Number(b.dataset.order));
          if (p && confirm(`Supprimer « ${p.title} » ?\n(rien n'est publié tant que tu n'as pas cliqué sur Publier)`)) {
            CONTENT.grammar = CONTENT.grammar.filter((x) => x !== p);
            reindex(lv);
            markDirty();
            renderContentTab();
          }
        } else if (act === "up" || act === "down") {
          const i = Number(b.dataset.i);
          const pts = (CONTENT.grammar || []).filter((x) => x.level === lv).sort((a, b) => a.order - b.order);
          const j = act === "up" ? i - 1 : i + 1;
          if (pts[j]) {
            const t = pts[i].order; pts[i].order = pts[j].order; pts[j].order = t;
            markDirty();
            renderContentTab();
          }
        } else if (act === "tab-settings") {
          e2prevent(b);
          tab = "settings";
          render();
        }
      });
    });
    const pub = document.getElementById("adm-publish");
    if (pub) pub.addEventListener("click", publish);
    const dl = document.getElementById("adm-download");
    if (dl) dl.addEventListener("click", downloadContent);
  }

  function e2prevent(b) { b.preventDefault(); }

  function reindex(lv) {
    (CONTENT.grammar || [])
      .filter((x) => x.level === lv)
      .sort((a, b) => a.order - b.order)
      .forEach((x, i) => (x.order = i + 1));
  }

  function emptyPoint(lv, order) {
    return {
      level: lv,
      order: order,
      title: "Nouveau point",
      discovery: { text: "Phrase d'accroche en anglais avec les **mots clés** en gras.", prompt: "Que remarques-tu ?" },
      tables: [{ headers: ["Colonne 1", "Colonne 2"], rows: [["...", "..."]] }],
      lesson: { intro: "Intro de la leçon.", points: ["Point clé 1", "Point clé 2"] },
      exercises: Array.from({ length: 8 }, (_, i) => ({ question: "Exercice " + (i + 1) + " : ...", answer: "", hint: "" })),
      quiz: Array.from({ length: 8 }, (_, i) => ({ question: "Question " + (i + 1) + " : ...", options: ["...", "...", "...", "..."], answer: "...", hint: "" })),
    };
  }

  // ============ CONTENU : ÉDITEUR POINT ============

  function openPointEditor(p, isNew, afterSave) {
    const tablesHtml = p.tables.map((t, ti) => `
      <div class="adm-subcard" data-ti="${ti}">
        <p class="adm-desc"><strong>Tableau ${ti + 1}</strong> — en-têtes séparés par <code>|</code>, lignes ci-dessous (une ligne = une ligne, cellules séparées par <code>|</code>)</p>
        <input type="text" class="adm-input t-headers" value="${esc(t.headers.join(" | "))}" />
        <textarea class="adm-input t-rows" rows="${Math.max(3, t.rows.length + 1)}">${esc(t.rows.map((r) => r.join(" | ")).join("\n"))}</textarea>
        <div class="adm-actions">
          <button class="adm-mini t-addrow">+ ligne</button>
          <button class="adm-mini danger t-del" data-ti="${ti}">supprimer ce tableau</button>
        </div>
      </div>`).join("");

    root().innerHTML = `
      <div class="adm-actions" style="margin-bottom:14px">
        <button class="adm-btn ghost" id="adm-ed-back">← Retour à la liste</button>
        <button class="adm-btn ghost" id="adm-ed-preview">👁 Aperçu</button>
      </div>
      ${card(`${isNew ? "➕ Nouveau point" : "✏️ Éditer"} · ${esc(p.level)} #${p.order}`, `
        <div class="adm-grid2">
          <label class="adm-field"><span>Titre</span>
            <input type="text" id="ed-title" class="adm-input" value="${esc(p.title)}" />
          </label>
          <label class="adm-field"><span>Niveau</span>
            <select id="ed-level" class="adm-input">${LEVELS.map((l) => `<option ${l === p.level ? "selected" : ""}>${l}</option>`).join("")}</select>
          </label>
        </div>
        <h4 class="adm-h4">1. Approche large</h4>
        <label class="adm-field"><span>Citation (mots clés entre **double astérisques**)</span>
          <textarea id="ed-disc-text" class="adm-input" rows="2">${esc(p.discovery.text)}</textarea>
        </label>
        <label class="adm-field"><span>Question posée à l'élève</span>
          <input type="text" id="ed-disc-prompt" class="adm-input" value="${esc(p.discovery.prompt)}" />
        </label>
        <h4 class="adm-h4">2. Point de grammaire — tableaux</h4>
        <div id="ed-tables">${tablesHtml}</div>
        <div class="adm-actions"><button class="adm-btn ghost" id="ed-addtable">➕ Ajouter un tableau</button></div>
        <h4 class="adm-h4">3. Leçon</h4>
        <label class="adm-field"><span>Intro</span>
          <textarea id="ed-les-intro" class="adm-input" rows="2">${esc(p.lesson.intro)}</textarea>
        </label>
        <label class="adm-field"><span>Points clés (un par ligne)</span>
          <textarea id="ed-les-points" class="adm-input" rows="4">${esc(p.lesson.points.join("\n"))}</textarea>
        </label>
        <h4 class="adm-h4">4. Exercices (réponse ouverte)</h4>
        <div id="ed-exs">
          ${p.exercises.map((ex, i) => `
            <div class="adm-subcard">
              <p class="adm-desc"><strong>Exercice ${i + 1}</strong></p>
              <textarea class="adm-input ex-q" data-i="${i}" rows="2" placeholder="Question">${esc(ex.question)}</textarea>
              <div class="adm-grid2">
                <input type="text" class="adm-input ex-a" data-i="${i}" placeholder="Réponse attendue" value="${esc(ex.answer)}" />
                <input type="text" class="adm-input ex-h" data-i="${i}" placeholder="Indice (facultatif)" value="${esc(ex.hint || "")}" />
              </div>
            </div>`).join("")}
        </div>
        <h4 class="adm-h4">5. Quiz (QCM, une bonne réponse)</h4>
        <div id="ed-quiz">
          ${p.quiz.map((q, i) => quizEditorHtml(q, i)).join("")}
        </div>
        <div class="adm-actions" style="margin-top:16px">
          <button class="adm-btn" id="ed-save">💾 Enregistrer ce point</button>
          <button class="adm-btn ghost" id="adm-ed-preview2">👁 Aperçu</button>
        </div>
        <p class="adm-msg err" id="ed-err" style="display:none"></p>
      `)}
    `;

    function wirePreviews() {
      ["adm-ed-preview", "adm-ed-preview2"].forEach((id) => {
        const b = document.getElementById(id);
        if (b) b.addEventListener("click", () => { if (collectPoint(p, true)) renderPreview(p, () => openPointEditor(p, isNew, afterSave)); });
      });
    }

    document.getElementById("adm-ed-back").addEventListener("click", () => renderContentTab());
    document.getElementById("ed-addtable").addEventListener("click", () => {
      p.tables.push({ headers: ["Colonne 1", "Colonne 2"], rows: [["...", "..."]] });
      openPointEditor(p, isNew, afterSave);
    });
    root().querySelectorAll(".t-del").forEach((b) => b.addEventListener("click", () => {
      p.tables.splice(Number(b.dataset.ti), 1);
      if (!p.tables.length) p.tables.push({ headers: ["Colonne 1"], rows: [["..."]] });
      openPointEditor(p, isNew, afterSave);
    }));
    root().querySelectorAll(".t-addrow").forEach((b) => b.addEventListener("click", () => {
      const cardEl = b.closest(".adm-subcard");
      const ta = cardEl.querySelector(".t-rows");
      ta.value = (ta.value.trim() ? ta.value.trimEnd() + "\n" : "") + "cellule 1 | cellule 2";
    }));
    wirePreviews();

    document.getElementById("ed-save").addEventListener("click", () => {
      const errEl = document.getElementById("ed-err");
      const oldLevel = p.level;
      if (!collectPoint(p, false, errEl)) return;
      if (isNew) {
        CONTENT.grammar = CONTENT.grammar || [];
        CONTENT.grammar.push(p);
      }
      reindex(oldLevel);
      if (p.level !== oldLevel) reindex(p.level);
      markDirty();
      renderContentTab();
    });

    function collectPoint(p2, silent, errEl) {
      const get = (id) => { const e = document.getElementById(id); return e ? e.value : ""; };
      const fail = (m) => { if (errEl) { errEl.textContent = m; errEl.style.display = "block"; } else if (!silent) alert(m); return false; };
      const title = get("ed-title").trim();
      if (!title) return fail("Le titre est obligatoire.");
      p2.title = title;
      p2.level = get("ed-level") || p2.level;
      p2.discovery = { text: get("ed-disc-text").trim(), prompt: get("ed-disc-prompt").trim() };
      const tables = [];
      root().querySelectorAll(".adm-subcard[data-ti]").forEach((c) => {
        const headers = c.querySelector(".t-headers").value.split("|").map((s) => s.trim()).filter(Boolean);
        const rows = c.querySelector(".t-rows").value.split("\n").map((l) => l.split("|").map((s) => s.trim())).filter((r) => r.some((c2) => c2));
        if (headers.length && rows.length) tables.push({ headers, rows });
      });
      if (!tables.length) return fail("Ajoute au moins un tableau avec en-têtes et lignes.");
      p2.tables = tables;
      p2.lesson = {
        intro: get("ed-les-intro").trim(),
        points: get("ed-les-points").split("\n").map((s) => s.trim()).filter(Boolean),
      };
      const exs = [];
      root().querySelectorAll(".ex-q").forEach((ta) => {
        const i = Number(ta.dataset.i);
        const q = ta.value.trim();
        const a = root().querySelector('.ex-a[data-i="' + i + '"]').value.trim();
        const h = root().querySelector('.ex-h[data-i="' + i + '"]').value.trim();
        if (q) exs.push({ question: q, answer: a, hint: h });
      });
      if (exs.length < 4) return fail("Il faut au moins 4 exercices (8 recommandés).");
      p2.exercises = exs;
      const quiz = [];
      let qi = 0;
      while (root().querySelector('.q-q[data-i="' + qi + '"]')) {
        const q = root().querySelector('.q-q[data-i="' + qi + '"]').value.trim();
        const opts = root().querySelector('.q-opts[data-i="' + qi + '"]').value.split("\n").map((s) => s.trim()).filter(Boolean);
        const ans = root().querySelector('.q-ans[data-i="' + qi + '"]').value.trim();
        const h = root().querySelector('.q-hint[data-i="' + qi + '"]').value.trim();
        if (q) quiz.push({ question: q, options: opts, answer: ans, hint: h });
        qi++;
      }
      if (quiz.length < 4) return fail("Il faut au moins 4 questions de quiz (8 recommandées).");
      for (const q of quiz) {
        if (!q.options.length) return fail("Chaque question de quiz a besoin d'au moins 2 options.");
        if (!q.options.includes(q.answer)) return fail("La bonne réponse doit faire partie des options : " + q.question);
      }
      p2.quiz = quiz;
      return true;
    }
  }

  function quizEditorHtml(q, i) {
    return `
      <div class="adm-subcard">
        <p class="adm-desc"><strong>Question ${i + 1}</strong></p>
        <textarea class="adm-input q-q" data-i="${i}" rows="2" placeholder="Question">${esc(q.question)}</textarea>
        <textarea class="adm-input q-opts" data-i="${i}" rows="4" placeholder="Une option par ligne">${esc(q.options.join("\n"))}</textarea>
        <div class="adm-grid2">
          <input type="text" class="adm-input q-ans" data-i="${i}" placeholder="Bonne réponse (exacte)" value="${esc(q.answer)}" />
          <input type="text" class="adm-input q-hint" data-i="${i}" placeholder="Indice" value="${esc(q.hint || "")}" />
        </div>
      </div>`;
  }

  // ============ CONTENU : BILAN ============

  function openBilan(lv) {
    CONTENT.bilans = CONTENT.bilans || {};
    if (!CONTENT.bilans[lv]) CONTENT.bilans[lv] = [];
    const qs = CONTENT.bilans[lv];

    root().innerHTML = `
      <div class="adm-actions" style="margin-bottom:14px">
        <button class="adm-btn ghost" id="adm-bi-back">← Retour à la liste</button>
      </div>
      ${card(`🎓 Bilan ${lv} — ${qs.length} question(s) <span class="adm-badge">validé à 8/10</span>`, `
        <div id="bi-list">
          ${qs.map((q, i) => quizEditorHtml(q, i)).join("")}
        </div>
        <div class="adm-actions">
          <button class="adm-btn ghost" id="bi-add">➕ Ajouter une question</button>
          <button class="adm-btn" id="bi-save">💾 Enregistrer le bilan</button>
        </div>
        <p class="adm-msg err" id="bi-err" style="display:none"></p>
      `)}
    `;

    document.getElementById("adm-bi-back").addEventListener("click", () => renderContentTab());
    document.getElementById("bi-add").addEventListener("click", () => {
      qs.push({ question: "Nouvelle question ?", options: ["...", "...", "...", "..."], answer: "...", hint: "" });
      openBilan(lv);
    });
    document.getElementById("bi-save").addEventListener("click", () => {
      const errEl = document.getElementById("bi-err");
      const out = [];
      let i = 0;
      while (root().querySelector('.q-q[data-i="' + i + '"]')) {
        const q = root().querySelector('.q-q[data-i="' + i + '"]').value.trim();
        const opts = root().querySelector('.q-opts[data-i="' + i + '"]').value.split("\n").map((s) => s.trim()).filter(Boolean);
        const ans = root().querySelector('.q-ans[data-i="' + i + '"]').value.trim();
        const h = root().querySelector('.q-hint[data-i="' + i + '"]').value.trim();
        if (q) {
          if (!opts.includes(ans)) { errEl.textContent = "Question " + (i + 1) + " : la bonne réponse doit être une des options."; errEl.style.display = "block"; return; }
          out.push({ question: q, options: opts, answer: ans, hint: h });
        }
        i++;
      }
      if (out.length < 5) { errEl.textContent = "Un bilan a besoin d'au moins 5 questions (10 recommandées)."; errEl.style.display = "block"; return; }
      CONTENT.bilans[lv] = out;
      markDirty();
      renderContentTab();
    });
  }

  // ============ CONTENU : APERÇU ============

  function md(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  }

  function renderPreview(p, back) {
    const hr = '<hr style="border:none;border-top:1px solid #e8e1d2;margin:12px 0" />';
    let tablesHtml = "";
    p.tables.forEach((t) => {
      let h = '<table class="gr-table"><thead><tr>';
      t.headers.forEach((x) => { h += "<th>" + esc(x) + "</th>"; });
      h += "</tr></thead><tbody>";
      t.rows.forEach((r) => {
        h += "<tr>";
        r.forEach((c) => { h += "<td>" + esc(c) + "</td>"; });
        h += "</tr>";
      });
      h += "</tbody></table>";
      tablesHtml += h;
    });
    let lesHtml = "<p>" + esc(p.lesson.intro) + "</p>";
    p.lesson.points.forEach((pt) => { lesHtml += '<p class="example">• ' + esc(pt) + "</p>"; });
    let exHtml = "";
    p.exercises.forEach((ex, i) => { exHtml += "<p>" + (i + 1) + ". " + esc(ex.question) + ' <span class="muted small">→ ' + esc(ex.answer) + "</span></p>"; });
    let qzHtml = "";
    p.quiz.forEach((q, i) => {
      qzHtml += "<p>" + (i + 1) + ". " + esc(q.question) + "<br />";
      qzHtml += q.options.map((o) => (o === q.answer ? "✅ " : "▫️ ") + esc(o)).join(" · ");
      qzHtml += "</p>";
    });
    root().innerHTML = [
      '<div class="adm-actions" style="margin-bottom:14px"><button class="adm-btn ghost" id="adm-pv-back">← Retour à l\'édition</button></div>',
      card("👁 Aperçu · " + esc(p.title), [
        '<p class="gr-discovery" style="font-size:1.1rem;font-style:italic;line-height:1.6">« ' + md(p.discovery.text) + ' »</p>',
        '<p class="adm-desc">' + esc(p.discovery.prompt) + "</p>",
        hr, tablesHtml, hr, lesHtml, hr,
        '<p class="adm-desc"><strong>' + p.exercises.length + " exercices</strong> (réponse ouverte)</p>",
        exHtml,
        '<p class="adm-desc"><strong>' + p.quiz.length + " questions de quiz</strong></p>",
        qzHtml,
      ].join("")),
    ].join("");
    document.getElementById("adm-pv-back").addEventListener("click", back);
  }

  // ============ CONTENU : IMPORT IA ============

  let importRaw = "";
  let importLevel = "A1";

  function loadPdfJs() {
    return new Promise((res, rej) => {
      if (window.pdfjsLib) return res();
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js";
      s.onload = () => {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";
        res();
      };
      s.onerror = () => rej(new Error("Impossible de charger le lecteur PDF"));
      document.head.appendChild(s);
    });
  }

  async function fileToText(file) {
    if (/\.pdf$/i.test(file.name)) {
      await loadPdfJs();
      const buf = await file.arrayBuffer();
      const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
      let out = "";
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const tc = await page.getTextContent();
        out += tc.items.map((it) => it.str).join(" ") + "\n\n";
      }
      return out;
    }
    return await file.text();
  }

  function openImport(lv) {
    importLevel = lv || "A1";
    root().innerHTML = `
      <div class="adm-actions" style="margin-bottom:14px">
        <button class="adm-btn ghost" id="adm-im-back">← Retour à la liste</button>
      </div>
      ${card(`📥 Import avec l'IA — niveau ${esc(importLevel)}`, `
        <p class="adm-desc">Colle ton cours ci-dessous (ou dépose un fichier .txt / .md / .pdf n'importe où dans la page). L'IA créera un point complet : approche large, tableaux, leçon, 8 exercices, 8 questions de quiz. Tu pourras tout corriger avant de publier.</p>
        <textarea id="im-raw" class="adm-input" rows="12" placeholder="Colle ici ton contenu brut...">${esc(importRaw)}</textarea>
        <div class="adm-actions">
          <label class="adm-btn ghost" style="cursor:pointer">📎 Choisir un fichier
            <input type="file" id="im-file" accept=".txt,.md,.pdf" style="display:none" />
          </label>
          <button class="adm-btn" id="im-go">✨ Structurer avec l'IA</button>
        </div>
        <div id="im-msg"></div>
        <p class="adm-desc" style="margin-top:10px">⏳ La structuration peut prendre 30-60 secondes. Garde cette page ouverte.</p>
      `)}
    `;

    document.getElementById("adm-im-back").addEventListener("click", () => renderContentTab());
    const ta = document.getElementById("im-raw");
    ta.addEventListener("input", () => { importRaw = ta.value; });

    const fi = document.getElementById("im-file");
    fi.addEventListener("change", async () => {
      const f = fi.files && fi.files[0];
      if (!f) return;
      const msg = document.getElementById("im-msg");
      msg.innerHTML = `<p class="adm-desc">⏳ Lecture de ${esc(f.name)}…</p>`;
      try {
        const txt = await fileToText(f);
        ta.value = txt;
        importRaw = txt;
        msg.innerHTML = `<p class="adm-msg ok">✓ ${esc(f.name)} lu (${txt.length} caractères). Clique sur « Structurer avec l'IA ».</p>`;
      } catch (e) {
        msg.innerHTML = `<p class="adm-msg err">Impossible de lire ce fichier : ${esc(e.message)}</p>`;
      }
    });

    document.getElementById("im-go").addEventListener("click", () => runImport());
  }

  function aiPrompt(raw, lv) {
    return [
      "Voici du contenu de cours d'anglais brut. Transforme-le en UN point de grammaire structuré pour une app d'apprentissage, niveau CECRL " + lv + ".",
      "",
      "Réponds UNIQUEMENT avec un objet JSON valide (aucun texte autour, pas de balises markdown), avec exactement cette structure :",
      "{",
      '  "title": "titre court du point en français",',
      '  "discovery": { "text": "citation en anglais montrant le point de grammaire en contexte, avec les mots clés en **gras**", "prompt": "question en français invitant à observer" },',
      '  "tables": [ { "headers": ["col1","col2"], "rows": [["val1","val2"], ["val3","val4"]] } ],',
      '  "lesson": { "intro": "explication en français", "points": ["règle 1", "règle 2", "règle 3"] },',
      '  "exercises": [ { "question": "phrase à compléter ou transformer en anglais", "answer": "réponse attendue exacte", "hint": "indice en français" } ]  (8 exercices),',
      '  "quiz": [ { "question": "question QCM en anglais", "options": ["opt1","opt2","opt3","opt4"], "answer": "la bonne option EXACTEMENT comme dans options", "hint": "explication" } ]  (8 questions)',
      "}",
      "",
      "Règles : le contenu doit être adapté au niveau " + lv + ". Les exercices sont à réponse ouverte (écrire la forme correcte). Chaque quiz a 4 options avec UNE bonne réponse identique à une option. Garde fidèlement le contenu fourni, complète seulement si nécessaire.",
      "",
      "=== CONTENU BRUT ===",
      raw.slice(0, 12000),
    ].join("\n");
  }

  async function callAI(userPrompt) {
    const token = (client && (await client.auth.getSession()).data.session) ? (await client.auth.getSession()).data.session.access_token : "";
    if (!token) throw new Error("Session expirée — recharge la page.");
    const res = await fetch(
      (window.SUPABASE_CONFIG.url.replace(/\/$/, "")) + "/functions/v1/ai-chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
          apikey: window.SUPABASE_CONFIG.anonKey || "",
        },
        body: JSON.stringify({
          messages: [
            { role: "system", content: "Tu es un assistant de création de contenu pédagogique. Tu réponds uniquement en JSON valide, sans texte autour." },
            { role: "user", content: userPrompt },
          ],
        }),
      }
    );
    if (!res.ok) throw new Error("IA indisponible (HTTP " + res.status + ")");
    const body = await res.json();
    if (!body || !body.reply) throw new Error("Réponse IA vide");
    return body.reply;
  }

  function parseJsonLoose(text) {
    let t = text.trim();
    t = t.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
    const start = t.indexOf("{");
    const end = t.lastIndexOf("}");
    if (start === -1 || end === -1) throw new Error("Pas de JSON trouvé dans la réponse de l'IA");
    return JSON.parse(t.slice(start, end + 1));
  }

  async function runImport() {
    const msg = document.getElementById("im-msg");
    const btn = document.getElementById("im-go");
    const raw = (document.getElementById("im-raw").value || "").trim();
    importRaw = raw;
    if (raw.length < 40) {
      msg.innerHTML = `<p class="adm-msg err">Colle d'abord du contenu (au moins quelques phrases).</p>`;
      return;
    }
    btn.disabled = true;
    msg.innerHTML = `<p class="adm-desc">⏳ L'IA structure ton contenu… (30-60 s, ne ferme pas la page)</p>`;
    try {
      const reply = await callAI(aiPrompt(raw, importLevel));
      const obj = parseJsonLoose(reply);
      const p = emptyPoint(importLevel, 1);
      if (obj.title) p.title = String(obj.title);
      if (obj.discovery && obj.discovery.text) p.discovery = { text: String(obj.discovery.text), prompt: String(obj.discovery.prompt || "Que remarques-tu ?") };
      if (Array.isArray(obj.tables) && obj.tables.length) {
        p.tables = obj.tables
          .filter((t) => t && Array.isArray(t.headers) && Array.isArray(t.rows))
          .map((t) => ({ headers: t.headers.map(String), rows: t.rows.map((r) => (Array.isArray(r) ? r.map(String) : [String(r)])) }));
      }
      if (obj.lesson && obj.lesson.intro) p.lesson = { intro: String(obj.lesson.intro), points: (obj.lesson.points || []).map(String) };
      if (Array.isArray(obj.exercises) && obj.exercises.length) {
        p.exercises = obj.exercises.map((e) => ({ question: String(e.question || ""), answer: String(e.answer || ""), hint: String(e.hint || "") }));
      }
      if (Array.isArray(obj.quiz) && obj.quiz.length) {
        p.quiz = obj.quiz.map((q) => ({ question: String(q.question || ""), options: (q.options || []).map(String), answer: String(q.answer || ""), hint: String(q.hint || "") }));
      }
      markDirty();
      msg.innerHTML = `<p class="adm-msg ok">✓ Contenu structuré ! Vérifie et corrige ci-dessous.</p>`;
      openPointEditor(p, true, null);
    } catch (e) {
      msg.innerHTML = `<p class="adm-msg err">Échec : ${esc(e.message)}. Vérifie ta connexion et réessaie ; si ça persiste, colle le texte dans l'éditeur manuellement.</p>`;
      btn.disabled = false;
    }
  }

  // ============ PUBLICATION ============

  function serializeContent() {
    return "window.CONTENT = " + JSON.stringify(CONTENT, null, 1) + ";\n";
  }

  function downloadContent() {
    const blob = new Blob([serializeContent()], { type: "text/javascript" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "content.js";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  async function ghRequest(path, opts) {
    const token = ghToken();
    if (!token) throw new Error("Aucun token GitHub enregistré (onglet ⚙️ Réglages).");
    const res = await fetch("https://api.github.com" + path, Object.assign({
      headers: {
        Authorization: "Bearer " + token,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
      },
    }, opts || {}));
    const body = await res.json().catch(() => null);
    if (!res.ok) {
      const m = body && body.message ? body.message : "HTTP " + res.status;
      throw new Error(m === "Bad credentials" ? "Token invalide ou expiré (onglet ⚙️ Réglages)." : m);
    }
    return body;
  }

  async function publish() {
    const msg = document.getElementById("adm-publish-msg");
    msg.innerHTML = `<p class="adm-desc">⏳ Publication vers GitHub…</p>`;
    try {
      const cur = await ghRequest("/repos/" + REPO + "/contents/" + CONTENT_PATH + "?ref=main");
      const content = btoa(unescape(encodeURIComponent(serializeContent())));
      const put = await ghRequest("/repos/" + REPO + "/contents/" + CONTENT_PATH, {
        method: "PUT",
        body: JSON.stringify({
          message: "Contenu : mise a jour depuis le dashboard admin",
          content: content,
          sha: cur.sha,
        }),
      });
      const commitUrl = put && put.commit && put.commit.html_url ? put.commit.html_url : "";
      msg.innerHTML = `<p class="adm-msg ok">✓ Publié ! Cloudflare met l'app à jour dans ~30 secondes. ${commitUrl ? `<a href="${esc(commitUrl)}" target="_blank">Voir le commit</a>` : ""}</p>`;
      dirty = false;
    } catch (e) {
      msg.innerHTML = `<p class="adm-msg err">Échec : ${esc(e.message)}</p>
        <p class="adm-desc">En attendant, utilise « 💾 Télécharger content.js » et glisse le fichier sur github.com (repo → js/data/content.js → crayon → remplacer le contenu → Commit).</p>`;
    }
  }

  // ============ RÉGLAGES ============

  function renderSettingsTab() {
    const saved = ghToken();
    root().innerHTML = `
      ${card("🔑 Token GitHub", `
        <input type="password" id="st-token" class="adm-input" placeholder="ghp_… ou github_pat_…" value="${esc(saved)}" autocomplete="off" />
        <div class="adm-actions">
          <button class="adm-btn" id="st-save">Enregistrer</button>
          <button class="adm-btn ghost" id="st-test">Tester</button>
        </div>
        <div id="st-msg"></div>
        <p class="adm-desc" style="margin-top:10px">Stocké uniquement dans ce navigateur, jamais dans le code.</p>
      `)}
      ${card("📘 Créer un token", `
        <p class="adm-desc" style="margin:4px 0">1. github.com → photo → <strong>Settings</strong></p>
        <p class="adm-desc" style="margin:4px 0">2. <strong>Developer settings</strong> → Fine-grained tokens</p>
        <p class="adm-desc" style="margin:4px 0">3. <strong>Generate new token</strong></p>
        <p class="adm-desc" style="margin:4px 0">4. Only select repositories : <strong>english-learning-app</strong></p>
        <p class="adm-desc" style="margin:4px 0">5. Permissions → Contents : <strong>Read and write</strong></p>
      `)}
      ${card("ℹ️ Comment ça marche", `
        <p class="adm-desc">Le dashboard modifie une copie du contenu ici, dans ton navigateur. « Publier » envoie le fichier <code>js/data/content.js</code> sur GitHub, ce qui déclenche le redéploiement Cloudflare automatique (~30 s). Tant que tu n'as pas publié, l'app en ligne ne change pas.</p>
      `)}
    `;
    document.getElementById("st-save").addEventListener("click", () => {
      try { localStorage.setItem(GH_TOKEN_KEY, document.getElementById("st-token").value.trim()); } catch (e) {}
      const m = document.getElementById("st-msg");
      m.innerHTML = `<p class="adm-msg ok">✓ Token enregistré dans ce navigateur.</p>`;
    });
    document.getElementById("st-test").addEventListener("click", async () => {
      try { localStorage.setItem(GH_TOKEN_KEY, document.getElementById("st-token").value.trim()); } catch (e) {}
      const m = document.getElementById("st-msg");
      m.innerHTML = `<p class="adm-desc">⏳ Test en cours…</p>`;
      try {
        const repo = await ghRequest("/repos/" + REPO);
        m.innerHTML = `<p class="adm-msg ok">✓ Connecté au repo ${esc(repo.full_name)} — publication prête.</p>`;
      } catch (e) {
        m.innerHTML = `<p class="adm-msg err">✗ ${esc(e.message)}</p>`;
      }
    });
  }

  // ============ COMPTES ============

  function blankState() {
    return {
      level: "A1", xp: 0, streak: 0, lastActiveDay: null,
      stats: { quiz: 0, flashcards: 0, grammar: 0, listening: 0, reading: 0, dictation: 0 },
      srs: {}, customWords: [], mistakes: [],
      profile: { avatar: "🙂", objective: "", dailyMinutes: 10, themes: [], onboarded: false, aiIntroSeen: false, themeMode: "" },
      progress: { lessons: {}, units: {}, exams: {} },
      dailyXp: { date: "", xp: 0 }, lastActivity: "", updatedAt: 0
    };
  }

  function progressSqlHint(err) {
    return `
      <p class="adm-msg err">Erreur : ${esc(err.message || err)}</p>
      <p class="adm-desc" style="margin-top:8px">Pour voir les comptes, exécute ce SQL dans Supabase → SQL Editor (il autorise ton compte admin à lire la table des élèves) :</p>
      <div class="adm-sql">drop policy if exists "admin_read_progress" on public.progress;
create policy "admin_read_progress" on public.progress
  for select using (auth.jwt() ->> 'email' = '${esc(ADMIN_SQL_EMAIL)}');
drop policy if exists "admin_write_progress" on public.progress;
create policy "admin_write_progress" on public.progress
  for update using (auth.jwt() ->> 'email' = '${esc(ADMIN_SQL_EMAIL)}')
  with check (auth.jwt() ->> 'email' = '${esc(ADMIN_SQL_EMAIL)}');</div>`;
  }

  function fmtDate(iso) {
    try { return new Date(iso).toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }); } catch (e) { return "?"; }
  }

  function bindResetButtons(scope) {
    scope.querySelectorAll("[data-reset]").forEach((b) => {
      b.addEventListener("click", async () => {
        const uid = b.dataset.reset;
        const name = b.dataset.name;
        if (!confirm("Réinitialiser toute la progression de « " + name + " » ?\n(XP, points, erreurs → 0. Le compte est conservé.)")) return;
        b.disabled = true;
        const { error } = await client
          .from("progress")
          .upsert({ user_id: uid, data: blankState(), updated_at: new Date().toISOString() });
        if (error) {
          const msg = error.message || "erreur inconnue";
          alert("Échec : " + msg + (/row-level security/i.test(msg) ? "\n\n💡 Il manque une règle d'accès admin dans Supabase : exécute le SQL « supabase-progress-admin.sql » complet dans le SQL Editor (il contient la règle d'insertion)." : ""));
          b.disabled = false;
        } else {
          renderAccountsTab();
        }
      });
    });
  }

  function exportAccountsCsv(users) {
    const head = ["Pseudo", "Email", "Niveau", "XP", "Streak (jours)", "Points validés", "Bilans réussis", "Bilans passés", "Réussite moyenne (%)", "Activités", "Erreurs récentes", "Mots de vocabulaire", "Vu le"];
    const lines = users.map((u) => {
      const exams = Object.values(u.examsMap || {});
      const pcts = exams.map((e) => Number(e && e.pct) || 0);
      const avg = pcts.length ? Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length) : "";
      const passed = pcts.filter((p) => p >= 80).length;
      return [u.pseudo || "", u.email || "", u.level, u.xp, u.streak, u.points, passed, pcts.length, avg, u.activities, u.mistakes.length, Object.keys(u.srs || {}).length, fmtDate(u.updated)]
        .map((v) => {
          const s = String(v);
          return /[";\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
        })
        .join(";");
    });
    const csv = "﻿" + head.join(";") + "\r\n" + lines.join("\r\n") + "\r\n";
    try {
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "eleves-" + new Date().toISOString().slice(0, 10) + ".csv";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 3000);
    } catch (e) {
      alert("Export impossible : " + (e.message || e));
    }
  }

  function lessonTitle(lvl, order) {
    try {
      const list = (window.CONTENT && window.CONTENT.grammar) || [];
      const g = list.find((p) => p.level === lvl && Number(p.order) === Number(order));
      return g && g.title ? g.title : "Point " + order;
    } catch (e) {
      return "Point " + order;
    }
  }

  function goalXpFor(minutes) {
    return { 5: 30, 10: 60, 20: 120, 30: 200 }[minutes] || 60;
  }

  function bindAccountTools(uid, name) {
    const rn = document.getElementById("adm-rename");
    if (rn) rn.addEventListener("click", async () => {
      const np = prompt("Nouveau pseudo pour « " + name + " » :", name);
      if (!np || np.trim() === "" || np.trim() === name) return;
      rn.disabled = true;
      const { data, error } = await client.from("progress").select("data").eq("user_id", uid).maybeSingle();
      if (error || !data) {
        alert("Lecture impossible : " + ((error && error.message) || "?"));
        rn.disabled = false;
        return;
      }
      const d = data.data || {};
      d.pseudo = np.trim();
      if (d.profile && typeof d.profile === "object") d.profile.pseudo = np.trim();
      const { error: err2 } = await client.from("progress").upsert({ user_id: uid, data: d, updated_at: new Date().toISOString() });
      if (err2) {
        alert("Échec : " + (err2.message || "?"));
        rn.disabled = false;
      } else {
        renderAccountsTab();
      }
    });
    const del = document.getElementById("adm-delete-account");
    if (del) del.addEventListener("click", async () => {
      if (!confirm("Supprimer DÉFINITIVEMENT le compte de « " + name + " » ?\n(Sa progression cloud sera effacée. Action irréversible.)")) return;
      del.disabled = true;
      const { error } = await client.from("progress").delete().eq("user_id", uid);
      if (error) {
        alert("Échec : " + (error.message || "?"));
        del.disabled = false;
      } else {
        renderAccountsTab();
      }
    });
  }

  function renderStudentDetail(uid) {
    const u = accountsRows.find((x) => x.uid === uid);
    if (!u) {
      renderAccountsTab();
      return;
    }
    const exams = Object.entries(u.examsMap || {}).sort((a, b) => ((a[1] && a[1].at) || "").localeCompare((b[1] && b[1].at) || ""));
    const lessonKeys = Object.keys(u.lessons || {}).sort();
    const boxCounts = {};
    Object.values(u.srs || {}).forEach((c) => {
      const b = (c && c.box) || 1;
      boxCounts[b] = (boxCounts[b] || 0) + 1;
    });
    const goal = goalXpFor(u.profile && u.profile.dailyMinutes);
    const todayIso = new Date().toISOString().slice(0, 10);
    const todayXp = u.dailyXp && u.dailyXp.date === todayIso ? u.dailyXp.xp : 0;
    const kpi = (icon, val, sub) => `<div class="adm-kpi"><p class="adm-desc" style="margin:0">${icon} ${val}<br /><span class="muted small">${sub}</span></p></div>`;

    root().innerHTML = `
      <p><button class="adm-btn ghost" id="adm-back-accounts">← Retour aux comptes</button></p>

      ${card("👤 " + esc(u.pseudo || "Élève"), `
        <p class="adm-desc">${u.email ? esc(u.email) : "email pas encore synchronisé"} · niveau ${esc(u.level)} · vu ${esc(fmtDate(u.updated))}</p>
        <div class="adm-kpis" style="margin-top:10px">
          ${kpi("⚡", u.xp, "XP")}
          ${kpi("🔥", u.streak + " j", "streak")}
          ${kpi("✅", u.points, "point(s) validé(s)")}
          ${kpi("🎯", todayXp + " / " + goal, "XP aujourd'hui (objectif)")}
          ${kpi("🎓", exams.length ? Math.round(exams.reduce((a, e) => a + (Number(e[1] && e[1].pct) || 0), 0) / exams.length) + "%" : "—", "réussite aux bilans")}
          ${kpi("📚", Object.keys(u.srs || {}).length, "mot(s) de vocabulaire")}
        </div>
      `)}

      ${card("🎓 Bilans", (exams.length
        ? exams.map(([lvl, e]) => `<p class="adm-desc" style="margin:4px 0">${esc(lvl)} : ${Number(e && e.pct) || 0}% <span class="adm-badge">${(Number(e && e.pct) || 0) >= 80 ? "✅ réussi" : "à revoir"}</span> <span class="muted small">${esc(fmtDay((e && e.at) || ""))}</span></p>`).join("")
        : '<p class="adm-desc">Aucun bilan passé.</p>'))}

      ${card("✅ Points validés", (lessonKeys.length
        ? lessonKeys.map((k) => {
            const parts = String(k).split(":");
            const lvl = parts[0] || "?";
            const order = parts[1] || "0";
            return `<p class="adm-desc" style="margin:4px 0">${esc(lvl)} · ${esc(lessonTitle(lvl, order))}</p>`;
          }).join("")
        : '<p class="adm-desc">Aucun point validé pour le moment.</p>'))}

      ${card("📚 Vocabulaire", (() => {
        const n = Object.keys(u.srs || {}).length;
        const boxes = Object.keys(boxCounts).sort().map((b) => `boîte ${b} : ${boxCounts[b]}`).join(" · ");
        const custom = (u.customWords || []).length;
        return `<p class="adm-desc" style="margin:4px 0">${n} mot(s) en révision${boxes ? " (" + esc(boxes) + ")" : ""}</p>
          <p class="adm-desc" style="margin:4px 0">${custom} mot(s) dans ses listes personnalisées</p>`;
      })())}

      ${card("📊 Activités par module", (() => {
        const entries = Object.entries(u.stats || {}).filter((e) => e[1]);
        return entries.length
          ? entries.map(([m, n]) => `<p class="adm-desc" style="margin:4px 0">${esc(moduleLabel(m))} : ${n}</p>`).join("")
          : '<p class="adm-desc">Aucune activité enregistrée.</p>';
      })())}

      ${card("📉 Erreurs (20 dernières)", (u.mistakes.length
        ? u.mistakes.map((m) => `<p class="adm-desc" style="margin:4px 0"><span class="adm-badge">${esc((m && m.t) || "?")}</span> ${esc((m && m.d) || "?")} <span class="muted small">${esc(fmtDay((m && m.at) || ""))}</span></p>`).join("")
        : '<p class="adm-desc">Aucune erreur enregistrée. 🎉</p>'))}

      <p style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="adm-mini" id="adm-rename">✏️ Renommer le pseudo</button>
        <button class="adm-mini danger" id="adm-delete-account">🗑️ Supprimer le compte</button>
      </p>
      <p><button class="adm-mini danger" data-reset="${esc(u.uid)}" data-name="${esc(u.pseudo || "Élève")}">♻️ Réinitialiser la progression de cet élève</button></p>
    `;

    const backBtn = document.getElementById("adm-back-accounts");
    if (backBtn) backBtn.addEventListener("click", () => renderAccountsTab());
    bindAccountTools(u.uid, u.pseudo || "Élève");
    bindResetButtons(root());
  }

  async function renderAccountsTab() {
    root().innerHTML = `<p class="adm-desc">⏳ Chargement des comptes…</p>`;
    let rows = null;
    let err = null;
    try {
      const res = await client.from("progress").select("user_id, data, updated_at");
      if (res.error) throw res.error;
      rows = res.data || [];
    } catch (e) {
      err = e;
    }

    if (err) {
      root().innerHTML = card("👥 Comptes", progressSqlHint(err));
      return;
    }

    const users = rows
      .map((r) => {
        const d = r.data || {};
        return {
          uid: r.user_id,
          pseudo: d.pseudo || (d.profile && d.profile.pseudo) || (d.email ? d.email.split("@")[0] : ""),
          email: d.email || "",
          level: d.level || "?",
          xp: d.xp || 0,
          streak: d.streak || 0,
          points: d.progress && d.progress.lessons ? Object.keys(d.progress.lessons).length : 0,
          lessons: (d.progress && d.progress.lessons) || {},
          examsMap: (d.progress && d.progress.exams) || {},
          exams: d.progress && d.progress.exams ? Object.keys(d.progress.exams).length : 0,
          mistakes: Array.isArray(d.mistakes) ? d.mistakes : [],
          activities: d.stats ? Object.values(d.stats).reduce((a, b) => a + (b || 0), 0) : 0,
          stats: d.stats || {},
          srs: d.srs || {},
          customWords: Array.isArray(d.customWords) ? d.customWords : [],
          profile: d.profile || {},
          dailyXp: d.dailyXp || { date: "", xp: 0 },
          lastActivity: d.lastActivity || "",
          updated: r.updated_at,
        };
      })
      .sort((a, b) => (b.updated || "").localeCompare(a.updated || ""));
    accountsRows = users;

    const totalActs = users.reduce((a, u) => a + u.activities, 0);

    const rowsHtml = users.map((u) => {
      const hasIdentity = !!(u.pseudo || u.email);
      const searchKey = ((u.pseudo || "") + " " + (u.email || "")).toLowerCase();
      const identity = u.pseudo
        ? `<strong>${esc(u.pseudo)}</strong>`
        : `<strong>Élève ${esc(u.uid.slice(0, 8))}</strong>`;
      return `
      <div class="adm-row" style="flex-wrap:wrap" data-search="${esc(searchKey)}">
        <span class="adm-row-title">
          ${identity} <span class="adm-badge">${esc(u.level)}</span>${hasIdentity ? "" : ` <span class="muted small">(pseudo et email apparaîtront dès que l'élève rouvrira l'app)</span>`}<br />
          <span class="muted small">${u.xp} XP · streak ${u.streak} j · ${u.activities} activités · ${u.mistakes.length} erreurs</span><br />
          <span class="muted small">Vu le ${esc(fmtDate(u.updated))}</span>
        </span>
        <span class="adm-row-actions">
          <button class="adm-mini" data-detail="${esc(u.uid)}">Voir</button>
          <button class="adm-mini danger" data-reset="${esc(u.uid)}" data-name="${esc(u.pseudo || "Élève " + u.uid.slice(0, 8))}">Réinitialiser</button>
        </span>
      </div>`;
    }).join("");

    root().innerHTML = `
      ${card("👥 Comptes", `
        <div class="adm-kpis">
          <div class="adm-kpi"><p class="adm-desc" style="margin:0"><strong style="font-size:1.35rem">${users.length}</strong><br /><span class="muted small">inscrits</span></p></div>
          <div class="adm-kpi"><p class="adm-desc" style="margin:0"><strong style="font-size:1.35rem">${totalActs}</strong><br /><span class="muted small">activités</span></p></div>
        </div>
        <button class="adm-btn ghost" data-export="1" style="margin-top:12px">Export en CSV</button>
      `)}

      ${card("🔎 Rechercher un élève", `
        <input type="search" id="adm-search" class="adm-input" placeholder="Pseudo ou email" autocomplete="off" />
      `)}

      ${card("Détail par élève", rowsHtml || '<p class="adm-desc">Aucun compte inscrit pour le moment (ou aucune sauvegarde cloud encore synchronisée).</p>')}

      <p class="adm-desc">💡 Réinitialiser remet la progression à zéro à la prochaine ouverture ; le compte est conservé.</p>
    `;

    const searchInput = document.getElementById("adm-search");
    if (searchInput) searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      root().querySelectorAll("[data-search]").forEach((r) => {
        r.style.display = !q || r.dataset.search.indexOf(q) !== -1 ? "" : "none";
      });
    });

    bindResetButtons(root());
    root().querySelectorAll("[data-detail]").forEach((b) => {
      b.addEventListener("click", () => renderStudentDetail(b.dataset.detail));
    });
    root().querySelectorAll("[data-export]").forEach((b) => {
      b.addEventListener("click", () => exportAccountsCsv(accountsRows));
    });
  }

  // ============ STATISTIQUES ============

  const CHART_COLORS = ["#2438B8", "#C4324B", "#E8A13D", "#3E8E5A", "#8A5BB8", "#6b6455", "#2FA3B8", "#D96AA7"];
  let statCharts = [];

  function loadChartJs() {
    return new Promise((res, rej) => {
      if (window.Chart) return res();
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js";
      s.onload = () => res();
      s.onerror = () => rej(new Error("Impossible de charger les graphiques"));
      document.head.appendChild(s);
    });
  }

  function destroyStatCharts() {
    statCharts.forEach((c) => { try { c.destroy(); } catch (e) {} });
    statCharts = [];
  }

  function pctOf(part, total) { return total > 0 ? Math.round((part / total) * 100) : 0; }

  function moduleLabel(m) {
    return { quiz: "Quiz", flashcards: "Cartes", grammar: "Grammaire", listening: "Écoute", reading: "Lecture", dictation: "Dictée" }[m] || m;
  }

  function fmtDay(iso) {
    try { return new Date(iso).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" }); } catch (e) { return "?"; }
  }

  function pctTooltip(ctx) {
    const data = (ctx.dataset && ctx.dataset.data) || [];
    const tot = data.reduce((a, b) => a + (Number(b) || 0), 0);
    const v = Number(ctx.raw) || 0;
    return " " + ctx.label + " : " + v + " (" + pctOf(v, tot) + "%)";
  }

  function chartCard(title, canvasId, fallbackHtml, wide) {
    return card(title, `
      <div class="adm-chart-box"><canvas data-chart-canvas id="${canvasId}"></canvas></div>
      <div data-chart-fallback style="display:none">${fallbackHtml}</div>`,
      wide ? "adm-wide" : "");
  }

  function fallbackList(entries, labelFn) {
    const tot = entries.reduce((a, e) => a + e[1], 0);
    if (!entries.length) return '<p class="adm-desc" style="margin:3px 0">Aucune donnée pour le moment.</p>';
    return entries.map((e) => `<p class="adm-desc" style="margin:3px 0">${esc(labelFn(e[0]))} : ${e[1]} (${pctOf(e[1], tot)}%)</p>`).join("");
  }

  async function renderStatsTab() {
    root().innerHTML = `<p class="adm-desc">⏳ Calcul des statistiques…</p>`;
    let rows = null;
    let err = null;
    try {
      const res = await client.from("progress").select("user_id, data, updated_at");
      if (res.error) throw res.error;
      rows = res.data || [];
    } catch (e) {
      err = e;
    }
    if (err) {
      root().innerHTML = card("📊 Statistiques", progressSqlHint(err));
      return;
    }

    const users = rows.map((r) => {
      const d = r.data || {};
      return {
        uid: r.user_id,
        pseudo: d.pseudo || (d.profile && d.profile.pseudo) || (d.email ? d.email.split("@")[0] : ""),
        level: d.level || "?",
        xp: d.xp || 0,
        streak: d.streak || 0,
        stats: d.stats || {},
        lessons: (d.progress && d.progress.lessons) || {},
        exams: (d.progress && d.progress.exams) || {},
        mistakes: Array.isArray(d.mistakes) ? d.mistakes : [],
        lastActiveDay: d.lastActiveDay || "",
        updated: r.updated_at,
      };
    });

    const WEEK = 7 * 86400000;
    const nowMs = Date.now();
    const isActive = (u) => {
      const t1 = u.updated ? Date.parse(u.updated) : 0;
      const t2 = u.lastActiveDay ? Date.parse(u.lastActiveDay + "T12:00:00Z") : 0;
      return Math.max(t1, t2) >= nowMs - WEEK;
    };

    const totalXp = users.reduce((a, u) => a + u.xp, 0);
    const totalPoints = users.reduce((a, u) => a + Object.keys(u.lessons).length, 0);
    const activeCount = users.filter(isActive).length;
    const streakAvg = users.length ? Math.round(users.reduce((a, u) => a + (u.streak || 0), 0) / users.length) : 0;

    const examsList = [];
    users.forEach((u) => Object.entries(u.exams).forEach(([lvl, e]) => {
      examsList.push({ level: lvl, pct: Number(e && e.pct) || 0, at: (e && e.at) || "", pseudo: u.pseudo });
    }));
    examsList.sort((a, b) => (a.at || "").localeCompare(b.at || ""));
    const examsPassed = examsList.filter((e) => e.pct >= 80).length;
    const examAvgPct = examsList.length ? Math.round(examsList.reduce((a, e) => a + e.pct, 0) / examsList.length) : null;

    const pointsByLevel = {};
    users.forEach((u) => Object.keys(u.lessons).forEach((k) => {
      const lvl = String(k).split(":")[0] || "?";
      pointsByLevel[lvl] = (pointsByLevel[lvl] || 0) + 1;
    }));
    const levelOrder = LEVELS.filter((l) => pointsByLevel[l]).concat(Object.keys(pointsByLevel).filter((l) => LEVELS.indexOf(l) === -1));

    const actAgg = {};
    users.forEach((u) => Object.entries(u.stats).forEach(([m, n]) => { if (n) actAgg[m] = (actAgg[m] || 0) + n; }));
    const actEntries = Object.entries(actAgg).sort((a, b) => b[1] - a[1]);

    const mistTypeAgg = {};
    const mistDetailAgg = {};
    users.forEach((u) => u.mistakes.forEach((m) => {
      if (!m) return;
      const t = m.t || "?";
      mistTypeAgg[t] = (mistTypeAgg[t] || 0) + 1;
      const d = m.d ? String(m.d) : "?";
      mistDetailAgg[d] = (mistDetailAgg[d] || 0) + 1;
    }));
    const mistTypeEntries = Object.entries(mistTypeAgg).sort((a, b) => b[1] - a[1]);
    const topDetails = Object.entries(mistDetailAgg).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const totalMistakes = mistTypeEntries.reduce((a, e) => a + e[1], 0);

    const kpi = (icon, val, sub) => `<div class="adm-kpi"><p class="adm-desc" style="margin:0">${icon} ${val}<br /><span class="muted small">${sub}</span></p></div>`;

    root().innerHTML = `
      ${card("📊 Vue d'ensemble", `<div class="adm-kpis">
        ${kpi("👥", users.length, "élève(s) inscrit(s)")}
        ${kpi("🟢", activeCount + " (" + pctOf(activeCount, users.length) + "%)", "actif(s) sur 7 jours")}
        ${kpi("⚡", totalXp, "XP cumulés")}
        ${kpi("✅", totalPoints, "point(s) validé(s)")}
        ${kpi("🎓", examAvgPct === null ? "—" : examAvgPct + "%", "réussite moyenne aux bilans")}
        ${kpi("🔥", streakAvg + " j", "streak moyen")}
      </div>`)}

      <div class="adm-charts">
        ${chartCard("📚 Activités par module", "st-ch-acts", fallbackList(actEntries, moduleLabel))}
        ${chartCard("📉 Erreurs par type", "st-ch-mist", fallbackList(mistTypeEntries, (t) => t))}
        ${chartCard("📈 Taux de réussite aux bilans (%)", "st-ch-exams", examsList.length
          ? examsList.map((e) => `<p class="adm-desc" style="margin:3px 0">${esc(e.level)} · ${esc(fmtDay(e.at))} : ${e.pct}%${e.pseudo ? " — " + esc(e.pseudo) : ""}</p>`).join("")
          : '<p class="adm-desc" style="margin:3px 0">Aucun bilan passé pour le moment.</p>', true)}
        ${chartCard("⚡ XP par élève", "st-ch-xp", fallbackList(users.slice().sort((a, b) => b.xp - a.xp).slice(0, 10).map((u) => [u.pseudo || "Élève", u.xp]), (x) => x))}
      </div>

      ${card("✅ Points validés par niveau", (levelOrder.length
        ? levelOrder.map((l) => `<p class="adm-desc" style="margin:4px 0">${esc(l)} : ${pointsByLevel[l]} point(s) <span class="adm-badge">${pctOf(pointsByLevel[l], totalPoints)}%</span></p>`).join("")
        : '<p class="adm-desc">Aucun point validé pour le moment.</p>'))}

      ${card("📉 Top erreurs (détail)", (topDetails.length
        ? topDetails.map(([d, n], i) => `<p class="adm-desc" style="margin:4px 0">${i + 1}. ${esc(d)} <span class="adm-badge">${n}x · ${pctOf(n, totalMistakes)}%</span></p>`).join("")
        : '<p class="adm-desc">Aucune erreur enregistrée. 🎉</p>'))}
    `;

    await drawStatCharts({ actEntries, mistTypeEntries, examsList, users });
  }

  async function drawStatCharts(A) {
    let chartOk = false;
    try {
      await loadChartJs();
      chartOk = !!window.Chart;
    } catch (e) {
      chartOk = false;
    }
    if (!chartOk) {
      root().querySelectorAll("[data-chart-canvas]").forEach((el) => { el.style.display = "none"; });
      root().querySelectorAll("[data-chart-fallback]").forEach((el) => { el.style.display = "block"; });
      return;
    }
    destroyStatCharts();
    const mk = (id, cfg) => {
      const el = document.getElementById(id);
      if (el) statCharts.push(new window.Chart(el.getContext("2d"), cfg));
    };
    const baseOpts = { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "right" }, tooltip: { callbacks: { label: pctTooltip } } } };

    if (A.actEntries.length) {
      mk("st-ch-acts", {
        type: "doughnut",
        data: { labels: A.actEntries.map((e) => moduleLabel(e[0])), datasets: [{ data: A.actEntries.map((e) => e[1]), backgroundColor: CHART_COLORS }] },
        options: baseOpts,
      });
    }

    if (A.mistTypeEntries.length) {
      mk("st-ch-mist", {
        type: "doughnut",
        data: { labels: A.mistTypeEntries.map((e) => e[0]), datasets: [{ data: A.mistTypeEntries.map((e) => e[1]), backgroundColor: CHART_COLORS }] },
        options: baseOpts,
      });
    }

    if (A.examsList.length) {
      mk("st-ch-exams", {
        type: "line",
        data: {
          labels: A.examsList.map((e) => e.level + " · " + fmtDay(e.at)),
          datasets: [{
            label: "Réussite (%)",
            data: A.examsList.map((e) => e.pct),
            borderColor: "#2438B8",
            backgroundColor: "rgba(36, 56, 184, 0.12)",
            fill: true,
            tension: 0.3,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: { y: { min: 0, max: 100, ticks: { callback: (v) => v + "%" } } },
          plugins: { legend: { display: false } },
        },
      });
    }

    const topXp = A.users.slice().sort((a, b) => b.xp - a.xp).slice(0, 10).filter((u) => u.xp > 0);
    if (topXp.length) {
      mk("st-ch-xp", {
        type: "bar",
        data: {
          labels: topXp.map((u) => u.pseudo || "Élève"),
          datasets: [{ label: "XP", data: topXp.map((u) => u.xp), backgroundColor: "#2438B8", borderRadius: 6 }],
        },
        options: { responsive: true, maintainAspectRatio: false, indexAxis: "y", plugins: { legend: { display: false } } },
      });
    }
  }

  // ============ ANNONCES PUSH ============

  function bytesToB64url(bytes) {
    let s = "";
    for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  async function getVapidPublic() {
    try {
      const { data, error } = await client.from("app_settings").select("value").eq("key", "vapid_public").maybeSingle();
      if (error) return null;
      const v = data && data.value;
      return typeof v === "string" && v.length > 10 ? v : null;
    } catch (e) {
      return null;
    }
  }

  async function saveVapidPublic(pub) {
    const { error } = await client.from("app_settings").upsert({ key: "vapid_public", value: pub });
    if (error) throw new Error(error.message || "enregistrement impossible");
  }

  async function generateVapidKeys() {
    const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
    const rawPub = new Uint8Array(await crypto.subtle.exportKey("raw", kp.publicKey));
    const jwk = await crypto.subtle.exportKey("jwk", kp.privateKey);
    return { pub: bytesToB64url(rawPub), priv: jwk.d };
  }

  async function sendPushNotification(title, body, userId) {
    const { data } = await client.auth.getSession();
    const token = data && data.session && data.session.access_token;
    if (!token) throw new Error("Non connecté.");
    const res = await fetch(window.SUPABASE_CONFIG.url.replace(/\/$/, "") + "/functions/v1/send-push", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
      body: JSON.stringify({ title, body, user_id: userId || null }),
    });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(j.error || "HTTP " + res.status);
    return j;
  }

  async function fetchRules() {
    try {
      const { data, error } = await client.from("notification_rules").select("*").order("send_time");
      return error ? [] : data || [];
    } catch (e) {
      return [];
    }
  }

  async function renderPushTab() {
    root().innerHTML = `<p class="adm-desc">⏳ Chargement…</p>`;
    const vapid = await getVapidPublic();
    if (!vapid) {
      root().innerHTML = card("🔔 Annonces", `
        <p class="adm-desc">Les notifications push ne sont pas encore configurées. Les 3 étapes :</p>
        <p class="adm-desc" style="margin:6px 0">1️⃣ Génère les clés ci-dessous (la clé privée ne s'affiche qu'UNE fois)<br />
        2️⃣ Colle la clé privée dans Supabase → Edge Functions → secrets de « send-push » → nom : <strong>VAPID_PRIVATE_KEY</strong><br />
        3️⃣ Déploie la fonction « send-push » (code fourni dans le fichier supabase/functions/send-push/index.ts)</p>
        <button class="adm-btn" id="adm-vapid-gen">🔑 Générer les clés VAPID</button>
        <div id="adm-vapid-out"></div>`);
      const gen = document.getElementById("adm-vapid-gen");
      if (gen) gen.addEventListener("click", async () => {
        gen.disabled = true;
        gen.textContent = "Génération…";
        try {
          const keys = await generateVapidKeys();
          await saveVapidPublic(keys.pub);
          const out = document.getElementById("adm-vapid-out");
          if (out) out.innerHTML = `
            <p class="adm-desc" style="margin-top:10px">✓ Clé publique enregistrée dans l'app. Les élèves peuvent maintenant s'abonner.</p>
            <p class="adm-desc" style="margin-top:8px">🔑 Clé PRIVÉE à coller dans les secrets de la fonction « send-push » (nom : VAPID_PRIVATE_KEY). Note-la aussi en lieu sûr, elle ne se réaffichera pas :</p>
            <div class="adm-sql">${esc(keys.priv)}</div>`;
          gen.remove();
        } catch (e) {
          alert("Génération impossible : " + (e.message || e));
          gen.disabled = false;
          gen.textContent = "🔑 Générer les clés VAPID";
        }
      });
      return;
    }

    let usersList = [];
    let subsCount = 0;
    try {
      const { data, error } = await client.from("progress").select("user_id, data");
      if (!error && data) {
        usersList = data
          .map((r) => {
            const d = r.data || {};
            return { uid: r.user_id, name: d.pseudo || (d.profile && d.profile.pseudo) || (d.email ? d.email.split("@")[0] : "") || "Élève " + String(r.user_id).slice(0, 6) };
          })
          .sort((a, b) => a.name.localeCompare(b.name));
      }
    } catch (e) {}
    try {
      const { data, error } = await client.from("push_subscriptions").select("user_id");
      if (!error && data) subsCount = data.length;
    } catch (e) {}

    const rules = await fetchRules();

    root().innerHTML = `
      ${card("🔔 Annonces push", `
        <p class="adm-desc">📱 Appareils abonnés : <strong>${subsCount}</strong></p>
        <label class="adm-field"><span>Destinataire</span>
          <select id="push-target" class="adm-input">
            <option value="all">📢 Tous les élèves</option>
            ${usersList.map((u) => `<option value="${esc(u.uid)}">${esc(u.name)}</option>`).join("")}
          </select>
        </label>
        <label class="adm-field"><span>Titre (optionnel)</span>
          <input id="push-title" class="adm-input" placeholder="Learn English 🇬🇧" maxlength="80" />
        </label>
        <label class="adm-field"><span>Message (240 caractères max)</span>
          <textarea id="push-body" class="adm-input" rows="3" maxlength="240" placeholder="Nouveau chapitre disponible : le passé composé ! 💪"></textarea>
        </label>
        <p class="adm-desc" id="push-result" style="min-height:1.2em"></p>
        <button class="adm-btn" id="push-send">🚀 Envoyer l'annonce</button>
      `)}

      ${card("⏰ Notifications régulières", `
        <p class="adm-desc">Envois automatiques chaque jour, personnalisés pour chaque élève (les variables {pseudo}, {xp}, {streak}, {level} sont remplacées par SES valeurs).</p>
        <button class="adm-btn ghost" id="rule-new" style="margin-bottom:8px">➕ Nouvelle notification quotidienne</button>
        <div id="rule-form-zone"></div>
        ${rules.length ? rules.map(ruleRow).join("") : '<p class="adm-desc">Aucune notification régulière pour le moment.</p>'}
      `)}
      <p class="adm-desc">💡 Sur iPhone, seuls les élèves qui ont installé l'app sur leur écran d'accueil ET accepté les notifications les reçoivent.</p>
    `;

    const newBtn = document.getElementById("rule-new");
    if (newBtn) newBtn.addEventListener("click", () => {
      const zone = document.getElementById("rule-form-zone");
      if (zone) {
        zone.innerHTML = ruleFormHtml(null);
        bindRuleForm(null, rules);
        zone.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
    bindRuleButtons(rules);

    const sendBtn = document.getElementById("push-send");
    if (sendBtn) sendBtn.addEventListener("click", async () => {
      const title = document.getElementById("push-title").value.trim() || "Learn English 🇬🇧";
      const body = document.getElementById("push-body").value.trim();
      const msg = document.getElementById("push-result");
      if (!body) {
        msg.textContent = "Écris d'abord le message.";
        return;
      }
      const target = document.getElementById("push-target").value;
      sendBtn.disabled = true;
      sendBtn.textContent = "Envoi…";
      try {
        const res = await sendPushNotification(title, body, target === "all" ? null : target);
        msg.textContent = "✓ Envoyé à " + res.sent + " appareil(s)" + (res.failed ? " (" + res.failed + " échec(s))" : "") + (res.message ? " — " + res.message : "");
      } catch (e) {
        msg.textContent = "Échec : " + (e.message || e);
      }
      sendBtn.disabled = false;
      sendBtn.textContent = "🚀 Envoyer l'annonce";
    });
  }

  function ruleTargetLabel(rule) {
    if (rule.target === "inactive") return "élèves inactifs depuis " + (rule.min_days || 3) + " jour(s)";
    if (rule.target === "active") return "élèves actifs (24 dernières heures)";
    if (rule.target === "streak") return "élèves avec streak ≥ " + (rule.min_streak || 1);
    if (rule.target === "level") return "élèves de niveau " + (rule.level || "A1");
    return "tous les élèves";
  }

  function ruleRow(r) {
    const body = String(r.body || "");
    return `<div class="adm-row" style="flex-wrap:wrap">
      <span class="adm-row-title"><strong>${esc(r.name || "Sans nom")}</strong> <span class="adm-badge">⏰ ${esc(r.send_time || "?")}</span>${r.enabled ? "" : ' <span class="adm-badge">en pause</span>'}<br />
        <span class="muted small">${esc(ruleTargetLabel(r))} — « ${esc(body.slice(0, 60))}${body.length > 60 ? "…" : ""} »</span>
      </span>
      <span class="adm-row-actions">
        <button class="adm-mini" data-rule-toggle="${esc(r.id)}">${r.enabled ? "⏸️ Mettre en pause" : "▶️ Réactiver"}</button>
        <button class="adm-mini" data-rule-edit="${esc(r.id)}">✏️</button>
        <button class="adm-mini" data-rule-test="${esc(r.id)}">▶️ Tester</button>
        <button class="adm-mini danger" data-rule-del="${esc(r.id)}" data-name="${esc(r.name || "")}">🗑️</button>
      </span>
    </div>`;
  }

  function ruleFormHtml(r) {
    const v = r || { target: "all", send_time: "08:30", min_days: 3, min_streak: 3, level: "A1" };
    const opt = (val, label) => `<option value="${val}" ${v.target === val ? "selected" : ""}>${label}</option>`;
    return `
      <label class="adm-field"><span>Nom (pour toi)</span><input id="rule-name" class="adm-input" value="${esc(v.name || "")}" placeholder="Rappel du matin" maxlength="60" /></label>
      <label class="adm-field"><span>Heure d'envoi (heure de Paris, arrondie au quart d'heure)</span><input id="rule-time" class="adm-input" type="time" value="${esc(v.send_time || "08:30")}" /></label>
      <label class="adm-field"><span>Destinataires</span>
        <select id="rule-target" class="adm-input">
          ${opt("all", "📢 Tous les élèves")}
          ${opt("inactive", "😴 Élèves inactifs (à relancer)")}
          ${opt("active", "🔥 Élèves actifs (24 h)")}
          ${opt("streak", "⚡ Élèves avec un bon streak")}
          ${opt("level", "🎓 Élèves d'un niveau précis")}
        </select>
      </label>
      <label class="adm-field" id="rule-min-days-zone" ${v.target === "inactive" ? "" : "hidden"}><span>Inactifs depuis au moins (jours)</span><input id="rule-min-days" class="adm-input" type="number" min="1" max="60" value="${Number(v.min_days) || 3}" /></label>
      <label class="adm-field" id="rule-min-streak-zone" ${v.target === "streak" ? "" : "hidden"}><span>Streak minimum</span><input id="rule-min-streak" class="adm-input" type="number" min="1" max="365" value="${Number(v.min_streak) || 3}" /></label>
      <label class="adm-field" id="rule-level-zone" ${v.target === "level" ? "" : "hidden"}><span>Niveau</span>
        <select id="rule-level" class="adm-input">${LEVELS.map((l) => `<option ${l === (v.level || "A1") ? "selected" : ""}>${l}</option>`).join("")}</select>
      </label>
      <label class="adm-field"><span>Titre (optionnel — variables : {pseudo} {xp} {streak} {level})</span><input id="rule-title" class="adm-input" value="${esc(v.title || "Learn English 🇬🇧")}" maxlength="80" /></label>
      <label class="adm-field"><span>Message (variables : {pseudo} {xp} {streak} {level})</span><textarea id="rule-body" class="adm-input" rows="3" maxlength="240" placeholder="Salut {pseudo} ! ${esc("${streak}")} jour(s) d'affilée, ${esc("{xp}")} XP — continue comme ça ! 💪">${esc(v.body || "")}</textarea></label>
      <p class="adm-desc" id="rule-msg" style="min-height:1.2em"></p>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="adm-btn" id="rule-save">💾 Enregistrer</button>
        <button class="adm-btn ghost" id="rule-cancel">Annuler</button>
      </div>`;
  }

  function bindRuleForm(existing, rules) {
    const zone = document.getElementById("rule-form-zone");
    if (!zone) return;
    const targetSel = zone.querySelector("#rule-target");
    targetSel.addEventListener("change", () => {
      const t = targetSel.value;
      const show = (id, on) => { const elz = zone.querySelector(id); if (elz) elz.hidden = !on; };
      show("#rule-min-days-zone", t === "inactive");
      show("#rule-min-streak-zone", t === "streak");
      show("#rule-level-zone", t === "level");
    });
    zone.querySelector("#rule-cancel").addEventListener("click", () => { zone.innerHTML = ""; });
    zone.querySelector("#rule-save").addEventListener("click", async () => {
      const msg = zone.querySelector("#rule-msg");
      const name = zone.querySelector("#rule-name").value.trim() || "Notification";
      const sendTime = zone.querySelector("#rule-time").value || "08:30";
      const target = targetSel.value;
      const payload = {
        id: existing ? existing.id : undefined,
        name,
        send_time: sendTime.slice(0, 5),
        target,
        min_days: target === "inactive" ? Number(zone.querySelector("#rule-min-days").value) || 3 : null,
        min_streak: target === "streak" ? Number(zone.querySelector("#rule-min-streak").value) || 3 : null,
        level: target === "level" ? zone.querySelector("#rule-level").value : null,
        title: zone.querySelector("#rule-title").value.trim() || "Learn English 🇬🇧",
        body: zone.querySelector("#rule-body").value.trim(),
        enabled: existing ? existing.enabled : true,
      };
      if (!payload.body) {
        msg.textContent = "Écris d'abord le message.";
        return;
      }
      const btn = zone.querySelector("#rule-save");
      btn.disabled = true;
      btn.textContent = "Enregistrement…";
      const { error } = await client.from("notification_rules").upsert(payload);
      if (error) {
        msg.textContent = "Échec : " + (error.message || "?");
        btn.disabled = false;
        btn.textContent = "💾 Enregistrer";
      } else {
        renderPushTab();
      }
    });
  }

  function bindRuleButtons(rules) {
    root().querySelectorAll("[data-rule-edit]").forEach((b) => {
      b.addEventListener("click", () => {
        const rule = rules.find((r) => r.id === b.dataset.ruleEdit);
        if (!rule) return;
        const zone = document.getElementById("rule-form-zone");
        if (zone) zone.innerHTML = ruleFormHtml(rule);
        bindRuleForm(rule, rules);
        zone.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    root().querySelectorAll("[data-rule-toggle]").forEach((b) => {
      b.addEventListener("click", async () => {
        const rule = rules.find((r) => r.id === b.dataset.ruleToggle);
        if (!rule) return;
        b.disabled = true;
        const { error } = await client.from("notification_rules").upsert({ id: rule.id, enabled: !rule.enabled });
        if (error) {
          alert("Échec : " + (error.message || "?"));
          b.disabled = false;
        } else {
          renderPushTab();
        }
      });
    });
    root().querySelectorAll("[data-rule-del]").forEach((b) => {
      b.addEventListener("click", async () => {
        if (!confirm("Supprimer la notification « " + (b.dataset.name || "") + " » ?")) return;
        b.disabled = true;
        const { error } = await client.from("notification_rules").delete().eq("id", b.dataset.ruleDel);
        if (error) {
          alert("Échec : " + (error.message || "?"));
          b.disabled = false;
        } else {
          renderPushTab();
        }
      });
    });
    root().querySelectorAll("[data-rule-test]").forEach((b) => {
      b.addEventListener("click", async () => {
        b.disabled = true;
        b.textContent = "⏳";
        try {
          const res = await callDailyPush({ rule_id: b.dataset.ruleTest });
          b.textContent = "▶️";
          b.disabled = false;
          alert("Test envoyé : " + res.totalSent + " notification(s). " + (res.results && res.results[0] ? "Règle : " + res.results[0].rule : ""));
        } catch (e) {
          b.textContent = "▶️";
          b.disabled = false;
          alert("Échec du test : " + (e.message || e));
        }
      });
    });
  }

  async function callDailyPush(payload) {
    const { data } = await client.auth.getSession();
    const token = data && data.session && data.session.access_token;
    if (!token) throw new Error("Non connecté.");
    const res = await fetch(window.SUPABASE_CONFIG.url.replace(/\/$/, "") + "/functions/v1/daily-push", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
      body: JSON.stringify(payload || {}),
    });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(j.error || "HTTP " + res.status);
    return j;
  }

  // ============ SQUELETTE + ROUTAGE ============

  function tabBar() {
    const tabs = [
      ["maintenance", "🛠️ Maintenance"],
      ["content", "📚 Contenu"],
      ["stats", "📊 Statistiques"],
      ["accounts", "👥 Comptes"],
      ["push", "🔔 Annonces"],
      ["settings", "⚙️ Réglages"],
    ];
    return `<div class="adm-tabs">${tabs.map(([id, label]) => `<button class="adm-tab ${tab === id ? "on" : ""}" data-tab="${id}">${label}</button>`).join("")}</div>`;
  }

  function renderSoon() {
    const map = {
      accounts: ["👥 Comptes", "Liste des inscrits, progression, réinitialisation. Arrive en phase 3."],
    };
    const [t, d] = map[tab] || ["", ""];
    root().innerHTML = card(t + ' <span class="adm-badge">Phase 3</span>', `<p class="adm-desc">${esc(d)}</p><button class="adm-btn ghost" disabled>En construction</button>`, "adm-soon");
  }

  async function render() {
    if (tab === "maintenance") await renderMaintenanceTab();
    else if (tab === "content") renderContentTab();
    else if (tab === "settings") renderSettingsTab();
    else if (tab === "accounts") renderAccountsTab();
    else if (tab === "stats") renderStatsTab();
    else if (tab === "push") renderPushTab();
    else renderSoon();
  }

  function renderDashboard() {
    who("Connecté en tant qu'admin" + (dirty ? " · ⚠️ modifications non publiées" : ""));
    const r = root();
    r.innerHTML = `<div id="adm-tabs-holder">${tabBar()}</div><div id="adm-tab-body"></div>`;
    r.querySelectorAll("[data-tab]").forEach((b) => {
      b.addEventListener("click", () => {
        tab = b.dataset.tab;
        r.querySelectorAll("[data-tab]").forEach((x) => x.classList.toggle("on", x.dataset.tab === tab));
        render();
      });
    });
    render();
  }

  async function boot() {
    if (!window.supabase) {
      root().innerHTML = card("⚠️ Erreur", `<p class="adm-desc">Supabase indisponible. Vérifie ta connexion.</p>`);
      return;
    }
    if (!client) {
      client = window.supabase.createClient(window.SUPABASE_CONFIG.url, window.SUPABASE_CONFIG.anonKey);
    }
    const { data } = await client.auth.getSession();
    const session = data && data.session;
    if (!session) return renderLogin();
    const email = (session.user.email || "").toLowerCase();
    if (!isAdminEmail(email)) return renderDenied(email);
    cloneContent();
    renderDashboard();
  }

  return { boot };
})();

document.addEventListener("DOMContentLoaded", () => window.Admin.boot());
