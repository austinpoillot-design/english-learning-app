window.Dictionary = (function () {
  let mode = "en";

  function el(id) {
    return document.getElementById(id);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function placeholder() {
    return mode === "en"
      ? "Rechercher un mot anglais… (ex : achieve, serendipity)"
      : "Rechercher un mot français… (ex : atteindre, chien)";
  }

  function renderModes() {
    el("dict-modes").innerHTML = `
      <div class="seg">
        <button class="seg-btn ${mode === "en" ? "selected" : ""}" data-mode="en">🇬🇧 EN → FR</button>
        <button class="seg-btn ${mode === "fr" ? "selected" : ""}" data-mode="fr">🇫🇷 FR → EN</button>
      </div>`;
    el("dict-modes").querySelectorAll("[data-mode]").forEach((b) =>
      b.addEventListener("click", () => {
        mode = b.dataset.mode;
        renderModes();
        el("dict-input").placeholder = placeholder();
        showWordOfDay();
      })
    );
  }

  function start() {
    el("view").innerHTML = `
      <h2>🔎 Dictionnaire</h2>
      <p class="muted">Dictionnaire bilingue : définitions, phonétique, audio de vrais locuteurs, traduction et exemples.</p>
      <div id="dict-modes" class="chip-cloud" style="margin:12px 0"></div>
      <form id="dict-form" class="dict-form">
        <input type="text" id="dict-input" class="text-input" placeholder="${placeholder()}" autocomplete="off" />
        <button type="submit" class="btn primary">Rechercher</button>
      </form>
      <div id="dict-result"></div>`;
    renderModes();
    showWordOfDay();
    el("dict-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const word = el("dict-input").value.trim();
      if (word) search(word);
    });
  }

  async function fetchJson(url) {
    try {
      const res = await fetch(url);
      return res.ok ? await res.json() : null;
    } catch (e) {
      return null;
    }
  }

  async function translate(word, pair) {
    const data = await fetchJson("https://api.mymemory.translated.net/get?q=" + encodeURIComponent(word.toLowerCase()) + "&langpair=" + pair);
    if (data && data.responseData && data.responseData.translatedText) {
      const alternatives = [];
      const seen = new Set([String(data.responseData.translatedText).toLowerCase()]);
      (data.matches || []).forEach((m) => {
        const t = m && m.translation ? String(m.translation).trim().toLowerCase() : "";
        const q = parseFloat(m && m.quality);
        if (t && t.split(/\s+/).length <= 2 && !seen.has(t) && (!isNaN(q) ? q >= 70 : true) && alternatives.length < 6) {
          seen.add(t);
          alternatives.push(m.translation.trim());
        }
      });
      return { main: data.responseData.translatedText, alternatives };
    }
    return null;
  }

  function localEntry(word) {
    const w = String(word).toLowerCase().trim();
    return window.CONTENT.vocabulary.find(
      (v) => v.en.toLowerCase() === w || v.en.toLowerCase() === "to " + w || (v.fr && v.fr.toLowerCase().split("/").some((p) => p.trim() === w))
    );
  }

  function localCard(w, enWord) {
    if (!w || !w.ipa) return "";
    const syn = (w.syn || []).map((s) => `<button class="btn chip" data-word="${esc(s)}">${esc(s)}</button>`).join(" ");
    const collo = (w.collo || []).map((c) => `<span class="muted">${esc(c)}</span>`).join(" · ");
    return `
      <div class="card course-card">
        <p class="muted small">📚 Vocabulaire du cours · niveau ${esc(w.level)}</p>
        <div class="row-between">
          <div>
            <p class="ipa">${esc(w.ipa)}</p>
            ${w.ex ? `<p class="example">« ${esc(w.ex)} »</p>` : ""}
            ${w.exfr ? `<p class="muted small">${esc(w.exfr)}</p>` : ""}
          </div>
          ${w.ex && window.Speech.supportedSpeak() ? `<button class="btn btn-ico" id="dict-speak-ex" title="Prononcer l'exemple">🔊</button>` : ""}
        </div>
        ${syn ? `<p><strong>Synonymes :</strong> ${syn}</p>` : ""}
        ${collo ? `<p><strong>Collocations :</strong> ${collo}</p>` : ""}
      </div>`;
  }

  function bindLocal(local) {
    const exBtn = el("dict-speak-ex");
    if (exBtn && local && local.ex) exBtn.addEventListener("click", () => window.Speech.speakSmart(local.ex));
  }

  function wrongDirectionCard(word) {
    const other = mode === "en" ? "fr" : "en";
    return `
      <div class="card center">
        <p>😕 Aucun résultat pour « <strong>${esc(word)}</strong> » en mode ${mode === "en" ? "anglais → français" : "français → anglais"}.</p>
        <p class="muted small">C'est peut-être un mot ${mode === "en" ? "français" : "anglais"} — essaie dans l'autre sens :</p>
        <button class="btn" id="dict-switch">Chercher « ${esc(word)} » dans l'autre sens</button>
      </div>`;
  }

  function bindSwitch(word) {
    const btn = el("dict-switch");
    if (!btn) return;
    btn.addEventListener("click", () => {
      mode = mode === "en" ? "fr" : "en";
      renderModes();
      el("dict-input").value = word;
      search(word);
    });
  }

  async function lookup(word) {
    const entry = await fetchJson("https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(word.toLowerCase()));
    const translation = await translate(word, "en|fr");
    if (!entry || !entry.length) {
      if (!translation) return null;
      return { word, fr: translation.main, alternatives: translation.alternatives, phonetic: "", definitions: [], synonyms: [] };
    }
    const first = entry[0];
    const phonetic = first.phonetic || (first.phonetics || []).find((p) => p.text) || {};
    const definitions = [];
    entry.slice(0, 2).forEach((e) => {
      (e.meanings && e.meanings.length ? e.meanings : [{ definitions: e.definitions || [] }]).forEach((m) => {
        (m.definitions || []).slice(0, 2).forEach((d) => {
          definitions.push({ pos: e.partOfSpeech || "", def: d.definition, example: d.example || "" });
        });
      });
    });
    const synonyms = [];
    entry.forEach((e) =>
      (e.meanings || []).forEach((m) => (m.synonyms || []).slice(0, 4).forEach((x) => synonyms.push(x)))
    );
    return {
      word: first.word || word,
      fr: translation ? translation.main : "",
      alternatives: translation ? translation.alternatives : [],
      phonetic: phonetic.text || "",
      definitions: definitions.slice(0, 3),
      synonyms: synonyms.slice(0, 5)
    };
  }

  async function searchEn(word) {
    const entry = await fetchJson("https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(word.toLowerCase()));
    const translation = await translate(word, "en|fr");

    if (!entry || !entry.length) {
      if (translation) return renderSimple({ en: word, fr: translation.main, alternatives: translation.alternatives, note: "Définition indisponible — traduction seulement." });
      el("dict-result").innerHTML = wrongDirectionCard(word);
      bindSwitch(word);
      return;
    }

    const first = entry[0];
    const local = localEntry(word);
    const frMain = (local && local.fr) || (translation ? translation.main : "");
    const phonetic = first.phonetic || (first.phonetics || []).find((p) => p.text) || {};
    window.Speech.lookupAudio(word);
    let audioBtn = `<button class="btn icon" id="dict-speak" title="Prononcer">🔊 Écouter</button>`;
    if (!window.Speech.supportedSpeak()) audioBtn = "";

    const meaningsHtml = entry
      .slice(0, 3)
      .map(
        (e) => `
      <div class="card meaning">
        <p class="pos">${esc(e.partOfSpeech || "")}</p>
        ${(e.meanings && e.meanings.length ? e.meanings : [{ definitions: e.definitions || [] }])
          .map((m) =>
            (m.definitions || []).slice(0, 3).map((d) => `
          <div class="definition">
            <p>${esc(d.definition)}</p>
            ${d.example ? `<p class="example">« ${esc(d.example)} »</p>` : ""}
          </div>`).join("")
          ).join("")}
      </div>`
      )
      .join("");

    const synonyms = [];
    entry.forEach((e) =>
      (e.meanings || []).forEach((m) => {
        (m.synonyms || []).slice(0, 5).forEach((s) => synonyms.push(s));
      })
    );

    const altHtml = translation && translation.alternatives.length
      ? `<div class="card"><p><strong>Autres traductions :</strong> ${translation.alternatives.map((t) => `<button class="btn chip" data-word="${esc(t)}" data-lang="fr">${esc(t)}</button>`).join(" ")}</p></div>`
      : "";

    el("dict-result").innerHTML = `
      <div class="card dict-head">
        <div class="row-between">
          <div>
            <h3 class="dict-word">${esc(first.word)}</h3>
            ${phonetic && phonetic.text ? `<p class="ipa">${esc(phonetic.text)}</p>` : local && local.ipa ? `<p class="ipa">${esc(local.ipa)}</p>` : ""}
            ${frMain ? `<p class="translation">🇫🇷 ${esc(frMain)}</p>` : `<p class="muted small">Traduction indisponible (connexion ?).</p>`}
          </div>
          <div class="col-gap">
            ${audioBtn}
            <button class="btn success small-btn" id="dict-add">＋ Ajouter aux flashcards</button>
          </div>
        </div>
      </div>
      ${localCard(local, first.word)}
      ${meaningsHtml}
      ${altHtml}
      ${synonyms.length ? `<div class="card"><p><strong>Synonymes :</strong> ${synonyms.slice(0, 10).map((s) => `<button class="btn chip" data-word="${esc(s)}">${esc(s)}</button>`).join(" ")}</p></div>` : ""}
      <p class="muted small">Définitions : Free Dictionary API · Traduction : MyMemory. Ajoute des mots inconnus à tes flashcards pour les réviser !</p>`;

    bindActions({ en: first.word, fr: frMain });
    bindLocal(local);
  }

  async function searchFr(word) {
    const translation = await translate(word, "fr|en");
    if (!translation) {
      el("dict-result").innerHTML = wrongDirectionCard(word);
      bindSwitch(word);
      return;
    }

    const local = localEntry(word);
    const enWord = local ? local.en : translation.main.trim().split(/\s+/).slice(0, 3).join(" ");
    const entry = await fetchJson("https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(enWord));
    if (entry && entry.length) window.Speech.lookupAudio(entry[0].word);
    let audioBtn = `<button class="btn icon" id="dict-speak" title="Prononcer">🔊 Écouter</button>`;
    if (!window.Speech.supportedSpeak()) audioBtn = "";

    const phonetic = entry && entry.length ? entry[0].phonetic || (entry[0].phonetics || []).find((p) => p.text) || {} : {};

    const meaningsHtml = !entry || !entry.length
      ? ""
      : entry
          .slice(0, 2)
          .map(
            (e) => `
      <div class="card meaning">
        <p class="pos">${esc(e.partOfSpeech || "")}</p>
        ${(e.meanings || []).slice(0, 2).map((m) =>
          (m.definitions || []).slice(0, 2).map((d) => `
          <div class="definition">
            <p>${esc(d.definition)}</p>
            ${d.example ? `<p class="example">« ${esc(d.example)} »</p>` : ""}
          </div>`).join("")
        ).join("")}
      </div>`
          )
          .join("");

    const altHtml = translation.alternatives.length
      ? `<div class="card"><p><strong>Autres traductions :</strong> ${translation.alternatives.map((t) => `<button class="btn chip" data-word="${esc(t)}" data-lang="en">${esc(t)}</button>`).join(" ")}</p></div>`
      : "";

    el("dict-result").innerHTML = `
      <div class="card dict-head">
        <div class="row-between">
          <div>
            <h3 class="dict-word">${esc(enWord)}</h3>
            ${phonetic && phonetic.text ? `<p class="ipa">${esc(phonetic.text)}</p>` : ""}
            <p class="translation">🇫🇷 ${esc(word)}${translation.alternatives.length ? ` <span class="muted small">· aussi : ${esc(translation.alternatives.slice(0, 3).join(", "))}</span>` : ""}</p>
          </div>
          <div class="col-gap">
            ${audioBtn}
            <button class="btn success small-btn" id="dict-add">＋ Ajouter aux flashcards</button>
          </div>
        </div>
      </div>
      ${localCard(local, enWord)}
      ${meaningsHtml}
      ${altHtml}
      <p class="muted small">Traduction : MyMemory · Définitions : Free Dictionary API. Ajoute le mot à tes flashcards pour le réviser !</p>`;

    bindActions({ en: enWord, fr: word });
    bindLocal(local);
  }

  function renderSimple({ en, fr, alternatives, note }) {
    el("dict-result").innerHTML = `
      <div class="card dict-head">
        <div class="row-between">
          <div>
            <h3 class="dict-word">${esc(en)}</h3>
            <p class="translation">🇫🇷 ${esc(fr)}</p>
            ${note ? `<p class="muted small">${esc(note)}</p>` : ""}
          </div>
          <div class="col-gap">
            <button class="btn success small-btn" id="dict-add">＋ Ajouter aux flashcards</button>
          </div>
        </div>
      </div>
      ${alternatives && alternatives.length ? `<div class="card"><p><strong>Autres traductions :</strong> ${alternatives.map((t) => `<button class="btn chip" data-word="${esc(t)}" data-lang="fr">${esc(t)}</button>`).join(" ")}</p></div>` : ""}`;
    bindActions({ en, fr });
  }

  function wordOfTheDay() {
    const words = window.CONTENT.vocabulary.filter((w) => w.level === window.Storage.load().level);
    if (!words.length) return null;
    const d = window.Storage.today();
    let h = 0;
    for (let i = 0; i < d.length; i++) h = (h * 31 + d.charCodeAt(i)) >>> 0;
    return words[h % words.length];
  }

  function showWordOfDay() {
    const w = wordOfTheDay();
    if (!w) return;
    window.Speech.lookupAudio(w.en);
    el("dict-result").innerHTML = `
      <div class="card dict-wotd">
        <p class="muted small">🌟 Mot du jour</p>
        <div class="row-between">
          <div>
            <h3 class="dict-word">${esc(w.en)}</h3>
            ${w.ipa ? `<p class="ipa">${esc(w.ipa)}</p>` : ""}
            <p class="translation">🇫🇷 ${esc(w.fr)}</p>
            ${w.ex ? `<p class="example">« ${esc(w.ex)} »</p>` : ""}
            ${w.exfr ? `<p class="muted small">${esc(w.exfr)}</p>` : ""}
          </div>
          <div class="col-gap">
            ${window.Speech.supportedSpeak() ? `<button class="btn btn-ico" id="dict-speak" title="Prononcer">🔊</button>` : ""}
            <button class="btn success small-btn" id="dict-add">＋ Ajouter</button>
          </div>
        </div>
      </div>`;
    bindActions({ en: w.en, fr: w.fr });
  }

  function bindActions(pair) {
    const speakBtn = el("dict-speak");
    if (speakBtn) {
      speakBtn.addEventListener("click", () => window.Speech.speakSmart(pair.en));
    }
    const addBtn = el("dict-add");
    if (addBtn) {
      addBtn.addEventListener("click", () => {
        window.Storage.addCustomWord({ en: pair.en, fr: pair.fr });
        addBtn.textContent = "✓ Ajouté !";
        addBtn.disabled = true;
      });
    }
    document.querySelectorAll(".chip").forEach((btn) =>
      btn.addEventListener("click", () => {
        if (btn.dataset.lang && btn.dataset.lang !== mode) {
          mode = btn.dataset.lang;
          renderModes();
          el("dict-input").placeholder = placeholder();
        }
        el("dict-input").value = btn.dataset.word;
        search(btn.dataset.word);
      })
    );
  }

  async function search(word) {
    const area = el("dict-result");
    area.innerHTML = `<div class="card center"><p class="muted">⏳ Recherche de « ${esc(word)} »…</p></div>`;
    if (mode === "en") await searchEn(word);
    else await searchFr(word);
  }

  return { start, search, lookup };
})();
