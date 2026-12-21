window.AI = (function () {
  const MODEL_PRIORITIES = ["gemini-flash-latest", "gemini-2.5-flash", "gemini-2.0-flash", "gemini-flash-lite-latest"];

  function esc(s) {
    return String(s).replace(/[&<>\"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function endpoint() {
    const url = (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.url) || "";
    return url.replace(/\/$/, "") + "/functions/v1/ai-chat";
  }

  function weakWords(limit) {
    const state = window.Storage.load();
    const seen = Object.keys(state.srs);
    const weak = seen
      .filter((en) => {
        const c = state.srs[en];
        return c.reviews > 0 && c.box <= 2;
      })
      .sort((a, b) => state.srs[a].box - state.srs[b].box)
      .slice(0, limit || 10);
    const dict = {};
    window.CONTENT.vocabulary.forEach((w) => (dict[w.en] = w.fr));
    return weak.map((en) => en + " (" + (dict[en] || "mot ajouté") + ")");
  }

  function buildSystemPrompt() {
    const s = window.Storage.load();
    const level = window.CONTENT.levels.find((l) => l.id === s.level);
    const total = Object.values(s.stats).reduce((a, b) => a + b, 0);
    const mistakes = (s.mistakes || []).slice(0, 8).map((m) => "- [" + m.t + "] " + m.d);
    const custom = s.customWords.map((w) => w.en).slice(0, 10);
    const themes = (s.profile.themes || []).join(", ");

    return [
      "Tu es Pip, le tuteur d'anglais personnel de cette app, incarné par une bulle de dialogue bleue. Tu es bienveillant, drôle et encourageant.",
      "L'apprenti s'appelle " + (window.Auth.getPseudo() || "l'utilisateur") + ".",
      "Son niveau CECRL actuel : " + s.level + " (" + (level ? level.name : "") + "). XP : " + s.xp + ". Série : " + s.streak + " jour(s). " + total + " activités réalisées.",
      weakWords(10).length ? "Ses mots faibles (à retravailler en priorité) : " + weakWords(10).join(", ") + "." : "Pas encore de mots faibles identifiés.",
      custom.length ? "Mots qu'il a ajoutés lui-même : " + custom.join(", ") + "." : "",
      themes ? "Ses thèmes préférés : " + themes + "." : "",
      mistakes.length ? "Ses erreurs récentes :\n" + mistakes.join("\n") : "",
      "Consignes :",
      "- Adapte toujours ton anglais à son niveau (" + s.level + ") : vocabulaire et structures qu'il peut comprendre.",
      "- Quand il fait une erreur, corrige-la gentiment et explique en français.",
      "- Encourage-le, propose des exemples concrets et mémorables.",
      "- Réponses courtes et dynamiques (max ~150 mots), sauf exercice demandé.",
      "- Si on te demande un exercice, génère-le avec ses mots faibles et corrige sa réponse ensuite."
    ].filter(Boolean).join("\n");
  }

  async function chat(history, userMessage) {
    const token = window.Auth.getAccessToken();
    if (!token) throw new Error("no-session");
    const messages = [{ role: "system", content: buildSystemPrompt() }]
      .concat(history.slice(-12))
      .concat([{ role: "user", content: userMessage }]);

    let res = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        res = await fetch(endpoint(), {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token,
            apikey: (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.anonKey) || ""
          },
          body: JSON.stringify({ messages })
        });
      } catch (e) {
        throw new Error("network|" + (e.message || "connexion impossible"));
      }
      if (res.status === 503 && attempt < 2) {
        await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
        continue;
      }
      break;
    }

    if (res.status === 401 || res.status === 403) throw new Error("no-session");
    if (res.status === 404) throw new Error("server-unready");
    if (res.status === 429) throw new Error("rate-limit");

    let body = null;
    try {
      body = await res.json();
    } catch (e) {
      /* réponse non JSON */
    }
    if (!res.ok) {
      const detail = body && body.detail ? body.detail : "HTTP " + res.status;
      throw new Error("api|" + detail);
    }
    const reply = body && body.reply;
    if (!reply) throw new Error("api|réponse vide de Pip");
    return reply;
  }

  function message(text, role) {
    return { role: role, content: text };
  }

  function isServerReady() {
    return !!(window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.url && !window.SUPABASE_CONFIG.url.includes("PLACEHOLDER"));
  }

  return { MODEL_PRIORITIES, chat, message, weakWords, buildSystemPrompt, esc, isServerReady };
})();
