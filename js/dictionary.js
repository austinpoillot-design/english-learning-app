window.Dictionary = (function () {
  function el(id) {
    return document.getElementById(id);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function start() {
    el("view").innerHTML = `
      <h2>🔎 Dictionnaire</h2>
      <p class="muted">Tape n'importe quel mot anglais : définitions, phonétique, audio de vrais locuteurs, traduction et exemples.</p>
      <form id="dict-form" class="dict-form">
        <input type="text" id="dict-input" class="text-input" placeholder="Rechercher un mot anglais… (ex : achieve, serendipity)" autocomplete="off" />
        <button type="submit" class="btn primary">Rechercher</button>
      </form>
      <div id="dict-result"></div>`;
    el("dict-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const word = el("dict-input").value.trim();
      if (word) search(word);
    });
  }

  async function search(word) {
    const area = el("dict-result");
    area.innerHTML = `<div class="card center"><p class="muted">⏳ Recherche de « ${esc(word)} »…</p></div>`;

    let entry = null;
    let translation = null;
    try {
      const res = await fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(word.toLowerCase()));
      entry = res.ok ? await res.json() : null;
    } catch (e) {
      entry = null;
    }
    try {
      const res = await fetch("https://api.mymemory.translated.net/get?q=" + encodeURIComponent(word.toLowerCase()) + "&langpair=en|fr");
      if (res.ok) {
        const data = await res.json();
        if (data && data.responseData && data.responseData.translatedText) {
          translation = data.responseData.translatedText;
        }
      }
    } catch (e) {
      translation = null;
    }

    if (!entry || !entry.length) {
      area.innerHTML = `
        <div class="card center">
          <p>😕 Aucune définition trouvée pour « <strong>${esc(word)}</strong> ».</p>
          <p class="muted small">Vérifie l'orthographe (et essaie la forme de base : « ran » → « run »).</p>
        </div>`;
      return;
    }

    const first = entry[0];
    const phonetic = first.phonetic || (first.phonetics || []).find((p) => p.text) || {};
    const audioUrl = await window.Speech.lookupAudio(word);
    let audioBtn = `<button class="btn icon" id="dict-speak" title="Prononcer">🔊 Écouter</button>`;
    if (!audioUrl && !window.Speech.supportedSpeak()) {
      audioBtn = "";
    }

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

    area.innerHTML = `
      <div class="card dict-head">
        <div class="row-between">
          <div>
            <h3 class="dict-word">${esc(first.word)}</h3>
            ${phonetic && phonetic.text ? `<p class="ipa">${esc(phonetic.text)}</p>` : ""}
            ${translation ? `<p class="translation">🇫🇷 ${esc(translation)}</p>` : `<p class="muted small">Traduction indisponible (connexion ?).</p>`}
          </div>
          <div class="col-gap">
            ${audioBtn}
            <button class="btn success small-btn" id="dict-add">＋ Ajouter aux flashcards</button>
          </div>
        </div>
      </div>
      ${meaningsHtml}
      ${synonyms.length ? `<div class="card"><p><strong>Synonymes :</strong> ${synonyms.slice(0, 10).map((s) => `<button class="btn chip" data-word="${esc(s)}">${esc(s)}</button>`).join(" ")}</p></div>` : ""}
      <p class="muted small">Définitions : Free Dictionary API · Traduction : MyMemory. Ajoute des mots inconnus à tes flashcards pour les réviser !</p>`;

    const speakBtn = el("dict-speak");
    if (speakBtn) {
      speakBtn.addEventListener("click", () => {
        if (audioUrl) {
          const audio = new Audio(audioUrl);
          audio.play().catch(() => window.Speech.speak(first.word));
        } else {
          window.Speech.speak(first.word);
        }
      });
    }
    el("dict-add").addEventListener("click", () => {
      window.Storage.addCustomWord({ en: first.word, fr: translation || "" });
      el("dict-add").textContent = "✓ Ajouté !";
      el("dict-add").disabled = true;
    });
    document.querySelectorAll(".chip").forEach((btn) =>
      btn.addEventListener("click", () => {
        el("dict-input").value = btn.dataset.word;
        search(btn.dataset.word);
      })
    );
  }

  return { start, search };
})();
