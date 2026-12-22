(function () {
  "use strict";

  const SCENES = {
    dictation: { g1: "#FFF6E8", g2: "#FFE9CC", ac: "#F5882E" },
    vocab: { g1: "#E9EDFF", g2: "#D8DFFF", ac: "#2438B8" },
    quiz: { g1: "#FFEFEC", g2: "#FFDFD8", ac: "#D64545" },
    grammar: { g1: "#EBF6F0", g2: "#DCF1E5", ac: "#2E8B57" },
    listening: { g1: "#EAF4FF", g2: "#D7EAFF", ac: "#2E86D9" },
    speaking: { g1: "#F3EEFF", g2: "#E7DCFF", ac: "#7B5BD6" },
    dictionary: { g1: "#FFF8E7", g2: "#FFEFCA", ac: "#B8860B" }
  };

  function artDictation() {
    return `
      <rect x="112" y="14" width="176" height="94" rx="7" fill="#FFFDF6"/>
      <line x1="146" y1="20" x2="146" y2="102" stroke="#F26B93" stroke-width="2"/>
      <line x1="126" y1="38" x2="276" y2="38" stroke="#BFD8F0" stroke-width="2"/>
      <line x1="126" y1="56" x2="276" y2="56" stroke="#BFD8F0" stroke-width="2"/>
      <line x1="126" y1="74" x2="276" y2="74" stroke="#BFD8F0" stroke-width="2"/>
      <line x1="126" y1="92" x2="276" y2="92" stroke="#BFD8F0" stroke-width="2"/>
      <g font-family="Arial, sans-serif" font-size="15" fill="#161616" font-weight="bold">
        <text x="154" y="34" class="mw-letter">c</text>
        <text x="166" y="34" class="mw-letter" style="animation-delay:0.5s">a</text>
        <text x="179" y="34" class="mw-letter" style="animation-delay:1s">t</text>
        <text x="196" y="34" class="mw-letter" style="animation-delay:1.5s">s</text>
        <text x="207" y="34" class="mw-letter" style="animation-delay:2s">i</text>
        <text x="215" y="34" class="mw-letter" style="animation-delay:2.5s">t</text>
      </g>
      <text x="154" y="52" font-family="Arial, sans-serif" font-size="13" fill="#8A8A8A" font-style="italic" class="mw-letter" style="animation-delay:3.2s">le chat s'assit</text>
      <g class="mw-pen">
        <polygon points="252,52 264,40 268,44 256,56" fill="#FFCB1F"/>
        <polygon points="252,52 256,56 249,59" fill="#8A6A42"/>
        <polygon points="249,59 252,52 250,57" fill="#161616"/>
        <rect x="262" y="36" width="10" height="10" rx="2" fill="#F26B93" transform="rotate(45 267 41)"/>
      </g>
      <g class="mw-pop" fill="#F5882E"><circle cx="96" cy="30" r="4"/><circle cx="304" cy="88" r="5" style="animation-delay:1.4s"/></g>`;
  }

  function artVocab() {
    return `
      <rect x="118" y="34" width="130" height="66" rx="10" fill="#CBB3E6" transform="rotate(-8 183 67)"/>
      <rect x="132" y="30" width="130" height="66" rx="10" fill="#9CCBF2" transform="rotate(5 197 63)"/>
      <g class="mw-flip">
        <rect x="140" y="26" width="130" height="66" rx="10" fill="#FFFDF6" stroke="#2438B8" stroke-width="2.5"/>
        <text x="205" y="52" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#2438B8" text-anchor="middle">word</text>
        <text x="205" y="76" font-family="Arial, sans-serif" font-size="16" fill="#8A8A8A" text-anchor="middle" font-style="italic">mot</text>
      </g>
      <g class="mw-pop" fill="#FFCB1F"><polygon points="108,28 111,35 118,36 113,41 114,48 108,44 102,48 103,41 98,36 105,35"/></g>
      <g class="mw-pop" fill="#45C98B" style="animation-delay:1.1s"><circle cx="300" cy="36" r="5"/><circle cx="312" cy="82" r="3.5" style="animation-delay:0.5s"/></g>`;
  }

  function artQuiz() {
    return `
      <circle cx="200" cy="62" r="36" fill="#F26B93"/>
      <circle cx="200" cy="62" r="25" fill="#FFFDF6"/>
      <circle cx="200" cy="62" r="14" fill="#D64545" class="mw-pulse"/>
      <g class="mw-dart">
        <line x1="286" y1="20" x2="238" y2="52" stroke="#161616" stroke-width="3"/>
        <polygon points="238,52 248,44 244,56" fill="#D64545"/>
        <polygon points="286,20 276,16 284,28" fill="#2438B8"/>
        <polygon points="286,20 290,30 278,24" fill="#2438B8"/>
      </g>
      <g class="mw-pop" fill="#FFCB1F"><circle cx="130" cy="30" r="4"/><circle cx="110" cy="76" r="3.5" style="animation-delay:0.8s"/></g>
      <g class="mw-pop" fill="#45C98B" style="animation-delay:1.5s"><circle cx="292" cy="92" r="4"/></g>
      <text x="96" y="60" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#45C98B" class="mw-pop" style="animation-delay:0.4s">✓</text>
      <text x="304" y="58" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#9CCBF2" class="mw-pop" style="animation-delay:1.9s">?</text>`;
  }

  function artGrammar() {
    return `
      <g class="mw-wiggle">
        <rect x="92" y="40" width="62" height="34" rx="7" fill="#9CCBF2"/>
        <text x="123" y="62" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#161616" text-anchor="middle">the</text>
      </g>
      <g class="mw-wiggle" style="animation-delay:0.5s">
        <rect x="164" y="40" width="62" height="34" rx="7" fill="#CBB3E6"/>
        <text x="195" y="62" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#161616" text-anchor="middle">cat</text>
      </g>
      <g class="mw-wiggle" style="animation-delay:1s">
        <rect x="236" y="40" width="72" height="34" rx="7" fill="#FFCB1F"/>
        <text x="272" y="62" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#161616" text-anchor="middle">runs</text>
      </g>
      <circle cx="318" cy="72" r="4" fill="#161616" class="mw-pop" style="animation-delay:1.6s"/>
      <path d="M96 92 Q200 104 304 92" stroke="#45C98B" stroke-width="3.5" fill="none" stroke-linecap="round" class="mw-underline"/>
      <g class="mw-pop" fill="#F26B93" style="animation-delay:2s"><circle cx="84" cy="34" r="4"/><circle cx="322" cy="30" r="3.5" style="animation-delay:0.7s"/></g>`;
  }

  function artListening() {
    return `
      <path d="M150 78 Q150 30 200 30 Q250 30 250 78" fill="none" stroke="#161616" stroke-width="10" stroke-linecap="round"/>
      <rect x="132" y="68" width="26" height="40" rx="12" fill="#2438B8"/>
      <rect x="242" y="68" width="26" height="40" rx="12" fill="#2438B8"/>
      <g stroke="#2E86D9" stroke-width="4" fill="none" stroke-linecap="round">
        <path d="M284 56 Q292 88 284 88" class="mw-wave"/>
        <path d="M298 46 Q312 88 298 88" class="mw-wave" style="animation-delay:0.4s"/>
        <path d="M312 36 Q332 88 312 88" class="mw-wave" style="animation-delay:0.8s"/>
      </g>
      <text x="86" y="52" font-family="Arial, sans-serif" font-size="20" fill="#7B5BD6" class="mw-float">♪</text>
      <text x="104" y="88" font-family="Arial, sans-serif" font-size="16" fill="#F5882E" class="mw-float" style="animation-delay:1.2s">♫</text>
      <g class="mw-pop" fill="#FFCB1F" style="animation-delay:0.6s"><circle cx="336" cy="34" r="4"/></g>`;
  }

  function artSpeaking() {
    return `
      <rect x="184" y="28" width="32" height="52" rx="16" fill="#7B5BD6" class="mw-pulse"/>
      <path d="M168 66 Q168 96 200 96 Q232 96 232 66" fill="none" stroke="#161616" stroke-width="6" stroke-linecap="round"/>
      <line x1="200" y1="96" x2="200" y2="106" stroke="#161616" stroke-width="6" stroke-linecap="round"/>
      <line x1="182" y1="106" x2="218" y2="106" stroke="#161616" stroke-width="6" stroke-linecap="round"/>
      <g stroke="#9CCBF2" stroke-width="4" fill="none" stroke-linecap="round">
        <path d="M160 44 Q152 54 160 64" class="mw-wave" style="animation-direction:reverse"/>
        <path d="M146 34 Q132 54 146 74" class="mw-wave" style="animation-direction:reverse;animation-delay:0.4s"/>
        <path d="M240 44 Q248 54 240 64" class="mw-wave"/>
        <path d="M254 34 Q268 54 254 74" class="mw-wave" style="animation-delay:0.4s"/>
      </g>
      <g class="mw-pop">
        <rect x="272" y="24" width="76" height="36" rx="12" fill="#FFFDF6" stroke="#7B5BD6" stroke-width="2.5"/>
        <polygon points="288,60 296,60 286,70" fill="#FFFDF6"/>
        <text x="310" y="48" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#7B5BD6" text-anchor="middle">Hi!</text>
      </g>
      <g class="mw-pop" fill="#45C98B" style="animation-delay:1.3s"><circle cx="112" cy="88" r="4"/></g>`;
  }

  function artDictionary() {
    return `
      <path d="M112 82 Q112 62 148 62 Q186 62 200 74 Q214 62 252 62 Q288 62 288 82 L288 96 Q288 104 280 102 Q244 92 200 102 Q156 92 120 102 Q112 104 112 96 Z" fill="#FFFDF6" stroke="#B8860B" stroke-width="2.5"/>
      <line x1="200" y1="74" x2="200" y2="102" stroke="#B8860B" stroke-width="2.5"/>
      <path d="M112 82 Q112 62 148 62 Q186 62 200 74 L200 102 Q156 92 120 102 Q112 104 112 96 Z" fill="#FFF7E0"/>
      <polygon points="248,62 248,88 256,80 264,88 264,64" fill="#D64545"/>
      <g font-family="Arial, sans-serif" font-weight="bold" text-anchor="middle">
        <text x="152" y="38" font-size="20" fill="#2438B8" class="mw-rise">A</text>
        <text x="200" y="30" font-size="24" fill="#F5882E" class="mw-rise" style="animation-delay:0.7s">B</text>
        <text x="248" y="38" font-size="20" fill="#2E8B57" class="mw-rise" style="animation-delay:1.4s">C</text>
      </g>
      <g class="mw-pop" fill="#FFCB1F" style="animation-delay:0.9s"><circle cx="316" cy="52" r="4"/><circle cx="92" cy="46" r="3.5" style="animation-delay:1.7s"/></g>`;
  }

  const ART = {
    dictation: artDictation,
    vocab: artVocab,
    quiz: artQuiz,
    grammar: artGrammar,
    listening: artListening,
    speaking: artSpeaking,
    dictionary: artDictionary
  };

  function hero(view) {
    const t = SCENES[view];
    const draw = ART[view];
    if (!t || !draw) return "";
    return `<div class="mod-hero" style="background:linear-gradient(180deg, ${t.g1}, ${t.g2});--mh-ac:${t.ac}"><svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${draw()}</svg></div>`;
  }

  window.ModuleArt = { hero };
})();
