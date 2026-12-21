window.Sync = (function () {
  let debounceTimer = null;
  let applyingRemote = false;
  let tableMissing = false;
  let lastSync = null;
  let lastError = "";

  function client() {
    return window.Auth && window.Auth.getClient ? window.Auth.getClient() : null;
  }

  function userId() {
    return window.Auth ? window.Auth.getUserId() : "";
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
    try {
      const s = window.Storage.load();
      const { error } = await c.from("progress").upsert({
        user_id: uid,
        data: s,
        updated_at: new Date().toISOString()
      });
      if (error) {
        handleError(error);
      } else {
        lastSync = new Date();
        lastError = "";
      }
    } catch (e) {
      lastError = String((e && e.message) || e);
    }
    notify();
    return !lastError;
  }

  async function onLogin() {
    tableMissing = false;
    lastError = "";
    const c = client();
    const uid = userId();
    if (!c || !uid) return;
    try {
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
      const remoteAt = data && data.updated_at ? new Date(data.updated_at).getTime() : 0;
      const localAt = window.Storage.load().updatedAt || 0;
      if (remote && remoteAt > localAt) {
        applyingRemote = true;
        window.Storage.replaceState(remote);
        applyingRemote = false;
        lastSync = new Date();
        if (window.App) {
          window.App.refreshHeader();
          window.App.routeAfterAuth();
        }
      } else if (remote) {
        lastSync = new Date();
      } else {
        applyingRemote = false;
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
