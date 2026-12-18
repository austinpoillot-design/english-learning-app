window.Tutor = (function () {
  let history = [];

  function el(id) {
    return document.getElementById(id);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function chatKey() {
    return "ai-chat:" + (window.Auth.getUserId() || "anon");
  }

  function loadHistory() {
    try {
      history = JSON.parse(localStorage.getItem(chatKey()) || "[]").slice(-20);
    } catch (e) {
      history = [];
    }
  }

  function saveHistory() {
    try {
      localStorage.setItem(chatKey(), JSON.stringify(history.slice(-20)));
    } catch (e) {
      /* stockage indisponible */
    }
  }

  function renderMsg(m) {
    const cls = m.role === "user" ? "chat-msg user" : "chat-msg ai";
    return `<div class="${cls}"><p>${window.AI.esc(m.content).replace(/\n/g, "<br />")}</p></div>`;
  }

  function start() {
    loadHistory();
    el("view").innerHTML = `
      <h2>🤖 Tuteur IA</h2>
      <p class="muted">Un tuteur qui connaît ton niveau (${window.Storage.load().level}), tes mots faibles et tes erreurs récentes.</p>
      <div id="tutor-key-zone"></div>
      <div id="tutor-chat" class="chat-window"></div>
      <div class="chat-chips">
        <button class="btn chip" data-p="Génère-moi un petit exercice avec mes mots faibles, puis corrige ma réponse.">🏋️ Exercice perso</button>
        <button class="btn chip" data-p="Fais-moi une petite conversation en anglais adaptée à mon niveau.">💬 Conversation</button>
        <button class="btn chip" data-p="Explique-moi une règle de grammaire utile pour mon niveau, avec des exemples.">📚 Règle du jour</button>
        <button class="btn chip" data-p="Donne-moi un conseil personnalisé pour progresser selon mes stats.">🎯 Conseil perso</button>
      </div>
      <form id="tutor-form" class="chat-form">
        <input type="text" id="tutor-input" class="text-input wide" placeholder="Écris en anglais ou en français…" autocomplete="off" />
        <button type="submit" class="btn primary">Envoyer</button>
        <button type="button" class="btn icon" id="tutor-clear" title="Effacer la conversation">🗑</button>
      </form>`;

    renderKeyZone();
    renderChat();
    el("tutor-clear").addEventListener("click", () => {
      history = [];
      saveHistory();
      renderChat();
    });
    document.querySelectorAll(".chat-chips .chip").forEach((btn) =>
      btn.addEventListener("click", () => send(btn.dataset.p))
    );
    el("tutor-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = el("tutor-input");
      const text = input.value.trim();
      if (text) send(text);
    });
  }

  function renderKeyZone() {
    const zone = el("tutor-key-zone");
    if (window.AI.hasKey()) {
      zone.innerHTML = `
        <div class="card acc-mint small" style="padding:10px 16px">
          <p class="muted small">✅ Clé ${window.AI.esc(window.AI.getProviderConfig().name)} enregistrée
            <button class="btn link" id="tutor-key-test">🧪 Tester la clé</button> ·
            <button class="btn link" id="tutor-key-reset">modifier</button>
          </p>
          <div id="tutor-key-result"></div>
        </div>`;
      const reset = el("tutor-key-reset");
      if (reset) reset.addEventListener("click", openKeyForm);
      el("tutor-key-test").addEventListener("click", runKeyTest);
      return;
    }
    zone.innerHTML = `
      <div class="card acc-butter">
        <p><strong>🔑 Pour activer ton tuteur IA</strong></p>
        <p class="muted small">Colle ta clé API Mistral (gratuite — <a href="https://console.mistral.ai/api-keys" target="_blank" rel="noopener">console.mistral.ai/api-keys</a>).<br />
        Elle reste sur ton appareil, jamais publiée dans le code du site.</p>
        <div id="tutor-key-form">
          <button class="btn primary small-btn" id="tutor-key-open">Coller ma clé</button>
        </div>
      </div>`;
    el("tutor-key-open").addEventListener("click", openKeyForm);
  }

  async function runKeyTest() {
    const zone = el("tutor-key-result");
    zone.innerHTML = `<p class="muted small">⏳ Test en cours…</p>`;
    const result = await window.AI.testKey();
    if (result.ok) {
      zone.innerHTML = `<p class="small" style="color:var(--good)"><strong>✓ Clé fonctionnelle</strong> (${window.AI.esc(result.detail)})</p>`;
    } else {
      zone.innerHTML = `
        <div class="feedback bad" style="padding:8px 12px">
          <p class="small"><strong>✗ La clé est refusée</strong> (HTTP ${result.status || "?"})</p>
          <p class="small muted">${window.AI.esc(result.detail)}</p>
          ${String(result.status) === "401" ? `<p class="small">→ Recrée une nouvelle clé sur console.mistral.ai/api-keys, puis colle-la ici.</p>` : ""}
          ${String(result.status) === "403" || String(result.status) === "402" ? `<p class="small">→ Ton compte ${window.AI.esc(window.AI.getProviderConfig().name)} n'a pas d'accès API actif. Sur Mistral : « Passer au Pro » → choisis le plan gratuit <strong>Experiment</strong> (ou vérifie ton téléphone). Plan payant uniquement proposé ? Appuie sur « modifier », choisis <strong>Gemini (Google)</strong> — gratuit, sans carte — et colle une clé de aistudio.google.com/apikey.</p>` : ""}
        </div>`;
    }
  }

  function openKeyForm() {
    const current = window.AI.getProvider();
    el("tutor-key-form").innerHTML = `
      <div class="auth-tabs" id="tutor-provider-tabs" style="max-width:340px">
        <button type="button" class="auth-tab ${current === "mistral" ? "active" : ""}" data-p="mistral">Mistral</button>
        <button type="button" class="auth-tab ${current === "gemini" ? "active" : ""}" data-p="gemini">Gemini (Google)</button>
      </div>
      <p class="muted small" id="tutor-provider-hint">${current === "gemini" ? "Clé gratuite sur aistudio.google.com/apikey — active immédiatement, sans carte bancaire." : "Mistral : active le plan « Experiment » (gratuit) via « Passer au Pro » dans ta console. Erreur 402 = plan non activé."}</p>
      <form id="tutor-key-set" class="gr-form">
        <input type="password" id="tutor-key-input" class="text-input" placeholder="Colle ta clé ici…" autocomplete="off" />
        <button type="submit" class="btn primary">Enregistrer</button>
      </form>`;
    document.querySelectorAll("#tutor-provider-tabs .auth-tab").forEach((tab) =>
      tab.addEventListener("click", () => {
        window.AI.setProvider(tab.dataset.p);
        openKeyForm();
      })
    );
    el("tutor-key-set").addEventListener("submit", (e) => {
      e.preventDefault();
      const key = el("tutor-key-input").value.trim();
      if (!key) return;
      window.AI.setKey(key);
      renderKeyZone();
    });
  }

  function renderChat() {
    const area = el("tutor-chat");
    if (!history.length) {
      area.innerHTML = `
        <div class="chat-msg ai">
          <p>Hello ! 👋 Je suis ton tuteur personnel. Je connais ton niveau et tes points à travailler.<br />
          Pose-moi une question en anglais, demande un exercice, ou clique sur une suggestion ci-dessous !</p>
        </div>`;
    } else {
      area.innerHTML = history.map(renderMsg).join("");
    }
    area.scrollTop = area.scrollHeight;
  }

  function pushMsg(m) {
    history.push(m);
    saveHistory();
    const area = el("tutor-chat");
    area.insertAdjacentHTML("beforeend", renderMsg(m));
    area.scrollTop = area.scrollHeight;
  }

  async function send(text) {
    if (!window.AI.hasKey()) {
      openKeyForm();
      el("tutor-key-input").focus();
      return;
    }
    el("tutor-input").value = "";
    pushMsg(window.AI.message(text, "user"));

    const area = el("tutor-chat");
    area.insertAdjacentHTML("beforeend", `<div class="chat-msg ai typing" id="tutor-typing"><p>⏳ Le tuteur réfléchit…</p></div>`);
    area.scrollTop = area.scrollHeight;

    try {
      const reply = await window.AI.chat(history.slice(0, -1), text);
      el("tutor-typing").remove();
      pushMsg(window.AI.message(reply, "assistant"));
      window.Storage.addXp(3);
      window.App.refreshHeader();
    } catch (err) {
      el("tutor-typing").remove();
      const parts = err.message.split("|");
      const kind = parts[0];
      const detail = parts[1] || "";
      const providerName = window.AI.getProviderConfig().name;
      const map = {
        "no-key": "Ajoute d'abord ta clé IA ci-dessus. 🔑",
        "bad-key": "Cette clé n'est pas valide. Recrée-en une puis modifie-la ici. 🔑",
        "rate-limit": "Trop de requêtes à la suite — attends quelques secondes et réessaie. ⏳",
        "no-plan": "🔒 Ton compte " + providerName + " n'a pas d'accès API actif. 2 solutions :\n\n① " + providerName + " : active le plan gratuit « Experiment » dans ta console (menu profil ou facturation).\n\n② Autre fournisseur gratuit : appuie sur « modifier » en haut, choisis Gemini (Google) et colle une clé de aistudio.google.com/apikey.\n\nDétail : " + detail,
        "api": "Le service IA a répondu une erreur. 🛠 Détail : " + detail
      };
      const text = map[kind] || "Oups, une erreur est survenue. Réessaie. 🙏";
      pushMsg({ role: "assistant", content: text.replace(/\*\*/g, "") });
    }
  }

  return { start };
})();
