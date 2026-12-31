window.Auth = (function () {
  let routedThisLoad = false;
  let client = null;
  let session = null;
  let signupJustNow = false;

  const FRESH_SIGNUP_MS = 15 * 60 * 1000;

  function el(id) {
    return document.getElementById(id);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function configured() {
    return (
      window.SUPABASE_CONFIG &&
      window.SUPABASE_CONFIG.url &&
      !window.SUPABASE_CONFIG.url.includes("PLACEHOLDER") &&
      window.SUPABASE_CONFIG.anonKey &&
      !window.SUPABASE_CONFIG.anonKey.includes("PLACEHOLDER")
    );
  }

  function getClient() {
    return client;
  }

  function getUserId() {
    return session ? session.user.id : "";
  }

  function getEmail() {
    return session && session.user ? session.user.email || "" : "";
  }

  function getAccessToken() {
    return session ? session.access_token || "" : "";
  }

  function getPseudo() {
    if (!session) return "";
    const meta = session.user.user_metadata || {};
    return meta.pseudo || (session.user.email || "").split("@")[0];
  }

  function isFreshSignup() {
    if (signupJustNow) return true;
    if (!session || !session.user || !session.user.created_at) return false;
    const age = Date.now() - new Date(session.user.created_at).getTime();
    return age >= 0 && age < FRESH_SIGNUP_MS;
  }

  function setSession(newSession) {
    session = newSession;
    document.body.classList.toggle("authed", !!session);
    if (session && window.Storage) {
      window.Storage.setScope(session.user.id);
      updateChip();
      const afterLogin = () => {
        if (window.Profile && window.Profile.applyThemeFromState) window.Profile.applyThemeFromState();
        if (window.App) {
          window.App.refreshHeader();
          if (!routedThisLoad) {
            routedThisLoad = true;
            window.App.routeAfterAuth();
          }
        }
      };
      if (window.Sync) {
        window.Sync.onLogin().then(afterLogin).catch(afterLogin);
      } else {
        afterLogin();
      }
    } else if (window.Storage) {
      window.Storage.setScope(null);
    }
  }

  function updateChip() {
    const chip = el("user-chip");
    if (!chip) return;
    chip.style.display = session ? "flex" : "none";
    el("user-pseudo").textContent = getPseudo();
  }

  function maintenanceLocked() {
    const m = window.MAINTENANCE;
    if (!m || !m.on) return false;
    return !m.matches(getEmail());
  }

  function renderMaintenance() {
    const root = el("auth-root");
    root.innerHTML = `
      <div class="auth-card">
        <div class="auth-badge">🛠️</div>
        <h1 class="auth-title">Maintenance</h1>
        <p class="auth-sub">Learn English est en cours de maintenance. L'app revient très bientôt, encore plus complète !</p>
        <p class="muted small">Merci de ta patience 💛</p>
      </div>`;
  }

  function renderAuthScreen(mode) {
    if (maintenanceLocked()) {
      renderMaintenance();
      return;
    }
    const root = el("auth-root");
    const isSignup = mode !== "login";
    root.innerHTML = `
      <div class="auth-card">
        <div class="auth-badge">🇬🇧</div>
        <h1 class="auth-title">Learn English</h1>
        <p class="auth-sub">Crée ton compte pour sauvegarder ta progression et continuer ton série 🔥</p>

        <div class="auth-tabs">
          <button class="auth-tab ${isSignup ? "active" : ""}" data-mode="signup">Créer un compte</button>
          <button class="auth-tab ${!isSignup ? "active" : ""}" data-mode="login">Se connecter</button>
        </div>

        <form id="auth-form" class="auth-form">
          ${isSignup ? `
          <label class="auth-label" for="auth-pseudo">Pseudo</label>
          <input type="text" id="auth-pseudo" class="text-input" placeholder="Ton pseudo (ex : englishfan_42)" maxlength="24" autocomplete="username" />
          <p class="auth-hint muted small">3 à 24 caractères : lettres, chiffres, _ ou -</p>` : ""}
          <label class="auth-label" for="auth-email">Email</label>
          <input type="email" id="auth-email" class="text-input" placeholder="ton@email.com" autocomplete="email" />
          <label class="auth-label" for="auth-password">Mot de passe</label>
          <input type="password" id="auth-password" class="text-input" placeholder="6 caractères minimum" autocomplete="${isSignup ? "new-password" : "current-password"}" />
          <p id="auth-error" class="auth-error" style="display:none"></p>
          <p id="auth-info" class="auth-info" style="display:none"></p>
          <button type="submit" class="btn primary auth-submit" id="auth-submit">
            ${isSignup ? "Créer mon compte ✨" : "Se connecter →"}
          </button>
        </form>
      </div>`;

    root.querySelectorAll(".auth-tab").forEach((tab) =>
      tab.addEventListener("click", () => renderAuthScreen(tab.dataset.mode === "signup" ? "signup" : "login"))
    );

    el("auth-form").addEventListener("submit", (e) => {
      e.preventDefault();
      submit(isSignup ? "signup" : "login");
    });
  }

  function showError(msg) {
    const box = el("auth-error");
    box.textContent = msg;
    box.style.display = "block";
    el("auth-submit").disabled = false;
    el("auth-submit").textContent = el("auth-form").dataset.mode === "login" ? "Se connecter →" : "Créer mon compte ✨";
  }

  function showInfo(msg) {
    const box = el("auth-info");
    box.textContent = msg;
    box.style.display = "block";
    el("auth-submit").disabled = false;
  }

  async function submit(mode) {
    const errorBox = el("auth-error");
    const infoBox = el("auth-info");
    errorBox.style.display = "none";
    infoBox.style.display = "none";

    const email = el("auth-email").value.trim();
    const password = el("auth-password").value;
    const pseudo = mode === "signup" ? el("auth-pseudo").value.trim() : "";

    if (mode === "signup") {
      if (!/^[A-Za-z0-9_-]{3,24}$/.test(pseudo)) {
        return showError("Pseudo invalide : 3 à 24 caractères (lettres, chiffres, _ ou -).");
      }
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return showError("Adresse email invalide.");
    }
    if (password.length < 6) {
      return showError("Le mot de passe doit contenir au moins 6 caractères.");
    }

    const btn = el("auth-submit");
    btn.disabled = true;
    btn.textContent = "Un instant…";

    try {
      if (mode === "signup") {
        const { data, error } = await client.auth.signUp({
          email,
          password,
          options: { data: { pseudo } }
        });
        if (error) return showError(traduisErreur(error.message));
        if (data.user && !data.session) {
          return showInfo("✉️ Compte créé ! Confirme ton email (vérifie ta boîte de réception), puis connecte-toi.");
        }
        if (data.session) signupJustNow = true;
      } else {
        const { error } = await client.auth.signInWithPassword({ email, password });
        if (error) return showError(traduisErreur(error.message));
      }
    } catch (e) {
      showError("Connexion à Supabase impossible. Vérifie ta connexion internet.");
    }
  }

  function traduisErreur(msg) {
    const m = (msg || "").toLowerCase();
    if (m.includes("already registered")) return "Un compte existe déjà avec cet email. Connecte-toi plutôt.";
    if (m.includes("invalid login credentials")) return "Email ou mot de passe incorrect.";
    if (m.includes("rate limit")) return "Trop de tentatives. Attends un instant avant de réessayer.";
    if (m.includes("password")) return "Mot de passe trop faible (6 caractères minimum).";
    if (m.includes("valid email")) return "Adresse email invalide.";
    return msg || "Une erreur est survenue.";
  }

  async function signOut() {
    if (!client) return;
    await client.auth.signOut();
  }

  async function signOutOthers() {
    if (!client) return { ok: false, message: "Connexion indisponible." };
    try {
      const { error } = await client.auth.signOut({ scope: "others" });
      if (error) return { ok: false, message: traduisErreur(error.message) };
      return { ok: true };
    } catch (e) {
      return { ok: false, message: "Connexion à Supabase impossible. Vérifie ta connexion internet." };
    }
  }

  async function changePassword(newPassword) {
    if (!client) return { ok: false, message: "Connexion indisponible." };
    try {
      const { error } = await client.auth.updateUser({ password: newPassword });
      if (error) return { ok: false, message: traduisErreur(error.message) };
      try { await client.auth.signOut({ scope: "others" }); } catch (e) {}
      return { ok: true };
    } catch (e) {
      return { ok: false, message: "Connexion à Supabase impossible. Vérifie ta connexion internet." };
    }
  }

  async function deleteAccount(password) {
    if (!client) return { ok: false, reason: "no-client" };
    if (password != null) {
      try {
        const { error } = await client.auth.signInWithPassword({ email: getEmail() || "", password });
        if (error) return { ok: false, reason: "wrong-password" };
      } catch (e) {
        return { ok: false, reason: "wrong-password" };
      }
    }
    let rpcDeleted = false;
    try {
      const { error } = await client.rpc("delete_account");
      rpcDeleted = !error;
    } catch (e) {
      rpcDeleted = false;
    }
    try {
      if (window.Sync && window.Sync.wipe) await window.Sync.wipe();
    } catch (e) {}
    try {
      await client.auth.signOut();
    } catch (e) {}
    try {
      if (window.Storage && window.Storage.resetProgress) window.Storage.resetProgress();
    } catch (e) {}
    return { ok: true, rpcDeleted };
  }

  async function syncMaintenance() {
    if (!configured() || !client) return;
    try {
      const { data, error } = await client
        .from("app_settings")
        .select("value")
        .eq("key", "maintenance")
        .maybeSingle();
      if (!error && data && typeof data.value === "boolean") {
        if (!window.MAINTENANCE) window.MAINTENANCE = { on: data.value, email: "" };
        else window.MAINTENANCE.on = data.value;
      }
    } catch (e) {}
  }

  async function init() {
    if (!configured()) {
      console.warn("Supabase non configuré : js/config.js contient encore les placeholders.");
      return;
    }
    client = supabase.createClient(window.SUPABASE_CONFIG.url, window.SUPABASE_CONFIG.anonKey);
    await syncMaintenance();
    document.body.classList.add("auth-locked");
    renderAuthScreen("signup");
    client.auth.getSession().then(({ data }) => {
      if (data.session) {
        setSession(data.session);
      }
    });
    client.auth.onAuthStateChange((event, newSession) => {
      if (event === "SIGNED_IN" || event === "TOKEN_REFRESHED" || event === "USER_UPDATED") {
        setSession(newSession || session);
      } else if (event === "SIGNED_OUT") {
        signupJustNow = false;
        routedThisLoad = false;
        setSession(null);
        if (window.App) window.App.go("home");
        renderAuthScreen("signup");
      }
    });
    const logoutBtn = el("logout-btn");
    if (logoutBtn) logoutBtn.addEventListener("click", signOut);
  }

  return { init, setSession, getClient, getUserId, getEmail, getAccessToken, getPseudo, isFreshSignup, signOut, signOutOthers, changePassword, deleteAccount, configured, syncMaintenance };
})();

document.addEventListener("DOMContentLoaded", () => window.Auth.init());
