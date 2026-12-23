window.Speech = (function () {
  const audioCache = {};

  if ("speechSynthesis" in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
  }

  function supportedSpeak() {
    return "speechSynthesis" in window;
  }

  function stop() {
    if (!supportedSpeak()) return;
    try {
      window.speechSynthesis.cancel();
    } catch (e) {}
  }

  function speak(text, onEnd, rate) {
    if (!supportedSpeak()) {
      if (onEnd) onEnd();
      return;
    }
    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-GB";
      utterance.rate = rate || 0.9;
      const voices = window.speechSynthesis.getVoices();
      const enVoice = voices.find((v) => v.lang && v.lang.startsWith("en"));
      if (enVoice) utterance.voice = enVoice;
      if (onEnd) utterance.onend = onEnd;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      if (onEnd) onEnd();
    }
  }

  async function lookupAudio(word) {
    const key = word.toLowerCase().trim();
    if (key in audioCache) return audioCache[key];
    try {
      const res = await fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(key));
      if (!res.ok) {
        audioCache[key] = null;
        return null;
      }
      const data = await res.json();
      let url = null;
      for (const entry of data) {
        for (const ph of entry.phonetics || []) {
          if (ph.audio) {
            url = ph.audio;
            break;
          }
        }
        if (url) break;
      }
      audioCache[key] = url;
      return url;
    } catch (e) {
      audioCache[key] = null;
      return null;
    }
  }

  function playUrl(url, fallbackText) {
    try {
      const audio = new Audio(url);
      audio.play().catch(() => {
        if (fallbackText) speak(fallbackText);
      });
    } catch (e) {
      if (fallbackText) speak(fallbackText);
    }
  }

  function speakSmart(word) {
    const key = word.toLowerCase().trim();
    if (key in audioCache && audioCache[key]) {
      playUrl(audioCache[key], word);
      return;
    }
    speak(word);
    lookupAudio(word);
  }

  function supportedRecognize() {
    return "SpeechRecognition" in window || "webkitSpeechRecognition" in window;
  }

  function recognize(onResult, onError, onEnd) {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      if (onError) onError("unsupported");
      return;
    }
    const recognition = new Recognition();
    recognition.lang = "en-GB";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => onResult(event.results[0][0].transcript);
    recognition.onerror = (event) => {
      if (onError) onError(event.error);
    };
    recognition.onend = () => {
      if (onEnd) onEnd();
    };
    recognition.start();
    return recognition;
  }

  function similarity(a, b) {
    const norm = (s) =>
      s.toLowerCase().replace(/[.,!?;:'"()]/g, "").replace(/\s+/g, " ").trim();
    const x = norm(a);
    const y = norm(b);
    if (x === y) return 1;
    const m = x.length;
    const n = y.length;
    if (!m || !n) return 0;
    const dp = Array.from({ length: m + 1 }, (_, i) => [i].concat(Array(n).fill(0)));
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1)
        );
      }
    }
    return 1 - dp[m][n] / Math.max(m, n);
  }

  let speakSeq = 0;

  function speakChunks(text, onEnd, rate) {
    if (!supportedSpeak()) {
      if (onEnd) onEnd();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const seq = ++speakSeq;
      const sentences = String(text).match(/[^.!?]+[.!?]*[\s\n]*/g) || [String(text)];
      const parts = [];
      let cur = "";
      sentences.forEach((p) => {
        if ((cur + p).length > 180) {
          if (cur.trim()) parts.push(cur.trim());
          cur = p;
        } else {
          cur += p;
        }
      });
      if (cur.trim()) parts.push(cur.trim());

      const speakNext = () => {
        if (seq !== speakSeq) return;
        if (!parts.length) {
          if (onEnd) onEnd();
          return;
        }
        const chunk = parts.shift();
        const utterance = new SpeechSynthesisUtterance(chunk);
        utterance.lang = "en-GB";
        utterance.rate = rate || 0.9;
        const voices = window.speechSynthesis.getVoices();
        const enVoice = voices.find((v) => v.lang && v.lang.startsWith("en"));
        if (enVoice) utterance.voice = enVoice;
        utterance.onend = speakNext;
        utterance.onerror = () => {};
        window.speechSynthesis.speak(utterance);
      };
      speakNext();
    } catch (e) {
      if (onEnd) onEnd();
    }
  }

  return { supportedSpeak, speak, stop, speakChunks, speakSmart, playUrl, lookupAudio, supportedRecognize, recognize, similarity };
})();
