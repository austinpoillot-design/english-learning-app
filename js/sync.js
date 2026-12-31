window.Sync = (function () {
  let debounceTimer = null;
  let applyingRemote = false;
  let tableMissing = false;
  let lastSync = null;
  let lastError = "";
  let loaded = false;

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
    if (!c || !uid || tableMissing || applyingRemote || !loaded) return false;
    const s = window.Storage.load();
    const enriched = Object.assign({}, s, {
      pseudo: window.Auth ? window.Auth.getPseudo() : "",
      email: window.Auth ? window.Auth.getEmail() : ""
    });
    try {
      const { error } = await c.from("progress").upsert({
        user_id: uid,
        data: enriched,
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
    loaded = false;
    const c = client();
    const uid = userId();
    if (!c || !uid) return false;
    try {
      const { data, error } = await c
        .from("progress")
        .select("data, updated_at")
        .eq("user_id", uid)
        .maybeSingle();
      if (error) {
        handleError(error);
        notify();
        return false;
      }
      applyingRemote = true;
      window.Storage.replaceState(data && data.data ? data.data : null);
      applyingRemote = false;
      loaded = true;
      lastSync = data && data.updated_at ? new Date(data.updated_at) : null;
    } catch (e) {
      lastError = String((e && e.message) || e);
    }
    notify();
    return true;
  }

  function schedulePush() {
    if (applyingRemote || tableMissing || !client() || !userId() || !loaded) return;
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(push, 2000);
  }

  function notify() {
    try {
      window.dispatchEvent(new CustomEvent("sync:status"));
    } catch (e) {}
  }

  function getStatus() {
    return {
      active: !!client() && !!userId() && loaded,
      tableMissing,
      lastSync,
      lastError
    };
  }

  window.addEventListener("progress:changed", schedulePush);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) push();
  });
  window.addEventListener("pagehide", () => {
    push();
  });

  async function wipe() {
    const c = client();
    const uid = userId();
    if (!c || !uid) return false;
    try {
      const { error } = await c.from("progress").delete().eq("user_id", uid);
      return !error;
    } catch (e) {
      return false;
    }
  }

  return { onLogin, push, wipe, getStatus };
})();
