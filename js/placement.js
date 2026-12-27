window.Placement = (function () {
  const START = 2;
  const MAX_ASKED = 10;

  const QUESTIONS = [
    { q: "___ your name?", options: ["What's", "What", "How's"], answer: "What's" },
    { q: "They ___ my friends.", options: ["is", "am", "are"], answer: "are" },
    { q: "Yesterday, I ___ to the cinema.", options: ["go", "went", "gone"], answer: "went" },
    { q: "How ___ sugar do you want?", options: ["much", "many", "lot"], answer: "much" },
    { q: "I have lived here ___ 2019.", options: ["since", "for", "during"], answer: "since" },
    { q: "If it rains, we ___ inside.", options: ["stay", "will stay", "stayed"], answer: "will stay" },
    { q: "The book ___ I read was great.", options: ["who", "which", "where"], answer: "which" },
    { q: "If I ___ earlier, I wouldn't have missed the train.", options: ["left", "had left", "would leave"], answer: "had left" },
    { q: "The report ___ by the committee last week.", options: ["approved", "was approved", "has approved"], answer: "was approved" },
    { q: "I look forward ___ from you.", options: ["to hearing", "hearing", "to hear"], answer: "to hearing" },
    { q: "Rarely ___ such dedication.", options: ["I have seen", "have I seen", "I saw"], answer: "have I seen" },
    { q: "The scheme was ambitious; its execution, ___, was flawed.", options: ["moreover", "however", "although"], answer: "however" }
  ];

  const RESULTS = {
    A1: "On commence par les bases — en douceur.",
    A2: "Les bases sont là. On attaque le quotidien.",
    B1: "Bon niveau ! On approfondit les structures.",
    B2: "Solide. On travaille le style et la nuance.",
    C1: "Excellent. Place à la finesse : emphase, registres, nuance."
  };

  function esc(s) {
    return String(s).replace(/[&<>\"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function levelFromPos(pos) {
    return pos < 2.4 ? "A1" : pos < 4.8 ? "A2" : pos < 7.2 ? "B1" : pos < 9.6 ? "B2" : "C1";
  }

  function start(container, onDone, opts) {
    opts = opts || {};
    let pos = START;
    let asked = 0;
    let lastIdx = -1;

    function renderQ() {
      let idx = Math.max(0, Math.min(11, Math.round(pos)));
      if (idx === lastIdx) idx = idx > 0 ? idx - 1 : idx + 1;
      lastIdx = idx;
      const q = QUESTIONS[idx];
      container.innerHTML = `
        <div class="progress-line slim"><div class="progress-fill" style="width:${(asked / MAX_ASKED) * 100}%"></div></div>
        <p class="muted small">Question ${asked + 1} · ${asked + 1}/${MAX_ASKED}</p>
        <p class="ob-q">${esc(q.q)}</p>
        <div class="options">
          ${q.options.map((o) => `<button class="btn option" data-o="${esc(o)}">${esc(o)}</button>`).join("")}
        </div>`;
      container.querySelectorAll(".option").forEach((btn) =>
        btn.addEventListener("click", () => {
          container.querySelectorAll(".option").forEach((b) => { b.disabled = true; b.classList.remove("selected"); });
          btn.classList.add("selected");
          const ok = btn.dataset.o === q.answer;
          setTimeout(() => {
            asked++;
            pos = Math.max(0, Math.min(11, pos + (ok ? 1.3 : -1.3)));
            const finished = asked >= MAX_ASKED || (asked >= 6 && (pos >= 11 || pos <= 0.45));
            if (finished) finish();
            else renderQ();
          }, 320);
        })
      );
    }

    function finish() {
      const lvl = levelFromPos(pos);
      container.innerHTML = `
        <div class="card center ob-test-card">
          <p class="muted small">D'après tes réponses :</p>
          <p class="ob-result">${lvl}</p>
          <p class="muted">${esc(RESULTS[lvl])}</p>
          <p class="muted small" style="margin-top:8px">Modifiable à tout moment dans le profil.</p>
        </div>
        <div class="row-center" style="margin-top:14px">
          <button class="btn primary pl-done">${esc(opts.doneLabel || "C'est parti ✨")}</button>
        </div>`;
      container.querySelector(".pl-done").addEventListener("click", () => onDone(lvl));
    }

    renderQ();
  }

  return { start, levelFromPos };
})();
