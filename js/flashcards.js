window.Flashcards = (function () {
  let deck = [];
  let index = 0;
  let revealed = false;

  function el(id) {
    return document.getElementById(id);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function buildDeck(level) {
    const today = window.Storage.today();
    const base = window.CONTENT.vocabulary
      .filter((w) => w.level === level)
      .concat(window.Storage.getCustomWords());
    return base
      .filter((w) => {
        const card = window.Storage.getSrsCard(w.en);
        return card.due <= today;
      })
      .sort((a, b) => window.Storage.getSrsCard(a.en).due - window.Storage.getSrsCard(b.en).due);
  }

  function start(level) {
    deck = buildDeck(level);
    index = 0;
    if (!deck.length) {
      el("flashcard-area").innerHTML = `
        <div class="card center">
          <h3>Aucune carte à réviser 🎉</h3>
          <p class="muted">Toutes les cartes de ce niveau sont à jour. Reviens demain, ou révise un autre niveau.</p>
        </div>`;
      return;
    }
    revealed = false;
    render();
  }

  function render() {
    const word = deck[index];
    const card = window.Storage.getSrsCard(word.en);
    el("flashcard-area").innerHTML = `
      <div class="progress-line"><div class="progress-fill" style="width:${(index / deck.length) * 100}%"></div></div>
      <p class="muted small">Carte ${index + 1}/${deck.length} · Boîte SRS ${card.box}/5</p>
      <div class="flashcard ${revealed ? "revealed" : ""}" id="flashcard">
        <p class="fc-en">${esc(word.en)}</p>
        ${revealed ? `<p class="fc-fr">${esc(word.fr)}</p>` : `<p class="fc-hint muted">Clique la carte ou le bouton pour révéler</p>`}
      </div>
      <div class="row-center">
        <button class="btn icon" id="fc-speak" title="Écouter">🔊</button>
        ${revealed
          ? `<button class="btn danger" id="fc-no">✗ Je ne savais pas</button>
             <button class="btn success" id="fc-yes">✓ Je savais</button>`
          : `<button class="btn primary" id="fc-reveal">Révéler la traduction</button>`}
      </div>
      <p class="muted small center" id="fc-progress-note">${deck.length - index} carte(s) restante(s) aujourd'hui</p>`;

    el("flashcard").addEventListener("click", () => {
      if (!revealed) {
        revealed = true;
        render();
      }
    });
    el("fc-speak").addEventListener("click", () => window.Speech.speakSmart(word.en));
    if (revealed) {
      el("fc-yes").addEventListener("click", () => grade(true));
      el("fc-no").addEventListener("click", () => grade(false));
    } else {
      el("fc-reveal").addEventListener("click", () => {
        revealed = true;
        render();
      });
    }
  }

  function grade(remembered) {
    window.Storage.updateSrsCard(deck[index].en, remembered);
    window.Storage.addXp(remembered ? 5 : 2);
    window.Storage.addStat("flashcards");
    index++;
    if (index < deck.length) {
      revealed = false;
      render();
      window.App.refreshHeader();
    } else {
      window.Storage.addXp(10);
      window.App.refreshHeader();
      el("flashcard-area").innerHTML = `
        <div class="card center">
          <h3>Séance terminée 💪</h3>
          <p class="muted">${deck.length} cartes révisées. Les cartes oubliées reviendront demain.</p>
        </div>`;
    }
  }

  return { start };
})();
