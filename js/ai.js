window.AI = (function () {
  const PROVIDERS = {
    mistral: {
      name: "Mistral",
      chatEndpoint: "https://api.mistral.ai/v1/chat/completions",
      modelsEndpoint: "https://api.mistral.ai/v1/models",
      model: "mistral-small-latest",
      keysUrl: "https://console.mistral.ai/api-keys"
    },
    gemini: {
      name: "Gemini",
      chatEndpoint: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
      modelsEndpoint: "https://generativelanguage.googleapis.com/v1beta/openai/models",
      model: "gemini-2.0-flash",
      keysUrl: "https://aistudio.google.com/apikey"
    }
  };

  function el(id) {
    return document.getElementById(id);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function getProvider() {
    return localStorage.getItem("ai-provider") || "mistral";
  }

  function setProvider(provider) {
    if (PROVIDERS[provider]) {
      localStorage.setItem("ai-provider", provider);
      localStorage.removeItem("ai-model");
    }
  }

  function getProviderConfig() {
    return PROVIDERS[getProvider()] || PROVIDERS.mistral;
  }

  function getKey() {
    const stored = localStorage.getItem("ai-api-key");
    if (stored) return stored;
    const cfg = window.SUPABASE_CONFIG || {};
    if (cfg.mistralKey && !cfg.mistralKey.includes("PLACEHOLDER")) return cfg.mistralKey;
    return "";
  }

  function setKey(key, provider) {
    if (key) localStorage.setItem("ai-api-key", key.trim());
    else localStorage.removeItem("ai-api-key");
    localStorage.removeItem("ai-model");
    if (provider) setProvider(provider);
  }

  async function pickModel(key) {
    const stored = localStorage.getItem("ai-model");
    if (stored) return stored;
    const cfg = getProviderConfig();
    const priorities = ["gemini-flash-latest", "gemini-2.5-flash", "gemini-2.0-flash", "gemini-flash-lite-latest", "gemini-1.5-flash"];
    try {
      const res = await fetch(cfg.modelsEndpoint, { headers: { Authorization: "Bearer " + key } });
      const j = await res.json();
      const ids = (j.data || []).map((m) => m.id || m.name || "");
      for (const p of priorities) {
        const found = ids.find((id) => id.includes(p));
        if (found) {
          const model = found.replace(/^models\//, "");
          localStorage.setItem("ai-model", model);
          return model;
        }
      }
    } catch (e) {
      /* liste indisponible : on garde le modèle par défaut */
    }
    return cfg.model;
  }

  function hasKey() {
    return !!getKey();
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

    return [
      "Tu es un tuteur d'anglais personnel bienveillant et encourageant, dans une app d'apprentissage francophone.",
      "L'apprenti s'appelle " + (window.Auth.getPseudo() || "l'utilisateur") + ".",
      "Son niveau CECRL actuel : " + s.level + " (" + (level ? level.name : "") + "). XP : " + s.xp + ". Série : " + s.streak + " jour(s). " + total + " activités réalisées.",
      weakWords(10).length ? "Ses mots faibles (à retravailler en priorité) : " + weakWords(10).join(", ") + "." : "Pas encore de mots faibles identifiés.",
      custom.length ? "Mots qu'il a ajoutés lui-même : " + custom.join(", ") + "." : "",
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
    const key = getKey();
    if (!key) throw new Error("no-key");
    const cfg = getProviderConfig();
    const model = await pickModel(key);
    const messages = [{ role: "system", content: buildSystemPrompt() }].concat(history.slice(-12)).concat([{ role: "user", content: userMessage }]);
    let res = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      res = await fetch(cfg.chatEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
        body: JSON.stringify({ model: model, messages, max_tokens: 800, temperature: 0.6 })
      });
      if (res.status !== 503 || attempt === 2) break;
      await new Promise((r) => setTimeout(r, 2000 * (attempt + 1)));
    }
    if (res.status === 401) throw new Error("bad-key");
    if (res.status === 404) {
      localStorage.removeItem("ai-model");
      throw new Error("api|HTTP 404 — le modèle « " + model + " » n'est plus disponible. Réessaie : l'app en choisira un autre automatiquement.");
    }
    if (res.status === 429) throw new Error("rate-limit");
    if (!res.ok) {
      let detail = "HTTP " + res.status;
      try {
        const body = await res.json();
        const msg = body && body.error && body.error.message ? body.error.message : body && body.message;
        if (msg) detail += " — " + msg;
      } catch (e) {
        /* réponse non JSON : on garde le code HTTP */
      }
      if (res.status === 402 || res.status === 403) throw new Error("no-plan|" + detail);
      throw new Error("api|" + detail);
    }
    const data = await res.json();
    const choice = data.choices && data.choices[0];
    return choice && choice.message ? choice.message.content : "…";
  }

  async function testKey() {
    const key = getKey();
    if (!key) return { ok: false, status: 0, detail: "Aucune clé enregistrée." };
    try {
      const cfg = getProviderConfig();
      const res = await fetch(cfg.modelsEndpoint, {
        headers: { Authorization: "Bearer " + key }
      });
      let body = "";
      try {
        const j = await res.json();
        if (j && Array.isArray(j.data)) body = j.data.length + " modèles accessibles ✓";
        else if (j && j.message) body = j.message;
        else body = JSON.stringify(j).slice(0, 220);
      } catch (e) {
        body = "réponse illisible";
      }
      return { ok: res.ok, status: res.status, detail: body };
    } catch (e) {
      return { ok: false, status: 0, detail: "Réseau bloqué ou indisponible (" + e.message + ")" };
    }
  }

  function message(text, role) {
    return { role: role, content: text };
  }

  return { PROVIDERS, getProvider, setProvider, getProviderConfig, getKey, setKey, hasKey, chat, testKey, pickModel, message, weakWords, buildSystemPrompt, esc };
})();
