window.Reading = (function () {
  function el(id) {
    return document.getElementById(id);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function textsFor(level) {
    return window.CONTENT.reading.filter((t) => t.level === level);
  }

  function start(level) {
    const texts = textsFor(level);
    if (!texts.length) {
      el("view").innerHTML = `
        <h2>📖 Lecture</h2>
        <div class="card center">
          <h3>Pas encore de texte pour le niveau ${level}</h3>
          <p class="muted">Les lectures pour ce niveau arrivent bientôt. En attendant, essaie les quiz, la grammaire ou les dictées !</p>
        </div>`;
      return;
    }
    document.body.style.removeProperty("--rd-bg");
    el("view").innerHTML = `
      <h2>📖 Lecture</h2>
      <p class="muted">Lis le texte, puis réponds aux questions de compréhension. Clique sur un mot pour le chercher dans le dictionnaire.</p>
      <div class="lesson-list">
        ${texts
          .map(
            (t, i) => `
          <button class="card lesson-card" data-i="${i}">
            <span class="lesson-title">📄 ${esc(t.title)}</span>
            <span class="muted small">${t.questions.length} questions · niveau ${t.level}</span>
          </button>`
          )
          .join("")}
      </div>`;
    document.querySelectorAll(".lesson-card").forEach((btn) =>
      btn.addEventListener("click", () => renderText(texts[Number(btn.dataset.i)], texts))
    );
  }

  const SCENES = {
    "My Day with Oscar": { s1: "#BFE8D9", s2: "#EAF8F0", ac: "#45C98B", mood: "#45C98B" },
    "A Trip to Brighton": { s1: "#8FC6F0", s2: "#EAF6FF", ac: "#2EC4B6", mood: "#FFCB1F" },
    "The Rise of Remote Work": { s1: "#5B7FF2", s2: "#232F6E", ac: "#5B7FF2", mood: "#5B7FF2" },
    "The Paradox of Choice": { s1: "#2EC4B6", s2: "#FDFBF5", ac: "#2EC4B6", mood: "#2EC4B6" },
    "The Economy of Attention": { s1: "#0C0C24", s2: "#4A4A85", ac: "#F26B93", mood: "#F26B93" },
    "The Red Suitcase": { s1: "#FFD9A0", s2: "#FFF3E0", ac: "#F5882E", mood: "#F5882E" },
    "The Night Bus": { s1: "#0A102E", s2: "#2A3A66", ac: "#FFCB1F", mood: "#2438B8" },
    "The Lighthouse Message": { s1: "#0D1140", s2: "#4A4390", ac: "#FFCB1F", mood: "#6A5CA8" },
    "The Museum of Lost Things": { s1: "#C9A97A", s2: "#F2E8D5", ac: "#C4314B", mood: "#C9A97A" },
    "The Weather Forecaster": { s1: "#7FA6C9", s2: "#D6E6F2", ac: "#2438B8", mood: "#4A7FB5" },
    "The Cat Next Door": { s1: "#4A3876", s2: "#F2B879", ac: "#F5882E", mood: "#8A6AB8" },
    "The Wrong Number": { s1: "#7FB2E8", s2: "#EAF4FF", ac: "#D64545", mood: "#7FB2E8" },
    "Room 214": { s1: "#101A38", s2: "#31427A", ac: "#9CCBF2", mood: "#1A2850" },
    "The Interpreter": { s1: "#8FC6F0", s2: "#E8F4E0", ac: "#45C98B", mood: "#6FA886" },
    "The Unfinished Game": { s1: "#8A6A42", s2: "#F2E4C8", ac: "#2438B8", mood: "#8A6A42" }
  };

  const FALLBACK_SCENE = { s1: "#CBB3E6", s2: "#F7F1E5", ac: "#2438B8", mood: "#CBB3E6" };

  function heroSvg(key) {
    const t = SCENES[key] || FALLBACK_SCENE;
    const gid = "rdg-" + key.toLowerCase().replace(/[^a-z]/g, "") + Math.floor(Math.random() * 1000);
    let art = "";
    if (key === "The Red Suitcase") {
      art = `<g data-depth="0.1">
        <circle cx="330" cy="42" r="20" fill="#FFCB1F" class="rd-pulse"/>
        <g class="rd-drift" fill="#FFFFFF" opacity="0.9"><ellipse cx="80" cy="44" rx="34" ry="12"/><ellipse cx="106" cy="38" rx="22" ry="10"/></g>
        <g class="rd-drift" fill="#FFFFFF" opacity="0.7" style="animation-delay:-6s"><ellipse cx="210" cy="26" rx="26" ry="9"/></g>
        <g class="rd-bird" stroke="#5A4632" stroke-width="2" fill="none"><path d="M40 66 q6 -7 12 0 M58 58 q6 -7 12 0"/><path d="M96 74 q6 -7 12 0" opacity="0.6"/></g>
      </g>
      <g data-depth="0.32">
        <rect x="34" y="96" width="12" height="52" fill="#8A6A42"/>
        <circle cx="40" cy="92" r="15" fill="#F7F1E5" stroke="#161616" stroke-width="3"/>
        <line x1="40" y1="92" x2="40" y2="83" stroke="#161616" stroke-width="2.5"/><line x1="40" y1="92" x2="47" y2="95" stroke="#161616" stroke-width="2.5"/>
        <g transform="translate(246 93) scale(1.25) translate(-246 -93)"><g class="rd-train">
          <rect x="120" y="66" width="252" height="52" rx="12" fill="#F26B93"/>
          <rect x="120" y="66" width="252" height="10" rx="5" fill="#E05A82"/>
          <rect x="136" y="80" width="36" height="24" rx="5" fill="#BFE3F7"/><rect x="182" y="80" width="36" height="24" rx="5" fill="#BFE3F7"/><rect x="228" y="80" width="36" height="24" rx="5" fill="#BFE3F7"/><rect x="274" y="80" width="36" height="24" rx="5" fill="#BFE3F7"/>
          <rect x="322" y="80" width="16" height="36" rx="4" fill="#2438B8"/>
          <circle cx="164" cy="120" r="9" fill="#161616"/><circle cx="308" cy="120" r="9" fill="#161616"/>
          <circle cx="136" cy="112" r="5" fill="#FFF3B0" class="rd-glow"/></g>
        </g>
      </g>
      <g data-depth="0.6">
        <rect x="0" y="138" width="400" height="62" fill="#C58A4B"/>
        <rect x="0" y="138" width="400" height="7" fill="#A87448"/>
        <line x1="20" y1="158" x2="380" y2="158" stroke="#B58356" stroke-width="3" stroke-dasharray="18 22"/>
        <ellipse cx="300" cy="150" rx="46" ry="7" fill="#00000022"/>
        <rect x="272" y="106" width="56" height="36" rx="10" fill="#D64545"/>
        <rect x="290" y="97" width="20" height="10" rx="5" fill="#8E2B2B"/>
        <rect x="286" y="116" width="28" height="6" rx="3" fill="#8E2B2B"/>
        <g class="rd-float"><rect x="80" y="150" width="26" height="16" rx="3" fill="#F7F1E5" transform="rotate(-8 93 158)"/><line x1="85" y1="155" x2="101" y2="152" stroke="#C4314B" stroke-width="2"/></g>
        <rect x="34" y="146" width="44" height="10" rx="4" fill="#8A6A42"/><rect x="38" y="156" width="6" height="14" fill="#8A6A42"/><rect x="68" y="156" width="6" height="14" fill="#8A6A42"/>
      </g>`;
    } else if (key === "The Night Bus") {
      art = `<g data-depth="0.08">
        <circle cx="322" cy="42" r="26" fill="#F7F1E5" opacity="0.14"/>
        <circle cx="322" cy="42" r="15" fill="#F7F1E5" opacity="0.9"/>
        <g class="rd-star" fill="#F7F1E5"><circle cx="50" cy="30" r="1.8"/><circle cx="120" cy="22" r="1.4"/><circle cx="190" cy="34" r="1.8"/><circle cx="250" cy="20" r="1.4"/><circle cx="60" cy="58" r="1.3"/><circle cx="370" cy="70" r="1.6"/></g>
      </g>
      <g data-depth="0.22" fill="#0A1128">
        <rect x="10" y="86" width="60" height="70"/><rect x="82" y="66" width="52" height="90"/><rect x="300" y="80" width="66" height="76"/>
        <rect x="20" y="98" width="12" height="14" fill="#FFCB1F" opacity="0.5"/><rect x="42" y="98" width="12" height="14" fill="#FFCB1F" opacity="0.3"/><rect x="92" y="78" width="12" height="14" fill="#FFCB1F" opacity="0.45"/><rect x="116" y="78" width="12" height="14" fill="#FFCB1F" opacity="0.25"/><rect x="310" y="92" width="13" height="14" fill="#FFCB1F" opacity="0.4"/><rect x="336" y="92" width="13" height="14" fill="#FFCB1F" opacity="0.55"/>
      </g>
      <g data-depth="0.3">
        <rect x="168" y="104" width="8" height="56" fill="#0A1128"/>
        <circle cx="172" cy="100" r="9" fill="#FFF3B0" class="rd-glow"/>
        <polygon points="172,102 210,116 210,140 172,112" fill="#FFF3B0" opacity="0.22"/>
      </g>
      <g class="rd-rain" data-depth="0.14" stroke="#9CCBF2" stroke-width="2" stroke-linecap="round">
        <line x1="40" y1="30" x2="35" y2="44"/><line x1="110" y1="44" x2="105" y2="58"/><line x1="180" y1="24" x2="175" y2="38"/><line x1="250" y1="40" x2="245" y2="54"/><line x1="320" y1="60" x2="315" y2="74"/><line x1="70" y1="70" x2="65" y2="84"/><line x1="290" y1="20" x2="285" y2="34"/><line x1="20" y1="52" x2="15" y2="66"/><line x1="150" y1="58" x2="145" y2="72"/><line x1="360" y1="34" x2="355" y2="48"/><line x1="215" y1="66" x2="210" y2="80"/><line x1="95" y1="16" x2="90" y2="30"/>
      </g>
      <g data-depth="0.55">
        <rect x="0" y="152" width="400" height="48" fill="#0C1128"/>
        <ellipse cx="130" cy="176" rx="30" ry="5" fill="#2A3A66" opacity="0.8"/>
        <ellipse cx="300" cy="186" rx="36" ry="6" fill="#2A3A66" opacity="0.6"/>
        <g transform="translate(202 114) scale(1.22) translate(-202 -114)"><g class="rd-float">
          <rect x="112" y="82" width="180" height="62" rx="12" fill="#3E6B4F"/>
          <rect x="112" y="82" width="180" height="9" rx="4" fill="#2C4A38"/>
          <rect x="126" y="94" width="28" height="21" rx="4" fill="#FFCB1F" class="rd-glow"/><rect x="162" y="94" width="28" height="21" rx="4" fill="#FFCB1F" class="rd-glow"/><rect x="198" y="94" width="28" height="21" rx="4" fill="#FFCB1F" class="rd-glow"/><rect x="234" y="94" width="28" height="21" rx="4" fill="#FFCB1F" class="rd-glow"/>
          <rect x="268" y="94" width="20" height="48" rx="4" fill="#2C4A38"/>
          <circle cx="140" cy="146" r="9" fill="#161616"/><circle cx="256" cy="146" r="9" fill="#161616"/>
          <polygon points="112,128 76,140 76,156 112,140" fill="#FFF3B0" opacity="0.3"/></g>
        </g>
      </g>`;
    } else if (key === "The Lighthouse Message") {
      art = `<g data-depth="0.06">
        <g class="rd-star" fill="#F7F1E5"><circle cx="30" cy="26" r="2"/><circle cx="80" cy="44" r="1.5"/><circle cx="140" cy="20" r="2"/><circle cx="200" cy="36" r="1.5"/><circle cx="260" cy="22" r="2"/><circle cx="320" cy="46" r="1.5"/><circle cx="376" cy="28" r="2"/><circle cx="55" cy="70" r="1.3"/><circle cx="176" cy="56" r="1.3"/><circle cx="296" cy="66" r="1.4"/></g>
        <circle cx="352" cy="30" r="12" fill="#F7F1E5" opacity="0.85"/>
      </g>
      <g data-depth="0.18" class="rd-beam"><polygon points="192,80 400,30 400,132" fill="#FFCB1F" opacity="0.5"/></g>
      <g data-depth="0.3" fill="#FFFFFF" opacity="0.35"><ellipse cx="80" cy="88" rx="36" ry="11"/><ellipse cx="104" cy="82" rx="22" ry="9"/></g>
      <g data-depth="0.45">
        <path d="M0 168 Q100 152 200 164 T400 158 V200 H0 Z" fill="#1B2C5C"/>
        <path d="M0 178 Q100 164 200 174 T400 168" fill="none" stroke="#4A5FA8" stroke-width="3" class="rd-wave"/>
        <path d="M60 186 Q160 176 260 184" fill="none" stroke="#4A5FA8" stroke-width="2" opacity="0.6" class="rd-wave2"/>
      </g>
      <g data-depth="0.6">
        <ellipse cx="190" cy="173" rx="48" ry="12" fill="#101A38"/>
        <polygon points="166,172 214,172 205,82 175,82" fill="#F7F1E5"/>
        <rect x="172" y="100" width="36" height="17" fill="#D64545"/><rect x="170" y="132" width="42" height="17" fill="#D64545"/>
        <rect x="177" y="64" width="26" height="18" rx="4" fill="#2438B8"/>
        <circle cx="190" cy="73" r="7" fill="#FFCB1F" class="rd-glow"/>
        <rect x="166" y="55" width="48" height="9" rx="4.5" fill="#D64545"/>
        <g class="rd-float" style="animation-delay:-1.5s">
          <path d="M300 176 L300 152 L316 162 Z" fill="#F7F1E5"/>
          <path d="M298 176 L298 158 L288 166 Z" fill="#CBB3E6"/>
          <path d="M282 180 Q300 172 320 180 L316 186 L286 186 Z" fill="#8A6A42"/>
        </g>
      </g>`;
    } else if (key === "The Museum of Lost Things") {
      art = `<g data-depth="0.1">
        <line x1="200" y1="0" x2="200" y2="34" stroke="#6A5232" stroke-width="3"/>
        <path d="M176 34 L224 34 L216 52 L184 52 Z" fill="#FFCB1F" opacity="0.35" class="rd-glow"/>
        <circle cx="200" cy="40" r="8" fill="#FFF3B0" class="rd-glow"/>
      </g>
      <g class="rd-dust" data-depth="0.15" fill="#FFF3B0"><circle cx="120" cy="80" r="1.6"/><circle cx="260" cy="64" r="1.4"/><circle cx="320" cy="96" r="1.6"/><circle cx="70" cy="120" r="1.4"/><circle cx="180" cy="110" r="1.3"/></g>
      <g data-depth="0.32">
        <rect x="36" y="108" width="328" height="9" rx="4" fill="#8A6A42"/>
        <rect x="36" y="164" width="328" height="9" rx="4" fill="#8A6A42"/>
        <rect x="42" y="117" width="6" height="47" fill="#7A5C38"/><rect x="352" y="117" width="6" height="47" fill="#7A5C38"/>
      </g>
      <g transform="translate(200 130) scale(1.14) translate(-200 -130)"><g data-depth="0.55">
        <path d="M96 108 Q96 76 122 76 Q148 76 148 108 Z" fill="#2438B8"/>
        <rect x="119" y="76" width="6" height="30" fill="#161616"/>
        <path d="M122 108 Q131 122 122 132 Q113 122 122 108" fill="none" stroke="#8A6A42" stroke-width="4"/>
        <rect x="196" y="120" width="46" height="36" rx="4" fill="#4A7FB5"/>
        <rect x="196" y="120" width="46" height="36" rx="4" fill="none" stroke="#2C5A8A" stroke-width="2.5"/>
        <line x1="205" y1="132" x2="233" y2="132" stroke="#D9E8F5" stroke-width="2.5"/><line x1="205" y1="140" x2="228" y2="140" stroke="#D9E8F5" stroke-width="2.5"/><line x1="205" y1="148" x2="222" y2="148" stroke="#D9E8F5" stroke-width="2.5"/>
        <g class="rd-float" style="animation-delay:-1s">
          <rect x="268" y="88" width="38" height="20" rx="3" fill="#F7F1E5" stroke="#8A6A42" stroke-width="2.5" transform="rotate(-4 287 98)"/>
          <path d="M278 96 q9 -7 18 0" stroke="#C4314B" stroke-width="2" fill="none" transform="rotate(-4 287 98)"/>
        </g>
        <circle cx="320" cy="98" r="13" fill="#BFE3F7" stroke="#8A6A42" stroke-width="2.5"/>
        <rect x="314" y="108" width="12" height="6" rx="2" fill="#8A6A42"/>
        <circle cx="316" cy="94" r="2.5" fill="#F26B93"/><circle cx="325" cy="97" r="2" fill="#45C98B"/>
        <rect x="60" y="132" width="40" height="32" rx="3" fill="#F5882E"/><rect x="60" y="138" width="40" height="5" fill="#D6711F"/><rect x="60" y="150" width="40" height="5" fill="#D6711F"/>
        <circle cx="252" cy="158" r="9" fill="#CBB3E6"/><circle cx="246" cy="152" r="6" fill="#CBB3E6"/><circle cx="258" cy="152" r="6" fill="#CBB3E6"/>
        <circle cx="243" cy="153" r="1.5" fill="#161616"/><circle cx="251" cy="153" r="1.5" fill="#161616"/></g>
      </g>`;
    } else if (key === "The Weather Forecaster") {
      art = `<g data-depth="0.1">
        <circle cx="296" cy="52" r="24" fill="#FFCB1F" class="rd-pulse"/>
        <g class="rd-drift" fill="#FFFFFF" opacity="0.8"><ellipse cx="330" cy="26" rx="24" ry="9"/></g>
      </g>
      <g transform="translate(122 70) scale(1.2) translate(-122 -70)"><g data-depth="0.3">
        <ellipse cx="118" cy="72" rx="58" ry="24" fill="#FFFFFF" opacity="0.97"/>
        <ellipse cx="166" cy="62" rx="38" ry="19" fill="#FFFFFF" opacity="0.97"/>
        <ellipse cx="74" cy="64" rx="30" ry="16" fill="#EDF2F7" opacity="0.97"/>
        <ellipse cx="140" cy="52" rx="24" ry="13" fill="#FFFFFF"/></g>
      </g>
      <polygon points="128,104 142,104 132,120 146,118 118,146 128,126 116,128" fill="#FFCB1F" class="rd-lightning"/>
      <g class="rd-rain" data-depth="0.45" stroke="#4A7FB5" stroke-width="2.5" stroke-linecap="round">
        <line x1="86" y1="98" x2="81" y2="112"/><line x1="116" y1="102" x2="111" y2="116"/><line x1="150" y1="98" x2="145" y2="112"/><line x1="180" y1="102" x2="175" y2="116"/><line x1="66" y1="118" x2="61" y2="132"/><line x1="98" y1="122" x2="93" y2="136"/><line x1="134" y1="124" x2="129" y2="138"/><line x1="166" y1="120" x2="161" y2="134"/>
      </g>
      <g data-depth="0.6">
        <path d="M0 178 Q120 166 240 176 T400 172 V200 H0 Z" fill="#5E86AB"/>
        <path d="M0 188 Q120 178 240 186 T400 182 V200 H0 Z" fill="#4A739B" opacity="0.8" class="rd-wave"/>
        <g class="rd-float" style="animation-delay:-0.8s"><path d="M320 176 q-14 -12 0 -26 q4 8 0 12 q10 -4 12 6 q4 10 -12 8" fill="#C4314B"/></g>
      </g>`;
    } else if (key === "My Day with Oscar") {
      art = `<g data-depth="0.1">
        <circle cx="326" cy="46" r="21" fill="#FFCB1F" class="rd-pulse"/>
        <g class="rd-drift" fill="#FFFFFF" opacity="0.9"><ellipse cx="84" cy="42" rx="34" ry="12"/><ellipse cx="108" cy="36" rx="22" ry="10"/></g>
        <g class="rd-drift" fill="#FFFFFF" opacity="0.7" style="animation-delay:-7s"><ellipse cx="216" cy="24" rx="24" ry="9"/></g>
      </g>
      <g data-depth="0.28">
        <rect x="58" y="84" width="9" height="44" fill="#8A6A42"/><circle cx="62" cy="70" r="24" fill="#2E8B57"/><circle cx="48" cy="82" r="14" fill="#3AAE78"/><circle cx="78" cy="80" r="14" fill="#3AAE78"/>
        <rect x="330" y="92" width="8" height="36" fill="#8A6A42"/><circle cx="334" cy="80" r="19" fill="#2E8B57"/>
      </g>
      <g data-depth="0.42"><ellipse cx="100" cy="192" rx="200" ry="46" fill="#45C98B"/><ellipse cx="330" cy="198" rx="210" ry="50" fill="#3AAE78"/></g>
      <g data-depth="0.6">
        <g transform="translate(262 150) scale(1.2) translate(-262 -150)"><g class="rd-float">
          <ellipse cx="256" cy="168" rx="26" ry="4" fill="#00000018"/>
          <rect x="234" y="140" width="46" height="24" rx="12" fill="#F7F1E5"/>
          <circle cx="286" cy="142" r="13" fill="#F7F1E5"/>
          <polygon points="279,130 271,120 283,128" fill="#C9A97A"/>
          <rect x="238" y="128" width="9" height="15" rx="4.5" fill="#F7F1E5"/>
          <path d="M234 146 Q222 138 224 128" fill="none" stroke="#F7F1E5" stroke-width="6" stroke-linecap="round"/>
          <circle cx="282" cy="140" r="2.4" fill="#161616"/><circle cx="291" cy="140" r="2.4" fill="#161616"/>
          <ellipse cx="287" cy="147" rx="4" ry="3" fill="#161616"/></g>
        </g>
        <circle cx="316" cy="164" r="9" fill="#D64545" class="rd-pulse"/>
        <rect x="307" y="155" width="18" height="4" rx="2" fill="#8E2B2B" transform="rotate(24 316 157)"/>
        <path d="M60 176 q4 -8 8 0 M74 180 q4 -8 8 0 M180 186 q4 -8 8 0" stroke="#2E8B57" stroke-width="2.5" fill="none"/>
      </g>`;
    } else if (key === "A Trip to Brighton") {
      art = `<g data-depth="0.1">
        <circle cx="66" cy="44" r="20" fill="#FFCB1F" class="rd-pulse"/>
        <g class="rd-drift" fill="#FFFFFF" opacity="0.85"><ellipse cx="246" cy="34" rx="32" ry="11"/><ellipse cx="268" cy="28" rx="20" ry="9"/></g>
        <g class="rd-bird" stroke="#161616" stroke-width="2" fill="none"><path d="M150 56 q6 -7 12 0 M172 48 q6 -7 12 0 M322 62 q6 -7 12 0"/></g>
      </g>
      <g transform="translate(198 97) scale(1.3) translate(-198 -97)"><g data-depth="0.25" class="rd-float" style="animation-delay:-2s">
        <path d="M196 108 L196 76 L214 90 Z" fill="#F7F1E5"/>
        <path d="M194 108 L194 82 L182 92 Z" fill="#F26B93"/>
        <path d="M176 112 Q196 102 220 112 L216 118 L180 118 Z" fill="#8A6A42"/></g>
      </g>
      <path d="M0 128 Q100 118 200 128 T400 124 V200 H0 Z" fill="#2EC4B6" class="rd-wave" data-depth="0.35"/>
      <path d="M0 144 Q100 134 200 144 T400 140 V200 H0 Z" fill="#25A99C" class="rd-wave2" data-depth="0.45"/>
      <g data-depth="0.6">
        <rect x="0" y="164" width="400" height="36" fill="#FFD98A"/>
        <rect x="236" y="96" width="9" height="72" fill="#A87448"/><rect x="278" y="104" width="9" height="64" fill="#A87448"/><rect x="320" y="96" width="9" height="72" fill="#A87448"/>
        <rect x="224" y="88" width="118" height="9" rx="4" fill="#8A6A42"/>
        <rect x="228" y="96" width="110" height="6" rx="3" fill="#7A5C38"/>
        <circle cx="120" cy="176" r="10" fill="#F7F1E5"/><path d="M110 176 a10 10 0 0 1 20 0" fill="#F26B93"/><path d="M120 166 a10 10 0 0 0 -10 10 h20 a10 10 0 0 0 -10 -10" fill="#FFCB1F"/>
        <g transform="rotate(14 64 168)"><path d="M64 168 L64 140" stroke="#2438B8" stroke-width="3"/><path d="M64 140 q-22 6 -26 26 q20 -8 26 -4 q6 -4 26 4 q-4 -20 -26 -26" fill="#F26B93"/></g>
      </g>`;
    } else if (key === "The Rise of Remote Work") {
      art = `<g data-depth="0.1" fill="#3D53C4">
        <rect x="28" y="30" width="76" height="58" rx="7"/><rect x="120" y="30" width="76" height="58" rx="7"/><rect x="212" y="30" width="76" height="58" rx="7"/>
      </g>
      <g data-depth="0.18" fill="#8FA6FF" opacity="0.75">
        <rect x="36" y="38" width="60" height="42" rx="5"/><rect x="128" y="38" width="60" height="42" rx="5"/><rect x="220" y="38" width="60" height="42" rx="5"/>
      </g>
      <circle cx="356" cy="40" r="15" fill="#F7F1E5" opacity="0.9"/>
      <g class="rd-star" data-depth="0.1" fill="#F7F1E5"><circle cx="316" cy="66" r="1.5"/><circle cx="382" cy="76" r="1.4"/><circle cx="300" cy="26" r="1.5"/></g>
      <g data-depth="0.3">
        <rect x="60" y="98" width="16" height="12" rx="2" fill="#FFCB1F" transform="rotate(-6 68 104)"/>
        <rect x="82" y="100" width="16" height="12" rx="2" fill="#F26B93" transform="rotate(5 90 106)"/>
      </g>
      <g data-depth="0.55">
        <rect x="0" y="140" width="400" height="60" fill="#1A2460"/>
        <g transform="translate(193 121) scale(1.18) translate(-193 -121)"><rect x="146" y="86" width="94" height="60" rx="7" fill="#161616"/>
        <rect x="153" y="93" width="80" height="46" rx="4" fill="#9CCBF2"/>
        <rect x="160" y="100" width="34" height="5" rx="2.5" fill="#2438B8" opacity="0.7"/><rect x="160" y="110" width="52" height="5" rx="2.5" fill="#2438B8" opacity="0.5"/><rect x="160" y="120" width="44" height="5" rx="2.5" fill="#2438B8" opacity="0.5"/>
        <path d="M134 146 L252 146 L260 156 L126 156 Z" fill="#2B2B2B"/></g>
        <rect x="292" y="118" width="24" height="18" rx="5" fill="#CBB3E6"/>
        <path d="M298 112 q4 -7 0 -13 M308 112 q4 -7 0 -13" stroke="#CBB3E6" stroke-width="2.5" fill="none" class="rd-steam"/>
        <g class="rd-float" style="animation-delay:-1.2s">
          <ellipse cx="352" cy="152" rx="24" ry="10" fill="#3A3A5C"/>
          <circle cx="340" cy="146" r="10" fill="#C9A97A"/><circle cx="356" cy="142" r="8" fill="#C9A97A"/>
          <polygon points="349,134 345,128 353,131" fill="#C9A97A"/>
          <path d="M362 146 q6 -2 6 4" stroke="#C9A97A" stroke-width="3" fill="none"/>
          <path d="M336 150 q-3 2 -2 4" stroke="#161616" stroke-width="2" fill="none"/>
        </g>
      </g>`;
    } else if (key === "The Paradox of Choice") {
      art = `<g data-depth="0.1">
        <line x1="140" y1="0" x2="140" y2="30" stroke="#137A70" stroke-width="3"/><circle cx="140" cy="34" r="7" fill="#FFF3B0" class="rd-glow"/>
        <line x1="266" y1="0" x2="266" y2="30" stroke="#137A70" stroke-width="3"/><circle cx="266" cy="34" r="7" fill="#FFF3B0" class="rd-glow" style="animation-delay:-1.2s"/>
      </g>
      <g data-depth="0.3">
        <rect x="28" y="104" width="344" height="8" rx="4" fill="#1A8F85"/>
        <rect x="28" y="158" width="344" height="8" rx="4" fill="#1A8F85"/>
        <rect x="34" y="112" width="7" height="46" fill="#137A70"/><rect x="359" y="112" width="7" height="46" fill="#137A70"/>
      </g>
      <g transform="translate(200 110) scale(1.13) translate(-200 -110)"><g data-depth="0.55">
        <rect x="56" y="70" width="28" height="34" rx="9" fill="#CBB3E6"/><rect x="56" y="67" width="28" height="7" rx="3.5" fill="#161616"/>
        <rect x="94" y="76" width="28" height="28" rx="9" fill="#FFCB1F"/><rect x="94" y="73" width="28" height="7" rx="3.5" fill="#161616"/>
        <rect x="132" y="70" width="28" height="34" rx="9" fill="#9CCBF2"/><rect x="132" y="67" width="28" height="7" rx="3.5" fill="#161616"/>
        <rect x="170" y="76" width="28" height="28" rx="9" fill="#F26B93"/><rect x="170" y="73" width="28" height="7" rx="3.5" fill="#161616"/>
        <rect x="208" y="70" width="28" height="34" rx="9" fill="#45C98B"/><rect x="208" y="67" width="28" height="7" rx="3.5" fill="#161616"/>
        <rect x="246" y="76" width="28" height="28" rx="9" fill="#F5882E"/><rect x="246" y="73" width="28" height="7" rx="3.5" fill="#161616"/>
        <rect x="284" y="70" width="28" height="34" rx="9" fill="#5B7FF2"/><rect x="284" y="67" width="28" height="7" rx="3.5" fill="#161616"/>
        <rect x="322" y="76" width="28" height="28" rx="9" fill="#2EC4B6"/><rect x="322" y="73" width="28" height="7" rx="3.5" fill="#161616"/>
        <rect x="66" y="126" width="28" height="32" rx="9" fill="#F26B93"/><rect x="66" y="123" width="28" height="7" rx="3.5" fill="#161616"/>
        <rect x="104" y="132" width="28" height="26" rx="9" fill="#45C98B"/><rect x="104" y="129" width="28" height="7" rx="3.5" fill="#161616"/>
        <rect x="142" y="126" width="28" height="32" rx="9" fill="#FFCB1F"/><rect x="142" y="123" width="28" height="7" rx="3.5" fill="#161616"/>
        <rect x="180" y="132" width="28" height="26" rx="9" fill="#5B7FF2"/><rect x="180" y="129" width="28" height="7" rx="3.5" fill="#161616"/>
        <g class="rd-float" style="animation-delay:-0.6s">
          <rect x="252" y="126" width="52" height="30" rx="4" fill="#FDFBF5" transform="rotate(-5 278 141)"/>
          <text x="278" y="147" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#C4314B" text-anchor="middle" transform="rotate(-5 278 141)">-50%</text></g>
        </g>
      </g>`;
    } else if (key === "The Cat Next Door") {
      art = `<g data-depth="0.1">
        <circle cx="316" cy="40" r="20" fill="#FFF3B0" class="rd-pulse"/>
        <g class="rd-star" fill="#F7F1E5"><circle cx="60" cy="28" r="1.6"/><circle cx="140" cy="20" r="1.4"/><circle cx="230" cy="30" r="1.6"/><circle cx="366" cy="64" r="1.4"/></g>
        <g class="rd-drift" fill="#FFFFFF" opacity="0.4"><ellipse cx="110" cy="48" rx="30" ry="10"/></g>
      </g>
      <g data-depth="0.32">
        <rect x="88" y="34" width="224" height="128" rx="12" fill="#2E2848"/>
        <rect x="98" y="44" width="204" height="108" rx="7" fill="#FFD98A"/>
        <rect x="98" y="44" width="204" height="108" rx="7" fill="#FFE9A8" opacity="0.3" class="rd-glow"/>
        <line x1="200" y1="44" x2="200" y2="152" stroke="#2E2848" stroke-width="7"/>
        <line x1="98" y1="98" x2="302" y2="98" stroke="#2E2848" stroke-width="7"/>
        <path d="M94 40 Q72 98 94 156" stroke="#CBB3E6" stroke-width="13" fill="none"/>
        <g>
          <ellipse cx="190" cy="138" rx="34" ry="20" fill="#F5882E"/>
          <circle cx="160" cy="116" r="15" fill="#F5882E"/>
          <polygon points="149,106 152,92 161,103" fill="#F5882E"/><polygon points="163,102 170,92 172,105" fill="#F5882E"/>
          <path d="M152 118 q4 3 8 0 M166 118 q4 3 8 0" stroke="#161616" stroke-width="2" fill="none"/>
          <path d="M154 110 q8 4 14 0" stroke="#D97020" stroke-width="3.5" fill="none"/>
          <path d="M220 132 q14 -10 22 0 q6 10 -6 16" stroke="#F5882E" stroke-width="9" fill="none" stroke-linecap="round"/>
          <rect x="176" y="126" width="22" height="15" rx="2" fill="#FDFBF5" transform="rotate(-9 187 133)"/>
          <line x1="180" y1="130" x2="194" y2="128" stroke="#C4314B" stroke-width="1.5"/>
        </g>
      </g>
      <g data-depth="0.6">
        <rect x="0" y="158" width="400" height="42" fill="#8A6A42"/>
        <rect x="0" y="158" width="400" height="6" fill="#745636"/>
        <ellipse cx="80" cy="176" rx="22" ry="7" fill="#9CCBF2"/>
        <path d="M64 176 q8 -9 18 -4 q9 5 -2 9 q-11 3 -16 -5" fill="#5B9BD5"/>
        <circle cx="79" cy="171" r="1.8" fill="#161616"/>
        <g class="rd-float"><rect x="300" y="168" width="36" height="22" rx="3" fill="#FDFBF5" transform="rotate(-6 318 179)"/><line x1="306" y1="175" x2="330" y2="173" stroke="#8A8A8A" stroke-width="2"/></g>
        <rect x="140" y="172" width="30" height="8" rx="3" fill="#D97020" transform="rotate(4 155 176)"/>
      </g>`;
    } else if (key === "The Wrong Number") {
      art = `<g data-depth="0.1">
        <circle cx="70" cy="40" r="18" fill="#FFCB1F" class="rd-pulse"/>
        <g class="rd-drift" fill="#FFFFFF" opacity="0.85"><ellipse cx="300" cy="36" rx="32" ry="11"/><ellipse cx="326" cy="30" rx="20" ry="9"/></g>
        <g class="rd-bird" stroke="#5A4632" stroke-width="2" fill="none"><path d="M240 62 q6 -7 12 0 M262 56 q6 -7 12 0"/></g>
      </g>
      <g transform="translate(200 104) scale(1.18) translate(-200 -104)"><g data-depth="0.4">
        <rect x="150" y="34" width="100" height="142" rx="16" fill="#161616"/>
        <rect x="156" y="42" width="88" height="120" rx="10" fill="#BFE3F7"/>
        <rect x="188" y="36" width="24" height="4" rx="2" fill="#2E2E2E"/>
        <rect x="164" y="54" width="62" height="20" rx="8" fill="#45C98B"/>
        <text x="195" y="68" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#F7F1E5" text-anchor="middle">Passed!</text>
        <rect x="172" y="82" width="60" height="18" rx="8" fill="#FDFBF5"/>
        <text x="202" y="94" font-family="Arial, sans-serif" font-size="8" fill="#161616" text-anchor="middle">wrong number!</text>
        <rect x="164" y="108" width="62" height="20" rx="8" fill="#45C98B"/>
        <text x="195" y="122" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#F7F1E5" text-anchor="middle">cake? :)</text>
        <rect x="188" y="146" width="40" height="9" rx="4.5" fill="#F26B93" class="rd-pulse"/>
      </g></g>
      <g data-depth="0.6">
        <rect x="0" y="160" width="400" height="40" fill="#D8E2EC"/>
        <rect x="0" y="160" width="400" height="6" fill="#C2CFDC"/>
        <g class="rd-float">
          <ellipse cx="80" cy="150" rx="34" ry="12" fill="#8B5A2B"/>
          <ellipse cx="80" cy="142" rx="26" ry="9" fill="#A0693A"/>
          <ellipse cx="80" cy="135" rx="16" ry="6" fill="#C68A4E"/>
          <circle cx="80" cy="127" r="5" fill="#D64545"/>
        </g>
        <circle cx="320" cy="178" r="13" fill="#F7F1E5" stroke="#161616" stroke-width="3"/>
        <path d="M320 165 q0 -10 10 -11" stroke="#161616" stroke-width="3" fill="none"/>
        <circle cx="332" cy="152" r="4" fill="#C4324B" class="rd-glow"/>
      </g>`;
    } else if (key === "Room 214") {
      art = `<g data-depth="0.1">
        <circle cx="330" cy="36" r="19" fill="#F7F1E5" opacity="0.92"/>
        <circle cx="322" cy="31" r="15" fill="#101A38"/>
        <g class="rd-star" fill="#F7F1E5"><circle cx="50" cy="26" r="1.6"/><circle cx="130" cy="20" r="1.3"/><circle cx="210" cy="30" r="1.6"/><circle cx="280" cy="22" r="1.3"/></g>
      </g>
      <g data-depth="0.32">
        <rect x="56" y="32" width="208" height="90" rx="8" fill="#2E5E46" stroke="#8A6A42" stroke-width="7"/>
        <text x="160" y="70" font-family="Arial, sans-serif" font-size="17" fill="#F7F1E5" text-anchor="middle">a² + b² = c²</text>
        <text x="160" y="97" font-family="Arial, sans-serif" font-size="13" fill="#F7F1E5" opacity="0.75" text-anchor="middle">x = ?</text>
        <rect x="234" y="100" width="22" height="7" rx="3.5" fill="#F7F1E5" transform="rotate(-18 245 103)"/>
        <rect x="288" y="46" width="58" height="26" rx="6" fill="#161616"/>
        <text x="317" y="64" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#FFCB1F" text-anchor="middle" class="rd-glow">214</text>
      </g>
      <g data-depth="0.55">
        <rect x="26" y="126" width="80" height="12" rx="4" fill="#8A6A42"/><rect x="32" y="138" width="8" height="24" fill="#8A6A42"/><rect x="92" y="138" width="8" height="24" fill="#8A6A42"/>
        <rect x="142" y="130" width="80" height="12" rx="4" fill="#8A6A42"/><rect x="148" y="142" width="8" height="22" fill="#8A6A42"/><rect x="208" y="142" width="8" height="22" fill="#8A6A42"/>
        <rect x="258" y="124" width="80" height="12" rx="4" fill="#8A6A42"/><rect x="264" y="136" width="8" height="24" fill="#8A6A42"/><rect x="324" y="136" width="8" height="24" fill="#8A6A42"/>
      </g>
      <g data-depth="0.6">
        <rect x="0" y="164" width="400" height="36" fill="#6B5A44"/>
        <rect x="0" y="164" width="400" height="5" fill="#57472F"/>
        <g class="rd-dust" fill="#F7F1E5" opacity="0.7"><circle cx="120" cy="150" r="2"/><circle cx="200" cy="158" r="1.6"/><circle cx="280" cy="148" r="2.2"/></g>
        <rect x="330" y="140" width="16" height="28" rx="3" fill="#FDFBF5" transform="rotate(12 338 154)"/>
        <line x1="334" y1="148" x2="344" y2="162" stroke="#9CCBF2" stroke-width="1.5"/>
      </g>`;
    } else if (key === "The Interpreter") {
      art = `<g data-depth="0.1">
        <g class="rd-drift" fill="#FFFFFF" opacity="0.85"><ellipse cx="90" cy="34" rx="30" ry="11"/><ellipse cx="116" cy="28" rx="20" ry="9"/></g>
        <polygon points="246,70 312,16 380,70" fill="#7A94B8"/>
        <polygon points="290,70 344,30 400,70" fill="#8FA8C9" opacity="0.85"/>
        <polygon points="304,36 312,26 320,36" fill="#F7F1E5"/>
        <g class="rd-bird" stroke="#5A4632" stroke-width="2" fill="none"><path d="M56 60 q6 -7 12 0 M80 54 q6 -7 12 0"/></g>
      </g>
      <g data-depth="0.35">
        <g class="rd-float">
          <rect x="34" y="64" width="100" height="34" rx="12" fill="#CBB3E6"/>
          <polygon points="70,98 84,98 72,110" fill="#CBB3E6"/>
          <path d="M46 78 q10 -6 20 0 q10 6 20 0 q10 -6 20 0" stroke="#161616" stroke-width="2.5" fill="none"/>
          <path d="M52 89 q8 -5 16 0" stroke="#161616" stroke-width="2" fill="none" opacity="0.6"/>
        </g>
        <g class="rd-float" style="animation-delay:-1.4s">
          <rect x="266" y="60" width="100" height="34" rx="12" fill="#9CCBF2"/>
          <polygon points="330,94 316,94 328,106" fill="#9CCBF2"/>
          <path d="M278 72 q12 -5 24 0 q12 5 24 0 q10 -4 18 0" stroke="#161616" stroke-width="2.5" fill="none"/>
          <path d="M282 85 q9 -4 18 0" stroke="#161616" stroke-width="2" fill="none" opacity="0.6"/>
        </g>
      </g>
      <g transform="translate(200 138) scale(1.2) translate(-200 -138)"><g data-depth="0.55">
        <rect x="176" y="148" width="48" height="22" rx="4" fill="#A87448"/>
        <ellipse cx="200" cy="146" rx="40" ry="9" fill="#C68A4E"/>
        <ellipse cx="200" cy="144" rx="30" ry="5" fill="#8B5A2B"/>
        <g transform="rotate(32 258 118)">
          <rect x="252" y="84" width="12" height="56" rx="5" fill="#8A6A42"/>
          <path d="M244 84 L272 84 L266 62 L250 62 Z" fill="#9B9B9B"/>
        </g>
      </g></g>
      <g data-depth="0.6">
        <rect x="0" y="164" width="400" height="36" fill="#5FA86E"/>
        <rect x="0" y="164" width="400" height="6" fill="#4C8F5A"/>
        <g class="rd-float" style="animation-delay:-0.8s"><polygon points="66,150 94,150 80,170" fill="#FFCB1F" stroke="#D9A516" stroke-width="2"/></g>
        <polygon points="102,152 128,152 115,172" fill="#FFCB1F" stroke="#D9A516" stroke-width="2"/>
        <polygon points="46,154 72,154 59,172" fill="#F2E4B8" stroke="#D9A516" stroke-width="2"/>
        <circle cx="330" cy="152" r="10" fill="#CBB3E6" stroke="#A888C9" stroke-width="2"/>
        <path d="M338 158 q10 4 8 12" stroke="#A888C9" stroke-width="3" fill="none"/>
      </g>`;
    } else if (key === "The Unfinished Game") {
      art = `<g data-depth="0.1">
        <line x1="120" y1="0" x2="120" y2="26" stroke="#5A4632" stroke-width="3"/>
        <path d="M104 26 L136 26 L130 40 L110 40 Z" fill="#C4324B"/>
        <circle cx="120" cy="44" r="7" fill="#FFF3B0" class="rd-glow"/>
        <line x1="300" y1="0" x2="300" y2="22" stroke="#5A4632" stroke-width="3"/>
        <path d="M286 22 L314 22 L308 36 L292 36 Z" fill="#C4324B"/>
        <circle cx="300" cy="40" r="7" fill="#FFF3B0" class="rd-glow" style="animation-delay:-1s"/>
      </g>
      <g transform="translate(200 118) scale(1.22) translate(-200 -118)"><g data-depth="0.45">
        <g transform="rotate(-5 200 118)">
          <rect x="144" y="62" width="112" height="112" rx="5" fill="#F2E4C8" stroke="#5A4632" stroke-width="4"/>
          <rect x="158" y="62" width="14" height="14" fill="#4A3826"/><rect x="186" y="62" width="14" height="14" fill="#4A3826"/><rect x="214" y="62" width="14" height="14" fill="#4A3826"/><rect x="242" y="62" width="14" height="14" fill="#4A3826"/><rect x="144" y="76" width="14" height="14" fill="#4A3826"/><rect x="172" y="76" width="14" height="14" fill="#4A3826"/><rect x="200" y="76" width="14" height="14" fill="#4A3826"/><rect x="228" y="76" width="14" height="14" fill="#4A3826"/><rect x="158" y="90" width="14" height="14" fill="#4A3826"/><rect x="186" y="90" width="14" height="14" fill="#4A3826"/><rect x="214" y="90" width="14" height="14" fill="#4A3826"/><rect x="242" y="90" width="14" height="14" fill="#4A3826"/><rect x="144" y="104" width="14" height="14" fill="#4A3826"/><rect x="172" y="104" width="14" height="14" fill="#4A3826"/><rect x="200" y="104" width="14" height="14" fill="#4A3826"/><rect x="228" y="104" width="14" height="14" fill="#4A3826"/><rect x="158" y="118" width="14" height="14" fill="#4A3826"/><rect x="186" y="118" width="14" height="14" fill="#4A3826"/><rect x="214" y="118" width="14" height="14" fill="#4A3826"/><rect x="242" y="118" width="14" height="14" fill="#4A3826"/><rect x="144" y="132" width="14" height="14" fill="#4A3826"/><rect x="172" y="132" width="14" height="14" fill="#4A3826"/><rect x="200" y="132" width="14" height="14" fill="#4A3826"/><rect x="228" y="132" width="14" height="14" fill="#4A3826"/><rect x="158" y="146" width="14" height="14" fill="#4A3826"/><rect x="186" y="146" width="14" height="14" fill="#4A3826"/><rect x="214" y="146" width="14" height="14" fill="#4A3826"/><rect x="242" y="146" width="14" height="14" fill="#4A3826"/><rect x="144" y="160" width="14" height="14" fill="#4A3826"/><rect x="172" y="160" width="14" height="14" fill="#4A3826"/><rect x="200" y="160" width="14" height="14" fill="#4A3826"/><rect x="228" y="160" width="14" height="14" fill="#4A3826"/>
          <g class="rd-float"><circle cx="195" cy="152" r="8" fill="#F7F1E5" stroke="#161616" stroke-width="2"/><path d="M189 160 q6 9 12 0 Z" fill="#F7F1E5" stroke="#161616" stroke-width="2"/></g>
          <g class="rd-float" style="animation-delay:-1.2s;animation-duration:2.8s"><circle cx="205" cy="152" r="8" fill="#161616"/><path d="M199 160 q6 9 12 0 Z" fill="#161616"/></g>
          <g><circle cx="167" cy="152" r="7" fill="#F7F1E5" stroke="#161616" stroke-width="2"/><path d="M162 159 q5 8 10 0 Z" fill="#F7F1E5" stroke="#161616" stroke-width="2"/></g>
          <g><circle cx="233" cy="152" r="7" fill="#161616"/><path d="M228 159 q5 8 10 0 Z" fill="#161616"/></g>
        </g>
      </g></g>
      <g class="rd-float" style="animation-delay:-0.5s">
        <g transform="rotate(8 330 72)">
          <rect x="296" y="50" width="68" height="46" rx="4" fill="#FDFBF5" stroke="#C4314B" stroke-width="2"/>
          <rect x="344" y="56" width="14" height="12" rx="2" fill="#F26B93"/>
          <path d="M304 78 q8 -4 16 0 q8 4 16 0" stroke="#2438B8" stroke-width="2" fill="none"/>
          <text x="312" y="92" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#161616">Nf3 !</text>
        </g>
      </g>
      <g data-depth="0.6">
        <rect x="0" y="162" width="400" height="38" fill="#8A6A42"/>
        <rect x="0" y="162" width="400" height="6" fill="#745636"/>
        <path d="M58 148 q8 -5 14 0" stroke="#8A8A8A" stroke-width="2" fill="none" class="rd-steam"/>
        <ellipse cx="64" cy="156" rx="12" ry="7" fill="#F7F1E5"/><rect x="52" y="156" width="24" height="6" rx="3" fill="#F7F1E5"/>
        <ellipse cx="98" cy="158" rx="12" ry="7" fill="#F7F1E5"/><rect x="86" y="158" width="24" height="6" rx="3" fill="#F7F1E5"/>
        <g class="rd-float" style="animation-delay:-1.8s"><rect x="290" y="146" width="34" height="22" rx="3" fill="#FDFBF5" transform="rotate(-7 307 157)"/><line x1="296" y1="153" x2="320" y2="151" stroke="#8A8A8A" stroke-width="2"/></g>
      </g>`;
    } else {
      art = `<g data-depth="0.1">
        <line x1="200" y1="0" x2="200" y2="32" stroke="#8A6A42" stroke-width="3"/>
        <circle cx="200" cy="38" r="9" fill="#FFF3B0" class="rd-glow"/>
      </g>
      <g transform="translate(200 95) scale(1.2) translate(-200 -95)"><g data-depth="0.35">
        <rect x="60" y="52" width="22" height="86" rx="5" fill="#F26B93" transform="rotate(-9 71 95)"/>
        <rect x="94" y="44" width="22" height="94" rx="5" fill="#45C98B"/>
        <rect x="128" y="56" width="22" height="82" rx="5" fill="#9CCBF2" transform="rotate(7 139 97)"/>
        <rect x="250" y="48" width="22" height="90" rx="5" fill="#FFCB1F" transform="rotate(8 261 93)"/>
        <rect x="284" y="58" width="22" height="80" rx="5" fill="#CBB3E6"/>
        <rect x="318" y="50" width="22" height="88" rx="5" fill="#5B7FF2" transform="rotate(-6 329 94)"/></g>
      </g>
      <g data-depth="0.6"><rect x="0" y="146" width="400" height="54" fill="#E4D9C4"/><rect x="0" y="146" width="400" height="6" fill="#D4C6AC"/></g>`;
    }
    return `<div class="rd-hero" style="--rd-ac:${t.ac};background:linear-gradient(180deg, ${t.s1}, ${t.s2})">
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Illustration de l'histoire">
        <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.s1}"/><stop offset="1" stop-color="${t.s2}"/></linearGradient></defs>
        <rect width="400" height="260" fill="url(#${gid})"/>
        <g transform="translate(0,60)">${art}</g>
      </svg>
    </div>`;
  }

  let rdScroll = null;

  function bindParallax() {
    if (rdScroll) window.removeEventListener("scroll", rdScroll);
    rdScroll = () => {
      const svg = document.querySelector(".rd-hero svg");
      if (!svg) return;
      const y = window.scrollY || 0;
      svg.querySelectorAll("[data-depth]").forEach((g) => {
        g.style.transform = "translateY(" + Math.min(26, y * Number(g.dataset.depth) * 0.14) + "px)";
      });
    };
    window.addEventListener("scroll", rdScroll, { passive: true });
  }

  function renderText(text, texts) {
    document.body.style.setProperty("--rd-bg", (SCENES[text.title] || FALLBACK_SCENE).mood);
    el("view").innerHTML = `
      ${heroSvg(text.title)}
      <h3 class="rd-title">${esc(text.title)}</h3>
      <div class="rd-body">
        <p class="reading-text">${text.text
          .split(" ")
          .map((w) => `<span class="word" data-word="${esc(w.replace(/[^A-Za-z'’-]/g, ""))}">${esc(w)}</span>`)
          .join(" ")}</p>
        <div class="row-center rd-actions">
          <button class="btn" id="rd-listen">🔊 Écouter</button>
          <button class="btn" id="rd-slow">🐢 Lentement</button>
        </div>
      </div>
      <h4>Questions de compréhension</h4>
      <div id="rd-questions"></div>
      <div id="rd-result"></div>`;

    bindParallax();
    el("rd-listen").addEventListener("click", () => window.Speech.speakChunks(text.text));
    el("rd-slow").addEventListener("click", () => window.Speech.speakChunks(text.text, null, 0.65));

    document.querySelectorAll(".word").forEach((span) => {
      span.addEventListener("click", () => {
        const w = span.dataset.word;
        if (w && w.length > 1) openWordPop(w);
      });
    });

    const qArea = el("rd-questions");
    let answered = 0;
    let correct = 0;

    text.questions.forEach((q, qi) => {
      const card = document.createElement("div");
      card.className = "card exercise";
      card.innerHTML = `
        <p><strong>${qi + 1}.</strong> ${esc(q.question)}</p>
        <div class="options">
          ${q.options.map((o) => `<button class="btn option" data-answer="${esc(o)}">${esc(o)}</button>`).join("")}
        </div>
        <p class="rd-hint muted small"></p>`;
      qArea.appendChild(card);

      card.querySelectorAll(".option").forEach((btn) =>
        btn.addEventListener("click", () => {
          if (card.dataset.done === "true") return;
          const ok = btn.dataset.answer === q.answer;
          card.dataset.done = "true";
          card.dataset.ok = ok ? "1" : "0";
          btn.classList.add(ok ? "correct" : "wrong");
          if (!ok) {
            card.querySelectorAll(".option").forEach((b) => {
              if (b.dataset.answer === q.answer) b.classList.add("correct");
            });
            card.querySelector(".rd-hint").textContent = `Bonne réponse : ${q.answer}`;
          }
          answered++;
          if (ok) correct++;
          if (answered === text.questions.length) finish(text, correct);
        })
      );
    });
  }

  function finish(text, correct) {
    const xp = correct * 15;
    window.Storage.addXp(xp);
    window.Storage.addStat("grammar");
    window.App.refreshHeader();
    el("rd-result").innerHTML = `
      <div class="card center">
        <p class="big">${correct}/${text.questions.length} bonnes réponses</p>
        <p class="muted">+${xp} XP</p>
        <button class="btn primary" id="rd-again">Autre texte</button>
      </div>`;
    el("rd-again").addEventListener("click", () => start(window.Storage.load().level));
    el("rd-result").scrollIntoView({ behavior: "smooth" });
  }

  function openWordPop(word) {
    const old = document.getElementById("word-pop-backdrop");
    if (old) old.remove();
    const overlay = document.createElement("div");
    overlay.className = "word-pop-backdrop";
    overlay.id = "word-pop-backdrop";
    overlay.innerHTML = `
      <div class="word-pop" role="dialog" title="Définition">
        <button class="wp-close" title="Fermer">✕</button>
        <div class="wp-body"><p class="muted small wp-loading">🔎 Recherche de « <strong>${esc(word)}</strong> »<span class="tdot"></span><span class="tdot"></span><span class="tdot"></span></p></div>
      </div>`;
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    const close = () => {
      document.removeEventListener("keydown", onKey);
      overlay.classList.add("closing");
      setTimeout(() => overlay.remove(), 160);
    };
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) close();
    });
    overlay.querySelector(".wp-close").addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    document.body.appendChild(overlay);

    window.Speech.lookupAudio(word);
    window.Dictionary.lookup(word).then((d) => {
      const body = overlay.querySelector(".wp-body");
      if (!body) return;
      if (!d) {
        body.innerHTML = `
          <p>😕 Aucune définition trouvée pour « <strong>${esc(word)}</strong> ».</p>
          <div class="wp-actions"><button class="btn small-btn" id="wp-full">Ouvrir dans le dico</button></div>`;
        wireFooter(body, close, word);
        return;
      }
      body.innerHTML = `
        <div class="wp-head">
          <div>
            <p class="dict-word">${esc(d.word)}</p>
            ${d.phonetic ? `<p class="ipa">${esc(d.phonetic)}</p>` : ""}
            ${d.fr ? `<p class="translation">🇫🇷 ${esc(d.fr)}</p>` : `<p class="muted small">Traduction indisponible (connexion ?).</p>`}
          </div>
          ${window.Speech.supportedSpeak() ? `<button class="btn btn-ico" id="wp-speak" title="Prononcer">🔊</button>` : ""}
        </div>
        ${d.definitions.map((x) => `
        <div class="wp-def">
          ${x.pos ? `<p class="pos">${esc(x.pos)}</p>` : ""}
          <p>${esc(x.def)}</p>
          ${x.example ? `<p class="example">« ${esc(x.example)} »</p>` : ""}
        </div>`).join("")}
        ${d.synonyms.length ? `<p class="muted small">Synonymes : ${d.synonyms.map((t) => esc(t)).join(", ")}</p>` : ""}
        ${d.alternatives.length ? `<p class="muted small">Autres traductions : ${d.alternatives.map((t) => esc(t)).join(", ")}</p>` : ""}
        <div class="wp-actions">
          ${d.fr ? `<button class="btn success small-btn" id="wp-add">＋ Ajouter aux flashcards</button>` : ""}
          <button class="btn small-btn" id="wp-full">Ouvrir dans le dico</button>
        </div>`;
      wireFooter(body, close, d.word, d.fr);
    });
  }

  function wireFooter(body, close, word, fr) {
    const sp = body.querySelector("#wp-speak");
    if (sp) sp.addEventListener("click", () => window.Speech.speakSmart(word));
    const add = body.querySelector("#wp-add");
    if (add) {
      add.addEventListener("click", () => {
        window.Storage.addCustomWord({ en: word, fr: fr || word });
        add.textContent = "✓ Ajouté !";
        add.disabled = true;
      });
    }
    const full = body.querySelector("#wp-full");
    if (full) {
      full.addEventListener("click", () => {
        close();
        window.App.go("dictionary");
        window.Dictionary.search(word);
      });
    }
  }

  return { start };
})();
