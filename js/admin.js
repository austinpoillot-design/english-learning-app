window.Admin = (function () {
  const ADMIN_SQL_EMAIL = "austin.poillot@icloud.com";
  let client = null;

  function isAdminEmail(email) {
    return !!(window.MAINTENANCE && window.MAINTENANCE.matches && window.MAINTENANCE.matches(email));
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function root() {
    return document.getElementById("admin-root");
  }

  function who(text) {
    const el = document.getElementById("admin-who");
    if (el) el.textContent = text;
  }

  function card(title, body, extraClass) {
    return `<div class="adm-card ${extraClass || ""}"><h3>${title}</h3>${body}</div>`;
  }

  function renderLogin(prefillEmail) {
    who("Connexion requise");
    root().innerHTML = `
      <div class="adm-login">
        ${card(`Connexion admin`, `
          <p class="adm-desc">Connecte-toi avec ton compte admin pour accéder au dashboard.</p>
          <form id="adm-login-form">
            <input type="email" id="adm-email" class="adm-input" placeholder="Email" value="${esc(prefillEmail || "")}" autocomplete="email" />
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
      <p class="adm-desc" style="margin-top:8px">Si l'erreur parle de table absente ou de permission, exécute ce SQL dans Supabase → SQL Editor (le fichier <strong>supabase-app-settings.sql</strong> du repo contient la même chose) :</p>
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

  async function renderDashboard() {
    who("Connecté · Admin");
    let current = null;
    let loadErr = null;
    try {
      current = await readMaintenance();
    } catch (err) {
      loadErr = err;
    }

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

      ${card(`📥 Contenu <span class="adm-badge">Phase 2</span>`, `
        <p class="adm-desc">Import drag & drop de ton contenu (PDF, texte) → mise en forme automatique (approche large, tableaux, leçon, exercices, quiz) → prévisualisation → publication. Éditeur des points existants.</p>
        <button class="adm-btn ghost" disabled>En construction</button>
      `, "adm-soon")}

      ${card(`📊 Statistiques <span class="adm-badge">Phase 3</span>`, `
        <p class="adm-desc">Erreurs des élèves, XP, streaks, points validés par compte.</p>
        <button class="adm-btn ghost" disabled>En construction</button>
      `, "adm-soon")}

      ${card(`👥 Comptes <span class="adm-badge">Phase 3</span>`, `
        <p class="adm-desc">Liste des inscrits, progression, réinitialisation.</p>
        <button class="adm-btn ghost" disabled>En construction</button>
      `, "adm-soon")}
    `;

    const sw = document.getElementById("adm-switch");
    sw.addEventListener("click", () => toggleMaintenance(!current, sw));
  }

  async function toggleMaintenance(on, sw) {
    const msg = document.getElementById("adm-maint-msg");
    msg.innerHTML = "";
    sw.disabled = true;
    try {
      const { error } = await client
        .from("app_settings")
        .upsert({ key: "maintenance", value: on, updated_at: new Date().toISOString() });
      if (error) throw error;
      renderDashboard();
    } catch (err) {
      sw.disabled = false;
      msg.innerHTML = maintenanceSqlHint(err);
    }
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
    return renderDashboard();
  }

  return { boot };
})();

document.addEventListener("DOMContentLoaded", () => window.Admin.boot());
