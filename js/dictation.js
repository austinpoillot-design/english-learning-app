window.Dictation = (function () {
  let pool = [];
  let index = 0;

  function el(id) {
    return document.getElementById(id);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function start(level) {
    pool = shuffle(window.CONTENT.dictation.filter((d) => d.level === level));
    index = 0;
    if (!pool.length) {
      el("view").innerHTML = "<p class='muted'>Pas encore de dictée pour ce niveau.</p>";
      return;
    }
    render();
  }

  function render() {
    const item = pool[index];
    el("view").innerHTML = `
      <h2>✍️ Dictée</h2>
      <p class="muted small">Écoute la phrase autant de fois que nécessaire, puis écris ce que tu entends.</p>
      <div class="progress-line"><div class="progress-fill" style="width:${(index / pool.length) * 100}%"></div></div>
      <p class="muted small">Phrase ${index + 1}/${pool.length}</p>
      <div class="card center">
        <p class="muted">🎧 Clique pour écouter</p>
        <div class="row-center">
          <button class="btn primary" id="dt-play">▶ Écouter</button>
          <button class="btn" id="dt-slow">🐢 Lentement</button>
        </div>
        <form id="dt-form" class="dt-form">
          <input type="text" id="dt-input" class="text-input wide" placeholder="Écris la phrase entendue…" autocomplete="off" />
          <button type="submit" class="btn primary">Corriger</button>
        </form>
        <div id="dt-result"></div>
      </div>`;

    el("dt-play").addEventListener("click", () => window.Speech.speak(item.sentence));
    el("dt-slow").addEventListener("click", () => window.Speech.speak(item.sentence, null, 0.55));
    el("dt-input").focus();
    el("dt-form").addEventListener("submit", (e) => {
      e.preventDefault();
      check(item);
    });
  }

  function check(item) {
    const input = el("dt-input");
    const guess = input.value.trim();
    if (!guess) return;
    input.disabled = true;

    const score = window.Speech.similarity(guess, item.sentence);
    const pct = Math.round(score * 100);
    const perfect = pct >= 97;

    const guessWords = norm(guess).split(" ");
    const targetWords = norm(item.sentence).split(" ");
    const wordDiff = targetWords.map((w, i) => {
      if (guessWords[i] === w) return `<span class="w-ok">${esc(w)}</span>`;
      if (guessWords[i]) return `<span class="w-bad">${esc(w)}</span>`;
      return `<span class="w-bad">—${esc(w)}—</span>`;
    });

    if (pct < 80) {
      window.Storage.recordMistake("dictée", item.sentence);
    }
    window.Storage.addXp(perfect ? 15 : Math.round(pct / 10));
    window.Storage.addStat("listening");
    window.App.refreshHeader();

    el("dt-result").innerHTML = `
      <div class="feedback ${perfect ? "good" : pct >= 70 ? "good" : "bad"}">
        <p><strong>${perfect ? "✓ Parfait ! 100%" : "Précision : " + pct + "%"}</strong> ${perfect ? "" : "· +XP gagné"}</p>
        <p class="dictation-target">Phrase correcte : ${wordDiff.join(" ")}</p>
        ${!perfect ? `<p class="muted small">Tu as écrit : « ${esc(guess)} »</p>` : ""}
        <p class="muted">🇫🇷 ${esc(item.fr)}</p>
      </div>
      <div class="row-center">
        <button class="btn" id="dt-replay">🔊 Réécouter</button>
        <button class="btn primary" id="dt-next">${index + 1 < pool.length ? "Dictée suivante →" : "Terminer"}</button>
      </div>`;

    el("dt-replay").addEventListener("click", () => window.Speech.speak(item.sentence));
    el("dt-next").addEventListener("click", () => {
      index++;
      if (index < pool.length) render();
      else
        el("view").innerHTML = `
          <div class="card center">
            <h2>Dictées terminées 🎉</h2>
            <p class="muted">${pool.length} phrases travaillées. L'écoute régulière est la clé de l'oreille anglaise !</p>
          </div>`;
    });
  }

  function norm(s) {
    return s.toLowerCase().replace(/[.,!?;:'"()]/g, "").replace(/\s+/g, " ").trim();
  }

  return { start };
})();
