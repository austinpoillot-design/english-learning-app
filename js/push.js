window.Push = (function () {
  const DISMISS_KEY = "push-dismissed-ts";
  const DISMISS_DAYS = 30;

  function supported() {
    return (
      typeof navigator !== "undefined" &&
      "serviceWorker" in navigator &&
      "PushManager" in window &&
      "Notification" in window
    );
  }

  function isStandalone() {
    try {
      return window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
    } catch (e) {
      return false;
    }
  }

  function isIOS() {
    try {
      const ua = navigator.userAgent || "";
      return /iPad|iPhone|iPod/.test(ua) || (ua.indexOf("Macintosh") !== -1 && navigator.maxTouchPoints > 1);
    } catch (e) {
      return false;
    }
  }

  function urlBase64ToUint8Array(b64) {
    const pad = "=".repeat((4 - (b64.length % 4)) % 4);
    const s = (b64 + pad).replace(/-/g, "+").replace(/_/g, "/");
    const raw = atob(s);
    const out = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
    return out;
  }

  function getClient() {
    return window.Auth && window.Auth.getClient ? window.Auth.getClient() : null;
  }

  async function getVapidPublic() {
    const c = getClient();
    if (!c) return null;
    try {
      const { data } = await c.from("app_settings").select("value").eq("key", "vapid_public").maybeSingle();
      const v = data && data.value;
      return typeof v === "string" && v.length > 10 ? v : null;
    } catch (e) {
      return null;
    }
  }

  function registerSw() {
    if (!supported()) return;
    try {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    } catch (e) {}
  }

  function dismissedRecently() {
    try {
      const ts = Number(localStorage.getItem(DISMISS_KEY) || 0);
      return ts && Date.now() - ts < DISMISS_DAYS * 86400000;
    } catch (e) {
      return false;
    }
  }

  function dismiss() {
    try { localStorage.setItem(DISMISS_KEY, String(Date.now())); } catch (e) {}
  }

  function openSheet(html) {
    const overlay = document.createElement("div");
    overlay.className = "avatar-picker pf-sheet";
    document.body.appendChild(overlay);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function close() {
      overlay.classList.add("closing");
      setTimeout(() => overlay.remove(), 180);
      document.body.style.overflow = prevOverflow;
    }
    overlay.innerHTML = html;
    return { overlay, close };
  }

  function openInstallSheet() {
    const { overlay, close } = openSheet(`
      <div class="pf-sheet-inner">
        <h3>📲 Installe d'abord l'app</h3>
        <p class="muted small center">Sur iPhone, les notifications ne marchent que pour l'app installée sur l'écran d'accueil. 10 secondes :</p>
        <p class="center" style="margin:0">1. Appuie sur le bouton <strong>Partager</strong> ⬆️ (en bas de Safari)<br />
        2. Choisis <strong>« Sur l'écran d'accueil »</strong><br />
        3. Ouvre l'app depuis sa nouvelle icône ✨</p>
        <button class="btn primary" data-done>C'est installé !</button>
        <button class="btn" data-later>Plus tard</button>
      </div>`);
    overlay.querySelector("[data-done]").addEventListener("click", () => { dismiss(); close(); });
    overlay.querySelector("[data-later]").addEventListener("click", () => { dismiss(); close(); });
  }

  async function subscribeUser() {
    const c = getClient();
    const vapid = await getVapidPublic();
    if (!c || !vapid) return { ok: false, message: "Les notifications ne sont pas encore activées." };
    try {
      const perm = await Notification.requestPermission();
      if (perm !== "granted") return { ok: false, message: "Notifications refusées. Tu pourras les activer plus tard." };
      const reg = await navigator.serviceWorker.ready;
      let sub = await reg.pushManager.getSubscription();
      if (!sub) {
        sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlBase64ToUint8Array(vapid) });
      }
      const j = sub.toJSON();
      const keys = j.keys || {};
      const { error } = await c.from("push_subscriptions").upsert({
        user_id: window.Auth.getUserId(),
        endpoint: j.endpoint || "",
        p256dh: keys.p256dh || "",
        auth: keys.auth || "",
        pseudo: window.Auth.getPseudo ? window.Auth.getPseudo() : "",
        updated_at: new Date().toISOString(),
      });
      if (error) return { ok: false, message: error.message };
      return { ok: true };
    } catch (e) {
      return { ok: false, message: (e && e.message) || "Erreur inconnue." };
    }
  }

  function openEnableSheet() {
    const { overlay, close } = openSheet(`
      <div class="pf-sheet-inner">
        <h3>🔔 Reste au courant !</h3>
        <p class="muted small center">Reçois les annonces du cours : nouveaux chapitres, rappels, messages de ton prof. Pas de spam, promis.</p>
        <p id="push-msg" class="muted small center" style="min-height:1.2em;margin:0"></p>
        <button class="btn primary" data-enable>🔔 Activer les notifications</button>
        <button class="btn" data-later>Plus tard</button>
      </div>`);
    overlay.querySelector("[data-later]").addEventListener("click", () => { dismiss(); close(); });
    overlay.querySelector("[data-enable]").addEventListener("click", async () => {
      const btn = overlay.querySelector("[data-enable]");
      const msg = overlay.querySelector("#push-msg");
      btn.disabled = true;
      btn.textContent = "Activation…";
      const res = await subscribeUser();
      if (res.ok) {
        msg.textContent = "✓ C'est activé ! Tu recevras les annonces du cours.";
        btn.textContent = "Activé ✓";
        setTimeout(close, 1800);
      } else {
        msg.textContent = res.message;
        btn.disabled = false;
        btn.textContent = "🔔 Activer les notifications";
      }
    });
  }

  async function alreadySubscribed() {
    try {
      const reg = await navigator.serviceWorker.ready;
      return !!(await reg.pushManager.getSubscription());
    } catch (e) {
      return false;
    }
  }

  async function openFromProfile() {
    if (!supported() || !("serviceWorker" in navigator)) {
      alert("Les notifications ne sont pas prises en charge par ce navigateur.");
      return;
    }
    if (isIOS() && !isStandalone()) {
      openInstallSheet();
      return;
    }
    const vapid = await getVapidPublic();
    if (!vapid) {
      alert("Les notifications ne sont pas encore activées. Reviens plus tard !");
      return;
    }
    if (await alreadySubscribed()) {
      alert("✓ Les notifications sont déjà activées sur cet appareil.");
      return;
    }
    openEnableSheet();
  }

  async function maybePrompt() {
    if (!supported() || dismissedRecently()) return;
    if (!(window.Auth && window.Auth.getUserId && window.Auth.getUserId())) return;
    const vapid = await getVapidPublic();
    if (!vapid) return;
    if (isIOS() && !isStandalone()) {
      openInstallSheet();
      return;
    }
    if (await alreadySubscribed()) return;
    openEnableSheet();
  }

  registerSw();

  return { supported, isStandalone, isIOS, urlBase64ToUint8Array, getVapidPublic, subscribeUser, openFromProfile, maybePrompt, registerSw };
})();
