window.Sync = (function () {
  let debounceTimer = null;
  let applyingRemote = false;
  let tableMissing = false;
  let lastSync = null;
  let lastError = "";

  const BASE_KEY = "english-app-state-v1";

  function client() {
    return window.Auth && window.Auth.getClient ? window.Auth.getClient() : null;
  }

  function userId() {
    return window.Auth ? window.Auth.getUserId() : "";
  }

  function syncKey() {
    return "english-app-synced-v1:" + userId();
  }

  function syncedUpdatedAt() {
    try {
      return parseInt(localStorage.getItem(syncKey()), 10) || 0;
    } catch (e) {
      return 0;
    }
  }

  function markSynced(at) {
    try {
      localStorage.setItem(syncKey(), String(at || Date.now()));
    } catch (e) {}
  }

  function isMeaningful(s) {
    if (!s) return false;
    return (
      (s.xp || 0) > 0 ||
      Object.keys(s.srs || {}).length > 0 ||
      (s.customWords || []).length > 0 ||
      !!(s.profile && s.profile.onboarded)
    );
  }

  function handleError(error) {
    const msg = (error && error.message) || "";
    const code = (error && error.code) || "";
    if (msg.includes("does not exist") || code === "PGRST205" || msg.includes("schema cache")) {
      tableMissing = true;
      lastError = "";
    } else {
      lastError = msg || "Erreur de synchronisation inconnue.";
    }
  }

  async function push() {
    const c = client();
    const uid = userId();
    if (!c || !uid || tableMissing || applyingRemote) return false;
    const s = window.Storage.load();
    const pushedAt = s.updatedAt || Date.now();
    try {
      const { error } = await c.from("progress").upsert({
        user_id: uid,
        data: s,
        updated_at: new Date().toISOString()
      });
      if (error) {
        handleError(error);
      } else {
        markSynced(pushedAt);
        lastSync = new Date();
        lastError = "";
      }
    } catch (e) {
      lastError = String((e && e.message) || e);
    }
    notify();
    return !lastError;
  }

  function applyTheme() {
    if (window.Profile && window.Profile.applyThemeFromState) {
      window.Profile.applyThemeFromState();
    }
  }

  function restore(remote) {
    applyingRemote = true;
    window.Storage.replaceState(remote);
    applyingRemote = false;
    markSynced((remote && remote.updatedAt) || 0);
    lastSync = new Date();
    applyTheme();
    if (window.App) {
      window.App.refreshHeader();
      window.App.routeAfterAuth();
    }
  }

  function adoptAnonymous() {
    const cur = window.Storage.load();
    let anon = null;
    try {
      const raw = localStorage.getItem(BASE_KEY);
      anon = raw ? JSON.parse(raw) : null;
    } catch (e) {
      return;
    }
    if (anon && (anon.xp || 0) > (cur.xp || 0)) {
      applyingRemote = true;
      window.Storage.replaceState(anon);
      applyingRemote = false;
    }
  }

  async function onLogin() {
    tableMissing = false;
    lastError = "";
    const c = client();
    const uid = userId();
    if (!c || !uid) return;
    try {
      adoptAnonymous();
      const { data, error } = await c
        .from("progress")
        .select("data, updated_at")
        .eq("user_id", uid)
        .maybeSingle();
      if (error) {
        handleError(error);
        notify();
        return;
      }
      const remote = data && data.data ? data.data : null;
      const local = window.Storage.load();

      if (remote && (remote.xp || 0) > (local.xp || 0)) {
        restore(remote);
      } else if (remote && !isMeaningful(local)) {
        restore(remote);
      } else if (remote && local.updatedAt > syncedUpdatedAt()) {
        await push();
      } else if (remote) {
        restore(remote);
      } else {
        await push();
      }
    } catch (e) {
      lastError = String((e && e.message) || e);
    }
    notify();
  }

  function schedulePush() {
    if (applyingRemote || tableMissing || !client() || !userId()) return;
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(push, 3000);
  }

  function notify() {
    try {
      window.dispatchEvent(new CustomEvent("sync:status"));
    } catch (e) {}
  }

  function getStatus() {
    return {
      active: !!client() && !!userId(),
      tableMissing,
      lastSync,
      lastError
    };
  }

  window.addEventListener("progress:changed", schedulePush);

  return { onLogin, push, getStatus };
})();
