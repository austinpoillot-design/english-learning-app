window.Tutor = (function () {
  let history = [];

  function el(id) {
    return document.getElementById(id);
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
    const s = window.Storage.load();
    if (!s.profile.aiIntroSeen) return renderIntro();
    renderChatScreen();
  }

  function renderIntro() {
    el("view").innerHTML = `
      <div class="pip-intro">
        <div class="pip-hero">${window.icon("pip")}</div>
        <h2 class="pip-title">Salut, moi c'est <span class="hl">Pip</span></h2>
        <p class="pip-sub">Je suis ta bulle d'anglais personnelle. Je connais ton niveau, tes mots faibles et tes erreurs récentes — et je m'adapte à toi.</p>
        <div class="pip-points">
          <div class="card pip-point"><p><strong>🏋️ Exercices sur mesure</strong><span class="muted small"> — générés avec tes mots faibles, corrigés en direct</span></p></div>
          <div class="card pip-point"><p><strong>💬 Conversation libre</strong><span class="muted small"> — en anglais ou en français, à ton rythme</span></p></div>
          <div class="card pip-point"><p><strong>🎯 Conseils perso</strong><span class="muted small"> — basés sur tes stats et ton objectif</span></p></div>
        </div>
        <button class="btn primary" id="pip-go">${window.icon("sparkles")} Discuter avec Pip</button>
        <p class="muted small">Pip est déjà connecté à ton compte — aucune clé à configurer. <span class="beta-badge">Bêta</span></p>
      </div>`;
    el("pip-go").addEventListener("click", () => {
      window.Storage.updateProfile({ aiIntroSeen: true });
      renderChatScreen();
    });
  }

  function renderChatScreen() {
    loadHistory();
    el("view").innerHTML = `
      <div class="tutor-full">
        <div class="tutor-head">
          <span class="pip-chip">${window.icon("pip")}</span>
          <div class="tutor-head-txt">
            <strong>Pip</strong>
            <span class="muted small">ton tuteur IA · bêta</span>
          </div>
          <button type="button" class="btn btn-ico" id="tutor-clear" title="Effacer la conversation">${window.icon("trash")}</button>
        </div>
        <div id="tutor-chat" class="tutor-msgs"></div>
        <div class="chat-chips">
          <button class="btn chip" data-p="Génère-moi un petit exercice avec mes mots faibles, puis corrige ma réponse.">🏋️ Exercice perso</button>
          <button class="btn chip" data-p="Fais-moi une petite conversation en anglais adaptée à mon niveau.">💬 Conversation</button>
          <button class="btn chip" data-p="Explique-moi une règle de grammaire utile pour mon niveau, avec des exemples.">📚 Règle du jour</button>
          <button class="btn chip" data-p="Donne-moi un conseil personnalisé pour progresser selon mes stats.">🎯 Conseil perso</button>
        </div>
        <form id="tutor-form" class="tutor-inputbar">
          <input type="text" id="tutor-input" class="text-input wide" placeholder="Écris en anglais ou en français…" autocomplete="off" />
          <button type="submit" class="btn primary">Envoyer</button>
        </form>
      </div>`;

    renderChat();
    el("tutor-clear").addEventListener("click", () => {
      history = [];
      saveHistory();
      renderChat();
    });
    el("view").querySelectorAll(".chat-chips .chip").forEach((btn) =>
      btn.addEventListener("click", () => send(btn.dataset.p))
    );
    el("tutor-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = el("tutor-input");
      const text = input.value.trim();
      if (text) send(text);
    });
  }

  function renderChat() {
    const area = el("tutor-chat");
    if (!history.length) {
      area.innerHTML = `
        <div class="chat-msg ai">
          <p>Hello ! 👋 Moi c'est Pip, ta bulle d'anglais personnelle.<br />
          Pose-moi une question, demande un exercice, ou clique sur une suggestion ci-dessous !</p>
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
    el("tutor-input").value = "";
    pushMsg(window.AI.message(text, "user"));

    const area = el("tutor-chat");
    area.insertAdjacentHTML("beforeend", `<div class="chat-msg ai typing" id="tutor-typing"><p><span class="pip-face">${window.icon("pip-wait")}</span> Pip réfléchit…</p></div>`);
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
      const map = {
        "no-session": "Connecte-toi pour discuter avec Pip — il est relié à ton compte. 🔐",
        "server-unready": "Pip n'est pas encore branché côté serveur. 🛠\n\nLa fonction Supabase « ai-chat » doit être déployée (voir la carte Pip dans ton Profil pour les étapes).",
        "rate-limit": "Trop de requêtes à la suite — attends quelques secondes et réessaie. ⏳",
        "network": "Connexion impossible. Vérifie ton internet puis réessaie. 📶 Détail : " + detail,
        "api": "Pip a reçu une erreur du service IA. 🛠 Détail : " + detail
      };
      const msg = map[kind] || "Oups, une erreur est survenue. Réessaie. 🙏";
      pushMsg({ role: "assistant", content: msg });
    }
  }

  return { start };
})();
