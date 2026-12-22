window.Storage = (function () {
  const BASE_KEY = "english-app-state-v1";
  let scopeKey = BASE_KEY;

  const defaultState = {
    level: "A1",
    xp: 0,
    streak: 0,
    lastActiveDay: null,
    stats: { quiz: 0, flashcards: 0, grammar: 0, listening: 0, reading: 0, dictation: 0 },
    srs: {},
    customWords: [],
    mistakes: [],
    profile: { avatar: "🙂", objective: "", dailyMinutes: 10, themes: [], onboarded: false, aiIntroSeen: false, themeMode: "" },
    dailyXp: { date: "", xp: 0 },
    lastActivity: "",
    updatedAt: 0
  };

  let cache = null;

  function setScope(userId) {
    const next = userId ? BASE_KEY + ":" + userId : BASE_KEY;
    if (next === scopeKey) return;
    scopeKey = next;
    cache = null;
  }

  function load() {
    if (cache) return cache;
    try {
      const raw = localStorage.getItem(scopeKey);
      const parsed = raw ? JSON.parse(raw) : {};
      cache = Object.assign({}, defaultState, parsed);
      cache.stats = Object.assign({}, defaultState.stats, parsed.stats || {});
      cache.srs = parsed.srs || {};
      cache.customWords = parsed.customWords || [];
      cache.mistakes = parsed.mistakes || [];
      cache.profile = Object.assign({}, defaultState.profile, parsed.profile || {});
      cache.dailyXp = parsed.dailyXp || { date: "", xp: 0 };
      cache.lastActivity = parsed.lastActivity || "";
    } catch (e) {
      cache = Object.assign({}, defaultState);
    }
    return cache;
  }

  function save() {
    if (cache) cache.updatedAt = Date.now();
    try {
      localStorage.setItem(scopeKey, JSON.stringify(cache));
    } catch (e) {
      /* stockage indisponible : l'app continue en mémoire */
    }
    try {
      window.dispatchEvent(new CustomEvent("progress:changed"));
    } catch (e) {}
  }

  function today() {
    return new Date().toISOString().slice(0, 10);
  }

  function addXp(amount) {
    const s = load();
    s.xp += amount;
    const day = today();
    if (!s.dailyXp || s.dailyXp.date !== day) {
      s.dailyXp = { date: day, xp: 0 };
    }
    s.dailyXp.xp += amount;
    if (s.lastActiveDay !== day) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      s.streak = s.lastActiveDay === yesterday ? s.streak + 1 : 1;
      s.lastActiveDay = day;
    }
    save();
    return s;
  }

  function addStat(module) {
    const s = load();
    s.stats[module] = (s.stats[module] || 0) + 1;
    save();
  }

  function setLevel(level) {
    const s = load();
    s.level = level;
    save();
  }

  function getSrsCard(en) {
    return load().srs[en] || { box: 1, due: today(), reviews: 0 };
  }

  function updateSrsCard(en, remembered) {
    const s = load();
    const card = s.srs[en] || { box: 1, due: today(), reviews: 0 };
    card.reviews += 1;
    if (remembered) {
      card.box = Math.min(5, card.box + 1);
    } else {
      card.box = 1;
    }
    const intervals = { 1: 1, 2: 2, 3: 4, 4: 8, 5: 16 };
    card.due = new Date(Date.now() + intervals[card.box] * 86400000).toISOString().slice(0, 10);
    s.srs[en] = card;
    save();
    return card;
  }

  function addCustomWord(word) {
    const s = load();
    if (!word.en) return false;
    const exists = s.customWords.some((w) => w.en.toLowerCase() === word.en.toLowerCase());
    if (!exists) {
      s.customWords.push({ en: word.en, fr: word.fr || "", level: s.level });
      save();
    }
    return !exists;
  }

  function getCustomWords() {
    return load().customWords;
  }

  function dailyGoalXp() {
    const minutes = load().profile.dailyMinutes || 10;
    return { 5: 30, 10: 60, 20: 120, 30: 200 }[minutes] || 60;
  }

  function setLastActivity(view) {
    const s = load();
    s.lastActivity = view;
    save();
  }

  function updateProfile(patch) {
    const s = load();
    s.profile = Object.assign({}, s.profile, patch);
    save();
    return s.profile;
  }

  function recordMistake(type, detail) {
    const s = load();
    s.mistakes = s.mistakes || [];
    s.mistakes.unshift({ t: type, d: detail, at: today() });
    s.mistakes = s.mistakes.slice(0, 20);
    save();
  }

  function replaceState(next) {
    const n = next || {};
    cache = Object.assign({}, defaultState, n);
    cache.stats = Object.assign({}, defaultState.stats, n.stats || {});
    cache.srs = n.srs || {};
    cache.customWords = n.customWords || [];
    cache.mistakes = n.mistakes || [];
    cache.profile = Object.assign({}, defaultState.profile, n.profile || {});
    cache.dailyXp = n.dailyXp || { date: "", xp: 0 };
    cache.lastActivity = n.lastActivity || "";
    cache.updatedAt = n.updatedAt || Date.now();
    try {
      localStorage.setItem(scopeKey, JSON.stringify(cache));
    } catch (e) {}
  }

  function resetProgress() {
    cache = Object.assign({}, defaultState);
    save();
  }

  return { load, save, addXp, addStat, setLevel, getSrsCard, updateSrsCard, addCustomWord, getCustomWords, recordMistake, dailyGoalXp, setLastActivity, updateProfile, setScope, replaceState, resetProgress, today };
})();
