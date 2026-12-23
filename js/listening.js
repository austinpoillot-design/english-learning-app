window.Listening = (function () {
  let pool = [];
  let index = 0;
  let mode = "listen";
  let recognition = null;
  let speaking = false;

  function el(id) {
    return document.getElementById(id);
  }

  function esc(s) {
    return String(s).replace(/[&<>\"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function start(level, chosenMode) {
    mode = chosenMode || "listen";
    pool = window.CONTENT.listening.filter((s) => s.level === level && (mode !== "speak" || s.type !== "dialogue"));
    index = 0;
    if (!pool.length) {
      el("view").innerHTML = "<p class='muted'>Pas encore de contenu pour ce niveau.</p>";
      return;
    }
    render();
  }

  function isDialogue(item) {
    return item && item.type === "dialogue";
  }

  function label() {
    return isDialogue(pool[index]) ? "Dialogue" : "Phrase";
  }

  function nextLabel() {
    return isDialogue(pool[index]) ? "Dialogue suivant →" : "Phrase suivante →";
  }

  function stopSpeech() {
    speaking = false;
    if (window.Speech && window.Speech.stop) window.Speech.stop();
  }

  function playDialogue(item, rate, btn) {
    let i = 0;
    speaking = true;
    if (btn) {
      btn.disabled = true;
      btn.textContent = "🔊 Lecture en cours…";
    }
    function next() {
      if (!speaking) {
        if (btn) {
          btn.disabled = false;
          btn.textContent = "▶ Jouer le dialogue";
        }
        return;
      }
      if (i >= item.lines.length) {
        speaking = false;
        if (btn) {
          btn.disabled = false;
          btn.textContent = "▶ Rejouer le dialogue";
        }
        return;
      }
      const line = item.lines[i];
      if (btn) btn.textContent = `🔊 ${line.sp}…`;
      window.Speech.speak(line.en, () => {
        i++;
        setTimeout(next, 350);
      }, rate);
    }
    next();
  }

  function render() {
    const item = pool[index];
    const canRecognize = window.Speech.supportedRecognize();
    const dlg = isDialogue(item);
    const kind = dlg ? "Dialogue" : "Phrase";
    let body = "";

    if (dlg && mode === "listen") {
      const lines = item.lines
        .map((l) => `<p class="ls-line"><strong>${esc(l.sp)}.</strong> ${esc(l.en)} <span class="muted small">— ${esc(l.fr)}</span></p>`)
        .join("");
      body = `
        <p class="muted small">Écoute le dialogue « ${esc(item.title)} » puis révèle la transcription.</p>
        <div class="card center">
          <h3>${esc(item.title)}</h3>
          <p class="big" id="ls-hidden">🎧Écoute active…</p>
          <div class="row-center">
            <button class="btn primary" id="ls-play">▶ Jouer le dialogue</button>
            <button class="btn" id="ls-slow">🐢 Plus lentement</button>
            <button class="btn" id="ls-reveal">Révéler la transcription</button>
          </div>
        </div>
        <div id="ls-transcript" class="card" style="display:none">
          <p class="muted small">Transcription</p>
          ${lines}
        </div>`;
    } else if (mode === "listen") {
      body = `
        <p class="muted small">Écoute puis révèle le texte pour vérifier ta compréhension.</p>
        <div class="card center">
          <p class="big" id="ls-hidden">🎧Écoute active…</p>
          <div class="row-center">
            <button class="btn primary" id="ls-play">▶ Écouter</button>
            <button class="btn" id="ls-slow">🐢 Plus lentement</button>
            <button class="btn" id="ls-reveal">Révéler le texte</button>
          </div>
        </div>`;
    } else {
      body = `
        <p class="muted small">Lis la phrase à voix haute. L'app mesure ta prononciation${canRecognize ? "" : " (micro non supporté par ce navigateur — compare à l'audio)"}.</p>
        <div class="card center">
          <p class="big">"${esc(item.sentence)}"</p>
          <p class="muted">${esc(item.fr)}</p>
          <div class="row-center">
            <button class="btn primary" id="ls-model">🔊 Écouter le modèle</button>
            <button class="btn success" id="ls-mic" ${canRecognize ? "" : "disabled"}>🎤 Enregistrer ma voix</button>
          </div>
          <div id="ls-score"></div>
        </div>`;
    }

    el("view").innerHTML = `
      <div class="progress-line"><div class="progress-fill" style="width:${(index / pool.length) * 100}%"></div></div>
      <p class="muted small">${kind} ${index + 1}/${pool.length}</p>
      ${body}
      <div id="ls-next"></div>`;

    if (mode === "listen") {
      if (dlg) {
        el("ls-play").addEventListener("click", () => {
          stopSpeech();
          playDialogue(item, 1, el("ls-play"));
        });
        el("ls-slow").addEventListener("click", () => {
          stopSpeech();
          playDialogue(item, 0.55, el("ls-play"));
        });
        el("ls-reveal").addEventListener("click", () => {
          stopSpeech();
          el("ls-hidden").style.display = "none";
          el("ls-transcript").style.display = "";
          el("ls-reveal").disabled = true;
          window.Storage.addXp(8);
          window.Storage.addStat("listening");
          window.App.refreshHeader();
          nextButton();
        });
      } else {
        el("ls-play").addEventListener("click", () => window.Speech.speak(item.sentence));
        el("ls-slow").addEventListener("click", () => window.Speech.speak(item.sentence, null, 0.55));
        el("ls-reveal").addEventListener("click", () => {
          el("ls-hidden").outerHTML = `
          <div>
            <p class="big">${esc(item.sentence)}</p>
            <p class="muted">${esc(item.fr)}</p>
          </div>`;
          el("ls-reveal").disabled = true;
          window.Storage.addXp(5);
          window.Storage.addStat("listening");
          window.App.refreshHeader();
          nextButton();
        });
      }
    } else {
      el("ls-model").addEventListener("click", () => window.Speech.speak(item.sentence));
      if (canRecognize) {
        el("ls-mic").addEventListener("click", () => {
          el("ls-score").innerHTML = "<p class='muted'>🎤 J'écoute…</p>";
          recognition = window.Speech.recognize(
            (transcript) => {
              const sim = window.Speech.similarity(transcript, item.sentence);
              const pct = Math.round(sim * 100);
              const verdict = pct >= 85 ? "Excellent !" : pct >= 60 ? "Pas mal, continue !" : "Réessaie en articulant.";
              el("ls-score").innerHTML = `
                <div class="feedback ${pct >= 60 ? "good" : "bad"}">
                  <p>Ta prononciation : <strong>${pct}%</strong> — ${verdict}</p>
                  <p class="muted">Entendu : « ${esc(transcript)} »</p>
                </div>`;
              if (pct < 80) {
                window.Storage.recordMistake("prononciation", item.sentence);
              }
              window.Storage.addXp(pct >= 60 ? 8 : 3);
              window.Storage.addStat("listening");
              window.App.refreshHeader();
              nextButton();
            },
            (err) => {
              el("ls-score").innerHTML = `<p class="feedback bad">Micro indisponible (${esc(err)}). Vérifie les autorisations.</p>`;
            }
          );
        });
      }
    }
  }

  function nextButton() {
    el("ls-next").innerHTML = `<div class="row-center"><button class="btn primary" id="ls-next-btn">${
      index + 1 < pool.length ? nextLabel() : "Terminer"
    }</button></div>`;
    el("ls-next-btn").addEventListener("click", () => {
      stopSpeech();
      index++;
      if (index < pool.length) render();
      else
        el("view").innerHTML = `
          <div class="card center">
            <h3>Séance terminée 🎧</h3>
            <p class="muted">Tu as travaillé ${pool.length} éléments. Reviens demain pour entretenir ta série !</p>
          </div>`;
    });
  }

  return { start };
})();
